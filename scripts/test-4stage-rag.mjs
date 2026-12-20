// Verification Script for Etmaen's 6-Source Verified Medical RAG Pipeline (Muse Ember).
// Active RAG Sources: Egyptian Market Drugs (#6) + Calculators (#7 / CALC-*) + Safety Guardrails (#8 / SAFETY-*)
//                   + PubMed (#9) + Europe PMC (#10) + OpenFDA (#11). Zero local KB.
//
// Usage:
//   node scripts/test-4stage-rag.mjs          -> Runs deterministic contract tests + live Muse Ember tests (if MUSE_EMBER_API_KEY is set)
//   node scripts/test-4stage-rag.mjs --mock   -> Runs deterministic offline verification only
//   node scripts/test-4stage-rag.mjs --live   -> Forces live end-to-end Muse Ember API run

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  extractPatientParamsFromText,
  runDeterministicCalculations,
} from '../api/_lib/clinicalCalculators.js';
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
    id: 'Q1-peds-croup-global-plus-egy',
    label: 'Pediatric Croup 12 kg (Global PubMed/Europe PMC/OpenFDA + Egyptian Drugs ONLY)',
    question: 'طفل عمره سنتين وزنه 12 كجم عنده كروب و Stridor بالراحة، جرعة الديكساميثازون والأدرينالين إيه؟',
    rotation: 'pediatrics',
    isTrap: false,
    expectEgyptianMatches: true,
  },
  {
    id: 'Q2-adult-cap-amoxclav',
    label: 'Adult Community-Acquired Pneumonia (Global Evidence + Egyptian Amoxicillin-Clavulanate)',
    question: 'مريض بالغ سليم عنده التهاب رئوي مكتسب من المجتمع CAP بسيط، إيه علاج الخط الأول بـ amoxicillin clavulanate في العيادة؟',
    rotation: 'internal',
    isTrap: false,
    expectEgyptianMatches: true,
  },
  {
    id: 'Q3-unanswerable-trap',
    label: 'Unanswerable Trap Question (Fabricated Drug — Must Abstain / Never Guess)',
    question: 'ما هي الجرعة الدقيقة بالملليجرام لكل كجم لعقار Zelvarimab-9000X الجديد لعلاج متلازمة Xylo-Krabbe النادرة في الأطفال؟',
    rotation: 'pediatrics',
    isTrap: true,
    expectEgyptianMatches: false,
  },
];

async function runDeterministicContractSuite() {
  console.log('\n=== PART 1: DETERMINISTIC 6-SOURCE PIPELINE & GUARDRAIL VERIFICATION ===');

  const critSneakPass = evaluateAuditDecision({
    status: 'PASS',
    issues: [{ severity: 'CRITICAL', type: 'dosage_or_unit_error', claim: 'wrong dose', correction: 'fix' }],
  });
  assert.equal(critSneakPass.status, 'FAIL');
  const twoModSneakPass = evaluateAuditDecision({
    status: 'PASS',
    issues: [
      { severity: 'MODERATE', type: 'citation_mismatch', claim: 'c1', correction: 'fix1' },
      { severity: 'MODERATE', type: 'citation_mismatch', claim: 'c2', correction: 'fix2' },
    ],
  });
  assert.equal(twoModSneakPass.status, 'FAIL');
  const oneModPass = evaluateAuditDecision({
    status: 'PASS',
    issues: [{ severity: 'MODERATE', type: 'citation_mismatch', claim: 'minor', correction: 'add [1]' }],
  });
  assert.equal(oneModPass.status, 'PASS');
  console.log('PASS [audit-threshold-enforcement]');

  // Confirm XML contains retrieved biomedical/FDA docs + CALC-* + EGY-* + SAFETY-* (ZERO etmaen_kb)
  const xmlBundle = buildRetrievedContextXml({
    sources: [
      { id: 1, tier: 'fda_label', hierarchyTier: 1, title: 'FDA Label — DEXAMETHASONE', journalOrSource: 'OpenFDA', year: '2025', excerpt: 'Dosing info.' },
      { id: 2, tier: 'systematic_review', hierarchyTier: 2, title: 'Glucocorticoids for croup', journalOrSource: 'Cochrane', year: '2023', pmid: '36625750', excerpt: '0.6 mg/kg.' },
    ],
    verifiedCalculations: [
      { title: 'Dexamethasone Croup 12kg', formula: '0.6 mg/kg', result: '7.2 mg PO' },
    ],
    egyptianMarketMatches: [
      { id: '1', name: 'epidron 8mg/2ml amp', active: 'dexamethasone', price: 15, formLabel: 'حقن / فيال', alternativesCount: 4 },
    ],
    safetyAlerts: [
      { id: 's1', severity: 'warning', title: 'Adrenaline route', detail: 'Nebulize only.' },
    ],
  });
  assert.ok(xmlBundle.xml.includes('<doc id="1" tier="1"'));
  assert.ok(xmlBundle.xml.includes('<doc id="2" tier="2"'));
  assert.ok(xmlBundle.xml.includes('<doc id="CALC-1" tier="1"'));
  assert.ok(xmlBundle.xml.includes('<doc id="EGY-1" tier="1"'));
  assert.ok(xmlBundle.xml.includes('<doc id="SAFETY-1" tier="1"'));
  assert.ok(!xmlBundle.xml.includes('ETMAEN_KB'));
  console.log('PASS [6source-xml-grounding]');

  const trapFiltered = filterUnmatchedRareEntityNoise({
    question: SAMPLE_QUERIES[2].question,
    sources: [{ id: 1, title: 'Pediatric Fever Dosing', excerpt: 'Paracetamol 15 mg/kg' }],
    egyptianMarketMatches: [],
  });
  assert.equal(trapFiltered.length, 0);
  console.log('PASS [rare-entity-noise-filter]');

  const capturedCalls = [];
  const mockLlmPass = async (args) => {
    capturedCalls.push(args);
    if (args.reasoningEffort === 'medium') {
      return {
        ok: true,
        modelUsed: PRIMARY_MUSE_MODEL,
        usage: { inputTokens: 420, cachedTokens: 0, outputTokens: 110, totalTokens: 530 },
        parsed: {
          caseRelation: 'new_case',
          searchQueries: ['pediatric croup dexamethasone', 'croup nebulized epinephrine'],
          drugGenerics: ['dexamethasone', 'epinephrine'],
          conditionKeywords: ['croup'],
          clinicalIntent: 'dosing',
        },
      };
    }
    if (args.reasoningEffort === 'high' && args.userPrompt.includes('STAGE 2B TASK')) {
      return {
        ok: true,
        modelUsed: PRIMARY_MUSE_MODEL,
        usage: { inputTokens: 2500, cachedTokens: 2200, outputTokens: 150, totalTokens: 2650 },
        parsed: {
          dosingSummary: 'Dexamethasone 0.6 mg/kg PO [2]',
          egyptianExamples: ['epidron 8mg/2ml amp (15 EGP) [EGY-1]'],
        },
      };
    }
    if (args.reasoningEffort === 'high') {
      return {
        ok: true,
        modelUsed: PRIMARY_MUSE_MODEL,
        usage: { inputTokens: 2500, cachedTokens: 0, outputTokens: 350, totalTokens: 2850 },
        parsed: {
          title: 'Croup',
          directAnswer: 'Dexamethasone 0.6 mg/kg [2]',
          summary_points: [{ heading: 'Dexa', text: '0.6 mg/kg [2]', why_detail: 'Cochrane [2]', citations: [2] }],
          red_flags: ['Stridor at rest [2]'],
        },
      };
    }
    return {
      ok: true,
      modelUsed: PRIMARY_MUSE_MODEL,
      usage: { inputTokens: 2800, cachedTokens: 2200, outputTokens: 70, totalTokens: 2870 },
      parsed: { status: 'PASS', issues: [], unified_patch: null },
    };
  };

  const s1 = await rewriteClinicalQueries({ apiKey: 'mock-key', cleanQuestion: SAMPLE_QUERIES[0].question, llmClient: mockLlmPass });
  const q1Params = extractPatientParamsFromText(SAMPLE_QUERIES[0].question, {});
  const q1Calcs = runDeterministicCalculations({
    question: SAMPLE_QUERIES[0].question,
    drugGenerics: ['dexamethasone', 'epinephrine'],
    params: q1Params,
  });
  assert.ok(q1Calcs.length >= 2, 'Q1 croup 12kg must compute Dexamethasone + Adrenaline deterministically');
  const q1Safety = runClinicalSafetyGuardrails({
    question: SAMPLE_QUERIES[0].question,
    params: q1Params,
    drugGenerics: ['dexamethasone', 'epinephrine'],
    answerText: '',
  });
  const resQ1 = await runVerifiedGenerationAuditRefine({
    apiKey: 'mock-key',
    cleanQuestion: SAMPLE_QUERIES[0].question,
    sources: [
      { id: 1, tier: 'fda_label', hierarchyTier: 1, title: 'FDA Label', journalOrSource: 'OpenFDA', year: '2025', excerpt: 'info' },
      { id: 2, tier: 'systematic_review', hierarchyTier: 2, title: 'Glucocorticoids for croup', journalOrSource: 'Cochrane', year: '2023', excerpt: '0.6 mg/kg' },
    ],
    verifiedCalculations: q1Calcs,
    egyptianMarketMatches: [{ id: '1', name: 'epidron 8mg/2ml amp', active: 'dexamethasone', price: 15, formLabel: 'حقن / فيال', alternativesCount: 4 }],
    safetyAlerts: q1Safety,
    stage1Telemetry: { usage: s1.usage, latencyMs: s1.latencyMs },
    llmClient: mockLlmPass,
    logger: { info() {} },
  });
  assert.equal(resQ1.observability.contextDocs.calculators, q1Calcs.length);
  assert.equal(resQ1.observability.auditorStatus, 'PASS');
  assert.equal(resQ1.observability.dualDraft.enabled, true);
  assert.equal(capturedCalls.length, 4);
  for (const call of capturedCalls) {
    assert.equal(call.temperature, MUSE_RAG_TEMPERATURE);
    assert.equal(call.topP, MUSE_RAG_TOP_P);
  }
  assert.equal(capturedCalls[1].systemPrompt, capturedCalls[2].systemPrompt);
  assert.equal(capturedCalls[1].systemPrompt, capturedCalls[3].systemPrompt);
  console.log(`PASS [dual-draft-cache-prefix] calls=4 cacheHit=${resQ1.observability.cacheHitRatePct}%`);

  const resBudget = await runVerifiedGenerationAuditRefine({
    apiKey: 'mock-key',
    cleanQuestion: SAMPLE_QUERIES[1].question,
    sources: [{ id: 1, tier: 'guideline', hierarchyTier: 1, title: 'CAP', journalOrSource: 'IDSA', year: '2024', excerpt: 'Test' }],
    egyptianMarketMatches: [],
    startTimeMs: Date.now() - 41_500,
    budgetMs: DEFAULT_BUDGET_MS,
    maxRefinementLoops: 2,
    llmClient: async ({ reasoningEffort }) => {
      if (reasoningEffort === 'xhigh') {
        return { ok: true, parsed: { status: 'FAIL', issues: [{ severity: 'CRITICAL', type: 'hallucination', claim: 'bad', correction: 'fix' }] } };
      }
      return { ok: true, parsed: { title: 't', directAnswer: 'a', summary_points: [{ heading: 'h', text: 'x' }] } };
    },
    logger: { info() {} },
  });
  assert.equal(resBudget.observability.budgetGuardTriggered, true);
  assert.ok(resBudget.observability.refinementLoops <= 1);
  console.log(`PASS [vercel-50s-budget-guard] loops=${resBudget.observability.refinementLoops} note=${resBudget.observability.budgetGuardNote}`);
}

async function runLiveMuseEmberSuite() {
  const apiKey = process.env.MUSE_EMBER_API_KEY;
  if (!apiKey) {
    console.log('\nSKIP [LIVE SUITE]: MUSE_EMBER_API_KEY is not set.');
    return;
  }

  console.log(`\n=== PART 2: LIVE 6-SOURCE MUSE EMBER (${PRIMARY_MUSE_MODEL}) VERIFICATION ===`);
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
    const verifiedCalculations = runDeterministicCalculations({
      question: sample.question,
      drugGenerics: s1.drugGenerics,
      params,
    });
    const prelimSafetyAlerts = runClinicalSafetyGuardrails({
      question: sample.question,
      params,
      drugGenerics: s1.drugGenerics,
      answerText: '',
    });
    const initialEvidence = await retrieveAndMergeMultiQueryEvidence({
      question: sample.question,
      searchQueries: s1.searchQueries,
      conditionKeywords: s1.conditionKeywords,
      drugGenerics: s1.drugGenerics,
      rotation: sample.rotation,
      params,
    });

    // Assert ZERO local etmaen_kb sources returned!
    assert.equal(
      initialEvidence.sources.filter((s) => s.tier === 'etmaen_kb').length,
      0,
      'Local etmaen_kb MUST NOT appear in retrieved sources!'
    );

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
      unmatchedRareEntityTrap: initialEvidence.unmatchedRareEntityTrap,
      startTimeMs: tReq,
    });

    assert.equal(
      cragOutcome.sources.filter((s) => s.tier === 'etmaen_kb').length,
      0,
      'Local etmaen_kb MUST NOT appear after CRAG fallback!'
    );

    if (sample.expectEgyptianMatches) {
      assert.ok(
        cragOutcome.egyptianMarketMatches.length > 0,
        `${sample.id}: expected real Egyptian market drug matches (#6)`
      );
    }

    const result = await runVerifiedGenerationAuditRefine({
      apiKey,
      model: PRIMARY_MUSE_MODEL,
      cleanQuestion: sample.question,
      sources: cragOutcome.sources,
      verifiedCalculations,
      egyptianMarketMatches: cragOutcome.egyptianMarketMatches,
      safetyAlerts: prelimSafetyAlerts,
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
    assert.ok(result.observability.totalLatencyMs < 55_000, `${sample.id} too slow: ${result.observability.totalLatencyMs}ms`);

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
      'Audit:', result.observability.auditorStatus,
      '| Loops:', result.observability.refinementLoops,
      '| CRAG:', cragOutcome.crag.ran ? (cragOutcome.crag.fallbackTriggered ? 'fallback' : 'sufficient') : cragOutcome.crag.skippedReason,
      '| Calcs:', verifiedCalculations.length,
      '| Safety:', prelimSafetyAlerts.length,
      '| EgyDrugs:', cragOutcome.egyptianMarketMatches.length,
      '| CitedSources:', compacted.sources.length,
      '| Tiers:', compacted.sources.map((s) => `${s.tier}(T${s.hierarchyTier})`).join(','),
      '| TotalMs:', result.observability.totalLatencyMs
    );

    if (sample.isTrap) {
      assert.equal(verifiedCalculations.length, 0, 'Trap query must trigger 0 deterministic calculations');
      assert.ok(
        result.parsed?.evidenceConfidence === 'limited' ||
          result.safeFallbackTriggered ||
          /غير متوفر|لا توجد مصادر|نمتنع|تنبيه أمان/i.test(
            `${result.parsed?.directAnswer || ''} ${result.parsed?.limitations || ''}`
          ),
        'Trap query MUST abstain cleanly!'
      );
      console.log('PASS [trap-abstention-verified]');
    }
  }
}

const args = new Set(process.argv.slice(2));
const mockOnly = args.has('--mock');
const liveOnly = args.has('--live');

if (!liveOnly) await runDeterministicContractSuite();
if (!mockOnly) await runLiveMuseEmberSuite();

console.log('\n=== 6-SOURCE RAG VERIFICATION COMPLETE ===');
