// 4-Stage High-Accuracy Verified Medical RAG Pipeline powered by Meta Muse Ember (muse-ember-1.1).
//
// Stages:
//   Stage 1 — Clinical Query Rewriter        (reasoning_effort = "medium", temp = 1.0, top_p = 1.0)
//   Stage 2 — Strict Grounded Generator      (reasoning_effort = "high",   temp = 1.0, top_p = 1.0)
//   Stage 3 — Independent Adversarial Auditor(reasoning_effort = "xhigh",  temp = 1.0, top_p = 1.0)
//   Stage 4 — Conditional Refiner (max 2)    (reasoning_effort = "high",   temp = 1.0, top_p = 1.0)
//
// Prompt Caching:
//   Stages 2, 3, and 4 share a byte-identical leading `systemPrompt` prefix containing static
//   grounding rules + `<retrieved_context>` (KB/playbooks, PubMed/EuropePMC/OpenFDA, deterministic
//   `clinicalCalculators.js` `<doc id="CALC-*">`, and `egyptian-drugs-index-v1.json` `<doc id="EGY-*">`).
//
// Vercel 60s Timeout Guard:
//   Strict 50s elapsed-time ceiling (`DEFAULT_BUDGET_MS = 50_000`) and >10s remaining check before
//   starting Refinement Loop #2 so requests never hit Vercel's 60s 504 timeout.

import { callMuseEmberJson, PRIMARY_MUSE_MODEL } from './museEmberClient.js';
import { retrieveAllEvidence } from './evidenceRetriever.js';
import {
  STAGE1_REWRITER_SYSTEM,
  buildCacheableGroundedPrefix,
  buildRetrievedContextXml,
  buildStage1RewriterUserPrompt,
  buildStage2GeneratorUserPrompt,
  buildStage3AuditorUserPrompt,
  buildStage4RefinerUserPrompt,
} from './prompts.js';

export const MUSE_RAG_TEMPERATURE = 1.0;
export const MUSE_RAG_TOP_P = 1.0;
export const DEFAULT_BUDGET_MS = 50_000;
export const SECOND_LOOP_MIN_REMAINING_MS = 10_000;
export const DEFAULT_MAX_REFINEMENT_LOOPS = 2;

function addUsage(acc, usage) {
  if (!usage || typeof usage !== 'object') return;
  acc.inputTokens += Number(usage.inputTokens) || 0;
  acc.cachedTokens += Number(usage.cachedTokens) || 0;
  acc.outputTokens += Number(usage.outputTokens) || 0;
  acc.reasoningTokens += Number(usage.reasoningTokens) || 0;
  acc.totalTokens += Number(usage.totalTokens) || 0;
}

function clampCallTimeout(remainingMs, capMs, minMs = 4500) {
  if (remainingMs <= 0) return 0;
  if (remainingMs < minMs) return remainingMs;
  return Math.min(capMs, remainingMs);
}

/**
 * Enforces the deterministic Stage 3 Auditor PASS/FAIL threshold in code:
 * - ANY `CRITICAL` issue OR > 1 `MODERATE` issue => `FAIL` (even if the model wrote "PASS").
 */
export function evaluateAuditDecision(parsedAudit) {
  if (!parsedAudit || typeof parsedAudit !== 'object' || Array.isArray(parsedAudit)) {
    return {
      valid: false,
      status: 'FAIL',
      issues: [],
      criticalIssues: [],
      moderateIssues: [],
      reason: 'malformed_auditor_json',
    };
  }

  const rawStatus = String(parsedAudit.status || '').trim().toUpperCase();
  const rawIssues = Array.isArray(parsedAudit.issues) ? parsedAudit.issues : [];
  const issues = rawIssues
    .filter((item) => item && typeof item === 'object')
    .map((item) => {
      const sevRaw = String(item.severity || 'MODERATE').trim().toUpperCase();
      const severity = sevRaw === 'CRITICAL' ? 'CRITICAL' : 'MODERATE';
      return {
        severity,
        type: String(item.type || 'grounding_issue').trim().slice(0, 64),
        claim: String(item.claim || '').trim().slice(0, 320),
        correction: String(item.correction || '').trim().slice(0, 400),
      };
    })
    .filter((i) => i.claim || i.correction);

  const criticalIssues = issues.filter((i) => i.severity === 'CRITICAL');
  const moderateIssues = issues.filter((i) => i.severity === 'MODERATE');

  // Mandatory code-level threshold: any CRITICAL or >1 MODERATE => FAIL
  const mustFail = criticalIssues.length >= 1 || moderateIssues.length > 1 || rawStatus === 'FAIL';
  const status = mustFail ? 'FAIL' : rawStatus === 'PASS' ? 'PASS' : issues.length === 0 ? 'PASS' : 'FAIL';

  return {
    valid: true,
    status,
    issues,
    criticalIssues,
    moderateIssues,
    reason: status === 'PASS' ? 'verified_pass' : `${criticalIssues.length}_critical_${moderateIssues.length}_moderate`,
  };
}

function scoreDraftForComparison(auditResult) {
  if (!auditResult || !auditResult.valid) return 1_000_000;
  if (auditResult.status === 'PASS') return auditResult.moderateIssues.length;
  return 100 + auditResult.criticalIssues.length * 20 + auditResult.moderateIssues.length * 3;
}

/**
 * Stage 1 — Clinical Query Rewriter (`reasoning_effort = "medium"`).
 * Rewrites the doctor's question into 2-3 precision biomedical search queries
 * (English clinical terms, generic INN drug names, and synonyms) + active case relation.
 */
export async function rewriteClinicalQueries({
  apiKey,
  model = PRIMARY_MUSE_MODEL,
  cleanQuestion,
  episodeHistory = [],
  fallbackPlan = null,
  remainingMs = 15_000,
  llmClient = callMuseEmberJson,
}) {
  const t0 = Date.now();
  const timeoutMs = clampCallTimeout(remainingMs, 11_000, 3500);

  if (!apiKey || timeoutMs < 3500) {
    const fbQuery = fallbackPlan?.englishQuery || cleanQuestion;
    return {
      ok: false,
      fallbackUsed: true,
      caseRelation: episodeHistory.length > 0 ? 'same_case_followup' : 'new_case',
      searchQueries: [fbQuery].filter(Boolean),
      englishQuery: fbQuery,
      drugGenerics: fallbackPlan?.drugGenerics || [],
      conditionKeywords: fallbackPlan?.conditionKeywords || [],
      clinicalIntent: fallbackPlan?.clinicalIntent || 'general_qa',
      patientOverrides: {},
      usage: null,
      latencyMs: Date.now() - t0,
    };
  }

  const res = await llmClient({
    apiKey,
    model,
    systemPrompt: STAGE1_REWRITER_SYSTEM,
    userPrompt: buildStage1RewriterUserPrompt({ cleanQuestion, episodeHistory }),
    temperature: MUSE_RAG_TEMPERATURE,
    topP: MUSE_RAG_TOP_P,
    maxTokens: 2800,
    reasoningEffort: 'medium',
    timeoutMs,
  });

  if (!res.ok || !res.parsed) {
    const fbQuery = fallbackPlan?.englishQuery || cleanQuestion;
    return {
      ok: false,
      fallbackUsed: true,
      status: res.status,
      caseRelation: episodeHistory.length > 0 ? 'same_case_followup' : 'new_case',
      searchQueries: [fbQuery].filter(Boolean),
      englishQuery: fbQuery,
      drugGenerics: fallbackPlan?.drugGenerics || [],
      conditionKeywords: fallbackPlan?.conditionKeywords || [],
      clinicalIntent: fallbackPlan?.clinicalIntent || 'general_qa',
      patientOverrides: {},
      usage: res.usage || null,
      latencyMs: Date.now() - t0,
    };
  }

  const p = res.parsed;
  const rawQueries = Array.isArray(p.searchQueries)
    ? p.searchQueries
        .map((q) => String(q || '').replace(/\s+/g, ' ').trim())
        .filter((q) => q.length >= 3)
    : [];
  const dedupedQueries = Array.from(new Set(rawQueries)).slice(0, 3);
  if (dedupedQueries.length === 0 && typeof p.englishQuery === 'string' && p.englishQuery.trim().length >= 3) {
    dedupedQueries.push(p.englishQuery.trim());
  }
  if (dedupedQueries.length === 0 && fallbackPlan?.englishQuery) {
    dedupedQueries.push(fallbackPlan.englishQuery);
  }

  const drugGenerics = Array.isArray(p.drugGenerics)
    ? Array.from(
        new Set(
          p.drugGenerics
            .map((g) => String(g || '').toLowerCase().trim())
            .filter((g) => g.length >= 3)
        )
      ).slice(0, 6)
    : fallbackPlan?.drugGenerics || [];

  const conditionKeywords = Array.isArray(p.conditionKeywords)
    ? p.conditionKeywords.map((k) => String(k || '').trim()).filter(Boolean).slice(0, 5)
    : fallbackPlan?.conditionKeywords || [];

  return {
    ok: true,
    fallbackUsed: false,
    caseRelation:
      String(p.caseRelation || '').toLowerCase() === 'same_case_followup'
        ? 'same_case_followup'
        : 'new_case',
    searchQueries: dedupedQueries,
    englishQuery: dedupedQueries[0] || fallbackPlan?.englishQuery || 'emergency clinical practice guideline',
    drugGenerics,
    conditionKeywords,
    clinicalIntent: typeof p.clinicalIntent === 'string' ? p.clinicalIntent : fallbackPlan?.clinicalIntent || 'general_qa',
    patientOverrides: p.patientOverrides && typeof p.patientOverrides === 'object' ? p.patientOverrides : {},
    usage: res.usage || null,
    latencyMs: Date.now() - t0,
  };
}

const COMMON_LATIN_STOP = new Set([
  'pediatric', 'children', 'child', 'infant', 'neonate', 'adult', 'pregnant', 'pregnancy',
  'protocol', 'guideline', 'management', 'treatment', 'emergency', 'hospital', 'clinic',
  'syndrome', 'disease', 'disorder', 'infection', 'symptom', 'symptoms', 'history', 'normal',
  'severe', 'moderate', 'acute', 'chronic', 'loading', 'maintenance', 'dosage', 'dosing',
  'ampoule', 'ampoules', 'injection', 'infusion', 'saline', 'stridor', 'breathing', 'pressure',
  'preeclampsia', 'eclampsia', 'uncomplicated', 'complicated', 'appendicitis', 'cholecystitis',
  'pancreatitis', 'bronchiolitis', 'meningitis', 'pneumonia', 'sepsis', 'asthma', 'anaphylaxis',
  'hypertension', 'hypotension', 'hypoglycemia', 'hyperkalemia', 'hyponatremia', 'tachycardia',
  'bradycardia', 'diabetes', 'ketoacidosis', 'dehydration', 'gastroenteritis', 'antibiotic',
  'antibiotics', 'paracetamol', 'acetaminophen', 'ibuprofen', 'dexamethasone', 'epinephrine',
  'adrenaline', 'amoxicillin', 'clavulanate', 'ceftriaxone', 'cefotaxime', 'metronidazole',
  'azithromycin', 'vancomycin', 'meropenem', 'enoxaparin', 'clexane', 'warfarin', 'insulin',
  'salbutamol', 'ipratropium', 'prednisolone', 'hydrocortisone', 'ondansetron', 'metoclopramide',
  'magnesium', 'sulfate', 'sulphate', 'calcium', 'gluconate', 'potassium', 'chloride', 'furosemide',
  'nitroglycerin', 'nifedipine', 'labetalol', 'methyldopa', 'amiodarone', 'adenosine', 'atropine',
  'midazolam', 'levetiracetam', 'phenytoin', 'diclofenac', 'ketorolac', 'omeprazole', 'pantoprazole',
]);

/**
 * Surgical off-topic / fabricated-entity filter applied ONLY when the doctor's query explicitly
 * asks about a distinctive Latin proper-noun/drug entity (e.g. "Zelvarimab-9000X", "Xylo-Krabbe")
 * that does not appear in ANY retrieved document or Egyptian market match.
 * Prevents generic Arabic words ("طفل", "جرعة") from injecting unrelated KB chunks into a trap query.
 */
export function filterUnmatchedRareEntityNoise({ question = '', sources = [], egyptianMarketMatches = [] }) {
  const rawTokens = String(question || '').match(/[A-Za-z][A-Za-z0-9-]{6,}/g) || [];
  const distinctiveEntities = Array.from(
    new Set(
      rawTokens
        .map((t) => t.toLowerCase())
        .filter((t) => !COMMON_LATIN_STOP.has(t) && !/^\d/.test(t))
    )
  );
  if (distinctiveEntities.length === 0) return sources;

  const marketBlob = (egyptianMarketMatches || [])
    .map((m) => `${m?.name || ''} ${m?.active || ''}`)
    .join(' ')
    .toLowerCase();

  // If any distinctive entity matched the Egyptian drug market DB, keep all sources
  if (distinctiveEntities.some((ent) => marketBlob.includes(ent))) {
    return sources;
  }

  // Check if any retrieved doc mentions at least one of the distinctive entities (full token or primary stem)
  const matchingSources = sources.filter((s) => {
    const blob = `${s?.title || ''} ${s?.excerpt || ''}`.toLowerCase();
    return distinctiveEntities.some((ent) => {
      const stem = ent.split('-')[0];
      return blob.includes(ent) || (stem.length >= 7 && blob.includes(stem));
    });
  });

  // If ZERO retrieved docs mention any distinctive entity in the query, drop unrelated generic noise
  if (matchingSources.length === 0) {
    return [];
  }
  return sources;
}

/**
 * Executes the existing UNTOUCHED `retrieveAllEvidence` retriever across the 2–3 rewritten queries
 * in parallel, deduplicates chunks across queries, and returns clean 1-indexed top sources +
 * deduplicated Egyptian market matches.
 */
export async function retrieveAndMergeMultiQueryEvidence({
  question,
  searchQueries = [],
  conditionKeywords = [],
  drugGenerics = [],
  rotation = 'emergency',
  params = {},
  retrieverFn = retrieveAllEvidence,
  maxSources = 7,
}) {
  const t0 = Date.now();
  const uniqueQueries = Array.from(
    new Set(
      (searchQueries || [])
        .map((q) => String(q || '').trim())
        .filter((q) => q.length >= 3)
    )
  ).slice(0, 3);

  const queriesToRun = uniqueQueries.length > 0 ? uniqueQueries : ['emergency clinical practice guideline'];

  // Run all rewritten queries in parallel against the untouched retriever.
  // Only pass drugGenerics on query 0 so OpenFDA & Egyptian market DB aren't queried 3x redundantly.
  const settled = await Promise.allSettled(
    queriesToRun.map((engQ, idx) =>
      retrieverFn({
        question,
        englishQuery: engQ,
        conditionKeywords,
        drugGenerics: idx === 0 ? drugGenerics : [],
        rotation,
        params,
      })
    )
  );

  const allSources = [];
  const allMarket = [];

  for (let i = 0; i < settled.length; i++) {
    if (settled[i].status !== 'fulfilled' || !settled[i].value) continue;
    const val = settled[i].value;
    if (Array.isArray(val.sources)) {
      for (const s of val.sources) {
        allSources.push({ ...s, _queryIdx: i });
      }
    }
    if (Array.isArray(val.egyptianMarketMatches)) {
      allMarket.push(...val.egyptianMarketMatches);
    }
  }

  // Deduplicate retrieved chunks by PMID or normalized tier+title, keeping richer excerpt
  const tierPriority = {
    etmaen_kb: 100,
    guideline: 96,
    fda_label: 94,
    systematic_review: 90,
    rct: 82,
    review: 74,
  };

  const dedupMap = new Map();
  for (const s of allSources) {
    const normTitle = String(s.title || '')
      .toLowerCase()
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 85);
    if (!normTitle) continue;
    const key = s.pmid ? `pmid:${s.pmid}` : `${s.tier || 'src'}:${normTitle}`;
    const existing = dedupMap.get(key);
    const weight = (tierPriority[s.tier] || 70) - (s._queryIdx || 0) * 2;
    if (!existing || String(s.excerpt || '').length > String(existing.excerpt || '').length) {
      dedupMap.set(key, {
        ...s,
        _rankWeight: existing ? Math.max(existing._rankWeight, weight) : weight,
      });
    }
  }

  const mergedSources = Array.from(dedupMap.values())
    .sort((a, b) => b._rankWeight - a._rankWeight)
    .slice(0, maxSources)
    .map((s, idx) => ({
      id: idx + 1,
      tier: s.tier,
      title: s.title,
      journalOrSource: s.journalOrSource,
      year: s.year,
      pmid: s.pmid || null,
      url: s.url || '',
      excerpt: s.excerpt || '',
    }));

  // Deduplicate Egyptian market drugs by id/name and exclude look-alike substring false positives
  // (e.g., "norepinephrine" matching substring "epinephrine") without modifying evidenceRetriever.js.
  const askedNorepi =
    (drugGenerics || []).some((g) => /norepinephrine|noradrenaline/i.test(String(g || ''))) ||
    /norepinephrine|noradrenaline|levophed|نور[أاإ]درينالين|نور[إا]بينفرين/i.test(String(question || ''));
  const askedEpi =
    (drugGenerics || []).some((g) => /^epinephrine$|^adrenaline$/i.test(String(g || '').trim())) ||
    /epinephrine|adrenaline|[أاإ]درينالين|[إا]بينفرين/i.test(String(question || ''));

  const marketSeen = new Set();
  const mergedMarket = [];
  for (const m of allMarket) {
    const key = m?.id ? `id:${m.id}` : String(m?.name || '').toLowerCase().slice(0, 24);
    if (!key || marketSeen.has(key)) continue;
    const drugBlob = `${m?.name || ''} ${m?.active || ''}`.toLowerCase();
    if (askedEpi && !askedNorepi && /norepinephrine|noradrenaline/.test(drugBlob)) {
      continue;
    }
    marketSeen.add(key);
    mergedMarket.push(m);
    if (mergedMarket.length >= 6) break;
  }

  const filteredSources = filterUnmatchedRareEntityNoise({
    question,
    sources: mergedSources,
    egyptianMarketMatches: mergedMarket,
  }).map((s, idx) => ({ ...s, id: idx + 1 }));

  return {
    sources: filteredSources,
    egyptianMarketMatches: mergedMarket,
    retrievalMs: Date.now() - t0,
    queriesExecuted: queriesToRun,
  };
}

/**
 * Safe verified fallback returned if Stage 4 fails to achieve Auditor PASS after max refinement loops.
 */
export function buildUnverifiedSafeFallback({
  cleanQuestion,
  sources = [],
  verifiedCalculations = [],
  egyptianMarketMatches = [],
  auditIssues = [],
  clinicalIntent = 'general_qa',
}) {
  const criticalCount = auditIssues.filter((i) => i.severity === 'CRITICAL').length;
  const firstSrcId = sources[0]?.id;

  const summary_points = [
    {
      heading: 'تعذّر التحقق الكامل من المصادر المسترجعة',
      text:
        sources.length > 0
          ? `لم يتمكن المدقق السريري المستقل من التحقق الموثوق من كامل تفاصيل الإجابة اعتماداً على المصادر المسترجعة وحدها (تم رصد ${criticalCount > 0 ? `${criticalCount} ملاحظة حرجة` : 'تعارضات أو نقص في الأدلة'}). راجع المصادر المرفقة أدناه أو النائب قبل التنفيذ.`
          : 'لم تُسترجع مصادر طبية كافية من قاعدة البيانات للتحقق الموثوق من الجرعة أو الخطة العلاجية لهذا السؤال — نمتنع عن التخمين حفاظاً على سلامة المريض.',
      why_detail:
        'يُطبق «اطمئن» سياسة الامتناع الإلزامي (Mandatory Abstention) عند تعذّر التحقق الكامل من الجرعات أو الموانع من المصادر المسترجعة لتفادي أي هلوسة دوائية.',
      citations: firstSrcId ? [firstSrcId] : [],
    },
  ];

  // Deterministic math outputs from clinicalCalculators.js remain verified ground truth
  if (verifiedCalculations.length > 0) {
    for (const c of verifiedCalculations.slice(0, 2)) {
      summary_points.push({
        heading: `${c.title} (حساب رياضي موثّق بالكود)`,
        text: `${c.result} — ${c.egyptianPractical}`,
        why_detail: c.formula ? `${c.formula} (${c.maxCap})` : undefined,
        citations: firstSrcId ? [firstSrcId] : [],
      });
    }
  }

  return {
    title: cleanQuestion.slice(0, 110),
    clinicalIntent,
    evidenceConfidence: 'limited',
    confidenceNote: 'تحذير أمان: لم يتمكن المدقق السريري من التحقق الكامل من الإجابة من المصادر المسترجعة',
    thinking_steps: [
      'إعادة صياغة الاستعلام السريري واسترجاع المصادر الموثّقة',
      'فحص المسودة عبر المدقق السريري المستقل (Adversarial Auditor)',
      'تفعيل تحذير الأمان والامتناع الإلزامي بعد استنفاد محاولات التنقيح (2/2) دون تحقق كامل',
    ],
    red_flags: ['تأكد من الجرعة وموانع الاستعمال من الجايدلاين الرسمي أو النائب الأقدم قبل إعطاء أي دواء.'],
    directAnswer:
      'تنبيه أمان سريري: لم تتمكن المصادر المسترجعة من التحقق الموثوق من كامل الإجابة، لذا نمتنع عن إصدار جرعة أو خطة غير موثّقة بالكامل — يُرجى مراجعة الجايدلاين الرسمي أو النائب.',
    dosingSummary: '',
    summary_points,
    missing_info_chips: [],
    egyptianExamples: egyptianMarketMatches
      .slice(0, 4)
      .map((m) => `${m.name}${m.price > 0 ? ` (${m.price} ج.م)` : ''}`),
    clinicalPearl: '',
    limitations:
      'تم تفعيل وضع الأمان بعد فشل التحقق الكامل خلال محاولتَي التنقيح المعتمدتَين لمنع أي معلومة غير موثّقة من المصادر.',
    relatedQuestions: [],
    glossary: [],
    canConvertToStudyDeck: false,
  };
}

function hasValidDraftStructure(parsed) {
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return false;
  const hasDirect = typeof parsed.directAnswer === 'string' && parsed.directAnswer.trim().length > 0;
  const hasPoints =
    Array.isArray(parsed.summary_points) &&
    parsed.summary_points.some(
      (pt) => pt && typeof (pt.text || pt.detail) === 'string' && String(pt.text || pt.detail).trim().length > 0
    );
  return hasDirect || hasPoints;
}

/**
 * Runs Stages 2, 3, and conditional Stage 4 (with up to `maxRefinementLoops = 2`)
 * over the XML-wrapped `<retrieved_context>` using a byte-identical cacheable prefix.
 *
 * Includes the strict 50s elapsed-time Vercel timeout guard and >10s check before Loop #2.
 */
export async function runVerifiedGenerationAuditRefine({
  apiKey,
  model = PRIMARY_MUSE_MODEL,
  cleanQuestion,
  hasImage = false,
  validImage = null,
  rotationLabel = 'الطوارئ والاستقبال',
  knownPatientTags = [],
  activeHistoryBlock = '',
  sources = [],
  verifiedCalculations = [],
  egyptianMarketMatches = [],
  safetyAlerts = [],
  clinicalIntent = 'general_qa',
  stage1Telemetry = null,
  retrievalMs = 0,
  rewrittenQueries = [],
  startTimeMs = Date.now(),
  budgetMs = DEFAULT_BUDGET_MS,
  maxRefinementLoops = DEFAULT_MAX_REFINEMENT_LOOPS,
  llmClient = callMuseEmberJson,
  logger = console,
}) {
  const elapsedMs = () => Date.now() - startTimeMs;
  const remainingMs = () => Math.max(0, budgetMs - elapsedMs());

  const usageTotals = {
    inputTokens: 0,
    cachedTokens: 0,
    outputTokens: 0,
    reasoningTokens: 0,
    totalTokens: 0,
  };
  if (stage1Telemetry?.usage) {
    addUsage(usageTotals, stage1Telemetry.usage);
  }

  const stageTimings = {
    stage1RewriteMs: stage1Telemetry?.latencyMs || 0,
    retrievalMs,
    stage2GenerateMs: 0,
    stage3AuditMs: 0,
    stage4RefineMs: 0,
  };

  // Build XML `<retrieved_context>` including KB/playbooks, biomedical sources,
  // deterministic calculators (`<doc id="CALC-*">`), Egyptian market drugs (`<doc id="EGY-*">`),
  // and pre-retrieved mandatory Egyptian safety guardrails (`<doc id="SAFETY-*">`).
  const contextBundle = buildRetrievedContextXml({
    sources,
    verifiedCalculations,
    egyptianMarketMatches,
    safetyAlerts,
  });

  // Shared BYTE-IDENTICAL leading system prompt prefix across Stages 2, 3, and 4 for Prompt Caching!
  const sharedCacheableSystemPrompt = buildCacheableGroundedPrefix({
    retrievedContextXml: contextBundle.xml,
    knownPatientTags,
    rotationLabel,
    activeHistoryBlock,
  });

  const finalizeObservability = ({
    auditorStatus,
    refinementLoops,
    lastAudit,
    budgetGuardTriggered,
    budgetGuardNote,
    safeFallbackTriggered,
  }) => {
    const totalLatencyMs = elapsedMs();
    const cacheHitRatePct =
      usageTotals.inputTokens > 0
        ? Math.round((usageTotals.cachedTokens / usageTotals.inputTokens) * 1000) / 10
        : 0;
    const telemetry = {
      model,
      totalLatencyMs,
      inputTokens: usageTotals.inputTokens,
      cachedTokens: usageTotals.cachedTokens,
      outputTokens: usageTotals.outputTokens,
      reasoningTokens: usageTotals.reasoningTokens,
      totalTokens: usageTotals.totalTokens,
      cacheHitRatePct,
      auditorStatus,
      refinementLoops,
      flaggedCriticalIssues: (lastAudit?.criticalIssues || []).map((i) => ({
        type: i.type,
        claim: i.claim,
      })),
      criticalIssuesCount: (lastAudit?.criticalIssues || []).length,
      moderateIssuesCount: (lastAudit?.moderateIssues || []).length,
      budgetGuardTriggered,
      budgetGuardNote: budgetGuardNote || null,
      safeFallbackTriggered,
      rewrittenQueries,
      contextDocs: {
        retrievedSources: contextBundle.numericSourceIds.length,
        calculators: contextBundle.calcDocIds.length,
        egyptianDrugs: contextBundle.drugDocIds.length,
        safetyGuardrails: contextBundle.safetyDocIds.length,
      },
      stageTimings,
    };

    try {
      logger?.info?.('[medical-rag-4stage]', JSON.stringify(telemetry));
    } catch {
      // Never fail request due to logging
    }
    return telemetry;
  };

  // ==================== STAGE 2: STRICT GROUNDED GENERATOR (reasoning_effort = "high") ====================
  const genTimeout = clampCallTimeout(remainingMs(), 24_000, 5000);
  if (genTimeout < 4000) {
    const telemetry = finalizeObservability({
      auditorStatus: 'BUDGET_EXHAUSTED_BEFORE_GEN',
      refinementLoops: 0,
      lastAudit: null,
      budgetGuardTriggered: true,
      budgetGuardNote: 'elapsed_gt_50s_before_stage2',
      safeFallbackTriggered: false,
    });
    return {
      ok: false,
      status: 504,
      details: 'Elapsed budget exhausted before Stage 2',
      retrievedContextXml: contextBundle.xml,
      observability: telemetry,
    };
  }

  const tGen0 = Date.now();
  const genRes = await llmClient({
    apiKey,
    model,
    systemPrompt: sharedCacheableSystemPrompt,
    userPrompt: buildStage2GeneratorUserPrompt({
      cleanQuestion,
      hasImage,
      validDocIds: contextBundle.validDocIds,
      numericSourceIds: contextBundle.numericSourceIds,
    }),
    temperature: MUSE_RAG_TEMPERATURE,
    topP: MUSE_RAG_TOP_P,
    maxTokens: 6000,
    reasoningEffort: 'high',
    timeoutMs: genTimeout,
    imagePart: validImage,
  });
  stageTimings.stage2GenerateMs = Date.now() - tGen0;
  addUsage(usageTotals, genRes.usage);

  if (!genRes.ok || !hasValidDraftStructure(genRes.parsed)) {
    const telemetry = finalizeObservability({
      auditorStatus: 'STAGE2_FAILED',
      refinementLoops: 0,
      lastAudit: null,
      budgetGuardTriggered: false,
      budgetGuardNote: null,
      safeFallbackTriggered: false,
    });
    return {
      ok: false,
      status: genRes.status || 502,
      details: genRes.details || 'Stage 2 Grounded Generator failed',
      retrievedContextXml: contextBundle.xml,
      observability: telemetry,
    };
  }

  let currentDraft = genRes.parsed;
  let bestDraft = currentDraft;
  let bestScore = Infinity;
  let bestAudit = null;
  let lastAudit = null;
  let refinementLoops = 0;
  let budgetGuardTriggered = false;
  let budgetGuardNote = '';

  // Helper: independent Stage 3 Auditor call (`reasoning_effort = "xhigh"`)
  const runAuditor = async (draftToAudit) => {
    const rem = remainingMs();
    if (elapsedMs() >= budgetMs || rem < 4500) {
      budgetGuardTriggered = true;
      budgetGuardNote = `skipped_audit_elapsed_${elapsedMs()}ms`;
      return { skippedByBudget: true };
    }
    const auditTimeout = clampCallTimeout(rem, 22_000, 4500);
    const tAud0 = Date.now();
    const auditRes = await llmClient({
      apiKey,
      model,
      systemPrompt: sharedCacheableSystemPrompt,
      userPrompt: buildStage3AuditorUserPrompt({
        cleanQuestion,
        draftJson: draftToAudit,
      }),
      temperature: MUSE_RAG_TEMPERATURE,
      topP: MUSE_RAG_TOP_P,
      maxTokens: 9000,
      reasoningEffort: 'xhigh',
      timeoutMs: auditTimeout,
    });
    stageTimings.stage3AuditMs += Date.now() - tAud0;
    addUsage(usageTotals, auditRes.usage);

    if (!auditRes.ok || !auditRes.parsed) {
      return {
        skippedByBudget: false,
        unavailable: true,
        status: auditRes.status || 502,
        details: auditRes.details || 'Auditor unavailable',
      };
    }
    return {
      skippedByBudget: false,
      unavailable: false,
      decision: evaluateAuditDecision(auditRes.parsed),
    };
  };

  // ==================== STAGE 3: INITIAL INDEPENDENT ADVERSARIAL AUDIT ====================
  const initialAuditRun = await runAuditor(currentDraft);

  if (initialAuditRun.skippedByBudget) {
    const telemetry = finalizeObservability({
      auditorStatus: 'BUDGET_GUARD_SKIPPED_AUDIT',
      refinementLoops: 0,
      lastAudit: null,
      budgetGuardTriggered: true,
      budgetGuardNote,
      safeFallbackTriggered: false,
    });
    return {
      ok: true,
      modelUsed: model,
      parsed: bestDraft,
      auditDecision: null,
      retrievedContextXml: contextBundle.xml,
      observability: telemetry,
    };
  }

  if (initialAuditRun.unavailable) {
    const telemetry = finalizeObservability({
      auditorStatus: 'AUDITOR_UNAVAILABLE',
      refinementLoops: 0,
      lastAudit: null,
      budgetGuardTriggered: false,
      budgetGuardNote: `auditor_http_${initialAuditRun.status}`,
      safeFallbackTriggered: false,
    });
    return {
      ok: true,
      modelUsed: model,
      parsed: bestDraft,
      auditDecision: null,
      retrievedContextXml: contextBundle.xml,
      observability: telemetry,
    };
  }

  lastAudit = initialAuditRun.decision;
  bestAudit = lastAudit;
  bestScore = scoreDraftForComparison(lastAudit);

  // Fast path: Auditor PASS => skip Stage 4 Refiner completely!
  if (lastAudit.status === 'PASS') {
    const telemetry = finalizeObservability({
      auditorStatus: 'PASS',
      refinementLoops: 0,
      lastAudit,
      budgetGuardTriggered: false,
      budgetGuardNote: null,
      safeFallbackTriggered: false,
    });
    return {
      ok: true,
      modelUsed: model,
      parsed: currentDraft,
      auditDecision: lastAudit,
      retrievedContextXml: contextBundle.xml,
      observability: telemetry,
    };
  }

  // ==================== STAGE 4: CONDITIONAL REFINER (max 2 loops + 50s / >10s guards) ====================
  for (let loop = 1; loop <= maxRefinementLoops; loop++) {
    const rem = remainingMs();

    // Strict 50s elapsed-time guard
    if (elapsedMs() >= budgetMs || rem < 5000) {
      budgetGuardTriggered = true;
      budgetGuardNote = `budget_guard_before_refine_loop_${loop}_elapsed_${elapsedMs()}ms`;
      break;
    }

    // Adjustment #1: only start 2nd refinement loop if remaining time before 50s budget is > 10s
    if (loop >= 2 && rem <= SECOND_LOOP_MIN_REMAINING_MS) {
      budgetGuardTriggered = true;
      budgetGuardNote = `skipped_loop_2_remaining_${rem}ms_lte_10000ms`;
      break;
    }

    refinementLoops = loop;
    const refineTimeout = clampCallTimeout(rem, 15_000, 4500);
    const tRef0 = Date.now();
    const refineRes = await llmClient({
      apiKey,
      model,
      systemPrompt: sharedCacheableSystemPrompt,
      userPrompt: buildStage4RefinerUserPrompt({
        cleanQuestion,
        draftJson: currentDraft,
        auditIssues: lastAudit.issues,
        loopNumber: loop,
      }),
      temperature: MUSE_RAG_TEMPERATURE,
      topP: MUSE_RAG_TOP_P,
      maxTokens: 6000,
      reasoningEffort: 'high',
      timeoutMs: refineTimeout,
    });
    stageTimings.stage4RefineMs += Date.now() - tRef0;
    addUsage(usageTotals, refineRes.usage);

    if (!refineRes.ok || !hasValidDraftStructure(refineRes.parsed)) {
      // If Refiner call failed/timed out, stop looping and evaluate safe fallback vs budget guard
      if (refineRes.status === 504 || elapsedMs() >= budgetMs) {
        budgetGuardTriggered = true;
        budgetGuardNote = `refine_loop_${loop}_timeout_elapsed_${elapsedMs()}ms`;
      }
      break;
    }

    currentDraft = refineRes.parsed;

    // Re-audit refined draft
    const reAuditRun = await runAuditor(currentDraft);
    if (reAuditRun.skippedByBudget) {
      // Budget exhausted after refinement — return the refined draft (best available)
      bestDraft = currentDraft;
      budgetGuardTriggered = true;
      budgetGuardNote = `budget_guard_after_refine_loop_${loop}_elapsed_${elapsedMs()}ms`;
      break;
    }
    if (reAuditRun.unavailable) {
      bestDraft = currentDraft;
      budgetGuardNote = `reaudit_unavailable_loop_${loop}`;
      break;
    }

    lastAudit = reAuditRun.decision;
    const candidateScore = scoreDraftForComparison(lastAudit);
    if (candidateScore <= bestScore) {
      bestScore = candidateScore;
      bestDraft = currentDraft;
      bestAudit = lastAudit;
    }

    if (lastAudit.status === 'PASS') {
      const telemetry = finalizeObservability({
        auditorStatus: 'PASS',
        refinementLoops,
        lastAudit,
        budgetGuardTriggered: false,
        budgetGuardNote: null,
        safeFallbackTriggered: false,
      });
      return {
        ok: true,
        modelUsed: model,
        parsed: currentDraft,
        auditDecision: lastAudit,
        retrievedContextXml: contextBundle.xml,
        observability: telemetry,
      };
    }
  }

  // If budget guard stopped further refinement/re-audit loops, return best available draft with note
  if (budgetGuardTriggered) {
    const budgetDraft = {
      ...bestDraft,
      limitations: [
        bestDraft.limitations ? String(bestDraft.limitations).trim() : '',
        'ملاحظة تحقق: تم اختصار جولة التدقيق الإضافية التزاماً بمهلة الاستجابة السريعة؛ يُنصح بمراجعة الجرعة الحرجة مع النايب.',
      ]
        .filter(Boolean)
        .join(' '),
    };
    const telemetry = finalizeObservability({
      auditorStatus: bestAudit?.status === 'PASS' ? 'PASS' : 'BUDGET_GUARD_BEST_DRAFT',
      refinementLoops,
      lastAudit: bestAudit || lastAudit,
      budgetGuardTriggered: true,
      budgetGuardNote,
      safeFallbackTriggered: false,
    });
    return {
      ok: true,
      modelUsed: model,
      parsed: budgetDraft,
      auditDecision: bestAudit || lastAudit,
      retrievedContextXml: contextBundle.xml,
      observability: telemetry,
    };
  }

  // Exhausted all refinement attempts (2/2) and STILL failed Auditor => Mandatory Safe Fallback!
  const safeFallback = buildUnverifiedSafeFallback({
    cleanQuestion,
    sources,
    verifiedCalculations,
    egyptianMarketMatches,
    auditIssues: lastAudit?.issues || [],
    clinicalIntent,
  });

  const telemetry = finalizeObservability({
    auditorStatus: 'FAIL_SAFE_FALLBACK',
    refinementLoops,
    lastAudit,
    budgetGuardTriggered: false,
    budgetGuardNote: 'exhausted_max_refinement_loops',
    safeFallbackTriggered: true,
  });

  return {
    ok: true,
    modelUsed: `${model}:safe-fallback`,
    parsed: safeFallback,
    auditDecision: lastAudit,
    safeFallbackTriggered: true,
    retrievedContextXml: contextBundle.xml,
    observability: telemetry,
  };
}
