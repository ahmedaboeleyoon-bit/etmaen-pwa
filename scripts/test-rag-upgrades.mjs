// Unit Tests for Streamlined 4-Source Verified Medical RAG Pipeline:
//   - #6: Egyptian Market Drug Database (`public/data/egyptian-drugs-index-v1.json`)
//   - #9: PubMed (NCBI E-utilities, 5-year human guidelines/SR/MA/RCT + fallback)
//   - #10: Europe PMC (5-year human guidelines/SR/MA/RCT + full abstracts + fallback)
//   - #11: OpenFDA (Official FDA Drug Labels)
//
// Confirms removed sources (#1–#5 local KB/playbooks/Rx/topics/formulary/procedures,
// #7 calculators in RAG, #8 safety guardrails in RAG) are completely disconnected from /api/ask.

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildEuropePmcFallbackQuery,
  buildEuropePmcFilteredQuery,
  buildPubMedFallbackQuery,
  buildPubMedFilteredQuery,
  classifyHierarchyTier,
  filterLiteratureByStudyQuality,
  rankEvidenceByHierarchy,
  searchEuropePmc,
  searchPubMed,
} from '../api/_lib/evidenceRetriever.js';
import {
  runCragRetrievalGraderAndFallback,
  runVerifiedGenerationAuditRefine,
} from '../api/_lib/medicalRagPipeline.js';
import { buildRetrievedContextXml } from '../api/_lib/prompts.js';
import { compactAndRemapCitedSources } from '../api/ask.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

let passed = 0;
function pass(name, detail = '') {
  passed += 1;
  console.log(`PASS [${name}]${detail ? ` ${detail}` : ''}`);
}

function runStaticDisconnectionTests() {
  const askSrc = fs.readFileSync(path.join(ROOT, 'api/ask.js'), 'utf8');
  const retSrc = fs.readFileSync(path.join(ROOT, 'api/_lib/evidenceRetriever.js'), 'utf8');
  const promptsSrc = fs.readFileSync(path.join(ROOT, 'api/_lib/prompts.js'), 'utf8');
  const vercelCfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'vercel.json'), 'utf8'));

  assert.ok(!/searchEtmaenKb|etmaen-kb\.json|egyptian-er-playbooks\.json/.test(retSrc), 'evidenceRetriever.js must NOT load or search local KB');
  assert.ok(!/runDeterministicCalculations/.test(askSrc), 'api/ask.js must NOT invoke runDeterministicCalculations');
  assert.ok(!/runClinicalSafetyGuardrails/.test(askSrc), 'api/ask.js must NOT invoke runClinicalSafetyGuardrails');
  assert.ok(/extractPatientParamsFromText/.test(askSrc), 'api/ask.js keeps extractPatientParamsFromText for parameter parsing only');
  assert.ok(/stripPHI/.test(askSrc), 'api/ask.js keeps stripPHI privacy scrubber');
  assert.ok(!/ETMAEN_KB|clinicalCalculators\.js|clinicalSafety\.js/.test(promptsSrc), 'prompts.js must NOT reference removed local KB/calc/safety sources');
  assert.equal(vercelCfg.functions['api/ask.js'].includeFiles, 'public/data/egyptian-drugs-index-v1.json');
  assert.equal(vercelCfg.functions['api/clinical-ask.js'].includeFiles, 'public/data/egyptian-drugs-index-v1.json');
  pass('static-4source-disconnection', 'No local KB, calculators, or safety guardrails wired into RAG or vercel bundle');
}

async function runRetrieverFilterAndHierarchyTests() {
  // 1) PubMed & Europe PMC strict filter query syntax
  const pmStrict = buildPubMedFilteredQuery('pediatric acute cough', 2026);
  assert.ok(pmStrict.includes('2021/01/01') && pmStrict.includes('2026/12/31'), 'PubMed must filter last 5 years');
  assert.ok(pmStrict.includes('humans[mh]'), 'PubMed must enforce humans[mh]');
  assert.ok(pmStrict.includes('practice guideline[pt]') && pmStrict.includes('systematic review[pt]') && pmStrict.includes('meta-analysis[pt]') && pmStrict.includes('randomized controlled trial[pt]'));
  assert.ok(pmStrict.includes('NOT "case reports"[pt]') && pmStrict.includes('NOT (animals[mh] NOT humans[mh])'));

  const epmcStrict = buildEuropePmcFilteredQuery('pediatric acute cough', 2026);
  assert.ok(epmcStrict.includes('PUB_YEAR:[2021 TO 2026]'), 'Europe PMC must filter last 5 years');
  assert.ok(epmcStrict.includes('PUB_TYPE:"Practice Guideline"') && epmcStrict.includes('PUB_TYPE:"Meta-Analysis"'));
  assert.ok(epmcStrict.includes('PUB_TYPE:"Case Reports"') && epmcStrict.includes('MESH:"Animals"'));

  // 2) Automatic broader fallback triggers ONLY when strict filter returns 0 results
  let pmCalls = 0;
  const pmResults = await searchPubMed('rare pediatric syndrome', {
    fetcher: async (url) => {
      if (url.includes('esearch')) {
        pmCalls += 1;
        if (pmCalls === 1) return { esearchresult: { idlist: [] } };
        return { esearchresult: { idlist: ['40000001'] } };
      }
      return {
        result: {
          '40000001': {
            title: 'Clinical Management of Rare Pediatric Syndrome in Humans',
            pubtype: ['Review'],
            pubdate: '2024 Mar',
            source: 'Pediatrics',
          },
        },
      };
    },
  });
  assert.equal(pmCalls, 2, 'PubMed must trigger fallback once when strict filter returns 0');
  assert.equal(pmResults.length, 1);

  let epmcCalls = 0;
  const epmcResults = await searchEuropePmc('pediatric croup', {
    fetcher: async () => {
      epmcCalls += 1;
      return {
        resultList: {
          result: [
            {
              title: 'AAP Clinical Practice Guideline for Croup in Children',
              pubTypeList: { pubType: ['Practice Guideline'] },
              pubYear: '2024',
              pmid: '39000111',
              abstractText: 'Dexamethasone 0.6 mg/kg is effective.',
            },
            {
              title: 'Effects of dexamethasone on airway inflammation in mice model',
              pubTypeList: { pubType: ['Journal Article'] },
              pubYear: '2024',
              pmid: '39000222',
              abstractText: 'Preclinical murine study.',
            },
          ],
        },
      };
    },
  });
  assert.equal(epmcCalls, 1, 'Europe PMC must NOT run fallback when strict query returned results');
  assert.equal(epmcResults.length, 1, 'Animal/murine paper must be filtered out');
  assert.equal(epmcResults[0].pmid, '39000111');
  assert.equal(buildPubMedFallbackQuery('test', 2026).includes('humans[mh]'), true);
  assert.equal(buildEuropePmcFallbackQuery('test', 2026).includes('PUB_YEAR:[2020 TO 2026]'), true);

  // 3) Quality filter excludes animal/in-vitro & pre-2020 case reports
  const qualityFiltered = filterLiteratureByStudyQuality([
    { tier: 'guideline', year: '2024', title: 'NICE Pediatric Cough Guideline', pubTypes: ['Practice Guideline'], isCaseReport: false },
    { tier: 'review', year: '2018', title: 'Rare cough etiology: a case report', pubTypes: ['Case Reports'], isCaseReport: true },
    { tier: 'review', year: '2024', title: 'In vitro antitussive activity in rat tracheal cell lines', pubTypes: ['Journal Article'], isCaseReport: false },
  ]);
  assert.equal(qualityFiltered.length, 1);
  assert.equal(qualityFiltered[0].title, 'NICE Pediatric Cough Guideline');

  // 4) Streamlined 4-Source Hierarchy: Tier 1 (Guidelines >=2022 + OpenFDA + EGY-*) > Tier 2 (SR/MA/RCT >=2021) > Tier 3 (older)
  assert.equal(classifyHierarchyTier({ tier: 'fda_label', year: '2025' }), 1);
  assert.equal(classifyHierarchyTier({ tier: 'guideline', year: '2024' }), 1);
  assert.equal(classifyHierarchyTier({ tier: 'systematic_review', year: '2023' }), 2);
  assert.equal(classifyHierarchyTier({ tier: 'rct', year: '2022' }), 2);
  assert.equal(classifyHierarchyTier({ tier: 'review', year: '2019' }), 3);

  const ranked = rankEvidenceByHierarchy([
    { tier: 'review', year: '2019', title: 'Old Narrative Review', excerpt: 'old', evidenceWeight: 70 },
    { tier: 'systematic_review', year: '2023', title: 'Cochrane SR 2023', excerpt: 'sr', evidenceWeight: 94 },
    { tier: 'guideline', year: '2024', title: 'NICE Guideline 2024', excerpt: 'recent guideline', evidenceWeight: 100 },
    { tier: 'fda_label', year: '2025', title: 'FDA Drug Label', excerpt: 'fda', evidenceWeight: 96 },
  ]);
  assert.equal(ranked.length, 3, 'Tier 3 old review must be omitted when Tier 1 & Tier 2 exist');
  assert.equal(ranked[0].hierarchyTier, 1);
  assert.equal(ranked[1].hierarchyTier, 1);
  assert.equal(ranked[2].hierarchyTier, 2);

  // 5) XML context must contain ONLY <doc id="1..N"> and <doc id="EGY-*"> (ZERO CALC-* or SAFETY-*)
  const xmlBundle = buildRetrievedContextXml({
    sources: ranked,
    egyptianMarketMatches: [{ id: '1', name: 'TestDrug', active: 'test', price: 25, formLabel: 'شراب' }],
  });
  assert.ok(xmlBundle.xml.includes('<doc id="1" tier="1"'));
  assert.ok(xmlBundle.xml.includes('<doc id="3" tier="2"'));
  assert.ok(xmlBundle.xml.includes('<doc id="EGY-1" tier="1"'));
  assert.ok(!xmlBundle.xml.includes('CALC-'), 'XML must NOT contain CALC-* docs');
  assert.ok(!xmlBundle.xml.includes('SAFETY-'), 'XML must NOT contain SAFETY-* docs');
  assert.ok(!xmlBundle.xml.includes('ETMAEN_KB'), 'XML must NOT contain ETMAEN_KB docs');
  pass('4source-filters-hierarchy-and-xml', 'Tier 1 (OpenFDA/Guideline/EGY-*), Tier 2 (SR/MA/RCT), Tier 3 demoted; 0 CALC/SAFETY/KB');
}

async function runCragTests() {
  let fallbackCalls = 0;
  const cragRes = await runCragRetrievalGraderAndFallback({
    apiKey: 'mock-key',
    cleanQuestion: 'طفل 3 سنوات عنده كحة جافة، ما الخطة؟',
    sources: [
      { id: 1, tier: 'guideline', hierarchyTier: 1, year: '2024', title: 'KDIGO CKD Guideline', excerpt: 'Kidney disease...', evidenceWeight: 95 },
    ],
    unmatchedRareEntityTrap: false,
    startTimeMs: Date.now(),
    llmClient: async (opts) => {
      assert.equal(opts.reasoningEffort, 'low');
      assert.equal(opts.maxTokens, 400);
      return {
        ok: true,
        parsed: {
          sufficient: false,
          fallback_query: 'pediatric acute dry cough guideline AAP NICE OTC antitussive safety',
        },
        usage: { inputTokens: 200, cachedTokens: 0, outputTokens: 40, totalTokens: 240 },
      };
    },
    retrieverFn: async ({ englishQuery }) => {
      fallbackCalls += 1;
      assert.ok(englishQuery.includes('pediatric acute dry cough'));
      return {
        sources: [
          { tier: 'guideline', hierarchyTier: 1, year: '2024', title: 'AAP/NICE Pediatric Acute Cough Guideline', excerpt: 'Avoid OTC antitussives < 4-6y; supportive fluids, saline, honey > 1y.', evidenceWeight: 102 },
        ],
        egyptianMarketMatches: [],
      };
    },
  });
  assert.equal(fallbackCalls, 1, 'CRAG must execute at most 1 fallback retrieval');
  assert.equal(cragRes.crag.ran, true);
  assert.equal(cragRes.crag.fallbackTriggered, true);
  assert.ok(cragRes.sources[0].title.includes('Pediatric Acute Cough'), 'New relevant guideline must rank first');

  let shouldNotCall = 0;
  const skipSlow = await runCragRetrievalGraderAndFallback({
    apiKey: 'mock-key',
    cleanQuestion: 'طفل عنده كحة',
    sources: [],
    startTimeMs: Date.now() - 16_000,
    llmClient: async () => { shouldNotCall += 1; return { ok: true, parsed: {} }; },
  });
  assert.equal(shouldNotCall, 0);
  assert.ok(skipSlow.crag.skippedReason.includes('gte_15000ms'));

  const skipTrap = await runCragRetrievalGraderAndFallback({
    apiKey: 'mock-key',
    cleanQuestion: 'جرعة Zelvarimab-9000X لمتلازمة Xylo-Krabbe',
    sources: [],
    unmatchedRareEntityTrap: true,
    startTimeMs: Date.now(),
    llmClient: async () => { shouldNotCall += 1; return { ok: true, parsed: {} }; },
  });
  assert.equal(shouldNotCall, 0);
  assert.equal(skipTrap.crag.skippedReason, 'rare_entity_trap');
  pass('crag-grader-and-guards', 'Runs on global results without playbook bypass; skips on >=15s & rare-entity trap');
}

async function runDualDraftAndContradictionTests() {
  const sampleSources = [
    { id: 1, tier: 'guideline', hierarchyTier: 1, title: 'Pediatric Croup Guideline', journalOrSource: 'AAP', year: '2024', excerpt: 'Dexamethasone 0.6 mg/kg PO once.' },
  ];
  const sampleDrugs = [
    { id: '1', name: 'Epidron 8mg/2ml amp', active: 'dexamethasone', price: 15, formLabel: 'حقن / فيال', alternativesCount: 5 },
  ];

  const prefixes = [];
  const callTags = [];
  const dualPass = await runVerifiedGenerationAuditRefine({
    apiKey: 'mock-key',
    cleanQuestion: 'طفل 12 كجم كروب',
    sources: sampleSources,
    egyptianMarketMatches: sampleDrugs,
    logger: { info: () => {} },
    llmClient: async ({ systemPrompt, userPrompt, reasoningEffort, maxTokens }) => {
      prefixes.push(systemPrompt);
      assert.equal(maxTokens, 6000);
      if (userPrompt.includes('STAGE 2A')) {
        callTags.push('2A');
        assert.equal(reasoningEffort, 'high');
        return {
          ok: true,
          parsed: {
            title: 'Croup',
            directAnswer: 'ديكساميثازون 0.6 mg/kg فموياً [1]',
            summary_points: [{ heading: 'ديكساميثازون', text: '0.6 mg/kg فموياً [1]', why_detail: 'يقلل التورم [1]', citations: [1] }],
            red_flags: ['Stridor بالراحة [1]'],
          },
          usage: { inputTokens: 1000, cachedTokens: 0, outputTokens: 200, totalTokens: 1200 },
        };
      }
      if (userPrompt.includes('STAGE 2B')) {
        callTags.push('2B');
        assert.equal(reasoningEffort, 'high');
        return {
          ok: true,
          parsed: {
            dosingSummary: 'Dexamethasone 0.6 mg/kg PO once [1]',
            verified_drug_orders: [{ drug: 'Dexamethasone', order: '0.6 mg/kg PO once [1]' }],
            egyptianExamples: ['Epidron 8mg/2ml (15 EGP) [EGY-1]'],
          },
          usage: { inputTokens: 1000, cachedTokens: 850, outputTokens: 120, totalTokens: 1120 },
        };
      }
      if (userPrompt.includes('STAGE 3')) {
        callTags.push('3');
        assert.equal(reasoningEffort, 'xhigh');
        assert.ok(userPrompt.includes('Draft A JSON') && userPrompt.includes('Draft B JSON'));
        return {
          ok: true,
          parsed: {
            status: 'PASS',
            issues: [],
            unified_patch: {
              dosingSummary: 'Dexamethasone 0.6 mg/kg PO once [1]',
              egyptianExamples: ['Epidron 8mg/2ml (15 EGP) [EGY-1]'],
            },
          },
          usage: { inputTokens: 1000, cachedTokens: 850, outputTokens: 80, totalTokens: 1080 },
        };
      }
      throw new Error('Unexpected call');
    },
  });
  assert.equal(dualPass.observability.auditorStatus, 'PASS');
  assert.equal(dualPass.observability.dualDraft.enabled, true);
  assert.equal(dualPass.observability.dualDraft.draftBSucceeded, true);
  assert.ok(callTags.includes('2A') && callTags.includes('2B') && callTags.includes('3'));
  assert.equal(prefixes[0], prefixes[1]);
  assert.equal(prefixes[0], prefixes[2]);
  assert.ok(!('calculators' in dualPass.observability.contextDocs));
  assert.ok(!('safetyGuardrails' in dualPass.observability.contextDocs));

  let trapCalls = 0;
  const trapFast = await runVerifiedGenerationAuditRefine({
    apiKey: 'mock-key',
    cleanQuestion: 'جرعة Zelvarimab-9000X؟',
    sources: [],
    egyptianMarketMatches: [],
    logger: { info: () => {} },
    llmClient: async ({ userPrompt }) => {
      trapCalls += 1;
      assert.ok(!userPrompt.includes('STAGE 2B'));
      if (userPrompt.includes('STAGE 2')) {
        return {
          ok: true,
          parsed: { title: 'غير متوفر', directAnswer: 'لا توجد مصادر موثقة في PubMed أو Europe PMC أو OpenFDA.', summary_points: [{ heading: 'امتناع', text: 'غير متوفر.' }] },
        };
      }
      return { ok: true, parsed: { status: 'PASS', issues: [] } };
    },
  });
  assert.equal(trapCalls, 2);
  assert.equal(trapFast.observability.dualDraft.enabled, false);
  pass('dual-draft-and-single-trap-fastpath', 'Byte-identical cache prefix, Draft A+B cross-checked, empty-ctx fast path');
}

function runCitedOnlyFooterTests() {
  const compacted = compactAndRemapCitedSources({
    sources: [
      { id: 1, tier: 'guideline', title: 'KDIGO 2024 Chronic Kidney Disease Guideline', pmid: '11111111' },
      { id: 2, tier: 'fda_label', title: 'FDA Prescribing Information — DEXTROMETHORPHAN', pmid: null },
      { id: 3, tier: 'guideline', title: 'AAP Pediatric Acute Cough Clinical Guideline', pmid: '22222222' },
      { id: 4, tier: 'guideline', title: 'AAP Pediatric Acute Cough Clinical Guideline', pmid: '22222222' },
    ],
    directAnswer: 'حسب نشرة FDA وإرشادات AAP [2][3][4].',
    summary_points: [{ heading: 'تجنب OTC', text: 'لا تُعطِ Dextromethorphan [2][3]', citations: [2, 3, 4] }],
    red_flags: ['SpO2 < 92% [3]'],
    thinking_steps: ['تم تجاهل [1] والاعتماد على [2] و [3]'],
  });
  assert.equal(compacted.sources.length, 2);
  assert.equal(compacted.sources[0].id, 1);
  assert.equal(compacted.sources[1].id, 2);
  assert.ok(!compacted.sources.some((s) => /KDIGO/i.test(s.title)));
  assert.deepEqual(compacted.summary_points[0].citations, [1, 2]);
  pass('cited-only-dedup-footer', 'Dropped uncited KDIGO, deduped AAP, contiguous [1..2] remap');
}

async function main() {
  console.log('\n=== STREAMLINED 4-SOURCE RAG UNIT TESTS ===');
  runStaticDisconnectionTests();
  await runRetrieverFilterAndHierarchyTests();
  await runCragTests();
  await runDualDraftAndContradictionTests();
  runCitedOnlyFooterTests();
  console.log(`\n=== ALL ${passed} UNIT TESTS PASSED ===`);
}

main().catch((err) => {
  console.error('UNIT TEST FAILED:', err);
  process.exit(1);
});
