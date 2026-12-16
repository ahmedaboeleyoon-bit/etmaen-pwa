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
    title: entry.title,
    journalOrSource: entry.sourceLabel || 'بروتوكول اطمئن السريري',
    year: '2026',
    pmid: null,
    url: 'https://etmaen-pwa.vercel.app/',
    excerpt: entry.clinicalText,
    relevanceScore: score,
    evidenceWeight: entry.id.startsWith('kb-eg-playbook-')
      ? 98 + Math.min(8, Math.round(score / 12))
      : 88 + Math.min(8, Math.round(score / 10)),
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

    // Penalize unrelated anesthetic/topical combinations when seeking plain emergency injectables
    if (
      (terms.includes('epinephrine') || terms.includes('adrenaline')) &&
      /lidocaine|lignocaine|bupivacaine|mepivacaine|articaine|dental/i.test(`${nameLower} ${activeLower}`)
    ) {
      score -= 35;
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

function classifyPubTypes(pubTypes = [], title = '') {
  const joined = `${pubTypes.join(' ')} ${title}`.toLowerCase();
  if (/practice guideline|guideline|consensus|clinical practice|aap|gina|ispad|nice|who\b|idsa|pals|acls|ssc\b/.test(joined)) {
    return { tier: 'guideline', baseWeight: 100 };
  }
  if (/systematic review|meta-analysis|cochrane/.test(joined)) {
    return { tier: 'systematic_review', baseWeight: 92 };
  }
  if (/randomized controlled trial|randomised controlled trial|clinical trial/.test(joined)) {
    return { tier: 'rct', baseWeight: 82 };
  }
  return { tier: 'review', baseWeight: 72 };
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
 * Queries Europe PMC with fast simple keywords (avoiding slow TITLE_ABS traps).
 */
async function searchEuropePmc(englishQuery) {
  const cleanQ = String(englishQuery || '').replace(/[^\w\s-]/g, ' ').trim();
  if (!cleanQ) return [];

  const maxYear = Math.max(2026, new Date().getFullYear());
  const filteredQ = `(${cleanQ}) AND PUB_YEAR:[2019 TO ${maxYear}] AND (PUB_TYPE:"Practice Guideline" OR PUB_TYPE:"Guideline" OR PUB_TYPE:"Systematic Review" OR PUB_TYPE:"Meta-Analysis" OR PUB_TYPE:"Randomized Controlled Trial" OR PUB_TYPE:"Review")`;
  let json = await fetchJsonWithTimeout(
    `https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=${encodeURIComponent(filteredQ)}&format=json&resultType=core&pageSize=6`,
    4500
  );

  let results = json?.resultList?.result || [];
  if (results.length === 0) {
    const broadQ = `(${cleanQ}) AND PUB_YEAR:[2018 TO ${maxYear}]`;
    json = await fetchJsonWithTimeout(
      `https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=${encodeURIComponent(broadQ)}&format=json&resultType=core&pageSize=5`,
      3000
    );
    results = json?.resultList?.result || [];
  }

  return results
    .filter((r) => r && r.title)
    .map((r) => {
      const pubTypes = r.pubTypeList?.pubType || [];
      const { tier, baseWeight } = classifyPubTypes(pubTypes, r.title);
      const yearNum = parseInt(r.pubYear, 10) || 2020;
      const pmid = r.pmid ? String(r.pmid) : null;
      const excerpt = cleanAbstract(r.abstractText) || String(r.title).trim();
      const journal =
        r.journalInfo?.journal?.medlineAbbreviation ||
        r.journalInfo?.journal?.title ||
        r.journalTitle ||
        r.bookOrReportDetails?.publisher ||
        'Europe PMC';

      return {
        tier,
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
        evidenceWeight: baseWeight + Math.max(0, Math.min(7, yearNum - 2019)) * 1.5,
      };
    });
}

/**
 * Queries NCBI PubMed E-utilities (esearch + esummary) in parallel for high-authority PMIDs.
 */
async function searchPubMed(englishQuery) {
  const cleanQ = String(englishQuery || '').replace(/[^\w\s-]/g, ' ').trim();
  if (!cleanQ) return [];

  const maxYear = Math.max(2026, new Date().getFullYear());
  const term = `(${cleanQ}) AND ("2019/01/01"[PDAT] : "${maxYear}/12/31"[PDAT]) AND (practice guideline[pt] OR systematic review[pt] OR meta-analysis[pt] OR review[pt] OR randomized controlled trial[pt])`;
  const searchJson = await fetchJsonWithTimeout(
    `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=pubmed&term=${encodeURIComponent(term)}&retmax=5&sort=relevance&retmode=json`,
    4500
  );

  const ids = searchJson?.esearchresult?.idlist || [];
  if (!ids.length) return [];

  const sumJson = await fetchJsonWithTimeout(
    `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi?db=pubmed&id=${ids.join(',')}&retmode=json`,
    3500
  );
  if (!sumJson?.result) return [];

  return ids
    .map((pmid) => {
      const rec = sumJson.result[pmid];
      if (!rec || !rec.title) return null;
      const pubTypes = rec.pubtype || [];
      const { tier, baseWeight } = classifyPubTypes(pubTypes, rec.title);
      const yearMatch = String(rec.pubdate || '').match(/\b(20\d{2}|19\d{2})\b/);
      const yearStr = yearMatch ? yearMatch[1] : '';
      const yearNum = parseInt(yearStr, 10) || 2020;

      return {
        tier,
        title: String(rec.title).replace(/\.$/, '').trim(),
        journalOrSource: rec.fulljournalname || rec.source || 'PubMed',
        year: yearStr,
        pmid: String(pmid),
        url: `https://pubmed.ncbi.nlm.nih.gov/${pmid}/`,
        excerpt: `${rec.title} (${rec.source || 'PubMed'}, ${yearStr}).`,
        evidenceWeight: baseWeight + Math.max(0, Math.min(7, yearNum - 2019)) * 1.5,
      };
    })
    .filter(Boolean);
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
 * Runs all 4 medical evidence retrievers in parallel, deduplicates, reranks by
 * Vera-Health-style Evidence Hierarchy, and returns 1-indexed numbered sources.
 */
export async function retrieveAllEvidence({
  question,
  englishQuery,
  conditionKeywords = [],
  drugGenerics = [],
  rotation,
  params,
}) {
  const t0 = Date.now();

  const kbResults = searchEtmaenKb({
    question,
    englishQuery,
    conditionKeywords,
    drugGenerics,
    rotation,
    params,
  });

  const marketResults = searchEgyptianMarket({
    question,
    drugGenerics,
    params,
  });

  const [epmcRes, pubmedRes, fdaRes] = await Promise.allSettled([
    searchEuropePmc(englishQuery),
    searchPubMed(englishQuery),
    searchOpenFda(drugGenerics),
  ]);

  const epmcList = epmcRes.status === 'fulfilled' ? epmcRes.value : [];
  const pubmedList = pubmedRes.status === 'fulfilled' ? pubmedRes.value : [];
  const fdaList = fdaRes.status === 'fulfilled' ? fdaRes.value : [];

  // Deduplicate Europe PMC & PubMed by PMID or normalized title, preferring rich abstracts
  const literatureMap = new Map();
  for (const item of [...epmcList, ...pubmedList]) {
    const key = item.pmid || item.title.toLowerCase().slice(0, 70);
    const existing = literatureMap.get(key);
    if (!existing || item.excerpt.length > existing.excerpt.length) {
      literatureMap.set(key, item);
    }
  }
  const litList = Array.from(literatureMap.values()).sort(
    (a, b) => b.evidenceWeight - a.evidenceWeight
  );

  // Build balanced, strictly deduplicated top 6 sources (max 1-2 distinct Etmaen KB items, up to 2 FDA labels, top literature)
  const rawSelected = [
    ...fdaList.slice(0, 2),
    ...kbResults.slice(0, 2),
    ...litList.slice(0, 4),
  ].sort((a, b) => b.evidenceWeight - a.evidenceWeight);

  const deduped = [];
  const seenKeys = new Set();
  for (const src of rawSelected) {
    const normTitle = String(src.title || '')
      .toLowerCase()
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 80);
    const key = src.pmid
      ? `pmid:${src.pmid}`
      : `${src.tier}:${normTitle}`;
    if (!normTitle || seenKeys.has(key)) continue;
    seenKeys.add(key);
    deduped.push({
      id: deduped.length + 1,
      tier: src.tier,
      title: src.title,
      journalOrSource: src.journalOrSource,
      year: src.year,
      pmid: src.pmid,
      url: src.url,
      excerpt: src.excerpt,
    });
    if (deduped.length >= 6) break;
  }

  return {
    sources: deduped,
    egyptianMarketMatches: marketResults,
    retrievalMs: Date.now() - t0,
  };
}
