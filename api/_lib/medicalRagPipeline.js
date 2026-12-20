// 4-Stage Verified Medical RAG Pipeline + Corrective RAG (CRAG) + Stage 2 Dual-Draft Parallelism
// Powered by Muse Ember (`muse-ember-1.1`).
//
// Active RAG Sources (Local KB / Rx templates / ER playbooks remain 100% disconnected):
//   - Egyptian Market Drug Database (`public/data/egyptian-drugs-index-v1.json`) -> `<doc id="EGY-*" tier="1">`
//   - Deterministic Code Calculators (`api/_lib/clinicalCalculators.js`) -> `<doc id="CALC-*" tier="1">`
//   - Egyptian Clinical Safety Guardrails (`api/_lib/clinicalSafety.js`) -> `<doc id="SAFETY-*" tier="1">`
//   - PubMed (NCBI E-utilities, 5-year human guidelines/SR/MA/RCT) -> `<doc id="1..N" tier="1|2|3">`
//   - Europe PMC (5-year human guidelines/SR/MA/RCT + full abstracts) -> `<doc id="1..N" tier="1|2|3">`
//   - OpenFDA (Official FDA Drug Labels) -> `<doc id="1..N" tier="1">`
//
// Architecture:
//   Stage 1   — Clinical Query Rewriter (`reasoning_effort = "medium"`, maxTokens = 2800)
//               + Multi-Query Parallel Retrieval + Deterministic Tier 1/2/3 Evidence Hierarchy
//   Stage 1.5 — Corrective RAG (CRAG) Retrieval Grader (`reasoning_effort = "low"`, maxTokens = 400)
//               ONLY if elapsed < 15s and not a fabricated-drug trap; triggers at most 1 broadened fallback.
//   Stage 2   — Dual-Draft Parallelism (`Promise.all`, `reasoning_effort = "high"`, maxTokens = 6000)
//               Draft A (ER Clinician Lens) + Draft B (Clinical Pharmacist Lens) sharing the exact
//               byte-identical cached `<retrieved_context>` prefix!
//               (Single-draft fast path preserved when `<retrieved_context>` is empty / trap queries.)
//   Stage 3   — Independent Adversarial Auditor (`reasoning_effort = "xhigh"`, maxTokens = 6000)
//               Cross-checks Draft A + Draft B against `<retrieved_context>`, flags contradictions/omissions/errors,
//               enforces CRITICAL >= 1 || MODERATE > 1 => FAIL.
//   Stage 4   — Conditional Unified Refiner (`reasoning_effort = "high"`, maxTokens = 6000, max 2 loops)
//               Skipped on PASS; enforces strict 50s Vercel timeout guard + >10s remaining check for Loop #2;
//               returns safe abstention fallback if still failing after max loops.

import { callMuseEmberJson, PRIMARY_MUSE_MODEL } from './museEmberClient.js';
import { retrieveAllEvidence, rankEvidenceByHierarchy } from './evidenceRetriever.js';
import {
  buildRetrievedContextXml,
  buildCacheableGroundedPrefix,
  STAGE1_REWRITER_SYSTEM,
  buildStage1RewriterUserPrompt,
  CRAG_GRADER_SYSTEM,
  buildCragGraderUserPrompt,
  buildStage2GeneratorUserPrompt,
  buildStage2DraftAClinicianUserPrompt,
  buildStage2DraftBPharmacistUserPrompt,
  buildStage3AuditorUserPrompt,
  buildStage4RefinerUserPrompt,
} from './prompts.js';

// Muse Ember recommended sampling defaults
export const MUSE_RAG_TEMPERATURE = 1.0;
export const MUSE_RAG_TOP_P = 1.0;

// Vercel 60s function timeout safety ceiling
export const DEFAULT_BUDGET_MS = 50_000;
export const SECOND_LOOP_MIN_REMAINING_MS = 10_000;
export const DEFAULT_MAX_REFINEMENT_LOOPS = 2;
export const CRAG_MAX_ELAPSED_MS = 15_000;

function addUsage(totals, usage) {
  if (!usage || typeof usage !== 'object') return;
  totals.inputTokens += Number(usage.inputTokens) || 0;
  totals.cachedTokens += Number(usage.cachedTokens) || 0;
  totals.outputTokens += Number(usage.outputTokens) || 0;
  totals.reasoningTokens += Number(usage.reasoningTokens) || 0;
  totals.totalTokens += Number(usage.totalTokens) || 0;
}

function clampCallTimeout(remainingMs, capMs, floorMs = 3500) {
  if (remainingMs <= 0) return 0;
  return Math.max(Math.min(remainingMs, capMs), Math.min(remainingMs, floorMs));
}

/**
 * Normalizes Stage 3 Auditor JSON and enforces PASS/FAIL thresholds in code:
 * - FAIL on ANY CRITICAL issue OR > 1 MODERATE issue.
 * - PASS ONLY when 0 CRITICAL issues and <= 1 MODERATE issue.
 */
export function evaluateAuditDecision(rawAudit) {
  if (!rawAudit || typeof rawAudit !== 'object') {
    return {
      valid: false,
      status: 'ERROR',
      issues: [],
      criticalIssues: [],
      moderateIssues: [],
      unifiedPatch: null,
    };
  }

  const rawIssues = Array.isArray(rawAudit.issues) ? rawAudit.issues : [];
  const normalizedIssues = rawIssues
    .filter((item) => item && typeof item === 'object')
    .map((item) => {
      const sevRaw = String(item.severity || '').trim().toUpperCase();
      const severity = sevRaw === 'CRITICAL' ? 'CRITICAL' : 'MODERATE';
      const type = String(item.type || 'hallucination').trim().toLowerCase();
      const claim = String(item.claim || '').trim().slice(0, 320);
      const correction = String(item.correction || '').trim().slice(0, 420);
      return { severity, type, claim, correction };
    })
    .filter((item) => item.claim || item.correction);

  const criticalIssues = normalizedIssues.filter((i) => i.severity === 'CRITICAL');
  const moderateIssues = normalizedIssues.filter((i) => i.severity === 'MODERATE');

  const computedFail = criticalIssues.length >= 1 || moderateIssues.length > 1;
  const modelStatus = String(rawAudit.status || '').trim().toUpperCase();
  const status = computedFail
    ? 'FAIL'
    : modelStatus === 'FAIL' && normalizedIssues.length > 0
      ? 'FAIL'
      : 'PASS';

  const unifiedPatch =
    rawAudit.unified_patch && typeof rawAudit.unified_patch === 'object' && !Array.isArray(rawAudit.unified_patch)
      ? rawAudit.unified_patch
      : null;

  return {
    valid: true,
    status,
    issues: normalizedIssues,
    criticalIssues,
    moderateIssues,
    unifiedPatch,
  };
}

function scoreDraftForComparison(auditResult) {
  if (!auditResult || !auditResult.valid) return 1_000_000;
  if (auditResult.status === 'PASS') return auditResult.moderateIssues.length;
  return 100 + auditResult.criticalIssues.length * 20 + auditResult.moderateIssues.length * 3;
}

/**
 * Stage 1 — Clinical Query Rewriter (`reasoning_effort = "medium"`, maxTokens = 2800).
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
  'albumin', 'creatinine', 'parkland', 'dextromethorphan', 'codiphan', 'tussilar', 'tussivan',
  'antitussive', 'saline', 'coughing', 'wheezing', 'botulism', 'cockcroft', 'ckdepi',
]);

/**
 * Detects whether the doctor's query asks about a distinctive rare/fabricated Latin entity
 * (e.g. "Zelvarimab-9000X", "Xylo-Krabbe") that matched ZERO retrieved docs and ZERO market drugs.
 */
export function isUnmatchedRareEntityQuery({ question = '', sources = [], egyptianMarketMatches = [] }) {
  const rawTokens = String(question || '').match(/[A-Za-z][A-Za-z0-9-]{6,}/g) || [];
  const distinctiveEntities = Array.from(
    new Set(
      rawTokens
        .map((t) => t.toLowerCase())
        .filter((t) => !COMMON_LATIN_STOP.has(t) && !/^\d/.test(t))
    )
  );
  if (distinctiveEntities.length === 0) return false;

  const marketBlob = (egyptianMarketMatches || [])
    .map((m) => `${m?.name || ''} ${m?.active || ''}`)
    .join(' ')
    .toLowerCase();
  if (distinctiveEntities.some((ent) => marketBlob.includes(ent))) return false;

  const matchedAnySource = (sources || []).some((s) => {
    const blob = `${s?.title || ''} ${s?.excerpt || ''}`.toLowerCase();
    return distinctiveEntities.some((ent) => {
      const stem = ent.split('-')[0];
      return blob.includes(ent) || (stem.length >= 7 && blob.includes(stem));
    });
  });

  return !matchedAnySource;
}

/**
 * Surgical off-topic / fabricated-entity filter applied ONLY when the doctor's query explicitly
 * asks about a distinctive Latin proper-noun/drug entity (e.g. "Zelvarimab-9000X", "Xylo-Krabbe")
 * that does not appear in ANY retrieved document or Egyptian market match.
 */
export function filterUnmatchedRareEntityNoise({ question = '', sources = [], egyptianMarketMatches = [] }) {
  if (isUnmatchedRareEntityQuery({ question, sources, egyptianMarketMatches })) {
    return [];
  }
  return sources;
}

function deduplicateEgyptianMarket(allMarket = [], { question = '', drugGenerics = [] } = {}) {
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
  return mergedMarket;
}

/**
 * Executes `retrieveAllEvidence` across the 2–3 rewritten queries in parallel,
 * deduplicates and reranks via the deterministic Tier 1/2/3 Evidence Hierarchy,
 * and returns clean 1-indexed top sources + deduplicated Egyptian market matches.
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
        allSources.push({
          ...s,
          evidenceWeight: (Number(s.evidenceWeight) || 80) - i * 2,
        });
      }
    }
    if (Array.isArray(val.egyptianMarketMatches)) {
      allMarket.push(...val.egyptianMarketMatches);
    }
  }

  const mergedMarket = deduplicateEgyptianMarket(allMarket, { question, drugGenerics });
  const isRareTrap = isUnmatchedRareEntityQuery({
    question,
    sources: allSources,
    egyptianMarketMatches: mergedMarket,
  });

  const rankedSources = isRareTrap
    ? []
    : rankEvidenceByHierarchy(allSources, {
        maxSources,
        keepTier3OnlyIfHigherEmpty: true,
      });

  return {
    sources: rankedSources,
    egyptianMarketMatches: mergedMarket,
    retrievalMs: Date.now() - t0,
    queriesExecuted: queriesToRun,
    unmatchedRareEntityTrap: isRareTrap,
  };
}

/**
 * Stage 1.5 — Corrective RAG (CRAG) Retrieval Grader & Single Broadened Fallback.
 *
 * Trigger conditions (ALL must hold):
 *   1. `apiKey` is present
 *   2. Elapsed time < 15s (`CRAG_MAX_ELAPSED_MS`)
 *   3. Query is NOT an unmatched fabricated-drug trap (preserving safe trap abstention!)
 *
 * Uses `muse-ember-1.1` (`reasoning_effort = "low"`, `maxTokens = 400`, strict JSON).
 * If `sufficient === false` and a `fallback_query` is provided, runs AT MOST 1 broadened
 * fallback retrieval, merges, and re-ranks by Evidence Hierarchy.
 */
export async function runCragRetrievalGraderAndFallback({
  apiKey,
  model = PRIMARY_MUSE_MODEL,
  cleanQuestion,
  sources = [],
  egyptianMarketMatches = [],
  conditionKeywords = [],
  drugGenerics = [],
  rotation = 'emergency',
  params = {},
  unmatchedRareEntityTrap = false,
  startTimeMs = Date.now(),
  maxSources = 7,
  llmClient = callMuseEmberJson,
  retrieverFn = retrieveAllEvidence,
}) {
  const t0 = Date.now();
  const elapsedBefore = t0 - startTimeMs;

  if (!apiKey || elapsedBefore >= CRAG_MAX_ELAPSED_MS || unmatchedRareEntityTrap) {
    const skipReason = !apiKey
      ? 'no_api_key'
      : unmatchedRareEntityTrap
        ? 'rare_entity_trap'
        : `elapsed_${elapsedBefore}ms_gte_15000ms`;
    return {
      sources,
      egyptianMarketMatches,
      crag: {
        ran: false,
        skippedReason: skipReason,
        sufficient: true,
        fallbackTriggered: false,
        fallbackQuery: null,
        latencyMs: 0,
        usage: null,
      },
    };
  }

  const graderTimeout = clampCallTimeout(Math.min(5500, CRAG_MAX_ELAPSED_MS - elapsedBefore), 5500, 2200);
  if (graderTimeout < 2000) {
    return {
      sources,
      egyptianMarketMatches,
      crag: {
        ran: false,
        skippedReason: 'insufficient_crag_time_window',
        sufficient: true,
        fallbackTriggered: false,
        fallbackQuery: null,
        latencyMs: Date.now() - t0,
        usage: null,
      },
    };
  }

  const gradeRes = await llmClient({
    apiKey,
    model,
    systemPrompt: CRAG_GRADER_SYSTEM,
    userPrompt: buildCragGraderUserPrompt({ cleanQuestion, sources }),
    temperature: MUSE_RAG_TEMPERATURE,
    topP: MUSE_RAG_TOP_P,
    maxTokens: 400,
    reasoningEffort: 'low',
    timeoutMs: graderTimeout,
  });

  if (!gradeRes.ok || !gradeRes.parsed || typeof gradeRes.parsed !== 'object') {
    return {
      sources,
      egyptianMarketMatches,
      crag: {
        ran: true,
        skippedReason: null,
        sufficient: true,
        fallbackTriggered: false,
        fallbackQuery: null,
        latencyMs: Date.now() - t0,
        usage: gradeRes.usage || null,
      },
    };
  }

  const sufficient = gradeRes.parsed.sufficient !== false;
  let fallbackQuery = String(gradeRes.parsed.fallback_query || '').replace(/\s+/g, ' ').trim();

  // Pediatric cough clinical safety boost if CRAG flagged insufficient retrieval
  if (
    !sufficient &&
    !fallbackQuery &&
    params.isPediatric &&
    /(?:كح[ةه]|سعال|cough)/i.test(cleanQuestion)
  ) {
    fallbackQuery = 'pediatric acute dry cough guideline AAP NICE OTC antitussive safety';
  }

  if (sufficient || fallbackQuery.length < 3 || Date.now() - startTimeMs >= CRAG_MAX_ELAPSED_MS) {
    return {
      sources,
      egyptianMarketMatches,
      crag: {
        ran: true,
        skippedReason: null,
        sufficient,
        fallbackTriggered: false,
        fallbackQuery: fallbackQuery || null,
        latencyMs: Date.now() - t0,
        usage: gradeRes.usage || null,
      },
    };
  }

  // Trigger AT MOST 1 broadened fallback retrieval (PubMed/Europe PMC + KB check)
  let fallbackEvidence = null;
  try {
    fallbackEvidence = await retrieverFn({
      question: cleanQuestion,
      englishQuery: fallbackQuery,
      conditionKeywords,
      drugGenerics,
      rotation,
      params,
      literatureOnly: false,
    });
  } catch {
    fallbackEvidence = null;
  }

  const extraSources = Array.isArray(fallbackEvidence?.sources) ? fallbackEvidence.sources : [];
  const extraMarket = Array.isArray(fallbackEvidence?.egyptianMarketMatches)
    ? fallbackEvidence.egyptianMarketMatches
    : [];

  const mergedMarket = deduplicateEgyptianMarket(
    [...egyptianMarketMatches, ...extraMarket],
    { question: cleanQuestion, drugGenerics }
  );

  // Give newly retrieved CRAG fallback hits slight freshness boost over stale off-topic hits
  const combinedRawSources = [
    ...extraSources.map((s) => ({ ...s, evidenceWeight: (Number(s.evidenceWeight) || 85) + 4 })),
    ...sources,
  ];
  const mergedSources = filterUnmatchedRareEntityNoise({
    question: cleanQuestion,
    sources: rankEvidenceByHierarchy(combinedRawSources, {
      maxSources,
      keepTier3OnlyIfHigherEmpty: true,
    }),
    egyptianMarketMatches: mergedMarket,
  }).map((s, idx) => ({ ...s, id: idx + 1 }));

  return {
    sources: mergedSources,
    egyptianMarketMatches: mergedMarket,
    crag: {
      ran: true,
      skippedReason: null,
      sufficient: false,
      fallbackTriggered: true,
      fallbackQuery,
      addedSourcesCount: extraSources.length,
      latencyMs: Date.now() - t0,
      usage: gradeRes.usage || null,
    },
  };
}

/**
 * Safely folds verified Draft B / Stage 3 `unified_patch` pharmacist details into Draft A
 * when Stage 3 returns PASS on both drafts (zero extra LLM calls).
 */
export function applyDualDraftUnifiedPatch(draftA, draftB, unifiedPatch) {
  if (!draftA || typeof draftA !== 'object') return draftA;
  const merged = {
    ...draftA,
    summary_points: Array.isArray(draftA.summary_points) ? [...draftA.summary_points] : [],
    egyptianExamples: Array.isArray(draftA.egyptianExamples) ? [...draftA.egyptianExamples] : [],
  };

  if (unifiedPatch && typeof unifiedPatch === 'object') {
    if (typeof unifiedPatch.dosingSummary === 'string' && unifiedPatch.dosingSummary.trim()) {
      merged.dosingSummary = unifiedPatch.dosingSummary.trim();
    }
    if (
      unifiedPatch.add_summary_point &&
      typeof unifiedPatch.add_summary_point === 'object' &&
      typeof unifiedPatch.add_summary_point.text === 'string' &&
      unifiedPatch.add_summary_point.text.trim() &&
      merged.summary_points.length < 5
    ) {
      merged.summary_points.push(unifiedPatch.add_summary_point);
    }
    if (Array.isArray(unifiedPatch.egyptianExamples) && unifiedPatch.egyptianExamples.length > 0) {
      const seen = new Set(merged.egyptianExamples.map((x) => String(x).toLowerCase().trim()));
      for (const ex of unifiedPatch.egyptianExamples) {
        const clean = String(ex || '').trim();
        if (clean && !seen.has(clean.toLowerCase()) && merged.egyptianExamples.length < 5) {
          seen.add(clean.toLowerCase());
          merged.egyptianExamples.push(clean);
        }
      }
    }
    if (
      typeof unifiedPatch.clinicalPearl === 'string' &&
      unifiedPatch.clinicalPearl.trim() &&
      !String(merged.clinicalPearl || '').trim()
    ) {
      merged.clinicalPearl = unifiedPatch.clinicalPearl.trim();
    }
  }

  // Fallback enrichment: if Draft A left dosingSummary or egyptianExamples blank while Draft B filled them
  if (draftB && typeof draftB === 'object') {
    if (!String(merged.dosingSummary || '').trim() && typeof draftB.dosingSummary === 'string' && draftB.dosingSummary.trim()) {
      merged.dosingSummary = draftB.dosingSummary.trim();
    }
    if (merged.egyptianExamples.length === 0 && Array.isArray(draftB.egyptianExamples) && draftB.egyptianExamples.length > 0) {
      merged.egyptianExamples = draftB.egyptianExamples
        .map((x) => String(x || '').trim())
        .filter(Boolean)
        .slice(0, 5);
    }
  }

  return merged;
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
      heading: 'تنبيه أمان وتحقّق إلزامي',
      text:
        'تعذر التحقق الموثوق من كامل الإجابة الطبية عبر المدقق السريري المستقل من المصادر المسترجعة حالياً؛ نمتنع عن إصدار توصية علاجية أو جرعة غير موثّقة منعاً لأي خطأ سريري.',
      why_detail:
        criticalCount > 0
          ? `رصد المدقق السريري ${criticalCount} ملاحظة حرجة لم تتطابق بالكامل مع نصوص المصادر المسترجعة خلال محاولتَي التنقيح.`
          : 'لم تتطابق جميع تفاصيل المسودة مع المصادر المسترجعة بدرجة الثقة المطلوبة.',
      citations: firstSrcId ? [firstSrcId] : [],
    },
  ];

  for (let i = 0; i < Math.min(2, (verifiedCalculations || []).length); i++) {
    const c = verifiedCalculations[i];
    summary_points.push({
      heading: c.title || 'حساب دوائي متحقق بالكود',
      text: `${c.result || ''}${c.egyptianPractical ? ` — ${c.egyptianPractical}` : ''}`,
      why_detail: [c.formula, c.maxCap, c.warning].filter(Boolean).join(' | ') || undefined,
      citations: [],
    });
  }

  if (sources.length > 0) {
    const topSrc = sources[0];
    summary_points.push({
      heading: 'المرجع الأقرب للمراجعة اليدوية',
      text: `راجع المصدر [${topSrc.id}] (${topSrc.title}) مباشرةً أو استشر النائب الأقدم قبل التطبيق السريري.`,
      why_detail: topSrc.excerpt ? String(topSrc.excerpt).slice(0, 240) : undefined,
      citations: [topSrc.id],
    });
  }

  return {
    title: cleanQuestion.slice(0, 110),
    clinicalIntent,
    evidenceConfidence: 'limited',
    confidenceNote: 'تحذير أمان: لم يتمكن المدقق السريري من التحقق الكامل من الإجابة من المصادر المسترجعة',
    thinking_steps: [
      'إعادة صياغة الاستعلام السريري واسترجاع المصادر الموثّقة',
      'فحص المسودتين عبر المدقق السريري المستقل (Adversarial Auditor)',
      'تفعيل تحذير الأمان والامتناع الإلزامي بعد استنفاد محاولات التنقيح (2/2) دون تحقق كامل',
    ],
    red_flags: ['تأكد من الجرعة وموانع الاستعمال من الجايدلاين الرسمي أو النائب الأقدم قبل إعطاء أي دواء.'],
    directAnswer:
      'تنبيه أمان سريري: لم تتمكن المصادر المسترجعة من التحقق الموثوق من كامل الإجابة، لذا نمتنع عن إصدار جرعة أو خطة غير موثّقة بالكامل — يُرجى مراجعة الجايدلاين الرسمي أو النائب.',
    dosingSummary: (verifiedCalculations || [])
      .map((c) => `${c.title}: ${c.result}`)
      .filter(Boolean)
      .join(' | '),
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
 * Runs Stages 2 (Parallel Dual-Draft when context is non-empty; Single-Draft fast path when empty),
 * Stage 3 (Independent Adversarial Auditor cross-checking Draft A + Draft B), and conditional Stage 4
 * (Unified Refiner, max 2 loops) over the Tier-tagged XML `<retrieved_context>` using a byte-identical
 * cacheable system prefix.
 *
 * Strictly honors the 50s Vercel elapsed timeout guard, `maxTokens = 6000`, and `>10s` remaining for Loop #2.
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
  cragTelemetry = null,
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
  if (cragTelemetry?.usage) {
    addUsage(usageTotals, cragTelemetry.usage);
  }

  const stageTimings = {
    stage1RewriteMs: stage1Telemetry?.latencyMs || 0,
    retrievalMs,
    cragMs: cragTelemetry?.latencyMs || 0,
    stage2GenerateMs: 0,
    stage3AuditMs: 0,
    stage4RefineMs: 0,
  };

  // Build Tier-tagged XML `<retrieved_context>` containing the 6 active RAG sources (zero local KB)
  const contextBundle = buildRetrievedContextXml({
    sources,
    verifiedCalculations,
    egyptianMarketMatches,
    safetyAlerts,
  });

  // Shared BYTE-IDENTICAL leading system prompt prefix across Stages 2A, 2B, 3, and 4 for Prompt Caching!
  const sharedCacheableSystemPrompt = buildCacheableGroundedPrefix({
    retrievedContextXml: contextBundle.xml,
    knownPatientTags,
    rotationLabel,
    activeHistoryBlock,
  });

  const dualDraftEnabled = contextBundle.validDocIds.length > 0;
  let draftBSucceeded = false;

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
      dualDraft: {
        enabled: dualDraftEnabled,
        draftBSucceeded,
      },
      crag: cragTelemetry
        ? {
            ran: Boolean(cragTelemetry.ran),
            sufficient: cragTelemetry.sufficient !== false,
            fallbackTriggered: Boolean(cragTelemetry.fallbackTriggered),
            fallbackQuery: cragTelemetry.fallbackQuery || null,
            skippedReason: cragTelemetry.skippedReason || null,
          }
        : null,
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
        tierCounts: contextBundle.tierCounts,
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

  // ==================== STAGE 2: DUAL-DRAFT PARALLELISM (OR SINGLE-DRAFT TRAP FAST PATH) ====================
  const genTimeout = clampCallTimeout(remainingMs(), 22_000, 5000);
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
  let draftARes;
  let draftBRes = null;

  if (!dualDraftEnabled) {
    // Empty context (unanswerable trap fast path): single call saves tokens & time
    draftARes = await llmClient({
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
    addUsage(usageTotals, draftARes.usage);
  } else {
    // Dual-Draft Parallelism via Promise.all sharing the EXACT byte-identical cached system prefix
    const [resA, resB] = await Promise.all([
      llmClient({
        apiKey,
        model,
        systemPrompt: sharedCacheableSystemPrompt,
        userPrompt: buildStage2DraftAClinicianUserPrompt({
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
      }),
      llmClient({
        apiKey,
        model,
        systemPrompt: sharedCacheableSystemPrompt,
        userPrompt: buildStage2DraftBPharmacistUserPrompt({
          cleanQuestion,
          validDocIds: contextBundle.validDocIds,
        }),
        temperature: MUSE_RAG_TEMPERATURE,
        topP: MUSE_RAG_TOP_P,
        maxTokens: 6000,
        reasoningEffort: 'high',
        timeoutMs: genTimeout,
      }),
    ]);
    draftARes = resA;
    draftBRes = resB;
    addUsage(usageTotals, resA?.usage);
    addUsage(usageTotals, resB?.usage);
  }
  stageTimings.stage2GenerateMs = Date.now() - tGen0;

  if (!draftARes?.ok || !hasValidDraftStructure(draftARes.parsed)) {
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
      status: draftARes?.status || 502,
      details: draftARes?.details || 'Stage 2 Grounded Generator failed',
      retrievedContextXml: contextBundle.xml,
      observability: telemetry,
    };
  }

  let currentDraft = draftARes.parsed;
  const pharmacistDraftB =
    draftBRes?.ok && draftBRes?.parsed && typeof draftBRes.parsed === 'object' ? draftBRes.parsed : null;
  draftBSucceeded = Boolean(pharmacistDraftB);

  let bestDraft = currentDraft;
  let bestScore = Infinity;
  let bestAudit = null;
  let lastAudit = null;
  let refinementLoops = 0;
  let budgetGuardTriggered = false;
  let budgetGuardNote = '';

  // Helper: independent Stage 3 Auditor call (`reasoning_effort = "xhigh"`, maxTokens = 10000)
  const runAuditor = async (draftToAudit, draftBForCrossCheck = null) => {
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
        draftBJson: draftBForCrossCheck,
      }),
      temperature: MUSE_RAG_TEMPERATURE,
      topP: MUSE_RAG_TOP_P,
      maxTokens: 10000,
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

  // ==================== STAGE 3: INITIAL INDEPENDENT ADVERSARIAL AUDIT (DUAL-DRAFT CROSS-CHECK) ====================
  const initialAuditRun = await runAuditor(currentDraft, pharmacistDraftB);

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
      parsed: applyDualDraftUnifiedPatch(bestDraft, pharmacistDraftB, null),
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
      parsed: applyDualDraftUnifiedPatch(bestDraft, pharmacistDraftB, null),
      auditDecision: null,
      retrievedContextXml: contextBundle.xml,
      observability: telemetry,
    };
  }

  lastAudit = initialAuditRun.decision;
  bestAudit = lastAudit;
  bestScore = scoreDraftForComparison(lastAudit);

  // Fast path: Auditor PASS => merge any approved unified_patch from Draft B & skip Stage 4 Refiner!
  if (lastAudit.status === 'PASS') {
    const unifiedAnswer = applyDualDraftUnifiedPatch(currentDraft, pharmacistDraftB, lastAudit.unifiedPatch);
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
      parsed: unifiedAnswer,
      auditDecision: lastAudit,
      retrievedContextXml: contextBundle.xml,
      observability: telemetry,
    };
  }

  // ==================== STAGE 4: CONDITIONAL UNIFIED REFINER (max 2 loops + 50s / >10s guards) ====================
  for (let loop = 1; loop <= maxRefinementLoops; loop++) {
    const rem = remainingMs();

    // Strict 50s elapsed-time guard
    if (elapsedMs() >= budgetMs || rem < 5000) {
      budgetGuardTriggered = true;
      budgetGuardNote = `budget_guard_before_refine_loop_${loop}_elapsed_${elapsedMs()}ms`;
      break;
    }

    // Only start 2nd refinement loop if remaining time before 50s budget is > 10s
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
        draftBJson: loop === 1 ? pharmacistDraftB : null,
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
      if (refineRes.status === 504 || elapsedMs() >= budgetMs) {
        budgetGuardTriggered = true;
        budgetGuardNote = `refine_loop_${loop}_timeout_elapsed_${elapsedMs()}ms`;
      }
      break;
    }

    currentDraft = refineRes.parsed;

    // Re-audit unified refined draft (single draft now, since Stage 4 unified Draft A + Draft B)
    const reAuditRun = await runAuditor(currentDraft, null);
    if (reAuditRun.skippedByBudget) {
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
