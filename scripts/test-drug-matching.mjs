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
  extractInjectableRoute,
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
  ['tazocin 4.5 gm pd. for i.v. vial', 'تازوسين 4.5 جم فيال', 'injectable', 'piperacillin+tazobactam', '4500mg'],
  ['piprataz 4/0.5 gm pd. i.v. vial', 'بيبراتاز 4/0.5 جم فيال', 'injectable', 'piperacillin+tazobactam', '4500mg'],
  ['piprataz 2/0.25 gm pd. i.v. vial', '', 'injectable', 'piperacillin+tazobactam', '2250mg'],
  ['tienam 500/500 mg vial for i.v. inf', 'تينام 500/500 مجم فيال', 'injectable', 'cilastatin+imipenem', '500/500mg'],
  ['imipenem 500mg iv', '', 'injectable', 'cilastatin+imipenem', '500/500mg'],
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

// ============================================================================
// PART 7: ER Group 1 (rx-151 .. rx-161) Safety Fixes & Regression Suite
// ============================================================================

// 7A. Arabic IV Regex & Premixed Bag Route Unit Assertions
check(
  'Arabic IV regex: Lidocaine HCl + Epinephrine (هيدروكلوريد) is NOT falsely tagged iv_only',
  mod.extractInjectableRoute(
    'lidocaine hydrochloride 1% & epinephrine 0.01mg/ml 5 amp. 10 ml',
    'ليدوكايين هيدروكلوريد 1% مع ابينفرين 0.01مجم/مل 5 امبولات 10 مل'
  ) === 'both'
);
check(
  'Arabic IV regex: NaCl irrigation (كلوريد) is NOT falsely tagged iv_only',
  mod.extractInjectableRoute(
    'sodium chloride 0.9% (otsuka) irrigation soln. 1000 ml',
    'صوديوم كلوريد 0.9% اوتوسوكا محلول ترويه 1000 مل'
  ) === 'both'
);
check(
  'Arabic IV regex: genuine Arabic "للحقن في الوريد" still tags iv_only',
  mod.extractInjectableRoute(
    'ceftriaxone-sandoz 1 gm vial',
    'سيفترياكسون 1جم فيال ساندوز للحقن في الوريد'
  ) === 'iv_only'
);
check(
  'Arabic IV regex: genuine Arabic "للحقن الوريدي" still tags iv_only',
  mod.extractInjectableRoute(
    'meronem 1 gm vial',
    'ميرونيم 1جم فيال للحقن الوريدي'
  ) === 'iv_only'
);
check(
  'Arabic IV regex: genuine Arabic "عضل.وريد" (IM/IV) tags both',
  mod.extractInjectableRoute(
    'wincef 2gm vial',
    'وينسيف 2جم فيال عضل.وريد'
  ) === 'both'
);
check(
  'Live DB Lidocaine+Epi (id=21810) injectableRoute === both (NOT iv_only)',
  index.byId.get(21810)?.injectableRoute === 'both',
  `got ${index.byId.get(21810)?.injectableRoute}`
);
check(
  'Premixed bag route: Brevibloc Premixed 10mg/ml 250ml bag classifies as injectable',
  mod.classifyRouteSubtype(
    'brevibloc premixed 10mg/ml 250ml bag',
    'بريفيبلوك بريميكسد 10مجم/مل 250 مل',
    0,
    'esmolol'
  ) === 'injectable'
);
check(
  'Live DB Brevibloc (id=15472) routeSubtype === injectable',
  index.byId.get(15472)?.routeSubtype === 'injectable',
  `got ${index.byId.get(15472)?.routeSubtype}`
);

// 7B. All 6 Critical Fixed Bugs + New ER Group 1 Click Resolution Assertions
const erGroup1ClickCases = [
  // Bug 1 (FATAL): Lidocaine IV must NEVER resolve to Lidocaine + Epinephrine!
  {
    label: 'Bug 1: Lidocaine 1.5 mg/kg IV -> plain Lidocaine (NEVER Epinephrine combo!)',
    query: 'Lidocaine',
    ctx: 'Lidocaine 1.5 mg/kg IV bolus for stable VT',
    assert: (d) =>
      d.canonicalActiveKey === 'lidocaine' &&
      !d.nameLower.includes('epinephrine') &&
      d.routeSubtype === 'injectable',
  },
  {
    label: 'Lidocaine 1% local infiltration -> plain Lidocaine 1%',
    query: 'Lidocaine',
    ctx: 'Lidocaine 1% local infiltration for pericardiocentesis',
    assert: (d) =>
      d.canonicalActiveKey === 'lidocaine' &&
      d.canonicalStrength === '1%' &&
      d.routeSubtype === 'injectable',
  },
  {
    label: 'Lidocaine 2% IV -> plain Lidocaine 2%',
    query: 'Lidocaine',
    ctx: 'Lidocaine 2% IV bolus',
    assert: (d) =>
      d.canonicalActiveKey === 'lidocaine' &&
      d.canonicalStrength === '2%' &&
      d.routeSubtype === 'injectable',
  },
  // Bug 2 (FATAL): Sodium Nitroprusside must NEVER resolve to Sodium Chloride 0.9%, and Nitroprusside must NEVER return null!
  {
    label: 'Bug 2a: Sodium Nitroprusside IV -> Nitriate/Nipruss (NEVER NaCl 0.9%!)',
    query: 'Sodium Nitroprusside',
    ctx: 'Sodium Nitroprusside IV infusion after beta-blockade',
    assert: (d) =>
      d.canonicalActiveKey === 'sodium nitroprusside' &&
      !d.nameLower.includes('sodium chloride') &&
      d.routeSubtype === 'injectable',
  },
  {
    label: 'Bug 2b: Sodium Nitroprusside 60mg IV -> Nipruss 60mg',
    query: 'Sodium Nitroprusside',
    ctx: 'Sodium Nitroprusside 60mg IV infusion',
    assert: (d) =>
      d.nameLower.startsWith('nipruss ') &&
      d.canonicalActiveKey === 'sodium nitroprusside',
  },
  {
    label: 'Bug 2c: Nitroprusside (bare) -> Nitriate 50mg (NEVER null!)',
    query: 'Nitroprusside',
    ctx: 'Nitroprusside IV infusion',
    assert: (d) =>
      d.canonicalActiveKey === 'sodium nitroprusside' &&
      d.routeSubtype === 'injectable',
  },
  {
    label: 'Nitriate 50mg IV -> nitriate 50mg vial',
    query: 'Nitriate',
    ctx: 'Nitriate 50mg IV vial',
    assert: (d) => d.nameLower.startsWith('nitriate ') && d.canonicalActiveKey === 'sodium nitroprusside',
  },
  {
    label: 'Nipruss 60mg IV -> nipruss 60mg 5 amp',
    query: 'Nipruss',
    ctx: 'Nipruss 60mg IV infusion',
    assert: (d) => d.nameLower.startsWith('nipruss ') && d.canonicalActiveKey === 'sodium nitroprusside',
  },
  // Bug 3 (HIGH): Metoprolol IV must open Metopronad 5mg/5ml IV (NEVER oral Lopresor 50mg!)
  {
    label: 'Bug 3: Metoprolol 5mg IV -> metopronad 5mg/5ml IV (NEVER oral Lopresor 50mg!)',
    query: 'Metoprolol',
    ctx: 'Metoprolol 5mg IV slow q5min × 3',
    assert: (d) =>
      d.nameLower.startsWith('metopronad ') &&
      d.routeSubtype === 'injectable' &&
      d.injectableRoute === 'iv_only',
  },
  {
    label: 'Metoprolol 50mg PO -> lopresor 50mg oral tab',
    query: 'Metoprolol',
    ctx: 'Metoprolol 50mg PO BID',
    assert: (d) => d.nameLower.startsWith('lopresor ') && d.routeSubtype === 'oral_solid' && d.canonicalStrength === '50mg',
  },
  {
    label: 'Metoprolol 100mg PO -> betaloc 100mg (metoprolol tartrate)',
    query: 'Metoprolol',
    ctx: 'Metoprolol 100mg PO OD',
    assert: (d) => d.nameLower.startsWith('betaloc ') && d.canonicalActiveKey === 'metoprolol tartrate',
  },
  {
    label: 'Metopronad 5mg/5ml IV -> metopronad 5mg/5ml',
    query: 'Metopronad',
    ctx: 'Metopronad 5mg/5ml IV slow',
    assert: (d) => d.nameLower.startsWith('metopronad ') && d.routeSubtype === 'injectable',
  },
  // Bug 4 (HIGH): Imipenem & Imipenem-Cilastatin must resolve cleanly (NEVER null!)
  {
    label: 'Bug 4a: Imipenem 500mg IV -> Tienam 500/500mg (NEVER null!)',
    query: 'Imipenem',
    ctx: 'Imipenem 500mg IV q6h',
    assert: (d) =>
      d.canonicalActiveKey === 'cilastatin+imipenem' &&
      d.canonicalStrength === '500/500mg' &&
      d.routeSubtype === 'injectable',
  },
  {
    label: 'Bug 4b: Imipenem-Cilastatin 500mg IV -> Tienam 500/500mg (NEVER null!)',
    query: 'Imipenem-Cilastatin',
    ctx: 'Imipenem-Cilastatin 500mg IV q6h',
    assert: (d) =>
      d.canonicalActiveKey === 'cilastatin+imipenem' &&
      d.canonicalStrength === '500/500mg' &&
      d.routeSubtype === 'injectable',
  },
  {
    label: 'Supranem 500mg IV -> supranem 500/500mg',
    query: 'Supranem',
    ctx: 'Supranem 500mg IV q6h',
    assert: (d) => d.nameLower.startsWith('supranem ') && d.canonicalActiveKey === 'cilastatin+imipenem',
  },
  // Bug 5 (HIGH): Protamine (bare) & Protamine Sulfate must resolve to Protam 10mg/ml (NEVER null!)
  {
    label: 'Bug 5a: Protamine 10mg/ml IV -> protam 10mg/ml (NEVER null!)',
    query: 'Protamine',
    ctx: 'Protamine 10mg/ml IV slow over 10 min',
    assert: (d) =>
      d.nameLower.startsWith('protam ') &&
      d.canonicalActiveKey === 'protamine sulfate' &&
      d.routeSubtype === 'injectable',
  },
  {
    label: 'Bug 5b: Protamine Sulfate 50mg IV -> protam 10mg/ml',
    query: 'Protamine Sulfate',
    ctx: 'Protamine Sulfate 50mg IV slow',
    assert: (d) =>
      d.nameLower.startsWith('protam ') &&
      d.canonicalActiveKey === 'protamine sulfate' &&
      d.routeSubtype === 'injectable',
  },
  {
    label: 'Protam 10mg/ml IV -> protam 10mg/ml',
    query: 'Protam',
    ctx: 'Protam 10mg/ml IV antidote',
    assert: (d) => d.nameLower.startsWith('protam ') && d.canonicalActiveKey === 'protamine sulfate',
  },
  // Bug 6 (MED): Esmolol/Brevibloc injectable, Isoprenaline/Isoproterenol, Nimodipine PO (NO illegal import!)
  {
    label: 'Bug 6a: Esmolol IV -> Brevibloc premixed bag classified as injectable',
    query: 'Esmolol',
    ctx: 'Esmolol 500 mcg/kg IV bolus then infusion',
    assert: (d) =>
      d.nameLower.startsWith('brevibloc ') &&
      d.canonicalActiveKey === 'esmolol' &&
      d.routeSubtype === 'injectable',
  },
  {
    label: 'Bug 6b: Brevibloc premixed bag -> injectable',
    query: 'Brevibloc',
    ctx: 'Brevibloc Premixed 10mg/ml 250ml bag',
    assert: (d) =>
      d.nameLower.startsWith('brevibloc ') &&
      d.routeSubtype === 'injectable',
  },
  {
    label: 'Bug 6c: Isoproterenol IV -> isoproternol hydrochloride 0.2mg/ml',
    query: 'Isoproterenol',
    ctx: 'Isoproterenol IV infusion for refractory Torsades',
    assert: (d) =>
      d.canonicalActiveKey === 'isoproterenol' &&
      d.routeSubtype === 'injectable',
  },
  {
    label: 'Bug 6d: Isoprenaline IV -> isoproternol hydrochloride 0.2mg/ml (NEVER null!)',
    query: 'Isoprenaline',
    ctx: 'Isoprenaline IV infusion for pause-dependent Torsades',
    assert: (d) =>
      d.canonicalActiveKey === 'isoproterenol' &&
      d.routeSubtype === 'injectable',
  },
  {
    label: 'Bug 6e: Nimodipine 60mg PO -> registered Nimodipine 30mg (NEVER illegal import!)',
    query: 'Nimodipine',
    ctx: 'Nimodipine 60mg PO q4h × 21 days for SAH',
    assert: (d) =>
      d.canonicalActiveKey === 'nimodipine' &&
      d.routeSubtype === 'oral_solid' &&
      d.price > 0 &&
      !d.nameLower.includes('illegal import'),
  },
  {
    label: 'Bug 6f: Nimodipine 30mg PO -> registered Nimodipine 30mg (NEVER illegal import!)',
    query: 'Nimodipine',
    ctx: 'Nimodipine 30mg PO q2h if hypotension',
    assert: (d) =>
      d.nameLower.startsWith('nimodipine 30mg') &&
      d.price > 0 &&
      !d.nameLower.includes('illegal import'),
  },
  {
    label: 'Bug 6g: Nimotop 30mg PO -> prefers registered oral Nimodipine 30mg over illegal import',
    query: 'Nimotop',
    ctx: 'Nimotop 30mg PO',
    assert: (d) =>
      d.canonicalActiveKey === 'nimodipine' &&
      d.routeSubtype === 'oral_solid' &&
      d.price > 0 &&
      !d.nameLower.includes('illegal import'),
  },
  {
    label: 'Nimotop 0.2mg/ml IV -> registered Nimotop IV infusion (142 EGP)',
    query: 'Nimotop',
    ctx: 'Nimotop 0.2mg/ml IV infusion via central line',
    assert: (d) =>
      d.nameLower.startsWith('nimotop 0.2mg/ml') &&
      d.routeSubtype === 'injectable' &&
      d.price > 0,
  },
  {
    label: 'Futanorm 30mg PO -> futanorm 30 mg 10 tabs',
    query: 'Futanorm',
    ctx: 'Futanorm 30mg PO',
    assert: (d) => d.nameLower.startsWith('futanorm ') && d.canonicalStrength === '30mg' && d.price > 0,
  },
  {
    label: 'Nimotask 10mg/50ml IV -> nimotask 10 mg i.v. inf. vial',
    query: 'Nimotask',
    ctx: 'Nimotask 10mg/50ml IV vial',
    assert: (d) => d.nameLower.startsWith('nimotask ') && d.routeSubtype === 'injectable',
  },
  // Additional ER Group 1 verified drugs (rx-151 .. rx-161)
  {
    label: 'Labipress 5mg/ml IV -> labipress 5 mg/ml IV vial',
    query: 'Labipress',
    ctx: 'Labipress 5mg/ml IV bolus 20mg',
    assert: (d) => d.nameLower.startsWith('labipress ') && d.routeSubtype === 'injectable' && d.canonicalStrength === '5mg/ml',
  },
  {
    label: 'Rotalabtal 5mg/ml IV -> rotalabtal 5mg/ml IV vial',
    query: 'Rotalabtal',
    ctx: 'Rotalabtal 5mg/ml 20ml IV vial',
    assert: (d) => d.nameLower.startsWith('rotalabtal ') && d.routeSubtype === 'injectable' && d.canonicalStrength === '5mg/ml',
  },
  {
    label: 'Tridil 50mg/10ml IV -> tridil 5mg/ml amp',
    query: 'Tridil',
    ctx: 'Tridil 50mg/10ml IV infusion',
    assert: (d) => d.nameLower.startsWith('tridil ') && d.canonicalStrength === '5mg/ml',
  },
  {
    label: 'Nitroprinz 1mg/ml IV -> nitroprinz 1mg/ml 50ml IV',
    query: 'Nitroprinz',
    ctx: 'Nitroprinz 1mg/ml 50ml IV',
    assert: (d) => d.nameLower.startsWith('nitroprinz ') && d.canonicalStrength === '1mg/ml',
  },
  {
    label: 'Nitronal 1mg/ml IV -> nitronal 1mg/ml 50ml vial',
    query: 'Nitronal',
    ctx: 'Nitronal 1mg/ml 50ml IV',
    assert: (d) => d.nameLower.startsWith('nitronal ') && d.canonicalStrength === '1mg/ml',
  },
  {
    label: 'Isoptin 5mg/2ml IV -> isoptin 5mg/2ml IV amp',
    query: 'Isoptin',
    ctx: 'Isoptin 5mg/2ml IV slow',
    assert: (d) => d.nameLower.startsWith('isoptin ') && d.routeSubtype === 'injectable' && d.canonicalStrength === '5mg/2ml',
  },
  {
    label: 'Izoptomil 2.5mg/ml IV -> izoptomil 2.5mg/ml IV amp',
    query: 'Izoptomil',
    ctx: 'Izoptomil 2.5mg/ml IV amp',
    assert: (d) => d.nameLower.startsWith('izoptomil ') && d.routeSubtype === 'injectable' && d.canonicalStrength === '2.5mg/ml',
  },
  {
    label: 'Fentanyl IV -> fentanyl-hameln 0.1mg/2ml amp',
    query: 'Fentanyl',
    ctx: 'Fentanyl 25-50mcg IV analgesia',
    assert: (d) => d.canonicalActiveKey === 'fentanyl' && d.routeSubtype === 'injectable',
  },
  {
    label: 'Dobutamine 250mg/20ml IV -> dobutamine IV vial',
    query: 'Dobutamine',
    ctx: 'Dobutamine 250mg/20ml IV infusion',
    assert: (d) => d.canonicalActiveKey === 'dobutamine' && d.routeSubtype === 'injectable' && d.canonicalStrength === '250mg/20ml',
  },
  {
    label: 'Cardiomep 150mg/3ml IV -> cardiomep 150mg/3ml IV',
    query: 'Cardiomep',
    ctx: 'Cardiomep 150mg/3ml IV over 10 min',
    assert: (d) => d.nameLower.startsWith('cardiomep ') && d.routeSubtype === 'injectable' && d.canonicalStrength === '150mg/3ml',
  },
  {
    label: 'Amiron 150mg/3ml IV -> amiron 150mg/3ml IV',
    query: 'Amiron',
    ctx: 'Amiron 150mg/3ml IV',
    assert: (d) => d.nameLower.startsWith('amiron ') && d.routeSubtype === 'injectable' && d.canonicalStrength === '150mg/3ml',
  },
  {
    label: 'Cardionorm 150mg/3ml IV -> cardionorm 150mg/3ml IV',
    query: 'Cardionorm',
    ctx: 'Cardionorm 150mg/3ml IV',
    assert: (d) => d.nameLower.startsWith('cardionorm ') && d.routeSubtype === 'injectable',
  },
  {
    label: 'Ronecard 150mg/3ml IV -> ronecard 150mg/3ml IV',
    query: 'Ronecard',
    ctx: 'Ronecard 150mg/3ml IV',
    assert: (d) => d.nameLower.startsWith('ronecard ') && d.routeSubtype === 'injectable',
  },
  {
    label: 'Farcodarone 50mg/ml IV -> farcodarone concentrate 50mg/ml',
    query: 'Farcodarone',
    ctx: 'Farcodarone 50mg/ml IV',
    assert: (d) => d.nameLower.startsWith('farcodarone ') && d.routeSubtype === 'injectable',
  },
  {
    label: 'Magnesium Sulfate 2g IV -> magnesium sulfate 10% (eipico)',
    query: 'Magnesium Sulfate',
    ctx: 'Magnesium Sulfate 2g IV over 10 min for Torsades',
    assert: (d) =>
      d.canonicalActiveKey === 'magnesium sulfate' &&
      d.canonicalStrength === '10%' &&
      d.routeSubtype === 'injectable',
  },
  {
    label: 'Adenocor 6mg/2ml IV -> adenocor vial',
    query: 'Adenocor',
    ctx: 'Adenocor 6mg/2ml rapid IV push',
    assert: (d) => d.nameLower.startsWith('adenocor ') && d.canonicalActiveKey === 'adenosine',
  },
  {
    label: 'Caden 6mg/2ml IV -> caden 6mg/2ml vials',
    query: 'Caden',
    ctx: 'Caden 6mg/2ml rapid IV push',
    assert: (d) => d.nameLower.startsWith('caden ') && d.canonicalActiveKey === 'adenosine',
  },
  {
    label: 'Propofol IV -> propofol injectable',
    query: 'Propofol',
    ctx: 'Propofol IV sedation for cardioversion',
    assert: (d) => d.canonicalActiveKey === 'propofol' && d.routeSubtype === 'injectable',
  },
  {
    label: 'Ketamine IV -> ketamine injectable',
    query: 'Ketamine',
    ctx: 'Ketamine IV induction for RSI',
    assert: (d) => d.canonicalActiveKey === 'ketamine' && d.routeSubtype === 'injectable',
  },
  {
    label: 'Colchicine 0.5mg PO -> colchicine 500 mcg tab (NEVER 1mg or Inflacolch!)',
    query: 'Colchicine',
    ctx: 'Colchicine 0.5mg PO BID × 3 months for pericarditis',
    assert: (d) => d.canonicalActiveKey === 'colchicine' && d.canonicalStrength === '0.5mg' && d.routeSubtype === 'oral_solid',
  },
  {
    label: 'Colchiopo 0.6mg PO -> colchiopo 0.6mg tab',
    query: 'Colchiopo',
    ctx: 'Colchiopo 0.6mg PO OD',
    assert: (d) => d.nameLower.startsWith('colchiopo ') && d.canonicalStrength === '0.6mg',
  },
  {
    label: 'Indomethacin 25mg PO -> indomethacin 25mg caps',
    query: 'Indomethacin',
    ctx: 'Indomethacin 25mg PO TID',
    assert: (d) => d.canonicalActiveKey === 'indomethacin' && d.canonicalStrength === '25mg' && d.routeSubtype === 'oral_solid',
  },
  {
    label: 'Indocid 25mg PO -> indocid 25 mg caps',
    query: 'Indocid',
    ctx: 'Indocid 25mg PO TID',
    assert: (d) => d.nameLower.startsWith('indocid ') && d.canonicalStrength === '25mg' && d.routeSubtype === 'oral_solid',
  },
  {
    label: 'Rivo Micro 320mg PO -> rivo micro 320mg tab',
    query: 'Rivo',
    ctx: 'Rivo Micro 320mg PO q8h',
    assert: (d) => d.nameLower.startsWith('rivo ') && d.canonicalStrength === '320mg' && d.canonicalActiveKey === 'acetylsalicylic acid',
  },
  {
    label: 'Hemokapron 500mg/5ml IV -> hemokapron 500mg/5ml amp',
    query: 'Hemokapron',
    ctx: 'Hemokapron 500mg/5ml IV bolus',
    assert: (d) => d.nameLower.startsWith('hemokapron ') && d.routeSubtype === 'injectable',
  },
  {
    label: 'Mannitol 10% -> mannitol 10% IV infusion',
    query: 'Mannitol 10%',
    ctx: 'Mannitol 10% IV over 20 min',
    assert: (d) => d.canonicalActiveKey === 'mannitol' && d.canonicalStrength === '10%' && d.routeSubtype === 'injectable',
  },
  {
    label: 'Mannitol 20% -> mannitol 20% IV infusion',
    query: 'Mannitol 20%',
    ctx: 'Mannitol 20% IV over 20 min',
    assert: (d) => d.canonicalActiveKey === 'mannitol' && d.canonicalStrength === '20%' && d.routeSubtype === 'injectable',
  },
  {
    label: 'Phenytin 250mg/5ml IV -> phenytin 250mg/5ml amp',
    query: 'Phenytin',
    ctx: 'Phenytin 250mg/5ml IV in Normal Saline',
    assert: (d) => d.nameLower.startsWith('phenytin ') && d.canonicalStrength === '250mg/5ml' && d.routeSubtype === 'injectable',
  },
  {
    label: 'Konakion MM 10mg/ml IV -> konakion mm 10 mg/ml IV/oral amp',
    query: 'Konakion MM',
    ctx: 'Konakion MM 10mg/ml IV slow',
    assert: (d) => d.nameLower.startsWith('konakion mm 10') && d.routeSubtype === 'injectable',
  },
  {
    label: 'Acyclovir 10 mg/kg IV q8h -> registered Acyclovir IV vial (NEVER oral tab!)',
    query: 'Acyclovir',
    ctx: 'Acyclovir 10 mg/kg IV q8h over 1 hour for HSV encephalitis',
    assert: (d) => d.canonicalActiveKey === 'acyclovir' && d.routeSubtype === 'injectable',
  },
  {
    label: 'Supraviran 250mg IV -> supraviran 250mg i.v vial',
    query: 'Supraviran',
    ctx: 'Supraviran 250mg IV vial',
    assert: (d) => d.nameLower.startsWith('supraviran ') && d.canonicalActiveKey === 'acyclovir' && d.routeSubtype === 'injectable',
  },
  {
    label: 'Maxipime 2g IV -> maxipime 2gm vial',
    query: 'Maxipime',
    ctx: 'Maxipime 2g IV q8h for febrile neutropenia',
    assert: (d) => d.nameLower.startsWith('maxipime ') && d.canonicalStrength === '2000mg',
  },
  {
    label: 'Wincef 2g IV -> wincef 2gm vial',
    query: 'Wincef',
    ctx: 'Wincef 2g IV q8h',
    assert: (d) => d.nameLower.startsWith('wincef ') && d.canonicalStrength === '2000mg',
  },
  {
    label: 'Piperacillin-Tazobactam 4.5g IV -> combo 4500mg IV (NEVER plain Pipracil!)',
    query: 'Piperacillin-Tazobactam',
    ctx: 'Piperacillin-Tazobactam 4.5g IV q6h',
    assert: (d) =>
      d.canonicalActiveKey === 'piperacillin+tazobactam' &&
      d.canonicalStrength === '4500mg' &&
      d.routeSubtype === 'injectable',
  },
  {
    label: 'Advoctam 4.5g IV -> advoctam 4.5 gm IV',
    query: 'Advoctam',
    ctx: 'Advoctam 4.5g IV q6h',
    assert: (d) => d.nameLower.startsWith('advoctam ') && d.canonicalActiveKey === 'piperacillin+tazobactam',
  },
  {
    label: 'Meronem 1g IV -> meronem 1 gm i.v. vial',
    query: 'Meronem',
    ctx: 'Meronem 1g IV q8h',
    assert: (d) => d.nameLower.startsWith('meronem ') && d.canonicalStrength === '1000mg' && d.injectableRoute === 'iv_only',
  },
  {
    label: 'Amikin 500mg/2ml IV -> amikin 500mg/2ml vial',
    query: 'Amikin',
    ctx: 'Amikin 500mg/2ml IV q24h',
    assert: (d) => d.nameLower.startsWith('amikin ') && d.canonicalStrength === '500mg/2ml',
  },
  {
    label: 'Averozolid 600mg IV -> averozolid 200mg/100ml 300ml IV infusion',
    query: 'Averozolid',
    ctx: 'Averozolid 600mg IV q12h for NSTI',
    assert: (d) => d.nameLower.startsWith('averozolid ') && d.routeSubtype === 'injectable',
  },
  {
    label: 'Filgrastim 300mcg SC -> filgrastim sedico 300mcg vial',
    query: 'Filgrastim',
    ctx: 'Filgrastim 300mcg SC OD',
    assert: (d) => d.canonicalActiveKey === 'filgrastim' && d.canonicalStrength === '0.3mg' && d.routeSubtype === 'injectable',
  },
  {
    label: 'Filgrastim 5 mcg/kg SC -> adult 300mcg filgrastim (NEVER pediatric 120mcg Nivestim!)',
    query: 'Filgrastim',
    ctx: 'Filgrastim 5 mcg/kg SC OD in high-risk FN',
    assert: (d) =>
      d.canonicalActiveKey === 'filgrastim' &&
      d.canonicalStrength === '0.3mg' &&
      !d.nameLower.includes('120'),
  },
  {
    label: 'Zarzio 30 MIU/0.5ml SC -> zarzio 30 miu/0.5ml',
    query: 'Zarzio',
    ctx: 'Zarzio 30 MIU/0.5ml SC',
    assert: (d) => d.nameLower.startsWith('zarzio 30 miu'),
  },
  {
    label: 'Neupogen 30 MIU SC -> neupogen 30miu/0.5ml',
    query: 'Neupogen',
    ctx: 'Neupogen 30 MIU SC',
    assert: (d) => d.nameLower.startsWith('neupogen '),
  },
  {
    label: 'Clindamycin 600mg IV -> dalacin c 600mg amp (antitoxin for NSTI)',
    query: 'Clindamycin',
    ctx: 'Clindamycin 600mg IV q8h for necrotizing fasciitis',
    assert: (d) => d.canonicalActiveKey === 'clindamycin' && d.routeSubtype === 'injectable',
  },
  {
    label: 'Dalacin C 600mg IV -> dalacin c 600mg i.m./i.v. 4 ml amp',
    query: 'Dalacin C',
    ctx: 'Dalacin C 600mg IV q8h',
    assert: (d) => d.nameLower.startsWith('dalacin c 600mg') && d.routeSubtype === 'injectable',
  },
  {
    label: 'Alfaclindamycin 600mg/4ml IV -> alfaclindamycin 600mg/4ml amp',
    query: 'Alfaclindamycin',
    ctx: 'Alfaclindamycin 600mg/4ml IV q8h',
    assert: (d) => d.nameLower.startsWith('alfaclindamycin 600mg/4ml') && d.routeSubtype === 'injectable',
  },
  {
    label: 'Sigmacortin 500mg IV -> sigmacortin 500mg vial',
    query: 'Sigmacortin',
    ctx: 'Sigmacortin 500mg IV',
    assert: (d) => d.nameLower.startsWith('sigmacortin ') && d.canonicalStrength === '500mg',
  },
  {
    label: 'Chlorpheniramine 10mg IV -> chlorophenalex 10mg/2ml amp',
    query: 'Chlorpheniramine',
    ctx: 'Chlorpheniramine 10mg IV slow for urticarial transfusion reaction',
    assert: (d) =>
      d.nameLower.startsWith('chlorophenalex ') &&
      d.canonicalActiveKey === 'chlorpheniramine' &&
      d.routeSubtype === 'injectable',
  },
  {
    label: 'Chlorophenalex 10mg/2ml IV -> chlorophenalex 10mg/2ml',
    query: 'Chlorophenalex',
    ctx: 'Chlorophenalex 10mg/2ml IV',
    assert: (d) => d.nameLower.startsWith('chlorophenalex ') && d.canonicalStrength === '10mg/2ml',
  },
  {
    label: 'Pirafene 5mg/ml IV -> pirafene 5mg/ml amp',
    query: 'Pirafene',
    ctx: 'Pirafene 5mg/ml IV',
    assert: (d) => d.nameLower.startsWith('pirafene 5mg/ml') && d.routeSubtype === 'injectable',
  },
  {
    label: 'Pheniramine 45.5mg IM -> avil 45.5mg/2ml amp',
    query: 'Pheniramine',
    ctx: 'Pheniramine 45.5mg IM',
    assert: (d) => d.nameLower.startsWith('avil ') && d.canonicalActiveKey === 'pheniramine',
  },
  {
    label: 'Avil 45.5mg/2ml IM -> avil 45.5mg/2ml amp',
    query: 'Avil',
    ctx: 'Avil 45.5mg/2ml IM',
    assert: (d) => d.nameLower.startsWith('avil ') && d.canonicalActiveKey === 'pheniramine',
  },
  {
    label: 'Calcium Chloride 10% IV -> calcium chloride 100mg/ml amp (NEVER Ringer or Ca Gluconate!)',
    query: 'Calcium Chloride',
    ctx: 'Calcium Chloride 10% IV via central line only',
    assert: (d) =>
      d.canonicalActiveKey === 'calcium chloride' &&
      d.canonicalStrength === '100mg/ml' &&
      d.routeSubtype === 'injectable',
  },
];

for (const tc of erGroup1ClickCases) {
  const res = mod.resolveClickedDrug(index, tc.query, tc.ctx);
  check(
    `ER1 Click: ${tc.label}`,
    Boolean(res && tc.assert(res)),
    res
      ? `got id=${res.id} "${res.name}" [str=${res.canonicalStrength}, route=${res.routeSubtype}, inj=${res.injectableRoute}, ak=${res.canonicalActiveKey}, price=${res.price}]`
      : 'got null'
  );
}

// 7C. ER Group 1 Strict Alternatives & Combo Snapping Assertions
const tazocinDrug = mod.resolveClickedDrug(index, 'Tazocin', 'Tazocin 4.5g IV q6h');
const tazocinAlts = tazocinDrug ? mod.getMarketAlternatives(index, tazocinDrug, 20) : [];
check(
  'Combo snap: Tazocin 4.5g alternatives include Piprataz 4/0.5g & NEVER plain Pipracil',
  tazocinAlts.some((a) => a.name.toLowerCase().startsWith('piprataz ')) &&
    tazocinAlts.some((a) => a.name.toLowerCase().startsWith('advoctam ')) &&
    !tazocinAlts.some((a) => a.name.toLowerCase().startsWith('pipracil')),
  `alts=[${tazocinAlts.map((a) => a.name).join(' | ')}]`
);

const pipratazDrug = mod.resolveClickedDrug(index, 'Piprataz', 'Piprataz 4/0.5g IV');
const pipratazAlts = pipratazDrug ? mod.getMarketAlternatives(index, pipratazDrug, 20) : [];
check(
  'Combo snap: Piprataz 4/0.5g alternatives include Tazocin 4.5g',
  pipratazAlts.some((a) => a.name.toLowerCase().startsWith('tazocin ')),
  `alts=[${pipratazAlts.map((a) => a.name).join(' | ')}]`
);

const nimodipineDrug = mod.resolveClickedDrug(index, 'Nimodipine', 'Nimodipine 60mg PO');
const nimodipineAlts = nimodipineDrug ? mod.getMarketAlternatives(index, nimodipineDrug, 20) : [];
check(
  'Nimodipine 30mg PO alternatives include registered Nimo & Futanorm and NEVER illegal-import Nimotop',
  nimodipineAlts.some((a) => a.name.toLowerCase().startsWith('nimo 30')) &&
    nimodipineAlts.some((a) => a.name.toLowerCase().startsWith('futanorm 30')) &&
    !nimodipineAlts.some((a) => a.name.toLowerCase().includes('illegal import')),
  `alts=[${nimodipineAlts.map((a) => a.name).join(' | ')}]`
);

const betalocDrug = mod.resolveClickedDrug(index, 'Metoprolol', 'Metoprolol 100mg PO');
const betalocAlts = betalocDrug ? mod.getMarketAlternatives(index, betalocDrug, 20) : [];
check(
  'Metoprolol tartrate (Betaloc 100mg) keeps succinate ER (SelokenZoc) strictly separate in alternatives',
  betalocAlts.some((a) => a.name.toLowerCase().startsWith('low press 100')) &&
    !betalocAlts.some((a) => a.name.toLowerCase().startsWith('selokenzoc')),
  `alts=[${betalocAlts.map((a) => a.name).join(' | ')}]`
);

const imipenemDrug = mod.resolveClickedDrug(index, 'Imipenem-Cilastatin', 'Imipenem-Cilastatin 500mg IV');
const imipenemAlts = imipenemDrug ? mod.getMarketAlternatives(index, imipenemDrug, 20) : [];
check(
  'Imipenem-Cilastatin 500/500mg IV has >= 5 strict alternatives (Supranem, Bacqure, Spectopenem, etc.)',
  imipenemAlts.length >= 5 && imipenemAlts.some((a) => a.name.toLowerCase().startsWith('supranem ')),
  `count=${imipenemAlts.length}`
);

// 7D. Section 3A Token Presence & Zero-Glossary-Collision Guardrails
const section3ATokens = [
  'Esmolol', 'Brevibloc', 'Labipress', 'Rotalabtal', 'Metopronad',
  'Sodium Nitroprusside', 'Nitroprusside', 'Nipruss', 'Nitriate',
  'Tridil', 'Nitroprinz', 'Nitronal', 'Isoptin', 'Izoptomil', 'Fentanyl', 'Dobutamine',
  'Cardiomep', 'Amiron', 'Cardionorm', 'Ronecard', 'Farcodarone',
  'Magnesium Sulfate', 'Isoproterenol', 'Adenocor', 'Caden', 'Propofol', 'Ketamine',
  'Colchiopo', 'Indomethacin', 'Indocid', 'Rivo',
  'Hemokapron', 'Mannitol 10%', 'Mannitol 20%', 'Phenytin', 'Konakion', 'Konakion MM',
  'Nimodipine', 'Nimotop', 'Futanorm', 'Nimotask', 'Supraviran',
  'Maxipime', 'Wincef', 'Piperacillin-Tazobactam', 'Advoctam', 'Meronem',
  'Imipenem', 'Imipenem-Cilastatin', 'Supranem', 'Amikin', 'Averozolid',
  'Filgrastim', 'Neupogen', 'Zarzio', 'Dalacin C', 'Alfaclindamycin',
  'Protamine', 'Protamine Sulfate', 'Protam',
  'Sigmacortin', 'Chlorpheniramine', 'Chlorophenalex', 'Pirafene', 'Avil', 'Pheniramine', 'Calcium Chloride',
];
const tradeDrugSetLower = new Set(mod.EGYPTIAN_TRADE_DRUGS.map((d) => d.toLowerCase()));
const glossaryTokenSetLower = new Set();
for (const g of mod.BUILTIN_MEDICAL_GLOSSARY) {
  glossaryTokenSetLower.add(g.term.trim().toLowerCase());
  for (const a of g.aliases || []) glossaryTokenSetLower.add(a.trim().toLowerCase());
}

const missingSection3A = section3ATokens.filter((t) => !tradeDrugSetLower.has(t.toLowerCase()));
check(
  'All 67 verified Section 3A Egyptian tokens exist in EGYPTIAN_TRADE_DRUGS',
  missingSection3A.length === 0,
  `missing: ${missingSection3A.join(', ')}`
);

const collidingSection3A = section3ATokens.filter((t) => glossaryTokenSetLower.has(t.toLowerCase()));
check(
  'Zero case-insensitive collisions between new Section 3A tokens and medicalGlossary.ts',
  collidingSection3A.length === 0,
  `collisions: ${collidingSection3A.join(', ')}`
);

check(
  'MgSO4 remains in medicalGlossary.ts (NOT in EGYPTIAN_TRADE_DRUGS) while Magnesium Sulfate is in EGYPTIAN_TRADE_DRUGS',
  glossaryTokenSetLower.has('mgso4') &&
    !tradeDrugSetLower.has('mgso4') &&
    tradeDrugSetLower.has('magnesium sulfate')
);

const forbiddenUnregistered = [
  'procainamide',
  'nicardipine',
  'clevidipine',
  'fosphenytoin',
  'indocin',
  'etomidate',
];
const presentForbidden = forbiddenUnregistered.filter((t) => tradeDrugSetLower.has(t));
check(
  'Unregistered / non-Egyptian tokens are NOT added to EGYPTIAN_TRADE_DRUGS',
  presentForbidden.length === 0,
  `unexpectedly present: ${presentForbidden.join(', ')}`
);

// Part 7b: Clinical-Auditor 4 Repo-Level Fix Regressions
const dabigatranRes = mod.resolveClickedDrug(
  index,
  'Dabigatran',
  'مريض ماشي على Dabigatran وعنده نزيف مخي حاد (rx-136)'
);
check(
  'Dabigatran click resolves to registered dabigatran etexilate (NOT NULL)',
  Boolean(dabigatranRes) && /dabigatran/i.test(dabigatranRes.active),
  `got ${dabigatranRes?.name} (${dabigatranRes?.active})`
);

const ibuClotRes = mod.resolveClickedDrug(
  index,
  'Ibuprofen',
  'ممنوع NSAIDs زي Ibuprofen بعد جلطة القلب الحادة (Post-MI)!'
);
check(
  'Arabic /جل/ word-boundary guard: Ibuprofen near "جلطة القلب" resolves to oral Ibuprofen (NOT ibutop gel!)',
  Boolean(ibuClotRes) && ibuClotRes.routeSubtype === 'oral_solid' && !/gel/i.test(ibuClotRes.name),
  `got ${ibuClotRes?.name} (${ibuClotRes?.routeSubtype})`
);

const acycloRegRes = mod.resolveClickedDrug(
  index,
  'Acyclovir',
  'Acyclovir 10 mg/kg IV q8h من الأمبولات المسجّلة في مصر'
);
check(
  'Arabic /جل/ word-boundary guard: Acyclovir IV near "المسجّلة" resolves to IV vial (NOT topical cream!)',
  Boolean(acycloRegRes) && acycloRegRes.routeSubtype === 'injectable',
  `got ${acycloRegRes?.name} (${acycloRegRes?.routeSubtype})`
);

const bareEpiRes = mod.resolveClickedDrug(
  index,
  'Epinephrine',
  'Epinephrine هو الخط الأول في صدمة الحساسية المفرطة'
);
check(
  'Bare Epinephrine click defaults to standard ER 1mg/ml (NOT 0.25mg/ml 4x weaker trap!)',
  Boolean(bareEpiRes) && bareEpiRes.routeSubtype === 'injectable' && !/0\.25/.test(bareEpiRes.name),
  `got ${bareEpiRes?.name} (${bareEpiRes?.canonicalStrength})`
);

const zarzio30Res = mod.resolveClickedDrug(
  index,
  'Zarzio',
  'Zarzio 30 MIU SC في حالات Febrile Neutropenia عالية الخطورة'
);
check(
  'Zarzio 30 MIU SC matches 30000000iu/0.5ml via IU/mL numerator match (NOT 48 MIU!)',
  Boolean(zarzio30Res) && /30/i.test(zarzio30Res.name) && !/48/.test(zarzio30Res.name),
  `got ${zarzio30Res?.name} (${zarzio30Res?.canonicalStrength})`
);

// ============================================================================
// PART 8: ER Group 2 (rx-162 .. rx-168) Toxicology, Withdrawal & Environmental
//         All 12 Drug-Matcher Bug Fixes, Strict Alternatives & Token Guardrails
// ============================================================================

// 8A. Unit Assertions: Depot IM-Only Guard, Leucovorin Vial Mass, Atropine 0.1%=1mg/ml, Flumazenil /ml
check(
  'Bug 1 unit: Haloprol Decanoas 100mg/ml forces im_only (NEVER both/IV!)',
  mod.extractInjectableRoute('haloprol decanoas 100mg/ml 5 amp', 'هالوبرول ديكانواس 100 مجم / مل 5 امبولات') === 'im_only'
);
check(
  'Bug 1 unit: Haldol Decanoas 50mg/ml forces im_only (NEVER both/IV!)',
  mod.extractInjectableRoute('haldol decanoas 50 mg/ml amp', 'هالدول 50مجم/مل امبول') === 'im_only'
);
check(
  'Bug 1 unit: Haloperidol Retard 100mg/ml forces im_only',
  mod.extractInjectableRoute('haloperidol retard 100mg/ml i.m. amp', 'هالوبيريدول ريتارد 100مجم/مل امبول') === 'im_only'
);
check(
  'Bug 1 unit: SC depot (Eligard SC) remains sc_only',
  mod.extractInjectableRoute('eligard 45mg 6-months depot pd. for sc inj', 'اليجارد 45مجم 6 شهور مخزن للحقن تحت الجلد') === 'sc_only'
);
check(
  'Bug 1 live DB: Haloprol Decanoas (id=20238) & Haldol Decanoas (id=5905) are im_only',
  index.byId.get(20238)?.injectableRoute === 'im_only' &&
    index.byId.get(5905)?.injectableRoute === 'im_only',
  `got 20238=${index.byId.get(20238)?.injectableRoute}, 5905=${index.byId.get(5905)?.injectableRoute}`
);
check(
  'Bug 6 unit: Calcium Folinate 50mg/5ml (300mg) vial extracts total 300mg (NOT 50mg!)',
  mod.extractCanonicalStrength('calcium folinate 50mg/5ml (300mg) vial', '', 'injectable', 'calcium folinate') === '300mg'
);
check(
  'Bug 6 unit: Calcium Folinate Stada 10mg/ml (1g) vial extracts total 1000mg',
  mod.extractCanonicalStrength('calcium folinate stada 10mg/ml (1g) vial', '', 'injectable', 'calcium folinate') === '1000mg'
);
check(
  'Bug 6 unit: Folinobiogen 50mg/5ml & Bendafolin 50mg unify to 50mg',
  mod.extractCanonicalStrength('folinobiogen 50mg/5ml vial', '', 'injectable', 'calcium folinate') === '50mg' &&
    mod.extractCanonicalStrength('bendafolin 50mg soln. for i.m./i.v. inj. or inf', '', 'injectable', 'calcium folinate') === '50mg'
);
check(
  'Bug 6 live DB: All 4 fragmented Leucovorin DB activeKeys unify to calcium folinate',
  index.byId.get(7221)?.canonicalActiveKey === 'calcium folinate' &&
    index.byId.get(15059)?.canonicalActiveKey === 'calcium folinate' &&
    index.byId.get(19281)?.canonicalActiveKey === 'calcium folinate' &&
    index.byId.get(4726)?.canonicalActiveKey === 'calcium folinate',
  `got [${[7221, 15059, 19281, 4726].map((id) => index.byId.get(id)?.canonicalActiveKey).join(', ')}]`
);
check(
  'Bug 9 live DB: Anexate (id=733) canonicalActiveKey === flumazenil (NOT "flumazenil / ml")',
  index.byId.get(733)?.canonicalActiveKey === 'flumazenil',
  `got ${index.byId.get(733)?.canonicalActiveKey}`
);
check(
  'Bug 12 live DB: Atropine Sulphate 0.1% Memphis (id=14591) canonicalStrength === 1mg/ml',
  index.byId.get(14591)?.canonicalStrength === '1mg/ml',
  `got ${index.byId.get(14591)?.canonicalStrength}`
);
check(
  'Bug 12 live DB: Deltrexone (id=3401) unifies to naltrexone & Buscopan (id=15571,15572) unify to hyoscine butylbromide',
  index.byId.get(3401)?.canonicalActiveKey === 'naltrexone' &&
    index.byId.get(15571)?.canonicalActiveKey === 'hyoscine butylbromide' &&
    index.byId.get(15572)?.canonicalActiveKey === 'hyoscine butylbromide',
  `got 3401=${index.byId.get(3401)?.canonicalActiveKey}, 15571=${index.byId.get(15571)?.canonicalActiveKey}, 15572=${index.byId.get(15572)?.canonicalActiveKey}`
);

// 8B. All 12 Bug Fixes + Group 2 ER Drugs/Antidotes Click Resolution Assertions
const erGroup2ClickCases = [
  // Bug 1 (FATAL): Haloperidol must NEVER resolve to depot/decanoas/retard!
  {
    label: 'Bug 1a (FATAL): Haloperidol 2.5mg IV -> halonace 5mg/ml (NEVER decanoas/retard/depot!)',
    query: 'Haloperidol',
    ctx: 'Haloperidol 2.5mg IV adjunct after adequate Benzodiazepines in DT',
    assert: (d) =>
      d.nameLower.startsWith('halonace ') &&
      d.canonicalActiveKey === 'haloperidol' &&
      d.canonicalStrength === '5mg/ml' &&
      d.routeSubtype === 'injectable' &&
      d.injectableRoute !== 'im_only' &&
      !/decanoa|retard|depot/i.test(d.name),
  },
  {
    label: 'Bug 1b (FATAL): Haloperidol 0.5-1mg IV -> halonace 5mg/ml (NEVER depot!)',
    query: 'Haloperidol',
    ctx: 'Elderly delirium: Haloperidol 0.5-1mg IV slow',
    assert: (d) =>
      d.canonicalActiveKey === 'haloperidol' &&
      d.canonicalStrength === '5mg/ml' &&
      d.injectableRoute !== 'im_only' &&
      !/decanoa|retard|depot/i.test(d.name),
  },
  {
    label: 'Bug 1c: Haloperidol 5mg IM -> immediate-release 5mg/ml IM (NEVER depot!)',
    query: 'Haloperidol',
    ctx: 'Acute agitation: Haloperidol 5mg IM',
    assert: (d) =>
      d.canonicalActiveKey === 'haloperidol' &&
      d.canonicalStrength === '5mg/ml' &&
      d.routeSubtype === 'injectable' &&
      !/decanoa|retard|depot/i.test(d.name),
  },
  {
    label: 'Bug 1d: Bare Haloperidol -> immediate-release 5mg/ml (NEVER depot!)',
    query: 'Haloperidol',
    ctx: 'Haloperidol in ER agitation protocol',
    assert: (d) =>
      d.canonicalActiveKey === 'haloperidol' &&
      d.canonicalStrength === '5mg/ml' &&
      !/decanoa|retard|depot/i.test(d.name),
  },
  {
    label: 'Bug 1e: Haloperidol 5mg PO -> halonace 5mg oral tab',
    query: 'Haloperidol',
    ctx: 'Haloperidol 5mg PO BID',
    assert: (d) =>
      d.canonicalActiveKey === 'haloperidol' &&
      d.canonicalStrength === '5mg' &&
      d.routeSubtype === 'oral_solid',
  },
  {
    label: 'Bug 1f: Bare Haloprol -> haloprol 5mg/ml (NEVER haloprol decanoas 100mg/ml!)',
    query: 'Haloprol',
    ctx: 'Haloprol 5mg IM',
    assert: (d) =>
      d.nameLower.startsWith('haloprol 5mg/ml') &&
      !/decanoa/i.test(d.name),
  },
  // Bug 2 (FATAL/HIGH): Dextrose 10%/25%/50% must NEVER resolve to Dextrose + NaCl 0.9% combo!
  {
    label: 'Bug 2a (FATAL/HIGH): Dextrose 10% IV -> plain glucose 10% (NEVER NaCl combo!)',
    query: 'Dextrose 10%',
    ctx: 'HIET dextrose infusion: Dextrose 10% IV',
    assert: (d) =>
      d.canonicalActiveKey === 'glucose' &&
      !d.canonicalActiveKey.includes('+') &&
      !d.nameLower.includes('sodium chloride') &&
      d.canonicalStrength === '10%' &&
      d.routeSubtype === 'injectable',
  },
  {
    label: 'Bug 2b: Dextrose (token) in "Dextrose 10% IV" -> plain glucose 10% (NEVER NaCl combo!)',
    query: 'Dextrose',
    ctx: 'Dextrose 10% IV infusion at 0.5 g/kg/hr',
    assert: (d) =>
      d.canonicalActiveKey === 'glucose' &&
      !d.nameLower.includes('sodium chloride') &&
      d.canonicalStrength === '10%',
  },
  {
    label: 'Bug 2c: Dextrose 25% IV -> plain glucose 25%',
    query: 'Dextrose 25%',
    ctx: 'Hypoglycemia / neuroglycopenia: Dextrose 25% IV bolus',
    assert: (d) =>
      d.canonicalActiveKey === 'glucose' &&
      d.canonicalStrength === '25%' &&
      d.routeSubtype === 'injectable',
  },
  {
    label: 'Bug 2d: Dextrose 50% IV -> plain glucose 50%',
    query: 'Dextrose 50%',
    ctx: 'Central line HIET: Dextrose 50% IV',
    assert: (d) =>
      d.canonicalActiveKey === 'glucose' &&
      d.canonicalStrength === '50%' &&
      d.routeSubtype === 'injectable',
  },
  // Bug 3 (HIGH): Methyl Salicylate must NEVER resolve to methyl folate!
  {
    label: 'Bug 3 (HIGH): Methyl Salicylate -> topical Moov/Rubalgine (NEVER methyl folate!)',
    query: 'Methyl Salicylate',
    ctx: 'تسمم زيوت Methyl Salicylate (Moov / Rubalgine)',
    assert: (d) =>
      d.routeSubtype === 'dermal_topical' &&
      !/folate/i.test(d.name) &&
      d.canonicalActiveKey.includes('methyl salicylate'),
  },
  {
    label: 'Deep Heat (bare) -> deep heat topical spray (methyl salicylate, NOT blank-active patch)',
    query: 'Deep Heat',
    ctx: 'تسمم زيوت موضعية مثل Moov أو Deep Heat أو Algason',
    assert: (d) =>
      d.nameLower.startsWith('deep heat ') &&
      d.canonicalActiveKey.includes('methyl salicylate'),
  },
  // Bug 4 (HIGH): Biperiden 5mg IV, Trihexyphenidyl, Benztropine
  {
    label: 'Bug 4a (HIGH): Biperiden 5mg IV -> Akineton/Kinoprid 5mg/ml amp (NEVER oral 2mg!)',
    query: 'Biperiden',
    ctx: 'Acute dystonia: Biperiden 5mg IV slow',
    assert: (d) =>
      d.canonicalActiveKey === 'biperiden' &&
      d.canonicalStrength === '5mg/ml' &&
      d.routeSubtype === 'injectable',
  },
  {
    label: 'Bug 4b: Biperiden 2mg PO -> oral 2mg tablet',
    query: 'Biperiden',
    ctx: 'Biperiden 2mg PO BID',
    assert: (d) =>
      d.canonicalActiveKey === 'biperiden' &&
      d.canonicalStrength === '2mg' &&
      d.routeSubtype === 'oral_solid',
  },
  {
    label: 'Bug 4c (HIGH): Trihexyphenidyl 5mg -> Parkinol/Trixy 5mg (NEVER null!)',
    query: 'Trihexyphenidyl',
    ctx: 'Anticholinergic abuse: Trihexyphenidyl 5mg PO',
    assert: (d) =>
      d.canonicalActiveKey === 'trihexyphenidyl' &&
      d.canonicalStrength === '5mg' &&
      d.routeSubtype === 'oral_solid',
  },
  {
    label: 'Bug 4d (HIGH): Benztropine 2mg -> Cogentin 2mg (NEVER null!)',
    query: 'Benztropine',
    ctx: 'Benztropine 2mg PO',
    assert: (d) =>
      d.canonicalActiveKey === 'benztropine' &&
      d.canonicalStrength === '2mg' &&
      d.routeSubtype === 'oral_solid',
  },
  {
    label: 'Bug 4e: Benztropine 1mg IV -> Cogetropine mesylate 1mg/ml amp',
    query: 'Benztropine',
    ctx: 'Benztropine 1mg IV/IM',
    assert: (d) =>
      d.canonicalActiveKey === 'benztropine' &&
      d.canonicalStrength === '1mg/ml' &&
      d.routeSubtype === 'injectable',
  },
  // Bug 5 (HIGH): Phenobarbital 40mg/ml IM -> Sominaletta IM (NEVER oral 30mg!)
  {
    label: 'Bug 5a (HIGH): Phenobarbital 40mg/ml IM -> sominaletta 40mg/ml i.m. amp (NEVER oral!)',
    query: 'Phenobarbital',
    ctx: 'Phenobarbital 40mg/ml IM (Sominaletta IM-only in Egypt retail)',
    assert: (d) =>
      d.nameLower.startsWith('sominaletta ') &&
      d.canonicalActiveKey === 'phenobarbital' &&
      d.canonicalStrength === '40mg/ml' &&
      d.routeSubtype === 'injectable' &&
      d.injectableRoute === 'im_only',
  },
  {
    label: 'Bug 5b: Phenobarbital 60mg PO -> phenobarbitone/sominal 60mg tab',
    query: 'Phenobarbital',
    ctx: 'Phenobarbital 60mg PO',
    assert: (d) =>
      d.canonicalActiveKey === 'phenobarbital' &&
      d.canonicalStrength === '60mg' &&
      d.routeSubtype === 'oral_solid',
  },
  // Bug 6 (HIGH): Leucovorin / Calcium Folinate / Folinic Acid 50mg IV
  {
    label: 'Bug 6a (HIGH): Leucovorin 50mg IV -> 50mg IV vial (NEVER 100mg or 300mg!)',
    query: 'Leucovorin',
    ctx: 'Methanol cofactor: Leucovorin 50mg IV q6h',
    assert: (d) =>
      d.canonicalActiveKey === 'calcium folinate' &&
      d.canonicalStrength === '50mg' &&
      d.routeSubtype === 'injectable',
  },
  {
    label: 'Bug 6b (HIGH): Folinic Acid 50mg IV -> 50mg IV vial (NEVER null!)',
    query: 'Folinic Acid',
    ctx: 'Folinic Acid 50mg IV q6h for Methanol toxicity',
    assert: (d) =>
      d.canonicalActiveKey === 'calcium folinate' &&
      d.canonicalStrength === '50mg' &&
      d.routeSubtype === 'injectable',
  },
  {
    label: 'Bug 6c: Calcium Folinate 50mg IV -> 50mg IV vial',
    query: 'Calcium Folinate',
    ctx: 'Calcium Folinate 50mg IV q6h',
    assert: (d) =>
      d.canonicalActiveKey === 'calcium folinate' &&
      d.canonicalStrength === '50mg' &&
      d.routeSubtype === 'injectable',
  },
  {
    label: 'Bug 6d: Leucovorin 100mg IV -> 100mg IV vial (explicit 100mg overrides 50mg default)',
    query: 'Leucovorin',
    ctx: 'Leucovorin 100mg IV vial',
    assert: (d) =>
      d.canonicalActiveKey === 'calcium folinate' &&
      d.canonicalStrength === '100mg' &&
      d.routeSubtype === 'injectable',
  },
  // Bug 7 (HIGH): Bare Sodium Bicarbonate / NaHCO3 -> 8.4% IV (explicit 4.2%/5%/PO still override!)
  {
    label: 'Bug 7a (HIGH): Bare Sodium Bicarbonate -> 8.4% IV (NEVER 5%!)',
    query: 'Sodium Bicarbonate',
    ctx: 'TCA QRS > 100ms: Sodium Bicarbonate 1-2 mEq/kg IV bolus',
    assert: (d) =>
      d.canonicalActiveKey === 'sodium bicarbonate' &&
      d.canonicalStrength === '8.4%' &&
      d.routeSubtype === 'injectable',
  },
  {
    label: 'Bug 7b (HIGH): Bare NaHCO3 -> 8.4% IV (NEVER oral 500mg or 5%!)',
    query: 'NaHCO3',
    ctx: 'NaHCO3 1-2 mEq/kg IV bolus',
    assert: (d) =>
      d.canonicalActiveKey === 'sodium bicarbonate' &&
      d.canonicalStrength === '8.4%' &&
      d.routeSubtype === 'injectable',
  },
  {
    label: 'Bug 7c: Explicit Sodium Bicarbonate 4.2% IV -> 4.2% Pharco B vial',
    query: 'Sodium Bicarbonate 4.2%',
    ctx: 'Pediatric Sodium Bicarbonate 4.2% IV (0.5 mEq/ml)',
    assert: (d) =>
      d.canonicalActiveKey === 'sodium bicarbonate' &&
      d.canonicalStrength === '4.2%' &&
      d.routeSubtype === 'injectable',
  },
  {
    label: 'Bug 7d: Explicit NaHCO3 500mg PO -> oral capsule',
    query: 'NaHCO3',
    ctx: 'CKD acidosis: NaHCO3 500mg PO TID',
    assert: (d) =>
      d.canonicalActiveKey === 'sodium bicarbonate' &&
      d.canonicalStrength === '500mg' &&
      d.routeSubtype === 'oral_solid',
  },
  // Bug 8 (HIGH): Lipid Emulsion / Intralipid / Lipofundin / Smoflipid -> 20% IV (NEVER 10% or TPN!)
  {
    label: 'Bug 8a (HIGH): Bare Lipid Emulsion -> Intralipid 20% IV (NEVER null, 10%, or Kabiven TPN!)',
    query: 'Lipid Emulsion',
    ctx: 'Refractory TCA arrest: Lipid Emulsion 1.5 ml/kg IV bolus',
    assert: (d) =>
      d.nameLower.startsWith('intralipid ') &&
      d.canonicalStrength === '20%' &&
      d.routeSubtype === 'injectable' &&
      !/kabiven/i.test(d.name),
  },
  {
    label: 'Bug 8b: Lipid Emulsion 20% -> Intralipid 20% IV',
    query: 'Lipid Emulsion 20%',
    ctx: 'Lipid Emulsion 20% IV rescue',
    assert: (d) =>
      d.canonicalStrength === '20%' &&
      d.routeSubtype === 'injectable' &&
      !/kabiven/i.test(d.name),
  },
  {
    label: 'Bug 8c (HIGH): Bare Intralipid -> 20% IV (NEVER 10%!)',
    query: 'Intralipid',
    ctx: 'Intralipid 1.5 ml/kg IV bolus',
    assert: (d) =>
      d.nameLower.startsWith('intralipid ') &&
      d.canonicalStrength === '20%' &&
      d.routeSubtype === 'injectable',
  },
  {
    label: 'Bug 8d: Explicit Intralipid 10% -> 10% overrides default',
    query: 'Intralipid',
    ctx: 'Avoid Intralipid 10% (half strength!)',
    assert: (d) => d.nameLower.startsWith('intralipid ') && d.canonicalStrength === '10%',
  },
  {
    label: 'Bug 8e (HIGH): Bare Lipofundin -> 20% IV (NEVER 10%!)',
    query: 'Lipofundin',
    ctx: 'Lipofundin IV rescue',
    assert: (d) =>
      d.nameLower.startsWith('lipofundin ') &&
      d.canonicalStrength === '20%' &&
      d.routeSubtype === 'injectable',
  },
  {
    label: 'Bug 8f: Smoflipid -> Smoflipid 20% IV (NEVER SmofKabiven TPN!)',
    query: 'Smoflipid',
    ctx: 'Smoflipid 20% IV',
    assert: (d) =>
      d.nameLower.startsWith('smoflipid ') &&
      d.canonicalStrength === '20%' &&
      d.routeSubtype === 'injectable' &&
      !/kabiven/i.test(d.name),
  },
  // Bug 9 (MED): Flumazenil / Anexate
  {
    label: 'Bug 9a (MED): Anexate 0.5mg/5ml IV -> unified flumazenil active',
    query: 'Anexate',
    ctx: 'Anexate 0.5mg/5ml IV (0.2mg = 2ml)',
    assert: (d) =>
      d.nameLower.startsWith('anexate ') &&
      d.canonicalActiveKey === 'flumazenil' &&
      d.canonicalStrength === '0.5mg/5ml' &&
      d.routeSubtype === 'injectable',
  },
  {
    label: 'Bug 9b: Flumazenil 0.2mg IV -> 0.5mg/5ml IV amp',
    query: 'Flumazenil',
    ctx: 'Flumazenil 0.2mg IV over 30s',
    assert: (d) =>
      d.canonicalActiveKey === 'flumazenil' &&
      d.canonicalStrength === '0.5mg/5ml' &&
      d.routeSubtype === 'injectable',
  },
  // Bug 10 (MED): Anafranil, Regular Insulin, Macrogol
  {
    label: 'Bug 10a (MED): Anafranil 25mg -> anafronil 25mg (clomipramine; NEVER null!)',
    query: 'Anafranil',
    ctx: 'TCA overdose: Anafranil 25mg tabs',
    assert: (d) =>
      d.nameLower.startsWith('anafronil ') &&
      d.canonicalActiveKey === 'clomipramine' &&
      d.canonicalStrength === '25mg',
  },
  {
    label: 'Bug 10b: Anafranil SR 75mg -> anafronil sr 75mg',
    query: 'Anafranil',
    ctx: 'Anafranil SR 75mg delayed toxicity',
    assert: (d) =>
      d.nameLower.startsWith('anafronil sr ') &&
      d.canonicalActiveKey === 'clomipramine' &&
      d.canonicalStrength === '75mg',
  },
  {
    label: 'Bug 10c (MED): Regular Insulin -> Actrapid/Human R 100 IU/ml IV (NEVER null!)',
    query: 'Regular Insulin',
    ctx: 'HIET: Regular Insulin 1 U/kg IV bolus then 0.5-1 U/kg/hr',
    assert: (d) =>
      d.canonicalActiveKey === 'insulin neutral human' &&
      d.canonicalStrength === '100iu/ml' &&
      d.routeSubtype === 'injectable',
  },
  {
    label: 'Bug 10d (MED): Macrogol -> Fortrans/Movicol oral sachet (NEVER null!)',
    query: 'Macrogol',
    ctx: 'Whole-bowel irrigation: Macrogol 1.5-2 L/hr',
    assert: (d) =>
      (d.nameLower.startsWith('fortrans') || d.nameLower.startsWith('movicol')) &&
      d.routeSubtype === 'oral_sachet',
  },
  // Bug 11 (MED): B-Com, Becozyme, Betolvex
  {
    label: 'Bug 11a (MED): B-Com IM/IV -> b-com i.m./i.v. 6 amp (NEVER null!)',
    query: 'B-Com',
    ctx: 'B-Com IM/IV ampoule',
    assert: (d) =>
      d.nameLower.startsWith('b-com i.m./i.v.') &&
      d.routeSubtype === 'injectable',
  },
  {
    label: 'Bug 11b: Becozyme -> becozyme i.m./i.v. 12 amp',
    query: 'Becozyme',
    ctx: 'Becozyme IM/IV (low B1)',
    assert: (d) =>
      d.nameLower.startsWith('becozyme i.m./i.v.') &&
      d.routeSubtype === 'injectable',
  },
  {
    label: 'Bug 11c: Betolvex -> betolvex 1mg/ml cyanocobalamine amp (NOT multivitamin tab!)',
    query: 'Betolvex',
    ctx: 'Betolvex is pure B12 with ZERO Thiamine',
    assert: (d) =>
      d.nameLower.startsWith('betolvex 1mg/ml') &&
      d.canonicalActiveKey === 'cyanocobalamine' &&
      d.routeSubtype === 'injectable',
  },
  // Bug 12 (MED): Naltrexone, Hyoscine, Atropine 0.1%, Lofexidine
  {
    label: 'Bug 12a: Naltrexone 50mg -> deltrexone/morfblock/revia 50mg (ak=naltrexone)',
    query: 'Naltrexone',
    ctx: 'NEVER give Naltrexone 50mg in acute opioid withdrawal',
    assert: (d) =>
      d.canonicalActiveKey === 'naltrexone' &&
      d.canonicalStrength === '50mg' &&
      d.routeSubtype === 'oral_solid',
  },
  {
    label: 'Bug 12b: Hyoscine 10mg PO -> Buscopan 10mg (ak=hyoscine butylbromide)',
    query: 'Hyoscine',
    ctx: 'Abdominal cramps: Hyoscine 10mg PO',
    assert: (d) =>
      d.canonicalActiveKey === 'hyoscine butylbromide' &&
      d.canonicalStrength === '10mg' &&
      d.routeSubtype === 'oral_solid',
  },
  {
    label: 'Bug 12c: Atropine 0.1% IV -> unified 1mg/ml injectable',
    query: 'Atropine',
    ctx: 'Symptomatic bradycardia: Atropine 1mg IV',
    assert: (d) =>
      d.canonicalActiveKey === 'atropine sulfate' &&
      d.canonicalStrength === '1mg/ml' &&
      d.routeSubtype === 'injectable',
  },
  {
    label: 'Bug 12d: Lofexidine 0.2mg -> Detoxydine/Hopdetox 0.2mg (Egypt registered!)',
    query: 'Lofexidine',
    ctx: 'Opioid withdrawal autonomic storm: Lofexidine 0.2mg PO',
    assert: (d) =>
      (d.nameLower.startsWith('detoxydine ') || d.nameLower.startsWith('hopdetox ')) &&
      d.canonicalActiveKey === 'lofexidine' &&
      d.canonicalStrength === '0.2mg',
  },
  // Key Group 2 ER Drugs & Antidotes End-to-End Click Checks
  {
    label: 'Group 2: GlucaGen 1mg/ml IV -> glucagen 1mg/ml vial',
    query: 'GlucaGen',
    ctx: 'BB overdose: GlucaGen 3-5mg IV bolus',
    assert: (d) => d.nameLower.startsWith('glucagen ') && d.canonicalActiveKey === 'glucagon',
  },
  {
    label: 'Group 2: Dopamine 200mg/5ml IV -> dopamine IV amp',
    query: 'Dopamine',
    ctx: 'Dopamine 200mg/5ml IV infusion',
    assert: (d) => d.canonicalActiveKey === 'dopamine' && d.routeSubtype === 'injectable',
  },
  {
    label: 'Group 2: Fortrans WBI -> fortrans 4 sachets',
    query: 'Fortrans',
    ctx: 'WBI for SR CCB: Fortrans 1.5-2 L/hr',
    assert: (d) => d.nameLower.startsWith('fortrans ') && d.routeSubtype === 'oral_sachet',
  },
  {
    label: 'Group 2: Isoptin Retard 240mg -> isoptin retard 240mg',
    query: 'Isoptin Retard',
    ctx: 'SR Verapamil OD: Isoptin Retard 240mg',
    assert: (d) => d.nameLower.startsWith('isoptin retard') && d.canonicalStrength === '240mg',
  },
  {
    label: 'Group 2: Sotalol 80mg -> Betasotal/Betacor 80mg',
    query: 'Sotalol',
    ctx: 'Sotalol 80mg QTc/TdP overdose',
    assert: (d) => d.canonicalActiveKey === 'sotalol' && d.canonicalStrength === '80mg',
  },
  {
    label: 'Group 2: Acetazolamide / Cidamex -> 250mg oral tab',
    query: 'Acetazolamide',
    ctx: 'STRICTLY BANNED in salicylate toxicity: Acetazolamide 250mg',
    assert: (d) => d.canonicalActiveKey === 'acetazolamide' && d.canonicalStrength === '250mg',
  },
  {
    label: 'Group 2: Rivastigmine / Exelon -> oral caps',
    query: 'Rivastigmine',
    ctx: 'Specialist backup: Rivastigmine 3mg PO',
    assert: (d) => d.canonicalActiveKey === 'rivastigmine' && d.routeSubtype === 'oral_solid',
  },
  {
    label: 'Group 2: Activated Charcoal -> pure charcoal (NEVER Eucarbon!)',
    query: 'Activated Charcoal',
    ctx: 'Activated Charcoal 1 g/kg max 50g PO/NG',
    assert: (d) =>
      d.canonicalActiveKey === 'activated charcoal' &&
      !d.nameLower.includes('eucarbon'),
  },
  {
    label: 'Group 2: Dexmedetomidine IV -> Precedex / Medrelaxmidine IV',
    query: 'Dexmedetomidine',
    ctx: 'Refractory ICU DT adjunct: Dexmedetomidine IV infusion',
    assert: (d) => d.canonicalActiveKey === 'dexmedetomidine' && d.routeSubtype === 'injectable',
  },
  {
    label: 'Group 2: Apo-Lorazepam 2mg PO -> apo-lorazepam 2mg tab',
    query: 'Apo-Lorazepam',
    ctx: 'Cirrhotic alcohol withdrawal: Apo-Lorazepam 2mg PO',
    assert: (d) => d.nameLower.startsWith('apo-lorazepam ') && d.canonicalStrength === '2mg',
  },
  {
    label: 'Group 2: Tetagam P 250 IU IM -> tetagam p 250 i.u./ml',
    query: 'Tetagam P',
    ctx: 'Electrical burn tetanus prophylaxis: Tetagam P 250 IU IM',
    assert: (d) => d.nameLower.startsWith('tetagam p ') && d.routeSubtype === 'injectable',
  },
  {
    label: 'Group 2: Dermazin 1% -> silver sulfadiazine 1% cream',
    query: 'Dermazin',
    ctx: 'Do NOT apply Dermazin 1% before burn-center transfer',
    assert: (d) =>
      d.nameLower.startsWith('dermazin ') &&
      d.canonicalActiveKey === 'silver sulfadiazine' &&
      d.canonicalStrength === '1%',
  },
];

for (const tc of erGroup2ClickCases) {
  const res = mod.resolveClickedDrug(index, tc.query, tc.ctx);
  check(
    `ER2 Click: ${tc.label}`,
    Boolean(res && tc.assert(res)),
    res
      ? `got id=${res.id} "${res.name}" [str=${res.canonicalStrength}, route=${res.routeSubtype}, inj=${res.injectableRoute}, ak=${res.canonicalActiveKey}, price=${res.price}]`
      : 'got null'
  );
}

// 8C. ER Group 2 Strict Alternatives Verification (ALL 4 invariants!)
const erGroup2AltChecks = [
  {
    label: 'Bug 9: Anexate 0.5mg/5ml IV links to ALL 4 cheaper Egyptian Flumazenil brands',
    query: 'Anexate',
    ctx: 'Anexate 0.5mg/5ml IV',
    assertAlts: (drug, alts) =>
      alts.length === 4 &&
      alts.some((a) => a.name.toLowerCase().startsWith('benzovieri ')) &&
      alts.some((a) => a.name.toLowerCase().startsWith('anexnil ')) &&
      alts.some((a) => a.name.toLowerCase().startsWith('flumazenil inresa ')) &&
      alts.some((a) => a.name.toLowerCase().startsWith('rotamazenil ')),
  },
  {
    label: 'Bug 6: Leucovorin 50mg IV has 5 true 50mg alternatives and NEVER includes 300mg/100mg/1g vials',
    query: 'Leucovorin',
    ctx: 'Leucovorin 50mg IV q6h',
    assertAlts: (drug, alts) =>
      alts.length >= 5 &&
      alts.some((a) => a.name.toLowerCase().startsWith('folinobiogen 50mg')) &&
      alts.some((a) => a.name.toLowerCase().startsWith('bendafolin 50mg')) &&
      alts.some((a) => a.name.toLowerCase().startsWith('calcifolinon 50')) &&
      !alts.some((a) => /\(300mg\)|100mg|300mg|500mg|1g/i.test(a.name)),
  },
  {
    label: 'Bug 6: Leucovorin 100mg IV links to 3 true 100mg vials (NEVER 50mg/200mg/500mg/1g!)',
    query: 'Leucovorin',
    ctx: 'Leucovorin 100mg IV',
    assertAlts: (drug, alts) =>
      alts.length === 3 &&
      alts.some((a) => a.name.toLowerCase().startsWith('folinobiogen 100mg')) &&
      alts.some((a) => a.name.toLowerCase().includes('(100mg)')) &&
      !alts.some((a) => /50mg|200mg|300mg|500mg|1g/i.test(a.name)),
  },
  {
    label: 'Bug 1: Haloperidol 2.5mg IV (Halonace 5mg/ml) alternatives NEVER include decanoas/retard/peridol 100mg',
    query: 'Haloperidol',
    ctx: 'Haloperidol 2.5mg IV',
    assertAlts: (drug, alts) =>
      alts.length === 2 &&
      !alts.some((a) => /decanoa|retard|depot|\bperidol\b|100mg|50mg/i.test(a.name)),
  },
  {
    label: 'Bug 4: Biperiden 5mg IV (Akineton 5mg/ml) links to Kinoprid 5mg/ml',
    query: 'Biperiden',
    ctx: 'Biperiden 5mg IV',
    assertAlts: (drug, alts) =>
      alts.length === 1 && alts.some((a) => a.name.toLowerCase().startsWith('kinoprid 5mg/ml')),
  },
  {
    label: 'Bug 4: Trihexyphenidyl 5mg (Trixy 5mg) links to Parkinol 5mg',
    query: 'Trihexyphenidyl',
    ctx: 'Trihexyphenidyl 5mg PO',
    assertAlts: (drug, alts) =>
      alts.length === 1 && alts.some((a) => a.name.toLowerCase().startsWith('parkinol 5mg')),
  },
  {
    label: 'Bug 12: Deltrexone 50mg links to Morfblock, Revia & Anarcol (all naltrexone 50mg)',
    query: 'Deltrexone',
    ctx: 'Deltrexone 50mg PO',
    assertAlts: (drug, alts) =>
      alts.length >= 4 &&
      alts.some((a) => a.name.toLowerCase().startsWith('morfblock ')) &&
      alts.some((a) => a.name.toLowerCase().startsWith('revia ')) &&
      alts.some((a) => a.name.toLowerCase().startsWith('anarcol ')),
  },
  {
    label: 'Bug 12: Buscopan 20mg/ml IV links to >= 6 Egyptian hyoscine butylbromide 20mg/ml amps',
    query: 'Buscopan',
    ctx: 'Buscopan 20mg/ml IV',
    assertAlts: (drug, alts) =>
      alts.length >= 6 &&
      alts.some((a) => a.name.toLowerCase().startsWith('butacid 20mg/ml')) &&
      alts.some((a) => a.name.toLowerCase().startsWith('spasmocin 20mg/ml')),
  },
  {
    label: 'Bug 12: Atropine 0.1% Memphis links to ALL 3 other Egyptian 1mg/ml Atropine amps',
    query: 'Atropine',
    ctx: 'Atropine 0.1% IV',
    assertAlts: (drug, alts) =>
      alts.length === 3 &&
      alts.every((a) => a.name.toLowerCase().includes('1mg/ml')),
  },
  {
    label: 'Bug 12: Lofexidine 0.2mg (Detoxydine) links to Hopdetox 0.2mg',
    query: 'Lofexidine',
    ctx: 'Lofexidine 0.2mg PO',
    assertAlts: (drug, alts) =>
      alts.length === 1 && alts.some((a) => a.name.toLowerCase().startsWith('hopdetox 0.2')),
  },
];

for (const ac of erGroup2AltChecks) {
  const drug = mod.resolveClickedDrug(index, ac.query, ac.ctx);
  check(`ER2 Alt target resolves: ${ac.label}`, Boolean(drug), `resolved=${drug?.name}`);
  if (!drug) continue;
  const alts = mod.getMarketAlternatives(index, drug, 25);
  check(
    `ER2 Alt assertion: ${ac.label}`,
    ac.assertAlts(drug, alts),
    `count=${alts.length}, alts=[${alts.map((a) => a.name).join(' | ')}]`
  );
  for (const alt of alts) {
    const altDrug = index.byId.get(alt.marketId);
    check(
      `ER2 Alt strict invariants (${drug.name} -> ${alt.name})`,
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

// 8D. Group 2 Section 3A Token Presence, Non-Null Resolution & Zero-Glossary-Collision Guardrails
const group2Section3ATokens = [
  'Clomipramine', 'Anafranil', 'Anafronil', 'Anapramine', 'Supranil', 'Imipramine', 'Tofranil', 'Prothiaden',
  'NaHCO3', 'Sodium Bicarbonate 8.4%', 'Sodium Bicarbonate 4.2%', 'Activated Charcoal', 'Eucarbon',
  'Neuril', 'Epival', 'Valpam', 'Midathetic', 'Lipid Emulsion', 'Lipid Emulsion 20%', 'Intralipid',
  'Smoflipid', 'Lipofundin', 'Norepisunny',
  'Regular Insulin', 'Insulinagypt R', 'Insuman Rapid', 'GlucaGen', 'Dopamine', 'Dopasunny',
  'Macrogol', 'Fortrans', 'Moviprep', 'Prepawest', 'Isoptin Retard', 'Altiazem', 'Telzim',
  'Sotalol', 'Betacor', 'Betasotal', 'Dextrose 10%', 'Dextrose 25%', 'Dextrose 50%', 'Calcionate', 'Cal-D B12',
  'Ecoprin', 'Aspirin Protect', 'Moov', 'Deep Heat', 'Algason', 'Rubalgine', 'Radian',
  'Acetazolamide', 'Cidamex', 'Diamox',
  'Leucovorin', 'Calcium Folinate', 'Folinic Acid', 'Folinobiogen', 'Calcifolinon', 'Folic Acid',
  'Becozyme', 'Becorenz', 'B-Com', 'Soluvit N', 'Neurobion', 'Tri-B', 'Betolvex',
  'Flumazenil', 'Anexate', 'Benzovieri', 'Anexnil', 'Rotamazenil', 'Rivastigmine', 'Exelon',
  'Neostigmine', 'Epistigmin', 'Trihexyphenidyl', 'Parkinol', 'Trixy', 'Benztropine', 'Cogentin',
  'Akineton', 'Kinoprid', 'Allergyl', 'Sultan', 'Nerhacomine', 'Seroquel', 'Zyprexa',
  'Valinil', 'Farcozepam', 'Apo-Lorazepam', 'Librax', 'Phenobarbital', 'Sominaletta',
  'Lofexidine', 'Detoxydine', 'Hopdetox', 'Naltrexone', 'Deltrexone', 'Revia', 'Morfblock',
  'Xeropium', 'Loperasin', 'Lopodium', 'Halonace', 'Haloprol', 'Dexmedetomidine', 'Precedex',
  'Medrelaxmidine', 'Rivotril', 'Amotril', 'Xanax', 'Calmepam', 'Lexotanil', 'Tamol', 'Contramal', 'Amadol',
  'Tetagam P', 'Tetagam', 'Dermazin', 'Burnazin', 'Sulphargin',
];

const missingGroup2Tokens = group2Section3ATokens.filter((t) => !tradeDrugSetLower.has(t.toLowerCase()));
check(
  'All 122 verified Group 2 Section 3A Egyptian tokens exist in EGYPTIAN_TRADE_DRUGS',
  missingGroup2Tokens.length === 0,
  `missing: ${missingGroup2Tokens.join(', ')}`
);

const nullGroup2Tokens = group2Section3ATokens.filter((t) => !mod.resolveClickedDrug(index, t, t));
check(
  'All 122 Group 2 Section 3A tokens resolve to a live registered Egyptian SKU (0 NULLs)',
  nullGroup2Tokens.length === 0,
  `null tokens: ${nullGroup2Tokens.join(', ')}`
);

const collidingGroup2Tokens = group2Section3ATokens.filter((t) => glossaryTokenSetLower.has(t.toLowerCase()));
check(
  'Zero case-insensitive collisions between Group 2 Section 3A tokens and medicalGlossary.ts',
  collidingGroup2Tokens.length === 0,
  `collisions: ${collidingGroup2Tokens.join(', ')}`
);

const forbiddenGroup2Unregistered = [
  'fomepizole',
  'ethanol',
  'physostigmine',
  'methylene blue',
  'clonidine',
  'catapres',
  'buprenorphine',
  'methadone',
  'chlordiazepoxide',
  'promethazine',
  'thiamine',
  'pyridoxine',
  'ativan',
  'tetavax',
  'vacontil',
  'librium',
  'methyl salicylate',
];
const presentForbiddenGroup2 = forbiddenGroup2Unregistered.filter((t) => tradeDrugSetLower.has(t));
check(
  'Zero unregistered 0-SKU Group 2 tokens added to EGYPTIAN_TRADE_DRUGS',
  presentForbiddenGroup2.length === 0,
  `unexpectedly present: ${presentForbiddenGroup2.join(', ')}`
);

// 8E. Auditor-G2 App-Wide Protection Regressions (EN Comma Isolation + Empty-Active Patch Penalty)
const intralipidCommaRes = mod.resolveClickedDrug(
  index,
  'Intralipid',
  'Intralipid 20% (500mL), Smoflipid 20% (100/250/500mL)'
);
check(
  'EN comma isolation: Intralipid in "Intralipid 20% (500mL), Smoflipid 20% (100/250/500mL)" -> intralipid 20% (NEVER 10%!)',
  Boolean(intralipidCommaRes) &&
    intralipidCommaRes.nameLower.startsWith('intralipid ') &&
    intralipidCommaRes.canonicalStrength === '20%',
  `got ${intralipidCommaRes?.name} (${intralipidCommaRes?.canonicalStrength})`
);

const benztropineCommaRes = mod.resolveClickedDrug(
  index,
  'Benztropine',
  'Anticholinergic culprits: Benztropine, Biperiden 5mg IV'
);
check(
  'EN comma isolation: Benztropine before ", Biperiden 5mg IV" -> oral cogentin 2mg (does NOT bleed IV route!)',
  Boolean(benztropineCommaRes) &&
    benztropineCommaRes.canonicalActiveKey === 'benztropine' &&
    benztropineCommaRes.routeSubtype === 'oral_solid',
  `got ${benztropineCommaRes?.name} (${benztropineCommaRes?.routeSubtype})`
);

const vitDCommaNumRes = mod.resolveClickedDrug(
  index,
  'Cholecalciferol',
  'Vitamin D deficiency: Cholecalciferol 50,000 IU PO weekly'
);
check(
  'EN comma number preservation: "50,000 IU" stays intact and matches 50000iu (NOT split on comma!)',
  Boolean(vitDCommaNumRes) &&
    vitDCommaNumRes.routeSubtype === 'oral_solid' &&
    vitDCommaNumRes.canonicalStrength === '50000iu' &&
    /cholecalciferol|vitamin d3/i.test(vitDCommaNumRes.active),
  `got ${vitDCommaNumRes?.name} (${vitDCommaNumRes?.canonicalStrength}, ak=${vitDCommaNumRes?.canonicalActiveKey})`
);

const bareMeboRes = mod.resolveClickedDrug(
  index,
  'Mebo',
  'Do NOT apply Dermazin or Mebo before burn-center transfer'
);
check(
  'Empty-active guard: bare Mebo -> mebo 0.25% oint (beta-sitosterol, NEVER blank-active cooling patches!)',
  Boolean(bareMeboRes) &&
    bareMeboRes.nameLower.startsWith('mebo 0.25%') &&
    bareMeboRes.canonicalActiveKey === 'beta-sitosterol',
  `got ${bareMeboRes?.name} (ak=${bareMeboRes?.canonicalActiveKey})`
);

const bareMoovRes = mod.resolveClickedDrug(
  index,
  'Moov',
  'Pediatric methyl salicylate risk: Moov / Algason / Rubalgine'
);
check(
  'Empty-active guard: bare Moov -> moov massage cream 40 gm (methyl salicylate, NEVER blank-active rutex!)',
  Boolean(bareMoovRes) &&
    bareMoovRes.nameLower.startsWith('moov massage cream') &&
    bareMoovRes.canonicalActiveKey.includes('methyl salicylate'),
  `got ${bareMoovRes?.name} (ak=${bareMoovRes?.canonicalActiveKey})`
);

// ============================================================================
// PART 9: ER Group 3 (rx-169 .. rx-177) Specialty ER Protocols
//         All 12 Drug-Matcher Bug Fixes, Strict Alternatives & 133 Token Guardrails
// ============================================================================

// 9A. Unit & Live-DB Assertions: Bugs #3, #6, #9, #10, #11
check(
  'G3 Bug 3 unit: Depo-Medrol, Depo-Pen, Elbaclopex Depo & M.P.A force im_only',
  mod.extractInjectableRoute('depo-medrol 40mg/ml vial', 'ديبو-ميدرول 40مجم 1 فيال') === 'im_only' &&
    mod.extractInjectableRoute('depo-pen 1.2 miu vial', 'ديبو بين 1.2 مليون وحدة دولية فيال') === 'im_only' &&
    mod.extractInjectableRoute('elbaclopex depo 200 mg 10 amp', 'الباكلوبكس ديبو 200 مجم 10 امبول') === 'im_only' &&
    mod.extractInjectableRoute('m.p.a 40mg/ml vial', 'ام بي ايه 40مجم/مل فيال') === 'im_only'
);
check(
  'G3 Bug 3 live DB: Depo-Medrol (3423), Elbaclopex Depo (4620), Depo-Pen (17291), M.P.A (22157) are im_only; oral Depo Lutin (6342) stays oral_solid',
  index.byId.get(3423)?.injectableRoute === 'im_only' &&
    index.byId.get(4620)?.injectableRoute === 'im_only' &&
    index.byId.get(17291)?.injectableRoute === 'im_only' &&
    index.byId.get(22157)?.injectableRoute === 'im_only' &&
    index.byId.get(6342)?.routeSubtype === 'oral_solid',
  `got 3423=${index.byId.get(3423)?.injectableRoute}, 4620=${index.byId.get(4620)?.injectableRoute}, 17291=${index.byId.get(17291)?.injectableRoute}, 22157=${index.byId.get(22157)?.injectableRoute}, 6342=${index.byId.get(6342)?.routeSubtype}`
);

check(
  'G3 Bug 6 unit & live DB: Aclasta (13347), Zolebonita (31654) & Oprasta (24154) ("for inf") classify as injectable/iv_only',
  mod.classifyRouteSubtype('aclasta 5mg/100ml soln. for inf', 'اكلاستا 5مجم/100مل', 0, 'zoledronic acid') === 'injectable' &&
    mod.extractInjectableRoute('aclasta 5mg/100ml soln. for inf', 'اكلاستا 5مجم/100مل') === 'iv_only' &&
    index.byId.get(13347)?.routeSubtype === 'injectable' &&
    index.byId.get(13347)?.injectableRoute === 'iv_only' &&
    index.byId.get(31654)?.routeSubtype === 'injectable' &&
    index.byId.get(31654)?.injectableRoute === 'iv_only' &&
    index.byId.get(24154)?.routeSubtype === 'injectable' &&
    index.byId.get(24154)?.injectableRoute === 'iv_only',
  `got 13347=${index.byId.get(13347)?.routeSubtype}/${index.byId.get(13347)?.injectableRoute}, 31654=${index.byId.get(31654)?.routeSubtype}/${index.byId.get(31654)?.injectableRoute}`
);

check(
  'G3 Bug 9 unit: European dot/space/multi-comma IU thousands parse cleanly (NEVER 0iu/750iu/500iu!)',
  mod.extractCanonicalStrength('sedonase 750.000 i.u. vial', '', 'injectable', 'streptokinase') === '750000iu' &&
    mod.extractCanonicalStrength('kabilkinase 1.500.000 i.u. vial', '', 'injectable', 'streptokinase') === '1500000iu' &&
    mod.extractCanonicalStrength('durakinase 1500 000 i.u. / vial for i.v. inf', '', 'injectable', 'streptokinase') === '1500000iu' &&
    mod.extractCanonicalStrength('angikinase 250 000 i.u. vial', '', 'injectable', 'urokinase') === '250000iu' &&
    mod.extractCanonicalStrength('solupen 1000 000 iu vial', '', 'injectable', 'penicillin g') === '1000000iu' &&
    mod.extractCanonicalStrength('lastipen 1,200,000 iu vial', '', 'injectable', 'benzathine penicillin g') === '1200000iu' &&
    mod.extractCanonicalStrength('mycostatin 100 000 i.u./ml susp. 30ml', '', 'oral_liquid', 'nystatin') === '100000iu/ml' &&
    // Negative safety check: insulin mix "70/30 100 i.u./ml" & "d3 400 iu" MUST NEVER be corrupted!
    mod.extractCanonicalStrength('humaxin mix 70/30 100 i.u./ml 5*3ml penfills', '', 'injectable', 'insulin') === '100iu/ml' &&
    mod.extractCanonicalStrength('choletrix-d3 400 iu oral drops 30ml', '', 'oral_drops', 'cholecalciferol') === '400iu'
);
check(
  'G3 Bug 9 live DB: Zero 0iu strength artifacts across all 27,617 SKUs',
  !index.items.some((it) => it.canonicalStrength === '0iu' || it.canonicalStrength?.startsWith('0iu/'))
);

check(
  'G3 Bug 10 live DB: Arabic جل eye-drop bug fixed (Glaucosopt, Mascglucom x3, Corneregel fluid, Refresh Liquigel -> eye_drops) & opth./opthalmic fixed (Ciplamide, Trusopt -> eye_drops); genuine eye gels remain eye_oint',
  index.byId.get(19812)?.routeSubtype === 'eye_drops' &&
    index.byId.get(22342)?.routeSubtype === 'eye_drops' &&
    index.byId.get(22343)?.routeSubtype === 'eye_drops' &&
    index.byId.get(22344)?.routeSubtype === 'eye_drops' &&
    index.byId.get(3053)?.routeSubtype === 'eye_drops' &&
    index.byId.get(25787)?.routeSubtype === 'eye_drops' &&
    index.byId.get(16355)?.routeSubtype === 'eye_drops' &&
    index.byId.get(28590)?.routeSubtype === 'eye_drops' &&
    index.byId.get(24234)?.routeSubtype === 'eye_oint' &&
    index.byId.get(11431)?.routeSubtype === 'eye_oint',
  `got 19812=${index.byId.get(19812)?.routeSubtype}, 22342=${index.byId.get(22342)?.routeSubtype}, 16355=${index.byId.get(16355)?.routeSubtype}, 28590=${index.byId.get(28590)?.routeSubtype}`
);

check(
  'G3 Bug 11 live DB: Fragmented activeKeys & injectable mass/vol strengths unified cleanly',
  // 4 IVIG keys -> human normal immunoglobulin
  index.byId.get(30049)?.canonicalActiveKey === 'human normal immunoglobulin' &&
    index.byId.get(25275)?.canonicalActiveKey === 'human normal immunoglobulin' &&
    index.byId.get(21958)?.canonicalActiveKey === 'human normal immunoglobulin' &&
    index.byId.get(26495)?.canonicalActiveKey === 'human normal immunoglobulin' &&
    // Meropenem trihydrate -> meropenem
    index.byId.get(8609)?.canonicalActiveKey === 'meropenem' &&
    // Pyridostigmin bromide -> pyridostigmine
    index.byId.get(22619)?.canonicalActiveKey === 'pyridostigmine' &&
    // Methylprednisolone sodium succinate -> methylprednisolone
    index.byId.get(10673)?.canonicalActiveKey === 'methylprednisolone' &&
    // Clindamycin 600mg <-> 600mg/4ml, Hydrocortisone 100mg <-> 100mg/2ml, Sugammadex 200mg <-> 200mg/2ml
    index.byId.get(3290)?.canonicalStrength === '600mg' &&
    index.byId.get(13716)?.canonicalStrength === '600mg' &&
    index.byId.get(10672)?.canonicalStrength === '100mg' &&
    index.byId.get(20605)?.canonicalStrength === '100mg' &&
    index.byId.get(15480)?.canonicalStrength === '200mg' &&
    index.byId.get(4031)?.canonicalStrength === '200mg'
);

// 9B. All 12 Bug Fixes + Group 3 Specialty ER Click Resolution Assertions
const erGroup3ClickCases = [
  // Bug 1 (FATAL/HIGH): Glucose 5% must NEVER resolve to Glucose 5% + KCl 0.3%!
  {
    label: 'Bug 1a (FATAL): Glucose 5% in "Glucose 5% IV" -> plain glucose 5% (NEVER + KCl 0.3%!)',
    query: 'Glucose 5%',
    ctx: 'Acute hypernatremia: Glucose 5% IV infusion',
    assert: (d) =>
      d.canonicalActiveKey === 'glucose' &&
      !d.canonicalActiveKey.includes('+') &&
      !d.nameLower.includes('potassium') &&
      d.canonicalStrength === '5%' &&
      d.routeSubtype === 'injectable',
  },
  {
    label: 'Bug 1b: Bare Glucose 5% -> plain glucose 5% IV (NEVER + KCl!)',
    query: 'Glucose 5%',
    ctx: 'Glucose 5%',
    assert: (d) =>
      d.canonicalActiveKey === 'glucose' &&
      !d.canonicalActiveKey.includes('+') &&
      d.canonicalStrength === '5%' &&
      d.routeSubtype === 'injectable',
  },
  {
    label: 'Bug 1c: Dextrose 5% IV -> plain dextrose 5% IV (NEVER + NaCl or Ringer!)',
    query: 'Dextrose 5%',
    ctx: 'Free water replacement: Dextrose 5% IV',
    assert: (d) =>
      d.canonicalActiveKey === 'glucose' &&
      !d.canonicalActiveKey.includes('+') &&
      d.canonicalStrength === '5%' &&
      d.routeSubtype === 'injectable',
  },
  // Bug 2 (FATAL/HIGH): Sodium Chloride 0.45% / 0.45% NaCl / Half Normal Saline -> plain 0.45% IV (NEVER +D5% or oral tabs!)
  {
    label: 'Bug 2a (FATAL): Sodium Chloride 0.45% in "Sodium Chloride 0.45% IV" -> plain 0.45% IV (NEVER +D5%!)',
    query: 'Sodium Chloride 0.45%',
    ctx: 'Hypernatremia: Sodium Chloride 0.45% IV',
    assert: (d) =>
      d.canonicalActiveKey === 'sodium chloride' &&
      !d.canonicalActiveKey.includes('+') &&
      !d.nameLower.includes('dextrose') &&
      !d.nameLower.includes('glucose') &&
      d.canonicalStrength === '0.45%' &&
      d.routeSubtype === 'injectable',
  },
  {
    label: 'Bug 2b (FATAL): "0.45% NaCl" -> plain 0.45% IV (NEVER oral NaCl 1000mg tabs or +D5%!)',
    query: '0.45% NaCl',
    ctx: '0.45% NaCl for chronic hypernatremia',
    assert: (d) =>
      d.canonicalActiveKey === 'sodium chloride' &&
      d.canonicalStrength === '0.45%' &&
      d.routeSubtype === 'injectable',
  },
  {
    label: 'Bug 2c (FATAL): "Half Normal Saline" -> plain 0.45% NaCl IV (NEVER null or +D5%!)',
    query: 'Half Normal Saline',
    ctx: 'Half Normal Saline IV infusion',
    assert: (d) =>
      d.canonicalActiveKey === 'sodium chloride' &&
      d.canonicalStrength === '0.45%' &&
      d.routeSubtype === 'injectable',
  },
  // Bug 3 (FATAL/HIGH): Depo-Medrol IM-only & Methylprednisolone IV safety
  {
    label: 'Bug 3a (FATAL): Depo-Medrol -> depo-medrol 40mg/ml strictly im_only',
    query: 'Depo-Medrol',
    ctx: 'NEVER inject Depo-Medrol 40mg/ml IV!',
    assert: (d) =>
      d.nameLower.startsWith('depo-medrol ') &&
      d.routeSubtype === 'injectable' &&
      d.injectableRoute === 'im_only',
  },
  {
    label: 'Bug 3b (FATAL): Methylprednisolone 40mg IV -> IV-safe Solu-Medrol (NEVER Depo-Medrol or M.P.A!)',
    query: 'Methylprednisolone',
    ctx: 'Methylprednisolone 40mg IV q6h',
    assert: (d) =>
      d.nameLower.startsWith('solu-medrol ') &&
      d.routeSubtype === 'injectable' &&
      d.injectableRoute !== 'im_only',
  },
  {
    label: 'Bug 3c: Methylprednisolone 1g IV -> solu-medrol 1gm IV (GCA arteritic CRAO)',
    query: 'Methylprednisolone',
    ctx: 'GCA suspected: Methylprednisolone 1g IV daily × 3d',
    assert: (d) =>
      d.nameLower.startsWith('solu-medrol ') &&
      d.canonicalStrength === '1000mg' &&
      d.routeSubtype === 'injectable',
  },
  {
    label: 'Bug 3d: Methylprednisolone 16mg PO -> xilopred 16mg oral tab',
    query: 'Methylprednisolone',
    ctx: 'Methylprednisolone 16mg PO daily',
    assert: (d) =>
      d.nameLower.startsWith('xilopred ') &&
      d.canonicalStrength === '16mg' &&
      d.routeSubtype === 'oral_solid',
  },
  // Bug 4 (HIGH): Pyridostigmine (DB typo pyridostigmin bromide)
  {
    label: 'Bug 4a (HIGH): Pyridostigmine in "Pyridostigmine (Mestinon 60mg)" -> 60mg PO (NEVER null or 180mg SR!)',
    query: 'Pyridostigmine',
    ctx: 'HOLD Pyridostigmine (Mestinon 60mg) when intubated in MG crisis',
    assert: (d) =>
      d.canonicalActiveKey === 'pyridostigmine' &&
      d.canonicalStrength === '60mg' &&
      d.routeSubtype === 'oral_solid' &&
      !d.nameLower.includes('delostigar'),
  },
  {
    label: 'Bug 4b: Mestinon 60mg PO -> mestinon 60 mg tab',
    query: 'Mestinon',
    ctx: 'Mestinon 60mg PO',
    assert: (d) => d.nameLower.startsWith('mestinon ') && d.canonicalActiveKey === 'pyridostigmine',
  },
  // Bug 5 (HIGH): Cefazolin / Zinol 2g IV & bare -> zinol 1gm (NOT 500mg or 250mg!) + Cefozon/Cefazone trap
  {
    label: 'Bug 5a (HIGH): Cefazolin 2g IV STAT -> zinol 1gm (2 vials, NOT 500mg or 250mg!)',
    query: 'Cefazolin',
    ctx: 'Open fracture < 1h: Cefazolin 2g IV STAT ثم 1g IV q8h',
    assert: (d) =>
      d.nameLower.startsWith('zinol ') &&
      d.canonicalActiveKey === 'cefazolin' &&
      d.canonicalStrength === '1000mg' &&
      d.routeSubtype === 'injectable',
  },
  {
    label: 'Bug 5b: Bare Cefazolin & bare Zinol -> zinol 1gm (NOT pediatric 250mg!)',
    query: 'Zinol',
    ctx: 'Zinol is Egypt ONLY registered Cefazolin',
    assert: (d) =>
      d.nameLower.startsWith('zinol ') &&
      d.canonicalActiveKey === 'cefazolin' &&
      d.canonicalStrength === '1000mg',
  },
  {
    label: 'Bug 5c: Explicit Cefazolin 500mg IV still overrides default -> zinol 500mg',
    query: 'Cefazolin',
    ctx: 'Cefazolin 500mg IV pediatric dose',
    assert: (d) => d.nameLower.startsWith('zinol ') && d.canonicalStrength === '500mg',
  },
  {
    label: 'Bug 5d: Look-alike trap Cefozon & Cefazone -> cefoperazone (NOT cefazolin!)',
    query: 'Cefozon',
    ctx: 'Cefozon 1g IV is Cefoperazone, NOT Cefazolin',
    assert: (d) => d.nameLower.startsWith('cefozon ') && d.canonicalActiveKey === 'cefoperazone',
  },
  // Bug 6 (HIGH): Aclasta / Zolebonita / Zoledronic Acid 4mg vs 5mg & Denosumab 120mg vs 60mg
  {
    label: 'Bug 6a (HIGH): Aclasta 5mg/100ml IV -> injectable/iv_only 5mg/100ml',
    query: 'Aclasta',
    ctx: 'Do NOT confuse Aclasta 5mg/100ml IV osteoporosis with Zometa 4mg',
    assert: (d) =>
      d.nameLower.startsWith('aclasta ') &&
      d.canonicalActiveKey === 'zoledronic acid' &&
      d.canonicalStrength === '5mg/100ml' &&
      d.routeSubtype === 'injectable' &&
      d.injectableRoute === 'iv_only',
  },
  {
    label: 'Bug 6b (HIGH): Zoledronic Acid 4mg IV -> 4mg/5ml oncology vial (NOT Aclasta 5mg!)',
    query: 'Zoledronic Acid',
    ctx: 'Hypercalcemia crisis: Zoledronic Acid 4mg IV over >= 15 min',
    assert: (d) =>
      d.canonicalActiveKey === 'zoledronic acid' &&
      d.canonicalStrength === '4mg/5ml' &&
      d.routeSubtype === 'injectable' &&
      !d.nameLower.includes('aclasta'),
  },
  {
    label: 'Bug 6c: Denosumab 120mg SC -> Xgeva 120mg SC (NOT Prolia 60mg!)',
    query: 'Denosumab',
    ctx: 'CKD malignancy hypercalcemia: Denosumab 120mg SC',
    assert: (d) =>
      d.nameLower.startsWith('xgeva ') &&
      d.canonicalActiveKey === 'denosumab' &&
      d.canonicalStrength === '120mg',
  },
  {
    label: 'Bug 6d: Denosumab 60mg SC -> Prolia 60mg SC',
    query: 'Denosumab',
    ctx: 'Osteoporosis: Denosumab 60mg SC',
    assert: (d) =>
      d.nameLower.startsWith('prolia ') &&
      d.canonicalActiveKey === 'denosumab' &&
      d.canonicalStrength === '60mg',
  },
  // Bug 7 (HIGH): NMBs, Ampicillin-Sulbactam, Lithium, Calcitonin, SS/NMS, Ophthalmic
  {
    label: 'Bug 7a (HIGH): Suxamethonium IV -> succinylcholine chloride 100mg/5ml IV (NEVER null!)',
    query: 'Suxamethonium',
    ctx: 'BANNED in GBS: Suxamethonium IV',
    assert: (d) =>
      d.canonicalActiveKey === 'succinylcholine chloride' &&
      d.canonicalStrength === '100mg/5ml' &&
      d.routeSubtype === 'injectable',
  },
  {
    label: 'Bug 7b (HIGH): Cisatracurium IV -> cisatracurium besylate IV (NEVER null!)',
    query: 'Cisatracurium',
    ctx: 'Cisatracurium IV infusion',
    assert: (d) =>
      d.canonicalActiveKey === 'cisatracurium besylate' && d.routeSubtype === 'injectable',
  },
  {
    label: 'Bug 7c (HIGH): Vecuronium IV -> norcuron 4mg/ml IV (NEVER null!)',
    query: 'Vecuronium',
    ctx: 'Vecuronium IV',
    assert: (d) =>
      d.nameLower.startsWith('norcuron ') &&
      d.canonicalActiveKey === 'vecuronium bromide' &&
      d.routeSubtype === 'injectable',
  },
  {
    label: 'Bug 7d (HIGH): Ampicillin-Sulbactam 3g IV -> unasyn 3gm vial (NEVER null!)',
    query: 'Ampicillin-Sulbactam',
    ctx: 'Community empyema: Ampicillin-Sulbactam 3g IV q6h',
    assert: (d) =>
      d.canonicalActiveKey === 'ampicillin+sulbactam' &&
      d.canonicalStrength === '3000mg' &&
      d.routeSubtype === 'injectable',
  },
  {
    label: 'Bug 7e (HIGH): Lithium -> prianil c.r. / lithiomod 400mg (NEVER null!)',
    query: 'Lithium',
    ctx: 'Serotonin syndrome culprit: Lithium',
    assert: (d) =>
      d.canonicalActiveKey === 'lithium carbonate' &&
      d.canonicalStrength === '400mg' &&
      d.routeSubtype === 'oral_solid',
  },
  {
    label: 'Bug 7f: Calcitonin SC/IM -> injectable calcitonin (NEVER nasal spray!)',
    query: 'Calcitonin',
    ctx: 'Hypercalcemia bridge: Calcitonin 4 IU/kg SC/IM q12h',
    assert: (d) =>
      d.canonicalActiveKey === 'calcitonin' && d.routeSubtype === 'injectable',
  },
  {
    label: 'Bug 7g: Cyproheptadine -> Triactin/Cyptadine 4mg PO (NEVER null!)',
    query: 'Cyproheptadine',
    ctx: 'Serotonin Syndrome: Cyproheptadine 12mg PO/NG STAT',
    assert: (d) =>
      d.canonicalActiveKey === 'cyproheptadine' &&
      d.canonicalStrength === '4mg' &&
      d.routeSubtype === 'oral_solid',
  },
  {
    label: 'Bug 7h: Dantrolene & bare Dantrelax -> oral dantrolene (NEVER Dantrelax Compound!)',
    query: 'Dantrolene',
    ctx: 'Egypt NMS oral backup: Dantrolene PO/NG',
    assert: (d) =>
      d.canonicalActiveKey === 'dantrolene' &&
      !d.nameLower.includes('compound') &&
      d.routeSubtype === 'oral_solid',
  },
  {
    label: 'Bug 7i: Bare Dantrelax -> dantrelax 50mg (NEVER Dantrelax Compound!)',
    query: 'Dantrelax',
    ctx: 'Dantrelax 50-100mg PO/NG',
    assert: (d) =>
      d.nameLower.startsWith('dantrelax ') &&
      !d.nameLower.includes('compound') &&
      d.canonicalActiveKey === 'dantrolene',
  },
  {
    label: 'Bug 7j: Explicit Dantrelax Compound -> dantrelax compound 30 caps',
    query: 'Dantrelax Compound',
    ctx: 'BAN Dantrelax Compound (contains Paracetamol!)',
    assert: (d) =>
      d.nameLower.startsWith('dantrelax compound') &&
      d.canonicalActiveKey === 'dantrolene+paracetamol',
  },
  {
    label: 'Bug 7k: Bromocriptine (bare & 2.5mg) -> oral 2.5mg tablet (NEVER vaginal Bromotemia!)',
    query: 'Bromocriptine',
    ctx: 'NMS dopaminergic: Bromocriptine 2.5mg q8h',
    assert: (d) =>
      d.canonicalActiveKey === 'bromocriptine' &&
      d.canonicalStrength === '2.5mg' &&
      d.routeSubtype === 'oral_solid' &&
      !d.nameLower.includes('bromotemia'),
  },
  {
    label: 'Bug 7l: PK-Merz 200mg/500ml IV -> injectable/iv_only amantadine infusion',
    query: 'PK-Merz',
    ctx: 'Parenteral NMS backup: PK-Merz 200mg/500ml IV',
    assert: (d) =>
      d.nameLower.startsWith('pk-merz 200mg/500ml') &&
      d.canonicalActiveKey === 'amantadine' &&
      d.routeSubtype === 'injectable' &&
      d.injectableRoute === 'iv_only',
  },
  {
    label: 'Bug 7m: Amantadine 200mg IV -> PK-Merz 200mg/500ml IV infusion',
    query: 'Amantadine',
    ctx: 'Amantadine 200mg IV slow q12h',
    assert: (d) =>
      d.nameLower.startsWith('pk-merz 200mg/500ml') &&
      d.routeSubtype === 'injectable',
  },
  {
    label: 'Bug 7n: Pilocarpine bare -> 2% eye drops (Isopto Carpine 2%); 4% -> Ocucarpine 4%',
    query: 'Pilocarpine',
    ctx: 'AACG delayed miotic: Pilocarpine eye drops',
    assert: (d) =>
      d.canonicalActiveKey === 'pilocarpine' &&
      d.canonicalStrength === '2%' &&
      d.routeSubtype === 'eye_drops',
  },
  {
    label: 'Bug 7o: Pilocarpine 4% -> ocucarpine 4% eye drops (Egypt ONLY 4% Pilocarpine!)',
    query: 'Pilocarpine',
    ctx: 'Pilocarpine 4% eye drops',
    assert: (d) =>
      d.nameLower.startsWith('ocucarpine 4%') &&
      d.canonicalStrength === '4%' &&
      d.routeSubtype === 'eye_drops',
  },
  {
    label: 'Bug 7p: Brimonidine bare -> 0.2% eye drops (NEVER Brimillergy 0.025% or rosacea gel!)',
    query: 'Brimonidine',
    ctx: 'AACG alpha-2 agonist: Brimonidine eye drops',
    assert: (d) =>
      d.canonicalActiveKey === 'brimonidine tartrate' &&
      d.canonicalStrength === '0.2%' &&
      d.routeSubtype === 'eye_drops' &&
      !d.nameLower.includes('brimillergy'),
  },
  {
    label: 'Bug 7q: Minirin 4mcg/ml IV/SC -> minirin 4mcg/ml injectable amp (Central DI)',
    query: 'Minirin',
    ctx: 'Central DI: Minirin 4mcg/ml IV/SC (1-2 mcg q12-24h)',
    assert: (d) =>
      d.nameLower.startsWith('minirin 4mcg/ml') &&
      d.canonicalActiveKey === 'desmopressin acetate' &&
      d.routeSubtype === 'injectable',
  },
  // Bug 8 (HIGH): Bare Gentamicin -> 80mg/2ml (NOT 20mg/0.5ml!) & Bare Timolol -> 0.5% (NOT 0.25%!)
  {
    label: 'Bug 8a (HIGH): Bare Gentamicin -> 80mg/2ml adult IV default (NOT pediatric 20mg/0.5ml!)',
    query: 'Gentamicin',
    ctx: 'Gustilo III add-on: Gentamicin 5 mg/kg IV q24h',
    assert: (d) =>
      d.canonicalActiveKey === 'gentamicin' &&
      d.canonicalStrength === '80mg/2ml' &&
      d.routeSubtype === 'injectable',
  },
  {
    label: 'Bug 8b: Explicit Gentamicin 20mg/2ml still overrides default -> 20mg/2ml',
    query: 'Gentamicin',
    ctx: 'Pediatric: Gentamicin 20mg/2ml IV',
    assert: (d) =>
      d.canonicalActiveKey === 'gentamicin' &&
      d.canonicalStrength === '20mg/2ml' &&
      d.routeSubtype === 'injectable',
  },
  {
    label: 'Bug 8c (HIGH): Bare Timolol -> 0.5% eye drops default (NOT 0.25%!)',
    query: 'Timolol',
    ctx: 'AACG topical beta-blocker: Timolol eye drops',
    assert: (d) =>
      d.canonicalActiveKey === 'timolol' &&
      d.canonicalStrength === '0.5%' &&
      d.routeSubtype === 'eye_drops',
  },
  {
    label: 'Bug 8d: Explicit Timolol 0.25% still overrides default -> 0.25% eye drops',
    query: 'Timolol',
    ctx: 'Timolol 0.25% eye drops',
    assert: (d) =>
      d.canonicalActiveKey === 'timolol' &&
      d.canonicalStrength === '0.25%' &&
      d.routeSubtype === 'eye_drops',
  },
  // Bug 9 (MED): Angikinase 250,000 IU & Sedonase 750.000 i.u. click resolution
  {
    label: 'Bug 9a (MED): Angikinase 250,000 IU -> angikinase 250 000 i.u. (NOT 100 000!)',
    query: 'Angikinase',
    ctx: 'Urokinase: Angikinase 250,000 IU',
    assert: (d) =>
      d.nameLower.includes('angikinase 250 000') && d.canonicalStrength === '250000iu',
  },
  {
    label: 'Bug 9b (MED): Sedonase 750.000 i.u. -> sedonase 750.000 i.u. (750000iu)',
    query: 'Sedonase',
    ctx: 'Sedonase 750.000 i.u. vial',
    assert: (d) =>
      d.nameLower.includes('sedonase 750.000') && d.canonicalStrength === '750000iu',
  },
];

for (const tc of erGroup3ClickCases) {
  const res = mod.resolveClickedDrug(index, tc.query, tc.ctx);
  check(
    `ER3 Click: ${tc.label}`,
    Boolean(res && tc.assert(res)),
    res
      ? `got id=${res.id} "${res.name}" [str=${res.canonicalStrength}, route=${res.routeSubtype}, inj=${res.injectableRoute}, ak=${res.canonicalActiveKey}, price=${res.price}]`
      : 'got null'
  );
}

// 9C. ER Group 3 Strict Alternatives Verification (ALL 4 invariants!)
const erGroup3AltChecks = [
  {
    label: 'G3 Bug 1: Glucose 5% IV alternatives are ALL plain 5% glucose (NEVER +KCl or +NaCl!)',
    query: 'Glucose 5%',
    ctx: 'Glucose 5% IV',
    assertAlts: (_d, alts) =>
      alts.length >= 10 &&
      !alts.some((a) => /potassium|chloride|ringer|dextran/i.test(a.name)),
  },
  {
    label: 'G3 Bug 2: Sodium Chloride 0.45% IV links to all 5 other plain 0.45% SKUs (NEVER +D5% or oral tabs!)',
    query: 'Sodium Chloride 0.45%',
    ctx: 'Sodium Chloride 0.45% IV',
    assertAlts: (_d, alts) =>
      alts.length === 5 &&
      !alts.some((a) => /dextrose|glucose|tab/i.test(a.name)),
  },
  {
    label: 'G3 Bug 4: Mestinon 60mg links to Pystinon 60mg & Pyriclonerve 60mg (NEVER Delostigar 180mg SR or Stigmide syrup!)',
    query: 'Mestinon',
    ctx: 'Mestinon 60mg PO',
    assertAlts: (_d, alts) =>
      alts.length === 2 &&
      alts.some((a) => a.name.toLowerCase().startsWith('pystinon ')) &&
      alts.some((a) => a.name.toLowerCase().startsWith('pyriclonerve ')) &&
      !alts.some((a) => /delostigar|stigmide|180/i.test(a.name)),
  },
  {
    label: 'G3 Bug 6: Aclasta 5mg/100ml links to Zolebonita & Oprasta (NEVER 4mg Zometa!)',
    query: 'Aclasta',
    ctx: 'Aclasta 5mg/100ml IV',
    assertAlts: (_d, alts) =>
      alts.length === 2 &&
      alts.some((a) => a.name.toLowerCase().startsWith('zolebonita ')) &&
      alts.some((a) => a.name.toLowerCase().startsWith('oprasta ')) &&
      !alts.some((a) => /zometa|4mg/i.test(a.name)),
  },
  {
    label: 'G3 Bug 6: Zometa 4mg/5ml links to Fresenius Kabi, Metadronic & Boneimc (NEVER Aclasta 5mg!)',
    query: 'Zometa',
    ctx: 'Zometa 4mg IV',
    assertAlts: (_d, alts) =>
      alts.length >= 3 &&
      alts.some((a) => a.name.toLowerCase().includes('fresenius kabi')) &&
      !alts.some((a) => /aclasta|oprasta|zolebonita|5mg/i.test(a.name)),
  },
  {
    label: 'G3 Bug 9: Durakinase 1,500,000 IU links to Kabilkinase, Streptolase & Sedonase 1.5M IU',
    query: 'Durakinase',
    ctx: 'Durakinase 1500 000 i.u. IV',
    assertAlts: (_d, alts) =>
      alts.length === 3 &&
      alts.some((a) => a.name.toLowerCase().startsWith('kabilkinase ')) &&
      alts.some((a) => a.name.toLowerCase().startsWith('sedonase 1500000')),
  },
  {
    label: 'G3 Bug 10: Ciplamide 2% opth. soln. links to >= 6 Dorzolamide 2% eye drops (including Trusopt!)',
    query: 'Ciplamide',
    ctx: 'Ciplamide 2% eye drops',
    assertAlts: (_d, alts) =>
      alts.length >= 6 &&
      alts.some((a) => a.name.toLowerCase().startsWith('trusopt ')) &&
      alts.some((a) => a.name.toLowerCase().startsWith('dorsopt ')),
  },
  {
    label: 'G3 Bug 11: Dalacin C 600mg IV <-> Alfaclindamycin 600mg/4ml IV cross-link (NEVER 300mg/900mg!)',
    query: 'Dalacin C',
    ctx: 'Dalacin C 600mg IV',
    assertAlts: (_d, alts) =>
      alts.length === 1 &&
      alts[0].name.toLowerCase().startsWith('alfaclindamycin 600mg/4ml'),
  },
  {
    label: 'G3 Bug 11: Solu-Cortef 100mg/2ml <-> Hydrocortisone Sodium Succinate 100mg cross-link (NEVER Sigmacortin 500mg!)',
    query: 'Solu-Cortef',
    ctx: 'Solu-Cortef 100mg IV',
    assertAlts: (_d, alts) =>
      alts.length === 1 &&
      alts[0].name.toLowerCase().startsWith('hydrocortisone sodium succinate 100mg') &&
      !alts.some((a) => /sigmacortin|500mg/i.test(a.name)),
  },
  {
    label: 'G3 Bug 11: Bridion 200mg/2ml links to ALL 4 Egyptian Sugammadex 200mg vials (Versasurge, Neurosugam, Sugamoun, Sunny)',
    query: 'Bridion',
    ctx: 'Bridion 200mg IV',
    assertAlts: (_d, alts) =>
      alts.length === 4 &&
      alts.some((a) => a.name.toLowerCase().startsWith('versasurge ')) &&
      alts.some((a) => a.name.toLowerCase().startsWith('neurosugam ')),
  },
  {
    label: 'G3 Bug 11: Meropenem-API 1g (meropenem trihydrate) links to >= 9 other Meropenem 1g IV vials',
    query: 'Meropenem-API',
    ctx: 'Meropenem-API 1g IV',
    assertAlts: (_d, alts) =>
      alts.length >= 9 &&
      alts.some((a) => a.name.toLowerCase().startsWith('meronem 1 gm')),
  },
  {
    label: 'G3 Bug 11: Octagam 2.5g/50ml IVIG links to Vigam 5% 2.5g/50ml (NEVER Privigen 10% or Beriglobin IM!)',
    query: 'Octagam',
    ctx: 'Octagam 2.5g/50ml IV',
    assertAlts: (_d, alts) =>
      alts.length === 2 &&
      alts.every((a) => a.name.toLowerCase().startsWith('vigam liquid 5')) &&
      !alts.some((a) => /privigen|beriglobin|gamunex|i\.m/i.test(a.name)),
  },
  {
    label: 'G3 Bug 11: Solu-Medrol 1g IV links to Globisolone 1g & Methylprednisolone Mylan 1g (NEVER Depo-Medrol/M.P.A!)',
    query: 'Solu-Medrol',
    ctx: 'Solu-Medrol 1g IV',
    assertAlts: (_d, alts) =>
      alts.length === 2 &&
      alts.some((a) => a.name.toLowerCase().startsWith('globisolone 1gm')) &&
      alts.some((a) => a.name.toLowerCase().startsWith('methylprednisolone mylan 1 gm')) &&
      !alts.some((a) => /depo|m\.p\.a|rheumisolone|epizolone/i.test(a.name)),
  },
  {
    label: 'G3 Bug 7: Bromocriptine 2.5mg PO links to Parlodel, Lactodel, Dopagon (NEVER vaginal Bromotemia!)',
    query: 'Bromocriptine',
    ctx: 'Bromocriptine 2.5mg PO',
    assertAlts: (_d, alts) =>
      alts.length === 3 &&
      alts.some((a) => a.name.toLowerCase().startsWith('parlodel ')) &&
      !alts.some((a) => /bromotemia|vag/i.test(a.name)),
  },
];

for (const ac of erGroup3AltChecks) {
  const drug = mod.resolveClickedDrug(index, ac.query, ac.ctx);
  check(`ER3 Alt target resolves: ${ac.label}`, Boolean(drug), `resolved=${drug?.name}`);
  if (!drug) continue;
  const alts = mod.getMarketAlternatives(index, drug, 25);
  check(
    `ER3 Alt assertion: ${ac.label}`,
    ac.assertAlts(drug, alts),
    `count=${alts.length}, alts=[${alts.map((a) => a.name).join(' | ')}]`
  );
  for (const alt of alts) {
    const altDrug = index.byId.get(alt.marketId);
    check(
      `ER3 Alt strict invariants (${drug.name} -> ${alt.name})`,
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

// 9D. Group 3 Section 3A Token Presence (133 tokens), Non-Null Resolution & Zero-Glossary-Collision Guardrails
const group3Section3ATokens = [
  // rx-169
  'Cefazolin', 'Zinol', 'Cefozon', 'Cefazone', 'Garamycin', 'Epigent',
  'Vancomix', 'Vancolon', 'Vancogut', 'Edicin', 'Injectmol',
  // rx-171
  'Cusimolol', 'Targotimol', 'Alphagan', 'Alphagan P', 'Alphanova', 'Alfabrimo', 'Brimocoma',
  'Pilocarpine', 'Isopto Carpine', 'Ocucarpine', 'Orchicarpine',
  'Pred Forte', 'Orchapred', 'Optipred', 'Dorzolamide', 'Trusopt', 'Brinzolamide', 'Azopt',
  'Tropicamide', 'Mydriacyl', 'Mydrapid', 'Alteplase', 'Actilyse', 'Activase',
  // rx-172
  'Pyridostigmine', 'Mestinon', 'Pystinon', 'Pyriclonerve', 'Stigmide', 'Delostigar',
  'Octagam', 'Privigen', 'Gamunex-C', 'Intraglobin F', 'Sandoglobulin', 'Vigam', 'Liv-Gamma',
  'Methylprednisolone', 'Depo-Medrol', 'Globisolone',
  'Rocuronium', 'Esmeron', 'Rocubromide', 'Sugammadex', 'Bridion', 'Versasurge',
  'Succinylcholine', 'Suxamethonium', 'Rotamethonium',
  'Atracurium', 'Cisatracurium', 'Nimbex', 'Tracrium', 'Vecuronium', 'Norcuron',
  // rx-173
  'Calcitonin', 'Miacalcic', 'Salmocalcin', 'Calcitonium',
  'Zoledronic Acid', 'Zometa', 'Aclasta', 'Metadronic', 'Boneimc', 'Zolebonita', 'Oprasta',
  'Denosumab', 'Xgeva', 'Prolia', 'Cinacalcet', 'Mimpara',
  'Dextrose 5%', 'Glucose 5%', 'Sodium Chloride 0.45%', 'Half Normal Saline',
  'Minirin Melt', 'Egypress',
  // rx-174
  'Tyraxine', 'Equithera', 'Hypothyronor', 'T4-Thyro',
  // rx-175
  'Sulbin', 'Unictam', 'Novactam', 'Ultracillin', 'Ampicillin-Sulbactam',
  'Debocaine', 'Kahicaine', 'Ultracaine', 'Pipracil', 'Clavucin', 'Urokinase', 'Angikinase',
  // rx-176
  'Cyproheptadine', 'Triactin', 'Cyptadine',
  'Dantrolene', 'Dantrelax', 'Dantrelax Compound', 'Dantrone', 'Relatrolene',
  'Bromocriptine', 'Parlodel', 'Lactodel', 'Dopagon',
  'Amantadine', 'PK-Merz',
  'Chlorpromazine', 'Neurazine', 'Largactil', 'Promacid',
  'Lithium', 'Prianil', 'Prianil CR', 'Lithiomod',
  'Duloxetine', 'Cymbalta', 'Venlafaxine', 'Efexor', 'Prozac',
  'Dextromethorphan', 'Tussilar',
];

check(
  'Group 3 Section 3A list has exactly 133 unique verified tokens',
  group3Section3ATokens.length === 133 &&
    new Set(group3Section3ATokens.map((t) => t.toLowerCase())).size === 133,
  `count=${group3Section3ATokens.length}`
);

const missingGroup3Tokens = group3Section3ATokens.filter((t) => !tradeDrugSetLower.has(t.toLowerCase()));
check(
  'All 133 verified Group 3 Section 3A Egyptian tokens exist in EGYPTIAN_TRADE_DRUGS',
  missingGroup3Tokens.length === 0,
  `missing: ${missingGroup3Tokens.join(', ')}`
);

const nullGroup3Tokens = group3Section3ATokens.filter((t) => !mod.resolveClickedDrug(index, t, t));
check(
  'All 133 Group 3 Section 3A tokens resolve to a live registered Egyptian SKU (0 NULLs)',
  nullGroup3Tokens.length === 0,
  `null tokens: ${nullGroup3Tokens.join(', ')}`
);

const collidingGroup3Tokens = group3Section3ATokens.filter((t) => glossaryTokenSetLower.has(t.toLowerCase()));
check(
  'Zero case-insensitive collisions between Group 3 Section 3A tokens and medicalGlossary.ts',
  collidingGroup3Tokens.length === 0,
  `collisions: ${collidingGroup3Tokens.join(', ')}`
);

const reservedInGlossaryNotTrade = ['ivig', 'd5w', 'mgso4', 'ppi', 'tetanus'];
check(
  'Glossary-reserved clinical abbreviations (IVIG, D5W, MgSO4, PPI, Tetanus) stay out of EGYPTIAN_TRADE_DRUGS',
  reservedInGlossaryNotTrade.every((t) => !tradeDrugSetLower.has(t)),
  `unexpectedly in trade drugs: ${reservedInGlossaryNotTrade.filter((t) => tradeDrugSetLower.has(t)).join(', ')}`
);

const forbiddenGroup3Unregistered = [
  'totacef',
  'timoptol',
  'timosol',
  'apraclonidine',
  'iopidine',
  'intratect',
  'kiovig',
  'gammagard',
  'ig vena',
  'flebogamma',
  'pentaglobin',
  'pamidronate',
  'aredia',
  'zoldria',
  'liothyronine',
  'cytomel',
  'triostat',
  'novothyral',
  'dnase',
  'dornase alfa',
  'pulmozyme',
  'dantrium',
  'ryanodex',
  'honey',
  'medrol',
  'acetazolamide iv',
];
const presentForbiddenGroup3 = forbiddenGroup3Unregistered.filter((t) => tradeDrugSetLower.has(t));
check(
  'Zero unregistered 0-SKU Group 3 tokens added to EGYPTIAN_TRADE_DRUGS',
  presentForbiddenGroup3.length === 0,
  `unexpectedly present: ${presentForbiddenGroup3.join(', ')}`
);

// 9E. Auditor-G3 Live 589-Click Simulation Regression Guards (Clause-Boundary Isolation, Brand Lock & Bare-Route Oral PPI)
const soluMedrolEmDashRes = mod.resolveClickedDrug(
  index,
  'Solu-Medrol',
  'Fatal trap: Solu-Medrol / Globisolone are IV — NEVER inject IM-only Depo-Medrol 40mg/mL'
);
check(
  'Auditor-G3 Repro A (FATAL): Solu-Medrol before "— NEVER inject IM-only Depo-Medrol 40mg/mL" -> Solu-Medrol IV (NEVER Depo-Medrol!)',
  Boolean(soluMedrolEmDashRes) &&
    soluMedrolEmDashRes.nameLower.startsWith('solu-medrol ') &&
    soluMedrolEmDashRes.routeSubtype === 'injectable' &&
    soluMedrolEmDashRes.injectableRoute !== 'im_only',
  `got ${soluMedrolEmDashRes?.name} (${soluMedrolEmDashRes?.routeSubtype}/${soluMedrolEmDashRes?.injectableRoute})`
);

const soluCortefLockRes = mod.resolveClickedDrug(
  index,
  'Solu-Cortef',
  'Solu-Cortef (NOT Sigmacortin 500mg!)'
);
check(
  'Auditor-G3 Brand Lock: Solu-Cortef near "Sigmacortin 500mg" stays locked to Solu-Cortef 100mg (NEVER Sigmacortin 500mg!)',
  Boolean(soluCortefLockRes) &&
    soluCortefLockRes.nameLower.startsWith('solu-cortef ') &&
    soluCortefLockRes.canonicalStrength === '100mg',
  `got ${soluCortefLockRes?.name} (${soluCortefLockRes?.canonicalStrength})`
);

const perfalganArSemiRes = mod.resolveClickedDrug(
  index,
  'Perfalgan',
  '500mg PO STAT) ثم 250mg QID + Perfalgan 1g IV؛ القطرات (افصل 5د بين كل قطرة): Cusimolol 0.5%'
);
check(
  'Auditor-G3 Repro B1 (HIGH): Perfalgan 1g IV before "؛ ... Cusimolol 0.5%" -> perfalgan 1 gm/100ml (NEVER 500mg!)',
  Boolean(perfalganArSemiRes) &&
    perfalganArSemiRes.nameLower.startsWith('perfalgan 1 gm/100ml') &&
    perfalganArSemiRes.canonicalStrength === '1000mg/100ml',
  `got ${perfalganArSemiRes?.name} (${perfalganArSemiRes?.canonicalStrength})`
);

const perfalganMidDotRes = mod.resolveClickedDrug(
  index,
  'Perfalgan',
  'Perfalgan 1g IV · Cusimolol 0.5% eye drops'
);
check(
  'Auditor-G3 Repro B2 (HIGH): Perfalgan 1g IV before "· Cusimolol 0.5%" -> perfalgan 1 gm/100ml (NEVER 500mg!)',
  Boolean(perfalganMidDotRes) &&
    perfalganMidDotRes.nameLower.startsWith('perfalgan 1 gm/100ml') &&
    perfalganMidDotRes.canonicalStrength === '1000mg/100ml',
  `got ${perfalganMidDotRes?.name} (${perfalganMidDotRes?.canonicalStrength})`
);

const miacalcicArSemiRes = mod.resolveClickedDrug(
  index,
  'Miacalcic',
  'لحقن بمصر: 50 vs 100 IU/ml (Miacalcic / Salmocalcin)؛ وبخاخ الأنف غير فعال في الطوارئ!'
);
check(
  'Auditor-G3 Repro C (HIGH): Miacalcic before "؛ وبخاخ الأنف" -> injectable amp (NEVER nasal spray!)',
  Boolean(miacalcicArSemiRes) &&
    miacalcicArSemiRes.nameLower.startsWith('miacalcic ') &&
    miacalcicArSemiRes.routeSubtype === 'injectable',
  `got ${miacalcicArSemiRes?.name} (${miacalcicArSemiRes?.routeSubtype})`
);

const kclAmpersandRes = mod.resolveClickedDrug(
  index,
  'KCl',
  'Egypt (plain Glucose 5% NO KCl & 0.45% NaCl NO D5%); Minirin 4mcg/mL exists!'
);
check(
  'Auditor-G3 Repro D (HIGH): KCl before "& 0.45% NaCl" -> potassium chloride 15% IV amp (NEVER oral syrup!)',
  Boolean(kclAmpersandRes) &&
    kclAmpersandRes.canonicalActiveKey === 'potassium chloride' &&
    kclAmpersandRes.canonicalStrength === '15%' &&
    kclAmpersandRes.routeSubtype === 'injectable',
  `got ${kclAmpersandRes?.name} (${kclAmpersandRes?.canonicalStrength}, ${kclAmpersandRes?.routeSubtype})`
);

const controlocBareOralRes = mod.resolveClickedDrug(
  index,
  'Controloc',
  'Controloc / Nexium 40mg OD'
);
check(
  'Auditor-G3 Repro E (MED): Bare-route "Controloc / Nexium 40mg OD" -> oral 40mg tablet (NOT IV vial!)',
  Boolean(controlocBareOralRes) &&
    controlocBareOralRes.nameLower.startsWith('controloc 40mg') &&
    controlocBareOralRes.canonicalStrength === '40mg' &&
    controlocBareOralRes.routeSubtype === 'oral_solid',
  `got ${controlocBareOralRes?.name} (${controlocBareOralRes?.routeSubtype})`
);

const nexiumBareOralRes = mod.resolveClickedDrug(
  index,
  'Nexium',
  'Controloc / Nexium 40mg OD'
);
check(
  'Auditor-G3 Repro E2 (MED): Bare-route "Controloc / Nexium 40mg OD" (Nexium tap) -> oral 40mg tablet (NOT IV vial!)',
  Boolean(nexiumBareOralRes) &&
    nexiumBareOralRes.nameLower.startsWith('nexium 40') &&
    nexiumBareOralRes.canonicalStrength === '40mg' &&
    nexiumBareOralRes.routeSubtype === 'oral_solid',
  `got ${nexiumBareOralRes?.name} (${nexiumBareOralRes?.routeSubtype})`
);

// Cleanup temp bundle
fs.rmSync(tmpDir, { recursive: true, force: true });

console.log(`\n========================================`);
console.log(`DRUG ENGINE VERIFICATION: ${passed} passed, ${failed} failed`);
console.log(`========================================`);
if (failures.length > 0) {
  for (const f of failures) console.error(f);
  process.exit(1);
}
