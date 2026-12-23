/**
 * Automated verification suite for Egyptian Drug Click Resolution & Strict
 * Same-Active + Same-Strength + Compatible-Form Alternatives.
 *
 * Compiles `src/lib/egyptianDrugsDb.ts`, `src/data/egyptianDrugs.ts`,
 * `src/data/egyptianDrugFormularyEn.ts`, and `src/data/medicalGlossaryEn.ts`
 * via esbuild and executes 50+ real Egyptian ER/clinic assertions against the
 * REAL 27,617-drug `public/data/egyptian-drugs-index-v1.json`.
 */

import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'esbuild';

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const INDEX_PATH = path.join(REPO_ROOT, 'public', 'data', 'egyptian-drugs-index-v1.json');

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'etmaen-drug-test-'));
const entryFile = path.join(tmpDir, 'entry.ts');
const bundleFile = path.join(tmpDir, 'bundle.mjs');

fs.writeFileSync(
  entryFile,
  `
export {
  hydrateIndex,
  extractCanonicalStrength,
  formatStrengthDisplay,
  classifyRouteSubtype,
  searchEgyptianDrugs,
  resolveClickedDrug,
  resolveDrugSheetEntry,
  getMarketAlternatives,
  getSameActiveCount,
  getSameBrandVariants,
  matchCuratedFormularyForMarketDrug,
} from ${JSON.stringify(path.join(REPO_ROOT, 'src', 'lib', 'egyptianDrugsDb.ts'))};
export { EGYPTIAN_TRADE_DRUGS } from ${JSON.stringify(path.join(REPO_ROOT, 'src', 'data', 'egyptianDrugs.ts'))};
export { EGYPTIAN_DRUG_FORMULARY } from ${JSON.stringify(path.join(REPO_ROOT, 'src', 'data', 'egyptianDrugFormulary.ts'))};
export { EGYPTIAN_DRUG_FORMULARY_EN, localizeFormularyEntry } from ${JSON.stringify(path.join(REPO_ROOT, 'src', 'data', 'egyptianDrugFormularyEn.ts'))};
export { BUILTIN_MEDICAL_GLOSSARY } from ${JSON.stringify(path.join(REPO_ROOT, 'src', 'data', 'medicalGlossary.ts'))};
export { MEDICAL_GLOSSARY_EN, getLocalizedGlossaryTerm } from ${JSON.stringify(path.join(REPO_ROOT, 'src', 'data', 'medicalGlossaryEn.ts'))};
`,
  'utf8'
);

await build({
  entryPoints: [entryFile],
  outfile: bundleFile,
  bundle: true,
  format: 'esm',
  platform: 'node',
  target: 'node18',
  logLevel: 'silent',
});

const mod = await import(pathToFileURL(bundleFile).href);
const rawIndex = JSON.parse(fs.readFileSync(INDEX_PATH, 'utf8'));
const index = mod.hydrateIndex(rawIndex);

let passed = 0;
let failed = 0;
const failures = [];

function check(label, cond, details = '') {
  if (cond) {
    passed++;
  } else {
    failed++;
    failures.push(`FAIL: ${label}${details ? ' — ' + details : ''}`);
  }
}

console.log(`Loaded Egyptian market index: ${index.count} products`);
check('Index has 27,617 products', index.count === 27617, `got ${index.count}`);

// ============================================================================
// PART 1: Strength Canonicalizer Unit Assertions
// ============================================================================
const strengthCases = [
  ['augmentin 1 gm 14 f.c. tabs', 'اوجمنتين 1جم 14 قرص', 'oral_solid', 'amoxicillin+clavulanic acid', '1000mg'],
  ['clavosigma 875/125mg 10 f.c. tabs', 'كلافوسيجما 875/125مجم 10 اقراص', 'oral_solid', 'amoxicillin+clavulanic acid', '1000mg'],
  ['augmentin es-600 pd. for oral susp. 75 ml', 'اوجمنتين اي اس-600 معلق 75 مل', 'oral_liquid', 'amoxicillin+clavulanic acid', '642.9mg/5ml'],
  ['megamox es 642.9mg/5ml susp. 100 ml', 'ميجاموكس اي اس معلق', 'oral_liquid', 'amoxicillin+clavulanic acid', '642.9mg/5ml'],
  ['levophrine 4mg/4ml i.v 5 amp', 'ليفوفرين 4مجم/4مل 5 امبولات', 'injectable', 'norepinephrine', '4mg/4ml'],
  ['noradrenaline mylan 8mg/4ml i.v 50 amp', 'نورادرينالين ميلان 8مجم/4مل 50 امبول', 'injectable', 'norepinephrine', '8mg/4ml'],
  ['clexane 40mg/0.4ml 2 prefilled syringe', 'كليكسان 40مجم/0.4مل', 'injectable', 'enoxaparin sodium', '40mg/0.4ml'],
  ['clexane 80 mg/0.8ml 2 prefilled syringe', 'كليكسان 80مجم/0.8مل', 'injectable', 'enoxaparin sodium', '80mg/0.8ml'],
  ['epinephrine-memphis 1 mg/ml 5 i.m./s.c. amp', 'ابينفرين 1مجم/مل', 'injectable', 'epinephrine', '1mg/ml'],
  ['adrenaline-cid 1 mg/1ml 100 i.m./s.c. amp', 'ادرينالين 1مجم/مل', 'injectable', 'epinephrine', '1mg/ml'],
  ['epinephrine-misr 0.25 mg/ml 25 amp', 'ابينفرين 0.25مجم/مل', 'injectable', 'epinephrine', '0.25mg/ml'],
  ['conjyclear 0.1% eye drops 5 ml', 'كونجيكلير 1مجم/مل قطرة للعين', 'eye_drops', 'olopatadine', '0.1%'],
  ['olomansys 1mg/ml ophth. soln. 5 ml', 'اولومانسيس 1مجم/مل قطرة للعين', 'eye_drops', 'olopatadine', '0.1%'],
  ['conjyclear 0.7% eye drops 2.5 ml', 'كونجيكلير 0.7%', 'eye_drops', 'olopatadine', '0.7%'],
  ['alfacort cream 15 mg', 'الفاكورت كريم 15 جم', 'dermal_topical', 'hydrocortisone', null],
  ['hydrocort 0.1% topical cream 20 gm', 'هيدروكورت 20 مجم كريم', 'dermal_topical', 'hydrocortisone butyrate', '0.1%'],
  ['exforge 10mg/160mg 14 f.c. tab', 'اكسفورج 10مجم/160مجم', 'oral_solid', 'amlodipine+valsartan', '10/160mg'],
  ['exforge 5mg/160mg 14 f.c. tab', 'اكسفورج 5/160مجم', 'oral_solid', 'amlodipine+valsartan', '5/160mg'],
  ['entresto 50 mg (24/26 mg) 28 f.c. tabs', 'انتريستو 50 مجم', 'oral_solid', 'sacubitril+valsartan', '24/26mg'],
  ['zithromax 1200mg/30ml (200mg/5ml) susp', 'زيثروماكس 200مجم/5مل', 'oral_liquid', 'azithromycin', '200mg/5ml'],
  ['zyrtec 0.1% syrup 100ml', 'زيرتك شراب 100 مل', 'oral_liquid', 'cetirizine', '5mg/5ml'],
  ['potassium chloride 15% i.v. amp.u.s.p 27', 'بوتاسيوم 15% امبول', 'injectable', 'potassium chloride', '15%'],
  ['symbicort 160/4.5mcg/dose turbuhaler 120 doses', 'سيمبيكورت', 'inhaled_mdi', 'budesonide+formoterol', '4.5/160mcg/dose'],
  ['penicillin 1.2m iu vial', 'بنسلين', 'injectable', 'benzathine penicillin', '1200000iu'],
  ['test 0.5mg tab', '', 'oral_solid', 'test', '0.5mg'],
  ['test 500mcg tab', '', 'oral_solid', 'test', '0.5mg'],
];

for (const [name, ar, route, ak, expected] of strengthCases) {
  const got = mod.extractCanonicalStrength(name, ar, route, ak);
  check(`Strength(${name}) === ${expected}`, got === expected, `got ${got}`);
}

// ============================================================================
// PART 2: 45+ Real Egyptian ER / Clinic Drug Click Resolution Tests
// ============================================================================
const clickCases = [
  {
    label: 'Augmentin 1g -> augmentin 1 gm tab (NOT 156/457 susp)',
    query: 'Augmentin',
    ctx: '3) مضاد حيوي: Augmentin 1g PO q12h لمدة 7 أيام',
    assert: (d) => d.nameLower.startsWith('augmentin ') && d.canonicalStrength === '1000mg' && d.routeSubtype === 'oral_solid',
  },
  {
    label: 'Augmentin 457 -> augmentin 457mg/5ml susp',
    query: 'Augmentin',
    ctx: 'أطفال: Augmentin 457 شراب كل 12 ساعة',
    assert: (d) => d.nameLower.startsWith('augmentin ') && d.canonicalStrength === '457mg/5ml' && d.routeSubtype === 'oral_liquid',
  },
  {
    label: 'Augmentin ES-600 -> augmentin es-600 susp',
    query: 'Augmentin ES-600',
    ctx: 'لو أخذ Amoxicillin آخر 30 يوماً: Augmentin ES-600 معلق',
    assert: (d) => d.nameLower.includes('augmentin es-600') && d.canonicalStrength === '642.9mg/5ml',
  },
  {
    label: 'Augmentin 625mg -> augmentin 625mg tab',
    query: 'Augmentin 625mg',
    ctx: 'تعديل الكلى: Augmentin 625mg q12h PO',
    assert: (d) => d.nameLower.startsWith('augmentin ') && d.canonicalStrength === '625mg' && d.routeSubtype === 'oral_solid',
  },
  {
    label: 'Augmentin 1.2g IV -> augmentin 1.2g iv vial',
    query: 'Augmentin',
    ctx: 'بالاستقبال: Augmentin 1.2g IV q8h',
    assert: (d) => d.nameLower.startsWith('augmentin ') && d.canonicalStrength === '1200mg' && d.routeSubtype === 'injectable',
  },
  {
    label: 'Cetal 250mg/5ml -> cetal 250mg/5ml susp (NOT 500mg tab)',
    query: 'Cetal',
    ctx: 'خافض حرارة أطفال: Cetal 250mg/5ml شراب 5 مل كل 6 ساعات',
    assert: (d) => d.nameLower.startsWith('cetal ') && d.canonicalStrength === '250mg/5ml' && d.routeSubtype === 'oral_liquid',
  },
  {
    label: 'Cetal 500mg -> cetal 500mg tab (NOT cold & flu / extra / supp)',
    query: 'Cetal',
    ctx: 'تسكين آمن: Cetal 500mg قرصين عند اللزوم',
    assert: (d) => d.nameLower.startsWith('cetal ') && d.canonicalStrength === '500mg' && d.routeSubtype === 'oral_solid' && d.canonicalActiveKey === 'paracetamol',
  },
  {
    label: 'Cetal 1g -> cetal 1000mg tab',
    query: 'Cetal',
    ctx: 'Cetal 1g PO q6h PRN',
    assert: (d) => d.nameLower.startsWith('cetal ') && d.canonicalStrength === '1000mg' && d.routeSubtype === 'oral_solid',
  },
  {
    label: 'Cetal 100mg/ml drops -> cetal 100mg/ml oral drops',
    query: 'Cetal',
    ctx: 'رضيع 4 شهور: Cetal 100mg/ml نقط بالفم',
    assert: (d) => d.nameLower.startsWith('cetal ') && d.canonicalStrength === '100mg/ml' && d.routeSubtype === 'oral_drops',
  },
  {
    label: 'Predsol 5mg/5ml -> predsol 5mg/5ml syrup (NOT forte)',
    query: 'Predsol',
    ctx: 'أطفال: Predsol 5mg/5ml syrup 5 ml OD',
    assert: (d) => d.nameLower.startsWith('predsol ') && !d.nameLower.includes('forte') && d.canonicalStrength === '5mg/5ml',
  },
  {
    label: 'Predsol Forte 15mg/5ml -> predsol forte 15mg/5ml syrup',
    query: 'Predsol Forte',
    ctx: 'ربو حاد أطفال: Predsol Forte 15mg/5ml شراب مرة يومياً',
    assert: (d) => d.nameLower.startsWith('predsol forte') && d.canonicalStrength === '15mg/5ml',
  },
  {
    label: 'Predsol + context "Forte 15mg/5ml" -> predsol forte 15mg/5ml',
    query: 'Predsol',
    ctx: 'Predsol Forte 15mg/5ml شراب 5 مل صباحاً',
    assert: (d) => d.nameLower.startsWith('predsol forte') && d.canonicalStrength === '15mg/5ml',
  },
  {
    label: 'Cefaxone 1g IV -> cefaxone 1 gm i.v. vial (NOT i.m.!)',
    query: 'Cefaxone',
    ctx: 'Cefaxone 1g IV q12h in meningitis/sepsis',
    assert: (d) => d.nameLower.startsWith('cefaxone ') && d.canonicalStrength === '1000mg' && d.injectableRoute === 'iv_only',
  },
  {
    label: 'Cefaxone 1g IM -> cefaxone 1 gm i.m. vial (NOT i.v.!)',
    query: 'Cefaxone',
    ctx: 'Cefaxone 1g IM STAT for gonorrhea/outpatient',
    assert: (d) => d.nameLower.startsWith('cefaxone ') && d.canonicalStrength === '1000mg' && d.injectableRoute === 'im_only',
  },
  {
    label: 'Levophrine 4mg/4ml -> levophrine 4mg/4ml iv',
    query: 'Levophrine',
    ctx: 'Septic shock vasopressor: Levophrine 4mg/4ml IV infusion',
    assert: (d) => d.nameLower.startsWith('levophrine ') && d.canonicalStrength === '4mg/4ml',
  },
  {
    label: 'Noradrenaline Mylan 8mg/4ml -> noradrenaline mylan 8mg/4ml',
    query: 'Noradrenaline Mylan',
    ctx: 'Noradrenaline Mylan 8mg/4ml IV infusion',
    assert: (d) => d.nameLower.startsWith('noradrenaline mylan') && d.canonicalStrength === '8mg/4ml',
  },
  {
    label: 'Daflon 500mg -> daflon 500mg (NOT 1000mg)',
    query: 'Daflon',
    ctx: 'بواسير حادة: Daflon 500mg قرصين 3 مرات',
    assert: (d) => d.nameLower.startsWith('daflon ') && d.canonicalStrength === '500mg',
  },
  {
    label: 'Daflon 1000mg -> daflon 1000mg (NOT 500mg)',
    query: 'Daflon',
    ctx: 'Daflon 1000mg tab once daily',
    assert: (d) => d.nameLower.startsWith('daflon ') && d.canonicalStrength === '1000mg',
  },
  {
    label: 'Conjyclear 0.1% -> conjyclear 0.1% eye drops (NOT 0.7%)',
    query: 'Conjyclear',
    ctx: 'حساسية عين: Conjyclear 0.1% eye drops BID',
    assert: (d) => d.nameLower.startsWith('conjyclear ') && d.canonicalStrength === '0.1%' && d.routeSubtype === 'eye_drops',
  },
  {
    label: 'Conjyclear 0.7% -> conjyclear 0.7% eye drops (NOT 0.1%)',
    query: 'Conjyclear',
    ctx: 'Conjyclear 0.7% eye drops OD',
    assert: (d) => d.nameLower.startsWith('conjyclear ') && d.canonicalStrength === '0.7%' && d.routeSubtype === 'eye_drops',
  },
  {
    label: 'Performa 5% -> performa extra strength 5% minoxidil (NEVER perform top. gel!)',
    query: 'Performa',
    ctx: 'صلع وراثي: Performa 5% موضعي للشعر مرتين يومياً',
    assert: (d) => d.nameLower.startsWith('performa ') && d.canonicalActiveKey === 'minoxidil' && d.canonicalStrength === '5%',
  },
  {
    label: 'Perform -> perform top. gel 25 gm (NEVER performa 5%!)',
    query: 'Perform',
    ctx: 'Perform topical gel for muscle ache',
    assert: (d) => d.nameLower.startsWith('perform ') && d.canonicalActiveKey === 'camphor+menthol',
  },
  {
    label: 'Alfacort -> alfacort cream (hydrocortisone, NOT hydrocort 0.1% butyrate)',
    query: 'Alfacort',
    ctx: 'تسلخات: Alfacort كريم مرتين يومياً',
    assert: (d) => d.nameLower.startsWith('alfacort ') && d.canonicalActiveKey === 'hydrocortisone',
  },
  {
    label: 'Hydrocort 0.1% -> hydrocort 0.1% topical cream (hydrocortisone butyrate)',
    query: 'Hydrocort',
    ctx: 'أكزيما: Hydrocort 0.1% كريم',
    assert: (d) => d.nameLower.startsWith('hydrocort ') && d.canonicalStrength === '0.1%' && d.canonicalActiveKey === 'hydrocortisone butyrate',
  },
  {
    label: 'Nopecia 1mg -> nopecia 1mg finasteride',
    query: 'Nopecia',
    ctx: 'Androgenetic alopecia: Nopecia 1mg PO OD',
    assert: (d) => d.nameLower.startsWith('nopecia ') && d.canonicalStrength === '1mg' && d.canonicalActiveKey === 'finasteride',
  },
  {
    label: 'Proscar 5mg -> proscar 5mg finasteride',
    query: 'Proscar',
    ctx: 'BPH: Proscar 5mg PO OD',
    assert: (d) => d.nameLower.startsWith('proscar ') && d.canonicalStrength === '5mg' && d.canonicalActiveKey === 'finasteride',
  },
  {
    label: 'Epinephrine 1mg/ml -> epinephrine 1mg/ml (NOT 0.25mg/ml or lidocaine combo!)',
    query: 'Epinephrine',
    ctx: 'Anaphylaxis STAT: Epinephrine 1mg/ml 0.5mg IM mid-thigh',
    assert: (d) => d.canonicalActiveKey === 'epinephrine' && d.canonicalStrength === '1mg/ml' && d.routeSubtype === 'injectable',
  },
  {
    label: 'Epinephrine 0.25mg/ml -> epinephrine-misr 0.25mg/ml (NOT 1mg/ml)',
    query: 'Epinephrine',
    ctx: 'Epinephrine 0.25mg/ml ampoule',
    assert: (d) => d.canonicalActiveKey === 'epinephrine' && d.canonicalStrength === '0.25mg/ml',
  },
  {
    label: 'Dexamethasone 8mg/2ml -> dexamethasone 8mg/2ml amp (NOT 5mg/1ml or syrup)',
    query: 'Dexamethasone',
    ctx: 'Croup / cerebral edema: Dexamethasone 8mg/2ml IV/IM amp',
    assert: (d) => d.canonicalActiveKey === 'dexamethasone' && d.canonicalStrength === '8mg/2ml' && d.routeSubtype === 'injectable',
  },
  {
    label: 'KCl 15% -> potassium chloride 15% IV amp (NOT 0.2% dextrose bag or 1.5%/3%)',
    query: 'KCl',
    ctx: 'Hypokalemia: KCl 15% IV ampoule diluted in NS',
    assert: (d) => d.canonicalActiveKey === 'potassium chloride' && d.canonicalStrength === '15%' && d.routeSubtype === 'injectable',
  },
  {
    label: 'Clexane 40mg -> clexane 40mg/0.4ml (NOT 80mg/60mg/20mg)',
    query: 'Clexane',
    ctx: 'VTE prophylaxis: Clexane 40mg SC q24h',
    assert: (d) => d.nameLower.startsWith('clexane ') && d.canonicalStrength === '40mg/0.4ml',
  },
  {
    label: 'Clexane 80mg -> clexane 80mg/0.8ml (NOT 40mg)',
    query: 'Clexane',
    ctx: 'Therapeutic DVT 80kg: Clexane 80mg SC q12h',
    assert: (d) => d.nameLower.startsWith('clexane ') && d.canonicalStrength === '80mg/0.8ml',
  },
  {
    label: 'Plavix 75mg -> plavix 75mg (NOT 300mg)',
    query: 'Plavix',
    ctx: 'Maintenance DAPT: Plavix 75mg PO OD',
    assert: (d) => d.nameLower.startsWith('plavix ') && d.canonicalStrength === '75mg',
  },
  {
    label: 'Brilique 90mg -> brilique 90mg (NOT 60mg)',
    query: 'Brilique',
    ctx: 'ACS: Brilique 90mg PO BID',
    assert: (d) => d.nameLower.startsWith('brilique ') && d.canonicalStrength === '90mg',
  },
  {
    label: 'Ator 80mg -> ator 80mg (NOT 10/20/40mg and NEVER respirator!)',
    query: 'Ator',
    ctx: 'STEMI high-intensity statin: Ator 80mg PO OD',
    assert: (d) => d.nameLower.startsWith('ator ') && d.canonicalStrength === '80mg' && d.canonicalActiveKey === 'atorvastatin',
  },
  {
    label: 'Ator 20mg -> ator 20mg (NOT 80mg)',
    query: 'Ator',
    ctx: 'Dyslipidemia: Ator 20mg PO QHS',
    assert: (d) => d.nameLower.startsWith('ator ') && d.canonicalStrength === '20mg' && d.canonicalActiveKey === 'atorvastatin',
  },
  {
    label: 'Tobrex 0.3% eye drops -> tobrex 0.3% eye drops (NOT ointment)',
    query: 'Tobrex',
    ctx: 'Bacterial conjunctivitis: Tobrex 0.3% eye drops q4h',
    assert: (d) => d.nameLower.startsWith('tobrex ') && d.canonicalStrength === '0.3%' && d.routeSubtype === 'eye_drops',
  },
  {
    label: 'Tobrex 0.3% eye ointment -> tobrex 0.3% eye oint',
    query: 'Tobrex',
    ctx: 'Tobrex 0.3% مرهم للعين قبل النوم',
    assert: (d) => d.nameLower.startsWith('tobrex ') && d.canonicalStrength === '0.3%' && d.routeSubtype === 'eye_oint',
  },
  {
    label: 'Ciprofloxacin 500mg PO -> cipro 500mg oral tablet (NEVER ear/eye drop or combo!)',
    query: 'Ciprofloxacin',
    ctx: 'Acute pyelonephritis: Ciprofloxacin 500mg PO q12h × 7d',
    assert: (d) => d.canonicalActiveKey === 'ciprofloxacin' && d.canonicalStrength === '500mg' && d.routeSubtype === 'oral_solid',
  },
  {
    label: 'Flagyl 500mg PO -> flagyl 500mg tab (NOT vaginal ovules or 125mg susp)',
    query: 'Flagyl',
    ctx: 'Amebiasis: Flagyl 500mg PO q8h + Diloxanide',
    assert: (d) => d.nameLower.startsWith('flagyl ') && d.canonicalStrength === '500mg' && d.routeSubtype === 'oral_solid',
  },
  {
    label: 'Flagyl IV -> flagyl 0.5% iv infusion (NOT tabs/ovules)',
    query: 'Flagyl',
    ctx: 'Peritonitis: Cefaxone 1g IV + Flagyl 500mg IV q8h',
    assert: (d) => d.nameLower.startsWith('flagyl ') && d.routeSubtype === 'injectable',
  },
  {
    label: 'Lasix 40mg PO -> lasix 40mg tab (NOT 20mg amp)',
    query: 'Lasix',
    ctx: 'Chronic HFrEF: Lasix 40mg PO OD',
    assert: (d) => d.nameLower.startsWith('lasix ') && d.canonicalStrength === '40mg' && d.routeSubtype === 'oral_solid',
  },
  {
    label: 'Lasix IV -> lasix 20mg/2ml amp (NOT 40mg tab)',
    query: 'Lasix',
    ctx: 'Acute pulmonary edema: Lasix 40mg IV STAT',
    assert: (d) => d.nameLower.startsWith('lasix ') && d.routeSubtype === 'injectable',
  },
  {
    label: 'Controloc 40mg IV -> controloc 40mg iv vial (NOT oral tab)',
    query: 'Controloc',
    ctx: 'UGIB: Controloc 80mg IV bolus then infusion',
    assert: (d) => d.nameLower.startsWith('controloc ') && d.canonicalStrength === '40mg' && d.routeSubtype === 'injectable',
  },
  {
    label: 'Controloc 40mg PO -> controloc 40mg tab (NOT 20mg or IV)',
    query: 'Controloc',
    ctx: 'GERD: Controloc 40mg PO before breakfast',
    assert: (d) => d.nameLower.startsWith('controloc ') && d.canonicalStrength === '40mg' && d.routeSubtype === 'oral_solid',
  },
  {
    label: 'Concor 5mg -> concor 5mg (NOT concor plus / amlo / 10mg)',
    query: 'Concor',
    ctx: 'Rate control: Concor 5mg PO OD',
    assert: (d) => d.nameLower.startsWith('concor ') && d.canonicalActiveKey === 'bisoprolol' && d.canonicalStrength === '5mg',
  },
  {
    label: 'Exforge 10/160mg -> exforge 10mg/160mg (NOT 5/160 or HCT)',
    query: 'Exforge',
    ctx: 'HTN: Exforge 10/160mg PO OD',
    assert: (d) => d.nameLower.startsWith('exforge ') && d.canonicalActiveKey === 'amlodipine+valsartan' && d.canonicalStrength === '10/160mg',
  },
  {
    label: 'Janumet 50/1000mg -> janumet 50/1000mg (NOT 50/500 or 50/850)',
    query: 'Janumet',
    ctx: 'T2DM: Janumet 50/1000mg PO BID',
    assert: (d) => d.nameLower.startsWith('janumet ') && d.canonicalStrength === '50/1000mg',
  },
  {
    label: 'Epilat Retard 20mg -> epilat retard 20mg sr tab (NOT 10mg cap)',
    query: 'Epilat Retard',
    ctx: 'Pregnancy HTN: Epilat Retard 20mg PO BID',
    assert: (d) => d.nameLower.startsWith('epilat retard') && d.canonicalStrength === '20mg',
  },
  {
    label: 'Otrivin 0.05% pediatric -> otrivin 0.05% pediatric nasal drops',
    query: 'Otrivin',
    ctx: 'أطفال: Otrivin 0.05% نقط أنف',
    assert: (d) => d.nameLower.startsWith('otrivin ') && d.canonicalStrength === '0.05%' && d.routeSubtype === 'nasal',
  },
  {
    label: 'Brufen 400mg -> brufen 400mg tab (NOT cold / syrup / 600mg)',
    query: 'Brufen',
    ctx: 'Pain: Brufen 400mg PO q8h after meals',
    assert: (d) => d.nameLower.startsWith('brufen ') && d.canonicalActiveKey === 'ibuprofen' && d.canonicalStrength === '400mg' && d.routeSubtype === 'oral_solid',
  },
  {
    label: 'Farcolin nebulizer -> farcolin respirator 0.5% soln (NOT 2mg tab or combo syrup)',
    query: 'Farcolin',
    ctx: 'Asthma ER: Farcolin نيبولايزر + Atrovent',
    assert: (d) => d.nameLower.startsWith('farcolin ') && d.canonicalActiveKey === 'salbutamol' && d.routeSubtype === 'inhaled_neb',
  },
  {
    label: 'Ventolin inhaler -> ventolin evohaler 100mcg/actuation (NOT syrup/amp)',
    query: 'Ventolin',
    ctx: 'Rescue: Ventolin بخاخة 2 puffs PRN',
    assert: (d) => d.nameLower.startsWith('ventolin ') && d.canonicalActiveKey === 'salbutamol' && d.routeSubtype === 'inhaled_mdi',
  },
  {
    label: 'Lipanthyl Supra 160mg -> lipanthyl supra 160mg (NOT 300mg)',
    query: 'Lipanthyl Supra',
    ctx: 'Hypertriglyceridemia: Lipanthyl Supra 160mg PO OD',
    assert: (d) => d.nameLower.startsWith('lipanthyl supra') && d.canonicalStrength === '160mg',
  },
  {
    label: 'Nexium 40mg -> nexium 40 mg tab (NOT 20mg or 10mg sachet)',
    query: 'Nexium',
    ctx: 'Erosive esophagitis: Nexium 40mg PO OD',
    assert: (d) => d.nameLower.startsWith('nexium ') && d.canonicalStrength === '40mg' && d.routeSubtype === 'oral_solid',
  },
  {
    label: 'Zyrtec 10mg -> zyrtec 10mg tab (NOT syrup/drops)',
    query: 'Zyrtec',
    ctx: 'Urticaria: Zyrtec 10mg PO QHS',
    assert: (d) => d.nameLower.startsWith('zyrtec ') && d.canonicalStrength === '10mg' && d.routeSubtype === 'oral_solid',
  },
  {
    label: 'Multi-drug clause isolation: "Augmentin 1g BID + Flagyl 500mg TID" tapping Flagyl gets 500mg (NOT 1g!)',
    query: 'Flagyl',
    ctx: 'Augmentin 1g BID + Flagyl 500mg TID',
    assert: (d) => d.nameLower.startsWith('flagyl ') && d.canonicalStrength === '500mg' && d.routeSubtype === 'oral_solid',
  },
  {
    label: 'Negative test: gibberish/non-drug "Respirator" returns null (NEVER Ator!)',
    query: 'Respirator',
    ctx: 'Respirator support in ICU',
    assert: (d) => d === null,
    allowNull: true,
  },
];

for (const tc of clickCases) {
  const res = mod.resolveClickedDrug(index, tc.query, tc.ctx);
  if (tc.allowNull) {
    check(`Click: ${tc.label}`, tc.assert(res), res ? `unexpectedly matched ${res.name}` : '');
  } else {
    check(
      `Click: ${tc.label}`,
      Boolean(res && tc.assert(res)),
      res
        ? `got id=${res.id} "${res.name}" [str=${res.canonicalStrength}, route=${res.routeSubtype}, inj=${res.injectableRoute}, ak=${res.canonicalActiveKey}]`
        : 'got null'
    );
  }
}

// ============================================================================
// PART 3: Strict Same-Active + Same-Strength + Compatible-Form Alternatives Tests
// ============================================================================
const altAuditTargets = [
  { label: 'Augmentin 1g tab', query: 'Augmentin', ctx: 'Augmentin 1g PO', minAlts: 5 },
  { label: 'Augmentin 457mg/5ml susp', query: 'Augmentin', ctx: 'Augmentin 457 شراب', minAlts: 5 },
  { label: 'Cetal 500mg tab', query: 'Cetal', ctx: 'Cetal 500mg PO', minAlts: 3 },
  { label: 'Cetal 250mg/5ml susp', query: 'Cetal', ctx: 'Cetal 250mg/5ml شراب', minAlts: 1 },
  { label: 'Predsol 5mg/5ml syrup', query: 'Predsol', ctx: 'Predsol 5mg/5ml syrup', minAlts: 1 },
  { label: 'Predsol Forte 15mg/5ml syrup', query: 'Predsol Forte', ctx: 'Predsol Forte 15mg/5ml', minAlts: 1 },
  { label: 'Cefaxone 1g IV vial', query: 'Cefaxone', ctx: 'Cefaxone 1g IV', minAlts: 5 },
  { label: 'Levophrine 4mg/4ml (NEVER 8mg/4ml!)', query: 'Levophrine', ctx: 'Levophrine 4mg/4ml IV', minAlts: 2 },
  { label: 'Noradrenaline Mylan 8mg/4ml (NEVER 4mg/4ml!)', query: 'Noradrenaline Mylan', ctx: 'Noradrenaline Mylan 8mg/4ml', minAlts: 0 },
  { label: 'Daflon 500mg (NEVER 1000mg!)', query: 'Daflon', ctx: 'Daflon 500mg PO', minAlts: 1 },
  { label: 'Daflon 1000mg (NEVER 500mg!)', query: 'Daflon', ctx: 'Daflon 1000mg PO', minAlts: 0 },
  { label: 'Conjyclear 0.1% eye drops (NEVER 0.2% / 0.7% / nasal!)', query: 'Conjyclear', ctx: 'Conjyclear 0.1% eye drops', minAlts: 5 },
  { label: 'Conjyclear 0.7% eye drops (NEVER 0.1% / 0.2%!)', query: 'Conjyclear', ctx: 'Conjyclear 0.7% eye drops', minAlts: 0 },
  { label: 'Performa 5% minoxidil (NEVER 2% or oral 5mg!)', query: 'Performa', ctx: 'Performa 5%', minAlts: 5 },
  { label: 'Nopecia 1mg finasteride (NEVER Proscar 5mg!)', query: 'Nopecia', ctx: 'Nopecia 1mg', minAlts: 1 },
  { label: 'Proscar 5mg finasteride (NEVER Nopecia 1mg!)', query: 'Proscar', ctx: 'Proscar 5mg', minAlts: 5 },
  { label: 'Epinephrine 1mg/ml (NEVER 0.25mg/ml or lidocaine combo!)', query: 'Epinephrine', ctx: 'Epinephrine 1mg/ml', minAlts: 2 },
  { label: 'Epinephrine 0.25mg/ml (NEVER 1mg/ml!)', query: 'Epinephrine', ctx: 'Epinephrine 0.25mg/ml', minAlts: 0 },
  { label: 'Dexamethasone 8mg/2ml (NEVER 5mg/1ml or syrup!)', query: 'Dexamethasone', ctx: 'Dexamethasone 8mg/2ml IV', minAlts: 4 },
  { label: 'KCl 15% IV amp (NEVER 1.5% / 3% / 600mg tab / syrup!)', query: 'KCl', ctx: 'KCl 15% IV', minAlts: 4 },
  { label: 'Clexane 40mg/0.4ml (NEVER 20/60/80/100mg!)', query: 'Clexane', ctx: 'Clexane 40mg SC', minAlts: 2 },
  { label: 'Clexane 80mg/0.8ml (NEVER 40mg!)', query: 'Clexane', ctx: 'Clexane 80mg SC', minAlts: 1 },
  { label: 'Plavix 75mg (NEVER 300mg!)', query: 'Plavix', ctx: 'Plavix 75mg PO', minAlts: 10 },
  { label: 'Brilique 90mg (NEVER 60mg!)', query: 'Brilique', ctx: 'Brilique 90mg PO', minAlts: 5 },
  { label: 'Ator 80mg (NEVER 10/20/40mg!)', query: 'Ator', ctx: 'Ator 80mg PO', minAlts: 3 },
  { label: 'Ator 20mg (NEVER 10/40/80mg!)', query: 'Ator', ctx: 'Ator 20mg PO', minAlts: 5 },
  { label: 'Tobrex 0.3% eye drops (NEVER eye oint or IV vial!)', query: 'Tobrex', ctx: 'Tobrex 0.3% eye drops', minAlts: 5 },
  { label: 'Hydrocort 0.1% butyrate cream (NEVER Alfacort / 1% oint / IV!)', query: 'Hydrocort', ctx: 'Hydrocort 0.1% cream', minAlts: 1 },
  { label: 'Alfacort hydrocortisone cream (NEVER 0.1% butyrate / eye oint!)', query: 'Alfacort', ctx: 'Alfacort cream', minAlts: 0 },
];

for (const target of altAuditTargets) {
  const drug = mod.resolveClickedDrug(index, target.query, target.ctx);
  check(`Alt target resolves: ${target.label}`, Boolean(drug), `resolved=${drug?.name}`);
  if (!drug) continue;

  const alts = mod.getMarketAlternatives(index, drug, 50);
  check(
    `Alt count >= ${target.minAlts} for ${target.label}`,
    alts.length >= target.minAlts,
    `got ${alts.length}: [${alts.slice(0, 5).map((a) => a.name).join(', ')}]`
  );

  // Verify EVERY SINGLE alternative obeys ALL 4 invariants!
  for (const alt of alts) {
    const altDrug = index.byId.get(alt.marketId);
    check(
      `Alt strict invariants (${drug.name} -> ${alt.name})`,
      Boolean(
        altDrug &&
          altDrug.id !== drug.id &&
          altDrug.canonicalActiveKey === drug.canonicalActiveKey &&
          altDrug.canonicalStrength === drug.canonicalStrength &&
          altDrug.routeSubtype === drug.routeSubtype &&
          alt.sameForm === true
      ),
      `target=[ak:${drug.canonicalActiveKey}, str:${drug.canonicalStrength}, route:${drug.routeSubtype}] vs alt=[ak:${altDrug?.canonicalActiveKey}, str:${altDrug?.canonicalStrength}, route:${altDrug?.routeSubtype}]`
    );
  }
}

// ============================================================================
// PART 4: End-to-End Drug Sheet Resolution & Anti-Hijacking Checks
// ============================================================================
const noHijackCases = [
  { query: 'Predsol Forte', ctx: 'Predsol Forte 15mg/5ml', expectedPrefix: 'predsol forte', forbidName: 'Solu-Cortef' },
  { query: 'Brufen', ctx: 'Brufen 400mg PO', expectedPrefix: 'brufen ', forbidName: 'Voltaren' },
  { query: 'Epinephrine', ctx: 'Epinephrine 1mg/ml IM', expectedActive: 'epinephrine', forbidName: 'Calcium Gluconate' },
  { query: 'Alfacort', ctx: 'Alfacort cream', expectedPrefix: 'alfacort', expectCurated: false },
  { query: 'Tobrex', ctx: 'Tobrex 0.3% eye drops', expectedPrefix: 'tobrex', expectCurated: false },
  { query: 'Ciprofar', ctx: 'Ciprofar 500mg PO', expectedPrefix: 'ciprofar 500', expectCurated: true },
];

for (const tc of noHijackCases) {
  const sheet = mod.resolveDrugSheetEntry(index, tc.query, tc.ctx);
  check(
    `Sheet anti-hijack (${tc.query})`,
    Boolean(
      sheet &&
        (!tc.forbidName || !sheet.name.toLowerCase().includes(tc.forbidName.toLowerCase())) &&
        (!tc.expectedPrefix || sheet.name.toLowerCase().startsWith(tc.expectedPrefix)) &&
        (tc.expectCurated === undefined || sheet.isSafetyCurated === tc.expectCurated)
    ),
    sheet ? `got name="${sheet.name}", isSafetyCurated=${sheet.isSafetyCurated}` : 'got null'
  );
}

// ============================================================================
// PART 5: Bilingual Formulary & Glossary 100% English Coverage + 0 Arabic Leaks
// ============================================================================
const ARABIC_RE = /[\u0600-\u06FF]/;

check(
  'EGYPTIAN_DRUG_FORMULARY_EN covers all 43 curated IDs',
  mod.EGYPTIAN_DRUG_FORMULARY.every((e) => Boolean(mod.EGYPTIAN_DRUG_FORMULARY_EN[e.id])),
  `missing: ${mod.EGYPTIAN_DRUG_FORMULARY.filter((e) => !mod.EGYPTIAN_DRUG_FORMULARY_EN[e.id]).map((e) => e.id).join(', ')}`
);

let formularyArLeaks = 0;
for (const entry of mod.EGYPTIAN_DRUG_FORMULARY) {
  const enEntry = mod.localizeFormularyEntry(entry, 'en', entry.id);
  const blob = JSON.stringify({
    activeIngredient: enEntry.activeIngredient,
    category: enEntry.category,
    standardDose: enEntry.standardDose,
    economicAlternatives: enEntry.economicAlternatives,
    safety: enEntry.safety,
  });
  if (ARABIC_RE.test(blob)) formularyArLeaks++;
}
check('Zero Arabic characters in English formulary overlays', formularyArLeaks === 0, `leaks=${formularyArLeaks}`);

check(
  'MEDICAL_GLOSSARY_EN covers all 105 glossary terms',
  mod.BUILTIN_MEDICAL_GLOSSARY.every((g) => Boolean(mod.MEDICAL_GLOSSARY_EN[g.term.toLowerCase()])),
  `missing: ${mod.BUILTIN_MEDICAL_GLOSSARY.filter((g) => !mod.MEDICAL_GLOSSARY_EN[g.term.toLowerCase()]).map((g) => g.term).join(', ')}`
);

let glossaryArLeaks = 0;
for (const g of mod.BUILTIN_MEDICAL_GLOSSARY) {
  const enTerm = mod.getLocalizedGlossaryTerm(g, 'en');
  if (ARABIC_RE.test(`${enTerm.meaning} ${enTerm.clinicalNote} ${enTerm.fullExpansion || ''}`)) {
    glossaryArLeaks++;
  }
}
check('Zero Arabic characters in English glossary overlays', glossaryArLeaks === 0, `leaks=${glossaryArLeaks}`);

// Verify blocked ambiguous words are absent from EGYPTIAN_TRADE_DRUGS
check(
  '"Perform" is NOT auto-highlighted in prose (only Performa)',
  !mod.EGYPTIAN_TRADE_DRUGS.some((d) => d.toLowerCase() === 'perform') &&
    mod.EGYPTIAN_TRADE_DRUGS.some((d) => d.toLowerCase() === 'performa')
);

// ============================================================================
// PART 6: Directory Search Unit-Spacing & Synonym Normalization Regression Tests
// ============================================================================
const searchRegressions = [
  {
    query: 'Augmentin 1g',
    mustIncludeTopN: 3,
    match: (item) => item.nameLower.includes('augmentin 1 gm 14 f.c. tabs'),
  },
  {
    query: 'Cefaxone 1g',
    mustIncludeTopN: 3,
    match: (item) => item.nameLower.includes('cefaxone 1 gm i.v. vial'),
  },
  {
    query: 'Daflon 500mg',
    mustIncludeTopN: 3,
    match: (item) => item.nameLower.includes('daflon 500mg'),
  },
  {
    query: 'Clexane 40mg',
    mustIncludeTopN: 3,
    match: (item) => item.nameLower.includes('clexane 40mg/0.4ml'),
  },
  {
    query: 'Plavix 75mg',
    mustIncludeTopN: 3,
    match: (item) => item.nameLower.includes('plavix 75 mg'),
  },
  {
    query: 'Concor 5mg',
    mustIncludeTopN: 3,
    match: (item) => item.nameLower.includes('concor 5 mg'),
  },
];

for (const sr of searchRegressions) {
  const res = mod.searchEgyptianDrugs(index, sr.query, { limit: 10 });
  const top = res.items.slice(0, sr.mustIncludeTopN);
  check(
    `Search("${sr.query}") includes exact target in top ${sr.mustIncludeTopN}`,
    top.some(sr.match),
    `top ${sr.mustIncludeTopN}: [${top.map((x) => x.name).join(' | ')}]`
  );
}

// Cleanup temp bundle
fs.rmSync(tmpDir, { recursive: true, force: true });

console.log(`\n========================================`);
console.log(`DRUG ENGINE VERIFICATION: ${passed} passed, ${failed} failed`);
console.log(`========================================`);
if (failures.length > 0) {
  for (const f of failures) console.error(f);
  process.exit(1);
}
