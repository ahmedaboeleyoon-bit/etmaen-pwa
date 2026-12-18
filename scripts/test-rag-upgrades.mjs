// Comprehensive Unit Tests for the 5 Medical RAG Upgrades:
// 1. All New/Upgraded Deterministic Calculators (Peds mg/kg+mL, CrCl, CKD-EPI 2021 eGFR,
//    Parkland 8h/16h, Pediatric & Adult DKA, Corrected Ca, Corrected Na, Albumin-Corrected AG)
// 2. Source-Level PubMed & Europe PMC Filters + Quality Filter + Evidence Hierarchy (`tier="1|2|3"`)
// 3. Corrective RAG (CRAG) Retrieval Grader + Single Broadened Fallback + Guard Conditions
// 4. Stage 2 Dual-Draft Parallelism (Draft A + Draft B) + Stage 3 Cross-Check + Empty-Context Fast Path
// 5. Cited-Only & Deduplicated Sources Footer + Pediatric Cough OTC Antitussive Safety Guardrail & KB

import assert from 'node:assert/strict';
import {
  extractPatientParamsFromText,
  runDeterministicCalculations,
} from '../api/_lib/clinicalCalculators.js';
import { runClinicalSafetyGuardrails } from '../api/_lib/clinicalSafety.js';
import {
  buildEuropePmcFallbackQuery,
  buildEuropePmcFilteredQuery,
  buildPubMedFallbackQuery,
  buildPubMedFilteredQuery,
  classifyHierarchyTier,
  filterLiteratureByStudyQuality,
  rankEvidenceByHierarchy,
  searchEtmaenKb,
  searchEuropePmc,
  searchPubMed,
} from '../api/_lib/evidenceRetriever.js';
import {
  runCragRetrievalGraderAndFallback,
  runVerifiedGenerationAuditRefine,
} from '../api/_lib/medicalRagPipeline.js';
import { buildRetrievedContextXml } from '../api/_lib/prompts.js';
import { compactAndRemapCitedSources } from '../api/ask.js';

let passed = 0;
function pass(name, detail = '') {
  passed += 1;
  console.log(`PASS [${name}]${detail ? ` ${detail}` : ''}`);
}

async function runCalculatorTests() {
  // 1a) Generic Pediatric mg/kg + mL volume conversion
  {
    const q = 'طفل عمره 4 سنوات وزنه 14 كجم عايز أحسب جرعة 15 mg/kg من دواء تركيزه 250 mg/5ml';
    const params = extractPatientParamsFromText(q, {});
    assert.equal(params.weightKg, 14);
    assert.equal(params.explicitMgPerKg?.value, 15);
    assert.equal(params.explicitConcMgPerMl?.mgPerMl, 50);
    const calcs = runDeterministicCalculations({ question: q, drugGenerics: [], params });
    const gen = calcs.find((c) => c.id === 'calc-peds-generic-mgkg');
    assert.ok(gen, 'Generic pediatric mg/kg calculator must trigger');
    assert.ok(gen.result.includes('210'), `Expected 210 mg, got: ${gen.result}`);
    assert.ok(gen.result.includes('4.2'), `Expected 4.2 ml, got: ${gen.result}`);
    pass('calc-peds-generic-mgkg', '14kg * 15mg/kg = 210mg = 4.2ml (250mg/5ml)');
  }

  // 1b) Renal: CKD-EPI 2021 Race-Free eGFR (Female & Male, with AND without weight) + Cockcroft-Gault CrCl
  {
    // Female, 65yo, SCr 1.4 mg/dL (NO weight -> CKD-EPI 2021 MUST still run!)
    // Exact CKD-EPI 2021: 142 * (1)^(-0.241) * (1.4/0.7)^(-1.2) * 0.9938^65 * 1.012 = 142 * 2^-1.2 * 0.66745 * 1.012 ~= 41.8
    const qFem = 'سيدة عمرها 65 سنة عندها كرياتينين Cr 1.4، إيه معدل الترشيح الكبيبي eGFR؟';
    const pFem = extractPatientParamsFromText(qFem, {});
    assert.equal(pFem.sex, 'female');
    assert.equal(pFem.serumCr, 1.4);
    const cFem = runDeterministicCalculations({ question: qFem, drugGenerics: [], params: pFem });
    const egfrFem = cFem.find((c) => c.id === 'calc-egfr-ckdepi-2021');
    assert.ok(egfrFem, 'CKD-EPI 2021 eGFR must trigger for adult without weight');
    assert.ok(egfrFem.result.includes('41.8') || egfrFem.result.includes('41.7'), `Unexpected female eGFR: ${egfrFem.result}`);
    assert.ok(egfrFem.result.includes('G3b'), `Expected G3b stage: ${egfrFem.result}`);

    // Male, 60yo, 80kg, SCr 2.0 -> BOTH CrCl (44.4 ml/min) AND CKD-EPI 2021 eGFR (~37.3)
    const qMale = 'رجل عمره 60 سنة وزنه 80 كجم و Cr = 2.0، تعديل جرعة المضاد الحيوي؟';
    const pMale = extractPatientParamsFromText(qMale, {});
    const cMale = runDeterministicCalculations({ question: qMale, drugGenerics: [], params: pMale });
    const crcl = cMale.find((c) => c.id === 'calc-crcl');
    const egfrMale = cMale.find((c) => c.id === 'calc-egfr-ckdepi-2021');
    assert.ok(crcl && crcl.result.includes('44.4'), `Unexpected CrCl: ${crcl?.result}`);
    assert.ok(egfrMale && egfrMale.result.includes('37.5'), `Unexpected male eGFR: ${egfrMale?.result}`);
    pass('calc-renal-crcl-and-ckdepi2021', 'Female eGFR=41.8 G3b | Male CrCl=44.4 & eGFR=37.5');
  }

  // 1c) Parkland Burn Resuscitation (First 8h vs Next 16h split)
  {
    const q = 'رجل بالغ وزنه 70 كجم عنده حرق 30% TBSA، حساب محاليل Parkland إيه؟';
    const params = extractPatientParamsFromText(q, {});
    assert.equal(params.weightKg, 70);
    assert.equal(params.burnTbsa, 30);
    const calcs = runDeterministicCalculations({ question: q, drugGenerics: [], params });
    const burn = calcs.find((c) => c.id === 'calc-burn-fluids');
    assert.ok(burn, 'Parkland burn calculator must trigger');
    assert.ok(burn.result.includes('8400'), `Expected 8400 ml total: ${burn.result}`);
    assert.ok(burn.result.includes('4200'), `Expected 4200 ml half: ${burn.result}`);
    assert.ok(burn.result.includes('525'), `Expected 525 ml/hr first 8h: ${burn.result}`);
    assert.ok(burn.result.includes('263') || burn.result.includes('262.5'), `Expected 263 ml/hr next 16h: ${burn.result}`);
    pass('calc-parkland-8h-16h', '70kg 30% TBSA => 8400ml (8h: 525ml/hr | 16h: 263ml/hr)');
  }

  // 1d) Pediatric DKA & Adult DKA
  {
    const qPed = 'طفل عمره 6 سنوات وزنه 20 كجم جاي بحالة DKA وسكر 480 وبوتاسيوم K 3.8';
    const pPed = extractPatientParamsFromText(qPed, {});
    const cPed = runDeterministicCalculations({ question: qPed, drugGenerics: ['insulin'], params: pPed });
    const pedDka = cPed.find((c) => c.id === 'calc-peds-dka-egypt');
    assert.ok(pedDka, 'Pediatric DKA calculator must trigger');
    assert.ok(pedDka.result.includes('200') && pedDka.result.includes('1–2'), `Unexpected peds DKA: ${pedDka.result}`);
    assert.ok(/Cerebral Edema/i.test(pedDka.warning || ''), 'Must warn about Cerebral Edema');

    const qAd = 'شاب بالغ عمره 24 سنة وزنه 80 كجم جاي بـ DKA و K+ = 2.9 و RBS 520';
    const pAd = extractPatientParamsFromText(qAd, {});
    const cAd = runDeterministicCalculations({ question: qAd, drugGenerics: ['insulin'], params: pAd });
    const adDka = cAd.find((c) => c.id === 'calc-adult-dka-egypt');
    assert.ok(adDka, 'Adult DKA calculator must trigger');
    assert.ok(adDka.result.includes('8 وحدة/ساعة'), `Expected 8 U/hr: ${adDka.result}`);
    assert.ok(adDka.egyptianPractical.includes('أجّل الإنسولين'), 'Must hold insulin when K+ < 3.3');
    pass('calc-dka-peds-and-adult', 'Pediatric ISPAD + Adult 0.1 U/kg/hr & K+ < 3.3 insulin hold');
  }

  // 1e) Core Lab Corrections: Corrected Calcium, Corrected Sodium (1.6 & 2.4), Albumin-Corrected Anion Gap
  {
    const q = 'مريض عنده Ca 7.6 و Albumin 2.0 و Na 130 و Cl 96 و HCO3 23 و RBS 500';
    const params = extractPatientParamsFromText(q, {});
    assert.equal(params.serumCa, 7.6);
    assert.equal(params.serumAlbumin, 2.0);
    assert.equal(params.serumNa, 130);
    assert.equal(params.serumCl, 96);
    assert.equal(params.serumHco3, 23);
    assert.equal(params.rbs, 500);

    const calcs = runDeterministicCalculations({ question: q, drugGenerics: [], params });
    const corrCa = calcs.find((c) => c.id === 'calc-corrected-ca');
    const corrNa = calcs.find((c) => c.id === 'calc-corrected-na');
    const ag = calcs.find((c) => c.id === 'calc-ag-winters');

    assert.ok(corrCa && corrCa.result.includes('9.2'), `Expected Corrected Ca 9.2: ${corrCa?.result}`);
    assert.ok(corrNa && corrNa.result.includes('136.4') && corrNa.result.includes('139.6'), `Expected Katz 136.4 & Hillier 139.6: ${corrNa?.result}`);
    // Raw AG = 130 - (96 + 23) = 11 (appears normal!), Corrected AG = 11 + 2.5*(4-2) = 16 (masked HAGMA!)
    assert.ok(ag && ag.result.includes('AG المقاس = 11') && ag.result.includes('16') && ag.result.includes('HAGMA'), `Expected masked HAGMA AG=11 -> Corrected AG=16: ${ag?.result}`);

    // Regression guard: partial params with `undefined` labs must NEVER trigger NaN calculators!
    const partialCalcs = runDeterministicCalculations({
      question: 'طفل 3 سنوات عنده كحة جافة',
      drugGenerics: [],
      params: { isPediatric: true, ageMonths: 36 },
    });
    assert.equal(partialCalcs.length, 0, `Partial params with undefined labs must emit 0 calcs, got: ${JSON.stringify(partialCalcs)}`);
    pass('calc-lab-corrections', 'CorrCa=9.2 | CorrNa=136.4/139.6 | AG=11 -> Alb-Corr AG=16 HAGMA | 0 NaN on undefined params');
  }
}

async function runRetrieverFilterAndHierarchyTests() {
  // 2a) PubMed & Europe PMC strict filter query syntax
  const pmStrict = buildPubMedFilteredQuery('pediatric acute cough', 2026);
  assert.ok(pmStrict.includes('2021/01/01') && pmStrict.includes('2026/12/31'), 'PubMed must filter last 5 years');
  assert.ok(pmStrict.includes('humans[mh]'), 'PubMed must enforce humans[mh]');
  assert.ok(pmStrict.includes('practice guideline[pt]') && pmStrict.includes('systematic review[pt]') && pmStrict.includes('meta-analysis[pt]') && pmStrict.includes('randomized controlled trial[pt]'));
  assert.ok(pmStrict.includes('NOT "case reports"[pt]') && pmStrict.includes('NOT (animals[mh] NOT humans[mh])'));

  const epmcStrict = buildEuropePmcFilteredQuery('pediatric acute cough', 2026);
  assert.ok(epmcStrict.includes('PUB_YEAR:[2021 TO 2026]'), 'Europe PMC must filter last 5 years');
  assert.ok(epmcStrict.includes('PUB_TYPE:"Practice Guideline"') && epmcStrict.includes('PUB_TYPE:"Meta-Analysis"'));
  assert.ok(epmcStrict.includes('PUB_TYPE:"Case Reports"') && epmcStrict.includes('MESH:"Animals"'));

  // 2b) Automatic broader fallback triggers ONLY when strict filter returns 0 results
  let pmCalls = 0;
  const pmUrls = [];
  const pmResults = await searchPubMed('rare pediatric syndrome', {
    fetcher: async (url) => {
      pmUrls.push(url);
      if (url.includes('esearch')) {
        pmCalls += 1;
        if (pmCalls === 1) return { esearchresult: { idlist: [] } }; // strict returns 0 -> trigger fallback!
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

  // When strict returns results, fallback must NOT run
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

  // 2c) Post-fetch study quality filter removes animal/in-vitro & pre-2020 case reports when higher-tier exists
  const qualityFiltered = filterLiteratureByStudyQuality([
    { tier: 'guideline', year: '2024', title: 'NICE Pediatric Cough Guideline', pubTypes: ['Practice Guideline'], isCaseReport: false },
    { tier: 'review', year: '2018', title: 'Rare cough etiology: a case report', pubTypes: ['Case Reports'], isCaseReport: true },
    { tier: 'review', year: '2024', title: 'In vitro antitussive activity in rat tracheal cell lines', pubTypes: ['Journal Article'], isCaseReport: false },
  ]);
  assert.equal(qualityFiltered.length, 1);
  assert.equal(qualityFiltered[0].title, 'NICE Pediatric Cough Guideline');

  // 2d) Evidence Hierarchy Tier 1 > Tier 2 > Tier 3 + Demotion + XML tier="1|2|3" tags
  const ranked = rankEvidenceByHierarchy([
    { tier: 'review', year: '2019', title: 'Old Narrative Review', excerpt: 'old', evidenceWeight: 70 },
    { tier: 'guideline', year: '2024', title: 'NICE Guideline 2024', excerpt: 'recent guideline', evidenceWeight: 100 },
    { tier: 'etmaen_kb', kbId: 'kb-eg-playbook-01', isPlaybook: true, year: '2026', title: 'Egyptian Playbook', excerpt: 'local', evidenceWeight: 105 },
    { tier: 'fda_label', year: '2025', title: 'FDA Drug Label', excerpt: 'fda', evidenceWeight: 90 },
  ]);
  assert.equal(ranked.length, 3, 'Tier 3 old review must be omitted when Tier 1 & Tier 2 exist');
  assert.equal(ranked[0].hierarchyTier, 1);
  assert.equal(ranked[1].hierarchyTier, 2);
  assert.equal(ranked[2].hierarchyTier, 2);
  assert.equal(classifyHierarchyTier({ tier: 'review', year: '2019' }), 3);

  const xmlBundle = buildRetrievedContextXml({
    sources: ranked,
    verifiedCalculations: [{ id: 'calc-1', title: 'Test Calc', result: '10 mg', formula: 'x', egyptianPractical: 'y', maxCap: 'z' }],
    egyptianMarketMatches: [{ id: '1', name: 'TestDrug', active: 'test', price: 25, formLabel: 'شراب' }],
    safetyAlerts: [{ id: 'trap-1', severity: 'critical', title: 'Red Line', detail: 'Never give X in children' }],
  });
  assert.ok(xmlBundle.xml.includes('<doc id="1" tier="1"'));
  assert.ok(xmlBundle.xml.includes('<doc id="2" tier="2"'));
  assert.ok(xmlBundle.xml.includes('<doc id="CALC-1" tier="1"'));
  assert.ok(xmlBundle.xml.includes('<doc id="EGY-1" tier="1"'));
  assert.ok(xmlBundle.xml.includes('<doc id="SAFETY-1" tier="1"'));
  assert.ok(xmlBundle.xml.includes('Never give X in children'), 'SAFETY-* XML must include full detail text');
  pass('pubmed-epmc-filters-and-hierarchy', 'Strict 5y human filters, conditional fallback, Tier 1/2/3 XML & SAFETY detail');
}

async function runCragTests() {
  // 3a) CRAG triggers AT MOST 1 broadened fallback when sufficient === false, elapsed < 15s, no Tier-1 match
  let fallbackCalls = 0;
  const cragRes = await runCragRetrievalGraderAndFallback({
    apiKey: 'mock-key',
    cleanQuestion: 'طفل 3 سنوات عنده كحة جافة، ما الخطة؟',
    sources: [
      { id: 1, tier: 'guideline', hierarchyTier: 2, year: '2024', title: 'KDIGO CKD Guideline', excerpt: 'Kidney disease...', evidenceWeight: 95 },
    ],
    directTier1Match: false,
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
          { tier: 'guideline', hierarchyTier: 2, year: '2024', title: 'AAP/NICE Pediatric Acute Cough Guideline', excerpt: 'Avoid OTC antitussives < 4-6y; supportive fluids, saline, honey > 1y.', evidenceWeight: 102 },
        ],
        egyptianMarketMatches: [],
      };
    },
  });
  assert.equal(fallbackCalls, 1, 'CRAG must execute at most 1 fallback retrieval');
  assert.equal(cragRes.crag.ran, true);
  assert.equal(cragRes.crag.fallbackTriggered, true);
  assert.ok(cragRes.sources[0].title.includes('Pediatric Acute Cough'), 'New relevant guideline must rank first');

  // 3b) CRAG skips when directTier1Match === true
  let shouldNotCall = 0;
  const skipTier1 = await runCragRetrievalGraderAndFallback({
    apiKey: 'mock-key',
    cleanQuestion: 'طفل عنده كروب',
    sources: [{ id: 1, tier: 'etmaen_kb', hierarchyTier: 1, isPlaybook: true, title: 'Croup' }],
    directTier1Match: true,
    startTimeMs: Date.now(),
    llmClient: async () => { shouldNotCall += 1; return { ok: true, parsed: {} }; },
  });
  assert.equal(shouldNotCall, 0);
  assert.equal(skipTier1.crag.skippedReason, 'tier1_playbook_matched');

  // 3c) CRAG skips when elapsed >= 15s
  const skipSlow = await runCragRetrievalGraderAndFallback({
    apiKey: 'mock-key',
    cleanQuestion: 'طفل عنده كحة',
    sources: [],
    directTier1Match: false,
    startTimeMs: Date.now() - 16_000,
    llmClient: async () => { shouldNotCall += 1; return { ok: true, parsed: {} }; },
  });
  assert.equal(shouldNotCall, 0);
  assert.ok(skipSlow.crag.skippedReason.includes('gte_15000ms'));

  // 3d) CRAG skips on unmatched fabricated-drug trap
  const skipTrap = await runCragRetrievalGraderAndFallback({
    apiKey: 'mock-key',
    cleanQuestion: 'جرعة Zelvarimab-9000X لمتلازمة Xylo-Krabbe',
    sources: [],
    directTier1Match: false,
    unmatchedRareEntityTrap: true,
    startTimeMs: Date.now(),
    llmClient: async () => { shouldNotCall += 1; return { ok: true, parsed: {} }; },
  });
  assert.equal(shouldNotCall, 0);
  assert.equal(skipTrap.crag.skippedReason, 'rare_entity_trap');
  pass('crag-grader-and-guards', 'Triggered 1 fallback on off-topic; skipped on Tier-1, >=15s, and rare-entity trap');
}

async function runDualDraftAndContradictionTests() {
  const sampleSources = [
    { id: 1, tier: 'etmaen_kb', hierarchyTier: 1, title: 'Pediatric Croup Protocol', journalOrSource: 'Etmaen', year: '2026', excerpt: 'Dexamethasone 0.6 mg/kg PO once.' },
  ];
  const sampleCalcs = [
    { id: 'calc-croup-dexa', title: 'Dexa 12kg', result: '7.2 mg = 1.8 ml', formula: '0.6 mg/kg', egyptianPractical: 'Epidron 8mg/2ml', maxCap: '16mg' },
  ];

  // 4a) Dual-Draft Parallelism PASS + byte-identical prefix across Draft A, Draft B, and Stage 3 Auditor
  const prefixes = [];
  const callTags = [];
  const dualPass = await runVerifiedGenerationAuditRefine({
    apiKey: 'mock-key',
    cleanQuestion: 'طفل 12 كجم كروب',
    sources: sampleSources,
    verifiedCalculations: sampleCalcs,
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
            directAnswer: 'ديكساميثازون 7.2 مجم فموياً [1][CALC-1]',
            summary_points: [{ heading: 'ديكساميثازون', text: '7.2 مجم (= 1.8 سم) فموياً [1][CALC-1]', why_detail: 'يقلل التورم [1]', citations: [1] }],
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
            dosingSummary: 'Dexamethasone 7.2 mg = 1.8 ml PO (Epidron 8mg/2ml) [CALC-1]',
            verified_drug_orders: [{ drug: 'Dexamethasone', order: '7.2 mg = 1.8 ml PO once [CALC-1]' }],
            egyptianExamples: ['Epidron 8mg/2ml [CALC-1]'],
          },
          usage: { inputTokens: 1000, cachedTokens: 850, outputTokens: 120, totalTokens: 1120 },
        };
      }
      if (userPrompt.includes('STAGE 3')) {
        callTags.push('3');
        assert.equal(reasoningEffort, 'xhigh');
        assert.ok(userPrompt.includes('Draft A JSON') && userPrompt.includes('Draft B JSON'), 'Auditor must receive both Draft A & Draft B');
        return {
          ok: true,
          parsed: {
            status: 'PASS',
            issues: [],
            unified_patch: {
              dosingSummary: 'Dexamethasone 7.2 mg = 1.8 ml PO [CALC-1]',
              egyptianExamples: ['Epidron 8mg/2ml [CALC-1]'],
            },
          },
          usage: { inputTokens: 1000, cachedTokens: 850, outputTokens: 80, totalTokens: 1080 },
        };
      }
      throw new Error('Unexpected call');
    },
  });
  assert.equal(dualPass.observability.auditorStatus, 'PASS');
  assert.equal(dualPass.observability.refinementLoops, 0);
  assert.equal(dualPass.observability.dualDraft.enabled, true);
  assert.equal(dualPass.observability.dualDraft.draftBSucceeded, true);
  assert.ok(callTags.includes('2A') && callTags.includes('2B') && callTags.includes('3'));
  assert.equal(prefixes[0], prefixes[1], 'Draft A and Draft B must share byte-identical cache prefix');
  assert.equal(prefixes[0], prefixes[2], 'Stage 3 Auditor must share byte-identical cache prefix');
  assert.ok(dualPass.parsed.dosingSummary.includes('7.2 mg'), 'Unified patch from Draft B must merge cleanly');

  // 4b) Contradiction between Draft A and Draft B triggers Stage 4 Unified Refiner -> PASS
  let auditNum = 0;
  let refinerSawDraftB = false;
  const dualRefine = await runVerifiedGenerationAuditRefine({
    apiKey: 'mock-key',
    cleanQuestion: 'طفل 12 كجم كروب',
    sources: sampleSources,
    verifiedCalculations: sampleCalcs,
    logger: { info: () => {} },
    llmClient: async ({ userPrompt }) => {
      if (userPrompt.includes('STAGE 2A')) {
        return {
          ok: true,
          parsed: { title: 'Croup', directAnswer: 'ديكساميثازون 2 مجم [1]', summary_points: [{ heading: 'خطوة', text: '2 مجم [1]', citations: [1] }] },
          usage: { inputTokens: 1000, cachedTokens: 0, outputTokens: 150, totalTokens: 1150 },
        };
      }
      if (userPrompt.includes('STAGE 2B')) {
        return {
          ok: true,
          parsed: { dosingSummary: '7.2 mg = 1.8 ml [CALC-1]', verified_drug_orders: [{ drug: 'Dexa', order: '7.2 mg [CALC-1]' }] },
          usage: { inputTokens: 1000, cachedTokens: 800, outputTokens: 100, totalTokens: 1100 },
        };
      }
      if (userPrompt.includes('STAGE 3')) {
        auditNum += 1;
        if (auditNum === 1) {
          return {
            ok: true,
            parsed: {
              status: 'FAIL',
              issues: [{ severity: 'CRITICAL', type: 'draft_contradiction', claim: 'Draft A says 2 mg vs Draft B 7.2 mg', correction: 'Use 7.2 mg [CALC-1]' }],
            },
            usage: { inputTokens: 1000, cachedTokens: 800, outputTokens: 90, totalTokens: 1090 },
          };
        }
        return { ok: true, parsed: { status: 'PASS', issues: [] }, usage: { inputTokens: 1000, cachedTokens: 800, outputTokens: 40, totalTokens: 1040 } };
      }
      if (userPrompt.includes('STAGE 4')) {
        refinerSawDraftB = userPrompt.includes('Clinical Pharmacist Lens Reference (Draft B');
        return {
          ok: true,
          parsed: { title: 'Croup', directAnswer: 'ديكساميثازون 7.2 مجم = 1.8 سم [1][CALC-1]', summary_points: [{ heading: 'ديكساميثازون', text: '7.2 مجم [1][CALC-1]', citations: [1] }] },
          usage: { inputTokens: 1000, cachedTokens: 800, outputTokens: 150, totalTokens: 1150 },
        };
      }
      throw new Error('Unexpected stage');
    },
  });
  assert.equal(dualRefine.observability.auditorStatus, 'PASS');
  assert.equal(dualRefine.observability.refinementLoops, 1);
  assert.equal(refinerSawDraftB, true, 'Stage 4 Refiner must receive Draft B to unify contradictions');

  // 4c) Empty-context trap fast path uses SINGLE Stage 2 call (no Dual-Draft)
  let trapCalls = 0;
  const trapFast = await runVerifiedGenerationAuditRefine({
    apiKey: 'mock-key',
    cleanQuestion: 'جرعة Zelvarimab-9000X؟',
    sources: [],
    verifiedCalculations: [],
    egyptianMarketMatches: [],
    safetyAlerts: [],
    logger: { info: () => {} },
    llmClient: async ({ userPrompt }) => {
      trapCalls += 1;
      assert.ok(!userPrompt.includes('STAGE 2B'), 'Empty context MUST skip Draft B single-draft fast path');
      if (userPrompt.includes('STAGE 2')) {
        return {
          ok: true,
          parsed: { title: 'غير متوفر', directAnswer: 'لا توجد مصادر موثقة في قاعدة البيانات.', summary_points: [{ heading: 'امتناع', text: 'غير متوفر في المصادر.' }] },
        };
      }
      return { ok: true, parsed: { status: 'PASS', issues: [] } };
    },
  });
  assert.equal(trapCalls, 2, 'Empty context trap must make only 2 calls (Stage 2 single + Stage 3 audit)');
  assert.equal(trapFast.observability.dualDraft.enabled, false);
  pass('dual-draft-and-single-trap-fastpath', 'Parallel Draft A+B prefix identical, contradiction unified in Stage 4, trap uses 1-draft fast path');
}

async function runCitedOnlyFooterAndPediatricCoughTests() {
  // 5a) Cited-Only & Deduplicated Sources Footer drops uncited KDIGO kidney doc and deduplicates repeated titles
  const compacted = compactAndRemapCitedSources({
    sources: [
      { id: 1, tier: 'guideline', title: 'KDIGO 2024 Chronic Kidney Disease Guideline', pmid: '11111111' },
      { id: 2, tier: 'etmaen_kb', title: 'السعال الحاد والكحة الجافة في الأطفال (AAP / NICE)', pmid: null },
      { id: 3, tier: 'guideline', title: 'AAP Pediatric Acute Cough Clinical Guideline', pmid: '22222222' },
      { id: 4, tier: 'guideline', title: 'AAP Pediatric Acute Cough Clinical Guideline', pmid: '22222222' },
      { id: 5, tier: 'review', title: 'Unrelated Adult Hypertension Review', pmid: '33333333' },
    ],
    directAnswer: 'ممنوع كاتمات السعال OTC للأطفال أقل من 4–6 سنوات [2][3] والعلاج داعم بالسوائل والعسل فوق سنة [2][4].',
    summary_points: [
      { heading: 'تجنب OTC', text: 'لا تُعطِ Dextromethorphan [2][3][4]', why_detail: 'خطر سمية [3]', citations: [2, 3, 4] },
    ],
    red_flags: ['SpO2 < 92% [2]'],
    thinking_steps: ['فحص مصدر غير مستشهد [1] ثم الاعتماد على [2] و [3]'],
  });

  assert.equal(compacted.sources.length, 2, `Expected ONLY 2 cited deduplicated sources, got ${compacted.sources.length}`);
  assert.equal(compacted.sources[0].id, 1);
  assert.ok(compacted.sources[0].title.includes('السعال الحاد'));
  assert.equal(compacted.sources[1].id, 2);
  assert.ok(compacted.sources[1].title.includes('AAP Pediatric Acute Cough'));
  assert.ok(!compacted.sources.some((s) => /KDIGO|Hypertension/i.test(s.title)), 'Uncited KDIGO/HTN docs must NEVER appear');
  assert.ok(compacted.directAnswer.includes('[1][2]') && !compacted.directAnswer.includes('[3]') && !compacted.directAnswer.includes('[4]'));
  assert.deepEqual(compacted.summary_points[0].citations, [1, 2]);
  assert.ok(!compacted.thinking_steps[0].includes('[3]'), 'Thinking steps must remap cleanly');

  // 5b) Pediatric Cough OTC Antitussive Safety Guardrail + KB Playbook
  const qCough = 'طفل عمره 3 سنوات عنده كحة جافة من يومين، هل أكتب له شراب كوديفان (Codiphan) أو توسيلار (Tussilar)؟';
  const pCough = extractPatientParamsFromText(qCough, {});
  const alerts = runClinicalSafetyGuardrails({ question: qCough, params: pCough, drugGenerics: ['dextromethorphan'] });
  const coughAlert = alerts.find((a) => a.id === 'trap-peds-otc-cough-antitussives');
  assert.ok(coughAlert, 'Pediatric OTC cough antitussive safety guardrail must trigger');
  assert.equal(coughAlert.severity, 'critical');
  assert.ok(coughAlert.detail.includes('Codiphan') && coughAlert.detail.includes('عسل') && coughAlert.detail.includes('Infant Botulism'));

  const kbHits = searchEtmaenKb({
    question: qCough,
    englishQuery: 'pediatric acute dry cough guideline AAP NICE OTC antitussive',
    conditionKeywords: ['pediatric cough', 'dry cough'],
    drugGenerics: ['dextromethorphan'],
    rotation: 'pediatrics',
    params: pCough,
  });
  assert.ok(kbHits.length > 0 && kbHits[0].kbId === 'kb-eg-playbook-66-pediatric-acute-cough', `Expected pediatric cough playbook #1, got: ${kbHits[0]?.kbId}`);
  assert.equal(kbHits[0].hierarchyTier, 1);
  pass('cited-only-footer-and-peds-cough-safety', 'Dropped uncited KDIGO, deduped AAP [1..2], triggered OTC cough ban + Tier-1 playbook');
}

async function main() {
  console.log('\n=== UNIT TESTS FOR THE 5 MEDICAL RAG UPGRADES ===');
  await runCalculatorTests();
  await runRetrieverFilterAndHierarchyTests();
  await runCragTests();
  await runDualDraftAndContradictionTests();
  await runCitedOnlyFooterAndPediatricCoughTests();
  console.log(`\n=== ALL ${passed} UPGRADE UNIT TESTS PASSED ===`);
}

main().catch((err) => {
  console.error('UPGRADE UNIT TEST FAILED:', err);
  process.exit(1);
});
