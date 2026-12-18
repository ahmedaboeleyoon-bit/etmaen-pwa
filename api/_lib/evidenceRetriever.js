import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const DOSAGE_FORM_LABELS = {
  0: 'أخرى',
  1: 'أقراص / كبسول',
  2: 'شراب / معلق',
  3: 'حقن / فيال',
  4: 'لبوس / أقماع',
  5: 'كريم / موضعي',
  6: 'نقط / بخاخ',
  7: 'أكياس / فوار',
};

let cachedKb = null;
let cachedDrugsDb = null;

function resolveAssetPath(candidates) {
  for (const p of candidates) {
    try {
      if (fs.existsSync(p)) return p;
    } catch {
      // Ignore invalid path
    }
  }
  return null;
}

function normalizeArabic(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/[^\p{L}\p{N}\s+./-]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function getKb() {
  if (cachedKb) return cachedKb;
  const p = resolveAssetPath([
    path.resolve(__dirname, '../_data/etmaen-kb.json'),
    path.join(process.cwd(), 'api/_data/etmaen-kb.json'),
  ]);
  if (!p) {
    cachedKb = [];
    return cachedKb;
  }
  try {
    cachedKb = JSON.parse(fs.readFileSync(p, 'utf8'));
  } catch {
    cachedKb = [];
  }
  return cachedKb;
}

function getDrugsDb() {
  if (cachedDrugsDb) return cachedDrugsDb;
  const p = resolveAssetPath([
    path.join(process.cwd(), 'public/data/egyptian-drugs-index-v1.json'),
    path.resolve(__dirname, '../../public/data/egyptian-drugs-index-v1.json'),
  ]);
  if (!p) {
    cachedDrugsDb = null;
    return null;
  }
  try {
    const raw = JSON.parse(fs.readFileSync(p, 'utf8'));
    if (!raw || !Array.isArray(raw.i) || !Array.isArray(raw.a) || !Array.isArray(raw.c)) {
      cachedDrugsDb = null;
      return null;
    }
    const byActiveKeyCount = new Map();
    for (const row of raw.i) {
      const akIdx = row[8];
      if (akIdx > 0) {
        byActiveKeyCount.set(akIdx, (byActiveKeyCount.get(akIdx) || 0) + 1);
      }
    }
    cachedDrugsDb = { raw, byActiveKeyCount };
  } catch {
    cachedDrugsDb = null;
  }
  return cachedDrugsDb;
}

/**
 * Searches pre-indexed Etmaen clinical knowledge base (Pediatrics curriculum,
 * verified rotation topics, 40 Rx templates, 43 formulary drugs, 7 procedures).
 */
export function searchEtmaenKb({ question, englishQuery, conditionKeywords = [], drugGenerics = [], rotation, params = {} }) {
  const kb = getKb();
  if (!kb.length) return [];

  const cleanedQuestionForKb = params.isPregnant
    ? String(question || '')
    : String(question || '').replace(/(?:غير\s*حامل|ليست\s*حامل|لا\s*حمل|بدون\s*حمل|not\s*pregnant)/gi, ' ');
  const qNorm = normalizeArabic(
    `${cleanedQuestionForKb} ${englishQuery} ${conditionKeywords.join(' ')} ${drugGenerics.join(' ')}`
  );
  const tokens = Array.from(
    new Set(
      qNorm
        .split(/\s+/)
        .map((t) => t.trim())
        .filter((t) => t.length >= 2 && !/^(في|من|علي|على|عن|هل|ما|ايه|ال|يا|دكتور|عنده|عندها|لطفل|مريض|مريضه|for|the|and|with|in|of|to|is)$/i.test(t))
    )
  );

  const scored = [];
  for (const entry of kb) {
    const titleNorm = normalizeArabic(entry.title);
    const kwNorm = normalizeArabic((entry.keywords || []).join(' '));
    const summaryNorm = normalizeArabic(entry.summary);
    const bodyNorm = normalizeArabic(entry.clinicalText);

    let score = 0;
    for (const tok of tokens) {
      if (titleNorm.includes(tok)) score += 16;
      else if (kwNorm.includes(tok)) score += 11;
      else if (summaryNorm.includes(tok)) score += 7;
      else if (bodyNorm.includes(tok)) score += 3;
    }

    for (const gen of drugGenerics) {
      const g = String(gen || '').toLowerCase();
      if (g.length >= 3) {
        if (titleNorm.includes(g) || kwNorm.includes(g)) score += 20;
        else if (bodyNorm.includes(g)) score += 10;
      }
    }

    // Avoid matching pregnancy-specific OB/GYN playbooks when patient is explicitly NOT pregnant
    const isPregnancySpecificEntry =
      entry.id === 'kb-eg-playbook-60-pregnancy-uti' ||
      entry.id === 'kb-eg-playbook-61-gestational-htn' ||
      entry.id === 'kb-rx-18' ||
      entry.id === 'kb-seed-obgyn-uti-anemia-preg';
    if (!params.isPregnant && isPregnancySpecificEntry) {
      score -= 36;
    }

    if (score >= 10 && rotation && entry.rotation === rotation) score += 4;
    if (score >= 10 && entry.id.startsWith('kb-eg-playbook-')) score += 10;
    if (score >= 10 && entry.id.startsWith('kb-ped-day-')) score += 5;

    if (score >= 12) {
      scored.push({ entry, score });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, 3).map(({ entry, score }) => ({
    tier: 'etmaen_kb',
    hierarchyTier: 1,
    kbId: entry.id,
    isPlaybook: entry.id.startsWith('kb-eg-playbook-'),
    title: entry.title,
    journalOrSource: entry.sourceLabel || 'بروتوكول اطمئن السريري',
    year: '2026',
    pmid: null,
    url: 'https://etmaen-pwa.vercel.app/',
    excerpt: entry.clinicalText,
    relevanceScore: score,
    evidenceWeight: entry.id.startsWith('kb-eg-playbook-')
      ? 100 + Math.min(12, Math.round(score / 10))
      : 92 + Math.min(10, Math.round(score / 10)),
  }));
}

/**
 * Searches the local 27,617 Egyptian market drugs JSON for real trade names,
 * dosage forms, active ingredients, and official EGP prices.
 */
export function searchEgyptianMarket({ question, drugGenerics = [], params = {} }) {
  const loaded = getDrugsDb();
  if (!loaded) return [];
  const { raw, byActiveKeyCount } = loaded;
  const { a, c, i } = raw;

  const qRaw = String(question || '').toLowerCase();
  const qAr = normalizeArabic(question);
  const terms = [];

  const DRUG_DB_ALIASES = {
    epinephrine: ['epinephrine', 'adrenaline'],
    'magnesium sulfate': ['magnesium sulphate', 'magnesium sulfate'],
    clavulanate: ['clavulanic acid'],
    acetaminophen: ['paracetamol'],
    albuterol: ['salbutamol'],
  };

  for (const g of drugGenerics) {
    const clean = String(g || '').toLowerCase().trim();
    if (clean.length >= 3) {
      const expanded = DRUG_DB_ALIASES[clean] || [clean];
      for (const alias of expanded) {
        if (!terms.includes(alias)) terms.push(alias);
      }
    }
  }

  // Also capture explicit brand, English words, and strength numbers (e.g. 457, 600, 250) from user text
  const ENG_NON_DRUG_STOP =
    /^(with|that|this|from|what|when|where|which|have|has|been|dose|dosing|mg\/kg|ml\/kg|croup|asthma|fever|pain|neonate|child|children|pregnant|pregnancy|acute|chronic|severe|mild|moderate|pediatric|adult|patient|supportive|care|cold|oral|rest|fluid|fluids|shock|sepsis|stroke|burn|burns|heart|liver|renal|kidney|blood|urine|test|score|case|first|line|step|steps|grade|stage|type|high|low|normal|left|right|side|back|chest|head|neck|throat|cough|vomit|vomiting|diarrhea|rash|infection|treatment|management|protocol|emergency|clinic|hospital|doctor|male|female|year|years|month|months|week|weeks|days|hour|hours|uncomplicated|complicated|appendicitis|cholecystitis|pneumonia|meningitis|gastroenteritis|bronchiolitis|tonsillitis|sinusitis|otitis|cellulitis|abscess|anemia|jaundice|seizure|epilepsy|migraine|vertigo|gout|ulcer|gerd|colitis|colic|stone|stones)$/i;
  const engTokens = (qRaw.match(/[a-z][a-z0-9-]{3,}/g) || []).filter(
    (w) => !ENG_NON_DRUG_STOP.test(w)
  );
  for (const t of engTokens) {
    if (!terms.includes(t)) terms.push(t);
  }
  const strengthNums = Array.from(
    new Set((qRaw.match(/\b(120|125|156|200|228|250|300|312|400|457|500|600|625|1000)\b/g) || []))
  );
  const wantSyrup = /شراب|معلق|syrup|susp/i.test(qRaw) || params.isPediatric;
  const wantVial = /حقن|أمبول|امبول|فيال|وريد|عضل|vial|amp/i.test(qRaw);

  // Extract Arabic drug mentions >= 4 chars ONLY when English/generic terms are empty (excluding common symptom/anatomy/patient words)
  const STOP_AR_NON_DRUG = /^(?:الدكتور|دكتور|الطفل|طفله|عمره|عمرها|وزنه|وزنها|كيلو|جرعه|جرعة|عنده|عندها|ماهو|ماهي|السؤال|عيان|مريض|مريضه|حاله|حالات|بيشتكي|بتشتكي|يشتكي|تشتكي|جنبه|جنبها|اليمين|الشمال|اليسار|الجانب|الايمن|الايسر|البطن|الخاصره|الصدر|الراس|الظهر|الاستقبال|استقبال|شديد|مستمر|مفاجئ|حراره|سخونيه|ترجيع|اسهال|امساك|سعال|نباحي|اعمل|ممكن|تحت|فوق|الاسفل|اسفل|اعلي|الدم|البول|تحليل|سونار|اشعه|الزائده|الزايده|المغص|كلوي|حصوه|حصوات|مسالك|بوليه|التهاب|اعراض|علامات|مريض|سيده|شاب|شابه|راجل|واحد|واحده|مضاد|حيوي|مسكن|علاج|ادويه|دواء|روشته|سنه|سنوات|شهور|اشهر|ايام|ساعات|دقائق)$/;
  const arTokens =
    terms.length === 0
      ? qAr
          .split(/\s+/)
          .filter((w) => /^[\u0600-\u06FF]{4,}$/.test(w) && !STOP_AR_NON_DRUG.test(w))
      : [];

  if (!terms.length && !arTokens.length) return [];

  const matches = [];
  for (let idx = 0; idx < i.length; idx++) {
    const row = i[idx];
    const name = row[1] || '';
    const nameLower = name.toLowerCase();
    const arabic = row[2] || '';
    const active = a[row[7]] || '';
    const activeLower = active.toLowerCase();
    const price = row[3] || 0;
    const formCode = row[6] >= 0 && row[6] <= 7 ? row[6] : 0;

    let score = 0;
    for (const term of terms) {
      if (nameLower.startsWith(term)) score += 35;
      else if (nameLower.includes(term)) score += 24;
      if (activeLower === term) score += 38;
      else if (activeLower.includes(term)) score += 16;
    }

    // Penalize unrelated anesthetic/topical combinations and look-alike norepinephrine when seeking plain epinephrine
    if (
      (terms.includes('epinephrine') || terms.includes('adrenaline')) &&
      !terms.includes('norepinephrine') &&
      !terms.includes('noradrenaline')
    ) {
      if (/norepinephrine|noradrenaline/i.test(`${nameLower} ${activeLower}`)) {
        score = 0;
      } else if (/lidocaine|lignocaine|bupivacaine|mepivacaine|articaine|dental/i.test(`${nameLower} ${activeLower}`)) {
        score -= 35;
      }
    }
    if (
      (terms.includes('magnesium sulphate') || terms.includes('magnesium sulfate')) &&
      (formCode === 5 || /gel|cream|massage|menthol|camphor|clove/i.test(`${nameLower} ${activeLower}`))
    ) {
      score -= 35;
    }
    if (score <= 0) continue;

    if (score === 0 && arTokens.length) {
      const arNorm = normalizeArabic(arabic);
      for (const t of arTokens) {
        if (arNorm.includes(t)) score += 16;
      }
    }

    if (score === 0) continue;

    // Boost exact strength match (e.g. 457 in Augmentin 457) and requested dosage form
    for (const num of strengthNums) {
      if (nameLower.includes(num)) score += 28;
    }
    if (wantSyrup && !wantVial && (formCode === 2 || formCode === 6)) {
      score += 18;
    } else if (wantVial && formCode === 3) {
      score += 16;
      if (!params.isPediatric && /\b(?:1\s*gm?|1000\s*mg|500\s*mg\/100\s*ml|i\.?v\.?)\b/i.test(nameLower)) {
        score += 12;
      }
    } else if (params.isPediatric && (formCode === 2 || formCode === 3 || formCode === 4 || formCode === 6)) {
      score += 10;
    }
    if (price > 0) score += 3;

    const akIdx = row[8];
    const sameActiveTotal = akIdx > 0 ? byActiveKeyCount.get(akIdx) || 1 : 1;

    matches.push({
      score,
      item: {
        id: row[0],
        name,
        arabic,
        active,
        price,
        formLabel: DOSAGE_FORM_LABELS[formCode] || 'أخرى',
        company: c[row[9]] || '',
        alternativesCount: Math.max(0, sameActiveTotal - 1),
      },
    });
  }

  matches.sort((a1, b1) => {
    if (b1.score !== a1.score) return b1.score - a1.score;
    const pa = a1.item.price > 0 ? a1.item.price : 999999;
    const pb = b1.item.price > 0 ? b1.item.price : 999999;
    return pa - pb;
  });

  // Deduplicate very similar names and balance across multiple prescribed generics so all drugs in an Rx appear
  const picked = [];
  const seenNames = new Set();
  if (terms.length > 1) {
    const perTermBuckets = terms.map((t) =>
      matches.filter(
        (m) =>
          m.item.name.toLowerCase().includes(t) ||
          m.item.active.toLowerCase().includes(t)
      )
    );
    const maxPerTerm = Math.max(1, Math.ceil(6 / terms.length));
    for (let round = 0; round < maxPerTerm && picked.length < 6; round++) {
      for (const bucket of perTermBuckets) {
        if (picked.length >= 6) break;
        const candidate = bucket.find(
          (m) => !seenNames.has(m.item.name.toLowerCase().slice(0, 18))
        );
        if (candidate) {
          seenNames.add(candidate.item.name.toLowerCase().slice(0, 18));
          picked.push(candidate.item);
        }
      }
    }
  }
  for (const m of matches) {
    if (picked.length >= 6) break;
    const key = m.item.name.toLowerCase().slice(0, 18);
    if (seenNames.has(key)) continue;
    seenNames.add(key);
    picked.push(m.item);
  }

  return picked;
}

const ANIMAL_OR_INVITRO_RE =
  /\b(?:in\s+vitro|mice|mouse|murine|rats?\b|rat\s+model|rodent|zebrafish|porcine|canine|bovine|rabbits?|cell\s+lines?|xenograft|animal\s+models?|preclinical\s+models?)\b/i;

const HUMAN_CLINICAL_SIGNAL_RE =
  /\b(?:patients?|children|pediatric|paediatric|infants?|neonates?|adults?|pregnant|humans?|clinical\s+practice|guideline|randomized|randomised|cohort|hospital|emergency)\b/i;

function classifyPubTypes(pubTypes = [], title = '') {
  const typesJoined = (pubTypes || []).join(' ').toLowerCase();
  const joined = `${typesJoined} ${String(title || '').toLowerCase()}`;
  const isCaseReport = /\bcase\s*reports?\b/.test(typesJoined) || /\bcase\s+report\b/i.test(String(title || ''));
  if (/practice guideline|guideline|consensus|clinical practice|aap|gina|ispad|nice|who\b|idsa|pals|acls|ssc\b/.test(joined)) {
    return { tier: 'guideline', baseWeight: 100, isCaseReport: false };
  }
  if (/systematic review|meta-analysis|cochrane/.test(joined)) {
    return { tier: 'systematic_review', baseWeight: 92, isCaseReport: false };
  }
  if (/randomized controlled trial|randomised controlled trial|clinical trial/.test(joined)) {
    return { tier: 'rct', baseWeight: 84, isCaseReport: false };
  }
  if (isCaseReport) {
    return { tier: 'review', baseWeight: 48, isCaseReport: true };
  }
  return { tier: 'review', baseWeight: 70, isCaseReport: false };
}

/**
 * Classifies any retrieved source into canonical Evidence Hierarchy Tiers:
 * - Tier 1 (Highest): Etmaen KB, Egyptian ER Playbooks (plus CALC-* / EGY-* / SAFETY-* in XML builder)
 * - Tier 2: Recent Guidelines (2022–2026), Systematic Reviews / Meta-Analyses, RCTs, and OpenFDA drug labels
 * - Tier 3 (Demoted): Older or lower-evidence articles (only kept when higher tiers are empty)
 */
export function classifyHierarchyTier(source) {
  if (!source) return 3;
  if (source.tier === 'etmaen_kb') return 1;
  if (source.tier === 'fda_label') return 2;

  const yearNum = parseInt(String(source.year || ''), 10) || 0;
  if (source.isCaseReport) return 3;
  if (source.tier === 'guideline') {
    return yearNum >= 2022 || yearNum === 0 ? 2 : 3;
  }
  if (source.tier === 'systematic_review' || source.tier === 'rct') {
    return yearNum >= 2021 || yearNum === 0 ? 2 : 3;
  }
  return 3;
}

/**
 * Filters out animal / in-vitro studies and pre-2020 Case Reports unless zero higher-tier sources exist.
 */
export function filterLiteratureByStudyQuality(items = []) {
  const valid = (items || []).filter((r) => r && r.title);
  if (valid.length === 0) return [];

  const nonAnimal = [];
  const animalFallback = [];

  for (const item of valid) {
    const titleAndTypes = `${item.title || ''} ${(item.pubTypes || []).join(' ')}`;
    const isAnimalOrInVitro =
      ANIMAL_OR_INVITRO_RE.test(titleAndTypes) &&
      !HUMAN_CLINICAL_SIGNAL_RE.test(item.title || '') &&
      item.tier !== 'guideline';
    if (isAnimalOrInVitro) {
      animalFallback.push({ ...item, hierarchyTier: 3, evidenceWeight: Math.min(item.evidenceWeight || 40, 40) });
    } else {
      nonAnimal.push(item);
    }
  }

  const pool = nonAnimal.length > 0 ? nonAnimal : [];
  if (pool.length === 0) {
    // Strictly never promote animal/in-vitro studies unless literally nothing human exists; still mark tier 3
    return [];
  }

  const higherTier = pool.filter((item) => {
    const yr = parseInt(String(item.year || ''), 10) || 0;
    const isOldCaseReport = Boolean(item.isCaseReport) && (yr === 0 || yr < 2020);
    return !isOldCaseReport && !item.isCaseReport;
  });

  if (higherTier.length > 0) {
    return higherTier;
  }

  // Only keep >= 2020 case reports if zero higher-tier items exist; pre-2020 case reports only as absolute last resort
  const recentCaseReports = pool.filter((item) => (parseInt(String(item.year || ''), 10) || 0) >= 2020);
  return recentCaseReports.length > 0 ? recentCaseReports : pool;
}

/**
 * Deterministic Evidence Hierarchy & Reranker layer applied BEFORE `<retrieved_context>` XML generation.
 * - Sorts strictly by Tier 1 > Tier 2 > Tier 3, then evidenceWeight DESC.
 * - Deduplicates by PMID or normalized title.
 * - Demotes Tier 3 articles and omits them whenever higher-tier (Tier 1 or Tier 2) sources exist.
 */
export function rankEvidenceByHierarchy(rawSources = [], { maxSources = 7, keepTier3OnlyIfHigherEmpty = true } = {}) {
  const dedupMap = new Map();
  for (const src of rawSources || []) {
    if (!src || !src.title) continue;
    const normTitle = String(src.title || '')
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s]/gu, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 85);
    if (!normTitle) continue;
    const key = src.pmid ? `pmid:${src.pmid}` : `title:${normTitle}`;
    const hTier = classifyHierarchyTier(src);
    const weight = Number.isFinite(src.evidenceWeight)
      ? src.evidenceWeight
      : hTier === 1
        ? 100
        : hTier === 2
          ? 88
          : 60;

    const existing = dedupMap.get(key);
    if (
      !existing ||
      hTier < existing.hierarchyTier ||
      (hTier === existing.hierarchyTier &&
        (String(src.excerpt || '').length > String(existing.excerpt || '').length || weight > existing.evidenceWeight))
    ) {
      dedupMap.set(key, {
        ...src,
        hierarchyTier: hTier,
        evidenceWeight: existing ? Math.max(existing.evidenceWeight, weight) : weight,
      });
    }
  }

  const allUnique = Array.from(dedupMap.values());
  const higherTier = allUnique.filter((s) => s.hierarchyTier <= 2);
  const tier3 = allUnique.filter((s) => s.hierarchyTier >= 3);

  const selectedPool =
    keepTier3OnlyIfHigherEmpty && higherTier.length > 0
      ? higherTier
      : [...higherTier, ...tier3];

  selectedPool.sort((a, b) => {
    if (a.hierarchyTier !== b.hierarchyTier) return a.hierarchyTier - b.hierarchyTier;
    return (b.evidenceWeight || 0) - (a.evidenceWeight || 0);
  });

  // Balance cap so Tier 1 KB doesn't crowd out Tier 2 guidelines/FDA when both exist
  const tier1Items = selectedPool.filter((s) => s.hierarchyTier === 1).slice(0, 3);
  const tier2Fda = selectedPool.filter((s) => s.hierarchyTier === 2 && s.tier === 'fda_label').slice(0, 2);
  const tier2Lit = selectedPool.filter((s) => s.hierarchyTier === 2 && s.tier !== 'fda_label');
  const tier3Items = selectedPool.filter((s) => s.hierarchyTier >= 3);

  const balanced = [...tier1Items, ...tier2Fda, ...tier2Lit, ...tier3Items].slice(0, maxSources);

  return balanced.map((src, idx) => ({
    id: idx + 1,
    tier: src.tier,
    hierarchyTier: src.hierarchyTier,
    kbId: src.kbId || null,
    isPlaybook: Boolean(src.isPlaybook),
    relevanceScore: src.relevanceScore || 0,
    title: src.title,
    journalOrSource: src.journalOrSource,
    year: src.year,
    pmid: src.pmid || null,
    url: src.url || '',
    excerpt: src.excerpt || '',
    evidenceWeight: src.evidenceWeight,
  }));
}

export function buildEuropePmcFilteredQuery(cleanQ, maxYear = Math.max(2026, new Date().getFullYear())) {
  const minYear = Math.max(2021, maxYear - 5);
  return `(${cleanQ}) AND PUB_YEAR:[${minYear} TO ${maxYear}] AND (PUB_TYPE:"Practice Guideline" OR PUB_TYPE:"Guideline" OR PUB_TYPE:"Systematic Review" OR PUB_TYPE:"Meta-Analysis" OR PUB_TYPE:"Randomized Controlled Trial") AND NOT (PUB_TYPE:"Case Reports" OR (MESH:"Animals" AND NOT MESH:"Humans") OR TITLE:"in vitro" OR TITLE:"mice" OR TITLE:"murine" OR TITLE:"rats")`;
}

export function buildEuropePmcFallbackQuery(cleanQ, maxYear = Math.max(2026, new Date().getFullYear())) {
  return `(${cleanQ}) AND PUB_YEAR:[2020 TO ${maxYear}] AND NOT ((MESH:"Animals" AND NOT MESH:"Humans") OR TITLE:"in vitro" OR TITLE:"mice" OR TITLE:"murine" OR TITLE:"rats")`;
}

export function buildPubMedFilteredQuery(cleanQ, maxYear = Math.max(2026, new Date().getFullYear())) {
  const minYear = Math.max(2021, maxYear - 5);
  return `(${cleanQ}) AND ("${minYear}/01/01"[PDAT] : "${maxYear}/12/31"[PDAT]) AND humans[mh] AND (practice guideline[pt] OR guideline[pt] OR systematic review[pt] OR meta-analysis[pt] OR randomized controlled trial[pt]) NOT (animals[mh] NOT humans[mh]) NOT "case reports"[pt] NOT "in vitro techniques"[mh]`;
}

export function buildPubMedFallbackQuery(cleanQ, maxYear = Math.max(2026, new Date().getFullYear())) {
  return `(${cleanQ}) AND ("2020/01/01"[PDAT] : "${maxYear}/12/31"[PDAT]) AND humans[mh] NOT (animals[mh] NOT humans[mh]) NOT "in vitro techniques"[mh]`;
}

function cleanAbstract(raw) {
  return String(raw || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 620);
}

async function fetchJsonWithTimeout(url, timeoutMs) {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) {
      await res.body?.cancel?.().catch(() => {});
      return null;
    }
    return await res.json();
  } catch {
    return null;
  } finally {
    clearTimeout(id);
  }
}

/**
 * Queries Europe PMC with strict 5-year human high-evidence filters
 * (Practice Guideline / Systematic Review / Meta-Analysis / RCT, excluding animal/in-vitro/case reports),
 * falling back to a broader human query ONLY when the strict filter returns 0 results.
 */
export async function searchEuropePmc(englishQuery, { fetcher = fetchJsonWithTimeout } = {}) {
  const cleanQ = String(englishQuery || '').replace(/[^\w\s-]/g, ' ').trim();
  if (!cleanQ) return [];

  const maxYear = Math.max(2026, new Date().getFullYear());
  const filteredQ = buildEuropePmcFilteredQuery(cleanQ, maxYear);
  let json = await fetcher(
    `https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=${encodeURIComponent(filteredQ)}&format=json&resultType=core&pageSize=6`,
    4500
  );

  let results = json?.resultList?.result || [];
  if (results.length === 0) {
    const broadQ = buildEuropePmcFallbackQuery(cleanQ, maxYear);
    json = await fetcher(
      `https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=${encodeURIComponent(broadQ)}&format=json&resultType=core&pageSize=5`,
      3000
    );
    results = json?.resultList?.result || [];
  }

  const mapped = results
    .filter((r) => r && r.title)
    .map((r) => {
      const pubTypes = r.pubTypeList?.pubType || [];
      const { tier, baseWeight, isCaseReport } = classifyPubTypes(pubTypes, r.title);
      const yearNum = parseInt(r.pubYear, 10) || 2020;
      const pmid = r.pmid ? String(r.pmid) : null;
      const excerpt = cleanAbstract(r.abstractText) || String(r.title).trim();
      const journal =
        r.journalInfo?.journal?.medlineAbbreviation ||
        r.journalInfo?.journal?.title ||
        r.journalTitle ||
        r.bookOrReportDetails?.publisher ||
        'Europe PMC';

      const rec = {
        tier,
        isCaseReport,
        pubTypes,
        title: String(r.title).replace(/\.$/, '').trim(),
        journalOrSource: String(journal).trim(),
        year: String(r.pubYear || ''),
        pmid,
        url: pmid
          ? `https://pubmed.ncbi.nlm.nih.gov/${pmid}/`
          : r.pmcid
            ? `https://europepmc.org/article/PMC/${r.pmcid}`
            : `https://europepmc.org/search?query=${encodeURIComponent(r.title)}`,
        excerpt,
        evidenceWeight: baseWeight + Math.max(0, Math.min(7, yearNum - 2020)) * 1.5,
      };
      return { ...rec, hierarchyTier: classifyHierarchyTier(rec) };
    });

  return filterLiteratureByStudyQuality(mapped);
}

/**
 * Queries NCBI PubMed E-utilities (esearch + esummary) with strict 5-year human high-evidence filters
 * (`2021–2026`, `humans[mh]`, Practice Guideline / Systematic Review / Meta-Analysis / RCT),
 * with automatic broader human fallback ONLY when filtered search returns 0 PMIDs.
 */
export async function searchPubMed(englishQuery, { fetcher = fetchJsonWithTimeout } = {}) {
  const cleanQ = String(englishQuery || '').replace(/[^\w\s-]/g, ' ').trim();
  if (!cleanQ) return [];

  const maxYear = Math.max(2026, new Date().getFullYear());
  const strictTerm = buildPubMedFilteredQuery(cleanQ, maxYear);
  let searchJson = await fetcher(
    `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=pubmed&term=${encodeURIComponent(strictTerm)}&retmax=5&sort=relevance&retmode=json`,
    4500
  );

  let ids = searchJson?.esearchresult?.idlist || [];
  if (ids.length === 0) {
    const fallbackTerm = buildPubMedFallbackQuery(cleanQ, maxYear);
    searchJson = await fetcher(
      `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=pubmed&term=${encodeURIComponent(fallbackTerm)}&retmax=5&sort=relevance&retmode=json`,
      3000
    );
    ids = searchJson?.esearchresult?.idlist || [];
  }
  if (!ids.length) return [];

  const sumJson = await fetcher(
    `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi?db=pubmed&id=${ids.join(',')}&retmode=json`,
    3500
  );
  if (!sumJson?.result) return [];

  const mapped = ids
    .map((pmid) => {
      const rec = sumJson.result[pmid];
      if (!rec || !rec.title) return null;
      const pubTypes = rec.pubtype || [];
      const { tier, baseWeight, isCaseReport } = classifyPubTypes(pubTypes, rec.title);
      const yearMatch = String(rec.pubdate || '').match(/\b(20\d{2}|19\d{2})\b/);
      const yearStr = yearMatch ? yearMatch[1] : '';
      const yearNum = parseInt(yearStr, 10) || 2020;

      const item = {
        tier,
        isCaseReport,
        pubTypes,
        title: String(rec.title).replace(/\.$/, '').trim(),
        journalOrSource: rec.fulljournalname || rec.source || 'PubMed',
        year: yearStr,
        pmid: String(pmid),
        url: `https://pubmed.ncbi.nlm.nih.gov/${pmid}/`,
        excerpt: `${rec.title} (${rec.source || 'PubMed'}, ${yearStr}).`,
        evidenceWeight: baseWeight + Math.max(0, Math.min(7, yearNum - 2020)) * 1.5,
      };
      return { ...item, hierarchyTier: classifyHierarchyTier(item) };
    })
    .filter(Boolean);

  return filterLiteratureByStudyQuality(mapped);
}

/**
 * Queries official OpenFDA drug labels for up to 2 identified generic names.
 */
async function searchOpenFda(drugGenerics = []) {
  const cleanGenerics = Array.from(
    new Set(
      drugGenerics
        .map((g) => String(g || '').toLowerCase().trim())
        .filter((g) => g.length >= 4 && /^[a-z0-9\s-]+$/.test(g))
    )
  ).slice(0, 2);

  if (!cleanGenerics.length) return [];

  const results = await Promise.all(
    cleanGenerics.map(async (gen) => {
      const json = await fetchJsonWithTimeout(
        `https://api.fda.gov/drug/label.json?search=openfda.generic_name:${encodeURIComponent(`"${gen}"`)}&limit=1`,
        4500
      );
      const doc = json?.results?.[0];
      if (!doc) return null;

      const pickSection = (arr, limit = 260) =>
        Array.isArray(arr) && arr[0] ? String(arr[0]).replace(/\s+/g, ' ').trim().slice(0, limit) : '';

      const boxed = pickSection(doc.boxed_warning, 200);
      const dosage = pickSection(doc.dosage_and_administration, 260);
      const peds = pickSection(doc.pediatric_use, 200);
      const preg = pickSection(doc.pregnancy, 180);
      const contra = pickSection(doc.contraindications, 200);

      const pieces = [
        boxed ? `تحذير FDA: ${boxed}` : '',
        dosage ? `الجرعة: ${dosage}` : '',
        peds ? `الأطفال: ${peds}` : '',
        preg ? `الحمل: ${preg}` : '',
        contra ? `الموانع: ${contra}` : '',
      ].filter(Boolean);

      if (!pieces.length) return null;

      return {
        tier: 'fda_label',
        hierarchyTier: 2,
        title: `FDA Prescribing Information — ${gen.toUpperCase()}`,
        journalOrSource: 'U.S. Food & Drug Administration (OpenFDA)',
        year: doc.effective_time ? String(doc.effective_time).slice(0, 4) : 'FDA',
        pmid: null,
        url: `https://dailymed.nlm.nih.gov/dailymed/search.cfm?labeltype=all&query=${encodeURIComponent(gen)}`,
        excerpt: pieces.join(' • ').slice(0, 700),
        evidenceWeight: 90,
      };
    })
  );

  return results.filter(Boolean);
}

/**
 * Runs all 4 medical evidence retrievers in parallel, applies strict human/quality filters,
 * deduplicates, reranks by the deterministic Tier 1/2/3 Evidence Hierarchy, and returns 1-indexed numbered sources.
 */
export async function retrieveAllEvidence({
  question,
  englishQuery,
  conditionKeywords = [],
  drugGenerics = [],
  rotation,
  params,
  literatureOnly = false,
}) {
  const t0 = Date.now();

  const kbResults = literatureOnly
    ? []
    : searchEtmaenKb({
        question,
        englishQuery,
        conditionKeywords,
        drugGenerics,
        rotation,
        params,
      });

  const marketResults = literatureOnly
    ? []
    : searchEgyptianMarket({
        question,
        drugGenerics,
        params,
      });

  const [epmcRes, pubmedRes, fdaRes] = await Promise.allSettled([
    searchEuropePmc(englishQuery),
    searchPubMed(englishQuery),
    literatureOnly ? Promise.resolve([]) : searchOpenFda(drugGenerics),
  ]);

  const epmcList = epmcRes.status === 'fulfilled' ? epmcRes.value : [];
  const pubmedList = pubmedRes.status === 'fulfilled' ? pubmedRes.value : [];
  const fdaList = fdaRes.status === 'fulfilled' ? fdaRes.value : [];

  const deduped = rankEvidenceByHierarchy(
    [...kbResults, ...fdaList, ...epmcList, ...pubmedList],
    { maxSources: 6, keepTier3OnlyIfHigherEmpty: true }
  );

  return {
    sources: deduped,
    egyptianMarketMatches: marketResults,
    retrievalMs: Date.now() - t0,
  };
}
