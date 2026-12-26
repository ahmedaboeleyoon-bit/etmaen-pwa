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

export const DOSAGE_FORM_LABELS_EN: Record<DrugDosageFormCode, string> = {
  0: 'Other',
  1: 'Tablets / Capsules',
  2: 'Syrup / Suspension',
  3: 'Injection / Vial',
  4: 'Suppositories',
  5: 'Cream / Topical',
  6: 'Drops / Spray',
  7: 'Sachets / Effervescent',
};

export type DrugRouteSubtype =
  | 'oral_solid'
  | 'oral_liquid'
  | 'oral_drops'
  | 'oral_sachet'
  | 'oral_gel'
  | 'injectable'
  | 'rectal'
  | 'vaginal'
  | 'eye_drops'
  | 'eye_oint'
  | 'ear_drops'
  | 'nasal'
  | 'inhaled_neb'
  | 'inhaled_mdi'
  | 'scalp_topical'
  | 'dermal_topical'
  | 'other';

export const ROUTE_SUBTYPE_LABELS_AR: Record<DrugRouteSubtype, string> = {
  oral_solid: 'أقراص / كبسول',
  oral_liquid: 'شراب / معلق',
  oral_drops: 'نقط فم',
  oral_sachet: 'أكياس / فوار',
  oral_gel: 'جل فموي',
  injectable: 'حقن / أمبول / فيال',
  rectal: 'لبوس شرجي',
  vaginal: 'أقماع / بويضات مهبلية',
  eye_drops: 'قطرة عين',
  eye_oint: 'مرهم عين',
  ear_drops: 'نقط أذن',
  nasal: 'نقط / بخاخ أنف',
  inhaled_neb: 'محلول استنشاق (نيبولايزر)',
  inhaled_mdi: 'بخاخ استنشاق',
  scalp_topical: 'محلول / بخاخ موضعي للشعر',
  dermal_topical: 'كريم / مرهم / جل موضعي',
  other: 'أخرى',
};

export const ROUTE_SUBTYPE_LABELS_EN: Record<DrugRouteSubtype, string> = {
  oral_solid: 'Tablets / Capsules',
  oral_liquid: 'Oral Syrup / Suspension',
  oral_drops: 'Oral Drops',
  oral_sachet: 'Sachets / Effervescent',
  oral_gel: 'Oral Gel / Wash',
  injectable: 'Injection / Vial / Amp',
  rectal: 'Rectal Suppository',
  vaginal: 'Vaginal Ovules / Cream',
  eye_drops: 'Eye Drops',
  eye_oint: 'Eye Ointment',
  ear_drops: 'Ear Drops',
  nasal: 'Nasal Drops / Spray',
  inhaled_neb: 'Nebulizer Solution',
  inhaled_mdi: 'Inhaler (MDI / DPI)',
  scalp_topical: 'Scalp Solution / Spray',
  dermal_topical: 'Topical Cream / Ointment / Gel',
  other: 'Other',
};

export type InjectableRouteKind = 'iv_only' | 'im_only' | 'sc_only' | 'both';

export function getDosageFormLabel(
  formCode: DrugDosageFormCode,
  lang: 'ar' | 'en' = 'ar'
): string {
  return lang === 'en' ? DOSAGE_FORM_LABELS_EN[formCode] : DOSAGE_FORM_LABELS[formCode];
}

export function getRouteSubtypeLabel(
  subtype: DrugRouteSubtype,
  lang: 'ar' | 'en' = 'ar'
): string {
  return lang === 'en' ? ROUTE_SUBTYPE_LABELS_EN[subtype] : ROUTE_SUBTYPE_LABELS_AR[subtype];
}

export interface EgyptianMarketDrug {
  id: number;
  name: string;
  nameLower: string;
  searchNorm: string;
  arabic: string;
  arabicNorm: string;
  price: number;
  oldprice: number;
  units: number;
  formCode: DrugDosageFormCode;
  formLabel: string;
  routeSubtype: DrugRouteSubtype;
  injectableRoute: InjectableRouteKind;
  active: string;
  activeLower: string;
  activeKey: string;
  activeKeyIdx: number;
  canonicalActiveKey: string;
  canonicalStrength: string | null;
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
  byCanonicalActive: Map<string, EgyptianMarketDrug[]>;
  byBrandToken: Map<string, EgyptianMarketDrug[]>;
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

/**
 * Normalizes unit spelling and spacing for search matching so queries like
 * `"Augmentin 1g"`, `"Cefaxone 1g"`, `"Daflon 500mg"`, `"Clexane 40mg"`,
 * `"Predsol 15 mg / 5 ml"`, or `"Conjyclear 0.1 %"` match DB rows written as
 * `"augmentin 1 gm"`, `"500 mg"`, `"40mg/0.4ml"`, `"15mg/5ml"`, `"0.1%"`.
 */
export function normalizeDrugSearchText(input: string): string {
  return (input || '')
    .toLowerCase()
    // Normalize dotted IV/IM/SC/IU abbreviations
    .replace(/\bi\.?\s*v\.?\b/g, 'iv')
    .replace(/\bi\.?\s*m\.?\b/g, 'im')
    .replace(/\bs\.?\s*c\.?\b/g, 'sc')
    .replace(/\bi\.?\s*u\.?\b/g, 'iu')
    // Remove whitespace around slashes so "250 mg / 5 ml" === "250mg/5ml"
    .replace(/\s*\/\s*/g, '/')
    // Attach unit to preceding number and canonicalize unit synonyms (gm/gr/gram -> g, ug/µg -> mcg)
    .replace(/(\d+(?:\.\d+)?)\s*(?:gm|gr|gram|g)\b/g, '$1g')
    .replace(/(\d+(?:\.\d+)?)\s*mg\b/g, '$1mg')
    .replace(/(\d+(?:\.\d+)?)\s*(?:mcg|ug|µg|μg)\b/g, '$1mcg')
    .replace(/(\d+(?:\.\d+)?)\s*ml\b/g, '$1ml')
    .replace(/(\d+(?:\.\d+)?)\s*iu\b/g, '$1iu')
    .replace(/(\d+(?:\.\d+)?)\s*%/g, '$1%')
    .replace(/%\s*(\d+(?:\.\d+)?)/g, '$1%')
    .replace(/\s+/g, ' ')
    .trim();
}

export function formatEgpPrice(price: number, lang: 'ar' | 'en' = 'ar'): string {
  if (!price || price <= 0) return lang === 'en' ? 'Unpriced' : 'غير مسعّر';
  const rounded = Math.round(price * 100) / 100;
  return Number.isInteger(rounded) ? `${rounded}` : rounded.toFixed(2).replace(/\.?0+$/, '');
}

function cleanNum(n: number, decimals = 4): string {
  const factor = Math.pow(10, decimals);
  const rounded = Math.round(n * factor) / factor;
  if (Number.isInteger(rounded)) return String(rounded);
  return rounded.toFixed(decimals).replace(/\.?0+$/, '');
}

/**
 * Classifies a drug into a clinically safe dosage-route subtype so eye drops,
 * ear drops, nasal sprays, oral drops, vaginal ovules, rectal suppositories,
 * oral solids, oral liquids, inhalers, nebulizers, injectables, and topicals
 * NEVER cross-contaminate as alternatives — even when raw DB formCode is misclassified
 * (e.g. "soft gelatin caps" mislabeled as topical gel or "nebulizer vial" as IV vial).
 */
export function classifyRouteSubtype(
  name: string,
  arabicName = '',
  formCode?: DrugDosageFormCode,
  activeKey = ''
): DrugRouteSubtype {
  const en = (name || '').toLowerCase();
  const ar = normalizeArabicSearch(arabicName);
  const ak = (activeKey || '').toLowerCase();

  // 1. Vaginal
  if (
    /\b(vaginal|ovules?|pessar(?:y|ies)|vag\.?\s*(?:supp|tab|cream|gel|douche|caps?))\b/.test(en) ||
    /(مهبل|بويض)/.test(ar)
  ) {
    return 'vaginal';
  }

  // 2. Ophthalmic (separate ointment/gel vs drops/solution/suspension)
  const isEye =
    /\b(eye|ophth\.?|opth\.?|ophthalmic|opthalmic|ocul(?:ar)?|eyedrops)\b/.test(en) ||
    /(?:قطره\s*ل?ل?عين|نقط\s*ل?ل?عين|مرهم\s*ل?ل?عين|جل\s*ل?ل?عين|للعين)/.test(ar);
  if (isEye) {
    if (
      /\b(oint\.?|ointment|gel)\b/.test(en) ||
      /(?:مرهم|(?:^|[\s/(\-.,،])(?:ال|و)?جل(?=$|[\s/)\-.,،]))/.test(ar)
    ) {
      return 'eye_oint';
    }
    return 'eye_drops';
  }

  // 3. Otic (ear)
  if (/\b(ear|otic|auric)\b/.test(en) || /(?:نقط\s*ل?ل?اذن|قطره\s*ل?ل?اذن|للاذن)/.test(ar)) {
    return 'ear_drops';
  }

  // 4. Nasal
  if (
    /\b(nasal|nose|rhino)\b/.test(en) ||
    /(?:للانف|انف\s*(?:اطفال|كبار)|بخاخ\s*انف|نقط\s*انف|سبراي\s*انف)/.test(ar)
  ) {
    return 'nasal';
  }

  // 5. Inhaled DPI / MDI inhalers (check BEFORE nebulizer & oral_solid because of "inh. caps" / "rotacaps")
  if (
    /\b(turbuhaler|turbohaler|evohaler|accuhaler|diskus|inhaler|rotacaps?|inh\.?\s*caps?|mdi|hfa|breezhaler|handihaler|aerolizer|autohaler|metered\s+dose|actuation|puffs?)\b/.test(
      en
    ) ||
    /(بخه|ايفوهيلر|تيربوهيلر|ديسكس|روتاكابس)/.test(ar)
  ) {
    return 'inhaled_mdi';
  }

  // 6. Nebulizer / Respirator solution
  if (
    /\b(nebuli[sz]er|respirator|respules?|inhalation\s+sol|unit\s+dose\s+vial)\b/.test(en) ||
    /(نيبولايزر|محلول\s*تنفسي|محلول\s*استنشاق|نقط\s*استنشاق)/.test(ar)
  ) {
    return 'inhaled_neb';
  }

  // 7. Oral mucosal gel / mouthwash / gargle
  if (
    /\b(oral\s+gel|mouth\s*wash|mouth\s*gel|gargle|oromucosal|buccal\s+gel|dental\s+gel)\b/.test(en) ||
    /(جل\s*للفم|غسول\s*للفم|مضمضه)/.test(ar)
  ) {
    return 'oral_gel';
  }

  // 8. Rectal suppositories / enema
  if (
    /\b(supp\.?|suppositor(?:y|ies)|rectal|enema)\b/.test(en) ||
    /(لبوس|اقماع|شرج)/.test(ar)
  ) {
    return 'rectal';
  }

  // 9. Injectables (check BEFORE oral_solid so "rubber cap" / "rub. cap" on IV bottles is NEVER mistaken for capsules!)
  if (
    /\b(amps?\.?|ampoules?|vials?|inj\.?|injection|i\.?\s*v\.?|i\.?\s*m\.?|s\.?\s*c\.?|prefilled\s+syringes?|syringes?|penfills?|solostar|flexpen|kwikpen|cartridges?|infusion|i\.?v\.?\s*inf|conc\.?\s*inf|for\s+inf\.?|premixed\b.*\bbag)\b/.test(
      en
    ) ||
    /(امبول|فيال|للحقن|حقن\s*(?:وريد|عضل|تحت)|سرنجه\s*معب|محلول\s*وريد)/.test(ar)
  ) {
    return 'injectable';
  }

  // 10. Sachets / effervescent granules
  if (
    /\b(sachets?|eff\.?\s*gr\.?|effervescent\s+granules?)\b/.test(en) ||
    /(اكياس|كيس|فوار)/.test(ar)
  ) {
    if (!/\b(tabs?\.?|tablets?)\b/.test(en) || /\beff\.?\s*tabs?\b/.test(en)) {
      return 'oral_sachet';
    }
  }

  // 11. Oral solids (strip "rubber cap" / "rub. cap" first just in case)
  const enNoRubCap = en.replace(/\b(?:rubber|rub\.?)\s*cap\b/g, ' ');
  if (
    /\b(tabs?\.?|tablets?|caplets?|caps?\.?|capsules?|soft\s+gelatin|hard\s+gelatin|lozenges?|pastilles?|chewable|chew\.?\s*tabs?|odt|orodispersible|dragee|pills?)\b/.test(
      enNoRubCap
    ) ||
    /(قرص|اقراص|كبسول)/.test(ar)
  ) {
    return 'oral_solid';
  }

  // 12. Oral / Infant drops
  if (
    /\b(oral\s+drops|infant\s+drops|pediatric\s+drops)\b/.test(en) ||
    /(نقط\s*(?:فم|للفم|للاطفال|اطفال))/.test(ar)
  ) {
    return 'oral_drops';
  }

  // 13. Oral liquid (syrup / suspension / elixir)
  if (
    /\b(syrup|syp\.?|susp\.?|suspension|oral\s+sol|elixir|dry\s+mix|pd\.?\s*for\s*oral|oral\s+liquid|liquid)\b/.test(
      en
    ) ||
    /(شراب|معلق)/.test(ar)
  ) {
    return 'oral_liquid';
  }

  // 14. Scalp / Hair topical (unifies Minoxidil topical solution, scalp lotion, hair spray, foam, topical gel)
  if (
    /\b(scalp|hair|shampoo|foam)\b/.test(en) ||
    /(شامبو|فروه|للشعر|فوم)/.test(ar) ||
    (ak === 'minoxidil' && /\b(topical|top\.?|soln?\.?|solution|lotion|spray|gel)\b/.test(en))
  ) {
    return 'scalp_topical';
  }

  // 15. Dermal topical (cream / ointment / gel / lotion / wash / paste / patch)
  if (
    /\b(cream|oint\.?|ointment|gel|emulgel|lipocream|lotion|top\.?|topical|paste|liniment|dermal|paint|patch|plaster|wash|cleanser|soap)\b/.test(
      en
    ) ||
    /(كريم|مرهم|جل|لوسيون|لوشن|موضعي|دهان|غسول)/.test(ar)
  ) {
    return 'dermal_topical';
  }

  // 16. Fallback to DB formCode
  switch (formCode) {
    case 1:
      return 'oral_solid';
    case 2:
      return 'oral_liquid';
    case 3:
      return 'injectable';
    case 4:
      return 'rectal';
    case 5:
      return 'dermal_topical';
    case 6:
      return /\bdrops?\b/.test(en) ? 'oral_drops' : 'other';
    case 7:
      return 'oral_sachet';
    default:
      return 'other';
  }
}

/**
 * Matches standalone Arabic IV route words (`وريد`, `وريدي`, `وريدية`, `وريدياً`, `الوريد`, `الوريدي`,
 * `للوريد`, `للوريدي`, `بالوريد`, `ووريد`, `وللوريد`) without EVER falsely matching chemical salt suffixes
 * like `هيدروكلوريد` (hydrochloride), `كلوريد` (chloride), or `فلوريد` (fluoride).
 */
const ARABIC_IV_ROUTE_RE =
  /(?:^|[\s/(\-.,،])(?:ال|لل|بال|ولل|وبال|و)?وريد(?:ي|يه|يا|ين)?(?=$|[\s/)\-.,،])/;

export function extractInjectableRoute(name: string, arabicName = ''): InjectableRouteKind {
  const en = (name || '').toLowerCase();
  const ar = normalizeArabicSearch(arabicName);

  const hasIv =
    /\b(i\.?\s*v\.?|intravenous|for\s+inf\.?|inf\.?|infusion)\b/.test(en) ||
    ARABIC_IV_ROUTE_RE.test(ar);
  const hasIm = /\b(i\.?\s*m\.?|intramuscular)\b/.test(en) || /(عضل|عضلي)/.test(ar);
  const hasSc = /\b(s\.?\s*c\.?|subcutaneous)\b/.test(en) || /(تحت الجلد)/.test(ar);

  // Explicit SC-only products (including SC depots like Eligard) stay sc_only.
  if (hasSc && !hasIv && !hasIm) return 'sc_only';
  // Long-acting oil/depot esters (depo, m.p.a [methylprednisolone acetate], decanoas, decanoate, depot, retard,
  // palmitate, enanthate, undecanoate) are STRICTLY IM-only and MUST NEVER match IV clicks.
  if (/\b(depo|m\.p\.a|decanoas|decanoate|depot|retard|palmitate|enanthate|undecanoate)\b/.test(en)) {
    return 'im_only';
  }
  if (hasIv && !hasIm && !hasSc) return 'iv_only';
  if (hasIm && !hasIv && !hasSc) return 'im_only';
  return 'both';
}

export function areInjectableRoutesCompatible(
  a: InjectableRouteKind,
  b: InjectableRouteKind
): boolean {
  if (a === 'both' || b === 'both') return true;
  return a === b;
}

/**
 * Canonicalizes Egyptian market DB `activeKey` values by fixing known spelling typos
 * and harmonizing exact chemical synonyms while STRICTLY preserving clinically distinct
 * molecules, isomers, esters, and salts (e.g. hydrocortisone butyrate !== hydrocortisone,
 * diclofenac sodium !== diclofenac potassium, levocetirizine !== cetirizine).
 */
const SINGLE_INGREDIENT_SYNONYMS: Record<string, string> = {
  'enoxaparine sodium': 'enoxaparin sodium',
  'enoxaparin': 'enoxaparin sodium',
  'enoxaparine': 'enoxaparin sodium',
  'clavulinic acid': 'clavulanic acid',
  'clavulanate': 'clavulanic acid',
  'potassium clavulanate': 'clavulanic acid',
  'hesperdin': 'hesperidin',
  'hesperdinin': 'hesperidin',
  'micronized diosmin': 'diosmin',
  'fucidic acid': 'fusidic acid',
  'ceftriaxone sodium': 'ceftriaxone',
  'dexamethasone sodium phosphate': 'dexamethasone',
  'dexamethasone phosphate': 'dexamethasone',
  'adrenaline': 'epinephrine',
  'noradrenaline': 'norepinephrine',
  'noradrenaline tartrate': 'norepinephrine',
  'norepinephrine bitartrate': 'norepinephrine',
  'paracetamol(acetaminophen)': 'paracetamol',
  'acetaminophen': 'paracetamol',
  'albuterol': 'salbutamol',
  'frusemide': 'furosemide',
  'metformin hydrochloride': 'metformin',
  'metformin hcl': 'metformin',
  'bisoprolol fumarate': 'bisoprolol',
  'atropine sulphate': 'atropine sulfate',
  'hyoscine-n-butyl bromide': 'hyoscine butylbromide',
  'hyoscine-n-butylbromide': 'hyoscine butylbromide',
  'amoxicillin trihydrate': 'amoxicillin',
  'azithromycin dihydrate': 'azithromycin',
  'ciprofloxacin hydrochloride': 'ciprofloxacin',
  'ciprofloxacin hcl': 'ciprofloxacin',
  'levofloxacin hemihydrate': 'levofloxacin',
  'atorvastatin calcium': 'atorvastatin',
  'clopidogrel bisulfate': 'clopidogrel',
  'pantoprazole sodium': 'pantoprazole',
  'esomeprazole magnesium': 'esomeprazole',
  'omeprazole magnesium': 'omeprazole',
  'amlodipine besylate': 'amlodipine',
  'amlodipine besilate': 'amlodipine',
  'ramipril': 'ramipril',
  'cetirizine dihydrochloride': 'cetirizine',
  'cetirizine hcl': 'cetirizine',
  'fexofenadine hydrochloride': 'fexofenadine',
  'fexofenadine hcl': 'fexofenadine',
  'olopatadine hydrochloride': 'olopatadine',
  'olopatadine hcl': 'olopatadine',
  'xylometazoline hydrochloride': 'xylometazoline',
  'xylometazoline hcl': 'xylometazoline',
  'tobramycin sulfate': 'tobramycin',
  'ondansetron hydrochloride': 'ondansetron',
  'ondansetron hcl': 'ondansetron',
  'sitagliptin phosphate': 'sitagliptin',
  'budesonide': 'budesonide',
  'formoterol fumarate': 'formoterol',
  'formoterol fumarate dihydrate': 'formoterol',
  'warfarin sodium': 'warfarin',
  'sodium valproate': 'valproate',
  'valproic acid': 'valproate',
  'heparin': 'heparin sodium',
  'potassium chloride': 'potassium chloride',
  // ER Group 2 DB typo & synonym unifications
  'flumazenil / ml': 'flumazenil',
  'biperidene': 'biperiden',
  'trihexyphenidyle': 'trihexyphenidyl',
  'benzatropine': 'benztropine',
  'benztropine mesylate': 'benztropine',
  'phenobarbitone': 'phenobarbital',
  'naltrexone hydrochloride': 'naltrexone',
  'hyoscin-n-butylbromid': 'hyoscine butylbromide',
  'hyoscin-n-butylbromide': 'hyoscine butylbromide',
  'leucovorin calcium=folinic acid=calcium folinate': 'calcium folinate',
  'leucovorin calcium': 'calcium folinate',
  'leucovoirin': 'calcium folinate',
  'leucovorin': 'calcium folinate',
  'folinic acid': 'calcium folinate',
  // ER Group 3 DB typo & salt/active unifications
  'pyridostigmin bromide': 'pyridostigmine',
  'pyridostigmine bromide': 'pyridostigmine',
  'meropenem trihydrate': 'meropenem',
  'methylprednisolone sodium succinate': 'methylprednisolone',
  'immuno globulin g': 'human normal immunoglobulin',
  'immunoglobulin g': 'human normal immunoglobulin',
  'immunoglobulin': 'human normal immunoglobulin',
  'suxamethonium': 'succinylcholine chloride',
  'succinylcholine': 'succinylcholine chloride',
  'rocuronium': 'rocuronium bromide',
  'cisatracurium': 'cisatracurium besylate',
  'atracurium': 'atracurium besylate',
  'vecuronium': 'vecuronium bromide',
  'lithium': 'lithium carbonate',
  'brimonidine': 'brimonidine tartrate',
};

function normalizeSingleActiveComponent(part: string): string {
  let clean = part
    .toLowerCase()
    .replace(/\([^)]*\)/g, ' ')
    // Strip embedded trailing strength typos like "hesperdin 500mg", "amoxicillin 250 gm", "azithromycin 500mg", "flumazenil 100 mcg / ml"
    .replace(/\b\d+(?:\.\d+)?\s*(?:mg|gm|g|mcg|ug|iu|i\.u\.|%|ml)\b/gi, ' ')
    .replace(/\s*\/\s*ml\s*$/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (SINGLE_INGREDIENT_SYNONYMS[clean]) {
    clean = SINGLE_INGREDIENT_SYNONYMS[clean];
  }
  return clean;
}

export function canonicalizeActiveKey(activeKey: string, activeRaw = ''): string {
  const src = (activeKey || activeRaw || '').trim().toLowerCase();
  if (!src) return '';

  // Handle DB rows that separate multi-ingredients with '+'
  if (src.includes('+')) {
    const parts = Array.from(
      new Set(
        src
          .split('+')
          .map(normalizeSingleActiveComponent)
          .filter(Boolean)
      )
    ).sort();
    const joined = parts.join('+');
    // Unify broken DB listing `calcium+leucovoirin` -> `calcium folinate`
    if (joined === 'calcium+calcium folinate') return 'calcium folinate';
    return joined;
  }

  // Handle occasional hyphen-separated combos in DB like "valsartan-hydrochlorothiazide"
  // without breaking real hyphenated names like "hyoscine-n-butyl bromide" or "des-infectant"
  if (/^(?:valsartan|chlorpheniramine|paracetamol|caffeine)\s*-\s*/.test(src)) {
    const parts = src
      .split(/\s*-\s*/)
      .map(normalizeSingleActiveComponent)
      .filter(Boolean)
      .sort();
    if (parts.length > 1) return parts.join('+');
  }

  return normalizeSingleActiveComponent(src);
}

function toMg(value: number, unitRaw: string): number {
  const u = unitRaw.toLowerCase().replace(/\./g, '').trim();
  if (u === 'kg') return value * 1_000_000;
  if (u === 'g' || u === 'gm' || u === 'gr' || u === 'gram' || u === 'جم' || u === 'جرام') {
    return value * 1000;
  }
  if (u === 'mcg' || u === 'ug' || u === 'µg' || u === 'μg' || u === 'مكجم' || u === 'ميكروجرام') {
    return value / 1000;
  }
  return value; // mg / مجم
}

function toMl(value: number, unitRaw: string): number {
  const u = unitRaw.toLowerCase().replace(/\./g, '').trim();
  if (u === 'l' || u === 'liter' || u === 'litre' || u === 'لتر') return value * 1000;
  if (u === 'ul' || u === 'µl' || u === 'μl') return value / 1000;
  return value; // ml / مل / ملي
}

function formatMgCanonical(mg: number): string {
  return `${cleanNum(mg, 4)}mg`;
}

function snapKnownComboStrength(
  canonical: string,
  canonicalActive: string,
  routeSubtype: DrugRouteSubtype
): string {
  if (!canonicalActive) return canonical;

  // Amoxicillin + Clavulanic acid equivalences (e.g. 875/125mg === 1g, 400/57mg/5ml === 457mg/5ml, ES-600 === 642.9mg/5ml)
  if (canonicalActive === 'amoxicillin+clavulanic acid') {
    if (routeSubtype === 'oral_solid') {
      if (canonical === '125/875mg' || canonical === '1000mg') return '1000mg';
      if (canonical === '125/500mg' || canonical === '625mg') return '625mg';
      if (canonical === '125/250mg' || canonical === '375mg') return '375mg';
    }
    if (routeSubtype === 'injectable') {
      if (canonical === '200/1000mg' || canonical === '1200mg') return '1200mg';
      if (canonical === '100/500mg' || canonical === '600mg') return '600mg';
    }
    if (routeSubtype === 'oral_liquid') {
      if (canonical === '156mg/5ml' || canonical === '156.25mg/5ml' || canonical === '31.25/125mg') {
        return '156.25mg/5ml';
      }
      if (canonical === '228mg/5ml' || canonical === '228.5mg/5ml' || canonical === '28.5/200mg') {
        return '228.5mg/5ml';
      }
      if (canonical === '312mg/5ml' || canonical === '312.5mg/5ml' || canonical === '62.5/250mg') {
        return '312.5mg/5ml';
      }
      if (canonical === '457mg/5ml' || canonical === '57/400mg') {
        return '457mg/5ml';
      }
      if (canonical === '600mg/5ml' || canonical === '642.9mg/5ml' || canonical === '42.9/600mg') {
        return '642.9mg/5ml';
      }
    }
  }

  // Sacubitril + Valsartan (Entresto: 50mg === 24/26mg, 100mg === 49/51mg, 200mg === 97/103mg)
  if (canonicalActive === 'sacubitril+valsartan') {
    if (canonical === '50mg' || canonical === '24/26mg') return '24/26mg';
    if (canonical === '100mg' || canonical === '49/51mg') return '49/51mg';
    if (canonical === '200mg' || canonical === '97/103mg') return '97/103mg';
  }

  // Ampicillin + Sulbactam (Unasyn: 1500mg === 1000/500mg, 3000mg === 2000/1000mg, 750mg === 500/250mg)
  if (canonicalActive === 'ampicillin+sulbactam') {
    if (canonical === '500/1000mg' || canonical === '1500mg') return '1500mg';
    if (canonical === '1000/2000mg' || canonical === '3000mg') return '3000mg';
    if (canonical === '250/500mg' || canonical === '750mg') return '750mg';
  }

  // Diosmin + Hesperidin (Daflon: 450/50mg === 500mg, 900/100mg === 1000mg)
  if (canonicalActive === 'diosmin+hesperidin') {
    if (canonical === '50/450mg' || canonical === '500mg') return '500mg';
    if (canonical === '100/900mg' || canonical === '1000mg') return '1000mg';
  }

  // Sulfamethoxazole + Trimethoprim (Septrin: 800/160mg === 960mg, 400/80mg === 480mg)
  if (canonicalActive === 'sulfamethoxazole+trimethoprim') {
    if (canonical === '160/800mg' || canonical === '960mg') return '160/800mg';
    if (canonical === '80/400mg' || canonical === '480mg') return '80/400mg';
    if (canonical === '40/200mg/5ml' || canonical === '240mg/5ml') return '240mg/5ml';
  }

  // Piperacillin + Tazobactam (Tazocin / Piprataz: 4/0.5g === 4.5g, 2/0.25g === 2.25g)
  if (canonicalActive === 'piperacillin+tazobactam') {
    if (canonical === '500/4000mg' || canonical === '4500mg') return '4500mg';
    if (canonical === '250/2000mg' || canonical === '2250mg') return '2250mg';
  }

  // Imipenem + Cilastatin (Tienam / Supranem: 500mg IV === 500/500mg)
  if (canonicalActive === 'cilastatin+imipenem') {
    if (canonical === '500mg' || canonical === '500/500mg') return '500/500mg';
  }

  // Calcium Folinate / Leucovorin IV: unify total-vial mass (`50mg/5ml` === `50mg`, `100mg/10ml` === `100mg`, `300mg/30ml` === `300mg`)
  if (canonicalActive === 'calcium folinate' && routeSubtype === 'injectable') {
    if (canonical === '50mg/5ml' || canonical === '50mg') return '50mg';
    if (canonical === '100mg/10ml' || canonical === '100mg') return '100mg';
    if (canonical === '300mg/30ml' || canonical === '300mg') return '300mg';
  }

  // Atropine Sulfate injectable: `0.1%` (Memphis) === `1mg/ml` (Misr / CID / El-Nile)
  if (canonicalActive === 'atropine sulfate' && routeSubtype === 'injectable') {
    if (canonical === '0.1%') return '1mg/ml';
  }

  // Clindamycin IV: unify total-ampoule mass (`600mg/4ml` === `600mg`) so Dalacin C & Alfaclindamycin 600mg cross-link
  if (canonicalActive === 'clindamycin' && routeSubtype === 'injectable') {
    if (canonical === '600mg/4ml' || canonical === '600mg') return '600mg';
  }

  // Hydrocortisone Sodium Succinate IV: unify total-vial mass (`100mg/2ml` === `100mg`; NEVER crosses Sigmacortin 500mg!)
  if (canonicalActive === 'hydrocortisone sodium succinate' && routeSubtype === 'injectable') {
    if (canonical === '100mg/2ml' || canonical === '100mg') return '100mg';
  }

  // Sugammadex IV: unify total-vial mass (`200mg/2ml` === `200mg`) across Bridion, Versasurge, Neurosugam, Sugamoun & Sunny
  if (canonicalActive === 'sugammadex' && routeSubtype === 'injectable') {
    if (canonical === '200mg/2ml' || canonical === '200mg') return '200mg';
  }

  return canonical;
}

const TOPICAL_ROUTES = new Set<DrugRouteSubtype>([
  'dermal_topical',
  'scalp_topical',
  'eye_oint',
  'oral_gel',
]);

const CONCENTRATION_PERCENT_ROUTES = new Set<DrugRouteSubtype>([
  'eye_drops',
  'eye_oint',
  'ear_drops',
  'nasal',
  'dermal_topical',
  'scalp_topical',
  'oral_gel',
]);

/**
 * Extracts a deterministic, canonical strength/concentration signature from a drug name.
 *
 * Guarantees:
 * - Normalizes mass units (`1g` === `1000mg`, `0.5mg` === `500mcg`, `1.2m iu` === `1200000iu`).
 * - Preserves injectable ratios (`4mg/4ml` !== `8mg/4ml`, `40mg/0.4ml` !== `80mg/0.8ml`, `50mg/10ml` !== `50mg/50ml`)
 *   while equating `/1ml` === `/ml` (`1mg/1ml` === `1mg/ml`).
 * - Normalizes concentration-based oral syrups to `mg/5ml` (`0.1%` syrup === `5mg/5ml`, `1200mg/30ml` === `200mg/5ml`).
 * - Normalizes concentration-based ophthalmic/otic/nasal/topical formulations to `%` (`1mg/ml` === `0.1%`).
 * - Normalizes multi-ingredient combinations (`5/160mg`, `10/20mg` === `20/10mg`, `875/125mg` === `1000mg` for Augmentin).
 * - Strips packaging counts (`20 tab`, `5 amp`, `30 caps`), pharmacopoeia codes (`u.s.p.27`, `e.p.2005`),
 *   bottle volumes (`60ml`, `100ml`, `5ml`), and topical tube weights (`15 gm`, `20 gm`, including DB typo `cream 15 mg`
 *   when Arabic confirms `15 جم`).
 */
export function extractCanonicalStrength(
  name: string,
  arabicName = '',
  routeSubtypeOverride?: DrugRouteSubtype,
  canonicalActive = ''
): string | null {
  const rawEn = (name || '').toLowerCase();
  const rawAr = normalizeArabicSearch(arabicName);
  const route = routeSubtypeOverride ?? classifyRouteSubtype(name, arabicName, undefined, canonicalActive);

  // Special well-known brand strength pattern: "Augmentin ES-600" (600mg amox + 42.9mg clav / 5ml = 642.9mg/5ml)
  if (/\bes[\s-]?600\b/.test(rawEn)) {
    return '642.9mg/5ml';
  }

  // Strip known non-strength noise before regex extraction
  let cleaned = rawEn
    // Normalize repeated comma thousands anywhere (e.g. "1,200,000 iu", "50,000 iu", "1,000mg")
    .replace(/\b\d{1,3}(?:,\d{3})+\b/g, (m) => m.replace(/,/g, ''))
    // Normalize European dot or space thousands immediately before IU / units
    // (e.g. "750.000 i.u.", "1.500.000 i.u.", "250 000 i.u.", "1500 000 i.u.", "10 000 i.u./ml")
    // Strictly requires trailing "000" group so insulin mixes ("70/30 100 i.u./ml") and "d3 400 iu" are NEVER altered!
    .replace(
      /\b(\d{1,4}(?:[.\s]\d{3})*[.\s]000)(?=\s*(?:i\.?\s*u\.?|iu|units?)\b)/gi,
      (m) => m.replace(/[.\s]/g, '')
    )
    // Pharmacopoeia / standard numbers (e.g., "u.s.p.27", "usp 27", "e.p.2005", "b.p. 98")
    .replace(/\b(?:u\.?s\.?p\.?|e\.?p\.?|b\.?p\.?)\s*\.?\s*\d{2,4}\b/g, ' ')
    // Weight-based pediatric/tox dosing phrases in clinical context (e.g. "0.15 mg/kg", "150 mg/kg/day", "1-2 mEq/kg", "1.5 ml/kg", "1 U/kg") — NEVER a product strength!
    .replace(/\b\d+(?:\.\d+)?(?:\s*[–-]\s*\d+(?:\.\d+)?)?\s*(?:mg|mcg|ug|µg|g|gm|ml|iu|u|units?|meq|mmol)\s*\/\s*kg(?:\s*\/\s*(?:day|dose|hr|min|d))?\b/gi, ' ')
    // SDU / multi-pack expressions like "30 x 0.4 ml sdu", "5*3ml penfills", "8*16 inh. caps", "30+20 f.c. tabs", "75-15 tab"
    .replace(/\b\d+\s*[x*×]\s*\d+(?:\.\d+)?\s*(?:ml|gm|g|mg|tabs?|caps?|inh\.?\s*caps?|penfills?|sdu)?\b/g, ' ')
    .replace(/\b\d+\s*\+\s*\d+\s*(?:f\.?c\.?\s*)?(?:tabs?|tablets?|caps?|capsules?)\b/g, ' ')
    // Pack counts: "20 tab", "30 f.c. tabs", "5 amp", "100 s.c. amps", "10 sachets", "2 prefilled syringes", "120 doses", "240 doses"
    .replace(
      /\b\d+\s+(?:f\.?\s*c\.?\s*|s\.?\s*c\.?\s*|i\.?\s*v\.?\s*|i\.?\s*m\.?\s*|sugar\s+c\.?\s*|film\s+coated\s+|scored\s+|biscored\s+|chew(?:able)?\s+|eff\.?\s*|infantile\s+|vaginal\s+|hard\s+gelatin\s+|soft\s+gelatin\s+|gastro\s*-?\s*resistant\s+|extended\s+release\s+|orodispersible\s+|er\s+|sr\s+|prefilled\s+|metered\s+dose\s+|unit\s+dose\s+|single-use\s+|nebuli[sz]er\s+|inh\.?\s*)*(?:tabs?\.?|tablets?|caplets?|caps?\.?|capsules?|amps?\.?|ampoules?|vials?|syringes?|sachets?|supp\.?|suppositories|ovules?|doses?|pens?|cartridges?|penfills?|carp(?:ules?)?|strips?|bottles?|tubes?)\b/g,
      ' '
    )
    // Remove bare product names like "1 2 3" or "2x"
    .replace(/\b2x\b/g, ' ');

  // Strip tube weights on topical creams/ointments/gels/lotions/scalp products:
  // e.g. "cream 15 gm", "oint. 3.5 gm", "gel 25 gm", "lipocream 20 gm", "cream 15 mg" (when Arabic says "15 جم")
  if (TOPICAL_ROUTES.has(route)) {
    cleaned = cleaned.replace(
      /\b(?:cream|oint\.?|ointment|gel|emulgel|lipocream|lotion|paste|shampoo|foam|tube)\s+\d+(?:\.\d+)?\s*(?:gm|g|gr|gram|ml)\b/g,
      ' '
    );
    // Catch trailing tube size like "hydrocort 0.1% topical cream 20 gm" or "fucidin 2% cream 15 gm"
    cleaned = cleaned.replace(/\s+\d+(?:\.\d+)?\s*(?:gm|g|gr|gram)\s*$/g, ' ');
    // Catch DB typo like "alfacort cream 15 mg" where Arabic explicitly says "15 جم"
    const typoMatch = cleaned.match(/\b(?:cream|oint\.?|ointment|gel)\s+(\d+(?:\.\d+)?)\s*mg\b/);
    if (typoMatch && rawAr.includes(`${typoMatch[1]} جم`)) {
      cleaned = cleaned.replace(typoMatch[0], ' ');
    }
  }

  // Strip standalone bottle volumes (NOT preceded by '/'): e.g. "100 ml", "60ml", "5 ml", "500 ml"
  // Keep "/5ml", "/100ml", "/0.4ml", "/2ml", "/ml" completely intact!
  const cleanedNoBottle = cleaned.replace(
    /(?<![/\d.])\b\d+(?:\.\d+)?\s*(?:ml|l)\b(?!\s*\/)/g,
    ' '
  );

  // -------------------------------------------------------------------------
  // 1. Inhaled per-dose / per-actuation combo or single:
  //    e.g. "160/4.5mcg/dose", "320/9mcg turbuhaler", "100mcg/actuation", "200mcg/dose"
  // -------------------------------------------------------------------------
  if (route === 'inhaled_mdi') {
    const comboInh = cleanedNoBottle.match(
      /\b(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)\s*(mcg|ug|µg|mg)(?:\s*\/\s*(?:dose|actuation|puff|inh))?/i
    );
    if (comboInh) {
      const unit = comboInh[3].toLowerCase() === 'mg' ? 'mg' : 'mcg';
      const vals = [parseFloat(comboInh[1]), parseFloat(comboInh[2])].sort((a, b) => a - b);
      return `${vals.map((v) => cleanNum(v, 3)).join('/')}${unit}/dose`;
    }
    const singleInh = cleanedNoBottle.match(
      /\b(\d+(?:\.\d+)?)\s*(mcg|ug|µg|mg)(?:\s*\/\s*(?:dose|actuation|puff|inh))?/i
    );
    if (singleInh) {
      const mg = toMg(parseFloat(singleInh[1]), singleInh[2]);
      const display = mg < 1 ? `${cleanNum(mg * 1000, 3)}mcg` : `${cleanNum(mg, 3)}mg`;
      return `${display}/dose`;
    }
  }

  // -------------------------------------------------------------------------
  // 2. Parenthesized per-5ml concentration or exact component breakdown:
  //    - e.g. "zithromax 1200mg/30ml (200mg/5ml) susp" -> "200mg/5ml"
  //    - e.g. "entresto 50 mg (24/26 mg) 28 f.c. tabs" -> "24/26mg"
  // -------------------------------------------------------------------------
  const parenCombo = cleanedNoBottle.match(
    /\(\s*(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)\s*(mg|mcg|ug|gm|g)\s*\)/i
  );
  if (parenCombo) {
    const m1 = toMg(parseFloat(parenCombo[1]), parenCombo[3]);
    const m2 = toMg(parseFloat(parenCombo[2]), parenCombo[3]);
    const sorted = [m1, m2].sort((a, b) => a - b);
    const res = `${sorted.map((v) => cleanNum(v, 3)).join('/')}mg`;
    return snapKnownComboStrength(res, canonicalActive, route);
  }

  // For Calcium Folinate / Leucovorin IV vials listing concentration plus total vial mass in parentheses
  // (e.g. "calcium folinate 50mg/5ml (300mg) vial", "calcium folinate stada 10mg/ml (1g) vial"),
  // use the parenthesized total vial mass so a 300mg or 1g vial NEVER masquerades as a 50mg vial!
  if (canonicalActive === 'calcium folinate' && route === 'injectable') {
    const parenVialMass = cleanedNoBottle.match(
      /\(\s*(\d+(?:\.\d+)?)\s*(mg|gm|gr|gram|g)\s*\)/i
    );
    if (parenVialMass) {
      const totalMg = toMg(parseFloat(parenVialMass[1]), parenVialMass[2]);
      if (Number.isFinite(totalMg) && totalMg > 0) {
        return snapKnownComboStrength(formatMgCanonical(totalMg), canonicalActive, route);
      }
    }
  }

  // -------------------------------------------------------------------------
  // 3. Ratio concentrations:
  //    a) IU / volume: e.g. "5000 i.u./ml", "100 i.u./ml"
  //    b) Mass / volume: e.g. "250mg/5ml", "4mg/4ml", "40mg/0.4ml", "1 gm/100ml", "665 mcg/100ul", "156.25/5ml"
  //    c) Mass / dose: e.g. "10mcg/dose"
  // -------------------------------------------------------------------------
  const iuRatio = cleaned.match(
    /\b(\d+(?:\.\d+)?)\s*(m)?\s*(?:i\.?\s*u\.?|iu|units?)\s*\/\s*(\d+(?:\.\d+)?)?\s*(ml|ul|µl|dose|actuation)\b/i
  );
  if (iuRatio) {
    const mult = iuRatio[2] ? 1_000_000 : 1;
    const numIu = parseFloat(iuRatio[1]) * mult;
    const denVal = iuRatio[3] ? parseFloat(iuRatio[3]) : 1;
    const denUnit = iuRatio[4].toLowerCase();
    if (denUnit === 'dose' || denUnit === 'actuation') {
      return `${cleanNum(numIu, 2)}iu/dose`;
    }
    const denMl = toMl(denVal, denUnit);
    if (denMl === 1) return `${cleanNum(numIu, 2)}iu/ml`;
    return `${cleanNum(numIu, 2)}iu/${cleanNum(denMl, 3)}ml`;
  }

  // Mass / volume ratio (also handles unitless numerator before "/5ml" like "curam 156.25/5ml")
  const massVolMatches = [
    ...cleaned.matchAll(
      /\b(\d+(?:\.\d+)?)\s*(mg|gm|gr|g|mcg|ug|µg)?\s*\/\s*(\d+(?:\.\d+)?)?\s*(ml|ul|µl|l)\b/gi
    ),
  ];
  if (massVolMatches.length > 0) {
    // Prefer an explicit "/5ml" match if present (e.g. "1200mg/30ml (200mg/5ml)")
    const bestMatch =
      massVolMatches.find((m) => m[3] === '5' && m[4].toLowerCase() === 'ml') || massVolMatches[0];
    const numVal = parseFloat(bestMatch[1]);
    const numUnit = bestMatch[2] || 'mg';
    const denVal = bestMatch[3] ? parseFloat(bestMatch[3]) : 1;
    const denMl = toMl(denVal, bestMatch[4]);
    if (Number.isFinite(numVal) && Number.isFinite(denMl) && denMl > 0) {
      const numMg = toMg(numVal, numUnit);
      // Oral liquids -> canonical mg/5ml concentration!
      if (route === 'oral_liquid') {
        const per5 = (numMg / denMl) * 5;
        return snapKnownComboStrength(`${cleanNum(per5, 2)}mg/5ml`, canonicalActive, route);
      }
      // Ophthalmic / Otic / Nasal / Dermal / Scalp -> canonical % (10 mg/ml = 1%)!
      if (CONCENTRATION_PERCENT_ROUTES.has(route)) {
        const mgPerMl = numMg / denMl;
        const pct = mgPerMl / 10;
        return `${cleanNum(pct, 4)}%`;
      }
      // Oral drops -> canonical mg/ml!
      if (route === 'oral_drops') {
        const mgPerMl = numMg / denMl;
        return `${cleanNum(mgPerMl, 3)}mg/ml`;
      }
      // Injectables & nebulizers -> PRESERVE exact numerator & denominator (except /1ml -> /ml)!
      if (denMl === 1) {
        return snapKnownComboStrength(`${cleanNum(numMg, 4)}mg/ml`, canonicalActive, route);
      }
      return snapKnownComboStrength(
        `${cleanNum(numMg, 4)}mg/${cleanNum(denMl, 3)}ml`,
        canonicalActive,
        route
      );
    }
  }

  // Mass / dose or actuation (for nasal sprays etc.)
  const massDose = cleanedNoBottle.match(
    /\b(\d+(?:\.\d+)?)\s*(mg|mcg|ug|µg)\s*\/\s*(?:dose|actuation|spray|puff)\b/i
  );
  if (massDose) {
    const mg = toMg(parseFloat(massDose[1]), massDose[2]);
    return mg < 1 ? `${cleanNum(mg * 1000, 3)}mcg/dose` : `${cleanNum(mg, 3)}mg/dose`;
  }

  // -------------------------------------------------------------------------
  // 4. Percentage strengths: e.g. "0.1%", "0.3%", "0.7%", "5%", "15%", "%4"
  // -------------------------------------------------------------------------
  const pctMatch =
    cleanedNoBottle.match(/\b(\d+(?:\.\d+)?)\s*%/) ||
    cleanedNoBottle.match(/%\s*(\d+(?:\.\d+)?)\b/);
  if (pctMatch) {
    const pct = parseFloat(pctMatch[1]);
    if (Number.isFinite(pct) && pct > 0 && pct <= 100) {
      // For oral syrups (e.g. Zyrtec 0.1% syrup -> 5mg/5ml), unify % with mg/5ml!
      if (route === 'oral_liquid' && pct <= 10) {
        const per5 = pct * 10 * 5;
        return `${cleanNum(per5, 2)}mg/5ml`;
      }
      if (route === 'oral_drops' && pct <= 20) {
        const mgPerMl = pct * 10;
        return `${cleanNum(mgPerMl, 3)}mg/ml`;
      }
      return snapKnownComboStrength(`${cleanNum(pct, 4)}%`, canonicalActive, route);
    }
  }

  // -------------------------------------------------------------------------
  // 5. Multi-ingredient slash strengths:
  //    e.g. "5/160/12.5mg", "10/160/25mg", "5mg/160mg", "875/125mg", "50/1000mg", "250mg/62.5mg"
  //    NOTE: Do NOT confuse alternative options like "625mg / 1g" (with SPACES around '/' AND both sides having units where 2nd is g/gm)
  //    when parsing clinical context! Only join mass/mass without spaces or with same-unit combo format.
  // -------------------------------------------------------------------------
  const tripleCombo = cleanedNoBottle.match(
    /\b(\d+(?:\.\d+)?)\s*(mg|mcg|ug|gm|g)?\s*\/\s*(\d+(?:\.\d+)?)\s*(mg|mcg|ug|gm|g)?\s*\/\s*(\d+(?:\.\d+)?)\s*(mg|mcg|ug|gm|g)\b/i
  );
  if (tripleCombo) {
    const fallbackUnit = tripleCombo[6];
    const m1 = toMg(parseFloat(tripleCombo[1]), tripleCombo[2] || fallbackUnit);
    const m2 = toMg(parseFloat(tripleCombo[3]), tripleCombo[4] || fallbackUnit);
    const m3 = toMg(parseFloat(tripleCombo[5]), fallbackUnit);
    const sorted = [m1, m2, m3].sort((a, b) => a - b);
    const res = `${sorted.map((v) => cleanNum(v, 3)).join('/')}mg`;
    return snapKnownComboStrength(res, canonicalActive, route);
  }

  const dualCombo = cleanedNoBottle.match(
    /\b(\d+(?:\.\d+)?)\s*(mg|mcg|ug|gm|g)?\s*\/\s*(\d+(?:\.\d+)?)\s*(mg|mcg|ug|gm|g)\b/i
  );
  if (dualCombo) {
    // Guard against prose alternatives like "625mg / 1g" or "500mg / 1000mg" (spaces around '/' AND explicit unit on left side)
    const isSpacedAlternative = Boolean(dualCombo[2] && /\s\/\s/.test(dualCombo[0]));
    if (!isSpacedAlternative) {
      const fallbackUnit = dualCombo[4];
      const m1 = toMg(parseFloat(dualCombo[1]), dualCombo[2] || fallbackUnit);
      const m2 = toMg(parseFloat(dualCombo[3]), fallbackUnit);
      const sorted = [m1, m2].sort((a, b) => a - b);
      const res = `${sorted.map((v) => cleanNum(v, 3)).join('/')}mg`;
      return snapKnownComboStrength(res, canonicalActive, route);
    }
  }

  // -------------------------------------------------------------------------
  // 6. Single IU strengths: e.g. "1.2m i.u.", "5000 i.u.", "50000 iu", "1200000 iu"
  // -------------------------------------------------------------------------
  const millionIu = cleanedNoBottle.match(
    /\b(\d+(?:\.\d+)?)\s*(?:m\.?\s*i\.?\s*u\.?|miu|million\s*i\.?u\.?)\b/i
  );
  if (millionIu) {
    return `${cleanNum(parseFloat(millionIu[1]) * 1_000_000, 0)}iu`;
  }
  const singleIu = cleanedNoBottle.match(/\b(\d+(?:\.\d+)?)\s*(?:i\.?\s*u\.?|iu)\b/i);
  if (singleIu) {
    return `${cleanNum(parseFloat(singleIu[1]), 2)}iu`;
  }

  // -------------------------------------------------------------------------
  // 7. Single mass strengths: e.g. "1 gm", "500mg", "0.5mg", "250mcg", "75 mg", "1.2g"
  //    (Skip for pure dermal/scalp topicals unless explicit mg/g, since bare gm is tube weight!)
  // -------------------------------------------------------------------------
  if (!TOPICAL_ROUTES.has(route)) {
    const massMatch = cleanedNoBottle.match(
      /\b(\d+(?:\.\d+)?)\s*(mg|gm|gr|gram|g|mcg|ug|µg|μg)\b/i
    );
    if (massMatch) {
      const mg = toMg(parseFloat(massMatch[1]), massMatch[2]);
      if (Number.isFinite(mg) && mg > 0) {
        return snapKnownComboStrength(formatMgCanonical(mg), canonicalActive, route);
      }
    }
  }

  // -------------------------------------------------------------------------
  // 8. Arabic fallback when English omitted the unit (e.g. "olohistine forte 0.2" -> AR "0.2%",
  //    "mooagar sachets" -> AR "2جم", etc.)
  // -------------------------------------------------------------------------
  if (rawAr) {
    const arPct = rawAr.match(/(\d+(?:\.\d+)?)\s*%/);
    if (arPct) {
      const pct = parseFloat(arPct[1]);
      if (Number.isFinite(pct) && pct > 0 && pct <= 100) {
        if (route === 'oral_liquid' && pct <= 10) return `${cleanNum(pct * 50, 2)}mg/5ml`;
        return `${cleanNum(pct, 4)}%`;
      }
    }
    const arRatio = rawAr.match(
      /(\d+(?:\.\d+)?)\s*(مجم|جم|جرام|مكجم)\s*\/\s*(\d+(?:\.\d+)?)?\s*(مل|ملي)/
    );
    if (arRatio) {
      const numMg = toMg(parseFloat(arRatio[1]), arRatio[2]);
      const denMl = arRatio[3] ? parseFloat(arRatio[3]) : 1;
      if (route === 'oral_liquid') return `${cleanNum((numMg / denMl) * 5, 2)}mg/5ml`;
      if (CONCENTRATION_PERCENT_ROUTES.has(route)) return `${cleanNum(numMg / denMl / 10, 4)}%`;
      if (denMl === 1) return `${cleanNum(numMg, 4)}mg/ml`;
      return `${cleanNum(numMg, 4)}mg/${cleanNum(denMl, 3)}ml`;
    }
    if (!TOPICAL_ROUTES.has(route)) {
      const arMass = rawAr.match(/(\d+(?:\.\d+)?)\s*(مجم|جم|جرام|مكجم)/);
      if (arMass) {
        const mg = toMg(parseFloat(arMass[1]), arMass[2]);
        if (Number.isFinite(mg) && mg > 0) {
          return snapKnownComboStrength(formatMgCanonical(mg), canonicalActive, route);
        }
      }
    }
  }

  return null;
}

/**
 * Formats a canonical strength string (e.g. `'1000mg'`, `'0.25mg'`, `'4mg/4ml'`, `'0.1%'`, `'1200000iu'`)
 * into a clean, hospital-grade display badge (`'1 g'`, `'250 mcg'`, `'4 mg/4 mL'`, `'0.1%'`, `'1.2M IU'`).
 */
export function formatStrengthDisplay(canonical: string | null): string | null {
  if (!canonical) return null;
  if (canonical.endsWith('%')) return canonical;

  // Mass / volume ratio
  const ratioM = canonical.match(/^(\d+(?:\.\d+)?)mg\/(\d+(?:\.\d+)?)?ml$/);
  if (ratioM) {
    const mg = parseFloat(ratioM[1]);
    const den = ratioM[2] ? `${ratioM[2]} mL` : 'mL';
    if (mg >= 1000 && mg % 100 === 0) return `${cleanNum(mg / 1000, 2)} g/${den}`;
    if (mg < 1) return `${cleanNum(mg * 1000, 2)} mcg/${den}`;
    return `${cleanNum(mg, 2)} mg/${den}`;
  }

  // IU / volume ratio
  const iuRatioM = canonical.match(/^(\d+(?:\.\d+)?)iu\/(\d+(?:\.\d+)?)?ml$/);
  if (iuRatioM) {
    const den = iuRatioM[2] ? `${iuRatioM[2]} mL` : 'mL';
    return `${iuRatioM[1]} IU/${den}`;
  }

  // Per dose
  if (canonical.endsWith('/dose')) {
    return canonical.replace('mcg/dose', ' mcg/dose').replace('mg/dose', ' mg/dose').replace('iu/dose', ' IU/dose');
  }

  // Multi-ingredient slash mg
  if (canonical.includes('/') && canonical.endsWith('mg')) {
    return `${canonical.slice(0, -2)} mg`;
  }

  // Single IU
  const iuM = canonical.match(/^(\d+(?:\.\d+)?)iu$/);
  if (iuM) {
    const val = parseFloat(iuM[1]);
    if (val >= 1_000_000) return `${cleanNum(val / 1_000_000, 2)}M IU`;
    return `${cleanNum(val, 0)} IU`;
  }

  // Single mg
  const singleM = canonical.match(/^(\d+(?:\.\d+)?)mg$/);
  if (singleM) {
    const mg = parseFloat(singleM[1]);
    if (mg >= 1000 && mg % 100 === 0) return `${cleanNum(mg / 1000, 2)} g`;
    if (mg < 1) return `${cleanNum(mg * 1000, 2)} mcg`;
    return `${cleanNum(mg, 2)} mg`;
  }

  return canonical;
}

function extractLeadingBrandToken(nameLower: string): string {
  // Preserve 1-letter hyphenated Egyptian brands like "b-com", "e-mox", "c-retard", "d-clar"
  // so they are indexed and resolvable in `byBrandToken`.
  const hyph = nameLower.match(/^([a-z]-[a-z0-9]+)/);
  if (hyph) return hyph[1];
  const m = nameLower.match(/^([a-z0-9]+)/);
  return m ? m[1] : '';
}

export function hydrateIndex(raw: RawIndexPayload): EgyptianDrugsIndex {
  if (!raw || !Array.isArray(raw.i) || !Array.isArray(raw.a) || !Array.isArray(raw.ak)) {
    throw new Error('INVALID_DRUGS_INDEX');
  }
  const { a, ak, c = [], d = [], i } = raw;
  const items: EgyptianMarketDrug[] = new Array(i.length);
  const byId = new Map<number, EgyptianMarketDrug>();
  const byActiveKey = new Map<number, EgyptianMarketDrug[]>();
  const byCanonicalActive = new Map<string, EgyptianMarketDrug[]>();
  const byBrandToken = new Map<string, EgyptianMarketDrug[]>();

  for (let idx = 0; idx < i.length; idx++) {
    const row = i[idx];
    const id = row[0];
    const name = row[1] || '';
    const nameLower = name.toLowerCase();
    const arabic = row[2] || '';
    const price = typeof row[3] === 'number' ? row[3] : 0;
    const oldprice = typeof row[4] === 'number' ? row[4] : 0;
    const units = row[5] >= 1 ? row[5] : 1;
    const fc = (row[6] >= 0 && row[6] <= 7 ? row[6] : 0) as DrugDosageFormCode;
    const active = row[7] >= 0 ? a[row[7]] || '' : '';
    const activeKeyIdx = row[8];
    const activeKey = activeKeyIdx >= 0 ? ak[activeKeyIdx] || '' : '';
    const canonicalActiveKey = canonicalizeActiveKey(activeKey, active);
    const routeSubtype = classifyRouteSubtype(name, arabic, fc, canonicalActiveKey);
    const injectableRoute =
      routeSubtype === 'injectable' ? extractInjectableRoute(name, arabic) : 'both';
    const canonicalStrength = extractCanonicalStrength(
      name,
      arabic,
      routeSubtype,
      canonicalActiveKey
    );
    const company = row[9] >= 0 ? c[row[9]] || '' : '';
    const desc = row[10] >= 0 ? d[row[10]] || '' : '';
    const hasUses = row[11] === 1;

    const item: EgyptianMarketDrug = {
      id,
      name,
      nameLower,
      searchNorm: normalizeDrugSearchText(nameLower),
      arabic,
      arabicNorm: normalizeArabicSearch(arabic),
      price,
      oldprice,
      units,
      formCode: fc,
      formLabel: DOSAGE_FORM_LABELS[fc],
      routeSubtype,
      injectableRoute,
      active,
      activeLower: active.toLowerCase(),
      activeKey,
      activeKeyIdx,
      canonicalActiveKey,
      canonicalStrength,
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

    if (canonicalActiveKey) {
      let cBucket = byCanonicalActive.get(canonicalActiveKey);
      if (!cBucket) {
        cBucket = [];
        byCanonicalActive.set(canonicalActiveKey, cBucket);
      }
      cBucket.push(item);
    }

    const brandTok = extractLeadingBrandToken(nameLower);
    if (brandTok.length >= 2) {
      let bBucket = byBrandToken.get(brandTok);
      if (!bBucket) {
        bBucket = [];
        byBrandToken.set(brandTok, bBucket);
      }
      bBucket.push(item);
    }
  }

  const sortCheapestFirst = (x: EgyptianMarketDrug, y: EgyptianMarketDrug) => {
    const xp = x.price > 0 && !x.unavailable ? x.price : Number.MAX_SAFE_INTEGER;
    const yp = y.price > 0 && !y.unavailable ? y.price : Number.MAX_SAFE_INTEGER;
    if (xp !== yp) return xp - yp;
    return x.id - y.id;
  };

  for (const bucket of byActiveKey.values()) {
    bucket.sort(sortCheapestFirst);
  }
  for (const bucket of byCanonicalActive.values()) {
    bucket.sort(sortCheapestFirst);
  }

  return {
    count: items.length,
    items,
    byId,
    byActiveKey,
    byCanonicalActive,
    byBrandToken,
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
  const qNorm = normalizeDrugSearchText(qLower);
  const qAr = normalizeArabicSearch(qRaw);
  const hasQuery = qLower.length > 0;
  const tokens = hasQuery ? qNorm.split(/\s+/).filter(Boolean) : [];
  const arTokens = hasQuery ? qAr.split(/\s+/).filter(Boolean) : [];
  const qStrength = hasQuery ? extractCanonicalStrength(qRaw, qRaw) : null;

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
    if (
      item.searchNorm.startsWith(qNorm) ||
      item.nameLower.startsWith(qLower) ||
      (qAr.length > 0 && item.arabicNorm.startsWith(qAr))
    ) {
      score = 120;
      // Extra boost when the normalized query matches at a clean token boundary (e.g. "augmentin 1g " > "augmentin 1gm/125mg")
      const nextCh = item.searchNorm.startsWith(qNorm) ? item.searchNorm[qNorm.length] : undefined;
      if (nextCh === undefined || nextCh === ' ') {
        score += 18;
      }
    } else if (
      item.searchNorm.includes(` ${qNorm}`) ||
      item.nameLower.includes(` ${qLower}`) ||
      (qAr.length > 0 && item.arabicNorm.includes(` ${qAr}`))
    ) {
      score = 95;
    } else if (
      item.searchNorm.includes(qNorm) ||
      item.nameLower.includes(qLower) ||
      (qAr.length >= 2 && item.arabicNorm.includes(qAr))
    ) {
      score = 80;
    } else if (item.activeLower.includes(qLower) || item.canonicalActiveKey.includes(qLower)) {
      score = 65;
    } else if (item.descLower.includes(qLower) || item.companyLower.includes(qLower)) {
      score = 45;
    } else if (tokens.length > 1) {
      const enOk = tokens.every((tk) => {
        if (
          item.searchNorm.includes(tk) ||
          item.nameLower.includes(tk) ||
          item.activeLower.includes(tk) ||
          item.canonicalActiveKey.includes(tk) ||
          item.companyLower.includes(tk)
        ) {
          return true;
        }
        // Allow canonical strength equivalence (e.g. "1g" token matching "1000mg" or "875/125mg", "40mg" matching "40mg/0.4ml")
        const tkStr = extractCanonicalStrength(tk, tk, item.routeSubtype, item.canonicalActiveKey);
        if (tkStr && item.canonicalStrength) {
          if (item.canonicalStrength === tkStr) return true;
          const m = tkStr.match(/^(\d+(?:\.\d+)?)mg$/);
          if (m && item.canonicalStrength.startsWith(`${m[1]}mg/`)) return true;
        }
        return false;
      });
      const arOk =
        arTokens.length > 0 && arTokens.every((tk) => item.arabicNorm.includes(tk));
      if (enOk || arOk) {
        score = item.searchNorm.startsWith(tokens[0]) ? 88 : 55;
      }
    }

    if (score > 0) {
      // Boost exact canonical strength match & primary retail forms (tablets/injections) cleanly
      if (qStrength && item.canonicalStrength) {
        if (item.canonicalStrength === qStrength) score += 20;
        else {
          const m = qStrength.match(/^(\d+(?:\.\d+)?)mg$/);
          if (m && item.canonicalStrength.startsWith(`${m[1]}mg/`)) score += 16;
        }
      }
      if (!item.unavailable && item.price > 0) score += 4;
      if (item.routeSubtype === 'oral_solid' || item.routeSubtype === 'injectable') score += 3;
      if (/\b(?:cancelled|canceled|illegal\s+import)\b/.test(item.nameLower)) score -= 35;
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

// ============================================================================
// STRICT SAME-ACTIVE + SAME-STRENGTH + COMPATIBLE-FORM ALTERNATIVES ENGINE
// ============================================================================

function isStrictAlternativeMatch(
  target: EgyptianMarketDrug,
  cand: EgyptianMarketDrug
): boolean {
  if (cand.id === target.id) return false;
  if (cand.unavailable || cand.price <= 0) return false;

  // 1. EXACT same canonical active ingredient(s)
  if (!target.canonicalActiveKey || cand.canonicalActiveKey !== target.canonicalActiveKey) {
    return false;
  }

  // 2. COMPATIBLE route / dosage form subtype (no cross-contamination of eye/ear/nasal/vaginal/rectal/oral/IV)
  if (cand.routeSubtype !== target.routeSubtype) {
    return false;
  }

  // 2b. For injectables, NEVER suggest an IM-only (lidocaine-containing) vial for an IV-only vial or vice versa
  if (
    target.routeSubtype === 'injectable' &&
    !areInjectableRoutesCompatible(target.injectableRoute, cand.injectableRoute)
  ) {
    return false;
  }

  // 3. EXACT same canonical strength/concentration!
  if (target.canonicalStrength !== null) {
    // Target has an explicit strength: candidate MUST have the EXACT same canonical strength!
    if (cand.canonicalStrength !== target.canonicalStrength) {
      return false;
    }
  } else {
    // Target has no explicit strength in DB (e.g. "Alfacort cream", "Cetal cold & flu"):
    // NEVER match it against a candidate with an explicit different strength!
    if (cand.canonicalStrength !== null) {
      return false;
    }
  }

  return true;
}

/**
 * Counts ONLY strict alternatives sharing exact same active ingredient(s),
 * exact same canonical strength/concentration, and compatible dosage form/route.
 */
export function getSameActiveCount(index: EgyptianDrugsIndex, drug: EgyptianMarketDrug): number {
  if (!drug.canonicalActiveKey) return 0;
  const bucket = index.byCanonicalActive.get(drug.canonicalActiveKey);
  if (!bucket || bucket.length <= 1) return 0;
  let count = 0;
  for (const cand of bucket) {
    if (isStrictAlternativeMatch(drug, cand)) count++;
  }
  return count;
}

/**
 * Returns ONLY strict Egyptian market alternatives with:
 * 1) Exact same canonical active ingredient(s)
 * 2) Exact same canonical strength/concentration (ZERO fallback to mismatched strengths!)
 * 3) Compatible dosage form & route subtype (eye/ear/nasal/vaginal/rectal/IV/IM never cross-contaminate!)
 */
export function getMarketAlternatives(
  index: EgyptianDrugsIndex,
  drug: EgyptianMarketDrug,
  maxSameForm = 15,
  _maxOtherForms = 0
): MarketAlternativePreview[] {
  if (!drug.canonicalActiveKey) return [];
  const bucket = index.byCanonicalActive.get(drug.canonicalActiveKey);
  if (!bucket || bucket.length <= 1) return [];

  const results: MarketAlternativePreview[] = [];

  for (const cand of bucket) {
    if (!isStrictAlternativeMatch(drug, cand)) continue;
    results.push({
      marketId: cand.id,
      name: cand.name,
      arabicName: cand.arabic,
      priceEgp: cand.price,
      company: cand.company,
      formLabel: getRouteSubtypeLabel(cand.routeSubtype, 'ar'),
      sameForm: true,
    });
    if (results.length >= maxSameForm) break;
  }

  return results;
}

/**
 * Returns other strengths/dosage forms of the EXACT SAME trade brand
 * (e.g. Augmentin 1g -> Augmentin 625mg, 457mg/5ml, 312mg/5ml, 1.2g IV)
 * so the user can switch strengths/forms with one tap inside the Drug Safety sheet.
 */
export function getSameBrandVariants(
  index: EgyptianDrugsIndex,
  drug: EgyptianMarketDrug,
  maxVariants = 10
): EgyptianMarketDrug[] {
  const brandTok = extractLeadingBrandToken(drug.nameLower);
  if (brandTok.length < 3) return [];
  const bucket = index.byBrandToken.get(brandTok);
  if (!bucket || bucket.length <= 1) return [];

  // Keep only items that truly start with the same brand token (delimited by space or hyphen)
  // AND share the exact same canonical active ingredient so e.g. "Cetal 500mg" doesn't show "Cetal Cold & Flu"
  // as a simple strength variant unless same active!
  const seenKeys = new Set<string>();
  const currentKey = `${drug.canonicalStrength || 'none'}::${drug.routeSubtype}::${drug.injectableRoute}`;
  seenKeys.add(currentKey);

  const variants: EgyptianMarketDrug[] = [];
  for (const cand of bucket) {
    if (cand.id === drug.id || cand.unavailable || cand.price <= 0) continue;
    if (
      !cand.nameLower.startsWith(`${brandTok} `) &&
      !cand.nameLower.startsWith(`${brandTok}-`)
    ) {
      continue;
    }
    if (drug.canonicalActiveKey && cand.canonicalActiveKey !== drug.canonicalActiveKey) {
      continue;
    }
    const vKey = `${cand.canonicalStrength || 'none'}::${cand.routeSubtype}::${cand.injectableRoute}`;
    if (seenKeys.has(vKey)) continue;
    seenKeys.add(vKey);
    variants.push(cand);
    if (variants.length >= maxVariants) break;
  }

  return variants;
}

// ============================================================================
// CONTEXT-AWARE EXACT DRUG CLICK RESOLVER
// ============================================================================

const CLINICAL_SYNONYM_MAP: Record<
  string,
  { brands?: string[]; active?: string; defaultStrength?: string; defaultRoute?: DrugRouteSubtype }
> = {
  kcl: { active: 'potassium chloride', defaultStrength: '15%', defaultRoute: 'injectable' },
  'potassium chloride': { active: 'potassium chloride' },
  xone: { brands: ['cefaxone', 'triaxone', 'ceftriaxone'], active: 'ceftriaxone', defaultRoute: 'injectable' },
  adrenaline: { brands: ['adrenaline', 'epinephrine'], active: 'epinephrine', defaultStrength: '1mg/ml', defaultRoute: 'injectable' },
  epinephrine: { brands: ['epinephrine', 'adrenaline'], active: 'epinephrine', defaultStrength: '1mg/ml', defaultRoute: 'injectable' },
  noradrenaline: { brands: ['noradrenaline', 'norepinephrine', 'levophrine'], active: 'norepinephrine', defaultRoute: 'injectable' },
  norepinephrine: { brands: ['norepinephrine', 'noradrenaline', 'levophrine'], active: 'norepinephrine', defaultRoute: 'injectable' },
  paracetamol: { brands: ['cetal', 'panadol', 'abimol', 'paramol', 'perfalgan'], active: 'paracetamol' },
  acetaminophen: { brands: ['cetal', 'panadol', 'abimol', 'paramol'], active: 'paracetamol' },
  salbutamol: { brands: ['farcolin', 'ventolin'], active: 'salbutamol' },
  albuterol: { brands: ['farcolin', 'ventolin'], active: 'salbutamol' },
  ors: { brands: ['rehydran', 'hydro-safe'], defaultRoute: 'oral_sachet' },
  lohidran: { brands: ['rehydran'], defaultRoute: 'oral_sachet' },
  lohydran: { brands: ['rehydran'], defaultRoute: 'oral_sachet' },
  'rehydran-n': { brands: ['rehydran'], defaultRoute: 'oral_sachet' },
  'solu-cortef': { brands: ['solu-cortef'], defaultRoute: 'injectable' },
  solucortef: { brands: ['solu-cortef'], defaultRoute: 'injectable' },
  'solu-medrol': { brands: ['solu-medrol'], defaultRoute: 'injectable' },
  nahco3: { brands: ['sodium bicarbonate'], active: 'sodium bicarbonate', defaultStrength: '8.4%', defaultRoute: 'injectable' },
  'sodium bicarbonate': { brands: ['sodium bicarbonate'], active: 'sodium bicarbonate', defaultStrength: '8.4%', defaultRoute: 'injectable' },
  txa: { brands: ['kapron'], active: 'tranexamic acid' },
  'tranexamic acid': { brands: ['kapron'], active: 'tranexamic acid' },
  'normal saline': { brands: ['normal saline'], defaultRoute: 'injectable' },
  'ringer lactate': { brands: ['ringer lactate'], defaultRoute: 'injectable' },
  'calcium gluconate': { brands: ['calcium gluconate'], defaultRoute: 'injectable' },
  cipro: { brands: ['cipro', 'ciprofar', 'ciprocin'], active: 'ciprofloxacin' },
  heparin: { brands: ['heparin'], active: 'heparin sodium', defaultRoute: 'injectable' },
  dextrose: { brands: ['dextrose', 'glucose'], active: 'glucose', defaultRoute: 'injectable' },
  cefotaxime: { brands: ['cefotax', 'cefotaxime'], active: 'cefotaxime', defaultRoute: 'injectable' },
  ceftriaxone: { brands: ['cefaxone', 'ceftriaxone', 'triaxone'], active: 'ceftriaxone', defaultRoute: 'injectable' },
  enoxaparin: { brands: ['clexane', 'exapine', 'lowparin'], active: 'enoxaparin sodium', defaultRoute: 'injectable' },
  furosemide: { brands: ['lasix', 'furosemide'], active: 'furosemide' },
  clopidogrel: { brands: ['plavix', 'myogrel', 'clopidogrel'], active: 'clopidogrel' },
  ticagrelor: { brands: ['brilique', 'ticagrelor'], active: 'ticagrelor' },
  atorvastatin: { brands: ['ator', 'lipitor', 'atorstat'], active: 'atorvastatin' },
  metronidazole: { brands: ['flagyl', 'amrizole', 'metronidazole'], active: 'metronidazole' },
  ondansetron: { brands: ['danset', 'zofran', 'emerest'], active: 'ondansetron' },
  ibuprofen: { brands: ['brufen', 'ibuprofen'], active: 'ibuprofen' },
  diclofenac: { brands: ['voltaren', 'cataflam', 'declophen'] },
  ketorolac: { brands: ['ketolac', 'adolore', 'ketorolac'], active: 'ketorolac tromethamine' },
  pantoprazole: { brands: ['controloc', 'zurcal', 'pantoloc'], active: 'pantoprazole' },
  esomeprazole: { brands: ['nexium', 'nexicure', 'esomeprazole'], active: 'esomeprazole' },
  omeprazole: { brands: ['gasec', 'risek', 'pepzol', 'omeprazole'], active: 'omeprazole' },
  prednisolone: { brands: ['predsol', 'solupred', 'hostacortin'], active: 'prednisolone' },
  bisoprolol: { brands: ['concor', 'biso', 'bisocard'], active: 'bisoprolol' },
  nifedipine: { brands: ['epilat', 'adalat'], active: 'nifedipine' },
  amlodipine: { brands: ['norvasc', 'alkapress', 'amlodipine'], active: 'amlodipine' },
  methyldopa: { brands: ['aldomet'], active: 'methyldopa' },
  captopril: { brands: ['capoten', 'capotril'], active: 'captopril' },
  warfarin: { brands: ['marevan'], active: 'warfarin' },
  labetalol: { brands: ['trandate', 'labipress', 'rotalabtal'], active: 'labetalol' },
  oxytocin: { brands: ['syntocinon', 'oxytocin'], active: 'oxytocin' },
  misoprostol: { brands: ['misotac'], active: 'misoprostol' },
  'e-mox': { brands: ['emox', 'e-mox', 'biomox'], active: 'amoxicillin' },
  emox: { brands: ['emox', 'biomox'], active: 'amoxicillin' },
  'hypertonic saline': { brands: ['sodium chloride', 'normal saline'], active: 'sodium chloride', defaultStrength: '3%', defaultRoute: 'injectable' },
  desmopressin: { brands: ['minirin', 'omuresis', 'desmopressin'], active: 'desmopressin acetate' },
  fumarate: { brands: ['ferrotron', 'ferose', 'haemojet'], active: 'ferrous fumarate' },
  amoxicillin: { brands: ['emox', 'e-mox', 'biomox', 'amoxil', 'amoxicillin'], active: 'amoxicillin' },
  azithromycin: { brands: ['zithromax', 'zisrocin', 'xithrone', 'azrolid'], active: 'azithromycin' },
  ciprofloxacin: { brands: ['ciprofar', 'cipro', 'ciprobay', 'ciprocin'], active: 'ciprofloxacin' },
  levofloxacin: { brands: ['tavanic', 'tavacin', 'levofloxacin'], active: 'levofloxacin' },
  cetirizine: { brands: ['zyrtec', 'cetirizine', 'histazine'], active: 'cetirizine' },
  fexofenadine: { brands: ['telfast', 'fexodine'], active: 'fexofenadine' },
  loratadine: { brands: ['claritin', 'mosedin', 'loratadine'], active: 'loratadine' },
  'fusidic acid': { brands: ['fucidin', 'fusiderm', 'fusi'], active: 'fusidic acid' },
  miconazole: { brands: ['daktarin', 'miconaz'], active: 'miconazole' },
  domperidone: { brands: ['motilium', 'gastromotil'], active: 'domperidone' },
  metoclopramide: { brands: ['primperan'], active: 'metoclopramide' },
  hyoscine: { brands: ['buscopan'], active: 'hyoscine butylbromide' },
  nifuroxazide: { brands: ['antinal', 'diax'], active: 'nifuroxazide' },
  finasteride: { brands: ['proscar', 'nopecia', 'fincar'], active: 'finasteride' },
  minoxidil: { brands: ['performa', 'hair plus-back', 'minoxidil'], active: 'minoxidil' },
  olopatadine: { brands: ['conjyclear', 'patanol', 'olohistine'], active: 'olopatadine' },
  tobramycin: { brands: ['tobrex', 'tobramycin', 'avazir'], active: 'tobramycin' },
  xylometazoline: { brands: ['otrivin'], active: 'xylometazoline' },
  oxymetazoline: { brands: ['afrin'], active: 'oxymetazoline' },
  adenosine: { brands: ['adenocor', 'caden'], active: 'adenosine', defaultRoute: 'injectable' },
  atropine: { brands: ['atropine'], active: 'atropine sulfate', defaultRoute: 'injectable' },
  mannitol: { brands: ['mannitol'], active: 'mannitol', defaultRoute: 'injectable' },
  dexamethasone: { brands: ['dexamethasone'], active: 'dexamethasone' },
  propranolol: { brands: ['inderal'], active: 'propranolol' },
  ramipril: { brands: ['tritace'], active: 'ramipril' },
  cefixime: { brands: ['suprax', 'ximacef', 'cefixime'], active: 'cefixime' },
  terbinafine: { brands: ['lamisil', 'lamifen'], active: 'terbinafine' },
  ketoconazole: { brands: ['nizoral', 'nizapex'], active: 'ketoconazole' },
  tamsulosin: { brands: ['tamsulin', 'omnic'], active: 'tamsulosin' },
  nitrofurantoin: { brands: ['uvamine', 'mepafuran'], active: 'nitrofurantoin' },
  rifaximin: { brands: ['gastrobiotic', 'trencedia'], active: 'rifaximin' },
  hydrocortisone: { brands: ['solu-cortef', 'hydrocortisone', 'alfacort'], active: 'hydrocortisone' },
  // ER Group 1 critical safety & clinical synonym mappings
  lidocaine: { brands: ['lidocaine', 'debocaine', 'kahicaine', 'ultracaine'], active: 'lidocaine', defaultRoute: 'injectable' },
  nitroprusside: { brands: ['nitriate', 'nipruss'], active: 'sodium nitroprusside', defaultRoute: 'injectable' },
  'sodium nitroprusside': { brands: ['nitriate', 'nipruss'], active: 'sodium nitroprusside', defaultRoute: 'injectable' },
  metoprolol: { brands: ['metopronad', 'betaloc', 'lopresor', 'selokenzoc'], active: 'metoprolol' },
  imipenem: { brands: ['tienam', 'supranem', 'bacqure', 'spectopenem'], active: 'cilastatin+imipenem', defaultRoute: 'injectable' },
  'imipenem-cilastatin': { brands: ['tienam', 'supranem', 'bacqure', 'spectopenem'], active: 'cilastatin+imipenem', defaultRoute: 'injectable' },
  protamine: { brands: ['protam'], active: 'protamine sulfate', defaultRoute: 'injectable' },
  'protamine sulfate': { brands: ['protam'], active: 'protamine sulfate', defaultRoute: 'injectable' },
  esmolol: { brands: ['brevibloc'], active: 'esmolol', defaultRoute: 'injectable' },
  isoproterenol: { brands: ['isoproternol'], active: 'isoproterenol', defaultRoute: 'injectable' },
  isoprenaline: { brands: ['isoproternol'], active: 'isoproterenol', defaultRoute: 'injectable' },
  'magnesium sulfate': { brands: ['magnesium sulfate', 'magnisol'], active: 'magnesium sulfate', defaultStrength: '10%', defaultRoute: 'injectable' },
  'calcium chloride': { brands: ['calcium chloride'], active: 'calcium chloride', defaultRoute: 'injectable' },
  'piperacillin-tazobactam': { brands: ['tazocin', 'piperacillin-tazobactam', 'advoctam', 'zocillin', 'piprataz'], active: 'piperacillin+tazobactam', defaultRoute: 'injectable' },
  chlorpheniramine: { brands: ['chlorophenalex', 'pirafene', 'chlorpheniramine'], active: 'chlorpheniramine' },
  pheniramine: { brands: ['avil'], active: 'pheniramine', defaultRoute: 'injectable' },
  filgrastim: { brands: ['filgrastim', 'zarzio', 'neupogen', 'nivestim', 'geneleukim'], active: 'filgrastim', defaultRoute: 'injectable' },
  nimodipine: { brands: ['nimodipine', 'nimo', 'futanorm', 'nimotask', 'brainal', 'nimotop'], active: 'nimodipine' },
  nimotop: { brands: ['nimotop', 'nimodipine', 'nimo', 'futanorm', 'nimotask', 'brainal'], active: 'nimodipine' },
  dabigatran: { brands: ['pradaxa', 'dabiserve', 'inhistrok', 'okandab'], active: 'dabigatran etexilate' },
  acyclovir: { brands: ['zovirax', 'supraviran', 'aciclovir', 'acyclovir'], active: 'acyclovir' },
  // ER Group 2 critical safety & toxicology clinical synonym mappings
  haloperidol: { brands: ['halonace', 'haloperidol', 'haloprol'], active: 'haloperidol', defaultStrength: '5mg/ml' },
  anafranil: { brands: ['anafronil', 'anapramine', 'supranil'], active: 'clomipramine' },
  clomipramine: { brands: ['anafronil', 'anapramine', 'supranil'], active: 'clomipramine' },
  imipramine: { brands: ['tofranil', 'imipramine'], active: 'imipramine' },
  'lipid emulsion': { brands: ['intralipid', 'smoflipid', 'lipofundin'], defaultStrength: '20%', defaultRoute: 'injectable' },
  'lipid emulsion 20%': { brands: ['intralipid', 'smoflipid', 'lipofundin'], defaultStrength: '20%', defaultRoute: 'injectable' },
  intralipid: { brands: ['intralipid'], defaultStrength: '20%', defaultRoute: 'injectable' },
  lipofundin: { brands: ['lipofundin'], defaultStrength: '20%', defaultRoute: 'injectable' },
  smoflipid: { brands: ['smoflipid'], defaultStrength: '20%', defaultRoute: 'injectable' },
  'regular insulin': { brands: ['actrapid', 'insuman rapid', 'insulinagypt r', 'humulin r'], active: 'insulin neutral human', defaultRoute: 'injectable' },
  macrogol: { brands: ['fortrans', 'movicol', 'prepawest', 'moviprep'], defaultRoute: 'oral_sachet' },
  'methyl salicylate': { brands: ['moov', 'rubalgine', 'radian', 'menthogreen', 'deep heat'], defaultRoute: 'dermal_topical' },
  'deep heat': { brands: ['deep heat'], active: 'ethyl salicylate+hydroxyethyl salicylate+methyl nicotinate+methyl salicylate', defaultRoute: 'dermal_topical' },
  leucovorin: { brands: ['folinobiogen', 'calcifolinon', 'calcium folinate', 'bendafolin', 'leucovorin', 'nyrin'], active: 'calcium folinate', defaultStrength: '50mg', defaultRoute: 'injectable' },
  'calcium folinate': { brands: ['folinobiogen', 'calcifolinon', 'calcium folinate', 'bendafolin', 'leucovorin', 'nyrin'], active: 'calcium folinate', defaultStrength: '50mg', defaultRoute: 'injectable' },
  'folinic acid': { brands: ['folinobiogen', 'calcifolinon', 'calcium folinate', 'bendafolin', 'leucovorin', 'nyrin'], active: 'calcium folinate', defaultStrength: '50mg', defaultRoute: 'injectable' },
  flumazenil: { brands: ['benzovieri', 'anexnil', 'flumazenil', 'rotamazenil', 'anexate'], active: 'flumazenil', defaultRoute: 'injectable' },
  trihexyphenidyl: { brands: ['parkinol', 'trixy'], active: 'trihexyphenidyl' },
  biperiden: { brands: ['akineton', 'kinoprid', 'biperiden', 'akenpark', 'achtenon'], active: 'biperiden' },
  benztropine: { brands: ['cogentin', 'cogintol', 'cogetropine'], active: 'benztropine' },
  phenobarbital: { brands: ['phenobarbital', 'phenobarbitone', 'sominaletta', 'sominal'], active: 'phenobarbital' },
  lofexidine: { brands: ['detoxydine', 'hopdetox'], active: 'lofexidine' },
  naltrexone: { brands: ['deltrexone', 'morfblock', 'revia', 'anarcol'], active: 'naltrexone' },
  dexmedetomidine: { brands: ['precedex', 'medrelaxmidine'], active: 'dexmedetomidine', defaultRoute: 'injectable' },
  dopamine: { brands: ['dopamine', 'intropin', 'dopasunny'], active: 'dopamine', defaultRoute: 'injectable' },
  sotalol: { brands: ['betacor', 'betasotal', 'sotaloc'], active: 'sotalol' },
  acetazolamide: { brands: ['cidamex', 'acetamex', 'diamox'], active: 'acetazolamide' },
  rivastigmine: { brands: ['exelon', 'rivamep', 'rivaxel', 'rivamash'], active: 'rivastigmine' },
  'activated charcoal': { brands: ['char', 'gamps activated charcoal', 'carbonecol', 'charclone', 'fahm'], active: 'activated charcoal' },
  diazepam: { brands: ['neuril', 'epival', 'valpam', 'valinil', 'farcozepam', 'valium'], active: 'diazepam' },
  midazolam: { brands: ['dormicum', 'midathetic', 'midazolam'], active: 'midazolam', defaultRoute: 'injectable' },
  'b-com': { brands: ['b-com'], active: 'vitamin b', defaultRoute: 'injectable' },
  becozyme: { brands: ['becozyme'], active: 'vitamin b complex', defaultRoute: 'injectable' },
  betolvex: { brands: ['betolvex'], active: 'cyanocobalamine', defaultRoute: 'injectable' },
  mebo: { brands: ['mebo'], active: 'beta-sitosterol', defaultRoute: 'dermal_topical' },
  moov: { brands: ['moov'], active: 'camphor+camphor oil+capsicium oleoresin+menthol+methyl salicylate', defaultRoute: 'dermal_topical' },
  // ER Group 3 critical safety, specialty ER & formulary synonym mappings
  glucose: { brands: ['glucose', 'dextrose'], active: 'glucose', defaultRoute: 'injectable' },
  'sodium chloride': { brands: ['sodium chloride', 'normal saline'], active: 'sodium chloride', defaultRoute: 'injectable' },
  'sodium chloride 0.45%': { brands: ['sodium chloride'], active: 'sodium chloride', defaultStrength: '0.45%', defaultRoute: 'injectable' },
  'half normal saline': { brands: ['sodium chloride'], active: 'sodium chloride', defaultStrength: '0.45%', defaultRoute: 'injectable' },
  nacl: { brands: ['sodium chloride', 'normal saline'], active: 'sodium chloride', defaultRoute: 'injectable' },
  cefazolin: { brands: ['zinol'], active: 'cefazolin', defaultStrength: '1000mg', defaultRoute: 'injectable' },
  zinol: { brands: ['zinol'], active: 'cefazolin', defaultStrength: '1000mg', defaultRoute: 'injectable' },
  gentamicin: { brands: ['gentamicin', 'garamycin', 'epigent', 'refobacin', 'cidomycin'], active: 'gentamicin', defaultStrength: '80mg/2ml', defaultRoute: 'injectable' },
  timolol: { brands: ['timolol-elnile', 'timolol maleate', 'cusimolol', 'targotimol'], active: 'timolol', defaultStrength: '0.5%', defaultRoute: 'eye_drops' },
  brimonidine: { brands: ['brimonidine', 'alfabrimo', 'brimocoma', 'brimonocond', 'pharmapress', 'alphagan p', 'alphanova'], active: 'brimonidine tartrate', defaultStrength: '0.2%', defaultRoute: 'eye_drops' },
  pilocarpine: { brands: ['isopto carpine', 'ocucarpine', 'orchicarpine'], active: 'pilocarpine', defaultStrength: '2%', defaultRoute: 'eye_drops' },
  dorzolamide: { brands: ['dorzolamide', 'dorsopt', 'dorziborg', 'trusopt', 'ciplamide'], active: 'dorzolamide', defaultRoute: 'eye_drops' },
  brinzolamide: { brands: ['azopt'], active: 'brinzolamide', defaultRoute: 'eye_drops' },
  tropicamide: { brands: ['mydrapid', 'mydriacyl', 'optotrope'], active: 'tropicamide', defaultRoute: 'eye_drops' },
  pyridostigmine: { brands: ['mestinon', 'pystinon', 'pyriclonerve', 'stigmide', 'delostigar'], active: 'pyridostigmine', defaultStrength: '60mg', defaultRoute: 'oral_solid' },
  methylprednisolone: { brands: ['solu-medrol', 'globisolone', 'methylprednisolone mylan', 'xilopred'], active: 'methylprednisolone' },
  rocuronium: { brands: ['esmeron', 'rocubromide', 'rocuronium bromide-kabi', 'rocuronium bromide-hameln'], active: 'rocuronium bromide', defaultRoute: 'injectable' },
  sugammadex: { brands: ['versasurge', 'neurosugam', 'sugamoun', 'bridion'], active: 'sugammadex', defaultRoute: 'injectable' },
  succinylcholine: { brands: ['succinylcholine chloride', 'rotamethonium'], active: 'succinylcholine chloride', defaultRoute: 'injectable' },
  suxamethonium: { brands: ['succinylcholine chloride', 'rotamethonium'], active: 'succinylcholine chloride', defaultRoute: 'injectable' },
  atracurium: { brands: ['atracurium besylate', 'tracrium', 'atrabesylate', 'faulcurium'], active: 'atracurium besylate', defaultRoute: 'injectable' },
  cisatracurium: { brands: ['nimbex', 'cis-atracure'], active: 'cisatracurium besylate', defaultRoute: 'injectable' },
  vecuronium: { brands: ['norcuron'], active: 'vecuronium bromide', defaultRoute: 'injectable' },
  calcitonin: { brands: ['miacalcic', 'salmocalcin', 'calcitonin stada', 'calcitonium'], active: 'calcitonin', defaultRoute: 'injectable' },
  'zoledronic acid': { brands: ['zoledronic acid fresenius kabi', 'zometa', 'metadronic', 'boneimc', 'aclasta'], active: 'zoledronic acid', defaultStrength: '4mg/5ml', defaultRoute: 'injectable' },
  denosumab: { brands: ['xgeva', 'prolia'], active: 'denosumab', defaultRoute: 'injectable' },
  cinacalcet: { brands: ['cinacalcet', 'mimpara'], active: 'cinacalcet', defaultRoute: 'oral_solid' },
  'ampicillin-sulbactam': { brands: ['unasyn', 'unictam', 'sulbin', 'novactam', 'ultracillin', 'ampictam'], active: 'ampicillin+sulbactam', defaultStrength: '1500mg', defaultRoute: 'injectable' },
  alteplase: { brands: ['actilyse', 'activase'], active: 'alteplase', defaultRoute: 'injectable' },
  urokinase: { brands: ['angikinase'], active: 'urokinase', defaultRoute: 'injectable' },
  cyproheptadine: { brands: ['triactin', 'cyptadine'], active: 'cyproheptadine', defaultRoute: 'oral_solid' },
  dantrolene: { brands: ['dantrelax', 'dantrone', 'relatrolene'], active: 'dantrolene', defaultRoute: 'oral_solid' },
  bromocriptine: { brands: ['parlodel', 'lactodel', 'dopagon', 'bromocriptine'], active: 'bromocriptine', defaultRoute: 'oral_solid' },
  amantadine: { brands: ['amantadine', 'pk-merz', 'infex', 'adamine'], active: 'amantadine' },
  chlorpromazine: { brands: ['neurazine', 'largactil', 'promacid'], active: 'chlorpromazine' },
  lithium: { brands: ['prianil c.r.', 'lithiomod'], active: 'lithium carbonate', defaultRoute: 'oral_solid' },
  'prianil cr': { brands: ['prianil c.r.'], active: 'lithium carbonate', defaultRoute: 'oral_solid' },
  vancomycin: { brands: ['vancomix', 'vancolon', 'vancogut', 'vetovancin', 'edicin', 'vancomycine'], active: 'vancomycin', defaultRoute: 'injectable' },
  clindamycin: { brands: ['dalacin c', 'alfaclindamycin', 'clindam', 'clindamycin'], active: 'clindamycin' },
  morphine: { brands: ['morphine'], active: 'morphine', defaultRoute: 'injectable' },
  fentanyl: { brands: ['fentanyl-hameln', 'fentanyl'], active: 'fentanyl', defaultRoute: 'injectable' },
  duloxetine: { brands: ['cymbalta', 'cymbatex', 'duloxetine'], active: 'duloxetine', defaultRoute: 'oral_solid' },
  venlafaxine: { brands: ['efexor', 'venlafaxine'], active: 'venlafaxine', defaultRoute: 'oral_solid' },
  dextromethorphan: { brands: ['tussilar'], active: 'dextromethorphan', defaultRoute: 'oral_solid' },
};

const COMBO_VARIANT_WORDS = [
  'cold',
  'flu',
  'sinus',
  'extra',
  'plus',
  'hct',
  'amlo',
  'compositum',
  'compound',
  'expectorant',
  'night',
  'day',
  'acute',
  'comb',
  'duo',
  'co',
];

const SUB_BRAND_MODIFIER_WORDS = [
  'forte',
  'retard',
  'depo',
  'decanoas',
  'decanoate',
  'depot',
  'xr',
  'sr',
  'er',
  'cor',
  'es',
  'es-600',
  'supra',
  'max',
  'protect',
  'baby',
  'pediatric',
  'paediatric',
  'infant',
  'adult',
  'joint',
  'menthol',
  'mono',
  'mylan',
  'oro',
  'advance',
  'optizorb',
  'evohaler',
  'diskus',
  'solostar',
  'turbuhaler',
  'turbohaler',
  'respirator',
];

interface ParsedFormCues {
  wantRoutes: Set<DrugRouteSubtype>;
  wantIv: boolean;
  wantIm: boolean;
  wantSc: boolean;
  wantCream: boolean;
  wantOint: boolean;
  wantGel: boolean;
  wantSpray: boolean;
  wantDrops: boolean;
  wantSol: boolean;
}

function parseFormCues(text: string): ParsedFormCues {
  const en = (text || '').toLowerCase();
  const ar = normalizeArabicSearch(text || '');
  const wantRoutes = new Set<DrugRouteSubtype>();

  const wantIv = /\b(i\.?\s*v\.?|intravenous|bolus|infusion|inf\.?)\b/.test(en) || ARABIC_IV_ROUTE_RE.test(ar);
  const wantIm = /\b(i\.?\s*m\.?|intramuscular)\b/.test(en) || /(عضل|عضلي)/.test(ar);
  const wantSc = /\b(s\.?\s*c\.?|subcutaneous|subq)\b/.test(en) || /(تحت الجلد)/.test(ar);

  const wantEye = /\b(eye|ophth|ophthalmic|conjunctiv)\b/.test(en) || /(عين|للعين|قطره عين|ملتحمه)/.test(ar);
  const wantEar = /\b(ear|otic)\b/.test(en) || /(اذن|للاذن)/.test(ar);
  const wantNasal = /\b(nasal|nose)\b/.test(en) || /(انف|للانف)/.test(ar);
  const wantVaginal = /\b(vaginal|ovule|pessary)\b/.test(en) || /(مهبل|بويض)/.test(ar);
  const wantRectal = /\b(supp|suppository|rectal|pr)\b/.test(en) || /(لبوس|اقماع|شرج)/.test(ar);

  const wantCream = /\bcream\b/.test(en) || /كريم/.test(ar);
  const wantOint = /\b(oint\.?|ointment)\b/.test(en) || /مرهم/.test(ar);
  const wantGel = /\b(gel|emulgel)\b/.test(en) || /(?:^|[\s/(\-.,،])(?:ال|و)?جل(?=$|[\s/)\-.,،])/.test(ar);
  const wantSpray = /\b(spray|inhaler|puff|turbuhaler|evohaler|mdi|hfa)\b/.test(en) || /(بخاخ|بخه|سبراي)/.test(ar);
  const wantDrops = /\b(drops?|gtt)\b/.test(en) || /(نقط|قطره)/.test(ar);
  const wantSol = /\b(sol\.?|soln\.?|solution|lotion)\b/.test(en) || /(محلول|لوسيون|لوشن)/.test(ar);

  if (wantVaginal) wantRoutes.add('vaginal');
  if (wantRectal && !wantVaginal) wantRoutes.add('rectal');
  if (wantEye) {
    if (wantOint || wantGel) wantRoutes.add('eye_oint');
    else wantRoutes.add('eye_drops');
  }
  if (wantEar) wantRoutes.add('ear_drops');
  if (wantNasal) wantRoutes.add('nasal');

  if (/\b(neb|nebuli[sz]er|respirator|respule)\b/.test(en) || /(نيبولايزر|جلسه استنشاق|محلول استنشاق)/.test(ar)) {
    wantRoutes.add('inhaled_neb');
  }
  if (/\b(inhaler|turbuhaler|turbohaler|evohaler|accuhaler|diskus|mdi|puffs?)\b/.test(en) || /(بخاخه|بخه|استنشاق)/.test(ar)) {
    if (!wantNasal) wantRoutes.add('inhaled_mdi');
  }
  if (
    wantIv ||
    wantIm ||
    wantSc ||
    /\b(amp\.?|amps?\.?|ampoule|vial|inj\.?|injection|syringe)\b/.test(en) ||
    /(امبول|فيال|حقن|سرنجه)/.test(ar)
  ) {
    wantRoutes.add('injectable');
  }
  if (/\b(syrup|syp\.?|susp\.?|suspension)\b/.test(en) || /(شراب|معلق|سيرب)/.test(ar)) {
    wantRoutes.add('oral_liquid');
  }
  if (/\b(sachet|eff\.?|effervescent)\b/.test(en) || /(فوار|كيس|اكياس)/.test(ar)) {
    wantRoutes.add('oral_sachet');
  }
  if (
    /\b(po|tabs?\.?|tablets?|caps?\.?|capsules?|caplets?|oral|sl|sublingual)\b/.test(en) ||
    /(قرص|اقراص|كبسول|تحت اللسان|فموي|بلع)/.test(ar)
  ) {
    if (!wantRoutes.has('oral_liquid') && !wantDrops) {
      wantRoutes.add('oral_solid');
    }
  }
  if (wantDrops && !wantEye && !wantEar && !wantNasal) {
    wantRoutes.add('oral_drops');
    wantRoutes.add('eye_drops');
  }
  if ((wantCream || wantOint || wantGel) && !wantEye && !wantVaginal) {
    if (/\boral\s+gel\b/.test(en) || /جل للفم/.test(ar)) {
      wantRoutes.add('oral_gel');
    } else {
      wantRoutes.add('dermal_topical');
    }
  }
  if (/\b(topical|scalp|hair|shampoo|lotion|foam)\b/.test(en) || /(شعر|فروه|موضعي|شامبو)/.test(ar)) {
    wantRoutes.add('scalp_topical');
    wantRoutes.add('dermal_topical');
  }

  return {
    wantRoutes,
    wantIv,
    wantIm,
    wantSc,
    wantCream,
    wantOint,
    wantGel,
    wantSpray,
    wantDrops,
    wantSol,
  };
}

function escapeRe(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Isolates the immediate clause belonging to `query` inside a longer `contextText`
 * (e.g., for "Augmentin 1g BID + Flagyl 500mg TID", when `query` is "Flagyl",
 * rightClause = "500mg TID" and leftClause = "", preventing "1g" from bleeding across drugs!).
 */
function extractScopedContextClauses(
  query: string,
  contextText?: string
): { leftClause: string; rightClause: string } {
  if (!contextText || !contextText.trim()) return { leftClause: '', rightClause: '' };
  const cleanCtx = contextText.replace(/\*\*/g, '').replace(/`/g, '');
  const qClean = query.trim();
  if (!qClean) return { leftClause: '', rightClause: cleanCtx.slice(0, 80) };

  const re = new RegExp(`(?<![A-Za-z0-9])${escapeRe(qClean)}(?![A-Za-z0-9])`, 'i');
  const m = re.exec(cleanCtx);
  if (!m) {
    return { leftClause: '', rightClause: cleanCtx.slice(0, 80) };
  }

  const start = m.index;
  const end = start + m[0].length;

  // Take right-hand window up to next drug/clause separator
  // (+, ±, ;, ؛, ·, —, ←, →, newline, |, •, Arabic ،, English comma before text, " & ", أو, " or ", " vs ", " و ")
  // Note: `,\s+(?=[A-Za-z\u0600-\u06FF])` stops EN drug lists like "Intralipid 20% (500mL), Smoflipid 20%" while preserving "50,000 IU" / "1,000mg"!
  let rightRaw = cleanCtx.slice(end, Math.min(cleanCtx.length, end + 75));
  const rightStop = rightRaw.search(
    /(?:[+±;؛·—←→\n|•،]|,\s+(?=[A-Za-z\u0600-\u06FF])|\s+&\s+|\s+(?:أو|او|or|vs\.?)\s+|\s+و\s+)/i
  );
  if (rightStop >= 0) {
    rightRaw = rightRaw.slice(0, rightStop);
  }

  // Take short left-hand window after the previous separator (captures Arabic form prefix like "شراب Cetal", "أمبول Lasix", "Neb: Farcolin")
  let leftRaw = cleanCtx.slice(Math.max(0, start - 32), start);
  const leftParts = leftRaw.split(
    /(?:[+±;؛·—←→\n|•،,()]|\s+&\s+|\s+(?:أو|او|or|vs\.?)\s+)/i
  );
  leftRaw = leftParts[leftParts.length - 1] || '';

  return { leftClause: leftRaw.trim(), rightClause: rightRaw.trim() };
}

interface QueryStrengthHint {
  canonical: string | null;
  bareNumber: string | null;
  isRatio: boolean;
  massMg: number | null;
}

function parseQueryStrengthHint(
  query: string,
  rightClause: string,
  routeGuess: DrugRouteSubtype | undefined,
  activeHint: string
): QueryStrengthHint {
  // Check explicit strength in `query` first, then immediate `rightClause`
  const fromQuery = extractCanonicalStrength(query, query, routeGuess, activeHint);
  const fromRight = !fromQuery && rightClause
    ? extractCanonicalStrength(rightClause, rightClause, routeGuess, activeHint)
    : null;
  const canonical = fromQuery || fromRight;

  const combined = `${query} ${rightClause}`.toLowerCase();
  const isRatio = Boolean(
    canonical && (canonical.includes('ml') || canonical.includes('dose') || canonical.includes('%'))
  );

  // Extract single mass in mg if query gave plain mass like "40mg" or "1g" (so Clexane 40mg matches 40mg/0.4ml!)
  let massMg: number | null = null;
  if (canonical) {
    const singleM = canonical.match(/^(\d+(?:\.\d+)?)mg$/);
    if (singleM) massMg = parseFloat(singleM[1]);
  }

  // Also detect well-known bare numeric strength right after brand name: e.g. "Augmentin 457", "Augmentin 625", "Cetal 500", "Ator 80", "Concor 5", "Daflon 1000"
  // Never treat weight-based dosing (e.g. "5 mcg/kg", "1.5 ml/kg", "1-2 mEq/kg", "1 U/kg", "25-30 mg/kg") as a bare product strength!
  let bareNumber: string | null = null;
  if (!canonical) {
    const combinedNoWeightDose = combined.replace(
      /\b\d+(?:\.\d+)?(?:\s*[–-]\s*\d+(?:\.\d+)?)?\s*(?:mg|mcg|ug|µg|g|gm|ml|iu|u|units?|meq|mmol)\s*\/\s*kg(?:\s*\/\s*(?:day|dose|hr|min|d))?\b/gi,
      ' '
    );
    const bareM = combinedNoWeightDose.match(
      /^[a-z\u0600-\u06ff-]+(?:\s+[a-z-]+){0,2}\s+(\d+(?:\.\d+)?)(?!\.\d)(?!\s*[–-]\s*\d)\b(?!\s*(?:times|مرات|ساع|ايام|أيام|يوم|days?|hrs?|hours?|weeks?|months?|years?|سن|شهور|tabs?|caps?|amps?|ml|kg|meq|mmol|u\b|units?|mg|mcg|ug|µg|g\b|gm|iu|%))/i
    );
    if (bareM) {
      const n = parseFloat(bareM[1]);
      if (Number.isFinite(n) && n >= 0.1 && n <= 2000) {
        bareNumber = cleanNum(n, 2);
      }
    }
  }

  return { canonical, bareNumber, isRatio, massMg };
}

function extractNamePartFromQuery(rawQuery: string): string {
  // Strip explicit strengths, routes, dosage forms, and trailing punctuation from query to get the clean drug name
  let q = rawQuery
    .replace(/\*\*/g, '')
    .replace(/`/g, '')
    .replace(/[()[\]]/g, ' ')
    .trim();

  // Remove ratio strengths, % strengths, single mass/IU strengths
  q = q
    .replace(/\b\d+(?:\.\d+)?\s*(?:mg|gm|gr|g|mcg|ug|µg|iu|i\.u\.)?\s*\/\s*\d*(?:\.\d+)?\s*(?:ml|ul|l|mg|mcg|dose|actuation)\b/gi, ' ')
    .replace(/\b\d+(?:\.\d+)?\s*%/g, ' ')
    .replace(/\b\d+(?:\.\d+)?\s*(?:m\.?\s*i\.?u\.?|miu|i\.?u\.?|iu|mg|gm|gr|gram|g|mcg|ug|µg|ml)\b/gi, ' ')
    .replace(/\b(?:i\.?\s*v\.?|i\.?\s*m\.?|s\.?\s*c\.?|p\.?\s*o\.?|s\.?\s*l\.?|stat|bid|tid|qid|od|prn|q\d+h|tabs?\.?|tablets?|caps?\.?|capsules?|amps?\.?|vials?|syrup|susp\.?|drops?|spray|cream|oint\.?|ointment|gel|supp\.?|sachets?|eye|ear|nasal|topical|oral|infusion|inhaler|neb)\b/gi, ' ')
    .replace(/(?:وريدي|وريد|عضلي|عضل|شراب|معلق|نقط|قطره|بخاخ|كريم|مرهم|جل|لبوس|اقراص|قرص|كبسول|امبول|فيال|فوار|اكياس|عين|للعين|اذن|انف|نيبولايزر)/g, ' ')
    // Strip trailing bare strength number like "Augmentin 457" -> "Augmentin"
    .replace(/\s+\d+(?:\.\d+)?\s*$/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  return q;
}

function estimatePackCount(item: EgyptianMarketDrug): number {
  const m = item.nameLower.match(
    /\b(\d+)\s+(?:f\.?\s*c\.?\s*|s\.?\s*c\.?\s*|i\.?\s*v\.?\s*|i\.?\s*m\.?\s*|sugar\s+c\.?\s*|film\s+coated\s+|scored\s+|prefilled\s+)?(?:amps?\.?|ampoules?|vials?|tabs?\.?|tablets?|caps?\.?|capsules?|syringes?|sachets?)\b/
  );
  return m ? parseInt(m[1], 10) : 0;
}

/**
 * Deterministic, context-aware exact drug resolver.
 *
 * Prevents EVERY class of wrong-drug / wrong-SKU click bug:
 * - Zero loose substring matching (`"ator"` NEVER matches `"respirator"`; `"perform"` NEVER matches `"performa"`; `"xone"` NEVER matches `"naltrexone"`).
 * - Full support for hyphenated Egyptian market names (`epinephrine-memphis`, `dexamethasone-amriya`, `ceftriaxone-sandoz`).
 * - Clause-scoped context parsing (strength, route IV/IM/PO/topical/eye/syrup, sub-brand modifiers like Forte/Plus/HCT/Retard/ES-600/Mylan).
 * - Heavy penalty on unrequested combination variants (`Cetal Cold & Flu`, `Panadol Extra`, `Concor Plus`, `Cipro Plus`, `Brufen Cold`, `Buscopan Compositum`).
 * - Smart single-mass-to-prefilled-syringe/ampoule numerator matching (`Clexane 40mg` -> `40mg/0.4ml`, `Clexane 80mg` -> `80mg/0.8ml`, `Danset 4mg IV` -> `4mg/2ml`).
 */
export function resolveClickedDrug(
  index: EgyptianDrugsIndex,
  query: string,
  contextText?: string
): EgyptianMarketDrug | null {
  const rawQuery = (query || '').trim();
  if (!rawQuery || rawQuery.length < 2) return null;

  const { leftClause, rightClause } = extractScopedContextClauses(rawQuery, contextText);
  const namePart = extractNamePartFromQuery(rawQuery);
  const nameLower = namePart.toLowerCase();
  const nameAr = normalizeArabicSearch(namePart);
  if (!nameLower && !nameAr) return null;

  // Look up synonym entry for exact query name or first word
  const nameTokens = nameLower.split(/\s+/).filter(Boolean);
  const firstToken = nameTokens[0] || '';
  const exactSyn = CLINICAL_SYNONYM_MAP[nameLower];
  const syn = exactSyn || CLINICAL_SYNONYM_MAP[firstToken];

  // Extract form cues from query + scoped context clauses
  const formCues = parseFormCues(`${rawQuery} ${rightClause} ${leftClause}`);

  // Determine tentative route hint for strength parsing (e.g. "0.1%" on eye drops vs syrup)
  let routeGuess: DrugRouteSubtype | undefined;
  if (formCues.wantRoutes.size === 1) {
    routeGuess = Array.from(formCues.wantRoutes)[0];
  } else if (syn?.defaultRoute && formCues.wantRoutes.size === 0) {
    routeGuess = syn.defaultRoute;
  }

  // Extract requested modifiers (from query AND first 2 words immediately after query in rightClause!)
  const immediateRightWords = rightClause
    .toLowerCase()
    .replace(/[()[\],:;]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 3);
  const requestedModifiers = new Set<string>();
  const allModifierCheck = [...nameTokens, ...immediateRightWords];
  for (const tk of allModifierCheck) {
    if (COMBO_VARIANT_WORDS.includes(tk) || SUB_BRAND_MODIFIER_WORDS.includes(tk)) {
      requestedModifiers.add(tk);
    }
    if (tk === 'es-600' || tk === 'es600') {
      requestedModifiers.add('es');
      requestedModifiers.add('es-600');
    }
  }

  // Also capture multi-word brand prefix if immediate right word is a sub-brand modifier like "Predsol" + "Forte" or "Noradrenaline" + "Mylan"
  const extendedBrandPhrase =
    immediateRightWords.length > 0 &&
    (SUB_BRAND_MODIFIER_WORDS.includes(immediateRightWords[0]) ||
      COMBO_VARIANT_WORDS.includes(immediateRightWords[0]))
      ? `${nameLower} ${immediateRightWords[0]}`
      : nameLower;

  // Parse strength from query + immediate rightClause
  const activeHint = syn?.active || canonicalizeActiveKey(nameLower);
  const strengthHint = parseQueryStrengthHint(rawQuery, rightClause, routeGuess, activeHint);

  // Build candidate set strictly (NO loose substring scans!)
  const candidateMap = new Map<number, { item: EgyptianMarketDrug; baseScore: number }>();

  const addCandidate = (item: EgyptianMarketDrug, baseScore: number) => {
    const prev = candidateMap.get(item.id);
    if (!prev || baseScore > prev.baseScore) {
      candidateMap.set(item.id, { item, baseScore });
    }
  };

  // Helper: check strict brand prefix (delimited by end-of-string, space, hyphen, or '(')
  const startsWithBrandExact = (haystack: string, prefix: string): boolean => {
    if (!prefix) return false;
    if (haystack === prefix) return true;
    if (!haystack.startsWith(prefix)) return false;
    const nextChar = haystack[prefix.length];
    return nextChar === ' ' || nextChar === '-' || nextChar === '(' || nextChar === '.';
  };

  // A) Exact brand phrase / leading token bucket
  const brandPrefixesToTry: Array<{ prefix: string; score: number }> = [];
  if (extendedBrandPhrase && extendedBrandPhrase !== nameLower) {
    brandPrefixesToTry.push({ prefix: extendedBrandPhrase, score: 480 });
  }
  if (nameLower.length >= 2) {
    brandPrefixesToTry.push({ prefix: nameLower, score: 420 });
  }
  // If multi-word query like "predsol forte" or "noradrenaline mylan" or "augmentin es-600",
  // also include firstToken bucket at slightly lower base score so modifiers score the winner.
  // Skip when `nameLower` itself matched an exact multi-word CLINICAL_SYNONYM_MAP entry
  // (e.g. "sodium nitroprusside", "calcium chloride", "magnesium sulfate") so a shared salt/cation
  // first token ("sodium", "calcium", "magnesium") NEVER drags in unrelated drugs like NaCl 0.9%!
  if (nameTokens.length > 1 && firstToken.length >= 3 && !exactSyn) {
    brandPrefixesToTry.push({ prefix: firstToken, score: 340 });
  }
  if (syn?.brands) {
    for (let bi = 0; bi < syn.brands.length; bi++) {
      const b = syn.brands[bi];
      if (b !== nameLower) {
        brandPrefixesToTry.push({ prefix: b, score: 360 - bi * 8 });
      }
    }
  }

  for (const { prefix, score } of brandPrefixesToTry) {
    const leadTok = extractLeadingBrandToken(prefix);
    const bucket = leadTok ? index.byBrandToken.get(leadTok) : undefined;
    if (bucket) {
      for (const item of bucket) {
        if (startsWithBrandExact(item.nameLower, prefix)) {
          addCandidate(item, score);
        }
      }
    }
  }

  // B) Exact canonical active ingredient bucket (for generic queries like "Ciprofloxacin 500mg PO", "KCl 15%", "Potassium Chloride 15%", "Epinephrine 1mg/ml")
  const activeCandidatesToTry = new Set<string>();
  if (syn?.active) activeCandidatesToTry.add(canonicalizeActiveKey(syn.active));
  if (nameLower.length >= 3) {
    const ca = canonicalizeActiveKey(nameLower);
    if (ca) activeCandidatesToTry.add(ca);
  }
  for (const actKey of activeCandidatesToTry) {
    const aBucket = index.byCanonicalActive.get(actKey);
    if (aBucket) {
      for (const item of aBucket) {
        // Give generic-active candidates strong score, slightly below exact brand match
        addCandidate(item, 290);
      }
    }
  }

  // C) Exact Arabic leading prefix (when user clicks or searches Arabic drug name like "اوجمنتين 1جم")
  if (/[\u0600-\u06FF]/.test(nameAr) && nameAr.length >= 2) {
    for (const item of index.items) {
      if (startsWithBrandExact(item.arabicNorm, nameAr)) {
        addCandidate(item, 400);
      }
    }
  }

  if (candidateMap.size === 0) return null;

  // Score every candidate deterministically
  let bestItem: EgyptianMarketDrug | null = null;
  let bestScore = -Infinity;

  // Effective strength (fall back to synonym defaultStrength ONLY if query/context had no strength at all, e.g. bare "KCl" -> 15%)
  const effectiveCanonicalStrength =
    strengthHint.canonical ||
    (!strengthHint.bareNumber && syn?.defaultStrength ? syn.defaultStrength : null);

  for (const { item, baseScore } of candidateMap.values()) {
    let score = baseScore;

    // 1. Availability & pricing (also strongly penalize "(cancelled)" / "(illegal import)" entries)
    if (/\b(?:cancelled|canceled|illegal\s+import|discontinued)\b/.test(item.nameLower)) {
      score -= 180;
    }
    if (!item.unavailable && item.price > 0) score += 25;
    else score -= 80;
    // Penalize blank-active cosmetic/patch/device SKUs (e.g. "mebo 5 cooling patches", "moov massage rutex")
    // so clinically registered active-ingredient SKUs always win bare taps.
    if (!item.canonicalActiveKey) {
      score -= 90;
    }

    // 2. Exact multi-word query tokens check (e.g. "noradrenaline mylan" -> reward "mylan", penalize missing)
    //    When the query matched an exact multi-word generic synonym whose canonical active ingredient
    //    matches the candidate (e.g. "sodium nitroprusside" -> "nitriate"/"nipruss", "tranexamic acid" -> "kapron"),
    //    reward the active match directly rather than penalizing the brand name for omitting the generic words.
    if (nameTokens.length > 1) {
      const exactActiveMatch = Boolean(
        exactSyn?.active && item.canonicalActiveKey === canonicalizeActiveKey(exactSyn.active)
      );
      if (exactActiveMatch) {
        score += 135;
      } else {
        let matchedTokens = 0;
        for (const tk of nameTokens) {
          if (new RegExp(`(?<![a-z0-9])${escapeRe(tk)}(?![a-z0-9])`).test(item.nameLower)) {
            matchedTokens++;
          }
        }
        if (matchedTokens === nameTokens.length) score += 120;
        else score -= (nameTokens.length - matchedTokens) * 70;
      }
    }

    // 3. Sub-brand & combo modifier discipline!
    //    - Reward matching requested modifiers (`Predsol Forte`, `Concor Plus`, `Exforge HCT`, `Epilat Retard`, `Augmentin ES-600`)
    //    - HEAVILY penalize unrequested combo additions (`Cetal Cold & Flu`, `Cetal Extra`, `Cetal Sinus`, `Panadol Cold`, `Concor Plus`, `Cipro Plus`, `Brufen Cold`, `Buscopan Compositum`)
    const itemWords = new Set(
      item.nameLower
        .replace(/[()[\],.:/]/g, ' ')
        .split(/\s+/)
        .filter(Boolean)
    );
    for (const mod of requestedModifiers) {
      if (itemWords.has(mod) || item.nameLower.includes(mod)) {
        score += 180;
      } else {
        score -= 140;
      }
    }
    for (const comboW of COMBO_VARIANT_WORDS) {
      if (itemWords.has(comboW) && !requestedModifiers.has(comboW)) {
        // Don't penalize "extra strength" on Performa 5% since Performa only comes as "performa extra strength 5%"
        if (comboW === 'extra' && item.nameLower.includes('extra strength')) continue;
        // Don't penalize "(compound sodium lactate)" on standard Ringer Lactate IV bags
        if (comboW === 'compound' && item.nameLower.includes('compound sodium lactate')) continue;
        score -= 190;
      }
    }
    for (const subW of SUB_BRAND_MODIFIER_WORDS) {
      if (itemWords.has(subW) && !requestedModifiers.has(subW)) {
        // Don't penalize "advance" on Panadol (plain Panadol Advance 500mg IS the standard plain Panadol!)
        if (subW === 'advance' && item.canonicalActiveKey === 'paracetamol') continue;
        if (subW === 'oro' && item.nameLower.startsWith('solupred ')) continue;
        if (subW === 'respirator' && (formCues.wantRoutes.has('inhaled_neb') || item.nameLower.startsWith('farcolin '))) continue;
        score -= 85;
      }
    }
    // Single-ingredient preference when query is a single drug name (unless combo explicitly requested)
    if (
      item.canonicalActiveKey.includes('+') &&
      !requestedModifiers.has('plus') &&
      !requestedModifiers.has('hct') &&
      !requestedModifiers.has('amlo') &&
      !requestedModifiers.has('cold') &&
      !requestedModifiers.has('extra') &&
      !requestedModifiers.has('sinus') &&
      !requestedModifiers.has('compositum') &&
      !requestedModifiers.has('compound') &&
      !requestedModifiers.has('comb')
    ) {
      // Only penalize combos if the query itself is NOT an inherently combo brand (like Augmentin, Daflon, Exforge, Janumet, Symbicort, Entresto, Unasyn, Rehydran, Perform)
      if (syn?.active && !syn.active.includes('+')) {
        score -= 160;
      } else if (!syn && item.canonicalActiveKey.includes('pseudoephedrine')) {
        score -= 220;
      }
    }

    // 4. STRENGTH MATCHING (DECISIVE!)
    const routeExplicitMismatch =
      formCues.wantRoutes.size > 0 && !formCues.wantRoutes.has(item.routeSubtype);
    if (effectiveCanonicalStrength) {
      // Re-parse effectiveCanonicalStrength with item's exact route/active when cross-unit matching is needed
      const itemStrength = item.canonicalStrength;
      const reParsedForItem =
        extractCanonicalStrength(rawQuery, rawQuery, item.routeSubtype, item.canonicalActiveKey) ||
        (rightClause
          ? extractCanonicalStrength(rightClause, rightClause, item.routeSubtype, item.canonicalActiveKey)
          : null) ||
        effectiveCanonicalStrength;

      // When user explicitly asked for a route (e.g. "Lasix 40mg IV" = 2 ampoules of 20mg/2ml,
      // "Flagyl 500mg IV" = 0.5% 100ml bottle, "Controloc 80mg IV" = 2 vials of 40mg,
      // "Cefazolin 2g IV" = 2 vials of 1g over 4 vials of 500mg),
      // DO NOT let an oral tablet's matching total dose override the explicit IV/IM/topical route!
      let multiAmpRatio: number | null = null;
      const isInjectedMultiAmpOrPctBottle =
        item.routeSubtype === 'injectable' &&
        formCues.wantRoutes.has('injectable') &&
        !strengthHint.isRatio &&
        strengthHint.massMg !== null &&
        itemStrength !== null &&
        (itemStrength.endsWith('%') ||
          (() => {
            const numM = itemStrength.match(/^(\d+(?:\.\d+)?)mg(?:\/(\d+(?:\.\d+)?)?ml)?$/);
            if (!numM) return false;
            const unitMg = parseFloat(numM[1]);
            if (unitMg <= 0) return false;
            const ratio = strengthHint.massMg / unitMg;
            // Exact clean multiple (e.g. 40mg IV = 2×20mg Lasix amp, 80mg IV = 2×40mg Controloc vial, 2g IV = 2×1g Cefazolin)
            if (ratio >= 1 && ratio <= 4 && Math.abs(ratio - Math.round(ratio)) < 0.01) {
              multiAmpRatio = Math.round(ratio);
              return true;
            }
            return false;
          })());

      if (itemStrength && itemStrength === reParsedForItem) {
        score += routeExplicitMismatch ? 140 : 360;
      } else if (itemStrength && itemStrength === effectiveCanonicalStrength) {
        score += routeExplicitMismatch ? 130 : 350;
      } else if (
        // Smart numerator match for fixed-dose injectables when user wrote e.g. "Clexane 40mg", "Clexane 80mg",
        // "Danset 4mg IV", "Lasix 20mg IV", "Solu-Cortef 100mg", "Perfalgan 1g", "Voltaren 75mg IM", or "Zarzio 30 MIU"
        !strengthHint.isRatio &&
        item.routeSubtype === 'injectable' &&
        itemStrength &&
        ((strengthHint.massMg !== null &&
          (() => {
            const numMatch = itemStrength.match(/^(\d+(?:\.\d+)?)mg\/(\d+(?:\.\d+)?)?ml$/);
            return Boolean(numMatch && Math.abs(parseFloat(numMatch[1]) - strengthHint.massMg) < 0.01);
          })()) ||
          (effectiveCanonicalStrength.endsWith('iu') &&
            itemStrength.startsWith(effectiveCanonicalStrength + '/')))
      ) {
        score += routeExplicitMismatch ? 120 : 320;
      } else if (isInjectedMultiAmpOrPctBottle) {
        // Explicit IV/IM route with a standard % IV bottle (Flagyl 0.5% = 500mg/100ml) or integer ampoule multiple
        // (prefer smaller multiples: e.g. Cefazolin 2g IV -> 2×1g vial (+190) over 4×500mg vial (+170)!)
        score += multiAmpRatio !== null ? 210 - multiAmpRatio * 10 : 180;
      } else if (itemStrength !== null) {
        // Explicit strength mismatch!
        score -= 300;
      } else {
        score -= 120;
      }
    } else if (strengthHint.bareNumber) {
      // Match bare strength numbers like "Augmentin 457", "Augmentin 625", "Cetal 500", "Ator 80", "Daflon 500"
      const bn = strengthHint.bareNumber;
      const bnRe = new RegExp(`(?<![\\d.])${escapeRe(bn)}(?![\\d.])`);
      if (
        (item.canonicalStrength && bnRe.test(item.canonicalStrength)) ||
        (bn === '1000' && item.canonicalStrength === '1000mg') ||
        (bn === '600' && item.canonicalStrength === '642.9mg/5ml') ||
        bnRe.test(item.nameLower)
      ) {
        score += routeExplicitMismatch ? 120 : 320;
      } else {
        score -= 220;
      }
    }

    // 5. ROUTE / DOSAGE FORM MATCHING (DECISIVE!)
    if (formCues.wantRoutes.size > 0) {
      if (formCues.wantRoutes.has(item.routeSubtype)) {
        score += 260;
      } else {
        score -= 280;
      }
    } else if (syn?.defaultRoute && item.routeSubtype === syn.defaultRoute) {
      score += 70;
    }

    // Fine-grained IV vs IM vs SC injectable check (Cefaxone 1g IV MUST beat Cefaxone 1g IM,
    // and Methylprednisolone 40mg IV MUST NEVER pick IM-only Depo-Medrol / M.P.A / Rheumisolone!)
    if (item.routeSubtype === 'injectable') {
      if (formCues.wantIv && !formCues.wantIm) {
        if (item.injectableRoute === 'iv_only') score += 110;
        else if (item.injectableRoute === 'both') score += 45;
        else if (item.injectableRoute === 'im_only') score -= 650;
      } else if (formCues.wantIm && !formCues.wantIv) {
        if (item.injectableRoute === 'im_only') score += 110;
        else if (item.injectableRoute === 'both') score += 45;
        else if (item.injectableRoute === 'iv_only') score -= 280;
      }
    }

    // Fine-grained topical/ophthalmic sub-form cues (cream vs oint vs gel vs spray vs drops)
    if (formCues.wantCream && item.nameLower.includes('cream')) score += 45;
    if (formCues.wantOint && /\boint/.test(item.nameLower)) score += 45;
    if (formCues.wantGel && /\bgel\b/.test(item.nameLower)) score += 45;
    if (formCues.wantSpray && /\b(spray|inhaler|evohaler|turbuhaler)\b/.test(item.nameLower)) score += 45;
    if (formCues.wantDrops && /\bdrops?\b/.test(item.nameLower)) score += 45;

    // 6. Smart Clinical Default Route Tie-Breakers when NO explicit route cue (or synonym defaultRoute) was given
    //    Ensures e.g. "Controloc / Nexium 40mg OD" resolves to oral tablets instead of an IV vial!
    if (formCues.wantRoutes.size === 0 && !syn?.defaultRoute) {
      if (item.routeSubtype === 'oral_solid') score += 35;
      else if (item.routeSubtype === 'injectable') score += 20;
      else if (item.routeSubtype === 'dermal_topical' || item.routeSubtype === 'scalp_topical') score += 18;
      else if (item.routeSubtype === 'eye_drops') score += 18;
      else if (item.routeSubtype === 'oral_liquid') score += 15;
      else if (item.routeSubtype === 'vaginal') score -= 60;
      else if (item.routeSubtype === 'rectal') score -= 25;
      else if (item.routeSubtype === 'ear_drops') score -= 35;
    }

    // Standard maintenance strength tie-breakers when NO form/strength was given
    if (formCues.wantRoutes.size === 0 && !effectiveCanonicalStrength && !strengthHint.bareNumber) {
      // Prefer standard maintenance strengths when tapping a bare brand name
      if (item.nameLower.startsWith('plavix ') && item.canonicalStrength === '75mg') score += 40;
      if (item.nameLower.startsWith('cetal ') && item.canonicalStrength === '500mg' && item.routeSubtype === 'oral_solid') score += 40;
      if (item.nameLower.startsWith('augmentin ') && item.canonicalStrength === '1000mg') score += 35;
      if (item.nameLower.startsWith('daflon ') && item.canonicalStrength === '500mg') score += 35;
      if (item.nameLower.startsWith('dinitra ') && item.canonicalStrength === '5mg') score += 40;
      if (item.nameLower.startsWith('brilique ') && item.canonicalStrength === '90mg') score += 35;
      if (item.nameLower.startsWith('concor ') && item.canonicalStrength === '5mg') score += 30;
      if (item.nameLower.startsWith('flagyl ') && item.canonicalStrength === '500mg' && item.routeSubtype === 'oral_solid') score += 35;
      if (item.nameLower.startsWith('cipro ') && item.canonicalStrength === '500mg' && item.routeSubtype === 'oral_solid') score += 45;
      if (item.nameLower.startsWith('clexane ') && item.canonicalStrength === '40mg/0.4ml') score += 30;
      if (item.nameLower.startsWith('brufen ') && item.canonicalStrength === '400mg') score += 30;
      if (item.nameLower.startsWith('ator ') && item.canonicalStrength === '20mg') score += 20;
    }

    // 7. Prefer retail clinical packs (e.g. 1-30 units) over 100-ampoule hospital bulk cartons when everything else ties
    const packCount = estimatePackCount(item);
    if (packCount >= 50) score -= 22;
    else if (packCount >= 1 && packCount <= 30) score += 8;

    // Tiny deterministic tie-breaker: prefer shorter cleaner name & lower price
    if (score > bestScore) {
      bestScore = score;
      bestItem = item;
    } else if (score === bestScore && bestItem) {
      if (item.price > 0 && (bestItem.price <= 0 || item.price < bestItem.price)) {
        bestItem = item;
      }
    }
  }

  return bestItem;
}

// ============================================================================
// CURATED SAFETY PROFILE MATCHING (STRICT — ZERO CROSS-DRUG HIJACKING!)
// ============================================================================

const CURATED_BY_ID = new Map<string, DrugFormularyEntry>(
  EGYPTIAN_DRUG_FORMULARY.map((e) => [e.id, e])
);

const SYSTEMIC_ROUTES = new Set<DrugRouteSubtype>([
  'oral_solid',
  'oral_liquid',
  'oral_drops',
  'oral_sachet',
  'injectable',
  'rectal',
]);

interface CuratedSafetyRule {
  pattern: RegExp;
  curatedId: string;
  allowedRoutes?: Set<DrugRouteSubtype>;
}

/**
 * Links single / clinically clean canonical active-ingredient keys in the Egyptian Market DB
 * to curated Safety Grid profiles (Pregnancy / Lactation / Renal / Hypertension).
 * - Combination cold pills containing Pseudoephedrine NEVER inherit plain Paracetamol/Zyrtec safety.
 * - Topical hydrocortisone creams NEVER inherit systemic Solu-Cortef IV safety/dosing.
 * - Eye/ear fluoroquinolone drops NEVER inherit systemic Cipro 500mg PO dosing.
 * - Topical NSAID gels NEVER inherit systemic Voltaren 75mg IM dosing.
 */
const ACTIVE_KEY_TO_CURATED_RULES: CuratedSafetyRule[] = [
  { pattern: /^insulin neutral human\b/, curatedId: 'drug-actrapid' },
  { pattern: /^insulin glargine\b/, curatedId: 'drug-lantus' },
  { pattern: /^insulin isophane protamine/, curatedId: 'drug-lantus' },
  { pattern: /^acetylsalicylic acid$/, curatedId: 'drug-aspocid', allowedRoutes: SYSTEMIC_ROUTES },
  { pattern: /^clopidogrel$/, curatedId: 'drug-plavix', allowedRoutes: SYSTEMIC_ROUTES },
  { pattern: /^ticagrelor$/, curatedId: 'drug-brilique', allowedRoutes: SYSTEMIC_ROUTES },
  { pattern: /^enoxaparin sodium$/, curatedId: 'drug-clexane' },
  { pattern: /^isosorbide dinitrate$/, curatedId: 'drug-dinitra', allowedRoutes: SYSTEMIC_ROUTES },
  { pattern: /^atorvastatin$/, curatedId: 'drug-ator', allowedRoutes: SYSTEMIC_ROUTES },
  { pattern: /^pantoprazole$/, curatedId: 'drug-controloc', allowedRoutes: SYSTEMIC_ROUTES },
  { pattern: /^(esomeprazole|omeprazole)(?:\+sodium bicarbonate)?$/, curatedId: 'drug-nexium', allowedRoutes: SYSTEMIC_ROUTES },
  { pattern: /^salbutamol$/, curatedId: 'drug-farcolin' },
  { pattern: /^ipratropium bromide(?:\+salbutamol)?$/, curatedId: 'drug-atrovent' },
  {
    pattern: /^(hydrocortisone|hydrocortisone sodium succinate|hydrocortisone acetate|prednisolone|methylprednisolone|methylprednisolone sodium succinate)$/,
    curatedId: 'drug-solucortef',
    allowedRoutes: SYSTEMIC_ROUTES,
  },
  { pattern: /^budesonide(?:\+formoterol)?$/, curatedId: 'drug-symbicort' },
  { pattern: /^furosemide$/, curatedId: 'drug-lasix', allowedRoutes: SYSTEMIC_ROUTES },
  { pattern: /^ondansetron$/, curatedId: 'drug-zofran', allowedRoutes: SYSTEMIC_ROUTES },
  { pattern: /^(ceftriaxone|cefotaxime)$/, curatedId: 'drug-xone', allowedRoutes: SYSTEMIC_ROUTES },
  { pattern: /^metronidazole$/, curatedId: 'drug-flagyl', allowedRoutes: SYSTEMIC_ROUTES },
  { pattern: /^amoxicillin\+clavulanic acid$/, curatedId: 'drug-augmentin', allowedRoutes: SYSTEMIC_ROUTES },
  { pattern: /^amoxicillin$/, curatedId: 'drug-augmentin', allowedRoutes: SYSTEMIC_ROUTES },
  { pattern: /^azithromycin$/, curatedId: 'drug-zithromax', allowedRoutes: SYSTEMIC_ROUTES },
  { pattern: /^(ciprofloxacin|levofloxacin)$/, curatedId: 'drug-ciprofar', allowedRoutes: SYSTEMIC_ROUTES },
  { pattern: /^(?:caffeine\+)?paracetamol$/, curatedId: 'drug-perfalgan', allowedRoutes: SYSTEMIC_ROUTES },
  {
    pattern: /^(diclofenac\s+(?:sodium|potassium)|ketorolac\s+tromethamine|ibuprofen)$/,
    curatedId: 'drug-voltaren',
    allowedRoutes: SYSTEMIC_ROUTES,
  },
  { pattern: /^labetalol$/, curatedId: 'drug-trandate', allowedRoutes: SYSTEMIC_ROUTES },
  { pattern: /^(nifedipine|amlodipine)$/, curatedId: 'drug-adalat', allowedRoutes: SYSTEMIC_ROUTES },
  { pattern: /^methyldopa$/, curatedId: 'drug-aldomet', allowedRoutes: SYSTEMIC_ROUTES },
  { pattern: /^(captopril|ramipril|enalapril)$/, curatedId: 'drug-capoten', allowedRoutes: SYSTEMIC_ROUTES },
  { pattern: /^bisoprolol$/, curatedId: 'drug-concor', allowedRoutes: SYSTEMIC_ROUTES },
  { pattern: /^oxytocin$/, curatedId: 'drug-syntocinon' },
  { pattern: /^tranexamic acid$/, curatedId: 'drug-kapron' },
  { pattern: /^nifuroxazide$/, curatedId: 'drug-antinal', allowedRoutes: SYSTEMIC_ROUTES },
  { pattern: /^hyoscine butylbromide$/, curatedId: 'drug-buscopan', allowedRoutes: SYSTEMIC_ROUTES },
  { pattern: /^(domperidone|metoclopramide)$/, curatedId: 'drug-motilium', allowedRoutes: SYSTEMIC_ROUTES },
  {
    pattern: /^(cetirizine|levocetirizine|fexofenadine|loratadine|desloratadine)$/,
    curatedId: 'drug-zyrtec',
    allowedRoutes: SYSTEMIC_ROUTES,
  },
  { pattern: /^fusidic acid$/, curatedId: 'drug-fucidin' },
  { pattern: /^lactulose$/, curatedId: 'drug-lactulose', allowedRoutes: SYSTEMIC_ROUTES },
  { pattern: /^warfarin$/, curatedId: 'drug-marevan', allowedRoutes: SYSTEMIC_ROUTES },
];

export function matchCuratedFormularyForMarketDrug(
  drug: EgyptianMarketDrug
): DrugFormularyEntry | null {
  if (!drug.canonicalActiveKey) return null;
  for (const rule of ACTIVE_KEY_TO_CURATED_RULES) {
    if (rule.pattern.test(drug.canonicalActiveKey)) {
      if (rule.allowedRoutes && !rule.allowedRoutes.has(drug.routeSubtype)) {
        continue;
      }
      const found = CURATED_BY_ID.get(rule.curatedId);
      if (found) return found;
    }
  }
  return null;
}

/**
 * Strict curated formulary lookup (fallback ONLY when no market SKU exists).
 * Unlike legacy `findDrugInFormulary`, this NEVER hijacks unrelated drug aliases
 * (e.g. `Predsol` -> `Solu-Cortef`, `Brufen` -> `Voltaren`, `Adrenaline` -> `Calcium Gluconate`,
 * `Methergin` -> `Syntocinon`, `Rifaximin` -> `Lactulose`, `Daktarin` -> `Fucidin`).
 */
export function findExactCuratedFormularyEntry(rawName: string): DrugFormularyEntry | null {
  const clean = extractNamePartFromQuery(rawName).toLowerCase();
  if (!clean) return null;
  for (const entry of EGYPTIAN_DRUG_FORMULARY) {
    if (entry.name.toLowerCase() === clean) return entry;
  }
  return null;
}

/**
 * Backward-compatible alias that now delegates directly to the context-aware exact resolver.
 */
export function findMarketDrugByName(
  index: EgyptianDrugsIndex,
  rawName: string,
  contextText?: string
): EgyptianMarketDrug | null {
  return resolveClickedDrug(index, rawName, contextText);
}

export function findMarketAlternativesForCuratedEntry(
  index: EgyptianDrugsIndex,
  entry: DrugFormularyEntry,
  clickedName?: string,
  contextText?: string
): {
  marketMatch?: EgyptianMarketDrug;
  liveAlternatives: MarketAlternativePreview[];
} {
  // Prefer the exact clicked drug name + context FIRST!
  if (clickedName) {
    const clickedHit = resolveClickedDrug(index, clickedName, contextText);
    if (clickedHit) {
      return {
        marketMatch: clickedHit,
        liveAlternatives: getMarketAlternatives(index, clickedHit, 15),
      };
    }
  }

  const directHit = resolveClickedDrug(index, entry.name, contextText);
  if (directHit) {
    return {
      marketMatch: directHit,
      liveAlternatives: getMarketAlternatives(index, directHit, 15),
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
  const liveAlternatives = getMarketAlternatives(index, drug, 15);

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
      dosageFormLabel: getRouteSubtypeLabel(drug.routeSubtype, 'ar'),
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
    dosageFormLabel: getRouteSubtypeLabel(drug.routeSubtype, 'ar'),
    usesArabic: usesArabic || undefined,
    marketId: drug.id,
    isSafetyCurated: false,
    liveAlternatives,
  };
}

/**
 * Primary end-to-end entry point for opening a clicked drug in `DrugSafetyBottomSheet`.
 *
 * 1. Resolves the EXACT market SKU first via `resolveClickedDrug(index, rawName, contextText)`
 *    (so clicking `Predsol Forte 15mg/5ml`, `Cetal 250mg/5ml`, `Brufen 400mg`, `Adrenaline 1mg/ml`,
 *    `Daflon 500mg`, `Performa 5%`, `Cefaxone 1g IV`, `Conjyclear 0.1%`, etc. ALWAYS opens
 *    that exact drug and exact SKU — never hijacked by another drug's formulary entry!).
 * 2. Attaches curated Safety Grid ONLY when the resolved drug's active ingredient & route genuinely match.
 * 3. Computes strict same-active + same-strength + compatible-form Egyptian market alternatives.
 * 4. Falls back to `findExactCuratedFormularyEntry` ONLY if no market SKU exists at all.
 */
export function resolveDrugSheetEntry(
  index: EgyptianDrugsIndex,
  rawName: string,
  contextText?: string
): DrugFormularyEntry | null {
  const marketDrug = resolveClickedDrug(index, rawName, contextText);
  if (marketDrug) {
    return buildFormularyEntryFromMarketDrug(marketDrug, index);
  }

  const exactCurated = findExactCuratedFormularyEntry(rawName);
  if (exactCurated) {
    return {
      ...exactCurated,
      isSafetyCurated: true,
      liveAlternatives: [],
    };
  }

  return null;
}
