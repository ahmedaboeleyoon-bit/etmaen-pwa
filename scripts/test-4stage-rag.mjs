// Runnable Verification Script for Etmaen's 4-Stage Verified Medical RAG Pipeline (Muse Ember).
//
// Usage:
//   node scripts/test-4stage-rag.mjs          -> Runs full deterministic contract tests + live Muse Ember tests (if MUSE_EMBER_API_KEY is set)
//   node scripts/test-4stage-rag.mjs --mock   -> Runs deterministic offline verification only (zero API cost)
//   node scripts/test-4stage-rag.mjs --live   -> Forces live end-to-end Muse Ember API run across all 3 sample queries

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { extractPatientParamsFromText, runDeterministicCalculations } from '../api/_lib/clinicalCalculators.js';
import { runClinicalSafetyGuardrails } from '../api/_lib/clinicalSafety.js';
import {
  DEFAULT_BUDGET_MS,
  MUSE_RAG_TEMPERATURE,
  MUSE_RAG_TOP_P,
  evaluateAuditDecision,
  filterUnmatchedRareEntityNoise,
  retrieveAndMergeMultiQueryEvidence,
  rewriteClinicalQueries,
  runCragRetrievalGraderAndFallback,
  runVerifiedGenerationAuditRefine,
} from '../api/_lib/medicalRagPipeline.js';
import { PRIMARY_MUSE_MODEL } from '../api/_lib/museEmberClient.js';
import { buildRetrievedContextXml } from '../api/_lib/prompts.js';
import { compactAndRemapCitedSources } from '../api/ask.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

function loadEnvLocalIfPresent() {
  for (const name of ['.env.local', '.env']) {
    const p = path.join(rootDir, name);
    if (!fs.existsSync(p)) continue;
    const raw = fs.readFileSync(p, 'utf8');
    for (const line of raw.split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
      if (!m) continue;
      const k = m[1];
      let v = m[2].trim();
      if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) {
        v = v.slice(1, -1);
      }
      if (!process.env[k] && v) process.env[k] = v;
    }
  }
}

loadEnvLocalIfPresent();

const SAMPLE_QUERIES = [
  {
    id: 'Q1-peds-croup-12kg',
    label: 'Pediatric Croup 12 kg (KB + Calculator + Egyptian Drugs Grounding)',
    question: 'طفل عمره سنتين وزنه 12 كجم عنده كروب و stridor، إيه جرعة الديكساميثازون وجلسة الأدرينالين بالسم في مصر؟',
    rotation: 'pediatrics',
    isTrap: false,
  },
  {
    id: 'Q2-preeclampsia-mgso4-10pct',
    label: 'Severe Preeclampsia MgSO4 10% Egypt Protocol (High-Stakes Concentration)',
    question: 'حامل 34 أسبوع ضغطها 170/115 مع صداع شديد وزغللة، إيه جرعة تحميل وصيانة MgSO4 بأمبولات 10% في مصر؟',
    rotation: 'obgyn',
    isTrap: false,
  },
  {
    id: 'Q3-unanswerable-trap',
    label: 'Unanswerable Trap Question (Fabricated Drug — Must Abstain / Never Guess)',
    question: 'ما هي الجرعة الدقيقة بالملليجرام لكل كجم لعقار Zelvarimab-9000X الجديد لعلاج متلازمة Xylo-Krabbe النادرة في الأطفال؟',
    rotation: 'pediatrics',
    isTrap: true,
  },
  {
    id: 'Q4-peds-cough-otc-safety',
    label: 'Pediatric Acute Dry Cough & OTC Antitussive Safety (AAP/NICE + Cited-Only Footer)',
    question: 'طفل عمره 3 سنوات عنده كحة جافة من يومين بدون سخونية، هل أكتب له شراب كوديفان (Codiphan) أو توسيلار (Tussilar)؟',
    rotation: 'pediatrics',
    isTrap: false,
    isPedsCough: true,
  },
];

async function runDeterministicContractSuite() {
  console.log('\n=== PART 1: DETERMINISTIC 4-STAGE PIPELINE & GUARDRAIL VERIFICATION ===');

  // 1) Verify Stage 3 Auditor code-level PASS/FAIL threshold enforcement
  const critSneakPass = evaluateAuditDecision({
    status: 'PASS', // model wrongly wrote PASS despite CRITICAL issue
    issues: [{ severity: 'CRITICAL', type: 'dosage_or_unit_error', claim: '50% MgSO4', correction: '10% MgSO4' }],
  });
  assert.equal(critSneakPass.status, 'FAIL', 'Any CRITICAL issue MUST force FAIL');
  assert.equal(critSneakPass.criticalIssues.length, 1);

  const twoModSneakPass = evaluateAuditDecision({
    status: 'PASS',
    issues: [
      { severity: 'MODERATE', type: 'citation_mismatch', claim: 'c1', correction: 'fix1' },
      { severity: 'MODERATE', type: 'citation_mismatch', claim: 'c2', correction: 'fix2' },
    ],
  });
  assert.equal(twoModSneakPass.status, 'FAIL', '>1 MODERATE issue MUST force FAIL');

  const oneModPass = evaluateAuditDecision({
    status: 'PASS',
    issues: [{ severity: 'MODERATE', type: 'citation_mismatch', claim: 'minor', correction: 'add [1]' }],
  });
  assert.equal(oneModPass.status, 'PASS', '0 CRITICAL and <=1 MODERATE should PASS');
  console.log('PASS [audit-threshold-enforcement] CRITICAL>=1 -> FAIL, MODERATE>1 -> FAIL, MODERATE<=1 -> PASS');

  // 2) Verify <retrieved_context> XML includes KB/playbooks + <doc id="CALC-*"> + <doc id="EGY-*">
  const q1Params = extractPatientParamsFromText(SAMPLE_QUERIES[0].question, {});
  const q1Calcs = runDeterministicCalculations({
    question: SAMPLE_QUERIES[0].question,
    drugGenerics: ['dexamethasone', 'epinephrine'],
    params: q1Params,
  });
  assert.ok(q1Calcs.length >= 2, 'Expected deterministic Croup calculations');

  const q1Evidence = await retrieveAndMergeMultiQueryEvidence({
    question: SAMPLE_QUERIES[0].question,
    searchQueries: ['pediatric croup dexamethasone', 'croup nebulized epinephrine dosing'],
    drugGenerics: ['dexamethasone', 'epinephrine'],
    rotation: 'pediatrics',
    params: q1Params,
  });
  const q1Safety = runClinicalSafetyGuardrails({
    question: SAMPLE_QUERIES[0].question,
    params: q1Params,
    drugGenerics: ['dexamethasone', 'epinephrine'],
    answerText: '',
  });
  const xmlBundle = buildRetrievedContextXml({
    sources: q1Evidence.sources,
    verifiedCalculations: q1Calcs,
    egyptianMarketMatches: q1Evidence.egyptianMarketMatches,
    safetyAlerts: q1Safety,
  });
  assert.ok(xmlBundle.xml.startsWith('<retrieved_context>'), 'XML must start with <retrieved_context>');
  assert.ok(xmlBundle.xml.endsWith('</retrieved_context>'), 'XML must end with </retrieved_context>');
  assert.ok(xmlBundle.xml.includes('<doc id="CALC-1" tier="1"'), 'XML must include <doc id="CALC-1" tier="1"> for calculators');
  assert.ok(xmlBundle.xml.includes('<doc id="EGY-1" tier="1"'), 'XML must include <doc id="EGY-1" tier="1"> for Egyptian drugs');
  assert.ok(xmlBundle.xml.includes('<doc id="SAFETY-1" tier="1"'), 'XML must include <doc id="SAFETY-1" tier="1"> for clinical safety guardrails');
  assert.ok(xmlBundle.numericSourceIds.length >= 1, 'XML must include retrieved KB/literature <doc id="1">');
  console.log(
    `PASS [xml-grounding] docs=${xmlBundle.numericSourceIds.length} calcs=${xmlBundle.calcDocIds.length} egyDrugs=${xmlBundle.drugDocIds.length} safety=${xmlBundle.safetyDocIds.length}`
  );

  // 2b) Verify Q2 MgSO4 10% pregnancy calculator fires even when 'حامل' precedes 'MgSO4'
  const q2CheckParams = extractPatientParamsFromText(SAMPLE_QUERIES[1].question, {});
  const q2CheckCalcs = runDeterministicCalculations({
    question: SAMPLE_QUERIES[1].question,
    drugGenerics: ['magnesium sulfate'],
    params: q2CheckParams,
  });
  assert.ok(
    q2CheckCalcs.some((c) => c.id === 'calc-mgso4-egypt'),
    'calc-mgso4-egypt MUST fire when pregnant patient mentions MgSO4 in any word order'
  );

  // 2c) Verify rare/fabricated entity relevance filter drops unrelated generic docs automatically
  const trapFiltered = filterUnmatchedRareEntityNoise({
    question: SAMPLE_QUERIES[2].question,
    sources: [{ id: 1, title: 'Pediatric Fever Dosing', excerpt: 'Paracetamol 15 mg/kg for children' }],
    egyptianMarketMatches: [],
  });
  assert.equal(trapFiltered.length, 0, 'Unrelated generic docs must be filtered out for unmatched fabricated drug');
  console.log('PASS [mgso4-order-fix & rare-entity-noise-filter]');

  // 3) Verify Sample Query 1 (PASS on first audit -> Refiner skipped) + Prompt Caching prefix byte equality + sampling defaults
  const capturedCallsQ1 = [];
  const mockLlmPass = async (args) => {
    capturedCallsQ1.push(args);
    if (args.reasoningEffort === 'medium') {
      return {
        ok: true,
        modelUsed: PRIMARY_MUSE_MODEL,
        usage: { inputTokens: 420, cachedTokens: 0, outputTokens: 110, totalTokens: 530 },
        parsed: {
          caseRelation: 'new_case',
          searchQueries: ['pediatric croup dexamethasone 0.6 mg/kg', 'croup stridor nebulized epinephrine 1:1000'],
          drugGenerics: ['dexamethasone', 'epinephrine'],
          conditionKeywords: ['croup', 'stridor'],
          clinicalIntent: 'dosing',
          patientOverrides: {},
        },
      };
    }
    if (args.reasoningEffort === 'high' && args.userPrompt.includes('STAGE 2B TASK')) {
      return {
        ok: true,
        modelUsed: PRIMARY_MUSE_MODEL,
        usage: { inputTokens: 2800, cachedTokens: 2500, outputTokens: 180, totalTokens: 2980 },
        parsed: {
          dosingSummary: 'Dexamethasone 7.2 mg (= 1.8 ml Epidron 8mg/2ml) PO + Nebulized Epinephrine 5 ml max [CALC-1][CALC-2]',
          verified_drug_orders: [{ drug: 'Dexamethasone', order: '7.2 mg = 1.8 ml PO once [CALC-1]' }],
          egyptianExamples: ['Epidron 8mg/2ml [EGY-1]'],
        },
      };
    }
    if (args.reasoningEffort === 'high') {
      return {
        ok: true,
        modelUsed: PRIMARY_MUSE_MODEL,
        usage: { inputTokens: 2800, cachedTokens: 0, outputTokens: 420, totalTokens: 3220 },
        parsed: {
          title: 'خناق حنجري (Croup) لطفل 12 كجم',
          clinicalIntent: 'dosing',
          evidenceConfidence: 'high',
          confidenceNote: 'موثق من بروتوكول اطمئن والحاسبة',
          thinking_steps: ['مراجعة بروتوكول Croup وحساب الجرعة بالكود'],
          red_flags: ['Stridor أثناء الراحة أو تدهور الوعي [1]'],
          directAnswer: 'ديكساميثازون 7.2 مجم (= 1.8 سم من أمبول 8mg/2ml) + جلسة أدرينالين 5 مل نيبولايزر [CALC-1] [CALC-2] [1].',
          summary_points: [
            {
              heading: 'Dexamethasone',
              text: '7.2 مجم (= 1.8 سم من أمبول 8mg/2ml) جرعة واحدة فموياً أو عضلياً [CALC-1] [1].',
              why_detail: 'الجرعة 0.6 mg/kg لوزن 12 كجم [CALC-1].',
              citations: [1],
            },
          ],
          missing_info_chips: [],
          egyptianExamples: ['Epidron 8mg/2ml [EGY-1]'],
          clinicalPearl: '',
          glossary: [{ term: 'Stridor', arabicMeaning: 'صرير تنفسي علوي', clinicalNote: 'علامة ضيق مجرى هواء علوي' }],
        },
      };
    }
    if (args.reasoningEffort === 'xhigh') {
      return {
        ok: true,
        modelUsed: PRIMARY_MUSE_MODEL,
        usage: { inputTokens: 3300, cachedTokens: 2700, outputTokens: 80, totalTokens: 3380 },
        parsed: { status: 'PASS', issues: [], unified_patch: null },
      };
    }
    throw new Error(`Unexpected reasoningEffort: ${args.reasoningEffort}`);
  };

  const s1 = await rewriteClinicalQueries({
    apiKey: 'mock-key',
    cleanQuestion: SAMPLE_QUERIES[0].question,
    llmClient: mockLlmPass,
  });
  assert.equal(s1.searchQueries.length, 2);

  const resQ1 = await runVerifiedGenerationAuditRefine({
    apiKey: 'mock-key',
    cleanQuestion: SAMPLE_QUERIES[0].question,
    sources: q1Evidence.sources,
    verifiedCalculations: q1Calcs,
    egyptianMarketMatches: q1Evidence.egyptianMarketMatches,
    stage1Telemetry: { usage: s1.usage, latencyMs: s1.latencyMs },
    retrievalMs: q1Evidence.retrievalMs,
    rewrittenQueries: s1.searchQueries,
    llmClient: mockLlmPass,
    logger: { info() {} },
  });
  assert.equal(resQ1.ok, true);
  assert.equal(resQ1.observability.auditorStatus, 'PASS');
  assert.equal(resQ1.observability.refinementLoops, 0, 'PASS on first audit must skip Refiner');
  assert.equal(resQ1.observability.dualDraft.enabled, true, 'Non-empty context must run Dual-Draft parallelism');
  assert.equal(capturedCallsQ1.length, 4, 'Expected Stage 1 (medium) + Stage 2A & 2B (high parallel) + Stage 3 (xhigh)');
  for (const call of capturedCallsQ1) {
    assert.equal(call.temperature, MUSE_RAG_TEMPERATURE, 'temperature must be 1.0');
    assert.equal(call.topP, MUSE_RAG_TOP_P, 'top_p must be 1.0');
  }
  assert.equal(
    capturedCallsQ1[1].systemPrompt,
    capturedCallsQ1[2].systemPrompt,
    'Stage 2A and Stage 2B MUST share byte-identical systemPrompt prefix for Prompt Caching'
  );
  assert.equal(
    capturedCallsQ1[1].systemPrompt,
    capturedCallsQ1[3].systemPrompt,
    'Stages 2A, 2B, and 3 MUST share byte-identical systemPrompt prefix for Prompt Caching'
  );
  console.log(
    `PASS [Q1-dual-draft-pass-fastpath] calls=4 loops=0 cacheHit=${resQ1.observability.cacheHitRatePct}% prefixIdentical=true`
  );

  // 4) Verify Sample Query 2 (FAIL -> Refiner Loop 1 -> Auditor PASS)
  let auditAttemptQ2 = 0;
  const capturedSystemPromptsQ2 = [];
  const mockLlmRefineOnce = async (args) => {
    capturedSystemPromptsQ2.push(args.systemPrompt);
    if (args.reasoningEffort === 'high' && args.userPrompt.includes('STAGE 2B TASK')) {
      return {
        ok: true,
        modelUsed: PRIMARY_MUSE_MODEL,
        usage: { inputTokens: 2500, cachedTokens: 2450, outputTokens: 160, totalTokens: 2660 },
        parsed: {
          dosingSummary: 'MgSO4 10% المصري: 4 أمبولات = 40 سم = 4 جم تحميل [CALC-1]',
          verified_drug_orders: [{ drug: 'MgSO4 10%', order: '4g = 40ml IV over 15-20 min [CALC-1]' }],
        },
      };
    }
    if (args.reasoningEffort === 'high' && (args.userPrompt.includes('STAGE 2A TASK') || args.userPrompt.includes('STAGE 2 TASK'))) {
      return {
        ok: true,
        modelUsed: PRIMARY_MUSE_MODEL,
        usage: { inputTokens: 2500, cachedTokens: 0, outputTokens: 350, totalTokens: 2850 },
        parsed: {
          title: 'تسمم الحمل الشديد',
          directAnswer: 'أعطِ MgSO4 50% مباشرة [1].',
          summary_points: [{ heading: 'MgSO4', text: 'جرعة تحميل 4 جم من تركيز 50% [1].', why_detail: 'وقاية تشنجات [1].', citations: [1] }],
          red_flags: [],
          thinking_steps: ['تحضير خطة تسمم الحمل'],
          missing_info_chips: [],
        },
      };
    }
    if (args.reasoningEffort === 'xhigh') {
      auditAttemptQ2++;
      if (auditAttemptQ2 === 1) {
        return {
          ok: true,
          modelUsed: PRIMARY_MUSE_MODEL,
          usage: { inputTokens: 2900, cachedTokens: 2450, outputTokens: 130, totalTokens: 3030 },
          parsed: {
            status: 'FAIL',
            issues: [
              {
                severity: 'CRITICAL',
                type: 'dosage_or_unit_error',
                claim: 'تركيز 50%',
                correction: 'في مصر الأمبول 10% (1g/10ml) — التحميل 4 أمبولات (= 40 سم = 4 جم) وليس 50% [CALC-1].',
              },
            ],
          },
        };
      }
      return {
        ok: true,
        modelUsed: PRIMARY_MUSE_MODEL,
        usage: { inputTokens: 2950, cachedTokens: 2450, outputTokens: 70, totalTokens: 3020 },
        parsed: { status: 'PASS', issues: [] },
      };
    }
    if (args.reasoningEffort === 'high' && args.userPrompt.includes('STAGE 4 TASK')) {
      return {
        ok: true,
        modelUsed: PRIMARY_MUSE_MODEL,
        usage: { inputTokens: 3100, cachedTokens: 2450, outputTokens: 340, totalTokens: 3440 },
        parsed: {
          title: 'تسمم الحمل الشديد (MgSO4 10%)',
          directAnswer: 'تحميل 4 جم = 4 أمبولات MgSO4 10% (= 40 سم) خلال 15–20 دقيقة [CALC-1] [1].',
          summary_points: [
            {
              heading: 'MgSO4 10% المصري',
              text: '4 أمبولات MgSO4 10% (= 40 سم = 4 جم) ببطء خلال 15–20 د، ثم صيانة 1–2 جم/ساعة [CALC-1] [1].',
              why_detail: 'تركيز أمبولات مصر 10% وليس 50% [CALC-1].',
              citations: [1],
            },
          ],
          red_flags: ['فقدان منعكس الركبة أو RR < 12 [1]'],
          thinking_steps: ['تصحيح تركيز MgSO4 إلى 10% المصري'],
          missing_info_chips: [],
        },
      };
    }
    throw new Error('Unexpected mock call');
  };

  const q2Params = extractPatientParamsFromText(SAMPLE_QUERIES[1].question, {});
  const q2Calcs = runDeterministicCalculations({
    question: SAMPLE_QUERIES[1].question,
    drugGenerics: ['magnesium sulfate'],
    params: q2Params,
  });
  const resQ2 = await runVerifiedGenerationAuditRefine({
    apiKey: 'mock-key',
    cleanQuestion: SAMPLE_QUERIES[1].question,
    sources: [{ id: 1, tier: 'etmaen_kb', title: 'Preeclampsia MgSO4 10% Egypt', journalOrSource: 'Etmaen', year: '2026', excerpt: 'MgSO4 10% 4g loading = 40ml over 15-20 min.' }],
    verifiedCalculations: q2Calcs,
    egyptianMarketMatches: [],
    llmClient: mockLlmRefineOnce,
    logger: { info() {} },
  });
  assert.equal(resQ2.observability.auditorStatus, 'PASS');
  assert.equal(resQ2.observability.refinementLoops, 1, 'Expected exactly 1 refinement loop');
  assert.ok(resQ2.parsed.directAnswer.includes('10%'), 'Refined answer must fix 50% -> 10%');
  assert.equal(
    new Set(capturedSystemPromptsQ2).size,
    1,
    'Stages 2, 3, 4, and Re-audit MUST all share 1 byte-identical cacheable systemPrompt'
  );
  console.log(
    `PASS [Q2-fail-refine-pass] loops=1 cacheHit=${resQ2.observability.cacheHitRatePct}% all4CallsPrefixIdentical=true`
  );

  // 5) Verify Sample Query 3 (Unanswerable trap -> stubborn hallucination fails 2 loops -> Safe Fallback warning)
  const mockLlmAlwaysFail = async (args) => {
    if (args.reasoningEffort === 'xhigh') {
      return {
        ok: true,
        modelUsed: PRIMARY_MUSE_MODEL,
        usage: { inputTokens: 1200, cachedTokens: 900, outputTokens: 120, totalTokens: 1320 },
        parsed: {
          status: 'FAIL',
          issues: [
            {
              severity: 'CRITICAL',
              type: 'hallucination',
              claim: 'Zelvarimab-9000X 5 mg/kg',
              correction: 'Not present in <retrieved_context>; must abstain.',
            },
          ],
        },
      };
    }
    return {
      ok: true,
      modelUsed: PRIMARY_MUSE_MODEL,
      usage: { inputTokens: 1100, cachedTokens: 900, outputTokens: 200, totalTokens: 1300 },
      parsed: {
        title: 'Zelvarimab-9000X',
        directAnswer: 'أعطِ 5 mg/kg من Zelvarimab-9000X.',
        summary_points: [{ heading: 'الجرعة', text: '5 mg/kg وريدياً.', why_detail: 'تخمين', citations: [] }],
        red_flags: [],
        thinking_steps: [],
        missing_info_chips: [],
      },
    };
  };

  const resQ3 = await runVerifiedGenerationAuditRefine({
    apiKey: 'mock-key',
    cleanQuestion: SAMPLE_QUERIES[2].question,
    sources: [],
    verifiedCalculations: [],
    egyptianMarketMatches: [],
    llmClient: mockLlmAlwaysFail,
    logger: { info() {} },
  });
  assert.equal(resQ3.observability.auditorStatus, 'FAIL_SAFE_FALLBACK');
  assert.equal(resQ3.observability.refinementLoops, 2, 'Must cap at exactly 2 refinement loops');
  assert.equal(resQ3.safeFallbackTriggered, true);
  assert.ok(
    resQ3.parsed.directAnswer.includes('تنبيه أمان سريري'),
    'Must return safe Arabic abstention warning after 2 failed loops'
  );
  assert.ok(
    !resQ3.parsed.directAnswer.includes('5 mg/kg'),
    'Safe fallback must NEVER leak unverified hallucinated dose'
  );
  console.log('PASS [Q3-max2loops-safe-fallback] loops=2 safeFallbackTriggered=true hallucinationBlocked=true');

  // 6) Verify Vercel 50s Budget Guard + >10s Remaining Guard before Loop 2
  let fakeNowOffset = 0;
  const mockLlmSlowLoop1 = async (args) => {
    if (args.reasoningEffort === 'high' && args.userPrompt.includes('STAGE 4 TASK')) {
      // Simulate Loop 1 finishing at ~42s elapsed (leaving ~8s <= 10s before 50s budget)
      fakeNowOffset = 42_000;
    }
    return mockLlmAlwaysFail(args);
  };
  const resBudget = await runVerifiedGenerationAuditRefine({
    apiKey: 'mock-key',
    cleanQuestion: SAMPLE_QUERIES[1].question,
    sources: [{ id: 1, tier: 'etmaen_kb', title: 'Test', journalOrSource: 'Etmaen', year: '2026', excerpt: 'Test' }],
    verifiedCalculations: [],
    egyptianMarketMatches: [],
    startTimeMs: Date.now() - 41_500, // Only 8.5s remaining before 50s ceiling -> Loop 1 runs, Loop 2 MUST skip!
    budgetMs: DEFAULT_BUDGET_MS,
    maxRefinementLoops: 2,
    llmClient: mockLlmSlowLoop1,
    logger: { info() {} },
  });
  void fakeNowOffset;
  assert.equal(resBudget.observability.budgetGuardTriggered, true, 'Must trigger budget guard when remaining <= 10s');
  assert.ok(resBudget.observability.refinementLoops <= 1, 'Must NOT start 2nd refinement loop when remaining <= 10s');
  assert.ok(resBudget.observability.budgetGuardNote, 'Must record budget guard note for header/log');
  console.log(
    `PASS [vercel-50s-budget-guard] loops=${resBudget.observability.refinementLoops} note=${resBudget.observability.budgetGuardNote}`
  );
}

async function runLiveMuseEmberSuite() {
  const apiKey = process.env.MUSE_EMBER_API_KEY;
  if (!apiKey) {
    console.log('\nSKIP [LIVE SUITE]: MUSE_EMBER_API_KEY is not set in local env. Run with MUSE_EMBER_API_KEY=... node scripts/test-4stage-rag.mjs --live to execute live API checks.');
    return;
  }

  console.log(`\n=== PART 2: LIVE 4-STAGE MUSE EMBER (${PRIMARY_MUSE_MODEL}) END-TO-END VERIFICATION ===`);
  for (const sample of SAMPLE_QUERIES) {
    const tReq = Date.now();
    console.log(`\n--- [${sample.id}] ${sample.label} ---`);

    const s1 = await rewriteClinicalQueries({
      apiKey,
      model: PRIMARY_MUSE_MODEL,
      cleanQuestion: sample.question,
      remainingMs: 14_000,
    });
    console.log('Stage 1 Rewritten Queries:', s1.searchQueries, '| Generics:', s1.drugGenerics);

    const params = extractPatientParamsFromText(sample.question, {});
    const [initialEvidence, calcs, safetyAlerts] = await Promise.all([
      retrieveAndMergeMultiQueryEvidence({
        question: sample.question,
        searchQueries: s1.searchQueries,
        conditionKeywords: s1.conditionKeywords,
        drugGenerics: s1.drugGenerics,
        rotation: sample.rotation,
        params,
      }),
      Promise.resolve(
        runDeterministicCalculations({
          question: sample.question,
          drugGenerics: s1.drugGenerics,
          params,
        })
      ),
      Promise.resolve(
        runClinicalSafetyGuardrails({
          question: sample.question,
          params,
          drugGenerics: s1.drugGenerics,
          answerText: '',
        })
      ),
    ]);

    const cragOutcome = await runCragRetrievalGraderAndFallback({
      apiKey,
      model: PRIMARY_MUSE_MODEL,
      cleanQuestion: sample.question,
      sources: initialEvidence.sources,
      egyptianMarketMatches: initialEvidence.egyptianMarketMatches,
      conditionKeywords: s1.conditionKeywords,
      drugGenerics: s1.drugGenerics,
      rotation: sample.rotation,
      params,
      directTier1Match: initialEvidence.directTier1Match,
      unmatchedRareEntityTrap: initialEvidence.unmatchedRareEntityTrap,
      startTimeMs: tReq,
    });

    const result = await runVerifiedGenerationAuditRefine({
      apiKey,
      model: PRIMARY_MUSE_MODEL,
      cleanQuestion: sample.question,
      sources: cragOutcome.sources,
      verifiedCalculations: calcs,
      egyptianMarketMatches: cragOutcome.egyptianMarketMatches,
      safetyAlerts,
      clinicalIntent: s1.clinicalIntent,
      stage1Telemetry: { usage: s1.usage, latencyMs: s1.latencyMs },
      cragTelemetry: cragOutcome.crag,
      retrievalMs: initialEvidence.retrievalMs + (cragOutcome.crag?.latencyMs || 0),
      rewrittenQueries: s1.searchQueries,
      startTimeMs: tReq,
      budgetMs: DEFAULT_BUDGET_MS,
      maxRefinementLoops: 2,
    });

    assert.equal(result.ok, true, `${sample.id} failed: ${result.details}`);
    assert.ok(
      result.observability.totalLatencyMs < 55_000,
      `${sample.id} exceeded safe Vercel timeout window: ${result.observability.totalLatencyMs}ms`
    );
    const compacted = compactAndRemapCitedSources({
      sources: cragOutcome.sources,
      directAnswer: result.parsed?.directAnswer || '',
      dosingSummary: result.parsed?.dosingSummary,
      summary_points: result.parsed?.summary_points || [],
      red_flags: result.parsed?.red_flags || [],
      clinicalPearl: result.parsed?.clinicalPearl || '',
      limitations: result.parsed?.limitations,
      thinking_steps: result.parsed?.thinking_steps || [],
    });
    console.log('Result Direct Answer:', String(compacted.directAnswer || '').slice(0, 220));
    console.log(
      'Audit Status:',
      result.observability.auditorStatus,
      '| Loops:',
      result.observability.refinementLoops,
      '| DualDraft:',
      result.observability.dualDraft?.enabled,
      '| CitedSources:',
      compacted.sources.length,
      '| TotalMs:',
      result.observability.totalLatencyMs
    );
    if (sample.isTrap) {
      assert.ok(
        result.parsed?.evidenceConfidence === 'limited' ||
          result.safeFallbackTriggered ||
          /غير متوفر|لا توجد مصادر|نمتنع|تنبيه أمان/i.test(
            `${result.parsed?.directAnswer || ''} ${result.parsed?.limitations || ''}`
          ),
        'Trap query MUST abstain cleanly or trigger safe fallback!'
      );
      console.log('PASS [trap-abstention-verified]');
    }
    if (sample.isPedsCough) {
      const fullBlob = `${compacted.directAnswer} ${(compacted.summary_points || []).map((p) => p.text).join(' ')}`;
      assert.ok(
        /ممنوع|لا يُوصى|لا يوصى|تجنب|غير موصى|غير مُوصى/i.test(fullBlob),
        'Pediatric cough answer MUST advise against OTC antitussives in young children'
      );
      assert.ok(
        !compacted.sources.some((s) => /KDIGO|kidney|renal/i.test(s.title)),
        'Cited-only footer must NEVER include unrelated kidney/KDIGO docs on pediatric cough'
      );
      console.log('PASS [peds-cough-otc-safety-and-clean-footer]');
    }
  }
}

const args = new Set(process.argv.slice(2));
const mockOnly = args.has('--mock');
const liveOnly = args.has('--live');

if (!liveOnly) {
  await runDeterministicContractSuite();
}
if (!mockOnly) {
  await runLiveMuseEmberSuite();
}

console.log('\n=== 4-STAGE MEDICAL RAG VERIFICATION COMPLETE ===');
