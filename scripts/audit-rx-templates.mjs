import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

function loadTsModule(relPath) {
  const fullPath = path.join(ROOT, relPath);
  const src = fs.readFileSync(fullPath, 'utf8');
  const transpiled = ts.transpileModule(src, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
      esModuleInterop: true,
    },
    fileName: fullPath,
  }).outputText;

  const mod = { exports: {} };
  const sandbox = {
    module: mod,
    exports: mod.exports,
    require: () => ({}),
    console,
  };
  vm.runInNewContext(transpiled, sandbox, { filename: fullPath });
  return mod.exports;
}

const { RX_CATEGORIES, RX_TEMPLATES } = loadTsModule('src/data/rxTemplates.ts');
const rxViewSource = fs.readFileSync(path.join(ROOT, 'src/components/RxTemplatesView.tsx'), 'utf8');
const rxDataSource = fs.readFileSync(path.join(ROOT, 'src/data/rxTemplates.ts'), 'utf8');

const errors = [];
const warnings = [];

function assert(cond, msg) {
  if (!cond) errors.push(msg);
}

// 1. Count & category checks
assert(Array.isArray(RX_CATEGORIES) && RX_CATEGORIES.length === 8, `Expected 8 RX_CATEGORIES, got ${RX_CATEGORIES?.length}`);
assert(Array.isArray(RX_TEMPLATES) && RX_TEMPLATES.length === 168, `Expected 168 RX_TEMPLATES, got ${RX_TEMPLATES?.length}`);

const categorySet = new Set(RX_CATEGORIES);
const idSet = new Set();
const byId = new Map();
const validSettings = new Set(['er', 'clinic', 'both']);
const validRoles = new Set(['first_line', 'er_stat', 'alternative', 'adjunct']);

for (const rx of RX_TEMPLATES) {
  assert(!idSet.has(rx.id), `Duplicate Rx ID: ${rx.id}`);
  idSet.add(rx.id);
  byId.set(rx.id, rx);

  assert(categorySet.has(rx.category), `${rx.id}: invalid category "${rx.category}"`);
  assert(validSettings.has(rx.setting), `${rx.id}: invalid setting "${rx.setting}"`);
  assert(rx.title?.trim().length >= 8, `${rx.id}: title too short`);
  assert(rx.complaint?.trim().length >= 8, `${rx.id}: complaint too short`);
  assert(rx.rotation?.trim().length >= 3, `${rx.id}: rotation missing`);
  assert(rx.disposition?.trim().length >= 10, `${rx.id}: disposition missing/too short`);
  assert(rx.evidenceSource?.trim().length >= 4, `${rx.id}: evidenceSource missing`);

  assert(Array.isArray(rx.prescription) && rx.prescription.length >= 1, `${rx.id}: empty prescription`);
  for (const [idx, p] of (rx.prescription || []).entries()) {
    assert(p.drug?.trim().length >= 3, `${rx.id} item ${idx}: empty drug`);
    assert(p.dose?.trim().length >= 4, `${rx.id} item ${idx}: empty dose`);
    assert(p.duration?.trim().length >= 2, `${rx.id} item ${idx}: empty duration`);
    assert(validRoles.has(p.role), `${rx.id} item ${idx}: invalid role "${p.role}"`);
  }

  assert(Array.isArray(rx.alternatives) && rx.alternatives.length >= 1, `${rx.id}: empty alternatives`);
  assert(Array.isArray(rx.neverDo) && rx.neverDo.length >= 1, `${rx.id}: empty neverDo`);
  assert(Array.isArray(rx.patientAdvice) && rx.patientAdvice.length >= 1, `${rx.id}: empty patientAdvice`);
  assert(Array.isArray(rx.redFlags) && rx.redFlags.length >= 1, `${rx.id}: empty redFlags`);
}

// 2. Verify all IDs rx-01 .. rx-168 exist (preserves favorites & shift notes for rx-01..rx-40)
for (let i = 1; i <= 168; i++) {
  const expectedId = `rx-${String(i).padStart(2, '0')}`;
  assert(byId.has(expectedId), `Missing expected sequential ID: ${expectedId}`);
}

// 3. Cross-reference integrity check (every rx-XX mentioned in text exists)
for (const rx of RX_TEMPLATES) {
  const blob = JSON.stringify(rx);
  const matches = blob.match(/\brx-\d{2,3}\b/g) || [];
  for (const ref of matches) {
    assert(byId.has(ref), `${rx.id}: dangling cross-reference "${ref}"`);
  }
}

// Verify specific semantic cross-references
assert(byId.get('rx-48')?.title.includes('COPD'), 'rx-48 must be COPD');
assert(byId.get('rx-61')?.title.includes('AOM'), 'rx-61 must be Pediatric AOM');
assert(byId.get('rx-73')?.title.includes('MgSO4 10%'), 'rx-73 must be Severe Preeclampsia MgSO4 10%');
assert(byId.get('rx-76')?.title.includes('PID'), 'rx-76 must be PID & PPROM');

// 4. Strict 20-Point Medical Red-Line Audit
function stripNegated(text) {
  return String(text || '').replace(/\(وليس[^)]+\)|وليس\s+[^\s،.)]+/g, '');
}
function rxDrugsText(id) {
  const rx = byId.get(id);
  return (rx?.prescription || []).map((p) => `${p.role || ''}: ${stripNegated(p.drug)} | ${stripNegated(p.dose)} | ${p.duration}`).join('\n');
}
function rxFullText(id) {
  return JSON.stringify(byId.get(id) || {});
}

// Rule 1: rx-01 Adult Tonsillitis -> Amoxicillin 10d first-line, NOT Augmentin first-line
{
  const rx = byId.get('rx-01');
  const firstLines = rx.prescription.filter((p) => p.role === 'first_line').map((p) => `${p.drug} ${p.duration}`).join(' ');
  assert(/Amoxicillin/i.test(firstLines) && /10 أيام/.test(firstLines), 'Rule 1 FAIL: rx-01 must have Amoxicillin x 10 days as first-line');
  assert(!/Augmentin/i.test(firstLines), 'Rule 1 FAIL: rx-01 must NOT put Augmentin as first-line');
}

// Rule 2: rx-06 Adult AOM & rx-61 Pediatric AOM -> no Augmentin 457 at 90mg/kg
{
  assert(!/457/.test(rxDrugsText('rx-06')), 'Rule 2 FAIL: rx-06 (Adult AOM) must not prescribe Augmentin 457');
  assert(!/457/.test(rxDrugsText('rx-61')), 'Rule 2 FAIL: rx-61 (Peds AOM) must not prescribe Augmentin 457 at high dose');
  assert(/ES-600/i.test(rxDrugsText('rx-61')) && /80|90/.test(rxDrugsText('rx-61')), 'Rule 2 FAIL: rx-61 must use High-Dose Amoxicillin 80-90mg/kg + ES-600');
}

// Rule 3: rx-07 Allergic Rhinitis -> NO Pulmicort in prescription
{
  assert(!/Pulmicort/i.test(rxDrugsText('rx-07')), 'Rule 3 FAIL: rx-07 must NOT prescribe Pulmicort as nasal spray');
  assert(/Nasonex|Flixonase|Avamys/i.test(rxDrugsText('rx-07')), 'Rule 3 FAIL: rx-07 must include proper intranasal steroid');
}

// Rule 4: rx-09 GERD -> NO routine Motilium/Domperidone in prescription
{
  assert(!/Motilium|Domperidone/i.test(rxDrugsText('rx-09')), 'Rule 4 FAIL: rx-09 must NOT prescribe routine Motilium/Domperidone');
  assert(/QT|ECG/i.test(rxFullText('rx-09')), 'Rule 4 FAIL: rx-09 must include ECG/QT safety guidance');
}

// Rule 5: rx-10 H. pylori -> 14-day Quadruple therapy
{
  assert(/14 يوم/.test(rxDrugsText('rx-10')), 'Rule 5 FAIL: rx-10 H. pylori must be 14 days');
  assert(/رباعي|Quadruple|Bismuth|Metronidazole/i.test(rxFullText('rx-10')), 'Rule 5 FAIL: rx-10 must use 14-day Quadruple therapy for Egypt');
}

// Rule 6: rx-12 Adult GE & rx-29 Peds GE -> NO Antinal/Nifuroxazide in prescription
{
  assert(!/Antinal|Nifuroxazide/i.test(rxDrugsText('rx-12')), 'Rule 6 FAIL: rx-12 must NOT prescribe Antinal');
  assert(!/Antinal|Nifuroxazide/i.test(rxDrugsText('rx-29')), 'Rule 6 FAIL: rx-29 must NOT prescribe Antinal');
}

// Rule 7: rx-17 Uncomplicated Cystitis -> Nitrofurantoin/Fosfomycin first-line, NOT Ciprofar first-line
{
  const rx = byId.get('rx-17');
  const firstLines = rx.prescription.filter((p) => p.role === 'first_line').map((p) => p.drug).join(' ');
  assert(/Nitrofurantoin|Uvamin|Fosfomycin|Monurol/i.test(firstLines), 'Rule 7 FAIL: rx-17 must have Nitrofurantoin or Fosfomycin first-line');
  assert(!/Cipro|Levoflox/i.test(firstLines), 'Rule 7 FAIL: rx-17 must NOT put Fluoroquinolone first-line');
}

// Rule 8: rx-21 Acute Gout -> single-agent choices + Colchicine CYP3A4/Clarithromycin ban + Allopurinol & Septic Arthritis rules
{
  const rx = byId.get('rx-21');
  const full = rxFullText('rx-21');
  const neverText = rx.neverDo.join(' ');
  assert(rx.prescription.filter((p) => p.role === 'alternative').length >= 2, 'Rule 8 FAIL: rx-21 must mark choices clearly so NSAID+Steroid are not stacked');
  assert(/اختر خياراً واحداً|Cataflam|NSAID/i.test(full) && /Clarithromycin|CYP3A4|Solupred|كورتيزون/i.test(full), 'Rule 8 FAIL: rx-21 must enforce single-agent choice and Colchicine/NSAID safety guardrails');
  assert(/Zyloric|Allopurinol/i.test(neverText) && /Septic Arthritis/i.test(neverText), 'Rule 8 FAIL: rx-21 neverDo must address Allopurinol/Zyloric and Septic Arthritis');
}

// Rule 9: rx-23 Hypertensive Urgency -> NO Epilat/Nifedipine in prescription
{
  assert(!/Epilat|Nifedipine/i.test(rxDrugsText('rx-23')), 'Rule 9 FAIL: rx-23 must NOT prescribe Epilat/Nifedipine');
}

// Rule 10: rx-25 IDA -> Modern once-daily / alternate-day iron
{
  assert(/مرة يومياً|مرة واحدة|يوماً بعد يوم|يوم بعد يوم|\bOD\b|\bq24h\b/.test(rxDrugsText('rx-25')), 'Rule 10 FAIL: rx-25 must use modern once-daily/alternate-day elemental iron');
}

// Rule 11: rx-26 Hypoglycemia -> Egyptian D25%/D10% + Thiamine + Peds D10% 2ml/kg
{
  const full = rxFullText('rx-26');
  assert(/D25%|جلوكوز 25%/.test(full) && /Thiamine/i.test(full) && /2 ml\/kg|2 سم\/كجم/.test(full), 'Rule 11 FAIL: rx-26 must include Egyptian D25%/D10%, Thiamine, and Peds D10% 2ml/kg');
}

// Rule 12: rx-30 Pediatric Fever -> Cetal 250mg/5ml concentration warning + no Brufen in Varicella + no Voltaren
{
  const full = rxFullText('rx-30');
  assert(/250mg\/5ml/.test(full) && /120mg\/5ml/.test(full), 'Rule 12 FAIL: rx-30 must distinguish Cetal 250mg/5ml vs 120mg/5ml');
  assert(/الجديري|Varicella/i.test(full) && /Voltaren/i.test(full), 'Rule 12 FAIL: rx-30 must ban Brufen in Varicella and ban Voltaren suppositories');
}

// Rule 13: rx-31 Pediatric Croup -> NO Solu-Cortef/Hydrocortisone; strictly Dexamethasone 0.6mg/kg (8mg/2ml) + Epinephrine neb
{
  const drugs = rxDrugsText('rx-31');
  assert(!/Solu-Cortef|Hydrocortisone/i.test(drugs), 'Rule 13 FAIL: rx-31 must NEVER prescribe Solu-Cortef/Hydrocortisone');
  assert(/Dexamethasone/i.test(drugs) && /0\.6\s*mg\/kg/.test(drugs) && /8mg\/2ml/.test(drugs), 'Rule 13 FAIL: rx-31 must prescribe Dexamethasone 0.6 mg/kg (8mg/2ml)');
  assert(/Epinephrine|Adrenaline/i.test(drugs) && /0\.5\s*ml\/kg/.test(drugs), 'Rule 13 FAIL: rx-31 must prescribe nebulized Epinephrine 0.5 ml/kg');
}

// Rule 14: rx-41 ACS/STEMI -> Aspirin 300mg + Inferior/RV MI caution + Brilique ban with Streptokinase
{
  const full = rxFullText('rx-41');
  assert(/300\s*mg|300\s*مجم/i.test(full) && /Inferior|البطين الأيمن|RV/i.test(full) && /Brilique.*Streptokinase|Ticagrelor.*Streptokinase/i.test(full), 'Rule 14 FAIL: rx-41 must include Aspirin 300mg, RV/Inferior MI caution, and Brilique contraindication with Streptokinase');
}

// Rule 15: rx-73 Severe Preeclampsia -> strictly MgSO4 10% (4 amp = 40ml = 4g), NEVER 50% in prescription
{
  const drugs = rxDrugsText('rx-73');
  const full = rxFullText('rx-73');
  assert(/10%/.test(drugs) && /4\s*أمبولات/.test(drugs), 'Rule 15 FAIL: rx-73 must use Egyptian MgSO4 10% (4 ampoules = 40ml = 4g)');
  assert(!/50%/.test(drugs), 'Rule 15 FAIL: rx-73 must NOT prescribe MgSO4 50%');
  assert(/Calcium Gluconate/i.test(full), 'Rule 15 FAIL: rx-73 must specify Calcium Gluconate 10% antidote');
}

// Rule 16: rx-43 Hyperkalemia -> Calcium Gluconate 10% first + Insulin/Dextrose + Salbutamol
{
  const full = rxFullText('rx-43');
  assert(/Calcium Gluconate/i.test(full) && /Actrapid|Regular Insulin/i.test(full) && /Farcolin|Salbutamol/i.test(full), 'Rule 16 FAIL: rx-43 must include Calcium Gluconate 10%, Insulin+Dextrose, and Salbutamol');
}

// Rule 17: rx-44 Adult DKA -> Normal Saline first + K+ check (< 3.3 hold insulin!)
{
  const full = rxFullText('rx-44');
  assert(/Normal Saline|0\.9%/i.test(full) && /3\.3/.test(full), 'Rule 17 FAIL: rx-44 must include Normal Saline first and K+ < 3.3 insulin hold rule');
}

// Rule 18: rx-46 Status Epilepticus -> Benzo + 2nd-line AED + RBS check + Eclampsia rx-73 link
{
  const full = rxFullText('rx-46');
  assert(/Midazolam|Diazepam/i.test(full) && /Tiratam|Levetiracetam|Phenytoin/i.test(full) && /RBS/i.test(full) && /rx-73/.test(full), 'Rule 18 FAIL: rx-46 must cover Benzo, 2nd-line AED, RBS, and Eclampsia rx-73');
}

// Rule 19: rx-50 Acute UGIB Variceal -> Terlipressin/Octreotide + Ceftriaxone + Hb < 7 restrictive transfusion
{
  const full = rxFullText('rx-50');
  assert(/Terlipressin|Octreotide|Glypressin|Sandostatin/i.test(full) && /Ceftriaxone/i.test(full) && /7/.test(full), 'Rule 19 FAIL: rx-50 must cover vasoactive drug, Ceftriaxone prophylaxis, and restrictive Hb < 7 transfusion');
}

// Rule 20: rx-60 Pediatric GAS Tonsillitis -> Amoxicillin 50 mg/kg/day x 10 days, NOT Augmentin first-line
{
  const rx = byId.get('rx-60');
  const firstLines = rx.prescription.filter((p) => p.role === 'first_line').map((p) => `${p.drug} ${p.dose} ${p.duration}`).join(' ');
  assert(/Amoxicillin|E-Mox|Biomox/i.test(firstLines) && /50\s*mg\/kg/i.test(firstLines) && /10 أيام/.test(firstLines), 'Rule 20 FAIL: rx-60 must prescribe Amoxicillin 50 mg/kg/day x 10 days first-line');
  assert(!/Augmentin/i.test(firstLines), 'Rule 20 FAIL: rx-60 must NOT put Augmentin first-line');
}

// Rule 21: rx-68 Acute Pancreatitis -> WATERFALL 1.5 ml/kg/hr + NO Pethidine prescribed
{
  const drugs = rxDrugsText('rx-68');
  assert(/1\.5\s*ml\/kg\/hr/i.test(drugs) && !/Pethidine/i.test(byId.get('rx-68').prescription.map((p) => p.drug).join(' ')), 'Rule 21 FAIL: rx-68 must follow WATERFALL 1.5 ml/kg/hr and NOT prescribe Pethidine');
}

// Rule 22: rx-77 Cardiac Arrest ACLS -> Adrenaline 1mg + Amiodarone 300mg + NO shock Asystole/PEA
{
  const full = rxFullText('rx-77');
  assert(/200J/i.test(full) && /Adrenaline 1mg/i.test(full) && /300mg/i.test(full) && /Asystole.*PEA/i.test(full), 'Rule 22 FAIL: rx-77 ACLS incomplete');
}

// Rule 23: rx-78 Adult Sepsis -> 30 ml/kg + Noradrenaline MAP >= 65 + no Dopamine first-line
{
  const full = rxFullText('rx-78');
  assert(/30\s*ml\/kg/i.test(full) && /Noradrenaline/i.test(full) && /MAP\s*≥\s*65/i.test(full), 'Rule 23 FAIL: rx-78 Sepsis Hour-1 Bundle incomplete');
}

// Rule 24: rx-79 Organophosphate -> Atropine doubling to clear chest + NO Succinylcholine
{
  const full = rxFullText('rx-79');
  assert(/Atropine/i.test(full) && /جفاف الصدر|Clear Chest/i.test(full) && /Succinylcholine/i.test(full), 'Rule 24 FAIL: rx-79 Organophosphate missing clear chest endpoint or Succinylcholine ban');
}

// Rule 25: rx-80 Aluminum Phosphide (حبة الغلة) -> ZERO water/lavage + Paraffin oil + MgSO4 10%
{
  const full = rxFullText('rx-80');
  assert(/ممنوع.*الماء|قطرة ماء/i.test(full) && /برافين|Paraffin/i.test(full) && /MgSO4 10%/i.test(full), 'Rule 25 FAIL: rx-80 Aluminum Phosphide missing zero-water rule or Paraffin oil / MgSO4 10%');
}

// Rule 26: rx-81 Toxins & Button Battery -> NAC < 8h + NO emesis/lavage in corrosives/kerosene + Button Battery < 2h & NO honey < 1y
{
  const full = rxFullText('rx-81');
  assert(/NAC|N-Acetylcysteine/i.test(full) && /Button Battery/i.test(full) && /ساعتين/i.test(full) && /أقل من سنة/i.test(full), 'Rule 26 FAIL: rx-81 missing NAC, Button Battery < 2h, or infant honey botulism ban');
}

// Rule 27: rx-82 Scorpion & Snake -> Antivenom + Prazosin + NO incision/tourniquet
{
  const full = rxFullText('rx-82');
  assert(/Scorpion Antivenom/i.test(full) && /Prazosin/i.test(full) && /Tourniquet/i.test(full), 'Rule 27 FAIL: rx-82 missing Scorpion Antivenom, Prazosin, or tourniquet ban');
}

// Rule 28: rx-83 Acute Burns -> Ringer Lactate from burn time + Airway/Inhalation + NO ice/toothpaste
{
  const full = rxFullText('rx-83');
  assert(/Ringer Lactate/i.test(full) && /وقت.*الحرق/i.test(full) && /معجون\s*(?:ال)?أسنان/i.test(full), 'Rule 28 FAIL: rx-83 missing burn-time Fluid rule or ice/toothpaste ban');
}

// Rule 29: rx-84 Severe Hyponatremia -> 3% NaCl 100-150ml + 6-8 mEq/L 24h ODS ceiling
{
  const full = rxFullText('rx-84');
  assert(/NaCl 3%|Saline 3%/i.test(full) && /6–8\s*mEq\/L/i.test(full) && /ODS/i.test(full), 'Rule 29 FAIL: rx-84 missing 3% NaCl or 6-8 mEq/L ODS ceiling');
}

// Rule 30: rx-85 Thyroid Storm -> PTU/Carbimazole 1h BEFORE Lugol's + Hydrocortisone + NO Aspirin
{
  const full = rxFullText('rx-85');
  assert(/Propranolol/i.test(full) && /PTU/i.test(full) && /Lugol/i.test(full) && /Aspirin/i.test(full), 'Rule 30 FAIL: rx-85 Thyroid Storm sequence or Aspirin ban missing');
}

// Rule 31: rx-86 Adrenal Crisis -> Hydrocortisone 100mg IV STAT without waiting Cortisol
{
  const full = rxFullText('rx-86');
  assert(/100mg IV/i.test(full) && /Cortisol/i.test(full), 'Rule 31 FAIL: rx-86 Adrenal Crisis missing immediate Hydrocortisone 100mg IV');
}

// Rule 32: rx-87 Bacterial Meningitis -> Dexamethasone before/with Ceftriaxone 2g q12h + Ampicillin > 50y
{
  const full = rxFullText('rx-87');
  assert(/Dexamethasone/i.test(full) && /2g IV (?:كل 12 ساعة|q12h)/i.test(full) && /Ampicillin/i.test(full) && /50 سنة/i.test(full), 'Rule 32 FAIL: rx-87 Meningitis missing Dexamethasone timing, 2g q12h Ceftriaxone, or Ampicillin > 50y');
}

// Rule 33: rx-90 Dog Bite Rabies PEP -> 15 min soap/water + Deltoid (NO Gluteal) + ERIG/HRIG Cat III
{
  const full = rxFullText('rx-90');
  assert(/15 دقيقة/i.test(full) && /Deltoid/i.test(full) && /Gluteal/i.test(full) && /ERIG/i.test(full), 'Rule 33 FAIL: rx-90 Rabies PEP missing 15-min wash, Deltoid rule, or ERIG');
}

// Rule 34: rx-94 Pediatric DKA & rx-95 Neonatal Sepsis -> Peds 10 ml/kg + NO bolus insulin; Neonate NO Ceftriaxone <= 28d
{
  const dka = rxFullText('rx-94');
  const neo = rxFullText('rx-95');
  assert(/10\s*ml\/kg/i.test(dka) && /Bolus Insulin/i.test(dka) && /3% NaCl|Saline 3%/i.test(dka), 'Rule 34a FAIL: rx-94 Pediatric DKA missing 10 ml/kg or cerebral edema guardrails');
  assert(/Ampicillin/i.test(neo) && /Cefotaxime/i.test(neo) && /ممنوع تماماً إعطاء Ceftriaxone/i.test(neo), 'Rule 34b FAIL: rx-95 Neonatal Sepsis missing Ceftriaxone <= 28d ban');
}

// Rule 35: rx-97 Acute Limb Ischemia (Heparin STAT) + rx-98 Testicular Torsion (< 6h) + rx-100 APH (NO PV!)
{
  assert(/5,000|80 IU\/kg/i.test(rxFullText('rx-97')) && /Heparin/i.test(rxFullText('rx-97')), 'Rule 35a FAIL: rx-97 missing immediate Heparin 5000u IV STAT');
  assert(/6 ساعات/i.test(rxFullText('rx-98')) && /Doppler/i.test(rxFullText('rx-98')), 'Rule 35b FAIL: rx-98 missing 6h window or no-Doppler-delay rule');
  assert(/NO PV|ممنوع تماماً عمل فحص مهبلي يدوي/i.test(rxFullText('rx-100')) && /Placenta Previa/i.test(rxFullText('rx-100')), 'Rule 35c FAIL: rx-100 APH missing strict NO PV rule');
}

// Rule 36: rx-101 Chronic HTN -> Dual combo first-line + BAN ACEi+ARB together + BAN in pregnancy
{
  const full = rxFullText('rx-101');
  assert(/Exforge|Amlodipine/i.test(full) && /ACEi \+ ARB/i.test(full) && /حامل/i.test(full), 'Rule 36 FAIL: rx-101 Chronic HTN missing dual combo or ACEi+ARB/pregnancy bans');
}

// Rule 37: rx-102 Tinea & Pityriasis -> Terbinafine + Ketoconazole shampoo + BAN Kenacomb/steroid creams
{
  const full = rxFullText('rx-102');
  assert(/Terbinafine/i.test(full) && /Ketoconazole|Nizoral/i.test(full) && /Kenacomb|Tinea Incognito/i.test(full), 'Rule 37 FAIL: rx-102 Tinea missing Terbinafine, Nizoral, or Kenacomb ban');
}

// Rule 38: rx-103 Eczema -> Hydrocortisone 1% for face/folds + BAN Dermovate/Betnovate on face/diaper
{
  const full = rxFullText('rx-103');
  assert(/Hydrocortisone 1%|Cortiderm/i.test(full) && /Dermovate/i.test(full) && /Diprofos/i.test(full), 'Rule 38 FAIL: rx-103 Eczema missing Hydrocortisone 1% face rule or potent steroid/Diprofos bans');
}

// Rule 39: rx-104 Herpes Zoster -> 72h Valacyclovir/Acyclovir + renal adjustment + Hutchinson's eye red flag
{
  const full = rxFullText('rx-104');
  assert(/72 ساعة/i.test(full) && /Valacyclovir/i.test(full) && /Hutchinson/i.test(full) && /CrCl|الكرياتينين/i.test(full), 'Rule 39 FAIL: rx-104 Herpes Zoster missing 72h rule, Hutchinson sign, or renal adjustment');
}

// Rule 40: rx-105 Bell's Palsy -> 72h Prednisolone 60mg + Eye protection + Forehead sparing = Stroke!
{
  const full = rxFullText('rx-105');
  assert(/60mg/i.test(full) && /72 ساعة/i.test(full) && /القرنية|الدموع|دموع/i.test(full) && /Central Stroke|جلطة مخية/i.test(full), 'Rule 40 FAIL: rx-105 Bell Palsy missing 60mg steroid, eye care, or central stroke rule');
}

// Rule 41: rx-106 Infant Diaper/Colic/GER + rx-107 Peds IDA & Rickets
{
  const f106 = rxFullText('rx-106');
  const f107 = rxFullText('rx-107');
  assert(/Zinc Oxide|Sudocrem/i.test(f106) && /Kenacomb/i.test(f106) && /Bilious|أخضر مراري/i.test(f106), 'Rule 41a FAIL: rx-106 missing Zinc Oxide, Kenacomb ban, or bilious vomiting red flag');
  assert(/3–6 mg\/kg/i.test(f107) && /Vidrop/i.test(f107) && /Devarol-S/i.test(f107) && /كالسيوم/i.test(f107), 'Rule 41b FAIL: rx-107 missing elemental iron dosing, Vidrop, Calcium co-therapy, or Devarol-S guard');
}

// Rule 42: rx-108 Osteoarthritis -> Topical Diclofenac first-line + BAN chronic oral NSAIDs in CKD/elderly + Septic Arthritis rule
{
  const full = rxFullText('rx-108');
  assert(/Diclofenac Gel|Voltaren Emulgel/i.test(full) && /Septic Arthritis/i.test(full), 'Rule 42 FAIL: rx-108 OA missing topical NSAID first-line or Septic Arthritis ban');
}

// Rule 43: rx-109 Adult Acute Asthma ER -> Farcolin + Atrovent + Early Steroid + MgSO4 10% (20ml=2g) + NO sedatives
{
  const full = rxFullText('rx-109');
  assert(/Farcolin/i.test(full) && /Atrovent/i.test(full) && /MgSO4 10%/i.test(full) && /20 سم/i.test(full) && /مهدئ/i.test(full), 'Rule 43 FAIL: rx-109 Adult Acute Asthma ER missing core meds or sedative ban');
}

// Rule 44: rx-110 CO & Opioid/Tramadol + rx-111 Symptomatic Bradycardia
{
  const f110 = rxFullText('rx-110');
  const f111 = rxFullText('rx-111');
  assert(/Non-Rebreather/i.test(f110) && /Pulse Oximeter/i.test(f110) && /Naloxone/i.test(f110) && /الترامادول/i.test(f110), 'Rule 44a FAIL: rx-110 missing CO pulse-ox trap or Naloxone/Tramadol rules');
  assert(/Atropine 1mg/i.test(f111) && /Transcutaneous Pacing/i.test(f111) && /0\.5mg/i.test(f111), 'Rule 44b FAIL: rx-111 Bradycardia missing Atropine 1mg, TCP, or <0.5mg warning');
}

// Rule 45: rx-112 Hypokalemia/Hypocalcemia + rx-113 Chemical Eye Burn/Corneal Abrasion
{
  const f112 = rxFullText('rx-112');
  const f113 = rxFullText('rx-113');
  assert(/KCl 15%/i.test(f112) && /Calcium Gluconate 10%/i.test(f112) && /MgSO4 10%/i.test(f112) && /IV Push/i.test(f112), 'Rule 45a FAIL: rx-112 missing KCl 15% no-push, Ca Gluconate 10%, or Mg replacement');
  assert(/30 دقيقة/i.test(f113) && /Benox/i.test(f113) && /Pseudomonas/i.test(f113) && /Pred Forte|Tobradex/i.test(f113), 'Rule 45b FAIL: rx-113 Eye ER missing 30-min wash, Benox take-home ban, steroid drop ban, or Pseudomonas coverage');
}

// Rule 46: Upgraded existing clinic Rx (rx-13 Amoeba cysts, rx-18 Nitrofurantoin trimesters, rx-39 CDC Trichomonas 7d, rx-57 Brucella pregnancy Septrin caution)
{
  assert(/Furamebe|Amoebyl/i.test(rxFullText('rx-13')) && /Furazole/i.test(byId.get('rx-13').neverDo.join(' ')), 'Rule 46a FAIL: rx-13 Amoebic Dysentery must use pure Furamebe/Amoebyl and warn against double-Flagyl Furazole');
  assert(/الثلث الأول/i.test(rxFullText('rx-18')) && /38/.test(rxFullText('rx-18')), 'Rule 46b FAIL: rx-18 Pregnancy UTI missing 1st-trimester & >=38w Nitrofurantoin rules');
  assert(/7 أيام/i.test(rxFullText('rx-39')) && /2g/i.test(rxFullText('rx-39')), 'Rule 46c FAIL: rx-39 Trichomonas missing CDC 7-day female vs 2g male rule');
  assert(/الأسبوع 36|الثلث الأول/i.test(rxFullText('rx-57')), 'Rule 46d FAIL: rx-57 Brucellosis missing pregnancy Septrin trimester caution');
}

// Rule 47: rx-114 Dyslipidemia -> High-intensity Statin + TG >= 500 Fenofibrate + BAN Gemfibrozil+Statin & Pregnancy
{
  const full = rxFullText('rx-114');
  assert(/Ator|Rosuvastatin/i.test(full) && /Fenofibrate|Lipanthyl/i.test(full) && /Gemfibrozil/i.test(full), 'Rule 47 FAIL: rx-114 Dyslipidemia missing Statin, Fenofibrate, or Gemfibrozil ban');
}

// Rule 48: rx-115 Adult Vit D & B12 -> 50,000 IU weekly + BAN One Alpha for nutritional Vit D + BAN Folic alone before B12
{
  const full = rxFullText('rx-115');
  assert(/50,000 IU/i.test(full) && /One Alpha/i.test(full) && /Folic Acid/i.test(full) && /B12/i.test(full), 'Rule 48 FAIL: rx-115 Vit D/B12 missing 50,000 IU, One Alpha ban, or Folic-before-B12 ban');
}

// Rule 49: rx-116 Diabetic Neuropathy -> Duloxetine/Pregabalin/Gabapentin + BAN Tramadol/Opioids
{
  const full = rxFullText('rx-116');
  assert(/Duloxetine/i.test(full) && /Pregabalin/i.test(full) && /Tramadol/i.test(full), 'Rule 49 FAIL: rx-116 Neuropathy missing first-line agents or Tramadol ban');
}

// Rule 50: rx-117 Tension Headache & Trigeminal Neuralgia -> MOH <=2d/wk + Carbamazepine first-line + MRI
{
  const full = rxFullText('rx-117');
  assert(/Carbamazepine|Tegretol/i.test(full) && /MRI/i.test(full) && /MOH/i.test(full), 'Rule 50 FAIL: rx-117 missing Carbamazepine, MRI, or MOH guardrail');
}

// Rule 51: rx-118 Chronic HFrEF 4 Pillars -> ARNI/ACEi + HF BB + SGLT2i + MRA + 36h Entresto washout + BAN NSAIDs/Verapamil
{
  const full = rxFullText('rx-118');
  assert(/Entresto/i.test(full) && /36 ساعة/i.test(full) && /Spironolactone/i.test(full) && /SGLT2i|Jardiance/i.test(full) && /Diltiazem/i.test(full), 'Rule 51 FAIL: rx-118 HFrEF missing 4 pillars, 36h Entresto washout, or CCB/NSAID ban');
}

// Rule 52: rx-119 Primary Care GAD/Depression -> SSRI first-line + BAN chronic Benzos + Bipolar screen + Suicide screen
{
  const full = rxFullText('rx-119');
  assert(/Escitalopram|Sertraline/i.test(full) && /Benzodiazepines|Xanax/i.test(full) && /Bipolar/i.test(full) && /الانتحار/i.test(full), 'Rule 52 FAIL: rx-119 Psych missing SSRI, Benzo ban, Bipolar screen, or suicide screen');
}

// Rule 53: rx-120 Acne + rx-121 Seborrheic + rx-122 Warts (NO Collomak in DM!)
{
  const f120 = rxFullText('rx-120');
  const f122 = rxFullText('rx-122');
  assert(/Adapalene/i.test(f120) && /Benzoyl Peroxide/i.test(f120) && /Pseudotumor Cerebri/i.test(f120), 'Rule 53a FAIL: rx-120 Acne missing Adapalene/BPO or Doxy+Isotretinoin ban');
  assert(/Salicylic Acid|Collomak/i.test(f122) && /سكري/i.test(f122), 'Rule 53b FAIL: rx-122 Warts missing diabetic Collomak ban');
}

// Rule 54: rx-123 Plantar Fasciitis + rx-124 Carpal Tunnel + rx-125 Dry Eye/Stye (NO squeezing stye / NO steroid drops)
{
  assert(/إطالة/i.test(rxFullText('rx-123')) && /تمزق/i.test(rxFullText('rx-123')), 'Rule 54a FAIL: rx-123 Plantar Fasciitis missing stretching or Achilles steroid rupture warning');
  assert(/Splint|جبيرة/i.test(rxFullText('rx-124')) && /Thenar/i.test(rxFullText('rx-124')), 'Rule 54b FAIL: rx-124 Carpal Tunnel missing wrist splint or Thenar atrophy red flag');
  assert(/كمادات.*دافئ/i.test(rxFullText('rx-125')) && /عصر/i.test(rxFullText('rx-125')) && /Orbital Cellulitis/i.test(rxFullText('rx-125')), 'Rule 54c FAIL: rx-125 Eye Clinic missing warm compress, no-squeeze rule, or Orbital Cellulitis red flag');
}

// Rule 55: rx-126 Antenatal Care -> Folic acid + Iron/Ca separated >=2h + Rhogam 28w + BAN NSAIDs >20-28w
{
  const full = rxFullText('rx-126');
  assert(/Folic Acid/i.test(full) && /ساعتين/i.test(full) && /Rhogam|Anti-D/i.test(full) && /NSAIDs/i.test(full), 'Rule 55 FAIL: rx-126 Antenatal missing Folic, Iron/Ca separation, Rhogam, or late-pregnancy NSAID ban');
}

// Rule 56: rx-127 Dysmenorrhea & AUB -> NSAID first-line + Kapron DVT ban + Postmenopausal biopsy rule
{
  const full = rxFullText('rx-127');
  assert(/Naproxen|Mefenamic/i.test(full) && /Kapron/i.test(full) && /β-hCG/i.test(full) && /انقطاع الطمث/i.test(full), 'Rule 56 FAIL: rx-127 AUB missing beta-hCG, Kapron, or postmenopausal biopsy rule');
}

// Rule 57: rx-128 PCOS & Contraception -> Letrozole note + WHO MEC Cat 4 bans (Migraine with Aura, breastfeeding <6m, >=35 smoker)
{
  const full = rxFullText('rx-128');
  assert(/Letrozole/i.test(full) && /Cerazette|Progestin/i.test(full) && /Migraine with Aura|هالة/i.test(full), 'Rule 57 FAIL: rx-128 PCOS/Contraception missing Letrozole, POP, or Migraine with Aura COC ban');
}

// Rule 58: rx-129 Osteoporosis -> Alendronate 70mg weekly upright 30-60 min with plain water + CrCl/eGFR < 35 ban
{
  const full = rxFullText('rx-129');
  assert(/Alendronate 70mg/i.test(full) && /30–60 دقيقة/i.test(full) && /(?:eGFR|CrCl) < 35/i.test(full), 'Rule 58 FAIL: rx-129 Osteoporosis missing Alendronate upright rule or CrCl/eGFR < 35 ban');
}

// Rule 59: rx-130 Prostatitis (2-4w, NO massage!) + rx-131 Ear Wax (NO wash if perforated + >4w hoarseness ENT!) + rx-132 GINA 2024 (NO SABA alone!)
{
  assert(/2–4 أسابيع/i.test(rxFullText('rx-130')) && /Prostatic Massage|مساج/i.test(rxFullText('rx-130')), 'Rule 59a FAIL: rx-130 Prostatitis missing 2-4w duration or no-massage ban');
  assert(/مثقوبة|ثقب.*الطبلة|ثقب بطبلة/i.test(rxFullText('rx-131')) && /(?:>\s*|3–)4 أسابيع/i.test(rxFullText('rx-131')), 'Rule 59b FAIL: rx-131 ENT missing perforated TM wash ban or >4w hoarseness ENT referral');
  assert(/Symbicort/i.test(rxFullText('rx-132')) && /SABA/i.test(rxFullText('rx-132')), 'Rule 59c FAIL: rx-132 Chronic Asthma missing GINA Track 1 / no-SABA-alone rule');
}

// Rule 60: rx-133 MASLD/Cirrhosis (7-10% weight loss + US+AFP q6m) + rx-134 Peds Constipation/Enuresis + rx-135 Egypt MOH Vaccines (NO honey/cow milk <1y)
{
  assert(/7–10%/i.test(rxFullText('rx-133')) && /AFP/i.test(rxFullText('rx-133')), 'Rule 60a FAIL: rx-133 MASLD/Cirrhosis missing 7-10% weight loss or q6m AFP surveillance');
  assert(/PEG 3350|Macrogol/i.test(rxFullText('rx-134')) && /Minirin/i.test(rxFullText('rx-134')) && /Hirschsprung/i.test(rxFullText('rx-134')), 'Rule 60b FAIL: rx-134 Peds Constipation/Enuresis missing PEG, Minirin fluid rule, or Hirschsprung');
  assert(/BCG/i.test(rxFullText('rx-135')) && /Botulism/i.test(rxFullText('rx-135')) && /البقري/i.test(rxFullText('rx-135')), 'Rule 60c FAIL: rx-135 MOH Vaccines missing BCG schedule, infant honey ban, or cow milk <1y ban');
}

// Rule 61: Upgraded rx-66 (Appendicitis both + no post-op abx uncomplicated + beta-hCG) & rx-67 (Cholecystitis both + Tokyo + biliary colic no abx)
{
  assert(byId.get('rx-66').setting === 'both' && /β-hCG/i.test(rxFullText('rx-66')) && /مضاد.*بعد العملية/i.test(rxFullText('rx-66')), 'Rule 61a FAIL: rx-66 Appendicitis upgrade incomplete');
  assert(byId.get('rx-67').setting === 'both' && /Tokyo/i.test(rxFullText('rx-67')) && /rx-148/i.test(rxFullText('rx-67')), 'Rule 61b FAIL: rx-67 Cholecystitis upgrade incomplete');
}

// Rule 62: rx-136 Warfarin High INR -> Oral Konakion 2.5-5mg (>10 no bleed) + PCC/FFP + 10mg IV slow (major bleed) + NO IM Vitamin K
{
  const full = rxFullText('rx-136');
  assert(/Konakion/i.test(full) && /4-Factor PCC|FFP/i.test(full) && /عضلياً/i.test(full), 'Rule 62 FAIL: rx-136 Warfarin Reversal missing Konakion, PCC/FFP, or no-IM ban');
}

// Rule 63: rx-137 Hyperthyroidism -> Carbimazole + PTU 1st trimester pregnancy + Agranulocytosis sore throat/fever CBC rule
{
  const full = rxFullText('rx-137');
  assert(/Carbimazole/i.test(full) && /PTU/i.test(full) && /Agranulocytosis/i.test(full), 'Rule 63 FAIL: rx-137 Hyperthyroidism missing Carbimazole, 1st-trimester PTU, or Agranulocytosis rule');
}

// Rule 64: rx-138 GDM -> Fasting < 95, 1h < 140, Insulin first-line, postpartum OGTT 4-12w (ADA 2026)
{
  const full = rxFullText('rx-138');
  assert(/< 95/i.test(full) && /< 140/i.test(full) && /الإنسولين/i.test(full) && /(?:4|6)–12 أسبوعاً/i.test(full), 'Rule 64 FAIL: rx-138 GDM missing glycemic targets, Insulin first-line, or postpartum OGTT');
}

// Rule 65: rx-139 Aphthous/Herpes/Dental Abscess -> Ludwig's Angina red flag + Valacyclovir 24-48h
{
  const full = rxFullText('rx-139');
  assert(/Ludwig/i.test(full) && /Valacyclovir/i.test(full) && /Trismus/i.test(full), 'Rule 65 FAIL: rx-139 Dental/Oral missing Ludwig Angina or Valacyclovir');
}

// Rule 66: rx-140 Male UTI & CAUTI -> 5-7d / 10-14d + change catheter first + BAN treating Asymptomatic Bacteriuria
{
  const full = rxFullText('rx-140');
  assert(/7–14|10–14|14 يوماً/i.test(full) && /Biofilm/i.test(full) && /Asymptomatic Bacteriuria/i.test(full), 'Rule 66 FAIL: rx-140 Male UTI/CAUTI missing duration, catheter change, or no-ASB rule');
}

// Rule 67: rx-141 Shoulder/Elbow/Neck -> NO prolonged cervical collar + ACS rule out for left shoulder + Cervical Myelopathy red flag
{
  const full = rxFullText('rx-141');
  assert(/Cervical Collar|طوق الرقبة/i.test(full) && /Cervical Myelopathy/i.test(full) && /ECG/i.test(full), 'Rule 67 FAIL: rx-141 MSK missing collar warning, ECG rule-out, or Myelopathy red flag');
}

// Rule 68: rx-142 Onychomycosis/Psoriasis/Alopecia -> Terbinafine 6w/12w + BAN systemic steroids in Psoriasis (Pustular!) + Minoxidil
{
  const full = rxFullText('rx-142');
  assert(/Terbinafine/i.test(full) && /Pustular Psoriasis/i.test(full) && /Minoxidil/i.test(full), 'Rule 68 FAIL: rx-142 Derm missing Terbinafine, systemic steroid psoriasis ban, or Minoxidil');
}

// Rule 69: rx-143 Sickle Cell Crisis -> Fast opioids < 30-60m + NO Pethidine/ice + Acute Chest Syndrome + Fever >= 38.5 IV Ceftriaxone
{
  const full = rxFullText('rx-143');
  assert(/Acute Chest Syndrome/i.test(full) && /Pethidine/i.test(full) && /Hydroxyurea/i.test(full), 'Rule 69 FAIL: rx-143 Sickle Cell missing ACS, Pethidine ban, or Hydroxyurea');
}

// Rule 70: rx-144 Breastfeeding Safety -> Deep latch/Lanolin + LactMed safe list + BAN Codeine/Tramadol/Pseudoephedrine/COCs <6m
{
  const full = rxFullText('rx-144');
  assert(/Lanolin/i.test(full) && /Codeine|Tramadol/i.test(full) && /Pseudoephedrine/i.test(full), 'Rule 70 FAIL: rx-144 Breastfeeding missing Lanolin, Codeine/Tramadol ban, or decongestant warning');
}

// Rule 71: rx-145 Intussusception & Pyloric Stenosis -> Target Sign/Enema + Pyloric correct electrolytes FIRST before OR
{
  const full = rxFullText('rx-145');
  assert(/Target Sign/i.test(full) && /Enema/i.test(full) && /Alkalosis/i.test(full) && /قبل تصحيح/i.test(full), 'Rule 71 FAIL: rx-145 Peds Surgery missing Target Sign, Enema, or Pyloric electrolyte-first rule');
}

// Rule 72: rx-146 Heat Stroke & Drowning -> Rapid cooling <39C in 30m + BAN antipyretics in Heat Stroke + Drowning 5 rescue breaths / NO Heimlich
{
  const full = rxFullText('rx-146');
  assert(/30 دقيقة/i.test(full) && /خافضات الحرارة/i.test(full) && /5 أنفاس/i.test(full) && /Heimlich/i.test(full), 'Rule 72 FAIL: rx-146 Heat Stroke/Drowning missing cooling, antipyretic ban, or drowning ventilation rule');
}

// Rule 73: rx-147 Epiglottitis & Choking -> BAN throat exam/tongue depressor + NO Heimlich <1y (5 back blows/chest thrusts)
{
  const full = rxFullText('rx-147');
  assert(/خافض اللسان/i.test(full) && /Back Blows/i.test(full) && /Heimlich.*< سنة|لرضيع عمره < سنة/i.test(full), 'Rule 73 FAIL: rx-147 Airway missing tongue-depressor ban or infant choking rule');
}

// Rule 74: rx-148 Acute Cholangitis & LGIB -> Charcot/Reynolds + ERCP < 24h + LGIB rule out rapid UGIB
{
  const full = rxFullText('rx-148');
  assert(/ERCP/i.test(full) && /Charcot/i.test(full) && /UGIB/i.test(full), 'Rule 74 FAIL: rx-148 Cholangitis/LGIB missing ERCP, Charcot, or rapid-UGIB rule');
}

// Rule 75: rx-149 Acute Agitation (RBS/SpO2 first + NO Prone Restraint) + rx-150 Massive PE (<=500ml fluid limit + Alteplase/Streptokinase)
{
  assert(/RBS/i.test(rxFullText('rx-149')) && /Prone Restraint/i.test(rxFullText('rx-149')) && /QTc/i.test(rxFullText('rx-149')), 'Rule 75a FAIL: rx-149 Agitation missing RBS/SpO2 first, QTc, or no-prone-restraint rule');
  assert(/500ml/i.test(rxFullText('rx-150')) && /Alteplase/i.test(rxFullText('rx-150')) && /Streptokinase/i.test(rxFullText('rx-150')), 'Rule 75b FAIL: rx-150 Massive PE missing <=500ml fluid cap or thrombolysis');
}

// Rule 76: Egyptian Formulary Precision — rx-16 Rifaximin 550mg (Traviguard/Idibact, NOT Gastrobiotic 200mg!)
{
  const full = rxFullText('rx-16');
  assert(/Traviguard 550mg|Idibact 550mg/i.test(full) && /200mg/i.test(full), 'Rule 76 FAIL: rx-16 must specify real Egyptian 550mg Rifaximin brands and warn Gastrobiotic is 200mg');
}

// Rule 77: Egyptian Formulary Precision — rx-115 Vit D (Breva D3 / Cholecalcital / Ossofortin 50,000 IU vs daily Davalindi 5,000 IU)
{
  const full = rxFullText('rx-115');
  assert(/Breva D3|Cholecalcital/i.test(full) && /Davalindi 5,000 IU/i.test(full) && !/Biodal/i.test(full), 'Rule 77 FAIL: rx-115 must separate real weekly 50,000 IU brands from daily Davalindi 5,000 IU');
}

// Rule 78: Egyptian Concentration Traps — rx-29 Sulfozinc 20 vs 10 & Jonda/Nausicease + rx-63 Predsol 5 vs Predsol Forte 15
{
  assert(/10mg\/5ml/i.test(rxFullText('rx-29')) && /Jonda|Nausicease/i.test(rxFullText('rx-29')), 'Rule 78a FAIL: rx-29 missing Sulfozinc 2x concentration warning or real oral Ondansetron brands');
  assert(/5mg\/5ml/i.test(rxFullText('rx-63')) && /15mg\/5ml/i.test(rxFullText('rx-63')), 'Rule 78b FAIL: rx-63 missing Predsol 5mg vs Predsol Forte 15mg (3x) concentration trap warning');
}

// Rule 79: Egyptian ER IV Traps — rx-78 Levophrine 4mg/4ml vs Mylan 8mg/4ml + Ceftriaxone/Ringer line-flush rule in rx-66, 78, 91, 96
{
  assert(/Levophrine 4mg\/4ml/i.test(rxFullText('rx-78')) && /8mg\/4ml/i.test(rxFullText('rx-78')), 'Rule 79a FAIL: rx-78 missing Egyptian Noradrenaline 4mg/4ml vs 8mg/4ml concentration warning');
  for (const id of ['rx-66', 'rx-78', 'rx-91', 'rx-96']) {
    assert(/كالسيوم|Calcium/i.test(byId.get(id).neverDo.join(' ')), `Rule 79b FAIL: ${id} prescribes Ceftriaxone + Ringer without line-flush calcium warning`);
  }
}

// Rule 80: Zero unbalanced ** markdown bold markers across all 168 Rx + zero raw ** in plain-text fields + zero non-Egyptian/misspelled legacy brands
{
  for (const rx of RX_TEMPLATES) {
    const fields = [rx.title, rx.complaint, rx.disposition, ...(rx.alternatives||[]), ...(rx.neverDo||[]), ...(rx.patientAdvice||[]), ...(rx.redFlags||[]), ...rx.prescription.flatMap((p) => [p.drug, p.dose, p.duration, p.egpNote||''])];
    for (const f of fields) {
      const cnt = (String(f||'').match(/\*\*/g) || []).length;
      assert(cnt % 2 === 0, `Rule 80a FAIL: ${rx.id} has unbalanced ** bold markers in "${String(f).slice(0, 60)}"`);
    }
    const plainFields = [
      rx.title,
      rx.complaint,
      rx.evidenceSource,
      ...(rx.redFlags || []),
      ...(rx.patientAdvice || []),
      ...rx.prescription.map((p) => p.duration),
    ];
    for (const pf of plainFields) {
      assert(!/\*\*/.test(String(pf || '')), `Rule 80c FAIL: ${rx.id} has raw ** in plain-text field "${String(pf).slice(0, 60)}"`);
    }
  }
  const bannedLegacy = /\b(Lohidran|Monurol|Trencidia|Dramamine|Factu|Levophed|Dentnox|Mycoheal|Ezoleta|Biodal|Valavir|Dewax|Waxol|Dovobet|Duratears|Ciprodex|Gyno-Canesten)\b/g;
  const legacyHits = rxDataSource.match(bannedLegacy) || [];
  assert(legacyHits.length === 0, `Rule 80b FAIL: found non-Egyptian/misspelled legacy brand names: ${Array.from(new Set(legacyHits)).join(', ')}`);
}

// Rule 81: rx-151 Adult HHS -> osmolality >300/>320 + fluids first 500-1000 + delayed 0.05 u/kg/hr insulin + K+ <3.5 + corrected Na+ +2.4 + osmolality <=3 + LMWH VTE
{
  const full = rxFullText('rx-151');
  assert(/300 mOsm\/kg/i.test(full) && /320 mOsm\/kg/i.test(full) && /500–1,000 ml\/hr/i.test(full), 'Rule 81a FAIL: rx-151 HHS missing 2024 osmolality thresholds or 500-1000 ml/hr fluids');
  assert(/0\.05 u\/kg\/hr/i.test(full) && /K\+ < 3\.5/i.test(full) && /\+2\.4/i.test(full) && /≤ 3 mOsm\/kg\/hr/i.test(full) && /LMWH|Clexane/i.test(full), 'Rule 81b FAIL: rx-151 HHS missing 0.05 u/kg/hr insulin, K+<3.5 hold, corrected Na+ +2.4, <=3 mOsm/kg/hr ceiling, or LMWH VTE prophylaxis');
}

// Rule 82: rx-152 Acute Aortic Dissection -> HR <= 60 first + SBP < 120 in 20m + Arterial Line + Egypt IV BB (Labipress/Rotalabtal/Brevibloc/Metopronad) + no Nicardipine/Clevidipine IV + Hydralazine/IABP bans
{
  const full = rxFullText('rx-152');
  const drugs = rxDrugsText('rx-152');
  assert(/HR ≤ 60/i.test(full) && /SBP < 120/i.test(full) && /20 دقيقة/i.test(full) && /Arterial Line/i.test(full), 'Rule 82a FAIL: rx-152 missing HR<=60 first, SBP<120 within 20 min, or Arterial Line');
  assert(/Labipress/i.test(drugs) && /Brevibloc/i.test(drugs) && /Metopronad/i.test(drugs) && /Tridil/i.test(full) && /Nitronal/i.test(full), 'Rule 82b FAIL: rx-152 missing Egypt-registered IV beta-blockers or Tridil/Nitronal 5x trap');
  assert(/Hydralazine/i.test(byId.get('rx-152').neverDo.join(' ')) && /IABP/i.test(byId.get('rx-152').neverDo.join(' ')) && /Type A/i.test(full) && /TEVAR/i.test(full), 'Rule 82c FAIL: rx-152 missing Hydralazine/IABP bans or Type A/TEVAR disposition');
}

// Rule 83: rx-153 VT w/ Pulse & TdP -> 120-150J sync vs unsync defib + MgSO4 10% 2g (NEVER 50%) + K+>4.0 + Overdrive/Isoproterenol + Egypt Amiodarone IV/plain Lidocaine + NO Verapamil/Diltiazem
{
  const full = rxFullText('rx-153');
  const drugs = rxDrugsText('rx-153');
  const neverText = byId.get('rx-153').neverDo.join(' ');
  assert(/120–150 J/i.test(full) && /Unsynchronized/i.test(full) && /Magnesium Sulfate 10%/i.test(drugs) && !/50%/.test(drugs), 'Rule 83a FAIL: rx-153 missing 120-150J sync, unsynchronized TdP defib, or Egypt MgSO4 10% (no 50%)');
  assert(/Cardiomep|Amiron|Cardionorm/i.test(drugs) && /Lidocaine/i.test(drugs) && /K\+ > 4\.0/i.test(full) && /Overdrive Pacing/i.test(full) && /Isoproterenol/i.test(full), 'Rule 83b FAIL: rx-153 missing Egypt Amiodarone IV/plain Lidocaine, K+>4.0, Overdrive Pacing, or Isoproterenol');
  assert(/Verapamil/i.test(neverText) && /Diltiazem/i.test(neverText) && /Amiodarone/i.test(neverText) && /Congenital LQTS/i.test(neverText), 'Rule 83c FAIL: rx-153 neverDo missing Verapamil/Diltiazem, Amiodarone in acquired TdP, or Congenital LQTS Isoproterenol bans');
}

// Rule 84: rx-154 Acute Pericarditis & Tamponade -> Colchicine 0.5mg x 3m + Ibuprofen/Aspirin high-dose + PPI + CRP taper + steroids 2nd-line only + Tamponade Pericardiocentesis/no diuretics-nitrates-PPV
{
  const full = rxFullText('rx-154');
  const neverText = byId.get('rx-154').neverDo.join(' ');
  assert(/Colchicine/i.test(full) && /≤ 70 كجم/i.test(full) && /3 شهور/i.test(full) && /600–800mg/i.test(full) && /750–1000mg/i.test(full) && /CRP/i.test(full), 'Rule 84a FAIL: rx-154 missing Colchicine weight-based 3m regimen, high-dose Ibuprofen/Aspirin, or CRP taper');
  assert(/Aspirin 500mg/i.test(full) && /Aspocid 75mg/i.test(full) && /0\.2–0\.5 mg\/kg/i.test(full) && /Pericardiocentesis/i.test(full) && /250–500 ml/i.test(full), 'Rule 84b FAIL: rx-154 missing Egypt Aspirin 500mg vs 75mg trap, low-dose steroid rule, or Tamponade Pericardiocentesis/250-500ml bridge');
  assert(/Diuretics|المدرات/i.test(neverText) && /Nitrates|النيترات/i.test(neverText) && /PEEP/i.test(neverText) && /1 mg\/kg/i.test(neverText), 'Rule 84c FAIL: rx-154 neverDo missing Tamponade diuretic/nitrate/PEEP bans or high-dose steroid ban');
}

// Rule 85: rx-155 Acute TBI -> CCHR + CRASH-3 <=3h + BTF targets + 3% NaCl/Mannitol 10%/20% + Tiratam 7d + CRASH steroid ban
{
  const full = rxFullText('rx-155');
  const never = byId.get('rx-155').neverDo.join(' ');
  assert(/CCHR/i.test(full) && /Kapron|Hemokapron/i.test(full) && /3 ساعات/i.test(full), 'Rule 85a FAIL: rx-155 missing CCHR or CRASH-3 TXA <=3h');
  assert(/3% NaCl/i.test(full) && /Mannitol 10%/i.test(full) && /Mannitol 20%/i.test(full) && /Tiratam/i.test(full), 'Rule 85b FAIL: rx-155 missing osmotherapy 10%/20% trap or Tiratam');
  assert(/CRASH/i.test(never) && /الكورتيزون|Dexamethasone/i.test(never) && /Hyperventilation|فرط التهوية/i.test(never), 'Rule 85c FAIL: rx-155 neverDo missing CRASH steroid ban or routine hyperventilation ban');
}

// Rule 86: rx-156 SAH -> CT <6h vs LP xanthochromia + Labipress/Rotalabtal + Nimodipine 60mg q4h x21d + NO oral-to-IV + NO ULTRA TXA / Triple-H / Phenytoin
{
  const full = rxFullText('rx-156');
  const never = byId.get('rx-156').neverDo.join(' ');
  assert(/98\.7%/i.test(full) && /Xanthochromia/i.test(full) && /Labipress|Rotalabtal/i.test(full) && /SBP < 160/i.test(full), 'Rule 86a FAIL: rx-156 missing CT <6h / LP xanthochromia / BP control');
  assert(/Nimodipine 60mg/i.test(full) && /21 يوماً/i.test(full) && /30mg q2h/i.test(full), 'Rule 86b FAIL: rx-156 missing enteral Nimodipine 60mg q4h x21d or 30mg q2h hypotension split');
  assert(/ULTRA/i.test(never) && /Triple-H/i.test(never) && /Phenytoin/i.test(never) && /Nimodipine/i.test(never), 'Rule 86c FAIL: rx-156 neverDo missing Nimodipine IV ban, ULTRA TXA ban, Triple-H ban, or Phenytoin ban');
}

// Rule 87: rx-157 HSV Encephalitis -> Acyclovir 10mg/kg IV q8h <6h + CrCl table + 250/500mg + rx-87 co-coverage + <72h PCR repeat + 14-21d IV + NO oral / NO routine steroids
{
  const full = rxFullText('rx-157');
  const never = byId.get('rx-157').neverDo.join(' ');
  assert(/10 mg\/kg IV q8h/i.test(full) && /250mg/i.test(full) && /500mg/i.test(full) && /CrCl/i.test(full), 'Rule 87a FAIL: rx-157 missing Acyclovir 10mg/kg IV q8h, 250/500mg vial trap, or CrCl adjustment');
  assert(/72 ساعة/i.test(full) && /3–7 أيام/i.test(full) && /14–21 يوماً/i.test(full) && /rx-87/i.test(full), 'Rule 87b FAIL: rx-157 missing early <72h PCR repeat rule, 14-21d IV duration, or rx-87 link');
  assert(/فموي/i.test(never) && /كورتيزون/i.test(never) && /Ringer Lactate/i.test(never), 'Rule 87c FAIL: rx-157 neverDo missing oral Acyclovir ban, routine steroid ban, or Cefaxone+Ringer ban');
}

// Rule 88: rx-158 Febrile Neutropenia -> <60m IV antipseudomonal + CrCl + NO plain Pipracil + Tazocin+Vanc AKI + MASCC>=21/CISNE 0 + Filgrastim MIU trap + STRICT rectal/PR ban
{
  const full = rxFullText('rx-158');
  const never = byId.get('rx-158').neverDo.join(' ');
  assert(/38\.3/i.test(full) && /ANC < 500/i.test(full) && /60 دقيقة/i.test(full), 'Rule 88a FAIL: rx-158 missing fever/ANC definition or <60 min golden hour');
  assert(/Cefepime/i.test(full) && /Tazocin/i.test(full) && /Meropenem/i.test(full) && /MASCC ≥ 21/i.test(full) && /CISNE 0/i.test(full) && /30 MIU/i.test(full) && /48 MIU/i.test(full), 'Rule 88b FAIL: rx-158 missing core antibiotics, MASCC/CISNE, or Filgrastim MIU/mcg trap');
  assert(/PR Exam|الفحص الشرجي/i.test(never) && /لبوس شرجي|Suppositories/i.test(never) && /Pipracil/i.test(never) && /Vancomycin/i.test(never), 'Rule 88c FAIL: rx-158 neverDo missing rectal/PR/suppository ban, Pipracil trap, or no-routine-Vancomycin rule');
}

// Rule 89: rx-159 NSTI & Fournier -> <6h OR + q12-24h re-exploration + LRINEC pitfall + triple IV abx + Linezolid 300ml & Dalacin C / Alfaclindamycin + 0 Doxy IV + NO Clindamycin monotherapy / plain Pipracil
{
  const full = rxFullText('rx-159');
  const never = byId.get('rx-159').neverDo.join(' ');
  assert(/LRINEC/i.test(full) && /68\.2%/.test(full) && /40\.8%/.test(full) && /< 6 ساعات/i.test(full) && /12–24 ساعة/i.test(full), 'Rule 89a FAIL: rx-159 missing LRINEC sensitivity pitfall, <6h OR rule, or q12-24h planned re-exploration');
  assert(/Tazocin|Advoctam|Piprataz/i.test(full) && /Meropenem/i.test(full) && /Vancomycin/i.test(full) && /Linezolid/i.test(full) && /300ml/i.test(full) && /Clindamycin/i.test(full) && /Dalacin C/i.test(full) && /Doxycycline IV = 0/i.test(full), 'Rule 89b FAIL: rx-159 missing triple IV coverage, Linezolid 300ml trap, Dalacin C IV, or 0 Doxycycline IV Egypt note');
  assert(/LRINEC/i.test(never) && /Monotherapy/i.test(never) && /Pipracil/i.test(never) && /Fournier/i.test(never) && /HBO|IVIG/i.test(never) && /Ringer Lactate/i.test(never), 'Rule 89c FAIL: rx-159 neverDo missing LRINEC ban, Clindamycin monotherapy ban, Pipracil ban, Fournier abx-only ban, HBO/IVIG delay ban, or Cefaxone+Ringer ban');
}

// Rule 90: rx-160 AMI -> 4 subtypes + multiphasic CTA no oral contrast + normal lactate pitfall + UFH 5x trap/Cal-Heparine/Protam + enteric abx + avoid Digoxin/alpha-agonists + Laparotomy vs Endovascular
{
  const full = rxFullText('rx-160');
  const never = byId.get('rx-160').neverDo.join(' ');
  assert(/CTA/i.test(full) && /بدون صبغة فموية/i.test(full) && /NOMI/i.test(full) && /MVT/i.test(full) && /Second-Look/i.test(full) && /Endovascular/i.test(full), 'Rule 90a FAIL: rx-160 missing multiphasic CTA no-oral rule, 4 subtypes (NOMI/MVT), or laparotomy second-look vs endovascular pathway');
  assert(/Heparin/i.test(full) && /25,000 IU/i.test(full) && /Cal-Heparine/i.test(full) && /Protam/i.test(full) && /Cefaxone/i.test(full) && /Flagyl/i.test(full), 'Rule 90b FAIL: rx-160 missing UFH 5x trap, Cal-Heparine SC rule, Protam antidote, or enteric Gram-neg/anaerobe IV antibiotics');
  assert(/اللاكتات طبيعي/i.test(never) && /الكرياتينين/i.test(never) && /Digoxin/i.test(never) && /Cal-Heparine/i.test(never) && /Ringer Lactate/i.test(never), 'Rule 90c FAIL: rx-160 neverDo missing normal-lactate pitfall, moderate-Cr CTA rule, Digoxin/vasoconstrictor ban, Cal-Heparine IV ban, or Cefaxone+Ringer ban');
}

// Rule 91: rx-161 Transfusion Reactions & MTP -> 60s STOP/no-flush/DAT + AHTR + TRALI no-diuretics vs TACO Lasix 2x + Anaphylaxis Epi 0.5mg IM 4x/IgA + Sepsis abx + 0 Diphenhydramine IV + MTP 1:1:1 / Fibrinogen / TXA <=3h trauma-PPH only / CaCl2 central vs Ca-gluconate / warming >36C
{
  const full = rxFullText('rx-161');
  const never = byId.get('rx-161').neverDo.join(' ');
  assert(/NEW Tubing/i.test(full) && /DAT/i.test(full) && /1–2 ml\/kg\/hr/i.test(full) && /TRALI/i.test(full) && /TACO/i.test(full) && /Epinephrine 0\.5mg IM/i.test(full) && /IgA/i.test(full), 'Rule 91a FAIL: rx-161 missing universal 60s protocol, AHTR UO target, TRALI/TACO differentiation, Epinephrine 0.5mg IM, or IgA check');
  assert(/Diphenhydramine IV = 0/i.test(full) && /Chlorophenalex/i.test(full) && /20mg\/2ml/i.test(full) && /40mg\/4ml/i.test(full) && /1:1:1/i.test(full) && /1\.5–2\.0 g\/L/i.test(full) && /Calcium Chloride 10%/i.test(full) && /Calcium Gluconate 10%/i.test(full) && /> 36°C/i.test(full), 'Rule 91b FAIL: rx-161 missing Egypt formulary traps (0 Diphenhydramine IV, Lasix 2x, CaCl2 vs Ca-gluconate) or MTP 1:1:1 / Fibrinogen / warming targets');
  assert(/Flush/i.test(never) && /TRALI/i.test(never) && /Epinephrine 0\.5mg IM/i.test(never) && /10 أكياس/i.test(never) && /Cal-D B12/i.test(never) && /Calcium Chloride 10%/i.test(never), 'Rule 91c FAIL: rx-161 neverDo missing no-flush rule, TRALI diuretic ban, Epinephrine-first rule, no-10u/24h MTP delay, Cal-D B12 ban, or CaCl2 peripheral ban');
}

// Rule 92: rx-162 TCA Overdose -> QRS >100/>160 + aVR R>3mm + NaHCO3 8.4% pH 7.45-7.55 (<=7.55/Na<=155) + 4 Egypt strengths + Eucarbon trap + Benzo/NO Phenytoin + plain Lidocaine + 20% ILE (NO 10%/TPN) + VA-ECMO + Flumazenil/Physostigmine/Amiodarone bans
{
  const full = rxFullText('rx-162');
  const drugs = rxDrugsText('rx-162');
  const never = byId.get('rx-162').neverDo.join(' ');
  assert(/QRS > 100 ms/i.test(full) && /QRS > 160 ms/i.test(full) && /aVR > 3 mm/i.test(full) && /0\.7/.test(full), 'Rule 92a FAIL: rx-162 missing ECG predictors (QRS >100/>160ms, aVR R>3mm, R/S >0.7)');
  assert(/Sodium Bicarbonate 8\.4%/i.test(drugs) && /1–2 mEq\/kg/i.test(drugs) && /7\.45–7\.55/.test(full) && /pH ≤ 7\.55/.test(full) && /Na\+ ≤ 155/.test(full) && /4\.2%/.test(full), 'Rule 92b FAIL: rx-162 missing NaHCO3 8.4% protocol, pH/Na+ ceilings, or 4 Egypt % strengths');
  assert(/Diazepam/i.test(drugs) && /Midazolam/i.test(drugs) && /Eucarbon/i.test(full) && /Noradrenaline/i.test(drugs) && /Lidocaine/i.test(drugs) && /Intralipid 20%/i.test(full) && /VA-ECMO/i.test(full), 'Rule 92c FAIL: rx-162 missing Benzos, Eucarbon trap, Noradrenaline, plain Lidocaine, 20% ILE, or VA-ECMO');
  assert(/Flumazenil/i.test(never) && /Physostigmine/i.test(never) && /Phenytoin/i.test(never) && /Amiodarone/i.test(never) && /10%/.test(never) && /Kabiven/i.test(never), 'Rule 92d FAIL: rx-162 neverDo missing Flumazenil, Physostigmine, Phenytoin, Amiodarone, or 10% ILE/TPN bans');
}

// Rule 93: rx-163 BB & CCB Overdose -> CCB hyperglycemia vs BB hypoglycemia + early HIET (1 U/kg -> 10 U/kg/hr) + CaCl2 central vs Gluconate + GlucaGen 323 EGP trap + Fortrans WBI ban in shock + Propranolol/Sotalol + 20% ILE + 0 Methylene Blue IV/G6PD + EXTRIP HD (NOT Verapamil)
{
  const full = rxFullText('rx-163');
  const drugs = rxDrugsText('rx-163');
  const never = byId.get('rx-163').neverDo.join(' ');
  assert(/HYPERGLYCEMIA/i.test(full) && /HYPOGLYCEMIA/i.test(full) && /Propranolol/i.test(full) && /Sotalol/i.test(full), 'Rule 93a FAIL: rx-163 missing CCB hyperglycemia vs BB hypoglycemia or Propranolol/Sotalol discriminators');
  assert(/1 U\/kg IV/i.test(drugs) && /10 U\/kg\/hr/i.test(drugs) && /Actrapid/i.test(drugs) && /q15–30min/i.test(full) && /Calcium Chloride 10%/i.test(drugs) && /Calcium Gluconate 10%/i.test(drugs), 'Rule 93b FAIL: rx-163 missing early HIET (1 -> 10 U/kg/hr, q15-30min RBS) or Calcium Chloride vs Gluconate');
  assert(/GlucaGen/i.test(drugs) && /323/.test(full) && /Fortrans/i.test(drugs) && /Lipid Emulsion 20%/i.test(drugs) && /Methylene Blue/i.test(full) && /0 IV SKUs/i.test(full) && /VA-ECMO/i.test(full), 'Rule 93c FAIL: rx-163 missing GlucaGen 323 EGP trap, Fortrans WBI, 20% ILE, Methylene Blue 0 IV SKUs, or VA-ECMO');
  assert(/HIET/i.test(never) && /Fortrans/i.test(never) && /Verapamil/i.test(never) && /Cal-D B12/i.test(never) && /G6PD/i.test(never) && /Sotalol/i.test(never), 'Rule 93d FAIL: rx-163 neverDo missing HIET delay ban, WBI shock ban, Verapamil HD ban, Cal-D B12 ban, G6PD ban, or Sotalol hypokalemia warning');
}

// Rule 94: rx-164 Salicylate Toxicity -> resp alkalosis+HAGMA + Methyl Salicylate (Moov/Deep Heat/Algason) + CNS neuroglycopenia Dextrose + MDAC + NaHCO3 150 mEq/1L D5W (Urine pH 7.5-8.0, K+ >4.0) + Cidamex ban + EXTRIP IHD (>100/>90/pH<=7.20) + Fatal Intubation Trap
{
  const full = rxFullText('rx-164');
  const drugs = rxDrugsText('rx-164');
  const never = byId.get('rx-164').neverDo.join(' ');
  assert(/Methyl Salicylate/i.test(full) && /Moov/i.test(full) && /Deep Heat/i.test(full) && /Algason/i.test(full) && /Spurious/i.test(full), 'Rule 94a FAIL: rx-164 missing pediatric Methyl Salicylate oils (Moov/Deep Heat/Algason) or spurious Cl-/AG trap');
  assert(/150 mEq NaHCO3/i.test(drugs) && /8\.4%/.test(drugs) && /Urine pH 7\.5–8\.0/i.test(drugs) && /K\+ > 4\.0/i.test(drugs) && /Neuroglycopenia/i.test(drugs) && /MDAC/i.test(drugs), 'Rule 94b FAIL: rx-164 missing 150 mEq NaHCO3/1L D5W, Urine pH 7.5-8.0, mandatory K+>4.0, CNS neuroglycopenia Dextrose, or MDAC');
  assert(/> 100 mg\/dL/i.test(drugs) && /> 90 mg\/dL/i.test(drugs) && /pH ≤ 7\.20/i.test(drugs) && /Minute Ventilation/i.test(drugs) && /Permissive Hypercapnia/i.test(drugs), 'Rule 94c FAIL: rx-164 missing EXTRIP HD criteria (>100/>90/pH<=7.20) or fatal intubation trap guardrails');
  assert(/Acetazolamide/i.test(never) && /Cidamex/i.test(never) && /Permissive Hypercapnia/i.test(never) && /Paradoxical Aciduria/i.test(never) && /Dextrose/i.test(never), 'Rule 94d FAIL: rx-164 neverDo missing Acetazolamide/Cidamex ban, intubation/hypercapnia ban, paradoxical aciduria, or Dextrose rule');
}

// Rule 95: rx-165 Methanol & EG -> OG/HAGMA + Snowstorm/Lactate Gap + NO Charcoal + Fomepizole 0 SKUs/Antizole=Albendazole + Ethanol protocol (0.6g/kg, DOUBLE on HD) + Leucovorin 50mg (33x trap) + Thiamine/Pyridoxine (NO Neurobion/Tri-B IV) + EXTRIP 2014 & 2023 HD + selective EG Calcium
{
  const full = rxFullText('rx-165');
  const drugs = rxDrugsText('rx-165');
  const never = byId.get('rx-165').neverDo.join(' ');
  assert(/Osmolar Gap/i.test(full) && /Snowstorm Vision/i.test(full) && /Lactate Gap/i.test(full) && /Antizole/i.test(full) && /Albendazole/i.test(full), 'Rule 95a FAIL: rx-165 missing Osmolar Gap, Snowstorm Vision, Lactate Gap, or Antizole=Albendazole trap');
  assert(/0\.6 g\/kg/i.test(drugs) && /66 mg\/kg\/hr/i.test(drugs) && /100–150 mg\/dL/i.test(drugs) && /Fomepizole/i.test(drugs) && /q4h/i.test(drugs), 'Rule 95b FAIL: rx-165 missing Ethanol protocol (0.6 g/kg, 66 mg/kg/hr, 100-150 mg/dL) or Fomepizole q4h on HD');
  assert(/Leucovorin/i.test(drugs) && /50mg/i.test(drugs) && /Thiamine/i.test(drugs) && /Pyridoxine/i.test(drugs) && /Becozyme/i.test(full) && /Betolvex/i.test(full), 'Rule 95c FAIL: rx-165 missing Leucovorin 50mg, Thiamine/Pyridoxine, Becozyme IV note, or Betolvex B12 trap');
  assert(/pH ≤ 7\.15/i.test(drugs) && /> 70 mg\/dL/i.test(drugs) && /Glycolate > 12/i.test(drugs) && /AG > 27|Anion Gap > 27/i.test(drugs) && /> 310 mg\/dL/i.test(drugs) && /pH < 7\.30/i.test(drugs), 'Rule 95d FAIL: rx-165 missing EXTRIP 2014 Methanol or EXTRIP 2023 EG HD thresholds or NaHCO3 pH <7.30');
  assert(/Activated Charcoal/i.test(never) && /Antizole/i.test(never) && /Neurobion/i.test(never) && /Tri-B/i.test(never) && /كالسيوم/i.test(never), 'Rule 95e FAIL: rx-165 neverDo missing NO Charcoal, Antizole trap, NO Neurobion/Tri-B IV, or selective EG Calcium rule');
}

// Rule 96: rx-166 Benzo & Anticholinergic OD -> Naloxone first + Flumazenil 0.5mg/5ml (0.2mg, Penninga RR 3.81, resedation) + NaHCO3 8.4% 50-150 mEq (pH≤7.55, Na+≤155) + IV Benzos/Foley/cooling + Physostigmine=0/NO Neostigmine + Rivastigmine ToxIC 2026 + Egypt culprits + NO Haloperidol/restraint
{
  const full = rxFullText('rx-166');
  const never = byId.get('rx-166').neverDo.join(' ');
  assert(/Naloxone/i.test(full) && /rx-110/i.test(full) && /Flumazenil/i.test(full) && /0\.5mg\/5ml/i.test(full) && /0\.2mg/i.test(full) && /RR 3\.81/i.test(full) && /Resedation/i.test(full), 'Rule 96a FAIL: rx-166 missing Naloxone-first, Flumazenil 0.5mg/5ml 0.2mg, Penninga RR 3.81, or resedation monitoring');
  assert(/Sodium Bicarbonate 8\.4%/i.test(full) && /50–150 mEq/i.test(full) && /7\.55/.test(full) && /155/.test(full) && /rx-162/i.test(full) && /Foley/i.test(full) && /Neuril/i.test(full) && /Dormicum/i.test(full), 'Rule 96b FAIL: rx-166 missing ECG-directed NaHCO3 8.4% 50-150 mEq ceilings, Foley, or IV Benzo brands');
  assert(/Physostigmine = 0/i.test(full) && /Neostigmine/i.test(full) && /Epistigmin/i.test(full) && /Rivastigmine/i.test(full) && /Exelon/i.test(full) && /ToxIC/i.test(full) && /Parkinol/i.test(full) && /Allergyl/i.test(full) && /Chlorpheniramine/i.test(full) && /Sultan/i.test(full) && /Datura/i.test(full), 'Rule 96c FAIL: rx-166 missing Egypt Physostigmine=0, Neostigmine ban, Rivastigmine ToxIC 2026 note, or Egypt anticholinergic culprits');
  assert(/Flumazenil/i.test(never) && /Neostigmine/i.test(never) && /Haloperidol/i.test(never) && /Prone Restraint|التقييد البدني/i.test(never) && /Foley/i.test(never), 'Rule 96d FAIL: rx-166 neverDo missing Flumazenil, Neostigmine, Haloperidol, unmedicated physical restraint, or Foley guardrails');
}

// Rule 97: rx-167 Withdrawal & DT -> Timeline + RASS 0 to -1 + Diazepam + Lorazepam IV=0 + Librax ban + >40mg/hr Phenobarbital/Sominaletta IM-only/Propofol/Dexmedetomidine + Thiamine 200-300/500mg TID + Lofexidine Detoxydine/Hopdetox + Buprenorphine COWS/GSMHAT + Tramadol + NO Haloperidol monotherapy/Phenytoin/Naltrexone
{
  const full = rxFullText('rx-167');
  const never = byId.get('rx-167').neverDo.join(' ');
  assert(/6–24س/.test(full) && /12–48س/.test(full) && /48–96س/.test(full) && /CIWA-Ar/i.test(full) && /RASS 0 إلى -1/.test(full) && /Neuril/i.test(full) && /Valinil/i.test(full), 'Rule 97a FAIL: rx-167 missing alcohol withdrawal timeline, CIWA-Ar/RASS 0 to -1, or Diazepam brands');
  assert(/Lorazepam IV = 0/i.test(full) && /Apo-Lorazepam/i.test(full) && /Librax/i.test(full) && /Clidinium/i.test(full) && /> 40mg/i.test(full) && /Phenobarbital/i.test(full) && /Sominaletta/i.test(full) && /Propofol/i.test(full) && /Dexmedetomidine/i.test(full) && /Precedex/i.test(full), 'Rule 97b FAIL: rx-167 missing Egypt liver/Lorazepam IV=0, Librax Clidinium trap, or BAP 2026 benzo-refractory DT agents');
  assert(/200–300mg/i.test(full) && /500mg IV TID/i.test(full) && /Becozyme/i.test(full) && /Neurobion/i.test(full) && /Betolvex/i.test(full) && /MgSO4 10%/i.test(full) && /COWS/i.test(full) && /Lofexidine/i.test(full) && /Detoxydine/i.test(full) && /Hopdetox/i.test(full) && /Buprenorphine/i.test(full) && /GSMHAT/i.test(full) && /Tamol/i.test(full), 'Rule 97c FAIL: rx-167 missing Thiamine dosing/Egypt B-complex traps, MgSO4 10%, COWS, Egypt Lofexidine, Buprenorphine GSMHAT, or Tramadol');
  assert(/Haloperidol/i.test(never) && /Monotherapy/i.test(never) && /Decanoas/i.test(never) && /Phenytoin/i.test(never) && /Librax/i.test(never) && /Sominaletta/i.test(never) && /Naltrexone/i.test(never) && /rx-84/i.test(never), 'Rule 97d FAIL: rx-167 neverDo missing Haloperidol monotherapy/depot, Phenytoin, Librax, Sominaletta IV, acute Naltrexone, or rx-84 ODS bans');
}

// Rule 98: rx-168 Electrical, Lightning & Hypothermia -> Parkland trap + UO 1-1.5 + EAST 2021 NO routine NaHCO3/Mannitol + Fasciotomy + Tetagam P (Tetavax=0) + Lightning Reverse Triage/Lichtenberg + 1-min check + Swiss I-IV + horizontal/trunk-first + 40-42C + VA-ECMO <6h + Temp ALS (<30C/30-35C 6-10m) + HOPE + Hydrocortisone before NG Levothyroxine (IV=0)
{
  const full = rxFullText('rx-168');
  const never = byId.get('rx-168').neverDo.join(' ');
  assert(/1,000V|1,000 فولت/i.test(full) && /Parkland/i.test(full) && /1–1\.5 mL\/kg\/hr/i.test(full) && /EAST 2021/i.test(full) && /Fasciotomy/i.test(full) && /24–48 ساعة/.test(full) && /Tetagam P 250 IU/i.test(full) && /Tetavax = 0/i.test(full) && /rx-37/i.test(full), 'Rule 98a FAIL: rx-168 missing electrical voltage/Parkland trap, UO 1-1.5, EAST 2021, Fasciotomy, or Tetagam P / Tetavax=0');
  assert(/Reverse Triage/i.test(full) && /Lichtenberg/i.test(full) && /Otoscopy|طبلة/i.test(full) && /دقيقة كاملة/.test(full) && /Swiss/i.test(full) && /Osborn/i.test(full) && /TRUNK FIRST|للجذع أولاً/i.test(full) && /Afterdrop/i.test(full) && /40–42°C/i.test(full) && /VA-ECMO/i.test(full), 'Rule 98b FAIL: rx-168 missing lightning Reverse Triage/Lichtenberg/otoscopy, 1-min check, Swiss staging, Osborn wave, trunk-first/afterdrop, 40-42C, or VA-ECMO');
  assert(/< 30°C/.test(full) && /30–35°C/.test(full) && /6–10 دقائق/.test(full) && /Cardiomep/i.test(full) && /HOPE Score/i.test(full) && /10–12 mmol\/L/i.test(full) && /Hydrocortisone 100mg IV/i.test(full) && /Levothyroxine IV = 0/i.test(full), 'Rule 98c FAIL: rx-168 missing temp-modified ALS (<30C/30-35C 6-10m), Cardiomep, HOPE score, or Hydrocortisone-before-NG-Levothyroxine (IV=0)');
  assert(/Parkland/i.test(never) && /NaHCO3/i.test(never) && /Mannitol/i.test(never) && /Reverse Triage/i.test(never) && /Lichtenberg/i.test(never) && /Afterdrop/i.test(never) && /Amiodarone IV/i.test(never) && /HOPE Score/i.test(never) && /Levothyroxine/i.test(never) && /Hydrocortisone 100mg IV/i.test(never), 'Rule 98d FAIL: rx-168 neverDo missing Parkland, EAST NaHCO3/Mannitol, Reverse Triage/Lichtenberg, Afterdrop, <30C Amiodarone, HOPE, or Levothyroxine-after-Hydrocortisone bans');
}

// 5. Branding check: zero visible Gemini / جيميناي strings in Rx data/view
// (prop name askGeminiWithPrompt is internal identifier; check visible Arabic/English strings)
const visibleGeminiData = rxDataSource.match(/جيميناي|جيمناي|\bGemini\b/gi) || [];
const visibleGeminiView = rxViewSource.match(/جيميناي|جيمناي/gi) || [];
assert(visibleGeminiData.length === 0, `Found visible Gemini mention in rxTemplates.ts: ${visibleGeminiData.join(', ')}`);
assert(visibleGeminiView.length === 0, `Found visible Gemini mention in RxTemplatesView.tsx: ${visibleGeminiView.join(', ')}`);

// Summary stats
const countsByCategory = {};
const countsBySetting = { er: 0, clinic: 0, both: 0 };
for (const c of RX_CATEGORIES) countsByCategory[c] = 0;
for (const rx of RX_TEMPLATES) {
  countsByCategory[rx.category] = (countsByCategory[rx.category] || 0) + 1;
  countsBySetting[rx.setting] = (countsBySetting[rx.setting] || 0) + 1;
}

console.log('=== ETMAEN RX ARCHIVE MEDICAL & STRUCTURAL AUDIT ===');
console.log(`Total Rx Templates: ${RX_TEMPLATES.length} / 168`);
console.log(`Specialties (${RX_CATEGORIES.length}):`);
for (const [cat, count] of Object.entries(countsByCategory)) {
  console.log(`  - ${cat}: ${count}`);
}
console.log(`By Setting: ER=${countsBySetting.er}, Clinic=${countsBySetting.clinic}, Both=${countsBySetting.both} (Total ER Tab = ${countsBySetting.er + countsBySetting.both}, Total Clinic Tab = ${countsBySetting.clinic + countsBySetting.both})`);
console.log(`Medical Red-Line Rules: 98 checked`);
console.log(`Warnings: ${warnings.length}`);
console.log(`Errors: ${errors.length}`);

if (errors.length > 0) {
  console.error('\nFAILED CHECKS:');
  for (const e of errors) console.error(`  [FAIL] ${e}`);
  process.exit(1);
}

console.log('\nAUDIT RESULT: 168/168 PASS (100% CLEAN)');
