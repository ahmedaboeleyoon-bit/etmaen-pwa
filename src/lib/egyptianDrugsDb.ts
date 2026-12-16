import type {
  DrugDosageFormCode,
  DrugFormularyEntry,
  MarketAlternativePreview,
} from '../types';
import { EGYPTIAN_DRUG_FORMULARY } from '../data/egyptianDrugFormulary';

export const EGYPTIAN_DRUGS_TOTAL_COUNT = 27617;

export const DOSAGE_FORM_LABELS: Record<DrugDosageFormCode, string> = {
  0: 'أخرى',
  1: 'أقراص / كبسول',
  2: 'شراب / معلق',
  3: 'حقن / فيال',
  4: 'لبوس / أقماع',
  5: 'كريم / موضعي',
  6: 'نقط / بخاخ',
  7: 'أكياس / فوار',
};

export interface EgyptianMarketDrug {
  id: number;
  name: string;
  nameLower: string;
  arabic: string;
  arabicNorm: string;
  price: number;
  oldprice: number;
  units: number;
  formCode: DrugDosageFormCode;
  formLabel: string;
  active: string;
  activeLower: string;
  activeKey: string;
  activeKeyIdx: number;
  company: string;
  companyLower: string;
  desc: string;
  descLower: string;
  hasUses: boolean;
  unavailable: boolean;
}

export interface EgyptianDrugsIndex {
  count: number;
  items: EgyptianMarketDrug[];
  byId: Map<number, EgyptianMarketDrug>;
  byActiveKey: Map<number, EgyptianMarketDrug[]>;
  activeKeyStrings: string[];
}

interface RawIndexPayload {
  v: number;
  count: number;
  a: string[];
  ak: string[];
  c: string[];
  d: string[];
  i: Array<
    [
      number, // id
      string, // name
      string, // arabic
      number, // price
      number, // oldprice
      number, // units
      number, // formCode
      number, // activeIdx
      number, // activeKeyIdx
      number, // companyIdx
      number, // descIdx
      number, // hasUses
    ]
  >;
}

interface RawUsesPayload {
  v: number;
  u: string[];
  m: Record<string, number>;
}

let cachedIndex: EgyptianDrugsIndex | null = null;
let indexPromise: Promise<EgyptianDrugsIndex> | null = null;
let cachedUses: RawUsesPayload | null = null;
let usesPromise: Promise<RawUsesPayload> | null = null;
let warmed = false;

export function normalizeArabicSearch(input: string): string {
  return (input || '')
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/\s+/g, ' ')
    .trim();
}

export function formatEgpPrice(price: number): string {
  if (!price || price <= 0) return 'غير مسعّر';
  const rounded = Math.round(price * 100) / 100;
  return Number.isInteger(rounded) ? `${rounded}` : rounded.toFixed(2).replace(/\.?0+$/, '');
}

function hydrateIndex(raw: RawIndexPayload): EgyptianDrugsIndex {
  if (!raw || !Array.isArray(raw.i) || !Array.isArray(raw.a) || !Array.isArray(raw.ak)) {
    throw new Error('INVALID_DRUGS_INDEX');
  }
  const { a, ak, c = [], d = [], i } = raw;
  const items: EgyptianMarketDrug[] = new Array(i.length);
  const byId = new Map<number, EgyptianMarketDrug>();
  const byActiveKey = new Map<number, EgyptianMarketDrug[]>();

  for (let idx = 0; idx < i.length; idx++) {
    const row = i[idx];
    const id = row[0];
    const name = row[1] || '';
    const arabic = row[2] || '';
    const price = typeof row[3] === 'number' ? row[3] : 0;
    const oldprice = typeof row[4] === 'number' ? row[4] : 0;
    const units = row[5] >= 1 ? row[5] : 1;
    const fc = (row[6] >= 0 && row[6] <= 7 ? row[6] : 0) as DrugDosageFormCode;
    const active = row[7] >= 0 ? a[row[7]] || '' : '';
    const activeKeyIdx = row[8];
    const activeKey = activeKeyIdx >= 0 ? ak[activeKeyIdx] || '' : '';
    const company = row[9] >= 0 ? c[row[9]] || '' : '';
    const desc = row[10] >= 0 ? d[row[10]] || '' : '';
    const hasUses = row[11] === 1;

    const item: EgyptianMarketDrug = {
      id,
      name,
      nameLower: name.toLowerCase(),
      arabic,
      arabicNorm: normalizeArabicSearch(arabic),
      price,
      oldprice,
      units,
      formCode: fc,
      formLabel: DOSAGE_FORM_LABELS[fc],
      active,
      activeLower: active.toLowerCase(),
      activeKey,
      activeKeyIdx,
      company,
      companyLower: company.toLowerCase(),
      desc,
      descLower: desc.toLowerCase(),
      hasUses,
      unavailable: arabic.includes('غير متوفر'),
    };

    items[idx] = item;
    byId.set(id, item);

    if (activeKeyIdx >= 0) {
      let bucket = byActiveKey.get(activeKeyIdx);
      if (!bucket) {
        bucket = [];
        byActiveKey.set(activeKeyIdx, bucket);
      }
      bucket.push(item);
    }
  }

  for (const bucket of byActiveKey.values()) {
    bucket.sort((x, y) => {
      const xp = x.price > 0 && !x.unavailable ? x.price : Number.MAX_SAFE_INTEGER;
      const yp = y.price > 0 && !y.unavailable ? y.price : Number.MAX_SAFE_INTEGER;
      return xp - yp;
    });
  }

  return {
    count: items.length,
    items,
    byId,
    byActiveKey,
    activeKeyStrings: ak,
  };
}

export function getCachedEgyptianDrugsIndex(): EgyptianDrugsIndex | null {
  return cachedIndex;
}

async function fetchJsonWithTimeout<T>(url: string, timeoutMs = 20_000): Promise<T> {
  const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = ctrl ? window.setTimeout(() => ctrl.abort(), timeoutMs) : null;
  try {
    const res = await fetch(url, ctrl ? { signal: ctrl.signal } : undefined);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()) as T;
  } finally {
    if (timer !== null) window.clearTimeout(timer);
  }
}

export async function loadEgyptianDrugsIndex(): Promise<EgyptianDrugsIndex> {
  if (cachedIndex) return cachedIndex;
  if (!indexPromise) {
    indexPromise = fetchJsonWithTimeout<RawIndexPayload>('/data/egyptian-drugs-index-v1.json')
      .then((raw) => {
        cachedIndex = hydrateIndex(raw);
        return cachedIndex;
      })
      .catch((err) => {
        indexPromise = null;
        throw err;
      });
  }
  return indexPromise;
}

export function warmEgyptianDrugsIndex(): void {
  if (warmed || cachedIndex || typeof window === 'undefined') return;
  warmed = true;
  const trigger = () => {
    loadEgyptianDrugsIndex().catch(() => {});
  };
  const win = window as Window & {
    requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
  };
  if (typeof win.requestIdleCallback === 'function') {
    win.requestIdleCallback(trigger, { timeout: 3000 });
  } else {
    window.setTimeout(trigger, 2500);
  }
}

export async function loadDrugUsesById(drugId: number): Promise<string | null> {
  if (!cachedUses) {
    if (!usesPromise) {
      usesPromise = fetchJsonWithTimeout<RawUsesPayload>('/data/egyptian-drugs-uses-v1.json')
        .then((raw) => {
          if (!raw || !Array.isArray(raw.u) || !raw.m) {
            throw new Error('INVALID_DRUG_USES');
          }
          cachedUses = raw;
          return raw;
        })
        .catch((err) => {
          usesPromise = null;
          throw err;
        });
    }
    try {
      await usesPromise;
    } catch {
      return null;
    }
  }
  if (!cachedUses) return null;
  const idx = cachedUses.m[String(drugId)];
  return typeof idx === 'number' ? cachedUses.u[idx] || null : null;
}

export interface SearchEgyptianDrugsOptions {
  formCode?: DrugDosageFormCode | 'all';
  maxPrice?: number | null;
  onlyIds?: Set<number>;
  limit?: number;
  offset?: number;
}

export function searchEgyptianDrugs(
  index: EgyptianDrugsIndex,
  query: string,
  opts: SearchEgyptianDrugsOptions = {}
): { items: EgyptianMarketDrug[]; totalMatched: number } {
  const {
    formCode = 'all',
    maxPrice = null,
    onlyIds,
    limit = 40,
    offset = 0,
  } = opts;

  const qRaw = query.trim();
  const qLower = qRaw.toLowerCase();
  const qAr = normalizeArabicSearch(qRaw);
  const hasQuery = qLower.length > 0;
  const tokens = hasQuery ? qLower.split(/\s+/).filter(Boolean) : [];
  const arTokens = hasQuery ? qAr.split(/\s+/).filter(Boolean) : [];

  const scored: Array<{ score: number; item: EgyptianMarketDrug }> = [];
  const list = index.items;

  for (let i = 0; i < list.length; i++) {
    const item = list[i];
    if (onlyIds && !onlyIds.has(item.id)) continue;
    if (formCode !== 'all' && item.formCode !== formCode) continue;
    if (maxPrice !== null) {
      if (item.price <= 0 || item.price > maxPrice || item.unavailable) continue;
    }

    if (!hasQuery) {
      scored.push({ score: item.unavailable ? 1 : 2, item });
      continue;
    }

    let score = 0;
    if (item.nameLower.startsWith(qLower) || (qAr.length > 0 && item.arabicNorm.startsWith(qAr))) {
      score = 120;
    } else if (
      item.nameLower.includes(` ${qLower}`) ||
      (qAr.length > 0 && item.arabicNorm.includes(` ${qAr}`))
    ) {
      score = 95;
    } else if (item.nameLower.includes(qLower) || (qAr.length >= 2 && item.arabicNorm.includes(qAr))) {
      score = 80;
    } else if (item.activeLower.includes(qLower)) {
      score = 65;
    } else if (item.descLower.includes(qLower) || item.companyLower.includes(qLower)) {
      score = 45;
    } else if (tokens.length > 1) {
      const enOk = tokens.every(
        (tk) =>
          item.nameLower.includes(tk) ||
          item.activeLower.includes(tk) ||
          item.companyLower.includes(tk)
      );
      const arOk =
        arTokens.length > 0 && arTokens.every((tk) => item.arabicNorm.includes(tk));
      if (enOk || arOk) {
        score = 55;
      }
    }

    if (score > 0) {
      if (!item.unavailable && item.price > 0) score += 2;
      scored.push({ score, item });
    }
  }

  if (hasQuery) {
    scored.sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      const ap = a.item.price > 0 ? a.item.price : 999999;
      const yp = b.item.price > 0 ? b.item.price : 999999;
      return ap - yp;
    });
  } else {
    scored.sort((a, b) => {
      const ap = a.item.price > 0 && !a.item.unavailable ? a.item.price : 999999;
      const bp = b.item.price > 0 && !b.item.unavailable ? b.item.price : 999999;
      if (ap !== bp) return ap - bp;
      return a.item.id - b.item.id;
    });
  }

  const sliced = scored.slice(offset, offset + limit).map((s) => s.item);
  return { items: sliced, totalMatched: scored.length };
}

export function getSameActiveCount(index: EgyptianDrugsIndex, drug: EgyptianMarketDrug): number {
  if (drug.activeKeyIdx < 0) return 0;
  const bucket = index.byActiveKey.get(drug.activeKeyIdx);
  if (!bucket) return 0;
  let count = 0;
  for (const cand of bucket) {
    if (cand.id !== drug.id && cand.price > 0 && !cand.unavailable) count++;
  }
  return count;
}

export function getMarketAlternatives(
  index: EgyptianDrugsIndex,
  drug: EgyptianMarketDrug,
  maxSameForm = 12,
  maxOtherForms = 6
): MarketAlternativePreview[] {
  if (drug.activeKeyIdx < 0) return [];
  const bucket = index.byActiveKey.get(drug.activeKeyIdx);
  if (!bucket || bucket.length <= 1) return [];

  const sameForm: MarketAlternativePreview[] = [];
  const otherForms: MarketAlternativePreview[] = [];

  for (const cand of bucket) {
    if (cand.id === drug.id || cand.unavailable || cand.price <= 0) continue;
    const isSame = cand.formCode === drug.formCode;
    const preview: MarketAlternativePreview = {
      marketId: cand.id,
      name: cand.name,
      arabicName: cand.arabic,
      priceEgp: cand.price,
      company: cand.company,
      formLabel: cand.formLabel,
      sameForm: isSame,
    };
    if (isSame) {
      if (sameForm.length < maxSameForm) sameForm.push(preview);
    } else if (otherForms.length < maxOtherForms) {
      otherForms.push(preview);
    }
    if (sameForm.length >= maxSameForm && otherForms.length >= maxOtherForms) break;
  }

  return [...sameForm, ...otherForms];
}

const CURATED_BY_ID = new Map<string, DrugFormularyEntry>(
  EGYPTIAN_DRUG_FORMULARY.map((e) => [e.id, e])
);

/**
 * Links single / clinically clean active-ingredient keys in the Egyptian Market DB
 * to curated Safety Grid profiles (Pregnancy / Lactation / Renal / Hypertension).
 * Combination cold pills containing Pseudoephedrine are deliberately NOT mapped to
 * plain Paracetamol or Zyrtec so we never display a false-safe HTN badge.
 */
const ACTIVE_KEY_TO_CURATED_ID: Array<{ pattern: RegExp; curatedId: string }> = [
  { pattern: /^insulin neutral human\b/, curatedId: 'drug-actrapid' },
  { pattern: /^insulin glargine\b/, curatedId: 'drug-lantus' },
  { pattern: /^insulin isophane protamine/, curatedId: 'drug-lantus' },
  { pattern: /^acetylsalicylic acid$/, curatedId: 'drug-aspocid' },
  { pattern: /^clopidogrel$/, curatedId: 'drug-plavix' },
  { pattern: /^ticagrelor$/, curatedId: 'drug-brilique' },
  { pattern: /^enoxaparine?\s+sodium$/, curatedId: 'drug-clexane' },
  { pattern: /^isosorbide dinitrate$/, curatedId: 'drug-dinitra' },
  { pattern: /^atorvastatin$/, curatedId: 'drug-ator' },
  { pattern: /^pantoprazole$/, curatedId: 'drug-controloc' },
  { pattern: /^(esomeprazole|omeprazole)(?:\+sodium bicarbonate)?$/, curatedId: 'drug-nexium' },
  { pattern: /^salbutamol$/, curatedId: 'drug-farcolin' },
  { pattern: /^ipratropium bromide(?:\+salbutamol)?$/, curatedId: 'drug-atrovent' },
  { pattern: /^(hydrocortisone|prednisolone|methylprednisolone)$/, curatedId: 'drug-solucortef' },
  { pattern: /^budesonide(?:\+formoterol.*)?$/, curatedId: 'drug-symbicort' },
  { pattern: /^furosemide$/, curatedId: 'drug-lasix' },
  { pattern: /^ondansetron$/, curatedId: 'drug-zofran' },
  { pattern: /^(ceftriaxone(?:\s+sodium)?|cefotaxime)$/, curatedId: 'drug-xone' },
  { pattern: /^metronidazole$/, curatedId: 'drug-flagyl' },
  { pattern: /^amoxicillin\+clavul[ai]nic acid$/, curatedId: 'drug-augmentin' },
  { pattern: /^amoxicillin$/, curatedId: 'drug-augmentin' },
  { pattern: /^azithromycin\b/, curatedId: 'drug-zithromax' },
  { pattern: /^(ciprofloxacin|levofloxacin)$/, curatedId: 'drug-ciprofar' },
  { pattern: /^(?:caffeine\+)?paracetamol$/, curatedId: 'drug-perfalgan' },
  { pattern: /^(diclofenac\s+(?:sodium|potassium)|ketorolac\s+tromethamine|ibuprofen)$/, curatedId: 'drug-voltaren' },
  { pattern: /^labetalol$/, curatedId: 'drug-trandate' },
  { pattern: /^(nifedipine|amlodipine)$/, curatedId: 'drug-adalat' },
  { pattern: /^methyldopa$/, curatedId: 'drug-aldomet' },
  { pattern: /^(captopril|ramipril|enalapril)$/, curatedId: 'drug-capoten' },
  { pattern: /^bisoprolol\b/, curatedId: 'drug-concor' },
  { pattern: /^oxytocin$/, curatedId: 'drug-syntocinon' },
  { pattern: /^tranexamic acid$/, curatedId: 'drug-kapron' },
  { pattern: /^nifuroxazide$/, curatedId: 'drug-antinal' },
  { pattern: /^hyoscine-n-butyl bromide$/, curatedId: 'drug-buscopan' },
  { pattern: /^(domperidone|metoclopramide)$/, curatedId: 'drug-motilium' },
  { pattern: /^(cetirizine|levocetirizine|fexofenadine|loratadine|desloratadine)$/, curatedId: 'drug-zyrtec' },
  { pattern: /^fusidic acid$/, curatedId: 'drug-fucidin' },
  { pattern: /^lactulose$/, curatedId: 'drug-lactulose' },
  { pattern: /^warfarin$/, curatedId: 'drug-marevan' },
];

export function matchCuratedFormularyForMarketDrug(
  drug: EgyptianMarketDrug
): DrugFormularyEntry | null {
  if (drug.activeKey) {
    for (const rule of ACTIVE_KEY_TO_CURATED_ID) {
      if (rule.pattern.test(drug.activeKey)) {
        const found = CURATED_BY_ID.get(rule.curatedId);
        if (found) return found;
      }
    }
  }

  // Secondary match: trade name prefix ONLY for single-ingredient products (never inherit
  // single-agent safety badges onto multi-ingredient combos like Aspirin/NSAID/Phenylephrine mixes)
  if (drug.activeKey && !drug.activeKey.includes('+') && !drug.activeKey.includes('pseudoephedrine')) {
    const firstWord = drug.nameLower.split(/[\s(]/)[0] || '';
    if (firstWord.length >= 4) {
      for (const entry of EGYPTIAN_DRUG_FORMULARY) {
        if (entry.name.toLowerCase() === firstWord) return entry;
        if (entry.aliases.some((a) => a.toLowerCase() === firstWord)) return entry;
      }
    }
  }

  return null;
}

export function findMarketDrugByName(
  index: EgyptianDrugsIndex,
  rawName: string
): EgyptianMarketDrug | null {
  const clean = rawName.trim().toLowerCase();
  if (!clean || clean.length < 2) return null;

  // Strip dose suffix e.g. "Augmentin 1g" -> "augmentin"
  const tokens = clean.split(/\s+/);
  const baseToken = tokens[0];

  let best: EgyptianMarketDrug | null = null;
  let bestScore = 0;

  for (const item of index.items) {
    let score = 0;
    if (item.nameLower === clean) score = 100;
    else if (item.nameLower.startsWith(`${clean} `) || item.nameLower.startsWith(`${clean}-`)) score = 90;
    else if (baseToken.length >= 4 && item.nameLower.startsWith(`${baseToken} `)) score = 75;
    else if (item.nameLower.includes(clean)) score = 55;
    else if (item.activeLower === clean || item.activeKey === clean) score = 50;

    if (score > 0) {
      if (!item.unavailable && item.price > 0) score += 5;
      // Prefer tablets / vials slightly over drops/creams for generic match when dose omitted
      if (item.formCode === 1 || item.formCode === 3) score += 2;
      if (score > bestScore) {
        bestScore = score;
        best = item;
      }
    }
  }
  return best;
}

export function findMarketAlternativesForCuratedEntry(
  index: EgyptianDrugsIndex,
  entry: DrugFormularyEntry
): {
  marketMatch?: EgyptianMarketDrug;
  liveAlternatives: MarketAlternativePreview[];
} {
  const candidatesToTry = [entry.name, ...entry.aliases];
  let marketMatch: EgyptianMarketDrug | undefined;
  for (const name of candidatesToTry) {
    const m = findMarketDrugByName(index, name);
    if (m) {
      marketMatch = m;
      break;
    }
  }

  if (marketMatch) {
    return {
      marketMatch,
      liveAlternatives: getMarketAlternatives(index, marketMatch, 10, 4),
    };
  }

  return { liveAlternatives: [] };
}

export function buildFormularyEntryFromMarketDrug(
  drug: EgyptianMarketDrug,
  index: EgyptianDrugsIndex,
  usesArabic?: string | null
): DrugFormularyEntry {
  const curated = matchCuratedFormularyForMarketDrug(drug);
  const liveAlternatives = getMarketAlternatives(index, drug, 12, 6);

  if (curated) {
    return {
      ...curated,
      id: `eg-${drug.id}`,
      name: drug.name,
      arabicName: drug.arabic || undefined,
      activeIngredient: drug.active || curated.activeIngredient,
      category: drug.desc || curated.category,
      priceEgp: drug.price > 0 ? drug.price : undefined,
      oldPriceEgp: drug.oldprice > 0 ? drug.oldprice : undefined,
      units: drug.units,
      company: drug.company || undefined,
      dosageFormLabel: drug.formLabel,
      usesArabic: usesArabic || undefined,
      marketId: drug.id,
      isSafetyCurated: true,
      liveAlternatives,
    };
  }

  return {
    id: `eg-${drug.id}`,
    name: drug.name,
    aliases: [],
    activeIngredient: drug.active || 'راجع النشرة الداخلية للمادة الفعالة',
    category: drug.desc || 'السوق المصري',
    standardDose:
      'راجع الجرعة القياسية حسب العمر والوزن والحالة الإكلينيكية والنشرة الدوائية.',
    economicAlternatives: [],
    safety: {
      pregnancy: { level: 'caution', note: 'راجع تصنيف الحمل قبل الوصف' },
      lactation: { level: 'caution', note: 'تأكد من الأمان أثناء الرضاعة' },
      renal: { level: 'caution', note: 'تأكد من الحاجة لتعديل الجرعة الكلوية' },
      hypertension: { level: 'caution', note: 'راجع التفاعلات مع أدوية الضغط المزمنة' },
    },
    arabicName: drug.arabic || undefined,
    priceEgp: drug.price > 0 ? drug.price : undefined,
    oldPriceEgp: drug.oldprice > 0 ? drug.oldprice : undefined,
    units: drug.units,
    company: drug.company || undefined,
    dosageFormLabel: drug.formLabel,
    usesArabic: usesArabic || undefined,
    marketId: drug.id,
    isSafetyCurated: false,
    liveAlternatives,
  };
}
