import type { GlossaryTerm } from '../types';

export interface GlossaryTermEnglishOverlay {
  englishMeaning: string;
  clinicalNote: string;
  fullExpansion?: string;
}

/**
 * Complete English clinical overlay for all entries in `BUILTIN_MEDICAL_GLOSSARY`.
 * Keyed by lowercase `term`.
 */
export const MEDICAL_GLOSSARY_EN: Record<string, GlossaryTermEnglishOverlay> = {
  dka: {
    englishMeaning: 'Life-threatening hyperglycemic ketoacidosis',
    clinicalNote:
      'Hyperglycemia (>250 mg/dL), ketonemia/ketonuria, and high-anion-gap metabolic acidosis (pH < 7.3). Priority order: IV fluids first, then K+ check/replacement, then Regular Insulin IV infusion.',
  },
  hhs: {
    englishMeaning: 'Severe hyperosmolar hyperglycemia without ketoacidosis',
    clinicalNote:
      'Common in elderly T2DM: extreme hyperglycemia (>600 mg/dL), hyperosmolality (>320 mOsm/kg), and profound dehydration with minimal ketosis. Aggressive IV fluids are the cornerstone.',
  },
  ecg: {
    englishMeaning: '12-lead cardiac electrical tracing',
    clinicalNote:
      'Mandatory within 10 minutes for any patient with chest pain, palpitations, syncope, or acute dyspnea to rule out STEMI and lethal arrhythmias.',
  },
  abg: {
    englishMeaning: 'Arterial acid-base, oxygenation & lactate analysis',
    clinicalNote:
      'Measures pH, PaO2, PaCO2, HCO3, and lactate. Essential for respiratory failure, shock, and metabolic acidosis evaluation in the ER.',
  },
  vbg: {
    englishMeaning: 'Venous blood gas for acid-base & electrolytes',
    clinicalNote:
      'Easier and less painful alternative to ABG for trending pH, HCO3, lactate, and K+ in conditions like DKA.',
  },
  nsaids: {
    englishMeaning: 'Non-steroidal anti-inflammatory analgesics',
    clinicalNote:
      'Examples: Diclofenac (Voltaren/Cataflam), Ketorolac, Ibuprofen. Avoid in PUD, CKD/AKI, severe HTN, aspirin-sensitive asthma, and pregnancy (especially ≥ 20 weeks).',
  },
  acs: {
    englishMeaning: 'Spectrum of acute myocardial ischemia/infarction',
    clinicalNote:
      'Encompasses STEMI, NSTEMI, and unstable angina; requires immediate ECG (<10 min), serial troponin, and dual antiplatelet loading (after excluding contraindications).',
  },
  stemi: {
    englishMeaning: 'Transmural myocardial infarction with ST elevation',
    clinicalNote:
      'Complete coronary occlusion — "Time is myocardium". Requires immediate reperfusion via Primary PCI (door-to-balloon ≤ 90 min) or fibrinolysis if PCI is delayed.',
  },
  nstemi: {
    englishMeaning: 'Myocardial infarction without ST-segment elevation',
    clinicalNote:
      'Elevated cardiac Troponin without persistent ST elevation; manage with dual antiplatelets, anticoagulation, anti-ischemic therapy, and risk-stratified early angiography.',
  },
  pci: {
    englishMeaning: 'Coronary angioplasty and stent placement',
    clinicalNote:
      'Preferred reperfusion strategy for STEMI when achievable within 90–120 minutes of first medical contact.',
  },
  cpr: {
    englishMeaning: 'Emergency chest compressions & ventilation for cardiac arrest',
    clinicalNote:
      'High-quality chest compressions at 100–120/min, depth 5–6 cm, full chest recoil, and minimal interruptions.',
  },
  gcs: {
    englishMeaning: 'Standardized coma & consciousness score (3–15)',
    clinicalNote:
      'Eye (4) + Verbal (5) + Motor (6). GCS ≤ 8 ("less than 8, intubate") demands immediate airway protection.',
  },
  spo2: {
    englishMeaning: 'Pulse oximetry arterial oxygen saturation',
    clinicalNote:
      'Normal 95–100%. In COPD retainers, target 88–92% to avoid worsening hypercapnia.',
  },
  bp: {
    englishMeaning: 'Systemic arterial blood pressure (SBP/DBP)',
    clinicalNote:
      'Always interpret alongside end-organ perfusion (mentation, urine output, capillary refill) rather than as an isolated number.',
  },
  hr: {
    englishMeaning: 'Ventricular heart rate in beats per minute',
    clinicalNote:
      'Normal adult range 60–100 bpm. Unexplained tachycardia is often the earliest warning sign of shock, hypovolemia, PE, or sepsis.',
  },
  rr: {
    englishMeaning: 'Breaths per minute',
    clinicalNote:
      'The most frequently neglected vital sign in the ER! RR ≥ 22/min is a sensitive early marker of clinical deterioration and qSOFA sepsis risk.',
  },
  map: {
    englishMeaning: 'Average arterial perfusion pressure across the cardiac cycle',
    clinicalNote:
      'Formula: (SBP + 2 × DBP) / 3. Resuscitation target in septic shock is MAP ≥ 65 mmHg.',
  },
  jvp: {
    englishMeaning: 'Bedside estimate of right atrial / central venous pressure',
    clinicalNote:
      'Elevated JVP points to fluid overload, right heart failure, cardiac tamponade, or tension pneumothorax.',
  },
  cbc: {
    englishMeaning: 'Hemoglobin, WBCs, and platelet count panel',
    clinicalNote:
      'Evaluates anemia/hemorrhage (Hb), infection/inflammation (WBC/differential), and bleeding risk (platelets).',
  },
  crp: {
    englishMeaning: 'Acute-phase hepatic inflammatory marker',
    clinicalNote:
      'Rises rapidly in bacterial infection and acute inflammation; useful for trending therapeutic response.',
  },
  esr: {
    englishMeaning: 'Non-specific chronic inflammatory blood marker',
    clinicalNote:
      'Rises more slowly than CRP; helpful in autoimmune conditions, temporal arteritis, and osteomyelitis.',
  },
  lft: {
    englishMeaning: 'Hepatic enzyme & synthetic function panel',
    clinicalNote:
      'Includes ALT, AST, Bilirubin, Albumin, and ALP; check in jaundice, RUQ pain, and prior to hepatotoxic drugs.',
  },
  kft: {
    englishMeaning: 'Serum creatinine & urea renal function panel',
    clinicalNote:
      'Always check before IV contrast, NSAIDs, or full doses of renally cleared antibiotics/anticoagulants.',
  },
  rft: {
    englishMeaning: 'Renal function & serum electrolytes panel',
    clinicalNote:
      'Urea, Creatinine, Na+, and K+ — essential before IV fluid selection and renal drug dose adjustments.',
  },
  inr: {
    englishMeaning: 'Standardized coagulation ratio for extrinsic pathway',
    clinicalNote:
      'Used to monitor Warfarin (Marevan) therapy and assess hepatic synthetic dysfunction or coagulopathy.',
  },
  pt: {
    englishMeaning: 'Extrinsic coagulation pathway clotting time',
    clinicalNote:
      'Sensitive early marker of acute liver failure, Vitamin K deficiency, and Warfarin effect.',
  },
  ptt: {
    englishMeaning: 'Intrinsic coagulation pathway clotting time',
    clinicalNote:
      'Monitors unfractionated Heparin (UFH) therapy and screens for intrinsic factor deficiencies.',
  },
  rbs: {
    englishMeaning: 'Point-of-care capillary blood glucose',
    clinicalNote:
      'FIRST immediate bedside test for any ER patient presenting with altered mental status, dizziness, focal deficit, or seizure!',
  },
  hba1c: {
    englishMeaning: '3-month average glycemic control marker',
    clinicalNote:
      'Reflects mean blood glucose over the prior 8–12 weeks; diagnostic threshold for diabetes is ≥ 6.5%.',
  },
  'd-dimer': {
    englishMeaning: 'Cross-linked fibrin degradation assay',
    clinicalNote:
      'High negative predictive value rules out DVT/PE in low-probability patients, but poorly specific (elevated in infection, pregnancy, trauma, surgery).',
  },
  troponin: {
    englishMeaning: 'High-sensitivity cardiac myocyte injury biomarker',
    clinicalNote:
      'Gold-standard biomarker for myocardial necrosis; if initial level is negative early after symptom onset, repeat at 1–3 hours.',
  },
  dvt: {
    englishMeaning: 'Venous thromboembolism in deep lower-extremity veins',
    clinicalNote:
      'Presents with unilateral calf swelling, pain, and warmth; confirm with venous duplex ultrasound and anticoagulate to prevent PE.',
  },
  pe: {
    englishMeaning: 'Thrombotic occlusion of the pulmonary arterial tree',
    clinicalNote:
      'Sudden dyspnea, pleuritic pain, tachycardia, and hypoxemia with an often normal CXR; confirm via CTPA.',
  },
  copd: {
    englishMeaning: 'Chronic airflow limitation (emphysema / chronic bronchitis)',
    clinicalNote:
      'Acute exacerbation: nebulized SABA + Ipratropium + systemic steroids + titrated O2 (SpO2 88–92%) + antibiotics if purulent sputum.',
  },
  gerd: {
    englishMeaning: 'Chronic retrograde reflux of gastric acid into the esophagus',
    clinicalNote:
      'Can mimic angina; NEVER diagnose GERD in an ER patient > 40 years with chest/epigastric discomfort before ruling out ACS with an ECG.',
  },
  pud: {
    englishMeaning: 'Gastric or duodenal mucosal ulceration',
    clinicalNote:
      'Leading causes are H. pylori and NSAIDs; watch for life-threatening UGIB or acute perforation.',
  },
  uti: {
    englishMeaning: 'Bacterial infection of the urinary tract',
    clinicalNote:
      'Dysuria and frequency suggest cystitis; fever, chills, and flank pain indicate pyelonephritis requiring broader/longer therapy.',
  },
  aki: {
    englishMeaning: 'Abrupt decline in renal filtration or urine output',
    clinicalNote:
      'Systematically classify into pre-renal (hypovolemia), intrinsic renal (ATN/nephrotoxins), or post-renal (obstruction — bladder scan!).',
  },
  ckd: {
    englishMeaning: 'Progressive chronic reduction in GFR (<60 mL/min)',
    clinicalNote:
      'Always adjust renally cleared drugs (antibiotics, LMWH, oral hypoglycemics), strictly avoid NSAIDs, and monitor K+.',
  },
  chf: {
    englishMeaning: 'Impaired cardiac pumping causing systemic/pulmonary congestion',
    clinicalNote:
      'Orthopnea, PND, crackles, and pedal edema; avoid rapid IV fluid boluses in volume-overloaded heart failure patients.',
  },
  af: {
    englishMeaning: 'Irregularly irregular supraventricular tachyarrhythmia',
    clinicalNote:
      'No distinct P waves with irregular R-R intervals on ECG; unstable patients (hypotension, chest pain, shock) require immediate synchronized cardioversion.',
  },
  svt: {
    englishMeaning: 'Regular narrow-complex tachycardia (>150 bpm)',
    clinicalNote:
      'In hemodynamically stable patients, perform modified Valsalva maneuver first, then rapid IV push Adenosine 6 mg -> 12 mg.',
  },
  vt: {
    englishMeaning: 'Wide-complex ventricular tachyarrhythmia',
    clinicalNote:
      'Pulseless VT = immediate defibrillation + CPR; unstable VT with pulse = synchronized cardioversion.',
  },
  vf: {
    englishMeaning: 'Chaotic lethal ventricular electrical activity (cardiac arrest)',
    clinicalNote:
      'Shockable cardiac arrest rhythm; deliver immediate unsynchronized defibrillation + high-quality CPR.',
  },
  iv: {
    englishMeaning: 'Direct administration into a peripheral or central vein',
    clinicalNote:
      'Fastest onset in emergencies; confirm cannula patency and compatible dilution/infusion rate.',
  },
  im: {
    englishMeaning: 'Deep injection into skeletal muscle',
    clinicalNote:
      'Upper outer gluteal quadrant or vastus lateralis (mid-anterolateral thigh for Adrenaline); avoid in coagulopathy or severe thrombocytopenia.',
  },
  sc: {
    englishMeaning: 'Injection into subcutaneous adipose tissue',
    clinicalNote:
      'Standard route for Insulin and LMWH (Clexane, injected ~5 cm lateral to umbilicus).',
  },
  po: {
    englishMeaning: 'Oral medication administration',
    clinicalNote:
      'Preferred whenever the patient is alert, able to swallow safely, free of intractable vomiting, and not NPO.',
  },
  sl: {
    englishMeaning: 'Rapid mucosal absorption beneath the tongue',
    clinicalNote:
      'Used for Dinitra 5 mg in angina; confirm SBP ≥ 90 mmHg and no recent sildenafil before giving.',
  },
  prn: {
    englishMeaning: 'Administered only as needed for symptoms',
    clinicalNote:
      'Used for analgesics, antipyretics, and rescue bronchodilators — always specify minimum interval and maximum daily cap.',
  },
  stat: {
    englishMeaning: 'Execute immediately without delay',
    clinicalNote:
      'Urgent clinical order carried out on the spot (e.g., ACS antiplatelet loading, IM Adrenaline in anaphylaxis).',
  },
  npo: {
    englishMeaning: 'Strict fasting — nothing by mouth',
    clinicalNote:
      'Mandatory for acute surgical abdomen, active UGIB, bowel obstruction, and pre-procedural anesthesia.',
  },
  ngt: {
    englishMeaning: 'Nasogastric decompression or feeding tube (Ryle)',
    clinicalNote:
      'Used for gastric decompression in bowel obstruction or enteral feeding; always confirm intragastric placement before instilling anything.',
  },
  ors: {
    englishMeaning: 'WHO low-osmolarity oral rehydration solution',
    clinicalNote:
      'Cornerstone of pediatric gastroenteritis management (Rehydran-N / Hydro-Safe) given in frequent small spoonfuls.',
  },
  ddx: {
    englishMeaning: 'Ranked list of possible diagnostic explanations',
    clinicalNote:
      'ER rule #1: Always identify and exclude the most immediately life-threatening diagnoses first.',
  },
  htn: {
    englishMeaning: 'Persistently elevated systemic arterial blood pressure',
    clinicalNote:
      'Always distinguish Hypertensive Emergency (acute end-organ damage -> IV titration) from Urgency (no organ injury -> gradual oral lowering).',
  },
  dm: {
    englishMeaning: 'Chronic hyperglycemia due to insulin deficiency or resistance',
    clinicalNote:
      'Diabetic patients are at higher risk of silent myocardial infarction (painless ACS) and severe soft-tissue/urinary infections.',
  },
  tia: {
    englishMeaning: 'Brief focal neurologic ischemia without permanent infarction',
    clinicalNote:
      'High-risk warning of imminent major stroke within days; requires urgent neuroimaging, ABCD2 risk workup, and secondary prevention.',
  },
  cva: {
    englishMeaning: 'Acute ischemic or hemorrhagic cerebrovascular stroke',
    clinicalNote:
      'FIRST mandatory imaging: Non-contrast CT Brain (<25 min) to exclude hemorrhage BEFORE giving any Aspirin or thrombolytics!',
  },
  ct: {
    englishMeaning: 'Cross-sectional computed X-ray tomography',
    clinicalNote:
      'Fast, high-yield ER imaging (head, chest, abdomen); check renal function, allergy history, and pregnancy before IV contrast.',
  },
  cxr: {
    englishMeaning: 'Standard plain chest radiograph',
    clinicalNote:
      'Rapidly screens for pneumonia, pneumothorax, pulmonary edema, cardiomegaly, and free air under the diaphragm.',
  },
  us: {
    englishMeaning: 'Radiation-free bedside or formal sonography',
    clinicalNote:
      'Safe, rapid first-line imaging for gallstones, hydronephrosis, appendicitis, free fluid, and obstetrics.',
  },
  fast: {
    englishMeaning: 'Bedside trauma ultrasound for free intraperitoneal/pericardial blood',
    clinicalNote:
      'Detects hemoperitoneum or hemopericardium at the bedside within minutes in unstable trauma patients.',
  },
  abcde: {
    englishMeaning: 'Structured primary survey for critically ill patients',
    clinicalNote:
      'Golden resuscitation sequence: Airway -> Breathing -> Circulation -> Disability (GCS/RBS/pupils) -> Exposure.',
  },
  qsofa: {
    englishMeaning: 'Bedside 3-point sepsis screening tool',
    clinicalNote:
      'RR ≥ 22/min, SBP ≤ 100 mmHg, altered mentation (GCS < 15); ≥ 2 points signals high risk of sepsis-related mortality.',
  },
  'curb-65': {
    englishMeaning: 'Community-acquired pneumonia severity & disposition score',
    clinicalNote:
      'Confusion, Urea > 7 mmol/L, RR ≥ 30, BP < 90/60, Age ≥ 65. Guides outpatient (0–1), ward (2), vs ICU (≥ 3) admission.',
  },
  pph: {
    englishMeaning: 'Excessive obstetric bleeding following delivery',
    clinicalNote:
      'Remember the 4 Ts: Tone (uterine atony — #1), Trauma (lacerations), Tissue (retained placenta), Thrombin (coagulopathy).',
  },
  hellp: {
    englishMeaning: 'Severe preeclampsia variant with hemolysis, liver injury & thrombocytopenia',
    clinicalNote:
      'Hemolysis + Elevated Liver enzymes + Low Platelets — obstetric emergency requiring stabilization, MgSO4, and expedited delivery.',
  },
  mgso4: {
    englishMeaning: 'First-line seizure prophylaxis & therapy in preeclampsia/eclampsia',
    clinicalNote:
      'Monitor continuously for toxicity: RR, patellar reflexes, and urine output (antidote: IV Calcium Gluconate 10%).',
  },
  ugib: {
    englishMeaning: 'Hemorrhage proximal to the ligament of Treitz',
    clinicalNote:
      'Hematemesis or melena; immediate priority: 2 large-bore IVs + fluid/blood resuscitation + IV PPI (Pantoprazole) + urgent endoscopy.',
  },
  sbo: {
    englishMeaning: 'Mechanical blockage of the small intestine',
    clinicalNote:
      'Colicky abdominal pain, bilious vomiting, distension, and obstipation; initial management: NPO + IV fluids + NGT + surgical consult.',
  },
  sbp: {
    englishMeaning: 'Ascitic fluid bacterial infection in cirrhosis',
    clinicalNote:
      'Diagnosed via diagnostic paracentesis (ascitic PMNs ≥ 250/mm3); treat immediately with IV Cefotaxime + IV Albumin.',
  },
  he: {
    englishMeaning: 'Neuropsychiatric dysfunction secondary to liver failure/shunting',
    clinicalNote:
      'Altered mentation and asterixis in cirrhosis; always hunt for precipitants (GI bleed, SBP, constipation, hypokalemia) and treat with Lactulose ± Rifaximin.',
  },
  'h. pylori': {
    englishMeaning: 'Gastric spiral bacterium causing gastritis & peptic ulcers',
    clinicalNote:
      'Test via stool antigen or urea breath test after holding PPIs for ≥ 2 weeks (and antibiotics for 4 weeks).',
  },
  ppi: {
    englishMeaning: 'Potent gastric acid secretion inhibitor',
    clinicalNote:
      'Examples: Pantoprazole (Controloc), Esomeprazole (Nexium). Take PO 30 min pre-breakfast; IV bolus/infusion is essential in UGIB.',
  },
  acei: {
    englishMeaning: 'Renin-angiotensin system blocker for HTN, HF & CKD',
    clinicalNote:
      'Examples: Captopril, Ramipril. Cardioprotective and renoprotective, but teratogenic in pregnancy and can cause dry cough or hyperkalemia.',
  },
  ccb: {
    englishMeaning: 'Vasodilatory antihypertensive / rate-control class',
    clinicalNote:
      'Dihydropyridines (Amlodipine, Nifedipine) are potent antihypertensives; Nifedipine PO is safe in pregnancy.',
  },
  lmwh: {
    englishMeaning: 'Subcutaneous low-molecular-weight anticoagulant',
    clinicalNote:
      'Example: Enoxaparin (Clexane). Predictable dosing for VTE prophylaxis/treatment; MUST reduce dose if CrCl < 30 mL/min.',
  },
  saba: {
    englishMeaning: 'Rapid-onset rescue bronchodilator',
    clinicalNote:
      'Salbutamol (Farcolin/Ventolin): first-line rescue in acute asthma/COPD bronchospasm and adjunct for hyperkalemia.',
  },
  ics: {
    englishMeaning: 'Controller inhaled anti-inflammatory steroid',
    clinicalNote:
      'Budesonide (Pulmicort/Symbicort): foundation of long-term asthma control; rinse mouth after use to prevent thrush.',
  },
  'anion gap': {
    englishMeaning: 'Unmeasured serum anion calculation: Na - (Cl + HCO3)',
    clinicalNote:
      'Normal 8–12 mEq/L; elevated gap directs workup toward MUDPILES causes (DKA, lactic acidosis, uremia, toxins).',
  },
  tachycardia: {
    englishMeaning: 'Abnormally fast heart rate (>100 bpm in adults)',
    clinicalNote:
      'Never treat the number blindly! Search for the underlying driver: pain, fever, hypovolemia, anemia, PE, anxiety, or sepsis.',
  },
  bradycardia: {
    englishMeaning: 'Abnormally slow heart rate (<60 bpm in adults)',
    clinicalNote:
      'If symptomatic (hypotension, syncope, shock, ischemic chest pain), give Atropine IV STAT and prepare transcutaneous pacing.',
  },
  hypoxia: {
    englishMeaning: 'Insufficient oxygen delivery to blood or tissues',
    clinicalNote:
      'Manifests early as tachypnea, agitation, and confusion well before cyanosis; give O2 immediately and treat the cause.',
  },
  hyperkalemia: {
    englishMeaning: 'Dangerously elevated serum potassium (>5.5 mEq/L)',
    clinicalNote:
      'Lethal arrhythmia emergency! Obtain ECG immediately; if ECG changes (peaked T, widened QRS) appear, give IV Calcium Gluconate STAT to stabilize myocardium.',
  },
  hypokalemia: {
    englishMeaning: 'Low serum potassium (<3.5 mEq/L)',
    clinicalNote:
      'Causes muscle weakness, ileus, and arrhythmias; critically check K+ during DKA — NEVER start insulin if K+ < 3.3 mEq/L!',
  },
  hypoglycemia: {
    englishMeaning: 'Critically low blood glucose (<70 mg/dL)',
    clinicalNote:
      'Diaphoresis, tremor, confusion, or coma; give oral glucose if alert, or IV Dextrose 25% / 10% STAT if obtunded.',
  },
  anaphylaxis: {
    englishMeaning: 'Rapid, life-threatening systemic hypersensitivity reaction',
    clinicalNote:
      'FIRST and ONLY immediate life-saving drug: Adrenaline 0.5 mg IM into the mid-anterolateral thigh STAT (do NOT delay for antihistamines/steroids)!',
  },
  sepsis: {
    englishMeaning: 'Life-threatening organ dysfunction from dysregulated host response to infection',
    clinicalNote:
      'Hour-1 bundle: blood cultures + broad-spectrum IV antibiotics within 1 hour + balanced crystalloids + serum lactate.',
  },
  dyspnea: {
    englishMeaning: 'Subjective sensation of difficult or labored breathing',
    clinicalNote:
      'Check SpO2, RR, and auscultate lungs immediately to differentiate asthma/COPD, pulmonary edema, pneumonia, and PE.',
  },
  orthopnea: {
    englishMeaning: 'Shortness of breath triggered by lying flat',
    clinicalNote:
      'Classic symptom of pulmonary venous congestion and left ventricular failure (quantified by number of pillows needed to sleep).',
  },
  syncope: {
    englishMeaning: 'Transient loss of consciousness with spontaneous recovery',
    clinicalNote:
      'Distinguish benign vasovagal fainting from lethal cardiac syncope (exertional, no prodrome, abnormal ECG, family sudden death).',
  },
  melena: {
    englishMeaning: 'Black, tarry, foul-smelling stools from digested blood',
    clinicalNote:
      'Strongly localizes bleeding to the upper GI tract (UGIB); rule out oral iron or bismuth ingestion.',
  },
  hematemesis: {
    englishMeaning: 'Vomiting of fresh red blood or coffee-ground material',
    clinicalNote:
      'GI bleeding emergency requiring hemodynamic resuscitation, IV PPI, and timely upper endoscopy.',
  },
  stridor: {
    englishMeaning: 'High-pitched inspiratory sound of upper airway obstruction',
    clinicalNote:
      'Red-flag sign of laryngeal/tracheal narrowing (croup, foreign body, epiglottitis, anaphylaxis) requiring urgent airway readiness.',
  },
  wheezing: {
    englishMeaning: 'Musical expiratory sound of lower airway narrowing',
    clinicalNote:
      'Classic in asthma and COPD; remember "all that wheezes is not asthma" (consider cardiac pulmonary edema or foreign body).',
  },
  'rebound tenderness': {
    englishMeaning: 'Sharp abdominal pain upon sudden release of palpation pressure',
    clinicalNote:
      'Classic peritoneal irritation sign (peritonitis) mandating urgent surgical evaluation.',
  },
  'pre-eclampsia': {
    englishMeaning: 'New-onset pregnancy hypertension (≥20 wks) with proteinuria or organ injury',
    clinicalNote:
      'BP ≥ 140/90 after 20 weeks with proteinuria or severe features (headache, visual disturbance, RUQ/epigastric pain, low platelets).',
  },
  eclampsia: {
    englishMeaning: 'New-onset tonic-clonic seizures in preeclampsia',
    clinicalNote:
      'Obstetric emergency: protect airway + left lateral tilt + IV MgSO4 STAT to terminate and prevent recurrent seizures.',
  },
  'febrile seizure': {
    englishMeaning: 'Fever-provoked convulsion in children aged 6 months to 5 years',
    clinicalNote:
      'Simple febrile seizures (<15 min, generalized, single in 24h) are benign; rule out meningitis/CNS infection and reassure parents.',
  },
  dehydration: {
    englishMeaning: 'Depletion of total body water and electrolytes',
    clinicalNote:
      'In children, assess alertness, thirst, sunken eyes, and skin pinch to classify WHO Plan A, B, or C.',
  },
  appendicitis: {
    englishMeaning: 'Acute inflammation of the vermiform appendix',
    clinicalNote:
      'Periumbilical pain migrating to the right iliac fossa (RIF) with anorexia, nausea, and low-grade fever.',
  },
  'pulmonary edema': {
    englishMeaning: 'Acute extravasation of fluid into pulmonary alveoli',
    clinicalNote:
      'Severe dyspnea, bilateral crackles, pink frothy sputum; sit upright + O2/NIV + IV Furosemide + nitrates (if BP permits).',
  },
  cyanosis: {
    englishMeaning: 'Bluish discoloration from deoxygenated hemoglobin',
    clinicalNote:
      'Central cyanosis (tongue/mucous membranes) is a late, critical emergency sign of severe hypoxemia.',
  },
  'red flags': {
    englishMeaning: 'Critical clinical danger signs requiring immediate action',
    clinicalNote:
      'Indicators of clinical instability or high-risk pathology requiring immediate intervention, senior escalation, or ICU care.',
  },

  // ============================================================================
  // 1) Rx Dosing Abbreviations
  // ============================================================================
  od: {
    englishMeaning: 'Once daily dosing (omni die)',
    clinicalNote:
      'Used for long-acting medications; clarify timing with the patient (morning for diuretics/steroids vs evening for statins or sedating drugs).',
  },
  bid: {
    englishMeaning: 'Twice daily dosing (every 12 hours)',
    clinicalNote:
      'Standard schedule for Augmentin 1g, Ciprofloxacin, and many antihypertensives; maintain 12-hour spacing for consistent antimicrobial levels.',
  },
  tid: {
    englishMeaning: 'Three times daily dosing (every 8 hours)',
    clinicalNote:
      'Common for Metronidazole, Amoxicillin, and analgesics; for antibiotics, emphasize true q8h intervals rather than just meal times.',
  },
  qid: {
    englishMeaning: 'Four times daily dosing (every 6 hours)',
    clinicalNote:
      'Used for short-half-life antibiotics, analgesics, and ophthalmic drops; lower adherence than OD/BID so counsel patients clearly.',
  },
  qhs: {
    englishMeaning: 'Once daily at bedtime (quaque hora somni)',
    clinicalNote:
      'Preferred timing for sedating antihistamines (Cetirizine), migraine prophylaxis (Amitriptyline), and evening statins.',
  },
  pr: {
    englishMeaning: 'Rectal route (suppository or enema)',
    clinicalNote:
      'Valuable in vomiting children (antipyretic suppositories) or active seizures without IV access (rectal Diazepam).',
  },
  neb: {
    englishMeaning: 'Nebulized inhalation session',
    clinicalNote:
      'Typically mixes bronchodilator (Salbutamol/Ipratropium) or Budesonide with 2–3 mL normal saline driven by 6–8 L/min O2.',
  },
  q4h: {
    englishMeaning: 'Dosed every 4 hours',
    clinicalNote:
      'Used for frequent acute-phase bronchodilators, ophthalmic drops, or closely monitored inpatient analgesics.',
  },
  'q4–6h': {
    englishMeaning: 'Dosed every 4 to 6 hours',
    clinicalNote:
      'Typical interval for antipyretics, analgesics, and rescue bronchodilators; always enforce the 24-hour maximum dose (especially Paracetamol).',
  },
  q6h: {
    englishMeaning: 'Dosed every 6 hours (4 doses/day)',
    clinicalNote:
      'Standard maximum frequency for adult Paracetamol 1g (4g/day cap) and short-half-life IV beta-lactams like Ampicillin.',
  },
  'q6–8h': {
    englishMeaning: 'Dosed every 6 to 8 hours',
    clinicalNote:
      'Common for NSAIDs, Paracetamol, and antispasmodics; stretch toward q8h in elderly, hepatic, or renal patients.',
  },
  q8h: {
    englishMeaning: 'Dosed every 8 hours (3 doses/day)',
    clinicalNote:
      'Standard inpatient antimicrobial spacing (Metronidazole, Cefotaxime, IV Co-amoxiclav) to maintain time above MIC.',
  },
  'q8–12h': {
    englishMeaning: 'Dosed every 8 to 12 hours',
    clinicalNote:
      'Flexible dosing interval for antiemetics, select antibiotics, and antihypertensives; prefer q12h in elderly or CKD patients.',
  },
  q12h: {
    englishMeaning: 'Dosed every 12 hours (twice daily)',
    clinicalNote:
      'Standard schedule for therapeutic Enoxaparin, oral Co-amoxiclav, Ciprofloxacin, and meningitis-dose Ceftriaxone.',
  },
  q24h: {
    englishMeaning: 'Dosed every 24 hours (once daily)',
    clinicalNote:
      'Typical for IV Ceftriaxone in most infections, prophylactic Enoxaparin, and renally extended dosing intervals.',
  },
  bolus: {
    englishMeaning: 'Rapid intravenous loading dose or fluid push',
    clinicalNote:
      'Hypovolemic/septic shock: 500–1000 mL adult or 10–20 mL/kg pediatric crystalloid; STOP immediately if crackles, hepatomegaly, or gallop emerge!',
  },

  // ============================================================================
  // 2) Labs, Gases & Electrolytes
  // ============================================================================
  hb: {
    englishMeaning: 'Oxygen-carrying red cell protein (hemoglobin)',
    clinicalNote:
      'Core anemia metric, but remember acute hemorrhage can initially show a NORMAL Hb prior to hemodilution — never rule out acute bleeding by Hb alone!',
  },
  wbc: {
    englishMeaning: 'Total leukocyte count in peripheral blood',
    clinicalNote:
      'Neutrophilic leukocytosis supports bacterial infection or stress; severe leukopenia (<4,000) can herald overwhelming sepsis or agranulocytosis.',
  },
  rbcs: {
    englishMeaning: 'Erythrocyte count per microliter of blood',
    clinicalNote:
      'Key alongside MCV to separate iron deficiency anemia (low RBC) from beta-thalassemia trait (normal/elevated RBC > 5 million).',
  },
  mcv: {
    englishMeaning: 'Average red blood cell volume (80–100 fL)',
    clinicalNote:
      'Classifies anemia immediately: microcytic (<80: IDA/thalassemia), normocytic (acute bleed/chronic disease), macrocytic (>100: B12/folate deficiency).',
  },
  rdw: {
    englishMeaning: 'Variation in red blood cell size (anisocytosis)',
    clinicalNote:
      'Rises early in iron deficiency anemia (high RDW), whereas it stays characteristically normal in uncomplicated thalassemia trait.',
  },
  reticulocytes: {
    englishMeaning: 'Newly released immature red blood cells from bone marrow',
    clinicalNote:
      'Distinguishes appropriate marrow response (elevated in hemolysis like G6PD or acute bleed) from hypoproliferative anemia (low in IDA/B12/marrow failure).',
  },
  ferritin: {
    englishMeaning: 'Primary indicator of total body iron stores',
    clinicalNote:
      'Most specific test for iron deficiency (<30 ng/mL); however, it is an acute-phase reactant and rises falsely in inflammation — interpret alongside CRP.',
  },
  lactate: {
    englishMeaning: 'Marker of tissue hypoperfusion & anaerobic metabolism',
    clinicalNote:
      'Cornerstone shock/sepsis biomarker: >2 mmol/L signals hypoperfusion and >4 mmol/L predicts high mortality; always trend clearance after fluids.',
  },
  hco3: {
    englishMeaning: 'Serum bicarbonate acid-base buffer (22–26 mEq/L)',
    clinicalNote:
      'Low HCO3 indicates metabolic acidosis (DKA, lactic acidosis, CKD) or respiratory alkalosis compensation; high HCO3 reflects metabolic alkalosis or chronic CO2 retention.',
  },
  paco2: {
    englishMeaning: 'Arterial carbon dioxide tension (35–45 mmHg)',
    clinicalNote:
      'Measures alveolar ventilation: elevated PaCO2 signals Type II respiratory failure; in severe acute asthma, even a "normalizing" PaCO2 warns of imminent fatigue!',
  },
  pao2: {
    englishMeaning: 'Arterial oxygen tension (80–100 mmHg on room air)',
    clinicalNote:
      'PaO2 < 60 mmHg defines hypoxemic (Type I) respiratory failure; pair with FiO2 (P/F ratio) to grade ARDS severity.',
  },
  fio2: {
    englishMeaning: 'Inspired oxygen concentration (0.21 room air to 1.0)',
    clinicalNote:
      'Non-rebreather masks deliver ~0.80–0.90; titrate FiO2 to target SpO2 (94–98% general, 88–92% COPD retainers) to prevent oxygen toxicity or hypercapnia.',
  },
  'β-hcg': {
    englishMeaning: 'Quantitative or qualitative pregnancy hormone assay',
    clinicalNote:
      'Golden ER rule: EVERY woman of childbearing age presenting with abdominal pain, vaginal bleeding, or syncope needs a STAT pregnancy test to rule out ectopic pregnancy!',
  },
  crcl: {
    englishMeaning: 'Estimated creatinine clearance (Cockcroft-Gault)',
    clinicalNote:
      'Primary metric for renal drug dose adjustment (LMWH, DOACs, antimicrobials); watch closely for the critical <30 mL/min cutoff.',
  },
  egfr: {
    englishMeaning: 'Estimated glomerular filtration rate for CKD staging',
    clinicalNote:
      'Defines CKD stages 1–5; unreliable during unstable AKI — follow daily serum creatinine trends and hourly urine output instead.',
  },
  creatinine: {
    englishMeaning: 'Muscle-derived nitrogenous waste cleared by kidneys',
    clinicalNote:
      'Lag indicator: takes 24–48 hours to rise after acute renal insult, and can appear falsely reassuring in frail elderly patients with low muscle mass.',
  },
  urea: {
    englishMeaning: 'Circulating hepatic breakdown product of protein metabolism',
    clinicalNote:
      'Rises in renal dysfunction, dehydration, and upper GI bleeding; Urea > 7 mmol/L scores 1 point in CURB-65 for pneumonia severity.',
  },
  bun: {
    englishMeaning: 'Blood urea nitrogen (Urea ÷ 2.14)',
    clinicalNote:
      'BUN:Creatinine ratio > 20:1 strongly favors pre-renal azotemia (dehydration/hypoperfusion) or digested blood from UGIB.',
  },
  alt: {
    englishMeaning: 'Hepatocellular injury enzyme (more liver-specific than AST)',
    clinicalNote:
      'Marked elevation (>1000 U/L) points to acute viral hepatitis, Paracetamol hepatotoxicity, or ischemic ("shock") liver.',
  },
  ast: {
    englishMeaning: 'Hepatic, cardiac, and skeletal muscle transaminase',
    clinicalNote:
      'AST:ALT ratio > 2 suggests alcoholic liver injury or advanced cirrhosis; also rises markedly in rhabdomyolysis.',
  },
  alp: {
    englishMeaning: 'Cholestatic biliary & bone turnover enzyme',
    clinicalNote:
      'Elevated prominently in biliary obstruction (CBD stone/mass) as well as bone disease and pregnancy; confirm biliary origin with GGT.',
  },
  ggt: {
    englishMeaning: 'Biliary ductal enzyme confirming hepatic ALP source',
    clinicalNote:
      'Concomitant GGT + ALP elevation confirms cholestatic liver/biliary pathology (such as choledocholithiasis) rather than bone turnover.',
  },
  bilirubin: {
    englishMeaning: 'Heme breakdown pigment (total, direct & indirect)',
    clinicalNote:
      'Direct hyperbilirubinemia causes dark tea-colored urine (biliary obstruction/hepatitis); indirect elevation points to hemolysis or neonatal jaundice.',
  },
  ldh: {
    englishMeaning: 'Ubiquitous cellular turnover & tissue damage enzyme',
    clinicalNote:
      'Markedly elevated in hemolysis (with low haptoglobin), HELLP syndrome, lymphoma, and Light criteria for exudative pleural effusions.',
  },
  amylase: {
    englishMeaning: 'Pancreatic and salivary starch-digesting enzyme',
    clinicalNote:
      'Rises in acute pancreatitis but is less specific and normalizes faster than Lipase; can also rise in parotitis, bowel obstruction, or ruptured ectopic.',
  },
  lipase: {
    englishMeaning: 'Preferred specific pancreatic enzyme biomarker',
    clinicalNote:
      'Diagnostic gold standard for acute pancreatitis when ≥ 3× upper limit of normal alongside classic epigastric pain radiating to the back.',
  },
  fibrinogen: {
    englishMeaning: 'Clotting Factor I essential for stable clot formation',
    clinicalNote:
      'In postpartum hemorrhage (PPH) and DIC, fibrinogen < 200 mg/dL signals critical consumptive coagulopathy requiring urgent Cryoprecipitate or FFP.',
  },
  tsh: {
    englishMeaning: 'Pituitary hormone regulating thyroid gland activity',
    clinicalNote:
      'Best first-line thyroid screen: high = primary hypothyroidism, suppressed = hyperthyroidism; always order in unexplained AF or palpitations.',
  },
  ft4: {
    englishMeaning: 'Active unbound circulating thyroxine hormone',
    clinicalNote:
      'Paired with TSH to quantify hyperthyroidism/hypothyroidism severity and monitor Carbimazole or Levothyroxine titration.',
  },
  pth: {
    englishMeaning: 'Parathyroid hormone controlling calcium-phosphate balance',
    clinicalNote:
      'Distinguishes PTH-mediated hypercalcemia (hyperparathyroidism) from malignancy, and confirms post-thyroidectomy hypoparathyroidism.',
  },
  ige: {
    englishMeaning: 'Allergic antibody mediating Type I hypersensitivity',
    clinicalNote:
      'Drives mast-cell degranulation in asthma, urticaria, allergic rhinitis, and anaphylaxis; also rises in parasitic infections.',
  },
  afp: {
    englishMeaning: 'Oncofetal protein tumor marker for HCC',
    clinicalNote:
      'Used alongside 6-monthly abdominal ultrasound for hepatocellular carcinoma (HCC) surveillance in cirrhotic patients.',
  },
  ogtt: {
    englishMeaning: 'Standardized oral glucose challenge test',
    clinicalNote:
      'Gold standard for diagnosing gestational diabetes mellitus (GDM) at 24–28 weeks using a 75g oral glucose load (fasting, 1h, 2h).',
  },
  bnp: {
    englishMeaning: 'Ventricular stretch biomarker for heart failure',
    clinicalNote:
      'High-yield ER tool separating cardiac dyspnea (HF) from pulmonary causes; normal BNP/NT-proBNP strongly rules out acute heart failure.',
  },
  'ck-mb': {
    englishMeaning: 'Myocardial creatine kinase isoenzyme',
    clinicalNote:
      'Largely superseded by high-sensitivity Troponin for ACS diagnosis, though occasionally used when assessing early re-infarction.',
  },
  cohb: {
    englishMeaning: 'Carbon monoxide-bound hemoglobin percentage',
    clinicalNote:
      'Classic winter gas-heater/charcoal poisoning: standard pulse oximetry reads falsely normal! Confirm by co-oximetry and give 100% O2 STAT.',
  },
  qtc: {
    englishMeaning: 'Rate-corrected ventricular repolarization interval on ECG',
    clinicalNote:
      'QTc > 500 ms carries high risk of lethal Torsades de Pointes; avoid combining QT-prolonging drugs (Ondansetron, macrolides, Haloperidol) and correct K+/Mg2+.',
  },
  'ionized calcium': {
    englishMeaning: 'Physiologically active free serum calcium (1.15–1.30 mmol/L)',
    clinicalNote:
      'More accurate than total calcium in hypoalbuminemia, respiratory alkalosis, or acute tetany/massive transfusion.',
  },

  // ============================================================================
  // 3) Clinical Scores, Signs & Bedside Tools
  // ============================================================================
  centor: {
    englishMeaning: 'Clinical probability score for Group A Strep pharyngitis',
    clinicalNote:
      'Scores tonsillar exudates, tender anterior cervical nodes, fever, absence of cough, and age; prevents unnecessary antibiotic prescribing in viral sore throats.',
  },
  radt: {
    englishMeaning: 'Point-of-care throat swab for Group A Streptococcus',
    clinicalNote:
      'Rapid antigen test confirming GAS pharyngitis within minutes in intermediate-to-high Centor scores before starting Penicillin/Amoxicillin.',
  },
  psi: {
    englishMeaning: 'Comprehensive 20-variable pneumonia mortality & admission score',
    clinicalNote:
      'More nuanced than CURB-65 for identifying low-risk CAP patients (Classes I–II) safe for outpatient therapy vs inpatient care.',
  },
  alvarado: {
    englishMeaning: '10-point clinical score for acute appendicitis (MANTRELS)',
    clinicalNote:
      'Score < 4 makes appendicitis unlikely, 5–6 warrants imaging/observation, and ≥ 7 indicates high probability needing prompt surgical evaluation.',
  },
  wells: {
    englishMeaning: 'Pre-test probability score for DVT or Pulmonary Embolism',
    clinicalNote:
      'Guides diagnostic pathway: low probability -> D-dimer to rule out; high probability -> proceed directly to duplex US (DVT) or CTPA (PE).',
  },
  perc: {
    englishMeaning: '8-item bedside rule excluding PE without lab testing',
    clinicalNote:
      'If clinical suspicion is low AND all 8 PERC criteria are met (age <50, HR <100, SpO2 ≥ 95%, etc.), PE is ruled out without even ordering D-dimer.',
  },
  'cha2ds2-vasc': {
    englishMeaning: 'Thromboembolic stroke risk score in non-valvular AF',
    clinicalNote:
      'Guides long-term oral anticoagulation (DOAC/Warfarin): strongly indicated at ≥ 2 in men or ≥ 3 in women to prevent disabling stroke.',
  },
  'has-bled': {
    englishMeaning: 'Major bleeding risk assessment for anticoagulated patients',
    clinicalNote:
      'Score ≥ 3 is NOT a reason to withhold anticoagulation in AF; instead it flags modifiable bleeding risks (uncontrolled BP, NSAIDs, labile INR) to fix.',
  },
  nihss: {
    englishMeaning: 'Standardized 0–42 neurologic deficit scale in acute stroke',
    clinicalNote:
      'Quantifies acute stroke severity, guides IV thrombolysis/thrombectomy eligibility, and tracks neurologic recovery or deterioration.',
  },
  heart: {
    englishMeaning: 'ER chest pain risk stratification score (0–10)',
    clinicalNote:
      'History, ECG, Age, Risk factors, Troponin: 0–3 very low MACE risk (safe discharge pathway), 4–6 admit/observe, ≥ 7 urgent cardiology intervention.',
  },
  timi: {
    englishMeaning: '14-day risk score for death/MI in unstable angina & NSTEMI',
    clinicalNote:
      'Stratifies ischemic risk in NSTE-ACS to guide intensity of antithrombotic therapy and timing of coronary angiography.',
  },
  grace: {
    englishMeaning: 'Validated in-hospital & 6-month ACS mortality predictor',
    clinicalNote:
      'Gold-standard score guiding invasive timing in NSTEMI — a GRACE score > 140 mandates an early invasive strategy (<24 hours).',
  },
  'child-pugh': {
    englishMeaning: 'Cirrhosis severity & prognosis classification (Classes A–C)',
    clinicalNote:
      'Combines ascites, encephalopathy, bilirubin, albumin, and INR; crucial for hepatic drug dose adjustments and perioperative risk assessment.',
  },
  meld: {
    englishMeaning: '3-month mortality predictor in end-stage liver disease',
    clinicalNote:
      'Calculated from Bilirubin, INR, and Creatinine (plus Na+ in MELD-Na); prioritizes liver transplantation and assesses severe cirrhotic prognosis.',
  },
  apgar: {
    englishMeaning: 'Newborn 0–10 physiological transition score at 1 & 5 min',
    clinicalNote:
      'Evaluates Appearance, Pulse, Grimace, Activity, Respiration; NEVER delay neonatal resuscitation waiting for the 1-minute Apgar score!',
  },
  westley: {
    englishMeaning: 'Clinical severity score for pediatric croup (0–17)',
    clinicalNote:
      'Grades croup as mild (≤2), moderate (3–7), or severe (≥8) using stridor at rest, retractions, air entry, cyanosis, and mentation to guide nebulized Epinephrine.',
  },
  parkland: {
    englishMeaning: '24-hour fluid resuscitation formula for major burns',
    clinicalNote:
      '4 mL × weight (kg) × %TBSA of Ringer Lactate: give HALF over the first 8 hours from the TIME OF BURN (not arrival!) and the rest over the next 16 hours.',
  },
  'holliday-segar': {
    englishMeaning: 'Pediatric hourly maintenance IV fluid formula (4-2-1 rule)',
    clinicalNote:
      '4 mL/kg/hr for first 10 kg + 2 mL/kg/hr for next 10 kg + 1 mL/kg/hr thereafter; use isotonic fluids with dextrose to prevent iatrogenic hyponatremia.',
  },
  mentzer: {
    englishMeaning: 'MCV ÷ RBC count ratio separating IDA from thalassemia trait',
    clinicalNote:
      'Mentzer Index < 13 favors beta-thalassemia trait (normal/high RBC count), while > 13 favors iron deficiency anemia (low RBC count).',
  },
  pat: {
    englishMeaning: '30-second across-the-room pediatric rapid triage tool',
    clinicalNote:
      'Assesses Appearance, Work of Breathing, and Circulation to skin without touching the child — spots shock and respiratory failure before hypotension occurs.',
  },
  ticls: {
    englishMeaning: '5-point mnemonic for the PAT Appearance assessment',
    clinicalNote:
      'Tone, Interactiveness, Consolability, Look/Gaze, Speech/Cry — a limp, staring, inconsolable child demands immediate emergency stabilization.',
  },
  hints: {
    englishMeaning: 'Bedside oculomotor exam separating stroke from vestibular neuritis',
    clinicalNote:
      'Apply ONLY in acute continuous vertigo with nystagmus: a normal Head-Impulse, direction-changing Nystagmus, or vertical Skew deviation signals posterior stroke!',
  },
  tokyo: {
    englishMeaning: 'International TG18 diagnostic & grading criteria for biliary infection',
    clinicalNote:
      'Standardizes diagnosis and severity grading (Grades I–III) of acute cholecystitis and acute cholangitis to guide IV antibiotics, drainage/ERCP, and surgery.',
  },
  murphy: {
    englishMeaning: 'Abrupt inspiratory arrest during deep RUQ palpation',
    clinicalNote:
      'Classic bedside (and sonographic) sign of acute cholecystitis as the inflamed gallbladder descends onto the examiner’s fingers.',
  },
  mcburney: {
    englishMeaning: 'Point one-third from right ASIS to umbilicus',
    clinicalNote:
      'Classic site of maximal localized tenderness in acute appendicitis once parietal peritoneal irritation develops.',
  },
  rovsing: {
    englishMeaning: 'Right lower quadrant pain elicited by left lower quadrant palpation',
    clinicalNote:
      'High-specificity bedside sign of localized right iliac fossa peritoneal irritation in acute appendicitis.',
  },
  kernig: {
    englishMeaning: 'Painful resistance to knee extension with hip flexed at 90°',
    clinicalNote:
      'Positive sign supports meningeal irritation (meningitis/SAH), but low sensitivity means a negative test NEVER rules out meningitis!',
  },
  brudzinski: {
    englishMeaning: 'Involuntary hip and knee flexion upon passive neck flexion',
    clinicalNote:
      'Classic bedside sign of meningismus in bacterial meningitis or subarachnoid hemorrhage; absence does not exclude CNS infection.',
  },
  chvostek: {
    englishMeaning: 'Ipsilateral facial twitching upon tapping the facial nerve anterior to the ear',
    clinicalNote:
      'Bedside indicator of neuromuscular excitability from hypocalcemia/hypomagnesemia, though less specific than Trousseau sign.',
  },
  trousseau: {
    englishMeaning: 'Carpopedal spasm induced by inflating a BP cuff above SBP for 3 minutes',
    clinicalNote:
      'More sensitive and specific than Chvostek sign for latent tetany caused by clinically significant hypocalcemia.',
  },
  hutchinson: {
    englishMeaning: 'Zoster vesicles on the tip or side of the nose',
    clinicalNote:
      'Indicates nasociliary nerve involvement in Herpes Zoster Ophthalmicus — high risk of corneal blindness requiring immediate oral antiviral + same-day Ophthalmology ER!',
  },
  charcot: {
    englishMeaning: 'Classic triad of fever/rigors, jaundice & RUQ pain (Acute Cholangitis)',
    clinicalNote:
      'Signals ascending cholangitis requiring broad-spectrum IV antibiotics and urgent biliary decompression (ERCP); also referenced in diabetic Charcot neuroarthropathy.',
  },
  'target sign': {
    englishMeaning: 'Concentric bullseye/doughnut bowel rings on abdominal ultrasound',
    clinicalNote:
      'Pathognomonic sonographic finding of pediatric intussusception requiring prompt non-operative pneumatic or hydrostatic enema reduction.',
  },
  kussmaul: {
    englishMeaning: 'Deep, rapid, labored compensatory acidotic breathing',
    clinicalNote:
      'Physiologic respiratory compensation to blow off CO2 in severe metabolic acidosis — classic red-flag sign of DKA with clear lung auscultation.',
  },
  tripod: {
    englishMeaning: 'Leaning forward on outstretched hands with extended neck',
    clinicalNote:
      'Ominous posture of severe upper or lower airway obstruction (epiglottitis, severe asthma/COPD) — NEVER force the patient supine!',
  },
  asterixis: {
    englishMeaning: 'Brief arrhythmic wrist flapping upon dorsiflexion (negative myoclonus)',
    clinicalNote:
      'Hallmark bedside sign of hepatic encephalopathy (HE), also seen in severe hypercapnia (CO2 narcosis) and uremia.',
  },
  gallop: {
    englishMeaning: 'Extra diastolic heart sound (S3 / S4) mimicking a horse gallop',
    clinicalNote:
      'S3 gallop signifies ventricular volume overload/heart failure; in a shocked child, hepatomegaly + gallop signals cardiogenic shock — STOP fluid boluses!',
  },
  crt: {
    englishMeaning: 'Time for blanched skin/nailbed to regain color (normal < 2s)',
    clinicalNote:
      'Press sternum or fingertip for 5 seconds; CRT > 3 seconds is an early, sensitive bedside indicator of hypoperfusion, dehydration, or shock.',
  },
  trismus: {
    englishMeaning: 'Painful spasm restricting jaw opening (lockjaw)',
    clinicalNote:
      'Major airway red flag in peritonsillar abscess (quinsy), Ludwig angina, deep neck space infection, and tetanus.',
  },
  sirs: {
    englishMeaning: 'Systemic inflammatory response (≥2 of temp, HR, RR, WBC criteria)',
    clinicalNote:
      'Sensitive bedside screen for systemic inflammation driven by infection, pancreatitis, burns, or trauma.',
  },
  sofa: {
    englishMeaning: '6-organ ICU dysfunction score defining clinical sepsis',
    clinicalNote:
      'Scores respiration, platelets, bilirubin, cardiovascular MAP, GCS, and renal function; an acute rise ≥ 2 points with infection defines Sepsis.',
  },
  tod: {
    englishMeaning: 'Acute hypertensive injury to brain, heart, lungs, kidneys, aorta, or retina',
    clinicalNote:
      'The decisive ER branch point: presence of TOD defines Hypertensive Emergency (controlled IV titration), whereas absence allows gradual oral lowering.',
  },

  // ============================================================================
  // 4) ER / ICU / Imaging / Procedures
  // ============================================================================
  icu: {
    englishMeaning: 'Intensive care unit for critical organ support',
    clinicalNote:
      'Dedicated to hemodynamically unstable or critically ill patients requiring mechanical ventilation, vasopressors, or continuous invasive monitoring.',
  },
  picu: {
    englishMeaning: 'Pediatric intensive care unit',
    clinicalNote:
      'Manages critically ill infants and children with shock, respiratory failure, refractory status epilepticus, or severe DKA.',
  },
  ccu: {
    englishMeaning: 'Coronary / cardiac intensive care unit',
    clinicalNote:
      'Specialized unit for STEMI, high-risk NSTEMI, malignant arrhythmias, and cardiogenic shock with continuous telemetry monitoring.',
  },
  ent: {
    englishMeaning: 'Otolaryngology (ear, nose & throat specialty)',
    clinicalNote:
      'Emergent consultation needed for peritonsillar abscess (quinsy), epiglottitis, intractable posterior epistaxis, or airway foreign bodies.',
  },
  lp: {
    englishMeaning: 'Diagnostic cerebrospinal fluid sampling via spinal needle',
    clinicalNote:
      'Confirms meningitis and SAH; NEVER delay empiric IV antibiotics waiting for LP or head CT when acute bacterial meningitis is suspected!',
  },
  mri: {
    englishMeaning: 'Radiation-free magnetic resonance soft-tissue imaging',
    clinicalNote:
      'Gold standard for acute ischemic stroke, cauda equina syndrome, and CNS/MSK lesions; strictly screen for non-MRI-conditional metallic implants/pacemakers.',
  },
  ctpa: {
    englishMeaning: 'CT pulmonary angiogram with IV contrast',
    clinicalNote:
      'Gold-standard diagnostic test for acute pulmonary embolism (PE); check renal function and contrast allergy, or use bedside echo if too unstable to transport.',
  },
  tvus: {
    englishMeaning: 'High-resolution transvaginal pelvic ultrasound',
    clinicalNote:
      'Far superior to transabdominal ultrasound for diagnosing early ectopic pregnancy, adnexal torsion, and first-trimester bleeding causes.',
  },
  ercp: {
    englishMeaning: 'Endoscopic biliary duct imaging & stone extraction',
    clinicalNote:
      'Life-saving urgent decompression procedure for acute ascending cholangitis and symptomatic common bile duct (CBD) stones.',
  },
  kub: {
    englishMeaning: 'Plain abdominal radiograph covering kidneys, ureters & bladder',
    clinicalNote:
      'Visualizes radiopaque stones (calcium oxalate/phosphate), though low-dose non-contrast CT KUB is the definitive diagnostic standard for ureteric calculi.',
  },
  eeg: {
    englishMeaning: 'Scalp electrical brainwave recording',
    clinicalNote:
      'Essential for epilepsy classification and detecting non-convulsive status epilepticus (NCSE) in patients failing to wake after seizures.',
  },
  bipap: {
    englishMeaning: 'Bilevel positive airway pressure non-invasive ventilation',
    clinicalNote:
      'First-line ventilatory support in hypercapnic COPD exacerbations with respiratory acidosis; requires an alert patient able to protect their airway.',
  },
  cpap: {
    englishMeaning: 'Continuous positive airway pressure mask therapy',
    clinicalNote:
      'Highly effective in acute cardiogenic pulmonary edema to rapidly improve oxygenation and reduce intubation rates, and chronically for obstructive sleep apnea.',
  },
  niv: {
    englishMeaning: 'Mask-based non-invasive positive pressure ventilation (CPAP/BiPAP)',
    clinicalNote:
      'Reduces intubation and mortality in COPD exacerbations and pulmonary edema; contraindicated in coma, active vomiting, facial trauma, or refractory shock.',
  },
  bvm: {
    englishMeaning: 'Manual bag-valve-mask resuscitator (Ambu bag)',
    clinicalNote:
      'Primary emergency ventilation tool; prioritize a tight mask seal (C-E grip) and avoid hyperventilation (deliver 1 breath every 6 seconds in adults).',
  },
  mdi: {
    englishMeaning: 'Pressurized metered-dose handheld inhaler',
    clinicalNote:
      'Equally effective to nebulizers in mild-to-moderate asthma exacerbations when paired with a valved holding spacer and proper inhalation technique.',
  },
  spacer: {
    englishMeaning: 'Valved holding chamber attached to an MDI inhaler',
    clinicalNote:
      'Dramatically improves lower-airway drug deposition and reduces oral thrush; essential for all children and elderly patients using MDIs.',
  },
  foley: {
    englishMeaning: 'Indwelling balloon-retained urinary bladder catheter',
    clinicalNote:
      'Relieves urinary retention and tracks hourly urine output in shock/burns; strictly contraindicated if urethral injury is suspected (blood at meatus after pelvic trauma)!',
  },
  io: {
    englishMeaning: 'Intraosseous bone-marrow vascular access route',
    clinicalNote:
      'Rapid life-saving fallback if peripheral IV fails within 60–90 seconds during arrest or pediatric shock; safely accepts all IV drugs and fluids.',
  },
  pef: {
    englishMeaning: 'Maximum expiratory flow rate on handheld peak flow meter',
    clinicalNote:
      'Quantifies acute asthma airflow limitation: PEF < 50% predicted = severe attack; < 33% = life-threatening exacerbation.',
  },
  ivf: {
    englishMeaning: 'Intravenous crystalloid or maintenance fluid therapy',
    clinicalNote:
      'Match choice and rate to physiology (balanced crystalloids/NS for hypovolemia); strictly avoid volume overload in heart failure, CKD, and elderly patients.',
  },
  prbc: {
    englishMeaning: 'Concentrated red blood cell transfusion unit',
    clinicalNote:
      'Typically indicated when Hb < 7 g/dL (< 8 g/dL in ACS) or in unstable acute hemorrhage; 1 unit raises adult Hb by approximately 1 g/dL.',
  },
  ffp: {
    englishMeaning: 'Plasma containing all soluble coagulation factors',
    clinicalNote:
      'Used at 10–15 mL/kg for active bleeding with coagulopathy (DIC, massive transfusion protocol, or severe hepatic failure).',
  },
  pcc: {
    englishMeaning: 'Rapid-acting Vitamin K-dependent clotting factor concentrate',
    clinicalNote:
      'Fastest, lowest-volume agent for immediate reversal of life-threatening Warfarin hemorrhage (always pair with IV Vitamin K for sustained reversal).',
  },
  rsi: {
    englishMeaning: 'Rapid sequence intubation (induction + paralytic)',
    clinicalNote:
      'Administers a fast-acting sedative and neuromuscular blocker immediately after pre-oxygenation to secure the ER airway while minimizing aspiration risk.',
  },
  ett: {
    englishMeaning: 'Cuffed or uncuffed tracheal airway tube',
    clinicalNote:
      'Definitive airway protection; immediately confirm tracheal placement via waveform capnography, bilateral breath sounds, and absence of epigastric gurgling.',
  },
  rosc: {
    englishMeaning: 'Return of spontaneous palpable circulation after CPR',
    clinicalNote:
      'Immediately initiate post-cardiac arrest care: titrate SpO2 92–98%, maintain MAP ≥ 65 mmHg, obtain 12-lead ECG STAT, and treat the underlying arrest cause.',
  },
  pea: {
    englishMeaning: 'Organized ECG electrical rhythm without a palpable pulse',
    clinicalNote:
      'Non-shockable cardiac arrest! Continue high-quality CPR + IV Epinephrine 1 mg q3–5 min while aggressively reversing the Hs & Ts.',
  },
  asystole: {
    englishMeaning: 'Flat-line absence of ventricular electrical activity',
    clinicalNote:
      'Confirm leads/gain (rule out fine VF); non-shockable arrest managed with uninterrupted CPR, Epinephrine q3–5 min, and reversal of Hs & Ts.',
  },
  tcp: {
    englishMeaning: 'External adhesive-pad electrical cardiac pacing',
    clinicalNote:
      'Immediate bridge for unstable symptomatic bradycardia refractory to Atropine or high-grade AV block (Mobitz II / 3rd-degree) pending transvenous pacing.',
  },
  cardioversion: {
    englishMeaning: 'R-wave synchronized electrical shock for unstable tachyarrhythmias',
    clinicalNote:
      'Indicated for unstable patients WITH A PULSE (hypotension, shock, ischemia, pulmonary edema) in AF, flutter, SVT, or VT — always engage SYNC mode!',
  },
  defibrillation: {
    englishMeaning: 'Unsynchronized high-energy shock for VF / pulseless VT',
    clinicalNote:
      'Deliver immediately for shockable cardiac arrest (150–200 J biphasic) and resume chest compressions immediately without checking pulse first.',
  },
  intubation: {
    englishMeaning: 'Placement of an endotracheal tube to secure the airway',
    clinicalNote:
      'Indicated for failure to protect airway (GCS ≤ 8), refractory respiratory failure, or impending airway edema/obstruction (inhalation burn, anaphylaxis).',
  },
  tbsa: {
    englishMeaning: 'Percentage of total body surface area burned',
    clinicalNote:
      'Estimated via Rule of Nines or patient palm (= 1%); include only partial- and full-thickness burns (exclude superficial erythema) in Parkland fluid calculations.',
  },
  ruq: {
    englishMeaning: 'Right upper abdominal quadrant (liver & biliary tree)',
    clinicalNote:
      'Primary site of pain in cholecystitis, biliary colic, cholangitis, and severe preeclampsia/HELLP syndrome in pregnancy!',
  },
  rif: {
    englishMeaning: 'Right iliac fossa / right lower abdominal quadrant',
    clinicalNote:
      'Classic localization for acute appendicitis; in women of childbearing age, always exclude ectopic pregnancy and ovarian torsion.',
  },
  luq: {
    englishMeaning: 'Left upper abdominal quadrant (spleen, stomach, pancreatic tail)',
    clinicalNote:
      'LUQ pain or left lower rib trauma mandates bedside FAST ultrasound to rule out splenic rupture and hemoperitoneum.',
  },
  llq: {
    englishMeaning: 'Left lower abdominal quadrant (sigmoid colon & left adnexa)',
    clinicalNote:
      'Classic site of acute diverticulitis in older adults; in women, always consider left ectopic pregnancy or ovarian torsion.',
  },
  d5w: {
    englishMeaning: '5% Dextrose in water (free-water IV solution)',
    clinicalNote:
      'Used for free-water replacement in hypernatremia and added during DKA insulin infusion once glucose falls below 250 mg/dL — NEVER for shock resuscitation!',
  },
  d10w: {
    englishMeaning: '10% Dextrose in water IV solution',
    clinicalNote:
      'Preferred, vein-safe dextrose concentration for treating acute hypoglycemia in infants/children (2–5 mL/kg IV) and adults alike.',
  },

  // ============================================================================
  // 5) Drug Classes & Immunologics (Non-Brand)
  // ============================================================================
  arb: {
    englishMeaning: 'Angiotensin II receptor blocker (sartans)',
    clinicalNote:
      'Examples: Losartan, Valsartan. Cardioprotective/renoprotective alternative to ACEIs without dry cough, but equally teratogenic in pregnancy!',
  },
  sglt2i: {
    englishMeaning: 'Cardiorenal-protective glycosuric diabetes & heart failure class',
    clinicalNote:
      'Empagliflozin/Dapagliflozin improve survival in T2DM, HFrEF, HFpEF, and CKD; temporarily hold during acute illness/surgery ("sick-day rule") to prevent Euglycemic DKA!',
  },
  'dpp-4i': {
    englishMeaning: 'Weight-neutral oral incretin enhancer for T2DM',
    clinicalNote:
      'Sitagliptin/Vildagliptin/Linagliptin carry very low hypoglycemia risk; renally adjust all agents except Linagliptin.',
  },
  'glp-1': {
    englishMeaning: 'Incretin receptor agonist for T2DM & cardiometabolic weight loss',
    clinicalNote:
      'Strong cardiovascular benefit and weight reduction with minimal hypoglycemia; GI nausea is common on titration — avoid in pancreatitis history or medullary thyroid cancer.',
  },
  arni: {
    englishMeaning: 'Sacubitril/Valsartan dual therapy for heart failure',
    clinicalNote:
      'Pillar therapy reducing mortality in HFrEF; MUST allow a strict 36-hour washout after stopping any ACEI to prevent fatal angioedema!',
  },
  mra: {
    englishMeaning: 'Aldosterone receptor antagonist (Spironolactone / Eplerenone)',
    clinicalNote:
      'Mortality-reducing pillar in HFrEF and first-line for cirrhotic ascites and resistant HTN; routinely monitor serum K+ and renal function.',
  },
  doac: {
    englishMeaning: 'Direct oral anticoagulant (Apixaban, Rivaroxaban, Dabigatran)',
    clinicalNote:
      'Fixed dosing without routine INR checks for NVAF and VTE, but strictly contraindicated in mechanical heart valves, moderate-severe mitral stenosis, and pregnancy.',
  },
  ufh: {
    englishMeaning: 'Intravenous unfractionated heparin anticoagulant',
    clinicalNote:
      'Preferred in severe renal failure (CrCl < 30 mL/min) or imminent procedures due to short half-life and Protamine reversibility; monitor aPTT and platelets (HIT).',
  },
  dapt: {
    englishMeaning: 'Dual antiplatelet therapy (Aspirin + P2Y12 inhibitor)',
    clinicalNote:
      'Standard post-ACS and post-PCI stent protection (typically 12 months); NEVER interrupt prematurely without Cardiology approval due to catastrophic stent thrombosis!',
  },
  'beta-blocker': {
    englishMeaning: 'Beta-adrenergic blocker for HF, angina, rate control & HTN',
    clinicalNote:
      'Core therapy in stable HFrEF, post-MI, and AF rate control; avoid in acute decompensated shock, severe bradycardia/AV block, and asthma (especially non-selective agents).',
  },
  ssri: {
    englishMeaning: 'First-line antidepressant & anxiolytic class',
    clinicalNote:
      'Sertraline/Escitalopram/Fluoxetine are first-line for depression and GAD; therapeutic effect takes 2–4 weeks — taper gradually rather than stopping abruptly.',
  },
  snri: {
    englishMeaning: 'Dual serotonin-norepinephrine reuptake inhibitor',
    clinicalNote:
      'Effective for depression, anxiety, and neuropathic pain (Duloxetine/Venlafaxine); monitor blood pressure at higher doses and taper to prevent withdrawal.',
  },
  tca: {
    englishMeaning: 'Tricyclic antidepressant (low-dose neuropathic/headache prophylaxis)',
    clinicalNote:
      'Low-dose Amitriptyline is effective for tension/migraine prophylaxis; overdose causes lethal QRS widening and ventricular arrhythmias (antidote: IV Sodium Bicarbonate)!',
  },
  mart: {
    englishMeaning: 'Single-inhaler Maintenance And Reliever Therapy (GINA asthma)',
    clinicalNote:
      'Uses ICS-Formoterol for both daily controller and PRN rescue — markedly reduces severe asthma exacerbations compared with SABA-only relief.',
  },
  laba: {
    englishMeaning: 'Long-acting beta-2 bronchodilator (12–24h duration)',
    clinicalNote:
      'Examples: Formoterol, Salmeterol. NEVER prescribe as monotherapy in asthma without an ICS due to increased risk of fatal asthma attacks!',
  },
  lama: {
    englishMeaning: 'Long-acting anticholinergic maintenance bronchodilator',
    clinicalNote:
      'Example: Tiotropium. Cornerstone controller for COPD and add-on therapy in poorly controlled asthma to prevent exacerbations.',
  },
  'ics-formoterol': {
    englishMeaning: 'Combined inhaled corticosteroid + rapid-onset LABA inhaler',
    clinicalNote:
      'GINA Track-1 preferred reliever and controller across all asthma steps — Formoterol opens airways within minutes while ICS treats underlying inflammation.',
  },
  sulfonylurea: {
    englishMeaning: 'Oral insulin-secreting sulfonylurea class for T2DM',
    clinicalNote:
      'Glimepiride/Gliclazide carry high risk of prolonged, recurrent hypoglycemia especially in elderly/CKD patients — observe for 24h after any severe low!',
  },
  cocs: {
    englishMeaning: 'Combined estrogen-progestin oral contraceptive pills',
    clinicalNote:
      'Effective contraception and AUB/PCOS control, but strictly contraindicated in migraine with aura, prior VTE, uncontrolled HTN, smoker ≥ 35y, and early postpartum/lactation!',
  },
  pop: {
    englishMeaning: 'Estrogen-free progestin-only contraceptive pill',
    clinicalNote:
      'Safe first-line hormonal contraceptive during breastfeeding and for women with estrogen contraindications (HTN, VTE history, migraine with aura).',
  },
  bqt: {
    englishMeaning: '14-day Bismuth Quadruple Therapy for H. pylori eradication',
    clinicalNote:
      'PPI + Bismuth + Tetracycline + Metronidazole — preferred first-line regimen in high-clarithromycin-resistance regions and penicillin-allergic patients.',
  },
  ult: {
    englishMeaning: 'Chronic urate-lowering therapy for recurrent gout',
    clinicalNote:
      'Allopurinol or Febuxostat titrated to target serum urate < 6 mg/dL; start low with anti-inflammatory flare prophylaxis and NEVER stop existing ULT during an acute flare!',
  },
  met: {
    englishMeaning: 'Medical expulsive therapy to facilitate ureteric stone passage',
    clinicalNote:
      'Off-label Tamsulosin 0.4 mg OD facilitates passage of distal ureteric stones 5–10 mm in afebrile, non-obstructed patients with controlled pain.',
  },
  'anti-d': {
    englishMeaning: 'Rh(D) immune globulin preventing maternal alloimmunization',
    clinicalNote:
      'Administer to Rh-negative mothers within 72h of delivering an Rh+ infant, miscarriage, ectopic pregnancy, or antepartum bleeding, and routinely at 28 weeks.',
  },
  tig: {
    englishMeaning: 'Human tetanus immune globulin for immediate passive immunity',
    clinicalNote:
      'Given alongside Tetanus Toxoid (in a separate limb) for tetanus-prone dirty/deep wounds in unvaccinated or uncertain-status patients.',
  },
  erig: {
    englishMeaning: 'Equine or human rabies immune globulin for Category III bites',
    clinicalNote:
      'Mandatory on Day 0 for unvaccinated patients with bleeding/deep/facial/hand animal bites; infiltrate maximally into and around the wound alongside rabies vaccine.',
  },
  ivig: {
    englishMeaning: 'Pooled human intravenous immunoglobulin therapy',
    clinicalNote:
      'First-line immunomodulatory therapy in Guillain-Barre syndrome (GBS), Kawasaki disease, severe acute ITP, and select autoimmune emergencies.',
  },
  rh: {
    englishMeaning: 'Rhesus (D) red-cell surface antigen blood typing',
    clinicalNote:
      'Routine maternal ABO/Rh typing is mandatory at first antenatal visit and in every vaginal bleed/miscarriage to ensure timely Anti-D prophylaxis.',
  },

  // ============================================================================
  // 6) Syndromes, Pathogens & Major Diagnoses
  // ============================================================================
  croup: {
    englishMeaning: 'Viral subglottic swelling causing barking cough & stridor',
    clinicalNote:
      'Classic seal-like barking cough, hoarseness, and inspiratory stridor in toddlers; give single-dose Dexamethasone to ALL severities, plus nebulized Epinephrine if stridor occurs at rest.',
  },
  epiglottitis: {
    englishMeaning: 'Life-threatening acute supraglottic bacterial airway obstruction',
    clinicalNote:
      'Toxic febrile child in tripod posture with drooling and dysphagia; NEVER examine throat with a tongue depressor — keep child calm with parent and summon Anesthesia/ENT STAT!',
  },
  bronchiolitis: {
    englishMeaning: 'Viral small-airway inflammation in infants < 2 years',
    clinicalNote:
      'Most often RSV; management is strictly supportive (nasal saline suctioning, hydration, O2 if SpO2 < 90–92%) — routine bronchodilators, steroids, and antibiotics do NOT help!',
  },
  g6pd: {
    englishMeaning: 'X-linked RBC enzyme deficiency causing oxidative hemolysis',
    clinicalNote:
      'Highly prevalent in Egypt! Acute dark "cola" urine and severe anemia triggered by fava beans, TMP-SMX, Nitrofurantoin, Primaquine, or Ciprofloxacin — ALWAYS screen history before prescribing!',
  },
  ectopic: {
    englishMeaning: 'Implantation of pregnancy outside the uterine cavity',
    clinicalNote:
      'Must-not-miss ER killer: any woman of reproductive age with lower abdominal pain, vaginal bleeding, or syncope requires STAT β-hCG and transvaginal ultrasound (TVUS)!',
  },
  mrsa: {
    englishMeaning: 'Methicillin-resistant Staphylococcus aureus',
    clinicalNote:
      'Resistant to standard beta-lactams; suspect in purulent abscesses, severe skin/soft-tissue infections, or hospital-acquired sepsis (cover with Vancomycin/Linezolid inpatient or Clindamycin/Doxycycline outpatient).',
  },
  pseudomonas: {
    englishMeaning: 'Opportunistic multidrug-resistant Gram-negative bacillus',
    clinicalNote:
      'Key pathogen in burns, ICU pneumonia, deep diabetic foot ulcers, and bronchiectasis; requires anti-pseudomonal agents (Piperacillin-Tazobactam, Cefepime, Meropenem, or Ciprofloxacin).',
  },
  gas: {
    englishMeaning: 'Group A beta-hemolytic Streptococcus (S. pyogenes)',
    clinicalNote:
      'Primary bacterial cause of exudative pharyngitis, scarlet fever, and erysipelas; 10 days of Penicillin/Amoxicillin prevents acute rheumatic fever.',
  },
  ebv: {
    englishMeaning: 'Epstein-Barr herpesvirus causing infectious mononucleosis',
    clinicalNote:
      'Avoid Amoxicillin/Ampicillin in suspected EBV pharyngitis as it precipitates a characteristic widespread maculopapular drug rash!',
  },
  mononucleosis: {
    englishMeaning: 'Acute EBV syndrome of pharyngitis, fever, lymphadenopathy & fatigue',
    clinicalNote:
      'Posterior cervical adenopathy and splenomegaly in adolescents/young adults; supportive care plus strict avoidance of contact sports for 3–4 weeks to prevent splenic rupture.',
  },
  pertussis: {
    englishMeaning: 'Highly contagious paroxysmal whooping cough (B. pertussis)',
    clinicalNote:
      'Paroxysms of severe coughing ending in an inspiratory whoop or post-tussive vomiting (can present as life-threatening apnea in young infants); treat patient and close contacts with Azithromycin.',
  },
  rsv: {
    englishMeaning: 'Respiratory syncytial virus — leading cause of infant bronchiolitis',
    clinicalNote:
      'Peaks in winter causing wheezing, tachypnea, and feeding difficulty in infants; monitor preterm and <2-month infants closely for apnea.',
  },
  hiv: {
    englishMeaning: 'Human immunodeficiency virus causing progressive immunodeficiency',
    clinicalNote:
      'Screen in TB, recurrent STIs, and opportunistic infections; after needlestick/occupational exposure, initiate Post-Exposure Prophylaxis (PEP) within 72 hours (ideally < 2h)!',
  },
  tb: {
    englishMeaning: 'Mycobacterium tuberculosis chronic granulomatous infection',
    clinicalNote:
      'Suspect with cough > 2–3 weeks, night sweats, weight loss, or hemoptysis; airborne isolation + CXR + sputum AFB/GeneXpert — NEVER prescribe fluoroquinolones for CAP before excluding TB!',
  },
  hib: {
    englishMeaning: 'Haemophilus influenzae type b invasive pediatric pathogen',
    clinicalNote:
      'Historically a major cause of epiglottitis and meningitis in unvaccinated children; dramatically reduced by routine pentavalent childhood immunization.',
  },
  'c. difficile': {
    englishMeaning: 'Antibiotic-associated toxin-mediated colitis',
    clinicalNote:
      'Severe watery diarrhea and leukocytosis after broad-spectrum antibiotics (Clindamycin, cephalosporins, quinolones); stop offending agent, give ORAL Vancomycin (not IV!), and wash hands with soap & water.',
  },
  'status epilepticus': {
    englishMeaning: 'Continuous seizure ≥ 5 minutes or recurrent seizures without recovery',
    clinicalNote:
      'Neurologic emergency! 0–5 min: ABC + O2 + RBS + Benzodiazepine (IM Midazolam / IV Diazepam); 5–20 min: IV load Levetiracetam/Phenytoin/Valproate; >20 min: anesthetic infusion & ICU.',
  },
  'aortic dissection': {
    englishMeaning: 'Catastrophic intimal tear splitting the aortic wall',
    clinicalNote:
      'Sudden maximal tearing chest/back pain ± inter-arm BP differential; immediately drop HR < 60 then SBP < 120 with IV Beta-blocker FIRST, obtain CTA, and NEVER give Aspirin or anticoagulants!',
  },
  'cerebral edema': {
    englishMeaning: 'Acute brain swelling with dangerous intracranial hypertension',
    clinicalNote:
      'Deadliest complication of pediatric DKA, large strokes, and head trauma: sudden headache, bradycardia, declining GCS; elevate head 30° and give IV 3% Hypertonic Saline or Mannitol STAT!',
  },
  tetanus: {
    englishMeaning: 'Toxin-mediated severe spastic paralysis (Clostridium tetani)',
    clinicalNote:
      'Trismus (lockjaw) and opisthotonos with clear consciousness; prevention in the ER is paramount — thoroughly irrigate every dirty/bite wound and verify Tetanus Toxoid + TIG eligibility.',
  },
  pyelonephritis: {
    englishMeaning: 'Acute bacterial infection of the renal pelvis and parenchyma',
    clinicalNote:
      'Fever, rigors, flank/CVA tenderness, and nausea; NEVER treat with Nitrofurantoin (poor renal tissue levels) — use Ceftriaxone IV or Ciprofloxacin, and admit pregnant or toxic patients.',
  },
  cystitis: {
    englishMeaning: 'Uncomplicated bacterial infection confined to the urinary bladder',
    clinicalNote:
      'Dysuria, frequency, and urgency WITHOUT fever or flank pain; first-line oral Nitrofurantoin (5d) or single-dose Fosfomycin (reserve fluoroquinolones for complicated infections).',
  },
  prostatitis: {
    englishMeaning: 'Acute bacterial infection of the prostate gland',
    clinicalNote:
      'Fever, dysuria, perineal pain, and exquisite prostate tenderness; NEVER perform vigorous prostatic massage (risks bacteremia!) and treat 2–4 weeks with prostate-penetrating antibiotics.',
  },
  ida: {
    englishMeaning: 'Microcytic hypochromic anemia from depleted iron stores',
    clinicalNote:
      'Low MCV, high RDW, low Ferritin; in ANY adult man or postmenopausal woman, do NOT just prescribe iron — investigate for occult GI bleeding/malignancy!',
  },
  cholangitis: {
    englishMeaning: 'Life-threatening bacterial infection of an obstructed biliary tree',
    clinicalNote:
      'Charcot triad (fever/rigors + jaundice + RUQ pain) or Reynolds pentad (+ hypotension, confusion) mandates immediate IV fluids, broad-spectrum antibiotics, and urgent ERCP biliary drainage!',
  },
  cholecystitis: {
    englishMeaning: 'Acute gallbladder wall inflammation, usually from cystic duct stone',
    clinicalNote:
      'Persistent RUQ pain > 6h, fever, positive Murphy sign, and thickened gallbladder wall on US; treat with NPO, IV fluids, analgesia, IV Ceftriaxone, and early laparoscopic cholecystectomy.',
  },
  pancreatitis: {
    englishMeaning: 'Acute autodigestive inflammation of the pancreas',
    clinicalNote:
      'Severe boring epigastric pain radiating to the back + Lipase ≥ 3× ULN; cornerstone is early Ringer Lactate resuscitation, analgesia, and early oral refeeding (NO prophylactic antibiotics without confirmed infection!).',
  },
  cellulitis: {
    englishMeaning: 'Acute spreading bacterial infection of dermis & subcutaneous tissue',
    clinicalNote:
      'Poorly demarcated erythema, warmth, and swelling; outline margins with a pen to track response, cover Strep/Staph, and exclude hidden abscess or necrotizing fasciitis if pain is disproportionate.',
  },
  erysipelas: {
    englishMeaning: 'Superficial raised, sharply demarcated streptococcal skin infection',
    clinicalNote:
      'Bright red, shiny, raised plaque with sharp borders (commonly leg or face) plus acute fever/chills; responds briskly to Penicillin or Amoxicillin/Co-amoxiclav.',
  },
  abscess: {
    englishMeaning: 'Walled-off localized collection of purulent fluid',
    clinicalNote:
      'Timeless surgical rule: "Ubi pus, ibi evacua" — primary cure is Incision & Drainage (I&D); antibiotics alone will NOT cure a drainable abscess!',
  },
  quinsy: {
    englishMeaning: 'Peritonsillar abscess (deep pus collection beside the tonsil)',
    clinicalNote:
      'Muffled "hot-potato" voice, trismus, severe unilateral sore throat, and contralateral uvular deviation; urgent ENT drainage plus IV Co-amoxiclav and Dexamethasone.',
  },
  peritonitis: {
    englishMeaning: 'Acute diffuse peritoneal inflammation (surgical abdomen)',
    clinicalNote:
      'Board-like abdominal rigidity, guarding, and rebound tenderness from perforated viscus or ruptured appendix; NPO, 2 large-bore IVs, broad-spectrum antibiotics, and urgent surgical laparotomy!',
  },
  ileus: {
    englishMeaning: 'Functional non-mechanical paralysis of intestinal motility',
    clinicalNote:
      'Distension, vomiting, and absent bowel sounds post-operatively or from hypokalemia/sepsis; treat underlying driver, aggressively replace K+/Mg2+, keep NPO, and decompress via NGT if needed.',
  },
  dic: {
    englishMeaning: 'Systemic consumptive coagulopathy with simultaneous clotting & bleeding',
    clinicalNote:
      'Oozing from IV sites/mucosa with falling platelets & fibrinogen and rising PT/aPTT/D-dimer (sepsis, placental abruption); primary therapy is treating the underlying trigger plus blood product replacement.',
  },
  hyponatremia: {
    englishMeaning: 'Serum sodium < 135 mEq/L (water excess relative to sodium)',
    clinicalNote:
      'Severe neurologic symptoms (seizure/coma) -> 3% Hypertonic Saline bolus; in chronic hyponatremia, STRICTLY cap correction at ≤ 6–8 mEq/L in the first 24h to prevent catastrophic ODS!',
  },
  hypernatremia: {
    englishMeaning: 'Serum sodium > 145 mEq/L (free-water deficit)',
    clinicalNote:
      'Always reflects net free-water loss (elderly, infants, diabetes insipidus); replace slowly (≤ 10 mEq/L per 24h) to avoid lethal rebound cerebral edema!',
  },
  hypocalcemia: {
    englishMeaning: 'Low circulating free/ionized serum calcium',
    clinicalNote:
      'Perioral/acral paresthesias, carpopedal spasm (tetany), seizures, and prolonged QTc; treat acute symptomatic cases with slow IV Calcium Gluconate 10% on ECG monitor and replete Mg2+!',
  },
  acidosis: {
    englishMeaning: 'Systemic acid excess driving arterial pH < 7.35',
    clinicalNote:
      'Use ABG to classify metabolic (low HCO3: DKA, lactate, CKD) vs respiratory (high PaCO2: COPD, hypoventilation) and immediately target the underlying cause.',
  },
  alkalosis: {
    englishMeaning: 'Systemic base excess or CO2 loss driving arterial pH > 7.45',
    clinicalNote:
      'Metabolic alkalosis follows protracted vomiting or diuretics (treat with NaCl + KCl); respiratory alkalosis from hyperventilation/PE lowers ionized Ca2+, causing tingling and carpopedal spasm.',
  },
  uremia: {
    englishMeaning: 'Symptomatic accumulation of renal toxins in advanced kidney failure',
    clinicalNote:
      'Nausea, pruritus, bleeding, pericarditis, or altered mentation; uremic encephalopathy or uremic pericarditis are absolute indications for emergent hemodialysis!',
  },
  wernicke: {
    englishMeaning: 'Acute neurological emergency from Vitamin B1 (Thiamine) deficiency',
    clinicalNote:
      'Classic triad (often incomplete!) of confusion, ataxia, and ophthalmoplegia in malnutrition, hyperemesis gravidarum, or alcoholism; give high-dose IV Thiamine BEFORE or WITH glucose!',
  },
  'euglycemic dka': {
    englishMeaning: 'Diabetic ketoacidosis with blood glucose < 250 mg/dL',
    clinicalNote:
      'Dangerous diagnostic trap in SGLT2i users, pregnancy, or starvation! High-anion-gap acidosis + ketones despite near-normal RBS — manage with dextrose-containing IV fluids PLUS IV insulin!',
  },
  angioedema: {
    englishMeaning: 'Rapid deep submucosal swelling of lips, tongue, or larynx',
    clinicalNote:
      'Imminent airway threat if hoarseness or stridor develops! Differentiate histamine/allergic (IM Adrenaline STAT) from bradykinin/ACEI-induced (permanently discontinue ACEI!).',
  },
  urticaria: {
    englishMeaning: 'Migratory itchy erythematous skin wheals (hives)',
    clinicalNote:
      'Individual lesions resolve within 24h without bruising; always screen for systemic anaphylaxis (airway/BP/GI), then treat with second-generation non-sedating antihistamines.',
  },
  pid: {
    englishMeaning: 'Ascending polymicrobial infection of the upper female genital tract',
    clinicalNote:
      'Lower abdominal pain + cervical motion tenderness + discharge; exclude pregnancy first (β-hCG), then start empiric coverage for gonorrhea, chlamydia, and anaerobes to preserve fertility.',
  },
  'testicular torsion': {
    englishMeaning: 'Acute twisting of the spermatic cord cutting off testicular blood flow',
    clinicalNote:
      'Sudden severe scrotal (or lower abdominal in boys!) pain, high-riding testis, absent cremasteric reflex; "Time is testicle" (6h salvage window) — NEVER delay surgical exploration for Doppler if suspicion is high!',
  },
  pcos: {
    englishMeaning: 'Endocrine syndrome of oligo-ovulation & hyperandrogenism',
    clinicalNote:
      'Irregular menses, hirsutism/acne, insulin resistance, and polycystic ovaries; lifestyle/weight optimization is first-line alongside cycle regulation and endometrial protection.',
  },
  aub: {
    englishMeaning: 'Abnormal uterine bleeding outside normal menstrual parameters',
    clinicalNote:
      'First two ER priorities: hemodynamic/Hb stability + pregnancy test (β-hCG); then systematically evaluate structural vs non-structural causes using PALM-COEIN.',
  },
  aph: {
    englishMeaning: 'Vaginal bleeding from the genital tract at or beyond 24 weeks gestation',
    clinicalNote:
      'Absolute obstetric rule: NEVER perform a digital vaginal examination (PV) until ultrasound definitively excludes Placenta Previa to avoid catastrophic hemorrhage!',
  },
  pprom: {
    englishMeaning: 'Rupture of fetal membranes before 37 weeks without labor',
    clinicalNote:
      'Confirm via sterile speculum exam ONLY (avoid repeated digital exams to prevent chorioamnionitis); admit for latency antibiotics and antenatal corticosteroids for fetal lung maturity.',
  },
  anc: {
    englishMeaning: 'Antenatal care (also: Absolute Neutrophil Count in hematology)',
    clinicalNote:
      'OB/GYN: structured prenatal visits (BP, proteinuria, Hb, Rh, GDM). Hematology/ER: absolute neutrophil count — ANC < 500 with fever is Neutropenic Sepsis requiring IV anti-pseudomonal antibiotics STAT!',
  },
  gdm: {
    englishMeaning: 'Glucose intolerance first recognized during pregnancy',
    clinicalNote:
      'Screened at 24–28 weeks via 75g OGTT; start with medical nutrition therapy and glucose monitoring, escalating to Insulin as first-line pharmacotherapy to prevent macrosomia and neonatal hypoglycemia.',
  },
  gbs: {
    englishMeaning: 'Guillain-Barre syndrome (also: Group B Streptococcus in obstetrics)',
    clinicalNote:
      'Neurology: post-infectious ascending weakness with areflexia — closely monitor respiratory FVC/NIF and treat with IVIG or plasmapheresis. OB: vaginal colonization requiring intrapartum Penicillin prophylaxis.',
  },
  asb: {
    englishMeaning: 'Significant bacteriuria on culture without urinary symptoms',
    clinicalNote:
      'Do NOT treat with antibiotics in non-pregnant adults, diabetics, elderly, or catheterized patients! Only two mandatory indications to treat: pregnancy and prior to invasive urologic procedures.',
  },
  cauti: {
    englishMeaning: 'Symptomatic urinary tract infection in a catheterized patient',
    clinicalNote:
      'Do NOT screen asymptomatic Foley catheters; for true febrile CAUTI, replace the old catheter BEFORE collecting a fresh urine culture and starting empiric IV antibiotics.',
  },
  bph: {
    englishMeaning: 'Non-malignant prostatic enlargement causing bladder outlet obstruction',
    clinicalNote:
      'Weak urinary stream, hesitancy, and nocturia in men > 50y; alpha-blockers (Tamsulosin) provide rapid relief — strictly avoid first-generation antihistamines and decongestants that trigger acute urinary retention!',
  },
  masld: {
    englishMeaning: 'Metabolic dysfunction-associated steatotic liver disease (formerly NAFLD)',
    clinicalNote:
      'Strongly tied to obesity and T2DM; mainstay is 7–10% sustained weight loss and cardiometabolic control — remember Statins are SAFE and beneficial in MASLD!',
  },
  gad: {
    englishMeaning: 'Chronic excessive uncontrollable anxiety (≥ 6 months)',
    clinicalNote:
      'Restlessness, muscle tension, insomnia, and palpitations; exclude hyperthyroidism, anemia, and caffeine excess first; first-line therapy is CBT and SSRIs.',
  },
  ibs: {
    englishMeaning: 'Functional disorder of recurrent abdominal pain & altered bowel habits',
    clinicalNote:
      'Diagnosis of symptom criteria WITHOUT alarm features; weight loss, rectal bleeding, nocturnal diarrhea, anemia, or onset > 50y rule out simple IBS and mandate colonoscopy!',
  },
  ibd: {
    englishMeaning: 'Chronic immune-mediated gut inflammation (Crohn disease & ulcerative colitis)',
    clinicalNote:
      'Chronic bloody diarrhea, weight loss, elevated CRP and fecal calprotectin; avoid NSAIDs which precipitate flares, and co-manage closely with Gastroenterology.',
  },
  vte: {
    englishMeaning: 'Venous thromboembolism encompassing DVT and Pulmonary Embolism',
    clinicalNote:
      'Routine inpatient pharmacologic prophylaxis (LMWH) and early ambulation dramatically reduce preventable hospital deaths from acute PE.',
  },
  ods: {
    englishMeaning: 'Irreversible brainstem demyelination from overly rapid Na+ correction',
    clinicalNote:
      'Devastating quadriplegia/locked-in syndrome triggered by correcting chronic hyponatremia too fast — strictly enforce the ≤ 6–8 mEq/L/24h cap in high-risk patients!',
  },
  intussusception: {
    englishMeaning: 'Telescoping of proximal bowel into an adjacent distal segment',
    clinicalNote:
      'Infant 6m–3y with episodic severe inconsolable crying pulling legs up, alternating with lethargy (late currant-jelly stool); US shows Target Sign -> urgent non-operative enema reduction!',
  },
  'pyloric stenosis': {
    englishMeaning: 'Hypertrophic pyloric channel obstruction in young infants (3–6 wks)',
    clinicalNote:
      'Non-bilious projectile vomiting after feeds with a persistently hungry infant and hypokalemic hypochloremic metabolic alkalosis; ALWAYS resuscitate fluids & electrolytes BEFORE surgical pyloromyotomy!',
  },
  hirschsprung: {
    englishMeaning: 'Congenital absence of enteric ganglion cells causing distal obstruction',
    clinicalNote:
      'Delayed meconium passage > 48h after birth, chronic constipation, and explosive stool on rectal exam; watch for life-threatening Hirschsprung-associated enterocolitis (fever + foul diarrhea)!',
  },
  vasovagal: {
    englishMeaning: 'Benign reflex neurocardiogenic fainting episode',
    clinicalNote:
      'Triggered by prolonged standing, pain, or venipuncture with classic prodrome (nausea, sweating, tunnel vision) and rapid recovery; lay flat, elevate legs, and still obtain a 12-lead ECG.',
  },
  bppv: {
    englishMeaning: 'Benign paroxysmal positional vertigo from displaced ear otoconia',
    clinicalNote:
      'Brief (<1 min) intense spinning triggered by rolling in bed or looking up; diagnose via Dix-Hallpike test and cure at bedside with the Epley maneuver (not prolonged vestibular sedatives!).',
  },
  vertigo: {
    englishMeaning: 'Spinning or rotational sensation of vestibular imbalance',
    clinicalNote:
      'Critical ER priority: separate benign peripheral causes (BPPV/vestibular neuritis) from posterior-circulation stroke via gait, cerebellar signs, and the HINTS exam!',
  },
  migraine: {
    englishMeaning: 'Recurrent throbbing neurovascular headache with photophobia/nausea',
    clinicalNote:
      'Abort early with NSAIDs or Triptans; NEVER prescribe estrogen-containing COCs to women with Migraine with Aura due to ischemic stroke risk!',
  },
  meningitis: {
    englishMeaning: 'Life-threatening acute infection/inflammation of the meninges',
    clinicalNote:
      'Fever, severe headache, neck stiffness, altered mentation, or non-blanching petechiae; administer IV Ceftriaxone (+ Vancomycin + Dexamethasone) within 1 hour — NEVER delay antibiotics for CT or LP!',
  },
  jaundice: {
    englishMeaning: 'Yellow discoloration of sclera and skin from hyperbilirubinemia (>2.5 mg/dL)',
    clinicalNote:
      'Inspect sclera in natural light; in neonates, ANY jaundice within the first 24 hours of life is ALWAYS pathologic and demands immediate bilirubin measurement and workup.',
  },
  kernicterus: {
    englishMeaning: 'Permanent neonatal brain injury from severe unconjugated bilirubin toxicity',
    clinicalNote:
      'Causes athetoid cerebral palsy and sensorineural deafness when extreme indirect bilirubin crosses the newborn blood-brain barrier — completely preventable with timely phototherapy or exchange transfusion.',
  },
  tetany: {
    englishMeaning: 'Painful involuntary carpopedal muscle spasms & perioral tingling',
    clinicalNote:
      'Driven by acute drop in ionized calcium (true hypocalcemia or hyperventilation-induced respiratory alkalosis); verify ionized Ca2+ and ECG QTc before IV Calcium Gluconate.',
  },
  hfref: {
    englishMeaning: 'Heart failure with reduced left ventricular ejection fraction (≤ 40%)',
    clinicalNote:
      'Life-prolonging 4-pillar guideline-directed therapy: ARNI/ACEI + Beta-blocker + MRA + SGLT2i (loop diuretics relieve congestion but do not reduce mortality alone).',
  },
  hfpef: {
    englishMeaning: 'Heart failure with preserved ejection fraction (≥ 50%, diastolic stiffness)',
    clinicalNote:
      'Common in elderly, hypertensive, diabetic, and obese patients; cornerstone therapy is SGLT2i + diuretics for volume control + strict management of BP and AF.',
  },
  aom: {
    englishMeaning: 'Acute bacterial/viral middle ear infection with bulging tympanic membrane',
    clinicalNote:
      'Immediate analgesia (Paracetamol/Ibuprofen) is mandatory for every child; when antibiotics are indicated, high-dose Amoxicillin (80–90 mg/kg/day) is first-line.',
  },
  cap: {
    englishMeaning: 'Pneumonia acquired outside hospitals or long-term care facilities',
    clinicalNote:
      'Stratify severity with CURB-65/PSI and SpO2 to decide outpatient vs ward/ICU care; in TB-endemic settings, avoid blind fluoroquinolone monotherapy before ruling out TB.',
  },
  abrs: {
    englishMeaning: 'Acute bacterial rhinosinusitis complicating a viral URI',
    clinicalNote:
      'Prescribe antibiotics ONLY when ≥1 of 3 criteria holds: persistent symptoms ≥ 10 days without improvement, severe onset (fever ≥ 39°C + facial pain ≥ 3 days), or Double Sickening.',
  },
  urti: {
    englishMeaning: 'Self-limiting viral upper respiratory tract infection (common cold)',
    clinicalNote:
      'Over 90% are viral and resolve within 7–10 days; provide supportive care (fluids, antipyretics, saline spray) — antibiotics provide ZERO benefit and drive resistance!',
  },
  pneumonia: {
    englishMeaning: 'Acute infectious consolidation of pulmonary alveoli',
    clinicalNote:
      'Fever, productive cough, dyspnea, focal crackles, and CXR infiltrate; in children, age-adjusted tachypnea and chest indrawing are the key bedside severity signs.',
  },
  asthma: {
    englishMeaning: 'Chronic eosinophilic airway inflammation with reversible bronchospasm',
    clinicalNote:
      'Acute attacks require O2 + nebulized SABA/Ipratropium + early systemic steroids; chronic control relies on ICS (or GINA ICS-Formoterol MART), NEVER SABA monotherapy!',
  },
  shock: {
    englishMeaning: 'Acute systemic circulatory failure causing cellular hypoperfusion',
    clinicalNote:
      'Do NOT wait for hypotension (especially in children)! Spot tachycardia, cool mottled extremities, CRT > 3s, oliguria, and altered mentation early, then classify type immediately.',
  },
  edema: {
    englishMeaning: 'Excess fluid accumulation within interstitial tissue spaces',
    clinicalNote:
      'Bilateral dependent edema suggests HF, CKD, cirrhosis, or CCB side effect (Amlodipine), whereas acute unilateral leg swelling mandates immediate duplex US to rule out DVT!',
  },
  anemia: {
    englishMeaning: 'Decreased hemoglobin mass reducing blood oxygen delivery',
    clinicalNote:
      'Anemia is a SIGN, not a final diagnosis! Use MCV, RDW, and reticulocytes to pinpoint etiology; avoid transfusing stable chronic IDA unless hemodynamically compromised or severely symptomatic.',
  },
  seizure: {
    englishMeaning: 'Transient abnormal hypersynchronous cortical electrical firing',
    clinicalNote:
      'Place in lateral recovery position, protect head, put NOTHING in the mouth, and check bedside RBS STAT! If lasting ≥ 5 minutes, treat immediately as Status Epilepticus.',
  },
  aspiration: {
    englishMeaning: 'Inhalation of oropharyngeal/gastric contents into the lower airways',
    clinicalNote:
      'Major hazard in stroke, obtundation, vomiting, and sedation; keep EVERY acute stroke patient strictly NPO (not even oral Aspirin/water) until a bedside swallow screen passes!',
  },
  biphasic: {
    englishMeaning: 'Delayed recurrence of anaphylaxis 4–12 hours after initial resolution',
    clinicalNote:
      'Occurs without re-exposure to the allergen; mandates mandatory ER observation for at least 4–6 hours (up to 12–24h if severe) after IM Adrenaline treatment.',
  },
  pneumothorax: {
    englishMeaning: 'Accumulation of pleural air collapsing the underlying lung',
    clinicalNote:
      'Sudden pleuritic chest pain, dyspnea, and unilateral absent breath sounds; hypotension + JVD + tracheal deviation = Tension Pneumothorax -> immediate needle decompression BEFORE CXR!',
  },
  'cardiac tamponade': {
    englishMeaning: 'Critical pericardial fluid pressure impairing ventricular filling',
    clinicalNote:
      'Beck triad (hypotension, elevated JVP, muffled heart sounds); confirm rapidly on bedside echocardiography and perform life-saving emergent pericardiocentesis!',
  },
  hemoptysis: {
    englishMeaning: 'Expectoration of blood originating below the glottis',
    clinicalNote:
      'Distinguish from hematemesis; key causes include TB, bronchiectasis, pneumonia, PE, and malignancy; in massive hemoptysis, secure the airway and place bleeding lung DEPENDENT (side down)!',
  },
  dysphagia: {
    englishMeaning: 'Impaired passage of solids and/or liquids during swallowing',
    clinicalNote:
      'Major GI alarm symptom warranting upper endoscopy, particularly if progressive (solids then liquids) or with weight loss; acute onset suggests impaction, stroke, or epiglottitis.',
  },
  hematuria: {
    englishMeaning: 'Gross or microscopic presence of red blood cells in urine',
    clinicalNote:
      'Painful hematuria points to stones or UTI; PAINLESS gross hematuria — especially in adults > 40y, smokers, or bilharzia history — demands urgent urologic workup to exclude malignancy!',
  },
  oliguria: {
    englishMeaning: 'Reduced urine output (<0.5 mL/kg/hr or <400 mL/day in adults)',
    clinicalNote:
      'Early warning sign of AKI or hypoperfusion; always check bladder volume (rule out retention) and assess volume status BEFORE blindly giving Furosemide to a dry patient!',
  },
  anuria: {
    englishMeaning: 'Virtual cessation of urine production (<100 mL/24h)',
    clinicalNote:
      'Immediate first step: rule out mechanical obstruction or blocked Foley catheter via bladder scan/flush! Check K+ urgently and hold all IV potassium.',
  },
  tachypnea: {
    englishMeaning: 'Elevated respiratory rate above age-specific normal threshold',
    clinicalNote:
      'Earliest, most sensitive vital-sign clue to clinical deterioration (sepsis, PE, DKA, pneumonia); pediatric WHO cutoffs: ≥60 (<2m), ≥50 (2–12m), ≥40 (1–5y).',
  },
  hypotension: {
    englishMeaning: 'Critically low systemic blood pressure (SBP < 90 or MAP < 65 mmHg)',
    clinicalNote:
      'Late, ominous sign of decompensated shock; immediately run ABCs, place two large-bore IVs, and identify the exact shock etiology (hemorrhagic, septic, cardiogenic, anaphylactic, obstructive).',
  },
  'septic arthritis': {
    englishMeaning: 'Destructive acute bacterial infection inside a joint space',
    clinicalNote:
      'Single hot, swollen, exquisitely painful joint with fever and refused range of motion; orthopedic emergency requiring diagnostic arthrocentesis BEFORE IV antibiotics plus urgent surgical washout!',
  },
  'orbital cellulitis': {
    englishMeaning: 'Sight- and life-threatening post-septal infection of the eye socket',
    clinicalNote:
      'Distinguished from preseptal cellulitis by painful/restricted eye movements, proptosis, or reduced visual acuity; admit STAT for broad-spectrum IV antibiotics and CT orbit to prevent blindness or cavernous sinus thrombosis!',
  },
  "bell's palsy": {
    englishMeaning: 'Acute idiopathic peripheral (LMN) facial nerve paralysis',
    clinicalNote:
      'Involves BOTH forehead and lower face (unlike central stroke which spares the forehead!); start oral Prednisolone within 72h plus aggressive eye lubrication and nighttime taping to protect the cornea.',
  },
  'herpes zoster': {
    englishMeaning: 'Painful dermatomal reactivation of latent Varicella-Zoster virus (shingles)',
    clinicalNote:
      'Clustered vesicles strictly limited to one unilateral dermatome; start oral Acyclovir/Valacyclovir within 72h to reduce post-herpetic neuralgia, and refer STAT if nasal tip/eye involved (HZO)!',
  },
  'tinea incognito': {
    englishMeaning: 'Atypical spreading fungal rash masked by topical steroid misuse',
    clinicalNote:
      'Very common after over-the-counter combination steroid creams on fungal skin rashes; immediately stop all topical steroids and treat with pure topical/oral antifungals.',
  },
  fournier: {
    englishMeaning: 'Rapidly fatal necrotizing fasciitis of the perineum and genitalia',
    clinicalNote:
      'Surgical emergency! Out-of-proportion perineal/scrotal pain, rapid erythema spread, necrosis, or subcutaneous crepitus (especially in diabetics) -> broad-spectrum IV antibiotics + emergent surgical debridement!',
  },
  'cauda equina': {
    englishMeaning: 'Emergent compression of the lumbosacral spinal nerve roots',
    clinicalNote:
      'Severe low back pain with saddle anesthesia, urinary retention/overflow incontinence, fecal incontinence, or bilateral leg weakness; STAT lumbosacral MRI and emergent surgical decompression!',
  },
  "ludwig's angina": {
    englishMeaning: 'Life-threatening bilateral submandibular floor-of-mouth cellulitis',
    clinicalNote:
      'Woody submental swelling, tongue elevation, drooling, and trismus usually from lower molar infection; extreme risk of sudden asphyxiation — secure airway early + broad IV antibiotics + maxillofacial consult!',
  },
  agranulocytosis: {
    englishMeaning: 'Profound drug-induced or marrow neutrophil depletion (ANC < 500/µL)',
    clinicalNote:
      'Mandatory counseling for Carbimazole and Clozapine: instruct every patient to STOP the drug and obtain a STAT CBC at the VERY FIRST sign of fever or severe sore throat!',
  },
  'pseudotumor cerebri': {
    englishMeaning: 'Raised intracranial pressure without a mass lesion (IIH)',
    clinicalNote:
      'Morning headache, transient visual obscurations, and papilledema — classic in young obese women or from the contraindicated combination of Doxycycline + Isotretinoin; threatens permanent vision loss!',
  },
  'acute chest syndrome': {
    englishMeaning: 'Leading fatal pulmonary vaso-occlusive crisis in sickle cell disease',
    clinicalNote:
      'New pulmonary infiltrate with fever, chest pain, or hypoxemia in SCD; treat aggressively with O2, analgesia, atypical-covering IV antibiotics, and simple/exchange RBC transfusion!',
  },
  'pustular psoriasis': {
    englishMeaning: 'Acute generalized sterile pustular eruption with systemic toxicity',
    clinicalNote:
      'Dermatologic emergency with widespread sheets of pustules, fever, and erythroderma — notoriously precipitated by systemic corticosteroids (which is why oral/IM steroids are contraindicated in psoriasis!).',
  },
  chorioamnionitis: {
    englishMeaning: 'Acute polymicrobial bacterial infection of fetal membranes & amniotic fluid',
    clinicalNote:
      'Maternal fever ≥ 38°C plus maternal/fetal tachycardia, uterine tenderness, or foul amniotic fluid; obstetric emergency requiring immediate IV antibiotics and prompt delivery regardless of gestational age!',
  },
  'placenta previa': {
    englishMeaning: 'Abnormal placental implantation overlying the internal cervical os',
    clinicalNote:
      'Classic painless bright-red vaginal bleeding in the second half of pregnancy; digital vaginal exam (PV) is STRICTLY CONTRAINDICATED — confirm on ultrasound and plan cesarean delivery.',
  },
  'rhinitis medicamentosa': {
    englishMeaning: 'Rebound nasal congestion from prolonged topical decongestant spray use',
    clinicalNote:
      'Triggered by using topical alpha-agonists (Xylometazoline/Oxymetazoline) beyond 3–5 days; cure by discontinuing the spray and transitioning to intranasal steroid + saline rinses.',
  },
  botulism: {
    englishMeaning: 'Symmetric descending flaccid paralysis from C. botulinum neurotoxin',
    clinicalNote:
      'Classic after improperly cured salted fish (Feseekh) or home-canned foods: ptosis, diplopia, dysphagia, and respiratory arrest with preserved mentation -> STAT equine antitoxin + ICU ventilatory support!',
  },
  varicella: {
    englishMeaning: 'Primary Varicella-Zoster viral infection (chickenpox)',
    clinicalNote:
      'Pruritic rash with simultaneous crops in all stages (macules, vesicles, crusts); STRICTLY avoid Aspirin (Reye syndrome) and NSAIDs (invasive Strep skin infection); give Acyclovir to pregnant/adult/immunocompromised cases.',
  },
  moh: {
    englishMeaning: 'Medication Overuse Headache (also: Ministry of Health in citations)',
    clinicalNote:
      'Clinically: near-daily rebound headache caused by taking simple analgesics ≥ 15 days/mo or triptans/combination analgesics ≥ 10 days/mo — managed via structured withdrawal and preventive therapy.',
  },
  thrombocytopenia: {
    englishMeaning: 'Decreased circulating platelet count (<150,000/µL)',
    clinicalNote:
      'Avoid IM injections and NSAIDs! Surgical bleeding risk climbs <50,000 and spontaneous major hemorrhage rises <10,000–20,000; in pregnancy urgently rule out HELLP syndrome and ITP.',
  },
  hypothermia: {
    englishMeaning: 'Core body temperature below 35.0°C',
    clinicalNote:
      'High risk in neonates, elderly, drowning, and severe trauma/shock; induces bradycardia, Osborn J-waves, and coagulopathy — rewarm steadily using blankets and warmed IV fluids.',
  },
  hyperthermia: {
    englishMeaning: 'Severe non-pyrogenic core temperature elevation (>40°C)',
    clinicalNote:
      'In heat stroke, serotonin syndrome, or NMS, antipyretics (Paracetamol) do NOT work! Life-saving therapy is immediate active physical cooling (evaporative mist + fans + ice packs + cool IV fluids).',
  },
  cbd: {
    englishMeaning: 'Common bile duct draining hepatic & gallbladder bile into duodenum',
    clinicalNote:
      'Obstruction by stone (choledocholithiasis) or mass produces obstructive jaundice, dark tea-colored urine, and elevated direct bilirubin/ALP/GGT requiring ERCP decompression.',
  },
  'biliary colic': {
    englishMeaning: 'Episodic RUQ/epigastric pain from transient gallstone impaction',
    clinicalNote:
      'Postprandial steady RUQ pain lasting 30 min to < 6 hours without fever or leukocytosis; pain persisting > 6 hours with fever/Murphy sign indicates progression to Acute Cholecystitis!',
  },
  bronchospasm: {
    englishMeaning: 'Acute reversible smooth-muscle constriction of lower airways',
    clinicalNote:
      'Presents with expiratory wheezing and dyspnea in asthma, COPD, or anaphylaxis; treat promptly with inhaled bronchodilators (Salbutamol ± Ipratropium), oxygen, and underlying trigger control.',
  },
  'double sickening': {
    englishMeaning: 'Acute worsening of sinus/URI symptoms following initial improvement',
    clinicalNote:
      'Classic diagnostic hallmark of Acute Bacterial Rhinosinusitis (ABRS): new fever, worsening facial pressure, or purulent discharge after an initial viral cold seemed to be improving.',
  },
  otorrhea: {
    englishMeaning: 'Fluid, purulent, or bloody discharge draining from the ear canal',
    clinicalNote:
      'In pediatric AOM indicates spontaneous tympanic perforation (use non-ototoxic fluoroquinolone drops, never aminoglycosides!); clear watery drainage post-head trauma warns of basilar skull CSF leak!',
  },
  'peritonsillar abscess': {
    englishMeaning: 'Suppurative pus collection adjacent to the palatine tonsil (Quinsy)',
    clinicalNote:
      'Severe unilateral throat pain, muffled voice, trismus, and uvular deviation away from the affected side; requires urgent ENT aspiration/drainage plus IV Co-amoxiclav and Dexamethasone.',
  },
  tracheitis: {
    englishMeaning: 'Severe acute bacterial tracheal infection mimicking refractory croup',
    clinicalNote:
      'Toxic febrile child with stridor and thick purulent secretions who FAILS to improve with Dexamethasone and nebulized Epinephrine — usually Staph aureus; urgent airway management + IV antibiotics!',
  },
  'myxedema coma': {
    englishMeaning: 'Extreme life-threatening decompensated hypothyroidism',
    clinicalNote:
      'Hypothermia, bradycardia, hyponatremia, hypoventilation, and obtundation; give IV Hydrocortisone FIRST (before thyroid hormone to cover coexisting adrenal insufficiency), then IV Levothyroxine + ICU care!',
  },
  'thyroid storm': {
    englishMeaning: 'Fulminant life-threatening hyperthyroid crisis',
    clinicalNote:
      'High fever, extreme tachycardia/AF, agitation/delirium, and GI storm; treat immediately with Beta-blocker (Propranolol) + thionamide (PTU/Carbimazole) + iodine 1h later + IV Hydrocortisone + cooling!',
  },
  'adrenal crisis': {
    englishMeaning: 'Acute vasodilatory shock from severe cortisol/aldosterone deficiency',
    clinicalNote:
      'Fluid-refractory hypotension, abdominal pain, hypoglycemia, hyponatremia, and hyperkalemia (often after abruptly stopping chronic steroids!) -> IV Hydrocortisone 100 mg STAT + NS + Dextrose!',
  },
  hyperbilirubinemia: {
    englishMeaning: 'Abnormally elevated circulating bilirubin levels',
    clinicalNote:
      'In newborns, always plot total serum bilirubin on hour-specific AAP/Bhutani nomograms alongside neurotoxicity risk factors to initiate timely phototherapy and prevent kernicterus.',
  },
  encephalopathy: {
    englishMeaning: 'Global acute or chronic disturbance of cerebral brain function',
    clinicalNote:
      'Presents with confusion, somnolence, delirium, or coma; immediately hunt for reversible drivers: hypoglycemia, hypoxia, hepatic failure (HE), uremia, sepsis, electrolytes, and toxins!',
  },
  'heart block': {
    englishMeaning: 'Impaired atrioventricular (AV) cardiac electrical conduction',
    clinicalNote:
      '1st-degree and Mobitz I are usually benign; Mobitz II and 3rd-degree (Complete) AV block carry high risk of asystole, respond poorly to Atropine, and require transcutaneous then permanent pacing!',
  },
  'atrial flutter': {
    englishMeaning: 'Regular macro-reentrant atrial arrhythmia with sawtooth flutter waves',
    clinicalNote:
      'Classic sawtooth waves in inferior leads (II, III, aVF) often conducting 2:1 at a regular ventricular rate near 150 bpm; follows the same anticoagulation and unstable-cardioversion principles as AF.',
  },
  // --- ER Group 1 Additions (rx-151 .. rx-161, 137 terms) ---
  'effective osmolality': {
    englishMeaning: 'Active serum osmotic concentration driving cellular water shifts',
    clinicalNote: 'Calculated as 2 × Na+ + (Glucose mg/dL ÷ 18). 2024 HHS diagnostic criteria: effective osmolality > 300 mOsm/kg (or total > 320); lower gradually (3–8, ideally ≤ 3 mOsm/kg/hr) to prevent cerebral edema and ODS!',
  },
  'corrected sodium': {
    englishMeaning: 'True serum sodium adjusted for hyperglycemic water dilution',
    clinicalNote: 'Add 1.6 mEq/L (up to 2.4 when glucose > 400 mg/dL) for every 100 mg/dL glucose above 100. An initial rise in measured Na+ as glucose falls is expected — do NOT switch reflexively to 0.45% NaCl on Na+ alone!',
  },
  'osmotic diuresis': {
    englishMeaning: 'Excessive solute-driven urinary water and electrolyte loss',
    clinicalNote: 'Drives the profound 8–12 L total-body water deficit in HHS via heavy glycosuria; explains why aggressive isotonic IV fluid resuscitation alone substantially lowers glucose and must precede insulin in pure HHS.',
  },
  'beta-hydroxybutyrate': {
    englishMeaning: 'Primary circulating ketone body measured directly in blood',
    clinicalNote: 'Gold-standard separator between pure HHS (< 3.0 mmol/L) and DKA or Mixed DKA/HHS (≥ 3.0 mmol/L) — elevated BOHB ≥ 3.0 mandates immediate DKA-protocol insulin (0.1 U/kg/hr) rather than delayed low-dose HHS insulin.',
  },
  'stanford type a': {
    englishMeaning: 'Aortic dissection involving the ascending aorta (surgical emergency)',
    clinicalNote: 'Involves the ascending aorta regardless of tear origin; carries extreme risk of cardiac tamponade, acute aortic regurgitation, and coronary occlusion — requires immediate cardiothoracic surgical repair with anti-impulse therapy as a bridge only!',
  },
  'stanford type b': {
    englishMeaning: 'Aortic dissection confined distal to the left subclavian artery',
    clinicalNote: 'Uncomplicated Type B is managed medically in ICU with strict anti-impulse control and serial imaging; complicated Type B (malperfusion, rupture, rapid expansion, refractory pain/HTN) mandates urgent TEVAR!',
  },
  debakey: {
    englishMeaning: 'Anatomical dissection system: Type I (both), II (ascending), III (descending)',
    clinicalNote: 'Types I and II involve the ascending aorta (corresponding to Stanford Type A -> emergent open surgery); Type III involves only the descending aorta (IIIa thoracic, IIIb thoracoabdominal -> Stanford Type B).',
  },
  'impulse control': {
    englishMeaning: 'Rate-first hemodynamic strategy lowering aortic wall shear stress (dP/dt)',
    clinicalNote: 'Golden sequence in acute aortic dissection: control HR ≤ 60 bpm FIRST with an IV beta-blocker, THEN lower SBP < 120 mmHg within ~20 min with IV vasodilator + opioid analgesia — NEVER give a pure vasodilator before beta-blockade!',
  },
  cta: {
    englishMeaning: 'Contrast-enhanced CT vascular imaging of arterial anatomy',
    clinicalNote: 'First-line gold-standard diagnostic imaging for stable acute aortic dissection, aneurysmal SAH vascular mapping, and triphasic evaluation of acute mesenteric ischemia.',
  },
  tee: {
    englishMeaning: 'High-resolution echocardiogram via an esophageal ultrasound probe',
    clinicalNote: 'Preferred bedside/OR imaging over CTA in hemodynamically unstable suspected aortic dissection (evaluates intimal flap, acute AR, and tamponade); also used to exclude left atrial thrombus before AF cardioversion.',
  },
  tte: {
    englishMeaning: 'Standard surface ultrasound imaging of cardiac chambers, valves & pericardium',
    clinicalNote: 'Rapidly detects pericardial effusion, tamponade physiology, acute aortic regurgitation, and ventricular dysfunction; however, a normal TTE NEVER rules out acute aortic dissection (proceed to CTA or TEE)!',
  },
  'intimal flap': {
    englishMeaning: 'Torn inner aortic wall dividing blood flow into true and false lumens',
    clinicalNote: 'Pathognomonic CTA/TEE hallmark of aortic dissection; pressurized expansion of the false lumen can compress branch vessels causing stroke, coronary, mesenteric, renal, or limb malperfusion.',
  },
  'pulse deficit': {
    englishMeaning: 'Systolic BP difference > 20 mmHg between arms or asymmetric peripheral pulses',
    clinicalNote: 'High-specificity bedside red flag for acute aortic dissection (and subclavian involvement); always measure bilateral arm blood pressures in patients with sudden severe chest or back pain — use the HIGHER reading to guide titration!',
  },
  malperfusion: {
    englishMeaning: 'Acute end-organ ischemia from aortic branch-vessel compression by dissection flap',
    clinicalNote: 'Presents as stroke, paraplegia, mesenteric/renal ischemia, or acute limb ischemia; immediately converts Stanford Type B dissection into complicated disease mandating urgent TEVAR or surgical revascularization.',
  },
  tevar: {
    englishMeaning: 'Endovascular stent-graft repair of the descending thoracic aorta',
    clinicalNote: 'First-line definitive intervention for complicated Stanford Type B aortic dissection (malperfusion, rupture, refractory pain/HTN), sealing the primary entry tear and re-expanding the true lumen.',
  },
  'add-rs': {
    englishMeaning: '3-domain bedside risk score guiding D-dimer vs immediate CTA for aortic dissection',
    clinicalNote: 'Scores high-risk conditions (e.g., Marfan), abrupt tearing pain, and exam findings (pulse deficit/new AR/neuro deficit): ADD-RS 0–1 + negative D-dimer helps rule out; ADD-RS ≥ 2 mandates direct CTA without waiting for D-dimer!',
  },
  'widened mediastinum': {
    englishMeaning: 'Radiographic widening (> 8 cm on AP CXR) suggesting thoracic aortic injury/dissection',
    clinicalNote: 'Classic CXR clue to acute aortic dissection or traumatic aortic rupture; CRITICAL RULE: up to 20–40% of dissections have a normal CXR — NEVER use normal CXR to exclude aortic dissection!',
  },
  'aortic regurgitation': {
    englishMeaning: 'Acute diastolic regurgitant backflow through an incompetent aortic valve',
    clinicalNote: 'New early diastolic murmur with acute pulmonary edema or shock in tearing chest pain strongly indicates Stanford Type A dissection extending into the aortic root — IABP is strictly contraindicated; emergent surgery required!',
  },
  'marfan syndrome': {
    englishMeaning: 'Inherited fibrillin-1 connective tissue disorder predisposing to aortic aneurysm/dissection',
    clinicalNote: 'Major high-risk predisposing factor in young patients (tall stature, arachnodactyly, lens ectopia); treat any sudden chest or back pain in a Marfan patient as acute aortic dissection until definitively ruled out by CTA!',
  },
  'torsades de pointes': {
    englishMeaning: 'Twisting-axis polymorphic VT driven by QT prolongation',
    clinicalNote: 'Sustained/unstable TdP requires IMMEDIATE unsynchronized defibrillation (do not delay for drugs!). Give IV MgSO4 2g even if serum Mg2+ is normal, optimize K+ > 4.0 mEq/L, stop QT-prolonging drugs, and AVOID Amiodarone/Procainamide in acquired long-QT TdP!',
  },
  'polymorphic vt': {
    englishMeaning: 'Irregular wide-complex VT with continuously varying QRS morphology',
    clinicalNote: 'Treated as unstable with immediate UNSYNCHRONIZED defibrillation (SYNC fails to track variable QRS). Split by baseline QTc: prolonged QT = Torsades (IV MgSO4, avoid Amiodarone); normal QT = acute myocardial ischemia until proven otherwise!',
  },
  'monomorphic vt': {
    englishMeaning: 'Regular wide-complex VT with uniform beat-to-beat QRS morphology',
    clinicalNote: 'Typically scar-related post-MI. Unstable with pulse -> immediate synchronized cardioversion (120–150 J biphasic); stable -> IV Amiodarone 150 mg over 10 min (or IV Procainamide where available — 0 IV in Egypt; never combine multiple antiarrhythmics indiscriminately!).',
  },
  'wide-complex tachycardia': {
    englishMeaning: 'Fast cardiac rhythm (> 100 bpm) with prolonged QRS ≥ 120 ms',
    clinicalNote: 'Golden ER rule: assume EVERY undifferentiated regular WCT is Ventricular Tachycardia until proven otherwise — NEVER give Verapamil or Diltiazem (can precipitate hemodynamic collapse or lethal VF)!',
  },
  'av dissociation': {
    englishMeaning: 'Atria and ventricles beating independently on ECG',
    clinicalNote: 'P waves marching through independently at a slower rate than wide QRS complexes — nearly 100% specific ECG confirmation of Ventricular Tachycardia over SVT with aberrancy.',
  },
  'brugada criteria': {
    englishMeaning: '4-step ECG decision algorithm separating VT from SVT with aberrancy',
    clinicalNote: 'Absence of RS across V1–V6, R-to-S nadir > 100 ms, AV dissociation, or classic VT morphology in V1/V6 favors VT; never delay synchronized cardioversion in an unstable patient to analyze algorithms!',
  },
  'capture beats': {
    englishMeaning: 'Occasional narrow sinus-conducted or hybrid beats interrupting wide-complex VT',
    clinicalNote: 'Occurs when a supraventricular impulse transiently captures the ventricles during AV dissociation; though infrequently seen, capture or fusion beats are virtually diagnostic of Ventricular Tachycardia.',
  },
  'overdrive pacing': {
    englishMeaning: 'Temporary pacing above intrinsic rate (90–110 bpm) to shorten QT interval',
    clinicalNote: 'Preferred definitive rhythm strategy for recurrent, pause- or bradycardia-dependent Torsades de Pointes refractory to IV MgSO4 (eliminates long-short triggering cycles).',
  },
  'r-on-t phenomenon': {
    englishMeaning: 'Ventricular impulse or unsynchronized shock landing on the vulnerable T-wave peak',
    clinicalNote: 'Precipitates polymorphic VT/TdP or sudden VF, especially when QTc is prolonged — the physiological reason SYNC mode is mandatory for cardioversion of regular rhythms with a pulse.',
  },
  wpw: {
    englishMeaning: 'Accessory AV pathway syndrome (short PR, delta wave) risking lethal pre-excited AF',
    clinicalNote: 'CRITICAL ER TRAP: in irregular wide-complex pre-excited AF (AF + WPW), AV-nodal blockers (Adenosine, Verapamil, Diltiazem, Digoxin, Amiodarone) are CONTRAINDICATED (trigger fatal VF!) — use synchronized cardioversion (or IV Procainamide where available — 0 IV in Egypt)!',
  },
  hypomagnesemia: {
    englishMeaning: 'Depleted serum magnesium (< 1.7 mg/dL) driving arrhythmia & refractory K+/Ca2+ loss',
    clinicalNote: 'Key trigger of QTc prolongation and Torsades de Pointes, and a classic hidden cause of refractory hypokalemia and hypocalcemia — always replete Mg2+ alongside K+/Ca2+!',
  },
  'electrical storm': {
    englishMeaning: 'Three or more distinct episodes of sustained VT/VF or ICD shocks within 24 hours',
    clinicalNote: 'Adrenergic-driven cardiac emergency requiring immediate sympathetic blockade (IV/PO non-selective beta-blocker + Amiodarone), deep sedation/intubation if refractory, electrolyte optimization, and urgent ischemia/EP management.',
  },
  'acute pericarditis': {
    englishMeaning: 'Acute pericardial inflammation (≥ 2 of 4 clinical/ECG/echo criteria)',
    clinicalNote: 'Pleuritic positional chest pain (better leaning forward), friction rub, diffuse concave ST elevation with PR depression, or new effusion. First-line (ACC 2025): high-dose NSAID/Aspirin + Colchicine (3 mo) + PPI — reserve low-dose steroids only for contraindications/failure!',
  },
  'beck\'s triad': {
    englishMeaning: 'Hypotension, elevated JVP (distended neck veins) & muffled heart sounds',
    clinicalNote: 'Classic bedside triad of acute cardiac tamponade, though all three features coexist in a minority of subacute cases — perform immediate bedside POCUS/echo whenever tamponade is suspected rather than waiting for the full triad!',
  },
  'pulsus paradoxus': {
    englishMeaning: 'Exaggerated > 10 mmHg inspiratory fall in systolic blood pressure',
    clinicalNote: 'Key physiological hallmark of cardiac tamponade caused by ventricular interdependence within a tense pericardial sac (also occurs in severe acute asthma, COPD, and tension pneumothorax).',
  },
  'electrical alternans': {
    englishMeaning: 'Alternating QRS voltage amplitude from beat to beat on ECG',
    clinicalNote: 'Caused by physical swinging of the heart inside a large pericardial effusion (often paired with low QRS voltage) — high-specificity ECG red flag for cardiac tamponade demanding immediate bedside echo!',
  },
  pericardiocentesis: {
    englishMeaning: 'Emergent echo-guided catheter drainage of pericardial fluid/blood',
    clinicalNote: 'Immediate definitive life-saving therapy for unstable cardiac tamponade — evacuating even 50 mL dramatically restores cardiac output! (Surgical drainage is required instead for aortic dissection, penetrating trauma, or clotted hemopericardium.)',
  },
  'pericardial friction rub': {
    englishMeaning: 'High-pitched scratchy leathery sound from inflamed pericardial layers rubbing',
    clinicalNote: 'Best heard with the diaphragm at the left lower sternal border while leaning forward at end-expiration; virtually pathognomonic for acute pericarditis, though notoriously evanescent from hour to hour.',
  },
  'pericardial effusion': {
    englishMeaning: 'Abnormal fluid or blood accumulation within the pericardial space',
    clinicalNote: 'Hemodynamic threat depends more on RATE of accumulation than total volume: rapid 150 mL hemorrhage causes lethal tamponade, whereas chronic 1 L effusions may be compensated. Avoid diuretics/nitrates once tamponade physiology appears!',
  },
  'pr depression': {
    englishMeaning: 'Atrial injury ECG sign distinguishing acute pericarditis from STEMI',
    clinicalNote: 'Diffuse PR-segment depression alongside widespread concave ST elevation — with reciprocal PR elevation and ST depression isolated to aVR/V1 — strongly favors acute pericarditis over localized STEMI.',
  },
  'spodick\'s sign': {
    englishMeaning: 'Downsloping TP segment best seen in lead II and lateral precordial leads',
    clinicalNote: 'Helpful ECG clue favoring acute pericarditis over STEMI — preventing catastrophic misadministration of thrombolytics or anticoagulants (which can provoke lethal hemopericardium)!',
  },
  pocus: {
    englishMeaning: 'Clinician-performed bedside ultrasound for rapid emergency diagnosis & resuscitation',
    clinicalNote: 'Rapidly confirms cardiac tamponade (RA systolic / RV diastolic collapse, plethoric non-collapsing IVC), differentiates TRALI vs TACO volume status, detects pneumothorax/free fluid, and guides emergent procedures.',
  },
  myopericarditis: {
    englishMeaning: 'Pericarditis accompanied by myocardial injury (elevated Troponin)',
    clinicalNote: 'High-risk feature mandating inpatient admission, continuous telemetry, exclusion of ACS, lower-dose anti-inflammatory NSAIDs, and strict exercise restriction for 3–6 months.',
  },
  'dressler syndrome': {
    englishMeaning: 'Delayed immune-mediated pericarditis 2–6 weeks after MI or cardiac surgery',
    clinicalNote: 'Treat with high-dose Aspirin plus Colchicine — avoid non-aspirin NSAIDs and corticosteroids in post-MI pericarditis as they impair myocardial scar healing and increase free-wall rupture risk.',
  },
  'kussmaul\'s sign': {
    englishMeaning: 'Paradoxical jugular venous pressure elevation during inspiration',
    clinicalNote: 'Reflects impaired right ventricular filling; classic bedside hallmark of constrictive pericarditis and right ventricular infarction (unlike pure cardiac tamponade, where JVP typically stays elevated without a true paradoxical rise).',
  },
  tbi: {
    englishMeaning: 'Acute structural or functional brain injury from external mechanical force',
    clinicalNote: 'Graded by post-resuscitation GCS: Mild (13–15), Moderate (9–12), Severe (≤ 8 -> intubate!). Cardinal ER goal is preventing secondary brain injury: strictly prevent hypoxia (SpO2 < 90%) and hypotension (keep SBP ≥ 100–110 mmHg)!',
  },
  concussion: {
    englishMeaning: 'Transient functional brain dysfunction after head impact without structural bleed',
    clinicalNote: 'Evaluate CT need via Canadian CT Head Rule / PECARN; after ruling out intracranial hemorrhage, advise 24–48h relative cognitive/physical rest with gradual return to play/learn (preventing second-impact injury) and strict red-flag return precautions.',
  },
  icp: {
    englishMeaning: 'Pressure inside the rigid cranial vault (normal 5–15; treat > 20–22 mmHg)',
    clinicalNote: 'Sustained ICP elevation compromises cerebral perfusion and precipitates fatal herniation; immediate ER bundle: head elevation 30° midline, normoxia/normocapnia, sedation/analgesia, osmotherapy (3% NaCl or Mannitol), and emergent neurosurgery.',
  },
  cpp: {
    englishMeaning: 'Net blood pressure gradient perfusing brain tissue (MAP minus ICP)',
    clinicalNote: 'Brain Trauma Foundation target in severe TBI is 60–70 mmHg; explains why even a single hypotensive episode dramatically doubles mortality — NEVER apply permissive hypotension in traumatic brain injury!',
  },
  'cushing\'s triad': {
    englishMeaning: 'Ominous late reflex of critical ICP: hypertension, bradycardia & irregular breathing',
    clinicalNote: 'Signals impending brainstem herniation (widening pulse pressure, reflex bradycardia, erratic respirations) — initiate emergent ICP-lowering bundle (30° head up, osmotherapy, airway protection, neurosurgical activation) STAT!',
  },
  herniation: {
    englishMeaning: 'Catastrophic shift of brain tissue across dural compartments compressing the brainstem',
    clinicalNote: 'Classic Uncal Herniation: unilateral fixed dilated ("blown") pupil (CN III compression) + contralateral hemiparesis + plunging GCS -> STAT osmotherapy (3% NaCl or Mannitol), 30° head up, brief rescue hyperventilation (PaCO2 30–35), and emergent neurosurgery!',
  },
  osmotherapy: {
    englishMeaning: 'IV hyperosmolar therapy (3% Hypertonic Saline or Mannitol) reducing brain edema & ICP',
    clinicalNote: 'Draws water across an intact blood-brain barrier to acutely reduce ICP and reverse herniation; strongly prefer 3% Hypertonic Saline over Mannitol in hypotensive or hypovolemic trauma patients (Mannitol causes osmotic diuresis/hypotension)!',
  },
  'canadian ct head rule': {
    englishMeaning: 'High-sensitivity rule identifying minor TBI patients (GCS 13–15) who need Head CT',
    clinicalNote: '5 high-risk surgical criteria (GCS < 15 at 2h, open/depressed or basilar skull fracture, ≥ 2 vomiting episodes, age ≥ 65) + 2 medium-risk (amnesia > 30 min, dangerous mechanism). NEVER apply to anticoagulated patients, coagulopathy, seizures, or age < 16!',
  },
  pecarn: {
    englishMeaning: 'Validated pediatric head-injury CT decision rule (& pediatric ER research network)',
    clinicalNote: 'Stratifies children (< 2y and ≥ 2y) with minor blunt head trauma into very-low-risk (safe to avoid CT radiation) vs observation vs immediate CT; PECARN also authored the landmark PECARN FLUID trial in pediatric DKA.',
  },
  'crash-3': {
    englishMeaning: 'Landmark RCT proving early IV TXA (≤ 3h) cuts mortality in mild-to-moderate TBI',
    clinicalNote: 'Give IV Tranexamic Acid (1g over 10 min then 1g over 8h) STRICTLY within 3 hours of injury for mild-to-moderate TBI (GCS 9–12 or GCS 13–15 with intracranial bleed on CT and reactive pupils); no benefit after 3 hours!',
  },
  'epidural hematoma': {
    englishMeaning: 'Rapid arterial bleed between skull and dura (lens-shaped/biconvex on CT)',
    clinicalNote: 'Typically middle meningeal artery tear from temporal fracture; biconvex hyperdensity that does NOT cross cranial suture lines; classic lucid interval before abrupt herniation -> emergent neurosurgical evacuation!',
  },
  'subdural hematoma': {
    englishMeaning: 'Venous bleed beneath dura mater (crescent-shaped/concave on CT)',
    clinicalNote: 'Caused by tearing of cortical bridging veins; crescentic hematoma crossing suture lines (bounded by falx/tentorium); high incidence in elderly, alcoholic, and anticoagulated patients even after trivial falls — reverse anticoagulation urgently!',
  },
  'basilar skull fracture': {
    englishMeaning: 'Fracture of the cranial base heralded by Raccoon eyes, Battle sign, or CSF leak',
    clinicalNote: 'Periorbital ecchymosis (Raccoon eyes), mastoid bruising (Battle sign), hemotympanum, or CSF rhinorrhea/otorrhea -> ABSOLUTE CONTRAINDICATION to blind nasogastric tube (NGT) or nasotracheal intubation (use oral route)!',
  },
  'midline shift': {
    englishMeaning: 'Radiologic shift of brain structures across the midline from mass effect',
    clinicalNote: 'Midline shift ≥ 5 mm on head CT is a critical neurosurgical threshold signaling high risk of cerebral herniation and urgent need for hematoma evacuation or decompressive surgery.',
  },
  evd: {
    englishMeaning: 'Intraventricular neurosurgical catheter for continuous ICP monitoring & CSF drainage',
    clinicalNote: 'Serves both as the gold-standard ICP monitor and therapeutic CSF drain — life-saving in severe TBI with refractory raised ICP and in aneurysmal SAH complicated by acute obstructive hydrocephalus.',
  },
  'decompressive craniectomy': {
    englishMeaning: 'Surgical opening (craniotomy) or removal of skull bone flap to relieve mass effect/ICP',
    clinicalNote: 'Craniotomy evacuates expanding epidural/subdural hematomas, while decompressive craniectomy leaves the bone flap off to relieve refractory intracranial hypertension and prevent fatal brainstem herniation.',
  },
  'lucid interval': {
    englishMeaning: 'Deceptive transient window of normal alertness before abrupt neurologic crash',
    clinicalNote: 'Classic red-flag pattern of expanding arterial Epidural Hematoma (EDH): brief initial LOC followed by apparent recovery, then sudden herniation and coma — never discharge prematurely without risk-stratified CT/observation!',
  },
  atls: {
    englishMeaning: 'Standardized international trauma resuscitation framework (xABCDE primary survey)',
    clinicalNote: 'Structured trauma workflow prioritizing exsanguinating hemorrhage control, airway with C-spine protection, breathing, circulation/MTP, disability (GCS/pupils), and exposure with hypothermia prevention.',
  },
  'diffuse axonal injury': {
    englishMeaning: 'Severe shearing injury of cerebral white-matter tracts from rotational trauma',
    clinicalNote: 'Classic cause of profound traumatic coma (low GCS) despite a deceptively near-normal initial non-contrast CT head; diagnosed definitively by brain MRI (SWI/FLAIR) showing microhemorrhages at gray-white junctions.',
  },
  'post-concussion syndrome': {
    englishMeaning: 'Prolonged headache, dizziness, fatigue & cognitive symptoms lasting weeks post-concussion',
    clinicalNote: 'Managed with reassurance, targeted symptom relief, and structured graded rehabilitation; however, new focal deficits or progressive worsening mandate repeat neuroimaging to rule out chronic subdural hematoma.',
  },
  anisocoria: {
    englishMeaning: 'Asymmetric pupil sizes (> 1 mm difference) signaling possible CN III compression',
    clinicalNote: 'In head trauma or sudden severe headache, a newly dilated non-reactive ("blown") pupil is an acute neurosurgical red flag for uncal herniation or a compressing posterior communicating artery aneurysm!',
  },
  'nexus criteria': {
    englishMeaning: '5-item low-risk rule clinically clearing the cervical spine without imaging',
    clinicalNote: 'No midline cervical tenderness, normal alertness, no intoxication, no focal neurologic deficit, and no distracting injury; failure of ANY single criterion mandates C-spine immobilization and CT imaging.',
  },
  sah: {
    englishMeaning: 'Life-threatening bleeding into the subarachnoid space, typically from aneurysm rupture',
    clinicalNote: 'Sudden thunderclap headache -> STAT non-contrast head CT (< 6h is ~98–100% sensitive; if > 6h and negative -> LP for xanthochromia/RBCs). Control SBP < 160 mmHg pre-securing, give ORAL Nimodipine 60 mg q4h, and arrange urgent coiling/clipping!',
  },
  'thunderclap headache': {
    englishMeaning: 'Explosive "worst headache of life" peaking from zero to maximal intensity in < 60 seconds',
    clinicalNote: 'Aneurysmal SAH until definitively excluded by urgent non-contrast CT (and LP if presenting > 6h); other must-not-miss mimics include CVST, cervical artery dissection, RCVS, and pituitary apoplexy.',
  },
  'hunt and hess': {
    englishMeaning: '5-grade clinical severity & prognosis scale for aneurysmal SAH',
    clinicalNote: 'Ranges from Grade I (mild headache/minimal nuchal rigidity, lowest mortality) through Grade V (deep coma/decerebrate posturing); closely predicts survival and guides ICU/neurosurgical urgency.',
  },
  'modified fisher': {
    englishMeaning: 'CT hemorrhage grading scale (0–4) predicting post-SAH vasospasm & DCI risk',
    clinicalNote: 'Scores subarachnoid clot thickness and presence of intraventricular hemorrhage (IVH); Grades 3 and 4 carry the highest risk of symptomatic cerebral vasospasm and Delayed Cerebral Ischemia (DCI).',
  },
  wfns: {
    englishMeaning: 'Objective GCS-based SAH grading scale (Grades I–V)',
    clinicalNote: 'Combines Glasgow Coma Scale score with focal motor deficit (Grade I = GCS 15 no deficit; Grade V = GCS 3–6), offering higher inter-rater reliability than Hunt and Hess.',
  },
  vasospasm: {
    englishMeaning: 'Delayed cerebral arterial narrowing peaking days 4–14 after SAH',
    clinicalNote: 'Major driver of post-SAH stroke and Delayed Cerebral Ischemia; prevent with ORAL/NG Nimodipine 60 mg q4h × 21 days plus strict euvolemia (avoid hypovolemia/hypotension, and NEVER give oral Nimodipine capsule liquid intravenously!).',
  },
  'delayed cerebral ischemia': {
    englishMeaning: 'New focal deficit or ≥ 2-point GCS drop occurring days 3–14 after aneurysmal SAH',
    clinicalNote: 'Leading preventable cause of disability in SAH survivors; managed with Nimodipine prophylaxis, strict euvolemia, and—once the aneurysm is secured—induced hypertension and endovascular rescue if refractory.',
  },
  xanthochromia: {
    englishMeaning: 'Yellowish bilirubin discoloration of centrifuged CSF confirming true SAH',
    clinicalNote: 'Requires 6–12 hours post-bleed for RBC breakdown into bilirubin; definitively distinguishes true subarachnoid hemorrhage from an iatrogenic traumatic lumbar puncture.',
  },
  'ottawa sah rule': {
    englishMeaning: 'Nearly 100%-sensitive 6-criteria rule deciding who needs SAH workup for acute headache',
    clinicalNote: 'In alert, neurologically intact adults with acute headache peaking ≤ 1h, ANY 1 of 6 features (age ≥ 40, neck pain/stiffness, witnessed LOC, exertional onset, thunderclap onset, limited neck flexion) mandates SAH evaluation.',
  },
  'sentinel headache': {
    englishMeaning: 'Sudden severe "warning leak" headache days to weeks before catastrophic SAH',
    clinicalNote: 'Occurs in 10–40% of aneurysmal SAH patients; misdiagnosing a sentinel headache as benign migraine or tension headache in the ER risks devastating fatal rebleeding days later!',
  },
  hydrocephalus: {
    englishMeaning: 'Acute enlargement of cerebral ventricles from obstructed CSF drainage',
    clinicalNote: 'Common early cause of sudden coma/declining GCS in aneurysmal SAH or intraventricular hemorrhage — rapidly reversible with emergent External Ventricular Drain (EVD) placement!',
  },
  'endovascular coiling': {
    englishMeaning: 'Definitive obliteration of a ruptured brain aneurysm via catheter coils or open surgical clip',
    clinicalNote: 'Urgent aneurysm securing (ideally within 24 hours) is the only definitive way to prevent fatal rebleeding in SAH — endovascular coiling is preferred when anatomically suitable, with microsurgical clipping for wide-necked or mass-effect lesions.',
  },
  'berry aneurysm': {
    englishMeaning: 'Outpouching saccular arterial aneurysm at Circle of Willis bifurcations',
    clinicalNote: 'Accounts for ~85% of spontaneous SAH (most often ACom, PCom, or MCA bifurcations); key risk factors include smoking, hypertension, polycystic kidney disease, and first-degree family history.',
  },
  'cerebral salt wasting': {
    englishMeaning: 'Hypovolemic hyponatremia from CNS-driven renal sodium & water wasting',
    clinicalNote: 'Crucial SAH/TBI diagnostic trap: unlike SIADH, CSW patients are VOLUME-DEPLETED — NEVER restrict fluids (precipitates catastrophic cerebral vasospasm/DCI!); treat with isotonic/hypertonic saline volume and sodium replacement!',
  },
  'hsv encephalitis': {
    englishMeaning: 'Life-threatening hemorrhagic necrotizing temporal-lobe viral encephalitis (usually HSV-1)',
    clinicalNote: 'Mortality ~70% untreated! Fever + altered behavior/personality/mentation + focal deficits or seizures -> start empiric IV Acyclovir 10 mg/kg q8h IMMEDIATELY in the ER — NEVER delay waiting for MRI or CSF PCR!',
  },
  encephalitis: {
    englishMeaning: 'Direct acute inflammation of brain parenchyma causing altered cognition/behavior',
    clinicalNote: 'Distinguished clinically from meningitis by parenchymal brain dysfunction (confusion, personality change, behavioral disturbance, seizures, focal deficits); initiate empiric IV Acyclovir PLUS bacterial meningitis coverage until excluded!',
  },
  hsv: {
    englishMeaning: 'Neurotropic DNA herpesvirus causing mucocutaneous lesions and lethal CNS encephalitis',
    clinicalNote: 'HSV-1 causes > 90% of adult sporadic fatal encephalitis (usually WITHOUT active oral cold sores!); HSV-2 causes genital herpes, recurrent lymphocytic meningitis, and catastrophic neonatal disseminated/CNS infection.',
  },
  csf: {
    englishMeaning: 'Fluid bathing the brain and spinal cord sampled via lumbar puncture',
    clinicalNote: 'Classic HSV encephalitis CSF profile: lymphocytic pleocytosis, mildly raised protein, NORMAL glucose, and often elevated RBCs (hemorrhagic temporal necrosis) — though early CSF can be deceptively normal!',
  },
  'csf pcr': {
    englishMeaning: 'Gold-standard molecular assay detecting viral DNA (HSV-1/2) in CSF',
    clinicalNote: '> 95% sensitive and specific for HSV encephalitis, but CRITICAL TRAP: can be falsely negative in the first 24–72 hours! If clinical/MRI suspicion stays high, continue IV Acyclovir and repeat LP/PCR in 3–7 days!',
  },
  lpds: {
    englishMeaning: 'Focal periodic sharp-wave EEG discharges classically localized to the temporal lobe',
    clinicalNote: 'Highly characteristic EEG hallmark of acute HSV encephalitis (alongside focal temporal slowing) and associated with high seizure/non-convulsive status epilepticus risk.',
  },
  'crystal nephropathy': {
    englishMeaning: 'Acute obstructive renal injury from insoluble drug crystals precipitating in renal tubules',
    clinicalNote: 'Key preventable complication of high-dose IV Acyclovir (10 mg/kg q8h): ALWAYS infuse slowly over ≥ 1 hour, maintain vigorous IV hydration/urine output, and adjust dosing for renal function (CrCl)!',
  },
  pleocytosis: {
    englishMeaning: 'Abnormal elevation of white blood cells in CSF confirming CNS inflammation',
    clinicalNote: 'Lymphocytic predominance with normal glucose favors viral encephalitis/meningitis (e.g., HSV) or partially treated/TB meningitis, whereas neutrophilic predominance with low glucose favors acute bacterial meningitis.',
  },
  'autoimmune encephalitis': {
    englishMeaning: 'Antibody-mediated parenchymal brain inflammation mimicking viral encephalitis',
    clinicalNote: 'Key differential when HSV PCR is negative: subacute psychiatric/behavioral psychosis, refractory seizures, dyskinesias, and autonomic instability (screen young women for ovarian teratoma); treated with IV steroids/IVIG/plasmapheresis once infection is excluded.',
  },
  'febrile neutropenia': {
    englishMeaning: 'Single temp ≥ 38.3°C (or ≥ 38.0°C ≥ 1h) plus ANC < 500 cells/µL (or falling < 500)',
    clinicalNote: 'Oncologic sepsis emergency: draw blood cultures and administer an IV anti-pseudomonal beta-lactam (Cefepime, Piperacillin-Tazobactam, or Meropenem) within < 60 minutes — NEVER wait for CBC in toxic post-chemo patients, and STRICTLY avoid rectal exams/thermometers/suppositories!',
  },
  neutropenia: {
    englishMeaning: 'Reduced circulating neutrophils (< 1,500; severe < 500; profound < 100 cells/µL)',
    clinicalNote: 'Blunts classic inflammatory signs (minimal pus, erythema, fluctuance, or CXR infiltrates) — fever alone (or hypothermia/tachycardia) may be the ONLY early warning of fulminant bacteremia!',
  },
  mascc: {
    englishMeaning: 'Validated 0–26 risk stratification score for Febrile Neutropenia complications',
    clinicalNote: 'Score < 21 defines high-risk FN mandating inpatient IV anti-pseudomonal antibiotics; score ≥ 21 identifies low-risk candidates (confirm with CISNE in solid-tumor patients before considering outpatient oral therapy).',
  },
  cisne: {
    englishMeaning: 'Solid-tumor stability risk index complementing MASCC for outpatient FN safety',
    clinicalNote: 'Recommended by ASCO/IDSA alongside MASCC for seemingly stable solid-tumor FN patients: Class I (0 pts) is truly low-risk, whereas Class III (≥ 3 pts) predicts major complications requiring inpatient IV therapy even if MASCC ≥ 21.',
  },
  'g-csf': {
    englishMeaning: 'Biologic myeloid growth factor class accelerating marrow neutrophil recovery',
    clinicalNote: 'Primary role is chemotherapy prophylaxis (regimens with ≥ 20% FN risk) or high-risk complicated FN (prolonged profound ANC < 100, septic shock, pneumonia) — NOT routinely added to uncomplicated low-risk FN.',
  },
  typhlitis: {
    englishMeaning: 'Life-threatening necrotizing cecal/right-colon inflammation in severe neutropenia',
    clinicalNote: 'Fever + RLQ abdominal pain + diarrhea + CT cecal wall thickening > 4 mm -> bowel rest, IV fluids, anti-pseudomonal + ANAEROBIC coverage (Meropenem, Pip-Tazo, or Cefepime + Metronidazole), surgical consult, and avoid colonoscopy!',
  },
  mucositis: {
    englishMeaning: 'Painful cytotoxic breakdown of oral and gastrointestinal mucosal barriers',
    clinicalNote: 'Major portal for bloodstream translocation (viridans streptococci, Gram-negatives, anaerobes) in oncology patients — severe mucositis in febrile neutropenia is a key IDSA indication to consider adding empiric IV Vancomycin!',
  },
  clabsi: {
    englishMeaning: 'Bloodstream infection originating from an indwelling central venous catheter or Port-a-Cath',
    clinicalNote: 'In febrile neutropenia with a central line/port, obtain paired central + peripheral blood cultures and add empiric IV Vancomycin if exit-site erythema/purulence, tunnel tenderness, or rigors upon flushing occur!',
  },
  esbl: {
    englishMeaning: 'Multidrug-resistant Gram-negative Enterobacterales hydrolyzing most cephalosporins',
    clinicalNote: 'Highly prevalent in Egyptian hospital and oncology settings; resistant to Ceftriaxone and often Cefepime — escalate immediately to a Carbapenem (Meropenem/Imipenem) in septic shock or known prior ESBL colonization!',
  },
  'tumor lysis syndrome': {
    englishMeaning: 'Massive lysis of cancer cells releasing lethal K+, phosphate, uric acid & causing AKI',
    clinicalNote: 'Cairo-Bishop hallmarks: hyperkalemia, hyperphosphatemia, hyperuricemia, and secondary hypocalcemia -> aggressive IV hydration, continuous ECG monitoring, hyperkalemia management, and Allopurinol/Rasburicase!',
  },
  'chemotherapy nadir': {
    englishMeaning: 'Lowest point of neutrophil and platelet counts occurring 7–14 days post-chemotherapy',
    clinicalNote: 'Peak window of vulnerability for life-threatening Neutropenic Sepsis — ask EVERY oncology ER patient the exact date of their last chemotherapy cycle!',
  },
  'necrotizing fasciitis': {
    englishMeaning: 'Fulminant deep fascial & soft-tissue necrosis spreading rapidly along tissue planes',
    clinicalNote: 'TRUE SURGICAL EMERGENCY: immediate operative debridement + empiric broad-spectrum IV beta-lactam (Meropenem/Pip-Tazo) + MRSA agent (Vancomycin/Linezolid) + Clindamycin (anti-toxin) — NEVER delay OR for imaging or LRINEC!',
  },
  lrinec: {
    englishMeaning: '6-lab scoring adjunct (CRP, WBC, Hb, Na+, Cr, glucose) for necrotizing fasciitis',
    clinicalNote: 'Score ≥ 6 raises suspicion and ≥ 8 strongly supports NSTI; CRITICAL TRAP: sensitivity is only ~50–70% — a low LRINEC score (< 6) NEVER rules out Necrotizing Fasciitis or justifies delaying surgical exploration!',
  },
  'pain out of proportion': {
    englishMeaning: 'Severe intractable pain vastly exceeding deceptively benign early surface exam findings',
    clinicalNote: 'Hallmark early clinical red flag of BOTH Necrotizing Fasciitis (mild erythema, unbearable pain beyond margins) and Acute Mesenteric Ischemia (soft non-tender abdomen, agonizing pain), as well as Acute Compartment Syndrome!',
  },
  crepitus: {
    englishMeaning: 'Crackling sensation of trapped subcutaneous gas (also: articular grinding in OA)',
    clinicalNote: 'Subcutaneous crepitus is a high-specificity (though late/insensitive) red flag for gas-forming Necrotizing Fasciitis, Gas Gangrene, or pneumothorax/airway rupture; in orthopedics, articular crepitus indicates osteoarthritis or fracture.',
  },
  'surgical debridement': {
    englishMeaning: 'Surgical removal of dead, devitalized, or infected fascia and soft tissue',
    clinicalNote: 'The ONLY definitive cure for Necrotizing Fasciitis (antibiotics cannot penetrate thrombosed necrotic fascia; delay > 6–12h sharply increases mortality, with mandatory 24h second-look OR); also essential in deep diabetic foot and contaminated wounds.',
  },
  'hemorrhagic bullae': {
    englishMeaning: 'Dark purple blood-filled blisters signifying dermal thrombosis & deep tissue necrosis',
    clinicalNote: 'Ominous late "hard sign" distinguishing Necrotizing Fasciitis from simple cellulitis — mandates emergent surgical consultation and operative debridement!',
  },
  'dishwater fluid': {
    englishMeaning: 'Classic NSTI intraoperative findings: gray watery exudate & effortless fascial dissection',
    clinicalNote: 'Dull gray non-bleeding fascia, murky foul "dishwater" fluid without frank pus, and effortless blunt finger sweep along the deep fascial plane (positive Finger Test) confirm Necrotizing Fasciitis.',
  },
  'toxic shock syndrome': {
    englishMeaning: 'Fulminant exotoxin-driven distributive shock & multiorgan failure (GAS / Staph aureus)',
    clinicalNote: 'Frequently complicates Type II Necrotizing Fasciitis; requires immediate protein-synthesis inhibition with IV Clindamycin (or Linezolid) alongside beta-lactam therapy, aggressive resuscitation, source control, and adjunct IVIG in severe Streptococcal TSS.',
  },
  'gas gangrene': {
    englishMeaning: 'Rapidly progressive clostridial skeletal muscle necrosis with subcutaneous gas',
    clinicalNote: 'Follows deep soil-contaminated trauma or vascular ischemia: excruciating pain, bronze skin discoloration, crepitus, and rapid shock/hemolysis -> emergent surgical debridement plus high-dose Penicillin/Pip-Tazo/Meropenem + Clindamycin!',
  },
  'compartment syndrome': {
    englishMeaning: 'Critical intracompartmental pressure halting capillary perfusion & risking limb loss',
    clinicalNote: 'Early hallmarks are pain out of proportion and severe pain on passive stretch of compartment muscles — pulselessness is a LATE, irreversible sign! Remove all tight casts/dressings immediately and perform emergent fasciotomy!',
  },
  'acute mesenteric ischemia': {
    englishMeaning: 'Abrupt critical drop in mesenteric arterial or venous blood flow causing bowel ischemia',
    clinicalNote: 'Classic early clue: excruciating abdominal pain OUT OF PROPORTION to a soft, benign exam (especially in AF or atherosclerosis) -> STAT triphasic CT Angiography, IV resuscitation, systemic IV UFH, broad-spectrum antibiotics, and emergent vascular/surgical intervention!',
  },
  sma: {
    englishMeaning: 'Primary arterial trunk supplying the small bowel and proximal two-thirds of the colon',
    clinicalNote: 'Acute SMA embolism (most commonly cardioembolic from AF) accounts for ~50% of Acute Mesenteric Ischemia cases, typically presenting with sudden catastrophic pain and forceful bowel emptying.',
  },
  nomi: {
    englishMeaning: 'Bowel ischemia driven by severe splanchnic vasoconstriction without arterial thrombus',
    clinicalNote: 'Occurs in low-flow shock (cardiogenic/septic, hemodialysis hypotension, high-dose alpha-vasopressors, Digoxin); primary therapy is restoring systemic perfusion, weaning vasoconstrictors where possible, and catheter vasodilator/surgery if necrotic.',
  },
  'mesenteric venous thrombosis': {
    englishMeaning: 'Venous outflow thrombosis of the mesenteric/portal veins causing bowel congestion & ischemia',
    clinicalNote: 'Typically subacute over days in thrombophilia, cirrhosis, malignancy, or intra-abdominal infection; immediate systemic anticoagulation (IV UFH) is primary therapy, reserving surgery for frank peritonitis or infarction.',
  },
  'pneumatosis intestinalis': {
    englishMeaning: 'CT finding of gas dissecting into the ischemic bowel wall and/or hepatic portal veins',
    clinicalNote: 'Ominous late radiographic hallmark of transmural bowel infarction/necrosis in acute mesenteric ischemia — mandates emergent surgical laparotomy and necrotic bowel resection!',
  },
  'bowel infarction': {
    englishMeaning: 'Irreversible transmural intestinal death from prolonged ischemia or strangulation',
    clinicalNote: 'Heralded by peritoneal signs (rigidity/rebound), climbing serum lactate, metabolic acidosis, hematochezia, and septic shock — demands immediate operative resection with damage-control resuscitation.',
  },
  'second-look laparotomy': {
    englishMeaning: 'Scheduled 24–48h re-operation assessing viability of borderline ischemic bowel or fascia',
    clinicalNote: 'Standard damage-control principle in acute mesenteric ischemia (preserving viable bowel to avoid short-gut syndrome) and necrotizing fasciitis (catching any residual spreading fascial necrosis).',
  },
  hematochezia: {
    englishMeaning: 'Fresh bright-red or maroon rectal bleeding per anus',
    clinicalNote: 'Typically reflects lower GI bleeding (diverticulosis, angiodysplasia) or late mucosal sloughing in acute mesenteric ischemia; in hemodynamically unstable hematochezia, ALWAYS exclude brisk upper GI bleeding (10–15% of cases)!',
  },
  trali: {
    englishMeaning: 'Immune-mediated non-cardiogenic pulmonary edema developing within 6h of transfusion',
    clinicalNote: 'Acute hypoxemia (P/F ≤ 300) + bilateral infiltrates WITHOUT volume overload (normal JVP/BNP, often fever & hypotension) -> STOP transfusion, supportive O2/ventilation, AVOID diuretics (may worsen hypotension!), and notify blood bank!',
  },
  taco: {
    englishMeaning: 'Hydrostatic cardiogenic pulmonary edema from volume overload during/after transfusion',
    clinicalNote: 'Key contrast with TRALI: presents with HYPERTENSION, elevated JVP, crackles, and high BNP (especially elderly/HF/CKD) -> STOP transfusion, sit upright, O2/CPAP, and give IV Furosemide (Lasix)!',
  },
  ahtr: {
    englishMeaning: 'Rapid complement-mediated intravascular hemolysis from ABO-incompatible transfusion',
    clinicalNote: 'Abrupt fever, chills, flank/back pain, hypotension, red/brown hemoglobinuria, and DIC within minutes -> STOP transfusion STAT, keep IV open with aggressive 0.9% NaCl (target UOP ≥ 100 mL/hr), verify bedside ID, and send blood + bag + DAT to blood bank!',
  },
  fnhtr: {
    englishMeaning: 'Benign cytokine/anti-leukocyte fever rise ≥ 1°C during transfusion without hemolysis',
    clinicalNote: 'Most common transfusion reaction, yet a diagnosis of EXCLUSION: ALWAYS stop transfusion first to rule out AHTR and bacterial sepsis (clerical check + hemolysis/DAT screen), then treat with Paracetamol; prevented by leukoreduced products.',
  },
  dhtr: {
    englishMeaning: 'Anamnestic extravascular hemolysis appearing 3–14 days after RBC transfusion',
    clinicalNote: 'Driven by recall non-ABO alloantibodies (e.g., Kidd, Rh, Kell): unexplained Hb drop, mild jaundice, elevated indirect bilirubin/LDH, and positive DAT; manage supportively and issue antigen-negative RBCs for future transfusions.',
  },
  mtp: {
    englishMeaning: 'Balanced 1:1:1 emergency blood-component resuscitation protocol (also: 1st MTP joint in gout)',
    clinicalNote: 'In exsanguinating hemorrhage: balanced 1:1:1 PRBC:FFP:Platelets release + early TXA (≤ 3h in trauma/PPH ONLY, not routine GI bleed!) + active warming + IV Calcium + Fibrinogen/Cryo to break the Lethal Diamond! (In MSK/gout: refers to the 1st metatarsophalangeal joint.)',
  },
  cryoprecipitate: {
    englishMeaning: 'Concentrated plasma fraction rich in Fibrinogen, Factor VIII, vWF & Factor XIII',
    clinicalNote: 'Indicated (typically 10 units / 1–2 adult pools) in MTP, PPH, or DIC whenever serum Fibrinogen falls < 150–200 mg/dL to restore stable clot formation.',
  },
  'direct antiglobulin test': {
    englishMeaning: 'Laboratory assay detecting antibodies or complement bound directly to patient RBCs',
    clinicalNote: 'Key confirmatory workup for Acute and Delayed Hemolytic Transfusion Reactions (AHTR/DHTR), as well as neonatal ABO/Rh isoimmune hemolysis and autoimmune hemolytic anemia.',
  },
  'citrate toxicity': {
    englishMeaning: 'Acute hypocalcemia caused by blood-bag citrate chelating ionized calcium during MTP',
    clinicalNote: 'Causes myocardial depression, refractory hypotension, QTc prolongation, and worsened coagulopathy during rapid transfusion — administer IV Calcium Gluconate peripherally or Calcium Chloride 10% (CENTRAL LINE ONLY!) targeting Ionized Ca > 1.0–1.2 mmol/L!',
  },
  'lethal diamond': {
    englishMeaning: 'Self-amplifying hemorrhagic shock killers: hypothermia, acidosis, coagulopathy & hypocalcemia',
    clinicalNote: 'Modern update to the classic Lethal Triad adding hypocalcemia (from shock + citrate toxicity); break all four simultaneously with blood warmers, 1:1:1 MTP, early TXA, hemorrhage control, and IV Calcium!',
  },
  'type and crossmatch': {
    englishMeaning: 'Pre-transfusion ABO/Rh typing, antibody screening & donor-recipient compatibility check',
    clinicalNote: 'In exsanguinating shock, NEVER delay transfusion awaiting crossmatch — immediately release uncrossmatched Group O PRBCs (O-negative for females of childbearing potential; O-positive acceptable for adult males/postmenopausal females).',
  },
  hemoglobinuria: {
    englishMeaning: 'Dark red/cola urine with dipstick-positive blood but few intact RBCs on microscopy',
    clinicalNote: 'Bedside red flag for brisk intravascular hemolysis (AHTR, G6PD crisis) carrying high risk of pigment-induced acute tubular necrosis (AKI) — initiate vigorous isotonic IV hydration immediately!',
  },
  haptoglobin: {
    englishMeaning: 'Plasma protein that binds free hemoglobin and drops sharply during hemolysis',
    clinicalNote: 'Undetectable or markedly decreased serum Haptoglobin paired with elevated LDH and indirect bilirubin strongly confirms active hemolysis (e.g., AHTR, DHTR, G6PD, HELLP).',
  },
  leukoreduction: {
    englishMeaning: 'Filtration removing donor leukocytes from cellular blood products',
    clinicalNote: 'Substantially reduces FNHTR, CMV transmission, and HLA alloimmunization; note that leukoreduction alone does NOT prevent fatal TA-GVHD (gamma irradiation is still required for immunocompromised hosts!).',
  },
  'abo incompatibility': {
    englishMeaning: 'Fatal mismatch between donor RBC A/B antigens and preformed recipient anti-A/B IgM',
    clinicalNote: 'Primary cause of Acute Hemolytic Transfusion Reaction (AHTR), almost always driven by clerical/bedside patient-ID errors — strictly prevented by mandatory two-person bedside verification of patient identity and unit label!',
  },
  'ta-gvhd': {
    englishMeaning: 'Nearly universally fatal donor T-cell attack on immunocompromised transfusion recipients',
    clinicalNote: 'High risk in hematologic malignancies, stem-cell transplant, severe immunodeficiency, and directed blood donations from first-degree relatives — prevented ONLY by gamma-irradiated cellular blood products!',
  },
  teg: {
    englishMeaning: 'Point-of-care viscoelastic whole-blood clotting assay guiding targeted MTP therapy',
    clinicalNote: 'Rapidly visualizes clot initiation, kinetics, fibrin/platelet strength, and fibrinolysis in real time — enables goal-directed replacement of FFP, Platelets, Cryoprecipitate, and TXA during massive hemorrhage.',
  },
  'septic transfusion reaction': {
    englishMeaning: 'Acute transfusion-transmitted bacterial sepsis (highest risk with room-temp Platelets)',
    clinicalNote: 'Abrupt high fever (≥ 39°C or rise ≥ 2°C), rigors, and rapid septic shock during transfusion -> STOP transfusion STAT, draw cultures from BOTH patient and blood bag, and start immediate broad-spectrum IV antibiotics!',
  },
  'abc score': {
    englishMeaning: '4-point bedside trauma score triggering Massive Transfusion Protocol activation',
    clinicalNote: '1 point each for penetrating mechanism, SBP ≤ 90 mmHg, HR ≥ 120 bpm, and positive FAST exam — score ≥ 2 rapidly predicts massive transfusion need without waiting for lab results!',
  },
  // --- ER Group 2 Additions (rx-162 .. rx-168, 142 terms) ---
  'qrs complex': {
    englishMeaning: 'ECG wave representing ventricular electrical depolarization (normal < 120 ms)',
    clinicalNote: 'Normal < 3 small boxes (< 120 ms). In TCA / sodium-channel blocker overdose, QRS > 100 ms predicts seizures and > 160 ms predicts lethal VT/VF -> give IV Sodium Bicarbonate STAT! Also widens in hyperkalemia, bundle branch block, and WCT.',
  },
  'qrs widening': {
    englishMeaning: 'Abnormal prolongation of ventricular depolarization from Na+ channel block or hyperkalemia',
    clinicalNote: 'Cornerstone ECG trigger in TCA, Propranolol (MSA), or severe antihistamine overdose: QRS ≥ 100 ms mandates immediate IV Sodium Bicarbonate boluses (1–2 mEq/kg) targeting QRS narrowing and serum pH 7.45–7.55!',
  },
  'terminal r in avr': {
    englishMeaning: 'Positive terminal R > 3 mm or R/S > 0.7 in lead aVR signaling Na+-channel cardiotoxicity',
    clinicalNote: 'Classic TCA sodium-channel blockade ECG hallmark (often paired with deep slurred S in I/aVL) that strongly predicts seizures and ventricular arrhythmias — trigger immediate IV Sodium Bicarbonate serum alkalinization!',
  },
  'right axis deviation': {
    englishMeaning: 'Rightward shift of the QRS electrical axis (terminal 40 ms > +120° in TCA toxicity)',
    clinicalNote: 'Terminal 40-ms rightward axis deviation generates the classic R in aVR and deep S in I/aVL seen in TCA sodium-channel blockade; also encountered in RV strain/hypertrophy and massive PE.',
  },
  rbbb: {
    englishMeaning: 'Delayed right ventricular conduction producing rSR\' in V1–V2 and wide S in I/V6',
    clinicalNote: 'Classic conduction defect induced acutely by TCA sodium-channel blockade (right bundle is uniquely sensitive), massive PE, or ischemia — always compare against a prior ECG and assess QRS width.',
  },
  'sodium channel blockade': {
    englishMeaning: 'Inhibition of cardiac fast Na+ channels slowing Phase 0 depolarization & conduction',
    clinicalNote: 'Lethal mechanism of TCA, Propranolol (MSA), cocaine, and massive diphenhydramine toxicity: produces QRS widening, R in aVR, Brugada phenocopy, hypotension, and VT/VF -> treat with IV Sodium Bicarbonate boluses (NEVER Class Ia/Ic/III antiarrhythmics!).',
  },
  'serum alkalinization': {
    englishMeaning: 'Controlled IV bicarbonate therapy targeting blood pH 7.45–7.55 to reverse Na+-channel block',
    clinicalNote: 'Cornerstone antidote strategy in TCA and Propranolol cardiotoxicity: extracellular Na+ load plus alkaline pH increases TCA protein binding and narrows QRS — never exceed pH 7.55 and aggressively monitor/replete K+!',
  },
  'lipid rescue': {
    englishMeaning: 'Salvage 20% IV lipid infusion sequestering lipophilic cardiotoxins & fueling myocardium',
    clinicalNote: 'First-line antidote for Local Anesthetic Systemic Toxicity (LAST) and salvage therapy for refractory cardiac arrest/shock from lipophilic toxins (TCA, Propranolol, Verapamil): 1.5 mL/kg IV bolus of 20% lipid followed by 0.25 mL/kg/min infusion.',
  },
  last: {
    englishMeaning: 'Life-threatening CNS & cardiac toxicity after systemic absorption/IV injection of local anesthetics',
    clinicalNote: 'Classic progression: perioral numbness, metallic taste, tinnitus -> seizures -> malignant arrhythmias/asystole -> STOP injection, initiate immediate 20% Lipid Rescue + benzodiazepines, use reduced-dose Epinephrine (< 1 mcg/kg), and AVOID Propofol/Vasopressin/Lidocaine!',
  },
  'brugada pattern': {
    englishMeaning: 'Coved ST elevation with inverted T waves in V1–V2 induced by Na+-channel blockade',
    clinicalNote: 'Frequently triggered by TCA overdose (as well as hyperkalemia or fever) and signals imminent ventricular fibrillation — treat immediately with IV Sodium Bicarbonate rather than mistaking it for anterior STEMI!',
  },
  'alpha-1 blockade': {
    englishMeaning: 'Inhibition of vascular smooth-muscle alpha-1 receptors causing vasodilatory hypotension',
    clinicalNote: 'Major mechanism of fluid-refractory hypotension in TCA and atypical antipsychotic overdose — makes Norepinephrine (potent alpha-1 agonist) the first-line vasopressor after isotonic fluids and IV Sodium Bicarbonate!',
  },
  toxidrome: {
    englishMeaning: 'Recognizable bedside cluster of vital signs, pupils, skin moisture, bowel sounds & mentation',
    clinicalNote: 'Core diagnostic framework for unknown poisonings (Anticholinergic, Cholinergic, Sympathomimetic, Opioid, Sedative-Hypnotic, plus Serotonin): treat the patient and toxidrome immediately rather than waiting for urine drug screens!',
  },
  'gi decontamination': {
    englishMeaning: 'Evidence-based prevention of GI toxin absorption (selective charcoal, WBI, avoiding routine lavage)',
    clinicalNote: 'Modern toxicology standard: single-dose activated charcoal (1 g/kg, max 50g) ONLY within 1–2h in a protected airway (useless for alcohols/metals/hydrocarbons/caustics); routine gastric lavage is obsolete due to aspiration/perforation harm!',
  },
  mdac: {
    englishMeaning: 'Repeated charcoal dosing enhancing clearance via gut dialysis & interrupting enterohepatic cycling',
    clinicalNote: 'Indicated for life-threatening ingestions of Carbamazepine, Dapsone, Phenobarbital, Quinine, Theophylline (and selected massive salicylate/bezoar cases); strictly requires intact bowel sounds (NO ileus) and a protected airway!',
  },
  'enterohepatic recirculation': {
    englishMeaning: 'Cycling of toxins from liver to bile and back across intestinal mucosa prolonging toxicity',
    clinicalNote: 'Explains prolonged half-lives and delayed rebound deterioration in TCA, carbamazepine, phenobarbital, and salicylate overdoses — and provides the rationale for Multi-Dose Activated Charcoal (MDAC) when bowel sounds are intact.',
  },
  'cardiogenic shock': {
    englishMeaning: 'Circulatory collapse driven by primary myocardial pump failure and low cardiac output',
    clinicalNote: 'Occurs in acute MI/myocarditis AND severely in Beta-Blocker, Non-DHP CCB, and TCA overdoses: avoid nitrates/diuretics while hypotensive; in toxic cardiogenic shock, prioritize IV Calcium, HIET, vasopressors/inotropes, and early VA-ECMO consideration!',
  },
  hiet: {
    englishMeaning: 'First-line potent inotropic therapy for severe CCB & Beta-Blocker cardiogenic shock',
    clinicalNote: 'Regular Insulin 1 U/kg IV bolus then 0.5–1 U/kg/hr (titrated up to 10 U/kg/hr) paired with continuous Dextrose infusion (target glucose 100–200 mg/dL q15–30 min) and K+ monitoring (> 3.0 mEq/L); start early as inotropic peak takes 15–60 minutes!',
  },
  'whole bowel irrigation': {
    englishMeaning: 'High-volume iso-osmotic PEG lavage flushing sustained-release tablets & metals before absorption',
    clinicalNote: 'Administer 1.5–2 L/hr PO/NGT (e.g., Macrogol/Fortrans) until clear rectal effluent for large ingestions of sustained-release CCBs/BBs, iron, lithium, or drug packets — STRICTLY CONTRAINDICATED in ileus, bowel obstruction, perforation, unstable shock, or unprotected airway!',
  },
  dihydropyridine: {
    englishMeaning: 'Vascular-selective CCB subclass (Amlodipine, Nifedipine) causing profound vasoplegia in overdose',
    clinicalNote: 'Typically presents with severe vasodilatory hypotension and initial reflex tachycardia (managed with Norepinephrine + Calcium + HIET + rescue Methylene Blue); WARNING: massive overdoses lose vascular selectivity and also depress myocardial contractility/conduction!',
  },
  'non-dihydropyridine': {
    englishMeaning: 'Cardioselective CCB subclass (Verapamil, Diltiazem) causing lethal bradycardia & cardiogenic shock',
    clinicalNote: 'Directly suppresses SA/AV nodes and myocardial contractility, producing refractory bradycardia, high-grade AV block, profound cardiogenic shock, and characteristic HYPERGLYCEMIA (pancreatic beta-cell Ca2+ channel inhibition) -> Calcium + HIET + vasopressors STAT!',
  },
  'membrane stabilizing activity': {
    englishMeaning: 'Fast sodium-channel blockade property of specific Beta-Blockers (notably Propranolol)',
    clinicalNote: 'Causes TCA-like QRS widening, seizures, and lethal ventricular arrhythmias in Propranolol/Acebutolol overdose -> add IV Sodium Bicarbonate boluses (and consider 20% Lipid Rescue in refractory arrest) alongside standard BB resuscitation!',
  },
  vasoplegia: {
    englishMeaning: 'Profound nitric-oxide-mediated systemic vasodilation causing catecholamine-resistant hypotension',
    clinicalNote: 'Classic hemodynamic shock pattern in Dihydropyridine CCB (Amlodipine/Nifedipine) overdose: initiate Norepinephrine early, escalate with Epinephrine + HIET, and consider rescue Methylene Blue (inhibits guanylate cyclase/NO) if refractory (Egypt note: Vasopressin & Methylene Blue IV = 0 retail SKUs; strictly ban Methylene Blue in G6PD deficiency & serotonin toxicity)!',
  },
  'sustained-release': {
    englishMeaning: 'Slow-release oral tablet formulation (SR/ER/XR/Retard) causing delayed toxic peaks',
    clinicalNote: 'NEVER crush/chew routinely; in CCB/BB overdose, sustained-release tablets cause deceptively normal early vital signs followed by sudden fatal collapse 12–24h later -> MANDATES ≥ 24h monitored observation (never clear at 6h!) and early WBI consideration!',
  },
  pharmacobezoar: {
    englishMeaning: 'Fused gastric/intestinal mass of undissolved tablets causing erratic delayed absorption',
    clinicalNote: 'Classic hazard in massive Aspirin/salicylate, SR Verapamil/Nifedipine, and iron overdoses: drives prolonged or rebound toxic surges for 24–72h -> trend serial levels/labs closely and consider WBI, MDAC, or endoscopic removal.',
  },
  'negative inotropy': {
    englishMeaning: 'Depression of myocardial contractile force (countered by positive inotropic agents)',
    clinicalNote: 'Core driver of cardiogenic shock in Non-DHP CCB, Beta-Blocker, and TCA toxicity; reversed with positive inotropes (HIET, IV Calcium, Epinephrine, Dobutamine, and Glucagon for BB toxicity).',
  },
  'negative chronotropy': {
    englishMeaning: 'Slowing of SA-node firing rate (chronotropy) and AV-node conduction velocity (dromotropy)',
    clinicalNote: 'Produces severe sinus/junctional bradycardia and high-grade AV block in BB/CCB toxicity; often refractory to Atropine alone and requires Calcium, HIET, Glucagon (BB), catecholamines, or pacing.',
  },
  'junctional rhythm': {
    englishMeaning: 'Backup pacemaker rhythm from the AV junction (40–60 bpm) when SA-node firing fails',
    clinicalNote: 'Regular narrow-complex bradycardia with absent or inverted retrograde P waves — classic ECG presentation of Beta-Blocker, Non-DHP CCB, Digoxin, hyperkalemia, or severe hypothermia toxicity.',
  },
  'transvenous pacing': {
    englishMeaning: 'Temporary central-venous intracardiac pacing wire for refractory unstable bradycardia/AV block',
    clinicalNote: 'Definitive temporary bridge when Atropine and transcutaneous pacing fail; KEY TOXICOLOGY CAVEAT: in severe BB/CCB poisoning, electrical capture often fails until IV Calcium and HIET restore myocardial responsiveness!',
  },
  hyperglycemia: {
    englishMeaning: 'Elevated circulating blood glucose (hallmark metabolic discriminator of CCB vs BB toxicity)',
    clinicalNote: 'In a bradycardic hypotensive overdose, unexplained HYPERGLYCEMIA strongly points to CCB poisoning (blocked pancreatic beta-cell insulin release) and correlates with severity — contrasting with Beta-Blocker overdose, which causes HYPOGLYCEMIA! Also core to DKA/HHS.',
  },
  salicylism: {
    englishMeaning: 'Acute or chronic systemic poisoning from Aspirin or methyl salicylate products',
    clinicalNote: 'Early tinnitus, nausea, tachypnea, fever, and mixed respiratory alkalosis + HAGMA progressing to neuroglycopenia, NCPE, seizures, and arrest (chronic toxicity in elderly presents subtly with delirium/NCPE at lower levels!) -> IV fluids, urinary alkalinization, K+ repletion, and early EXTRIP hemodialysis!',
  },
  tinnitus: {
    englishMeaning: 'Perception of ringing/buzzing in the ears — classic earliest bedside symptom of Salicylism',
    clinicalNote: 'Typically appears at serum salicylate concentrations of 20–40 mg/dL well before severe acidemia or CNS collapse; also a classic early CNS warning sign of Local Anesthetic Systemic Toxicity (LAST).',
  },
  'uncoupling of oxidative phosphorylation': {
    englishMeaning: 'Mitochondrial failure dissipating metabolic energy as heat while accelerating lactate & ketone generation',
    clinicalNote: 'Core cellular pathophysiology of Salicylate toxicity: drives severe hyperthermia, diaphoresis, high-anion-gap metabolic acidosis (lactate + ketones), and catastrophic CNS glucose depletion (neuroglycopenia)!',
  },
  'mixed acid-base disorder': {
    englishMeaning: 'Coexisting primary respiratory alkalosis and HAGMA — classic ABG hallmark of Salicylate toxicity',
    clinicalNote: 'Salicylates directly stimulate medullary respiration (low PaCO2) while simultaneously causing mitochondrial HAGMA; CRITICAL RED FLAG: a "normal" or rising PaCO2 signals respiratory fatigue and impending lethal CNS acidemia!',
  },
  'respiratory alkalosis': {
    englishMeaning: 'Primary hyperventilation lowering PaCO2 (< 35 mmHg) and raising blood pH',
    clinicalNote: 'Early hallmark of Salicylate toxicity (also PE, early sepsis, panic): in Salicylism, hyperventilation is life-saving compensation protecting the brain — NEVER blunt respiratory drive with sedatives or premature intubation!',
  },
  'respiratory acidosis': {
    englishMeaning: 'CO2 retention (PaCO2 > 45 mmHg) from hypoventilation driving acute acidemia',
    clinicalNote: 'Seen in opioid/sedative CNS depression and severe COPD; in Salicylate toxicity, developing hypercapnia/respiratory acidosis (especially peri-intubation) precipitates catastrophic CNS ion trapping and cardiac arrest!',
  },
  hagma: {
    englishMeaning: 'Metabolic acidosis with serum Anion Gap > 12 mEq/L from unmeasured organic acids',
    clinicalNote: 'Systematic workup via GOLDMARK mnemonic (Glycols, Oxoproline, L-/D-Lactate, Methanol, Aspirin/salicylates, Renal failure, Ketoacidosis); unexplained severe HAGMA with visual or renal clues mandates urgent toxic-alcohol & salicylate action!',
  },
  nagma: {
    englishMeaning: 'Hyperchloremic metabolic acidosis with normal Anion Gap from HCO3- loss or impaired acid excretion',
    clinicalNote: 'Caused by severe diarrhea, RTA, excessive 0.9% NaCl resuscitation, or carbonic anhydrase inhibitors (Acetazolamide) — explains why Acetazolamide is STRICTLY CONTRAINDICATED in salicylate toxicity (worsens systemic acidemia & brain trapping)!',
  },
  goldmark: {
    englishMeaning: 'Modern toxicology mnemonic for High Anion Gap Metabolic Acidosis (superseding MUDPILES)',
    clinicalNote: 'G=Glycols (ethylene/propylene), O=Oxoproline (chronic acetaminophen), L=L-lactate, D=D-lactate, M=Methanol, A=Aspirin/salicylates, R=Renal failure, K=Ketoacidosis (DKA, alcoholic, starvation).',
  },
  'urinary alkalinization': {
    englishMeaning: 'IV isotonic bicarbonate infusion raising urine pH to 7.5–8.0 to trap & excrete weak-acid toxins',
    clinicalNote: 'Cornerstone elimination therapy in Salicylate toxicity (150 mEq NaHCO3 in 1L D5W + aggressive K+ repletion — hypokalemia prevents urine alkalinization! Keep blood pH ≤ 7.55). Note: NOT routinely recommended in rhabdomyolysis!',
  },
  'ion trapping': {
    englishMeaning: 'pH-driven equilibrium trapping weak acids inside the brain during acidemia or inside alkaline urine',
    clinicalNote: 'Dual clinical impact in Salicylate toxicity: systemic ACIDEMIA increases un-ionized salicylic acid crossing into the CNS (FATAL!), whereas ALKALINE URINE (pH 7.5–8.0) ionizes salicylate inside renal tubules preventing reabsorption and accelerating excretion!',
  },
  extrip: {
    englishMeaning: 'International evidence-based consensus indications for emergent hemodialysis in severe poisonings',
    clinicalNote: 'Urgent HD triggers — Salicylates: AMS, new O2/NCPE, > 100 mg/dL (> 90 with CKD), pH ≤ 7.20; Methanol (2014): ANY visual toxicity, coma/seizure, pH ≤ 7.15, AG > 24, AKI, > 50–70 mg/dL; Ethylene Glycol (2023): coma/seizure, KDIGO 2–3 AKI, AG > 27, OG > 50, Glycolate > 12, or EG > 310 mg/dL (> 50 mmol/L) on ADH blocker!',
  },
  'minute ventilation': {
    englishMeaning: 'Minute-by-minute ventilation volume (VT × RR) — NEVER apply permissive hypercapnia in Salicylism!',
    clinicalNote: 'While permissive hypercapnia protects lungs in severe asthma/ARDS, it is FATAL in Salicylate toxicity: if intubation is unavoidable, avoid apnea and match or exceed the patient\'s high pre-intubation minute ventilation (keeping blood pH alkaline) while arranging emergent HD!',
  },
  'non-cardiogenic pulmonary edema': {
    englishMeaning: 'Permeability-driven alveolar flooding with normal cardiac filling pressures (non-hydrostatic)',
    clinicalNote: 'Seen in Salicylate toxicity (immediate EXTRIP hemodialysis trigger!), opioid overdose, TRALI, and ARDS — unlike cardiogenic pulmonary edema, diuretics do NOT fix capillary leak and can worsen shock; prioritize O2/ventilation and toxin removal!',
  },
  ards: {
    englishMeaning: 'Severe inflammatory non-cardiogenic hypoxemic lung injury (PaO2/FiO2 ≤ 300)',
    clinicalNote: 'Complicates sepsis, aspiration, drowning, trauma, and severe salicylate toxicity — manage with lung-protective low tidal-volume ventilation (6 mL/kg predicted body weight), titrated PEEP, and conservative fluid balance once shock resolves.',
  },
  neuroglycopenia: {
    englishMeaning: 'Severe neuronal glucose starvation causing confusion, seizures, or coma (may occur with normal RBS)',
    clinicalNote: 'Manifests in acute hypoglycemia AND uniquely in Salicylate toxicity despite a NORMAL fingerstick RBS (due to accelerated brain glucose consumption) -> give empirical IV Dextrose to ANY salicylate patient with altered mentation or seizures!',
  },
  'winter\'s formula': {
    englishMeaning: 'Acid-base formula predicting compensatory PaCO2 = (1.5 × HCO3) + 8 ± 2 in metabolic acidosis',
    clinicalNote: 'Essential in Salicylate and toxic-alcohol ABGs: measured PaCO2 BELOW Winter\'s range proves concurrent primary respiratory alkalosis (Salicylism); measured PaCO2 ABOVE range signals concurrent respiratory acidosis / ventilatory fatigue (imminent arrest)!',
  },
  'delta gap': {
    englishMeaning: 'Ratio of Anion Gap rise to HCO3 drop (ΔAG / ΔHCO3) unmasking coexisting metabolic disorders',
    clinicalNote: 'In HAGMA: ratio < 1 reveals concurrent NAGMA (e.g., diarrhea/RTA), 1–2 fits pure HAGMA, and > 2 unmasks hidden concurrent metabolic alkalosis (e.g., persistent vomiting in toxic-alcohol or salicylate poisoning) or chronic CO2 retention.',
  },
  hemodialysis: {
    englishMeaning: 'High-efficiency intermittent blood filtration rapidly clearing dialyzable toxins, acids & K+',
    clinicalNote: 'Gold-standard definitive elimination for severe Salicylate, Methanol, Ethylene Glycol, and Lithium poisoning (EXTRIP criteria), as well as refractory AKI/hyperkalemia — vastly superior to CRRT for rapid toxin clearance whenever hemodynamically tolerated!',
  },
  crrt: {
    englishMeaning: 'Slow continuous 24h ICU hemofiltration/dialysis for hemodynamically unstable patients',
    clinicalNote: 'Key toxicology pearl: CRRT clears Salicylates, Methanol, and Ethylene Glycol MUCH slower than Intermittent Hemodialysis (HD) — ALWAYS prefer HD for acute poisonings unless refractory shock makes HD impossible!',
  },
  'enteric-coated': {
    englishMeaning: 'Acid-resistant pill coating delaying dissolution until the alkaline small intestine',
    clinicalNote: 'Two critical ER traps: (1) NEVER swallow whole enteric-coated Aspirin for ACS loading (chew plain Aspirin!); (2) in salicylate overdose, enteric-coated tablets cause erratic delayed peaks up to 12–24+ hours -> ALWAYS trend serial salicylate levels!',
  },
  'oil of wintergreen': {
    englishMeaning: 'Highly concentrated ~98% liquid methyl salicylate in topical liniments (lethal pediatric hazard)',
    clinicalNote: 'A single teaspoon (5 mL) delivers ~7,000 mg of salicylate (~21 adult 325-mg Aspirin tablets) — even a single accidental swallow in a toddler can cause fatal salicylism requiring immediate ER resuscitation and hemodialysis!',
  },
  'done nomogram': {
    englishMeaning: 'Obsolete 1960 single-level salicylate severity nomogram — UNRELIABLE and abandoned',
    clinicalNote: 'Dangerous trap if applied clinically: fails in enteric-coated tablets, chronic salicylism, repeated ingestions, and acidemic patients — ALWAYS guide therapy by clinical toxicity, serial ABGs, and serial salicylate concentrations (never the Done Nomogram)!',
  },
  'zero-order kinetics': {
    englishMeaning: 'Elimination kinetics after enzyme saturation where clearance rate is constant regardless of level',
    clinicalNote: 'Crucial in Salicylate, Ethanol, and Phenytoin toxicity: once hepatic pathways saturate, Aspirin half-life jumps from 2–4h to 15–30h, meaning small additional doses cause disproportionate toxic surges and prolonged intoxication!',
  },
  'toxic alcohol': {
    englishMeaning: 'Poisoning by Methanol, Ethylene Glycol, Diethylene Glycol, or Isopropanol (often bootleg liquor)',
    clinicalNote: 'Parent alcohols initially raise the Osmolar Gap, then Alcohol Dehydrogenase converts Methanol/EG into lethal organic acids causing delayed HAGMA, blindness, or AKI -> immediate ADH blockade (Fomepizole or IV/PO Ethanol), cofactor therapy, and urgent HD!',
  },
  methanol: {
    englishMeaning: 'Toxic wood/industrial alcohol metabolized to Formic Acid causing HAGMA and permanent blindness',
    clinicalNote: 'Common cause of adulterated-liquor mass poisonings: deceptive 12–24h latency (longer if co-ingested with ethanol) followed by severe HAGMA, "snowstorm" vision/optic disc edema, and putaminal necrosis -> immediate ADH blockade, Leucovorin/folate, and urgent HD!',
  },
  'ethylene glycol': {
    englishMeaning: 'Sweet-tasting antifreeze toxic alcohol metabolized into Glycolic and Oxalic Acids',
    clinicalNote: 'Progresses from early inebriation + Osmolar Gap -> severe HAGMA + false POC lactate gap -> calcium oxalate crystalluria, AKI, and symptomatic hypocalcemia/QTc prolongation -> immediate ADH blockade, Thiamine + Pyridoxine cofactors, and urgent HD!',
  },
  isopropanol: {
    englishMeaning: 'Rubbing alcohol metabolized to Acetone producing Osmolar Gap + ketosis WITHOUT HAGMA',
    clinicalNote: 'Crucial toxic-alcohol discriminator: causes intoxication, hemorrhagic gastritis, high Osmolar Gap, and ketosis with NORMAL Anion Gap & pH -> supportive care ONLY (no Fomepizole/Ethanol). Also NEVER sponge febrile children with rubbing alcohol (toxic percutaneous absorption causes coma & hypoglycemia)!',
  },
  'osmolar gap': {
    englishMeaning: 'Difference between measured and calculated serum osmolality (> 10–20 signals unmeasured osmoles)',
    clinicalNote: 'Early hallmark of parent Methanol, Ethylene Glycol, or Isopropanol; CRITICAL TRAP: as parent alcohols metabolize into toxic acids, the Osmolar Gap FALLS while the Anion Gap RISES — a normal Osmolar Gap late after ingestion NEVER excludes toxic-alcohol poisoning!',
  },
  'alcohol dehydrogenase': {
    englishMeaning: 'Hepatic enzyme converting benign parent Methanol/Ethylene Glycol into lethal organic acids',
    clinicalNote: 'Primary therapeutic target in toxic-alcohol poisoning: immediate competitive inhibition via Fomepizole (0 SKUs in Egypt — NEVER confuse with Egyptian Antizole = Albendazole!) or compounded IV/PO Ethanol halts toxic acid synthesis while hemodialysis clears parent alcohol and metabolites!',
  },
  kdigo: {
    englishMeaning: 'International staging system grading Acute Kidney Injury severity (Stages 1–3 by Cr & UOP)',
    clinicalNote: 'Stage 1: Cr 1.5–1.9× or +0.3 mg/dL; Stage 2: Cr 2.0–2.9× or UOP < 0.5 mL/kg/hr ×12h; Stage 3: Cr ≥ 3×, ≥ 4.0 mg/dL, or anuria ≥ 12h. KDIGO Stage 2–3 AKI is an explicit EXTRIP 2023 trigger for emergent HD in Ethylene Glycol poisoning!',
  },
  'formic acid': {
    englishMeaning: 'Toxic metabolite of Methanol inhibiting cytochrome c oxidase in retina, optic nerve & brain',
    clinicalNote: 'Directly causes severe HAGMA, irreversible toxic optic neuropathy/blindness, and putaminal necrosis; accelerate hepatic elimination with IV Leucovorin (Folinic Acid) or Folic Acid alongside ADH blockade and urgent Hemodialysis!',
  },
  'glycolic acid': {
    englishMeaning: 'Toxic organic-acid metabolites of Ethylene Glycol causing HAGMA, hypocalcemia & AKI',
    clinicalNote: 'Glycolic acid drives profound HAGMA and causes a false-high point-of-care "lactate gap", whereas oxalic acid chelates serum calcium into nephrotoxic Calcium Oxalate crystals -> treat with ADH blockade, Thiamine/Pyridoxine, and HD!',
  },
  'calcium oxalate crystals': {
    englishMeaning: 'Pathognomonic envelope- or needle-shaped urinary crystals precipitating in Ethylene Glycol toxicity',
    clinicalNote: 'Precipitate in renal tubules causing acute tubular necrosis (AKI) and chelate serum Ca2+ causing hypocalcemia/QTc prolongation; WARNING: present in only ~50% of cases — absence of crystalluria NEVER rules out Ethylene Glycol poisoning!',
  },
  'optic disc hyperemia': {
    englishMeaning: 'Pathognomonic ocular toxicity of Methanol: blurred "snowstorm" vision & swollen hyperemic optic disc',
    clinicalNote: 'Driven by Formic Acid mitochondrial poisoning of the optic nerve/retina (often with sluggish dilated pupils and central scotoma) — ANY visual symptom is an immediate EXTRIP mandate for ADH blockade + emergent Hemodialysis!',
  },
  'putaminal necrosis': {
    englishMeaning: 'Characteristic bilateral putaminal ischemic/hemorrhagic necrosis on CT/MRI in Methanol poisoning',
    clinicalNote: 'Caused by extreme vulnerability of basal ganglia to Formic Acid histotoxic hypoxia, resulting in coma, extrapyramidal Parkinsonian rigidity, or herniation — underscores urgent early ADH blockade and hemodialysis.',
  },
  'lactate gap': {
    englishMeaning: 'Falsely sky-high ABG/POC lactate vs normal/mild central-lab lactate due to Glycolic Acid cross-reaction',
    clinicalNote: 'Diagnostic toxicology gem: point-of-care lactate-oxidase analyzers misread Glycolic Acid as lactate — spotting a large gap (POC lactate >> central-lab lactate) rapidly confirms Ethylene Glycol poisoning when gas chromatography is unavailable!',
  },
  'competitive antagonism': {
    englishMeaning: 'Antidote competing directly with a toxin for the same enzymatic or receptor binding pocket',
    clinicalNote: 'Underlies Fomepizole/Ethanol blocking ADH in Methanol/EG poisoning, Naloxone reversing opioids, and Flumazenil displacing benzodiazepines — because antagonism is reversible, toxicity can recur if antidote half-life is shorter than the toxin!',
  },
  'wood\'s lamp': {
    englishMeaning: 'Bedside UV light checking urinary fluorescein dye added to some commercial antifreezes',
    clinicalNote: 'CRITICAL TOXICOLOGY TRAP: poor sensitivity and high false-positive rate (plastics, medications, normal urine pigments) — NEVER use a negative Wood\'s lamp exam to exclude Ethylene Glycol poisoning!',
  },
  'cofactor therapy': {
    englishMeaning: 'Adjunctive vitamin administration accelerating harmless metabolic shunting of toxic-alcohol acids',
    clinicalNote: 'In Methanol poisoning: IV Leucovorin (Folinic Acid) or Folic Acid accelerates Formate breakdown to CO2 + H2O; in Ethylene Glycol poisoning: IV Thiamine (B1) + Pyridoxine (B6) divert glyoxylic acid away from nephrotoxic Oxalic Acid!',
  },
  benzodiazepine: {
    englishMeaning: 'GABA-A potentiating sedative-anticonvulsant drug class (first-line for seizures, DT & toxic agitation)',
    clinicalNote: 'Cornerstone therapy for status epilepticus, alcohol/sedative withdrawal, and toxic agitation (anticholinergic/sympathomimetic/TCA). Isolated oral overdose rarely causes fatal apnea alone (danger surges with opioids/ethanol), while abrupt chronic cessation triggers withdrawal seizures!',
  },
  'anticholinergic toxidrome': {
    englishMeaning: 'Muscarinic receptor blockade: hyperthermia, mydriasis, dry skin/axillae, flushing, delirium, ileus & retention',
    clinicalNote: 'Common from Atropine, Hyoscine, Trihexyphenidyl, antihistamines, TCAs, antipsychotics, and Datura: differentiate from Sympathomimetic/DT by BONE-DRY AXILLAE & absent bowel sounds -> treat with IV Benzodiazepines, cooling & Foley decompression (AVOID Haloperidol; NEVER give Physostigmine if QRS ≥ 100 ms / TCA)!',
  },
  'antimuscarinic delirium': {
    englishMeaning: 'Agitated mumbling hallucinatory delirium with carphologia driven by central muscarinic blockade',
    clinicalNote: 'First-line safe management (especially in Egypt where Physostigmine is unavailable) is titrated IV Benzodiazepines + bladder decompression + physical cooling — STRICTLY AVOID antipsychotics (Haloperidol) which worsen anticholinergic toxicity and QTc!',
  },
  delirium: {
    englishMeaning: 'Acute fluctuating impairment of attention and cognition signaling underlying medical/toxic insult',
    clinicalNote: 'NEVER clear acute delirium as psychiatric before excluding organic killers: immediately check SpO2, RBS, temperature, electrolytes, sepsis, intracranial hemorrhage, urinary retention, Anticholinergic Toxidrome, Wernicke, and Delirium Tremens!',
  },
  mydriasis: {
    englishMeaning: 'Bilateral pupillary dilation (> 5 mm) seen in anticholinergic, sympathomimetic & withdrawal states',
    clinicalNote: 'Sluggish mydriasis + dry skin = Anticholinergic Toxidrome; reactive mydriasis + diaphoresis = Sympathomimetic, Serotonin, or Opioid/Alcohol Withdrawal (contrasts with pinpoint Miosis in Opioid/Organophosphate toxicity; unilateral fixed dilation = uncal herniation!).',
  },
  miosis: {
    englishMeaning: 'Marked bilateral pupillary constriction (< 2 mm; pinpoint pupils)',
    clinicalNote: 'Immediate bedside hallmark of Opioid overdose (with bradypnea -> Naloxone), Cholinergic/Organophosphate poisoning (with bronchorrhea/diaphoresis -> Atropine), Clonidine toxicity, and pontine hemorrhage.',
  },
  anhidrosis: {
    englishMeaning: 'Complete lack of perspiration (dry axillae & mucosa) despite fever or severe agitation',
    clinicalNote: 'Single most discriminating bedside exam pearl (always palpate the axillae!): bone-dry axillae separate Anticholinergic Toxidrome from Sympathomimetic toxicity, Serotonin Syndrome, Salicylism, and Delirium Tremens (all profuse diaphoresis)!',
  },
  diaphoresis: {
    englishMeaning: 'Profuse autonomic sweating signaling sympathetic surge, cholinergic excess, or metabolic stress',
    clinicalNote: 'Key clinical discriminator identifying "wet" syndromes (Sympathomimetic, Serotonin, Cholinergic, Salicylism, Alcohol/Opioid Withdrawal, Hypoglycemia, ACS) in sharp contrast to dry-skin Anticholinergic Toxidrome!',
  },
  'urinary retention': {
    englishMeaning: 'Painful bladder outflow failure causing palpable/POCUS-confirmed bladder distension',
    clinicalNote: 'Classic peripheral sign of Anticholinergic Toxidrome ("full as a flask") and BPH obstruction, and a notorious hidden trigger of severe ER agitation/delirium — verify by bedside bladder POCUS and decompress promptly with a Foley catheter!',
  },
  'sedative-hypnotic toxidrome': {
    englishMeaning: 'Pure GABAergic CNS depression with ataxia, dysarthria, coma, normal pupils & relatively stable vitals',
    clinicalNote: 'Isolated oral benzodiazepine overdose is managed with supportive airway care (rarely fatal alone); severe bradypnea/apnea strongly suggests co-ingestion with Opioids or Ethanol — AVOID routine Flumazenil!',
  },
  'precipitated seizure': {
    englishMeaning: 'Intractable seizure or status epilepticus triggered by indiscriminate Flumazenil reversal',
    clinicalNote: 'Occurs when Flumazenil abruptly strips GABA-A protection in chronic benzodiazepine users, epileptics, or pro-convulsant co-ingestions (TCA, Tramadol) — seizures become refractory to benzos and require barbiturates/Propofol; NEVER use Flumazenil as a "coma cocktail"!',
  },
  'gaba-a receptor': {
    englishMeaning: 'Primary inhibitory CNS chloride-channel receptor targeted by benzodiazepines, alcohol & barbiturates',
    clinicalNote: 'Chronic alcohol/sedative exposure downregulates GABA-A tone, driving rebound withdrawal seizures and Delirium Tremens upon cessation; in status epilepticus, rapid receptor internalization demands immediate first-5-minute benzodiazepine therapy!',
  },
  'nmda receptor': {
    englishMeaning: 'Major excitatory glutamatergic CNS receptor upregulated in chronic alcohol exposure',
    clinicalNote: 'Unopposed NMDA hyperactivity during alcohol withdrawal drives neurotoxicity, autonomic storm, seizures, and the Kindling phenomenon (also blocked by MgSO4 in eclampsia and by Ketamine).',
  },
  'cns depression': {
    englishMeaning: 'Suppression of alertness and medullary respiratory drive risking hypercapnic hypoxic arrest',
    clinicalNote: 'Cardinal lethal mechanism of opioid, mixed sedative-hypnotic/ethanol, and late TCA toxicity — prioritize immediate airway opening, BVM ventilation, oxygenation, and titrated Naloxone if opioid involvement is suspected!',
  },
  carphologia: {
    englishMeaning: 'Involuntary plucking/picking at invisible threads, clothing, or bedclothes during acute delirium',
    clinicalNote: 'Classic, high-specificity bedside behavioral hallmark of Anticholinergic / Antimuscarinic Delirium (especially Datura, trihexyphenidyl, diphenhydramine, or atropine toxicity).',
  },
  cycloplegia: {
    englishMeaning: 'Muscarinic blockade of the ocular ciliary muscle causing loss of near-vision accommodation',
    clinicalNote: 'Pairs with Mydriasis to create the "blind as a bat" blurred near vision of Anticholinergic Toxidrome (and therapeutic mydriatic eye drops); resolves spontaneously as antimuscarinic effect clears.',
  },
  'cholinergic toxidrome': {
    englishMeaning: 'Muscarinic & nicotinic ACh excess (DUMBELS/SLUDGE) classically from organophosphate insecticides',
    clinicalNote: 'Direct polar opposite of Anticholinergic Toxidrome: wet bronchorrhea, bronchospasm, bradycardia, pinpoint miosis, diaphoresis, and fasciculations -> treat immediately with doubling IV Atropine doses targeting dry lungs (watch for iatrogenic atropine delirium!).',
  },
  'sympathomimetic toxidrome': {
    englishMeaning: 'Adrenergic hyperstimulation: agitation, hypertension, tachycardia, hyperthermia, mydriasis & SWEATING',
    clinicalNote: 'Key mimic of Anticholinergic Toxidrome and Delirium Tremens — distinguished from Anticholinergic toxicity by PROFUSE DIAPHORESIS and active bowel sounds -> first-line therapy is escalating IV Benzodiazepines + active cooling (avoid unopposed non-selective beta-blockers in cocaine toxicity)!',
  },
  'opioid toxidrome': {
    englishMeaning: 'Classic triad of obtundation, hypoventilation/apnea, and pinpoint miosis reversible by Naloxone',
    clinicalNote: 'Immediately support ventilation (BVM/O2) then titrate IV Naloxone gently (starting 0.04–0.4 mg) to restore respiratory drive without precipitating violent withdrawal; NOTE: Tramadol overdose also carries high seizure & Serotonin Syndrome risk!',
  },
  'polysubstance overdose': {
    englishMeaning: 'Concurrent overdose of multiple agents obscuring textbook toxidromes and raising reversal hazards',
    clinicalNote: 'Explains why Flumazenil is dangerous in unknown coma (unmasks co-ingested TCA/Tramadol seizures!) and why Benzodiazepine + Opioid co-ingestion causes lethal apnea — mandate ECG (QRS/QTc), RBS, VBG, and acetaminophen/salicylate screening in intentional overdoses!',
  },
  renarcotization: {
    englishMeaning: 'Abrupt return of coma & apnea when short-acting Naloxone or Flumazenil wears off before the toxin',
    clinicalNote: 'Classic ER discharge trap: Naloxone (30–90 min) and Flumazenil (45–60 min) outlast neither Methadone/long-acting opioids nor Diazepam — ALWAYS observe patients for recurring CNS/respiratory depression (and consider repeat dosing or Naloxone infusion)!',
  },
  rass: {
    englishMeaning: 'Structured 10-point (+4 to −5) agitation and sedation scale guiding IV sedative titration',
    clinicalNote: 'Essential in severe Delirium Tremens, intubated alcohol withdrawal, and acute ER agitation when CIWA-Ar cannot be scored — titrate escalating IV Benzodiazepines toward calm light sedation (typically RASS 0 to −1/−2) without oversedation!',
  },
  'ciwa-ar': {
    englishMeaning: 'Validated 10-item (0–67) severity scale guiding Symptom-Triggered Alcohol Withdrawal therapy',
    clinicalNote: 'Score < 8–10: mild/observe; ≥ 8–10: administer Benzodiazepine; ≥ 15–20: severe withdrawal with high seizure/DT risk (escalate IV Diazepam & evaluate for ICU). Requires an interactive patient — switch to fixed-schedule/front-loading or RASS if non-verbal!',
  },
  'delirium tremens': {
    englishMeaning: 'Lethal late stage of alcohol withdrawal (48–96h): global confusion, hallucinations & autonomic storm',
    clinicalNote: 'Medical ICU emergency (untreated mortality up to 35%): treat immediately with aggressive escalating IV Benzodiazepines, high-dose IV Thiamine BEFORE/WITH glucose (never delay lifesaving dextrose for hypoglycemia!), fluids/Mg2+/K+, and IV Phenobarbital if refractory — NEVER use Haloperidol as monotherapy!',
  },
  'alcohol withdrawal syndrome': {
    englishMeaning: 'Time-dependent rebound GABA-drop / NMDA-surge syndrome after stopping chronic heavy alcohol',
    clinicalNote: 'Classic timeline: 6–12h mild autonomic tremor/anxiety -> 12–24h Alcoholic Hallucinosis -> 12–48h Withdrawal Seizures -> 48–96h Delirium Tremens! Treat with Benzodiazepines (CIWA-Ar guided) plus IV Thiamine, Mg2+, K+, and folate.',
  },
  'alcoholic hallucinosis': {
    englishMeaning: 'Vivid visual/auditory/tactile hallucinations (12–24h post-drink) with CLEAR sensorium & stable vitals',
    clinicalNote: 'Crucial distinction from Delirium Tremens: patients remain oriented with relatively normal vitals (no global confusion or severe autonomic storm) — still requires Benzodiazepines and monitoring because progression to DT can occur!',
  },
  'korsakoff syndrome': {
    englishMeaning: 'Chronic, often permanent amnestic-confabulatory sequela of untreated Wernicke Encephalopathy',
    clinicalNote: 'Characterized by profound anterograde/retrograde amnesia and confabulation despite intact alertness; prevented ONLY by early aggressive high-dose IV Thiamine (500 mg IV TID × 3d for suspected Wernicke) before/with glucose!',
  },
  confabulation: {
    englishMeaning: 'Involuntary invention of plausible false memories to bridge severe amnesia (not deliberate lying)',
    clinicalNote: 'Classic cognitive hallmark of Korsakoff Syndrome following inadequately treated Wernicke Encephalopathy from chronic Thiamine (Vitamin B1) deficiency.',
  },
  ophthalmoplegia: {
    englishMeaning: 'Paralysis of extraocular eye muscles (classically bilateral CN VI / gaze palsy in Wernicke)',
    clinicalNote: 'Classic ocular pillar of Wernicke Encephalopathy (remember the full triad appears in < 20% of cases — treat empirically with high-dose IV Thiamine!); also seen in botulism, brainstem stroke, and myasthenia gravis.',
  },
  nystagmus: {
    englishMeaning: 'Involuntary rhythmic eye oscillations indicating Wernicke, toxin exposure, or vestibular/central pathology',
    clinicalNote: 'High-yield ER neuro sign: earliest ocular clue in Wernicke Encephalopathy; classic marker of ethanol, sedative, Phenytoin, Ketamine, and Lithium toxicity; and a core pillar of the HINTS exam (direction-changing or vertical nystagmus = central posterior stroke!).',
  },
  ataxia: {
    englishMeaning: 'Loss of smooth motor coordination and wide-based unstable gait from cerebellar/vestibular dysfunction',
    clinicalNote: 'Prominent in Wernicke Encephalopathy, acute ethanol/benzodiazepine/phenytoin/lithium intoxication, and posterior-circulation stroke — assess gait, ocular signs, and mental status promptly.',
  },
  cows: {
    englishMeaning: 'Validated 11-item (0–48) clinician-administered score grading objective Opioid Withdrawal severity',
    clinicalNote: 'Stratifies withdrawal as mild (5–12), moderate (13–24), moderately severe (25–36), or severe (> 36); guides symptomatic relief and confirms sufficient withdrawal (COWS ≥ 8–12) BEFORE initiating Buprenorphine to prevent Precipitated Withdrawal!',
  },
  'opioid withdrawal': {
    englishMeaning: 'Severe dysphoric autonomic & GI withdrawal syndrome after stopping opioids or Tramadol',
    clinicalNote: 'Presents with rhinorrhea, lacrimation, yawning, mydriasis, piloerection, myalgias, vomiting/diarrhea, and tachycardia; rarely directly fatal in healthy adults (watch severe dehydration/electrolytes!), while Tramadol withdrawal uniquely adds SSRI/SNRI-like agitation/mood/seizure risks!',
  },
  'precipitated withdrawal': {
    englishMeaning: 'Sudden agonizing opioid withdrawal provoked by Naloxone overshoot or premature Buprenorphine',
    clinicalNote: 'Occurs when high-affinity antagonists/partial agonists abruptly displace full-agonist opioids (especially long-acting Methadone) from mu-receptors -> prevent by gently titrating Naloxone solely for ventilation and confirming COWS ≥ 8–12 before Buprenorphine!',
  },
  'kindling phenomenon': {
    englishMeaning: 'Cumulative CNS sensitization making each subsequent alcohol/sedative withdrawal more severe',
    clinicalNote: 'Repeated inadequately treated withdrawal episodes progressively lower the threshold for generalized Withdrawal Seizures and Delirium Tremens — a prior history of seizures or DT automatically classifies a patient as high-risk!',
  },
  'symptom-triggered therapy': {
    englishMeaning: 'Evidence-based Benzodiazepine administration triggered by objective CIWA-Ar scores (≥ 8–10)',
    clinicalNote: 'Reduces total sedative exposure, oversedation, and length of stay compared to rigid fixed schedules; requires reliable serial nursing scoring (use IV front-loading or fixed-schedule + PRN in severe DT or non-communicative patients).',
  },
  'benzodiazepine-refractory withdrawal': {
    englishMeaning: 'Severe withdrawal/DT persisting despite escalating Benzodiazepines (> 40 mg Diazepam/hr — BAP 2026)',
    clinicalNote: 'Mandates immediate ICU escalation with adjunctive IV Phenobarbital (hospital ICU/NICU stock only in Egypt — NEVER inject IM-only Sominaletta IV!), Propofol (mechanically ventilated ICU patients ONLY), or Dexmedetomidine (ICU autonomic adjunct only — does NOT prevent seizures!), while excluding mimics (SDH, sepsis, meningitis, HE)!',
  },
  'alcoholic ketoacidosis': {
    englishMeaning: 'High-anion-gap ketoacidosis after alcohol binge + starvation/vomiting with low-to-normal glucose',
    clinicalNote: 'Dominated by Beta-Hydroxybutyrate (urine nitroprusside ketones may look deceptively mild!): treat with IV Thiamine FIRST, then Dextrose-containing isotonic saline (D5NS) + K+/Mg2+ (usually NO insulin needed, and ALWAYS exclude Methanol/EG)!',
  },
  'sedative-hypnotic withdrawal': {
    englishMeaning: 'Life-threatening GABAergic withdrawal after abrupt cessation of chronic benzodiazepines or barbiturates',
    clinicalNote: 'Mirrors severe alcohol withdrawal (tremor, anxiety, perceptual distortion, seizures, delirium), with notoriously delayed onset up to 5–10 days for long-acting agents (Diazepam) -> manage with controlled long-acting Benzodiazepine stabilization/cross-taper!',
  },
  'withdrawal seizure': {
    englishMeaning: 'Brief generalized tonic-clonic seizures (6–48h post-cessation) signaling high risk of progression to DT',
    clinicalNote: 'Treat acutely with IV Benzodiazepines (and Phenobarbital if refractory) — DO NOT rely on Phenytoin (ineffective for alcohol withdrawal seizures!). Obtain Head CT if first-ever seizure, focal features, head trauma, or prolonged post-ictal state!',
  },
  'cross-tolerance': {
    englishMeaning: 'Shared GABA-A pharmacodynamic action enabling Benzodiazepines to safely substitute for alcohol',
    clinicalNote: 'Explains both why long-acting Benzodiazepines prevent alcohol withdrawal seizures/DT AND why severely alcohol-dependent patients frequently require markedly higher escalating Benzodiazepine doses than usual.',
  },
  pawss: {
    englishMeaning: 'Validated bedside risk tool identifying patients at high risk for severe Alcohol Withdrawal / DT',
    clinicalNote: 'A PAWSS score ≥ 4 strongly predicts complicated withdrawal (seizures or Delirium Tremens), guiding proactive admission, close telemetry/CIWA-Ar monitoring, and early Benzodiazepine/Thiamine prophylaxis.',
  },
  piloerection: {
    englishMeaning: 'Involuntary sympathetic erection of skin hairs ("goosebumps") confirming objective opioid withdrawal',
    clinicalNote: 'High-specificity objective item on the COWS scale (assessed by palpating the forearm) that cannot be feigned and confirms genuine autonomic Opioid Withdrawal.',
  },
  'autonomic instability': {
    englishMeaning: 'Wild surges or instability in HR, BP, temperature, and sweating signaling high-mortality states',
    clinicalNote: 'Defines life-threatening Delirium Tremens (separating it from Alcoholic Hallucinosis), severe Sedative Withdrawal, Serotonin Syndrome, and NMS — mandates ICU monitoring and aggressive etiology-targeted stabilization.',
  },
  'serotonin syndrome': {
    englishMeaning: 'Acute serotonergic toxicity characterized by inducible/spontaneous CLONUS, hyperreflexia, fever & agitation',
    clinicalNote: 'Frequent ER hazard with Tramadol, SSRI/SNRI, MAOI, or Linezolid combinations (Hunter criteria): distinguished from Anticholinergic toxicity (dry, normal reflexes) and NMS (lead-pipe rigidity, bradyreflexia) by CLONUS -> stop triggers, give IV Benzodiazepines & active cooling!',
  },
  'neuroleptic malignant syndrome': {
    englishMeaning: 'Idiosyncratic dopaminergic blockade: lead-pipe muscular rigidity, severe hyperthermia, delirium & sky-high CK',
    clinicalNote: 'Triggered by antipsychotics (Haloperidol) or abrupt dopaminergic withdrawal; unlike Serotonin Syndrome, evolves over days with diffuse lead-pipe rigidity & hyporeflexia -> stop trigger immediately, aggressively cool, hydrate for rhabdomyolysis, give Benzodiazepines (plus Dantrolene/Bromocriptine in severe ICU cases)!',
  },
  clonus: {
    englishMeaning: 'Sustained rhythmic involuntary muscle contractions (ankle/ocular) upon brisk stretch or spontaneously',
    clinicalNote: 'Single most specific physical exam finding in the Hunter Toxicity Criteria confirming Serotonin Syndrome (e.g., Tramadol/SSRI toxicity) and separating it from NMS, Anticholinergic Toxidrome, and Alcohol Withdrawal!',
  },
  rhabdomyolysis: {
    englishMeaning: 'Rapid skeletal muscle breakdown flooding circulation with Myoglobin, CK, and lethal Potassium',
    clinicalNote: 'Classic complication of high-voltage electrical injury, crush, compartment syndrome, NMS, prolonged immobilization, or statins -> aggressive isotonic IV crystalloids targeting UOP 1–2 mL/kg/hr (100–200 mL/hr) + serial K+/ECG/CK monitoring (NO routine NaHCO3 or Mannitol)!',
  },
  myoglobinuria: {
    englishMeaning: 'Muscle-derived dark urine with dipstick blood-positive yet RBC-negative microscopy in Rhabdomyolysis',
    clinicalNote: 'Direct tubular nephrotoxin causing pigment-induced Acute Tubular Necrosis (differentiated from Hemoglobinuria in G6PD/AHTR by elevated CK and clear plasma) — initiate vigorous isotonic IV crystalloids targeting clear urine output at 1–2 mL/kg/hr!',
  },
  ck: {
    englishMeaning: 'Skeletal-muscle breakdown enzyme diagnosing and trending Rhabdomyolysis (> 1,000 U/L)',
    clinicalNote: 'Levels > 5,000–10,000 U/L strongly predict pigment-induced AKI; peaks 24–72 hours post-injury — trend serially alongside K+, Cr, and urine output in electrical burns, crush trauma, compartment syndrome, NMS, and statin myopathy!',
  },
  'acute tubular necrosis': {
    englishMeaning: 'Intrinsic renal tubular epithelial injury from prolonged ischemia, myoglobin/hemoglobin pigment, or oxalate crystals',
    clinicalNote: 'Primary renal injury pathway in Rhabdomyolysis (electrical injury), Ethylene Glycol oxalate crystalluria, AHTR hemoglobinuria, and shock — prevented by early vigorous isotonic volume resuscitation and rapid toxin clearance!',
  },
  fasciotomy: {
    englishMeaning: 'Emergent operative incision of tight fascial compartments restoring limb capillary perfusion',
    clinicalNote: 'Only definitive limb-saving procedure for Acute Compartment Syndrome (classic after high-voltage electrical injury or reperfusion) — activate surgery immediately on clinical pain/passive-stretch/tense-compartment signs WITHOUT waiting for pulselessness!',
  },
  'lichtenberg figures': {
    englishMeaning: 'Transient feathery erythematous branching skin pattern pathognomonic for Lightning Strike',
    clinicalNote: 'Not true thermal burns (caused by superficial electron showering); fade spontaneously within 24–48h without scarring — immediately confirm lightning mechanism and mandate cardiac, neuro, tympanic membrane, and ocular exams!',
  },
  'reverse triage': {
    englishMeaning: 'Lightning mass-casualty rule prioritizing pulseless/apneic victims FIRST rather than expectant black-tagging',
    clinicalNote: 'Unlike conventional trauma triage, lightning causes sudden primary medullary respiratory arrest/asystole in otherwise healthy hearts -> immediate CPR and ventilation yield remarkably high neurologically intact survival!',
  },
  keraunoparalysis: {
    englishMeaning: 'Reversible catecholamine-induced vasospastic paralysis (cool, pale, pulseless limbs) post-lightning',
    clinicalNote: 'Typically resolves spontaneously within hours as vasospasm relaxes — recognize this lightning-specific phenomenon to avoid premature assumption of permanent cord transection, while still ruling out spinal trauma and compartment syndrome!',
  },
  'high-voltage electrical injury': {
    englishMeaning: 'Electrical exposure ≥ 1,000 V producing severe deep thermal myonecrosis, rhabdomyolysis & blast trauma',
    clinicalNote: 'Classic "iceberg effect" with tiny entry/exit burns hiding catastrophic deep muscle/vascular necrosis -> mandate trauma/C-spine clearance, 24h ECG telemetry, serial CK/K+/urine myoglobin, aggressive isotonic fluids (target UOP 1–2 mL/kg/hr; do NOT rely on surface TBSA Parkland!), and vigilant compartment checks!',
  },
  'low-voltage electrical injury': {
    englishMeaning: 'Domestic electrical contact (< 1,000 V, e.g., 220V AC household supply)',
    clinicalNote: 'Can still trigger immediate VF arrest or tetanic "no-let-go" grip; however, asymptomatic non-pregnant adults with normal initial ECG, no LOC, no wet/transthoracic high-risk features, and minimal burns rarely require 24h inpatient telemetry (watch pediatric oral commissure burns!).',
  },
  'iceberg effect': {
    englishMeaning: 'Hidden extensive deep myonecrosis beneath deceptively minor surface electrical entry/exit burns',
    clinicalNote: 'Because surface TBSA massively underestimates true tissue destruction in high-voltage injury, NEVER restrict fluid resuscitation to standard Parkland TBSA estimates — titrate isotonic crystalloids directly to UOP 1–2 mL/kg/hr and monitor closely for Compartment Syndrome!',
  },
  'tetanic contraction': {
    englishMeaning: 'Sustained flexor-dominant muscle spasm from 50–60 Hz AC freezing the hand onto a live conductor',
    clinicalNote: 'Explains why household Alternating Current is ~3× more lethal than Direct Current at equal voltage: prolongs electrical contact, drives deeper burns, respiratory muscle paralysis, VF, and forceful posterior shoulder dislocation or vertebral fractures!',
  },
  'oral commissure burn': {
    englishMeaning: 'Toddler mouth-cord electrical burn complicated by catastrophic delayed labial artery bleed at days 5–14',
    clinicalNote: 'When the charred lip eschar sloughs 5–14 days post-injury, brisk arterial hemorrhage from the labial artery can erupt — ALWAYS educate parents on immediate thumb-index lip-pinch compression and urgent ER return, plus plastic/ENT follow-up for microstomia!',
  },
  'swiss staging': {
    englishMeaning: '4-stage clinical hypothermia classification (HT I–IV) guiding rewarming intensity and ECMO triage',
    clinicalNote: 'HT I (35–32°C): conscious, shivering -> passive/active external warming; HT II (32–28°C): impaired consciousness, NO shivering -> gentle handling + active external/minimally invasive warming; HT III (28–24°C): unconscious, vitals present -> active internal warming; HT IV (< 24°C): cardiac arrest -> prolonged CPR + VA-ECMO!',
  },
  'core temperature': {
    englishMeaning: 'True deep internal temperature required for hypothermia staging (< 35°C); standard thermometers fail',
    clinicalNote: 'Standard oral/axillary/IR thermometers lose accuracy below ~35°C! Gold standard is a low-reading distal esophageal probe (intubated) or epitympanic thermistor; bladder and rectal probes lag significantly behind rapid core rewarming.',
  },
  'osborn wave': {
    englishMeaning: 'Positive dome-shaped deflection ("camel-hump") at the J-point on ECG in hypothermia (< 32°C)',
    clinicalNote: 'Amplitude correlates inversely with core temperature and resolves completely with rewarming (seen alongside sinus bradycardia and prolonged PR/QRS/QT intervals) — distinguish carefully from acute STEMI!',
  },
  afterdrop: {
    englishMeaning: 'Paradoxical drop in core temperature as peripheral vasodilation flushes cold limb blood centrally',
    clinicalNote: 'Can precipitate sudden ventricular fibrillation during rewarming of severe hypothermia (< 30°C) — prevent by keeping the patient strictly horizontal, handling gently, and applying active external heat to the TRUNK FIRST (never warming cold limbs first)!',
  },
  'rewarming shock': {
    englishMeaning: 'Abrupt severe hypotension during rewarming as peripheral vasodilation unmasks cold-diuresis hypovolemia',
    clinicalNote: 'Treat proactively with generous WARMED (40–42°C) isotonic IV crystalloid resuscitation alongside gentle trunk-first rewarming and low-dose vasopressor support if hypotension persists.',
  },
  'active external rewarming': {
    englishMeaning: 'External warming via dry insulation (passive, shivering-dependent) and forced-air/trunk heat packs (active)',
    clinicalNote: 'Passive rewarming works only in mild shivering hypothermia (HT I); active external rewarming (forced-air blankets, insulated trunk heat packs) is essential in HT II+ — ALWAYS warm the TRUNK first to minimize Afterdrop and avoid thermal skin burns!',
  },
  'active internal rewarming': {
    englishMeaning: 'Direct core warming using 40–42°C IV crystalloids, heated humidified O2, cavitary lavage, or VA-ECMO',
    clinicalNote: 'Mandatory for moderate-to-severe (HT III–IV / < 28–30°C) or hemodynamically unstable hypothermia; warmed 40–42°C IV crystalloids and pleural/peritoneal lavage bridge patients when VA-ECMO/ECLS (the gold standard for arrest) is unavailable!',
  },
  ecmo: {
    englishMeaning: 'Temporary extracorporeal cardiopulmonary bypass supporting circulation, oxygenation & rapid rewarming',
    clinicalNote: 'Gold-standard salvage therapy for hypothermic cardiac arrest (HT IV — achieves 4–10°C/hr core rewarming with full perfusion) AND refractory toxic cardiogenic shock (massive CCB/BB/TCA overdose failing HIET & vasopressors)!',
  },
  'cold diuresis': {
    englishMeaning: 'Excessive urinary fluid loss during hypothermia caused by central shunting and tubular ADH blunting',
    clinicalNote: 'Leaves severely hypothermic patients profoundly volume-depleted despite cool vasoconstricted skin — anticipate and aggressively replace volume with warmed (40–42°C) isotonic IV fluids during rewarming to prevent Rewarming Shock!',
  },
  'hypothermic cardiac arrest': {
    englishMeaning: 'Cardiac arrest below 28–30°C with neuroprotection ("nobody is dead until warm and dead")',
    clinicalNote: 'CRITICAL AHA/ERC 2025 MODIFICATIONS: check pulse/breathing up to 60 seconds; BELOW 30°C -> ERC allows up to 3 shocks & 1 Epinephrine dose (unless imminent ECPR) while AHA/WMS support 1 early shock & withhold Epinephrine, and both defer Amiodarone until ≥ 30°C; AT 30–35°C -> DOUBLE Epinephrine intervals to 6–10 min; sustain CPR & VA-ECMO until rewarmed (use HOPE Score, not isolated K+ > 7)!',
  },
  'rescue collapse': {
    englishMeaning: 'Abrupt VF or circulatory arrest triggered during extrication, vertical lifting, or jostling below 28–30°C',
    clinicalNote: 'Severely hypothermic myocardium is exquisitely irritable — prevent Rescue Collapse by maintaining STRICT horizontal positioning, gentle minimal handling, and avoiding unnecessary rough airway/central-line irritation until core warming progresses!',
  },
  'hope score': {
    englishMeaning: 'Validated multivariate survival probability calculator guiding VA-ECMO triage in hypothermic arrest',
    clinicalNote: 'Integrates age, sex, asphyxia mechanism, CPR duration, serum K+, and core temp (replacing rigid single-K+ cutoffs alone); predicted survival ≥ 10% supports ECLS rewarming (note: K+ > 12 mmol/L generally reflects irreversible asphyxial cell lysis).',
  },
  frostbite: {
    englishMeaning: 'Freezing injury of extremities/acral tissue forming intracellular ice crystals and microvascular thrombosis',
    clinicalNote: 'Rewarm rapidly ONLY when zero refreezing risk exists by immersing in a circulating 37–39°C water bath for 15–30 min with parenteral analgesia (add Ibuprofen & tetanus prophylaxis; NEVER rub skin, NEVER use dry radiant heat, NEVER thaw if refreezing may occur!).',
  },
  // --- ER Group 3 Additions (rx-169 .. rx-177, 144 terms) ---
  'open fracture': {
    englishMeaning: 'Fracture with skin/mucosal breach exposing bone/hematoma to bacterial contamination',
    clinicalNote: 'Any skin break overlying a fracture is an orthopedic emergency: administer IV antibiotics within 1 hour (Cefazolin for Gustilo I–II; add Gram-negative/anaerobic coverage for Type III/soil), update tetanus (Td ± TIG), cover with sterile saline-moistened gauze, splint, and obtain urgent orthopedic debridement!',
  },
  'gustilo-anderson': {
    englishMeaning: 'Standard open-fracture grading (Types I–IIIC) guiding antibiotic spectrum and limb-salvage urgency',
    clinicalNote: 'Types I (< 1 cm) & II (1–10 cm, minimal stripping) receive IV Cefazolin; Type III (> 10 cm, high-energy/contamination: IIIA adequate coverage, IIIB exposed bone requiring flap, IIIC arterial injury needing repair) requires added Gram-negative coverage (plus anaerobic coverage for soil/farm injuries)!',
  },
  'delta pressure': {
    englishMeaning: 'Compartment perfusion gradient (DBP minus measured intracompartmental pressure; ΔP ≤ 30 mmHg = Fasciotomy)',
    clinicalNote: 'Gold-standard objective criterion in obtunded or equivocal Acute Compartment Syndrome patients: ΔP = Diastolic BP − Compartment Pressure. ΔP ≤ 30 mmHg mandates emergent Fasciotomy (never delay OR waiting for a pressure monitor when clinical signs are overt!).',
  },
  '6 ps': {
    englishMeaning: 'Classic Acute Compartment Syndrome / limb ischemia mnemonic (Pain & Pressure are early; Pulselessness is LATE)',
    clinicalNote: 'CRITICAL ER TRAP: Only Pain (out of proportion / on passive stretch) and Pressure (rock-hard tense compartment) appear early; Paresthesia, Pallor, Paralysis, and Pulselessness are LATE signs of irreversible myonecrosis — NEVER wait for a lost pulse before calling for Fasciotomy!',
  },
  'passive stretch pain': {
    englishMeaning: 'Earliest, most sensitive bedside physical sign of Acute Compartment Syndrome',
    clinicalNote: 'Gentle passive extension of toes or fingers stretches ischemic intracompartmental muscles and provokes excruciating pain -> immediately remove/bivalve all casts and dressings down to skin, keep limb at HEART level (do NOT elevate!), and activate emergent orthopedic Fasciotomy!',
  },
  'volkmann contracture': {
    englishMeaning: 'Irreversible fibrotic claw deformity of forearm/hand or foot after missed Acute Compartment Syndrome',
    clinicalNote: 'Classic devastating sequela of delayed Fasciotomy (especially pediatric supracondylar humerus or tibial fractures): necrotic flexor muscles fibrose and shorten into a fixed nonfunctional contracture — preventable ONLY by early recognition and decompression within 4–6 hours!',
  },
  'external fixation': {
    englishMeaning: 'External pin-and-bar bone stabilization avoiding hardware placement inside contaminated open-fracture zones',
    clinicalNote: 'Cornerstone of Damage Control Orthopedics and severe Gustilo Type III open fractures, vascular injuries, or post-fasciotomy limbs — stabilizes bone and soft tissues while preserving open wound access for serial debridement and dressings.',
  },
  'open reduction internal fixation': {
    englishMeaning: 'Definitive surgical fracture alignment using internal plates, screws, or rods',
    clinicalNote: 'Performed definitively in open fractures only after thorough irrigation/debridement and adequate soft-tissue coverage; staged behind temporary External Fixation when severe contamination or swelling exists.',
  },
  'neurovascular compromise': {
    englishMeaning: 'Acute distal pulse, capillary refill, motor, or sensory deficit threatening limb viability',
    clinicalNote: 'Mandatory ER medico-legal rule: examine and document distal neurovascular status BEFORE and AFTER every reduction or splint! Absent pulse or acute nerve palsy requires immediate gentle inline realignment and emergent orthopedic/vascular activation.',
  },
  'fat embolism syndrome': {
    englishMeaning: 'Classic triad of hypoxemia/ARDS, encephalopathy, and axillary/conjunctival petechiae 24–72h post long-bone fracture',
    clinicalNote: 'Most common after femur, tibia, or pelvic fractures; management is supportive ICU oxygenation/ventilation (no proven role for steroids or heparin) and best prevented by early operative fracture stabilization.',
  },
  osteomyelitis: {
    englishMeaning: 'Deep bone and marrow infection — primary chronic hazard of delayed open-fracture antibiotics or inadequate debridement',
    clinicalNote: 'Delaying initial IV antibiotics beyond 1–3 hours in open fractures markedly raises post-traumatic osteomyelitis risk (S. aureus/MRSA, Gram-negatives, Pseudomonas); requires prolonged targeted antibiotics and often surgical debridement.',
  },
  'farmyard contamination': {
    englishMeaning: 'Soil, agricultural, or water wound contamination automatically upgrading open fractures to high-risk Gustilo III',
    clinicalNote: 'Soil/farm injuries carry lethal Clostridium/anaerobic risk (add Metronidazole, Pip-Tazo, or high-dose Penicillin + aggressive tetanus prophylaxis); fresh water mandates Aeromonas coverage and saltwater mandates Vibrio coverage!',
  },
  bivalving: {
    englishMeaning: 'Splitting a circumferential cast bilaterally AND cutting all underlying cotton padding completely down to bare skin',
    clinicalNote: 'Immediate first bedside action in any casted limb with escalating pain or suspected Compartment Syndrome: splitting cast plus Webril padding drops intracompartmental pressure by up to 65–85% while keeping the limb strictly at heart level!',
  },
  'crush syndrome': {
    englishMeaning: 'Reperfusion catastrophe upon releasing a compressed limb: abrupt lethal hyperkalemia, third-space shock & AKI',
    clinicalNote: 'Victim may appear stable while trapped, then arrest minutes after extrication as K+, myoglobin, phosphate, and lactic acid flood central circulation -> start aggressive isotonic potassium-free IV crystalloids BEFORE extrication when feasible and have ECG + hyperkalemia kit ready!',
  },
  'pigment nephropathy': {
    englishMeaning: 'Acute tubular kidney injury from myoglobin/hemoglobin vasoconstriction, pigmented cast obstruction & iron free radicals',
    clinicalNote: 'Primary driver of AKI in Rhabdomyolysis (and intravascular hemolysis): prevented by early vigorous isotonic IV crystalloids targeting UOP 100–200 mL/hr (1–2 mL/kg/hr); EAST guidelines recommend AGAINST routine Sodium Bicarbonate or Mannitol!',
  },
  'metastatic calcification': {
    englishMeaning: 'Calcium-phosphate sequestration into damaged muscle causing early hypocalcemia and delayed recovery-phase hypercalcemia',
    clinicalNote: 'CRITICAL RHABDOMYOLYSIS RULE: NEVER give IV Calcium for asymptomatic hypocalcemia — exogenous calcium worsens muscle calcification and fuels severe Rebound Hypercalcemia during the diuretic recovery phase (reserve IV Calcium strictly for hyperkalemic ECG changes, tetany, or seizures!).',
  },
  'mcmahon score': {
    englishMeaning: 'Admission risk score (age, sex, etiology, initial Cr, Ca2+, PO4, HCO3, CK > 40,000) predicting RRT/death in Rhabdomyolysis',
    clinicalNote: 'Score < 5 predicts very low (< 3%) risk of renal replacement therapy or death; score ≥ 6 identifies high-risk rhabdomyolysis requiring aggressive inpatient/ICU hydration and close electrolyte/renal surveillance.',
  },
  hyperphosphatemia: {
    englishMeaning: 'Acute phosphate surge from myocyte/tumor lysis, CKD, or phosphate enemas precipitating hypocalcemia & calcium-phosphate deposition',
    clinicalNote: 'Classic electrolyte companion of severe Rhabdomyolysis and Tumor Lysis Syndrome (and pediatric sodium-phosphate enema toxicity); chelates serum calcium (driving hypocalcemia/metastatic calcification) and contributes to crystal AKI -> hydrate aggressively and monitor Ca2+/K+/Cr.',
  },
  hyperuricemia: {
    englishMeaning: 'Elevated serum uric acid from cellular purine lysis (Rhabdomyolysis / TLS) or chronic gout',
    clinicalNote: 'Promotes acidic intratubular crystal sludging in severe rhabdomyolysis/TLS (treat via high-flow hydration ± TLS urate-lowering agents); in outpatient gout (ACR 2020), do NOT initiate urate-lowering therapy for Asymptomatic Hyperuricemia!',
  },
  'third-spacing': {
    englishMeaning: 'Large-volume plasma sequestration into damaged muscle or interstitial tissues causing profound intravascular depletion',
    clinicalNote: 'Injured muscle compartments in severe Rhabdomyolysis/Crush Syndrome can sequester 4–12 L of fluid, driving hypovolemic shock, AKI, and Acute Compartment Syndrome — demands vigorous early isotonic volume resuscitation with cardiopulmonary reassessment.',
  },
  'dipstick-microscopy discordance': {
    englishMeaning: 'Pathognomonic urinalysis clue: 3+–4+ dipstick blood (heme) yet < 3–5 RBCs/HPF on microscopy',
    clinicalNote: 'Immediately narrows dark urine to Pigmenturia — either Myoglobinuria (Rhabdomyolysis: clear serum, high CK) or Hemoglobinuria (intravascular hemolysis: pink serum, low haptoglobin) — rather than true hematuria!',
  },
  'statin-induced myopathy': {
    englishMeaning: 'Muscle injury from statins (amplified by macrolides, azoles, fibrates, CKD, or hypothyroidism) up to overt Rhabdomyolysis',
    clinicalNote: 'Hold the statin immediately when CK exceeds 5–10× ULN or severe myalgias/dark urine occur; screen for interacting CYP3A4 inhibitors (Clarithromycin, Azoles) or concomitant hypothyroidism and initiate isotonic hydration if rhabdomyolysis is present.',
  },
  uop: {
    englishMeaning: 'Hourly urine output tracking renal perfusion & resuscitation adequacy (≥ 0.5 mL/kg/hr general; 100–200 mL/hr in Rhabdomyolysis)',
    clinicalNote: 'Primary bedside resuscitation endpoint in Rhabdomyolysis (target 1–2 mL/kg/hr or 100–200 mL/hr until urine clears and CK trends down); closely monitor lung exam/oxygenation to avoid pulmonary edema in elderly, CHF, or oliguric/anuric AKI patients!',
  },
  aacg: {
    englishMeaning: 'Sight-threatening sudden pupillary block spiking IOP > 40–60 mmHg (severe eye pain, halos, vomiting, steamy cornea, fixed mid-dilated pupil)',
    clinicalNote: 'Frequently misdiagnosed as migraine or gastroenteritis due to severe headache and vomiting! Start multi-agent IOP-lowering therapy immediately (Acetazolamide, topical Timolol, Brimonidine, topical steroid, Pilocarpine once ischemic iris recovers, ± IV Mannitol 20% if refractory) and call emergent ophthalmology for Laser Peripheral Iridotomy!',
  },
  iop: {
    englishMeaning: 'Internal globe pressure (normal 10–21 mmHg; spikes > 40–60 mmHg in AACG causing rapid optic nerve ischemia)',
    clinicalNote: 'Immediate reduction is sight-saving in AACG; ABSOLUTE CONTRAINDICATION: NEVER measure IOP, palpate the globe, or instill drops if Open Globe Injury/rupture is suspected!',
  },
  'mid-dilated fixed pupil': {
    englishMeaning: 'Classic 4–6 mm non-reactive pupil of AACG caused by high-IOP ischemic paralysis of the iris sphincter',
    clinicalNote: 'Key discriminator from anterior uveitis (small miotic pupil) and benign conjunctivitis (normal reactive pupil); note that Pilocarpine often fails to constrict an ischemic iris until systemic/topical aqueous suppressants first lower IOP below ~40–45 mmHg!',
  },
  'corneal edema': {
    englishMeaning: 'Hazy, steamy corneal opacity with rainbow halos around lights caused by extreme IOP driving fluid into the cornea',
    clinicalNote: 'Classic bedside clue to AACG; medical IOP lowering is required to clear corneal edema sufficiently so ophthalmology can visualize the iris and perform definitive Laser Peripheral Iridotomy.',
  },
  'laser peripheral iridotomy': {
    englishMeaning: 'Definitive laser micro-perforation in the peripheral iris eliminating pupillary block in AACG',
    clinicalNote: 'Performed urgently by ophthalmology once medical therapy lowers IOP and clears corneal edema; prophylactic LPI is also indicated in the contralateral fellow eye because bilateral narrow angles carry > 50% attack risk!',
  },
  'pupillary block': {
    englishMeaning: 'Primary mechanism of > 90% of AACG: trapped aqueous bows the iris forward in a shallow anterior chamber, sealing drainage',
    clinicalNote: 'Precipitated by dim lighting, mydriatic drops, systemic anticholinergics/sympathomimetics, or Topiramate — NEVER instill dilating drops in a red painful eye with a shallow anterior chamber!',
  },
  'ciliary flush': {
    englishMeaning: 'Deep violaceous perilimbal vascular ring signaling sight-threatening ocular pathology (AACG, uveitis, keratitis)',
    clinicalNote: 'Unlike diffuse superficial conjunctival injection in benign conjunctivitis, circumcorneal Ciliary Flush mandates urgent slit-lamp exam, IOP assessment (if globe intact), and ophthalmology evaluation.',
  },
  tonometry: {
    englishMeaning: 'Objective IOP measurement (Goldmann applanation, Tono-Pen, rebound) confirming AACG (> 40 mmHg) and tracking response',
    clinicalNote: 'When tonometry is unavailable in the ER, gentle bilateral closed-lid palpation detects a rock-hard globe in AACG — STRICTLY contraindicated if any trauma or Open Globe Injury is possible!',
  },
  crao: {
    englishMeaning: 'Acute ocular ischemic stroke causing sudden, painless, profound monocular vision loss with high near-term brain stroke risk',
    clinicalNote: 'AHA 2021 Scientific Statement mandates acute STROKE-CENTER triage: (1) immediately screen patients ≥ 50 yrs for Giant Cell Arteritis (ESR/CRP -> STAT steroids!), (2) complete urgent head CT/CTA and carotid/cardiac secondary stroke workup (IV thrombolysis within 4.5h is an individualized stroke-center decision only after neutral THEIA 2025 / TenCRAOS 2026 RCTs)!',
  },
  'cherry-red spot': {
    englishMeaning: 'Bright red foveal dot surrounded by pale edematous infarcted retina on fundoscopy in acute CRAO',
    clinicalNote: 'Pathognomonic when present (intact underlying choroidal circulation shining through thin fovea), though it may take several hours to evolve — NEVER rule out early CRAO if the cherry-red spot has not yet developed!',
  },
  rapd: {
    englishMeaning: 'Objective swinging-flashlight sign: both pupils paradoxically dilate when light moves from healthy eye to affected eye',
    clinicalNote: 'Confirms severe unilateral retinal (CRAO, massive detachment) or optic nerve (AION, optic neuritis) afferent pathway damage — never caused by cataracts or simple refractive error!',
  },
  'giant cell arteritis': {
    englishMeaning: 'Large-vessel granulomatous vasculitis (age ≥ 50 yrs) causing irreversible arteritic CRAO/AION unless treated STAT',
    clinicalNote: 'Screen EVERY CRAO/AION patient aged ≥ 50 with ESR, CRP, CBC/platelets, and jaw claudication/scalp tenderness inquiry -> give STAT high-dose IV Methylprednisolone (500–1,000 mg/day × 3d) BEFORE temporal artery biopsy to save the contralateral eye!',
  },
  'ocular massage': {
    englishMeaning: 'Historical CRAO maneuvers (intermittent digital pressure / paracentesis) lacking randomized benefit per AHA 2021',
    clinicalNote: 'AHA 2021 Scientific Statement emphasizes NO proven efficacy (and harm risk from paracentesis/delay): NEVER delay acute stroke-center referral, GCA screening/steroids, or IV thrombolysis assessment for ocular massage or paper-bag rebreathing!',
  },
  'amaurosis fugax': {
    englishMeaning: 'Transient painless monocular vision loss ("curtain coming down") signaling retinal microembolism / ocular TIA',
    clinicalNote: 'Carries substantial short-term risk of permanent CRAO and hemispheric ischemic stroke -> requires urgent stroke-unit/TIA workup (carotid imaging, ECG/telemetry, echo, antiplatelet strategy, and GCA screen if ≥ 50 yrs).',
  },
  'visual acuity': {
    englishMeaning: 'Quantitative eye-by-eye vision documentation (Snellen -> CF -> HM -> LP -> NLP) — the vital sign of ophthalmology',
    clinicalNote: 'Must be documented BEFORE instilling drops or examining any eye complaint (the ONLY exception is acute chemical eye burn, where immediate copious irrigation comes first!).',
  },
  'slit-lamp examination': {
    englishMeaning: 'Magnified anterior-chamber/corneal microscopy (slit-lamp) and retinal/optic-disc inspection (fundoscopy)',
    clinicalNote: 'Slit-lamp rapidly distinguishes shallow chamber/corneal edema (AACG) from cells/flare (uveitis) or corneal ulcer; fundoscopy identifies cherry-red spot, Hollenhorst plaques, and optic disc edema.',
  },
  aion: {
    englishMeaning: 'Acute infarction of the optic nerve head presenting with painless vision loss, RAPD & swollen optic disc',
    clinicalNote: 'Must urgently separate Arteritic AION (Giant Cell Arteritis in age ≥ 50 -> STAT IV Methylprednisolone to save fellow eye!) from Non-Arteritic AION (vascular risk factors).',
  },
  'hollenhorst plaque': {
    englishMeaning: 'Glistening yellow-orange cholesterol embolus at a retinal arteriole bifurcation confirming carotid/aortic atheroembolism',
    clinicalNote: 'Classic fundoscopic marker in CRAO and Amaurosis Fugax — mandates emergent carotid imaging (duplex/CTA) and secondary stroke prevention.',
  },
  'jaw claudication': {
    englishMeaning: 'Ischemic chewing fatigue/pain and scalp tenderness carrying > 90% specificity for Giant Cell Arteritis',
    clinicalNote: 'Strongly predicts positive temporal artery biopsy and imminent bilateral blindness in adults ≥ 50 yrs -> trigger immediate high-dose corticosteroid therapy without awaiting biopsy!',
  },
  'open globe injury': {
    englishMeaning: 'Full-thickness laceration/rupture of cornea or sclera — absolute contraindication to tonometry, palpation, or topical drops',
    clinicalNote: 'Clues include teardrop/peaked pupil, uveal prolapse, or positive Seidel sign -> place a rigid eye shield (NO pressure patch!), give IV antiemetics (prevent IOP spikes), analgesia, IV antibiotics, tetanus update, and emergent ophthalmology OR!',
  },
  'myasthenia gravis': {
    englishMeaning: 'Autoimmune neuromuscular junction disease causing fatigable ocular, bulbar, and limb weakness worsened by key drugs',
    clinicalNote: 'CRITICAL ER SAFETY CHECK: Never prescribe MG-exacerbating drugs — aminoglycosides (Gentamicin/Amikacin), fluoroquinolones (Ciprofloxacin/Levofloxacin), macrolides (Azithromycin), IV Magnesium Sulfate, beta-blockers, or Procainamide — as they can precipitate acute Myasthenic Crisis!',
  },
  'myasthenic crisis': {
    englishMeaning: 'Acute MG respiratory/bulbar failure requiring ICU airway protection plus rapid immunomodulation (IVIG or PLEX)',
    clinicalNote: 'Triggered by infection, surgery, steroid-initiation dip, or contraindicated drugs -> trend FVC/NIF (20/30/40 rule; SpO2 drops LATE!), consider brief early BiPAP ONLY if alert without hypercapnia/secretions (else intubate using 50%-reduced Rocuronium), start IVIG or PLEX, temporarily hold Pyridostigmine once intubated, and treat triggers with MG-safe antibiotics!',
  },
  'cholinergic crisis': {
    englishMeaning: 'Depolarizing NMJ weakness plus muscarinic DUMBELS excess (bronchorrhea, miosis, bradycardia) from Pyridostigmine overdose',
    clinicalNote: 'Can mimic Myasthenic Crisis clinically; airway/ventilation support ALWAYS comes first (do not waste time on historical Tensilon tests!), hold Pyridostigmine, and administer IV Atropine for severe bronchorrhea or symptomatic bradycardia.',
  },
  nif: {
    englishMeaning: 'Bedside manometer test of inspiratory diaphragmatic strength (normal more negative than −60 cmH2O; danger > −30 cmH2O)',
    clinicalNote: 'Core component of the 20/30/40 neuromuscular ventilation rule: NIF weaker (less negative) than −30 cmH2O — or a > 30% decline — predicts imminent respiratory arrest in GBS and Myasthenic Crisis long before SpO2 falls!',
  },
  fvc: {
    englishMeaning: 'Maximum exhaled lung volume trended q2–4h in GBS and Myasthenic Crisis (normal ~65 mL/kg; danger < 20 mL/kg)',
    clinicalNote: 'Pillar of the 20/30/40 rule: FVC < 20 mL/kg (or > 30% drop from baseline) mandates ICU transfer and elective intubation before hypercapnia or hypoxia erupts!',
  },
  '20/30/40 rule': {
    englishMeaning: 'Elective ICU intubation criteria in GBS & Myasthenic Crisis: FVC < 20 mL/kg, NIF weaker than −30 cmH2O, or MEP < 40 cmH2O',
    clinicalNote: 'Pulse oximetry and ABG stay deceptively NORMAL until abrupt respiratory arrest in neuromuscular weakness — act early on 20/30/40 thresholds, rapid > 30% drop, weak neck flexors, or bulbar failure!',
  },
  mep: {
    englishMeaning: 'Expiratory/cough muscle pressure metric (third pillar of 20/30/40 rule; MEP < 40 cmH2O signals weak cough & airway failure)',
    clinicalNote: 'Values < 40 cmH2O indicate inability to clear secretions and impending hypercapnic/aspiration failure in GBS and Myasthenic Crisis.',
  },
  'single-breath count': {
    englishMeaning: 'Rapid zero-equipment proxy for FVC: inhale deeply and count aloud at ~2/sec (< 20 correlates with FVC < 1.5 L / ICU risk)',
    clinicalNote: 'Indispensable ER bedside tool when spirometers or NIF manometers are unavailable — trend serially alongside neck-flexion strength and bulbar swallow safety in MG and GBS!',
  },
  plasmapheresis: {
    englishMeaning: 'Extracorporeal removal of circulating pathogenic autoantibodies (5 exchanges over 7–14d) — equal first-line to IVIG',
    clinicalNote: 'Co-first-line therapy with IVIG in Myasthenic Crisis (often favored slightly in rapid crisis or MuSK-MG) and severe GBS; requires central venous access — NEVER perform PLEX immediately AFTER IVIG as it washes out the infused immunoglobulin!',
  },
  'guillain-barré syndrome': {
    englishMeaning: 'Post-infectious immune polyradiculoneuropathy causing symmetric ascending flaccid paralysis, areflexia & respiratory risk',
    clinicalNote: 'Treat non-ambulatory or progressing GBS early with IVIG (0.4 g/kg/day × 5d) or PLEX plus ICU respiratory/autonomic monitoring (20/30/40 rule). CRITICAL NEVER-DOS: NEVER give corticosteroids (ineffective/harmful in GBS!) and NEVER use Succinylcholine for RSI (lethal hyperkalemic arrest)!',
  },
  aidp: {
    englishMeaning: 'Primary demyelinating form of Guillain-Barré Syndrome (~85–90%) alongside pure motor/sensory axonal subtypes (AMAN/AMSAN)',
    clinicalNote: 'AMAN/AMSAN frequently follow Campylobacter jejuni enteritis and carry slower recovery; all subtypes share identical emergent ER management (respiratory surveillance + early IVIG or PLEX).',
  },
  'albuminocytologic dissociation': {
    englishMeaning: 'Elevated CSF protein with normal WBC count (< 5–10/µL) classic for Guillain-Barré Syndrome',
    clinicalNote: 'CRITICAL ER PITFALL: CSF protein is NORMAL in up to 50% of GBS patients during week 1 — NEVER exclude GBS or delay IVIG/PLEX because of an early normal LP! Marked pleocytosis (> 50 WBCs) should prompt alternative diagnoses (HIV, Lyme, viral myelitis).',
  },
  'miller fisher syndrome': {
    englishMeaning: 'Anti-GQ1b GBS spectrum variant presenting with acute Ophthalmoplegia, Ataxia, and Areflexia',
    clinicalNote: 'Must distinguish emergently from Wernicke Encephalopathy (give IV Thiamine if any doubt!), Botulism, and brainstem stroke; monitor closely for overlap descending bulbar or respiratory weakness.',
  },
  areflexia: {
    englishMeaning: 'Absent or markedly diminished deep tendon reflexes — cornerstone bedside lower-motor-neuron sign of GBS',
    clinicalNote: 'Key clinical discriminator separating Guillain-Barré Syndrome from acute spinal cord compression/transverse myelitis (which typically exhibit upper-motor-neuron signs, sensory level, and sphincter loss requiring urgent spine MRI).',
  },
  'autonomic dysfunction': {
    englishMeaning: 'High-mortality GBS dysautonomia causing wild BP lability, sudden vagal bradycardia/asystole during suctioning, and ileus',
    clinicalNote: 'Affects up to 70% of ICU GBS patients: avoid long-acting antihypertensives for transient hypertensive spikes (risk of catastrophic rebound hypotension!), pre-oxygenate gently before suctioning, and keep Atropine/pacing immediately available.',
  },
  'bulbar weakness': {
    englishMeaning: 'Dysarthria, dysphagia, pooled secretions, and weak cough from CN IX/X/XII involvement — high aspiration & arrest risk',
    clinicalNote: 'Independent red-flag indication for strict NPO status, ICU admission, and early airway protection in Myasthenic Crisis, GBS, and Botulism — even before FVC drops below 20 mL/kg!',
  },
  ptosis: {
    englishMeaning: 'Upper eyelid droop — fatigable in MG (reversing ≥ 2 mm on 2-min Ice Pack Test) and an early sign of neurotoxic cobra bite/botulism',
    clinicalNote: 'Applying an ice pack over the closed ptotic eyelid for 2 minutes slows acetylcholinesterase and yields ≥ 2 mm lift in ~80–90% of MG (safe replacement for Tensilon); always inspect pupils (rule out CN III palsy/Horner) and assess bulbar/respiratory strength (MG, Botulism, neurotoxic snakebite)!',
  },
  diplopia: {
    englishMeaning: 'Binocular double vision (disappears covering either eye) indicating NMJ, extraocular muscle, or CN III/IV/VI pathology',
    clinicalNote: 'Key emergency differentials: Myasthenia Gravis (fatigable, normal pupils), Miller Fisher / Botulism / Wernicke (ophthalmoplegia), and painful pupil-involving CN III palsy (posterior communicating artery aneurysm -> STAT CTA!).',
  },
  'depolarizing neuromuscular blocker': {
    englishMeaning: 'Critical RSI paralytic divergence in neuromuscular crises: Succinylcholine is lethal in GBS; Rocuronium must be halved in MG',
    clinicalNote: 'In GBS (> 48–72h denervation), extrajunctional AChR upregulation makes Succinylcholine cause fatal hyperkalemic arrest -> NEVER use it! In Myasthenia Gravis, use a 50%-reduced non-depolarizing dose (Rocuronium ~0.5–0.6 mg/kg) due to exquisite sensitivity (or awake/induction-only intubation).',
  },
  egris: {
    englishMeaning: 'Admission 3-variable score (0–7: onset-to-admission days, facial/bulbar weakness, MRC sum) predicting week-1 intubation in GBS',
    clinicalNote: 'Score 0–2 = low risk (~4%); 3–4 = intermediate (~24%); 5–7 = high risk (> 65%) -> mandates immediate ICU admission and close respiratory monitoring!',
  },
  thymoma: {
    englishMeaning: 'Anterior mediastinal neoplasm found in 10–15% of Myasthenia Gravis patients (hyperplasia in ~65%)',
    clinicalNote: 'All newly diagnosed MG patients require Chest CT to screen for thymoma; surgical thymectomy is planned electively ONLY after acute crisis stabilization.',
  },
  'campylobacter jejuni': {
    englishMeaning: 'Most common preceding enteric pathogen triggering GBS (molecular mimicry with peripheral nerve gangliosides)',
    clinicalNote: 'Antecedent diarrhea 1–3 weeks before ascending weakness/areflexia strongly points to GBS (frequently associated with the more severe axonal AMAN variant).',
  },
  hypercalcemia: {
    englishMeaning: 'Elevated calcium (crisis > 14 mg/dL or acute symptomatic > 12 mg/dL) causing dehydration, AKI, delirium & short QT',
    clinicalNote: '90% stem from malignancy or primary hyperparathyroidism. ER priority order: (1) vigorous 0.9% NaCl volume repletion FIRST (200–300 mL/hr), (2) Calcitonin SC/IM for rapid 4–6h bridging, (3) IV Bisphosphonate (Zoledronic Acid 4 mg; Denosumab in severe CKD), (4) Steroids for lymphoma/granulomatous Vit-D excess. Do NOT give routine Furosemide unless volume overloaded!',
  },
  'corrected calcium': {
    englishMeaning: 'Total calcium adjusted for hypoalbuminemia: Measured Ca + 0.8 × (4.0 − Albumin g/dL)',
    clinicalNote: 'Essential in oncology, cirrhosis, and malnourished ER patients where hypoalbuminemia masks true severe Hypercalcemia; confirm with direct Ionized Calcium whenever acid-base derangements or critical illness coexist!',
  },
  pthrp: {
    englishMeaning: 'Tumor-secreted peptide mimicking PTH to drive severe bone resorption & hypercalcemia with suppressed intact PTH',
    clinicalNote: 'Accounts for ~80% of malignancy-associated hypercalcemia (squamous-cell lung/head-neck, renal, breast cancers); laboratory hallmark is high Ca2+ with low/suppressed intact PTH (< 20 pg/mL).',
  },
  'shortened qt': {
    englishMeaning: 'Shortened ST segment/QTc interval (< 350–360 ms) characteristic of severe Hypercalcemia',
    clinicalNote: 'Directly opposite to hypocalcemia-induced QT prolongation; extreme hypercalcemia (> 15 mg/dL) can additionally produce Osborn (J) waves, PR/QRS prolongation, AV block, and lethal arrhythmias.',
  },
  bisphosphonate: {
    englishMeaning: 'Definitive osteoclast inhibitors (IV Zoledronic Acid 4 mg oncology dose; Pamidronate unavailable in Egypt) lowering calcium over 2–4 days',
    clinicalNote: 'Because onset lags 24–48 hours, bridge early with IV Normal Saline + SC/IM Calcitonin; verify baseline creatinine (avoid Zoledronic Acid if CrCl < 30–35 — use Denosumab Xgeva 120 mg instead and monitor closely for severe post-dose hypocalcemia!).',
  },
  tachyphylaxis: {
    englishMeaning: 'Acute receptor downregulation blunting drug efficacy within days (classic with Calcitonin, H2-blockers & nitrates)',
    clinicalNote: 'Explains why Calcitonin (4 IU/kg SC/IM q12h) serves strictly as a rapid 48-hour bridge in Hypercalcemic Crisis while awaiting IV Bisphosphonate/Denosumab onset, and why H2-blockers lose chronic GERD efficacy.',
  },
  'primary hyperparathyroidism': {
    englishMeaning: 'Autonomous PTH excess (typically solitary parathyroid adenoma) — leading outpatient cause of Hypercalcemia',
    clinicalNote: 'Diagnosed by elevated serum calcium paired with elevated or inappropriately normal intact PTH (contrasting with suppressed PTH in malignancy-driven PTHrP hypercalcemia).',
  },
  'granulomatous hypercalcemia': {
    englishMeaning: 'Macrophage 1-alpha-hydroxylase activation of vitamin D in lymphoma, sarcoidosis, or TB — uniquely steroid-responsive',
    clinicalNote: 'Characterized by high calcium, suppressed PTH, and elevated 1,25-(OH)2-vitamin D -> add systemic corticosteroids (Hydrocortisone / Prednisolone) to inhibit extrarenal calcitriol synthesis!',
  },
  'diabetes insipidus': {
    englishMeaning: 'Massive hypotonic polyuria (> 3 L/day, Uosm < 300 mOsm/kg) from ADH deficiency (Central) or renal resistance (Nephrogenic)',
    clinicalNote: 'Patients with intact thirst compensate by drinking liters of water; once obtunded, NPO, or elderly without water access, lethal Hypernatremia develops rapidly!',
  },
  'central diabetes insipidus': {
    englishMeaning: 'Deficient pituitary ADH/AVP secretion (post-TBI, neurosurgery, sellar tumors) responding rapidly to Desmopressin',
    clinicalNote: 'Treat with Desmopressin (DDAVP) plus controlled free-water replacement while strictly monitoring serum Na+ q2–4h to prevent overcorrection (> 10 mEq/L/24h) and rebound hyponatremia!',
  },
  'nephrogenic diabetes insipidus': {
    englishMeaning: 'Renal tubular insensitivity to ADH caused chiefly by Hypercalcemia, chronic Lithium, hypokalemia, or post-obstructive relief',
    clinicalNote: 'Does NOT respond to standard Desmopressin doses — definitive management is fixing the underlying driver (lower serum Ca2+, stop Lithium, replete K+) alongside gradual free-water replacement!',
  },
  'free water deficit': {
    englishMeaning: 'Quantitative water deficit guiding Hypernatremia replacement: TBW × [(Na / 140) − 1] (TBW ≈ 0.6 men / 0.5 women-elderly)',
    clinicalNote: 'Resuscitate overt shock with 0.9% NaCl first, then replace free water gradually (D5W, 0.45% NaCl, or enteral water): STRICTLY cap Na+ reduction at ≤ 10 mEq/L per 24h (≤ 0.5 mEq/L/hr) in chronic/unknown-duration hypernatremia to prevent lethal Cerebral Edema!',
  },
  polyuria: {
    englishMeaning: 'Urine volume > 3 L/day (> 40–50 mL/kg/day) stratified via urine osmolality into water vs osmotic diuresis',
    clinicalNote: 'Uosm < 300 points to water diuresis (Central/Nephrogenic DI or primary polydipsia); Uosm > 300 indicates osmotic diuresis (hyperglycemia, mannitol, urea load).',
  },
  'urine osmolality': {
    englishMeaning: 'Diagnostic urine concentration test separating extrarenal dehydration (Uosm > 600–800) from Diabetes Insipidus (Uosm < 300)',
    clinicalNote: 'Inappropriately dilute urine (Uosm < 300 mOsm/kg) in the face of hypernatremia confirms ADH deficiency or resistance (CDI vs NDI); conversely, Uosm > 100 in euvolemic hyponatremia supports SIADH.',
  },
  siadh: {
    englishMeaning: 'Euvolemic hypotonic hyponatremia with inappropriately concentrated urine (Uosm > 100, UNa > 30–40 mEq/L)',
    clinicalNote: 'Triggered by CNS pathology, pulmonary disease, malignancy, SSRIs, or pain — diagnosis of exclusion requiring ALWAYS ruling out Adrenal Insufficiency and Hypothyroidism/Myxedema first!',
  },
  'adrenal insufficiency': {
    englishMeaning: 'Deficient endogenous cortisol reserve — coexists in 5–10% of Myxedema Coma patients and triggers crisis if unaddressed',
    clinicalNote: 'MANDATORY ER SEQUENCE IN MYXEDEMA COMA: draw baseline random Cortisol (do NOT delay treatment!) and administer IV Hydrocortisone 100 mg STAT BEFORE giving Levothyroxine, because thyroid hormone accelerates cortisol clearance and precipitates lethal Adrenal Crisis!',
  },
  hypoventilation: {
    englishMeaning: 'Blunted central hypoxic/hypercapnic drive and diaphragmatic weakness causing acute CO2 narcosis (PaCO2 > 45 mmHg)',
    clinicalNote: 'Leading immediate killer in Myxedema Coma (as well as opioid/sedative overdose and neuromuscular crises) — obtain ABG early and maintain a low threshold for controlled ICU intubation (anticipate difficult airway from myxedematous Macroglossia!).',
  },
  'passive rewarming': {
    englishMeaning: 'Gradual passive heat retention using warm blankets and ambient room warmth — AVOIDING active surface heating in Myxedema Coma',
    clinicalNote: 'CRITICAL MYXEDEMA COMA PEARL: aggressive active external rewarming induces sudden peripheral vasodilation and catastrophic vascular collapse in vasoconstricted myxedematous patients -> rely on Passive Rewarming while hormone replacement restores endogenous thermogenesis!',
  },
  myxedema: {
    englishMeaning: 'Firm, doughy non-pitting mucopolysaccharide infiltration of periorbital skin, airway mucosa, tongue, and extremities',
    clinicalNote: 'Classic physical clue to severe longstanding hypothyroidism (remember: "Myxedema Coma" is a misnomer — most patients present with lethargy, confusion, or stupor rather than deep coma!).',
  },
  'popoveniuc score': {
    englishMeaning: 'Clinical diagnostic tool integrating thermoregulatory, CNS, GI, precipitating, cardiovascular & metabolic dysfunction',
    clinicalNote: 'Score ≥ 60 is highly suggestive/diagnostic of Myxedema Coma and 25–59 indicates imminent risk — initiate empiric IV Hydrocortisone followed by thyroid hormone immediately WITHOUT waiting for TSH/FT4 turnaround!',
  },
  'low-voltage ecg': {
    englishMeaning: 'Small QRS deflections (< 5 mm limb / < 10 mm precordial leads) classic for Myxedema Coma & Pericardial Effusion',
    clinicalNote: 'In Myxedema Coma (often alongside sinus bradycardia and prolonged QTc), always perform immediate bedside POCUS to exclude large Pericardial Effusion or tamponade!',
  },
  'euthyroid sick syndrome': {
    englishMeaning: 'Transient low T3 (± low T4/TSH) caused by acute critical illness/sepsis rather than true thyroid failure',
    clinicalNote: 'Does NOT warrant thyroid replacement; differentiate from true Myxedema Coma (primary hypothyroidism shows markedly high TSH + very low FT4, alongside hypothermia, bradycardia, and altered mentation).',
  },
  'central hypothyroidism': {
    englishMeaning: 'Hypothalamic-pituitary thyroid deficiency characterized by low FT4 with deceptively normal or low TSH (~5–10% of Myxedema Coma)',
    clinicalNote: 'CRITICAL ER PITFALL: Never rule out Myxedema Coma on a normal TSH alone — always interpret TSH alongside Free T4 (FT4) and recognize high coexisting central Adrenal Insufficiency risk!',
  },
  hypothyroidism: {
    englishMeaning: 'Insufficient thyroid hormone action causing metabolic slowing — decompensates into Myxedema Coma under acute stress',
    clinicalNote: 'Precipitants of decompensation into Myxedema Coma include infection, cold exposure, sedatives/opioids, Amiodarone, Lithium, or stopping Levothyroxine (in Egypt where IV Levothyroxine is unavailable, crushed PO tabs via NGT after IV Hydrocortisone are the life-saving alternative!).',
  },
  'myxedema madness': {
    englishMeaning: 'Reversible neuropsychiatric psychosis, paranoia, or severe depression caused by profound hypothyroidism',
    clinicalNote: 'Always screen unexplained new-onset psychosis/delirium with TSH/FT4; avoid heavy sedatives/antipsychotics that can precipitate hypoventilation and full Myxedema Coma!',
  },
  'hung-up reflexes': {
    englishMeaning: 'Slow, visibly delayed relaxation phase of ankle/knee deep tendon reflexes classic for severe hypothyroidism',
    clinicalNote: 'High-yield bedside clue supporting Myxedema Coma alongside hypothermia, sinus bradycardia, periorbital puffiness, and hoarse voice while awaiting TSH/FT4.',
  },
  cortisol: {
    englishMeaning: 'Endogenous stress glucocorticoid (expected > 18–20 mcg/dL in acute critical stress; low values confirm adrenal insufficiency)',
    clinicalNote: 'Always draw a baseline Random Cortisol sample at IV access in suspected Myxedema Coma or Adrenal Crisis, then give IV Hydrocortisone STAT without waiting for laboratory confirmation!',
  },
  macroglossia: {
    englishMeaning: 'Enlarged, edematous tongue and upper-airway soft tissues predicting difficult laryngoscopy and intubation',
    clinicalNote: 'Major airway hazard in Myxedema Coma (mucopolysaccharide infiltration) and Angioedema — prepare video laryngoscopy, smaller ETT sizes, and backup airway rescue early!',
  },
  'primary spontaneous pneumothorax': {
    englishMeaning: 'Spontaneous pneumothorax without underlying lung disease (typically tall thin young smokers from ruptured apical blebs)',
    clinicalNote: 'BTS 2023 Guidelines prioritize symptoms over raw X-ray size: minimally symptomatic stable PSP can be managed CONSERVATIVELY with close follow-up; symptomatic stable PSP is managed with Needle Aspiration, ambulatory device, or small-bore (10–14 Fr) drain!',
  },
  'secondary spontaneous pneumothorax': {
    englishMeaning: 'Spontaneous pneumothorax on top of underlying lung pathology (COPD, TB, fibrosis, malignancy, or smoker > 50 yrs)',
    clinicalNote: 'Carries far higher morbidity/mortality and poor reserve compared with PSP -> mandates hospital admission, controlled O2, and typically small-bore (10–14 Fr) Tube Thoracostomy (conservative observation rarely appropriate unless tiny & asymptomatic)!',
  },
  'tension pneumothorax': {
    englishMeaning: 'Obstructive shock from progressive trapped pleural air shifting the mediastinum — CLINICAL diagnosis; NEVER await CXR!',
    clinicalNote: 'Perform IMMEDIATE Needle Decompression (ATLS 10th ed: 4th–5th ICS anterior/mid-axillary line in adults, or 2nd ICS MCL) or Finger Thoracostomy, followed immediately by definitive Tube Thoracostomy!',
  },
  'needle aspiration': {
    englishMeaning: 'Minimally invasive catheter/needle evacuation of pleural air (PSP, max 2.5 L) or ultrasound-guided abscess drainage',
    clinicalNote: 'Recommended BTS 2023 option for symptomatic stable PSP (16–18G, stop at 2.5 L max, resistance, or coughing; less pain and shorter stay vs chest tube); also widely used under ultrasound guidance to drain breast and soft-tissue abscesses.',
  },
  'tube thoracostomy': {
    englishMeaning: 'Pleural drain insertion into the Triangle of Safety connected to underwater seal (10–14 Fr small-bore preferred for PTX & Empyema)',
    clinicalNote: 'Ultrasound guidance is mandatory for pleural effusions/empyema; 10–14 Fr small-bore Seldinger/pigtail catheters match large-bore efficacy with far less pain in spontaneous PTX and empyema (flush regularly in empyema to prevent clotting; reserve 28–32 Fr for traumatic hemothorax)!',
  },
  'triangle of safety': {
    englishMeaning: 'Standard safe pleural access triangle: lateral border of pectoralis major, anterior border of latissimus dorsi & line above nipple (4th–5th ICS)',
    clinicalNote: 'Always advance strictly over the SUPERIOR border of the lower rib to protect the subcostal neurovascular bundle and avoid subdiaphragmatic liver/spleen injury!',
  },
  're-expansion pulmonary edema': {
    englishMeaning: 'Potentially fatal unilateral lung edema after rapid drainage (> 1.5 L) or early high suction on a chronically collapsed lung',
    clinicalNote: 'Prevent by limiting single-session effusion drainage to ≤ 1.5 L and avoiding routine early suction; if persistent coughing, chest tightness, or hypoxia develops -> STOP drainage immediately and provide O2/CPAP/ICU support!',
  },
  'pleural effusion': {
    englishMeaning: 'Abnormal pleural fluid requiring ultrasound-guided Diagnostic Thoracentesis (pH, glucose, protein, LDH, cell count, cultures)',
    clinicalNote: 'Bedside ultrasound cuts pneumothorax complications sharply; always sample pleural pH in a heparinized ABG syringe and inoculate blood-culture bottles in suspected parapneumonic effusion/empyema!',
  },
  'light\'s criteria': {
    englishMeaning: 'Pleural fluid is an Exudate if ANY ONE holds: fluid/serum protein > 0.5, fluid/serum LDH > 0.6, or fluid LDH > 2/3 serum ULN',
    clinicalNote: '98% sensitive for exudates; if a diuresed CHF patient falsely meets Light criteria, check serum-to-pleural albumin gradient > 1.2 g/dL (confirms true transudate).',
  },
  exudate: {
    englishMeaning: 'High-protein, high-LDH inflammatory pleural fluid from infection (parapneumonic/empyema, TB), malignancy, or PE',
    clinicalNote: 'Always mandates targeted diagnostic evaluation — check pleural pH (< 7.20), glucose (< 60 mg/dL), Gram stain, and cultures immediately to rule out complicated infection requiring drainage!',
  },
  transudate: {
    englishMeaning: 'Low-protein ultrafiltrate failing all 3 Light criteria — caused by CHF, cirrhosis (hepatic hydrothorax), or nephrotic syndrome',
    clinicalNote: 'Managed by treating the underlying systemic organ disorder (diuretics/afterload optimization) — avoid routine chest tubes (especially dangerous in hepatic hydrothorax)!',
  },
  'pleural empyema': {
    englishMeaning: 'Frank pleural pus or organism-positive pleural infection carrying 15–20% mortality — requires BOTH IV antibiotics AND drainage',
    clinicalNote: 'Antibiotics alone fail: combine broad anaerobic-covering IV therapy (Unasyn or Ceftriaxone+Metronidazole community; Pip-Tazo/Meropenem+Vancomycin hospital-acquired; avoid Aminoglycosides which are inactivated in acidic pus!) with immediate ultrasound-guided Chest Tube drainage and early thoracic surgery consult if loculated!',
  },
  'parapneumonic effusion': {
    englishMeaning: 'Pneumonia-associated exudate stratified by thoracentesis into uncomplicated (antibiotics alone) vs complicated (mandating Chest Tube)',
    clinicalNote: 'Complicated criteria requiring immediate Tube Thoracostomy: pleural pH < 7.20, glucose < 60 mg/dL (< 3.3 mmol/L), LDH > 1,000 IU/L, loculations, or positive Gram stain/culture.',
  },
  decortication: {
    englishMeaning: 'Operative removal of the rigid visceral fibrous peel in organizing Stage 3 Empyema so the trapped lung can re-expand',
    clinicalNote: 'Indicated when loculated/chronic pleural empyema fails chest-tube drainage and sepsis or trapped lung persists (increasingly performed via VATS).',
  },
  vats: {
    englishMeaning: 'Minimally invasive thoracoscopic debridement/decortication (for loculated Empyema) and bullectomy/pleurodesis (for recurrent PTX)',
    clinicalNote: 'Crucial early thoracic surgery pathway for loculated empyema failing small-bore drainage (especially vital in Egypt where intrapleural DNase is typically unavailable!) and persistent air leak > 3–5 days in PTX.',
  },
  pleurodesis: {
    englishMeaning: 'Surgical (VATS) or chemical (talc) fusion of visceral and parietal pleura preventing recurrent PTX or malignant effusions',
    clinicalNote: 'Requires complete lung re-expansion first (will fail in Trapped Lung); indicated for recurrent/bilateral spontaneous pneumothorax or high-risk occupations (pilots, divers).',
  },
  'intrapleural fibrinolysis': {
    englishMeaning: 'Combination intrapleural fibrinolytic + DNase therapy (MIST2 trial) breaking fibrinous septations in loculated Empyema',
    clinicalNote: 'Single-agent fibrinolytics alone showed inferior results in MIST2; because DNase is generally unavailable in Egypt, prioritize early thoracic surgery referral for VATS when loculated empyema fails chest-tube drainage!',
  },
  'lung point': {
    englishMeaning: 'Point-of-care ultrasound signs of Pneumothorax: absent pleural sliding, M-mode barcode/stratosphere sign & 100%-specific Lung Point',
    clinicalNote: 'Far more sensitive than supine CXR in the ER; presence of lung sliding/B-lines/lung pulse rules OUT pneumothorax at that interspace, while identifying the Lung Point rules it IN with ~100% specificity!',
  },
  'air leak': {
    englishMeaning: 'Ongoing bubbling in the underwater-seal chamber confirming active pleural air evacuation (> 3–5 days -> thoracic surgery)',
    clinicalNote: 'CRITICAL SAFETY RULE: NEVER clamp a bubbling chest tube with an active Air Leak — doing so immediately converts a simple pneumothorax into lethal Tension Pneumothorax!',
  },
  'rapid score': {
    englishMeaning: 'Validated 0–7 pleural infection risk score (Renal urea, Age, Purulence, Infection source, Dietary albumin) stratifying 3-month mortality',
    clinicalNote: 'Low (0–2: ~2% mortality), Medium (3–4: ~9%), High (5–7: > 30% mortality) — identifies high-risk empyema patients needing aggressive multidisciplinary/thoracic-surgical oversight.',
  },
  'trapped lung': {
    englishMeaning: 'Failure of lung re-expansion post-drainage caused by a rigid visceral pleural rind (causes pneumothorax ex vacuo)',
    clinicalNote: 'Recognized by sharp chest discomfort during aspiration and residual pleural space despite drainage; precludes successful pleurodesis and warrants Decortication in organizing empyema.',
  },
  'subpleural bleb': {
    englishMeaning: 'Small apical subpleural air blister whose spontaneous rupture causes Primary Spontaneous Pneumothorax',
    clinicalNote: 'Strongly linked to tobacco and cannabis smoking — complete smoking cessation is the single strongest modifiable factor reducing PSP recurrence!',
  },
  'hunter serotonin toxicity criteria': {
    englishMeaning: 'Validated diagnostic algorithm for Serotonin Syndrome (requires serotonergic exposure plus 1 of 5 neuromuscular/autonomic rules)',
    clinicalNote: 'Positive if exposed to a serotonergic agent PLUS any one of: (1) Spontaneous Clonus, (2) Inducible Clonus + agitation or diaphoresis, (3) Ocular Clonus + agitation or diaphoresis, (4) Tremor + Hyperreflexia, OR (5) Hypertonia + Temp > 38°C + Ocular/Inducible Clonus!',
  },
  hyperreflexia: {
    englishMeaning: 'Exaggerated deep tendon reflexes (classically much stronger in lower extremities than upper) — hallmark of Serotonin Syndrome',
    clinicalNote: 'Rapid bedside hammer discriminator: Hyperreflexia + Clonus = Serotonin Syndrome; Bradyreflexia + Lead-Pipe Rigidity = NMS; Normal reflexes + dry axillae = Anticholinergic Toxidrome!',
  },
  'lead-pipe rigidity': {
    englishMeaning: 'Smooth, uniform involuntary muscular rigidity across all joints — hallmark neuromuscular sign of Neuroleptic Malignant Syndrome',
    clinicalNote: 'Drives extreme hyperthermia (> 40°C) and massive CK/Rhabdomyolysis in NMS (evolves over days with bradyreflexia), distinguishing it sharply from rapid-onset (< 24h) clonus/hyperreflexia in Serotonin Syndrome!',
  },
  bradyreflexia: {
    englishMeaning: 'Slowed, blunted deep tendon reflexes characteristic of Neuroleptic Malignant Syndrome (opposite to Serotonin Syndrome)',
    clinicalNote: 'Paired with diffuse lead-pipe rigidity, bradykinesia/mutism, and evolution over days, Bradyreflexia cleanly separates NMS from rapid-onset Serotonin Syndrome.',
  },
  'serotonin antagonist': {
    englishMeaning: '5-HT2A receptor antagonism (Cyproheptadine PO/NGT) serving as adjunctive antidote in moderate-to-severe Serotonin Syndrome',
    clinicalNote: 'Hyperthermia and hypertonicity in Serotonin Syndrome are predominantly 5-HT2A-mediated -> after stopping triggers and giving IV Benzodiazepines + cooling, oral/NG Cyproheptadine (12 mg load, then 2 mg q2h) is the standard adjunctive antagonist.',
  },
  maoi: {
    englishMeaning: 'Potent serotonin-degradation blockers — combining MAOIs (including hidden MAOIs Linezolid & Methylene Blue!) with SSRIs/Tramadol triggers lethal Serotonin Syndrome',
    clinicalNote: 'CRITICAL ER TRAP: Linezolid (antibiotic) and Methylene Blue are potent reversible MAOIs! Always screen the med list for SSRIs, SNRIs, TCAs, and Tramadol before administering them!',
  },
  'd2-receptor blockade': {
    englishMeaning: 'Sudden nigrostriatal/hypothalamic D2 blockade (antipsychotics, Metoclopramide) or abrupt Levodopa withdrawal causing NMS',
    clinicalNote: 'Do NOT overlook antiemetics (Metoclopramide/Prochlorperazine) or atypical antipsychotics as NMS triggers -> stop the offending D2 blocker immediately (or restart Levodopa if withdrawal-induced) and support with IV Benzodiazepines, cooling, NG Bromocriptine (± IV Amantadine / PK-Merz in Egypt!), and Dantrolene!',
  },
  'malignant hyperthermia': {
    englishMeaning: 'RYR1-mediated fulminant hypermetabolic crisis within minutes of volatile anesthetics or Succinylcholine',
    clinicalNote: 'Key differential of NMS and Serotonin Syndrome: hallmark is explosive etCO2 rise, masseter spasm, rigidity, hyperthermia > 41°C, and hyperkalemia -> stop trigger immediately, cool aggressively, and give IV Dantrolene!',
  },
  'evaporative cooling': {
    englishMeaning: 'Physical cooling (water mist + high-flow fan, groin/axilla/neck ice packs, chilled IV saline) for drug-induced hyperthermia',
    clinicalNote: 'Antipyretics (Paracetamol/NSAIDs) are COMPLETELY INEFFECTIVE in Serotonin Syndrome, NMS, and heatstroke because hypothalamic set-point is unchanged -> cool physically immediately and give Benzodiazepines to stop heat-generating rigidity/agitation!',
  },
  bradykinesia: {
    englishMeaning: 'Extreme motor slowing, immobility, and mutism classic for NMS (contrasting with hyperkinetic agitation in Serotonin Syndrome)',
    clinicalNote: 'Key behavioral discriminator alongside time course (days in NMS vs < 24 hours in Serotonin Syndrome) and reflexes (bradyreflexia vs hyperreflexia/clonus).',
  },
  hypertonia: {
    englishMeaning: 'Severely increased muscle tone — satisfies Hunter Criterion #5 when combined with temp > 38°C plus ocular/inducible clonus',
    clinicalNote: 'Clinical pitfall: extreme rigidity in life-threatening Serotonin Syndrome can occasionally mask clonus and mimic NMS — rely on drug timeline (< 24h serotonergic vs days of D2 blocker) and escalate urgently to sedation/paralysis if temp > 41.1°C!',
  },
  'neuromuscular paralysis': {
    englishMeaning: 'Definitive heat-halting rescue for life-threatening Serotonin Syndrome or NMS with refractory hyperthermia > 41.1°C',
    clinicalNote: 'Instantly abolishes muscular thermogenesis — ALWAYS use a NON-depolarizing agent (Rocuronium/Vecuronium) and NEVER Succinylcholine (risk of lethal hyperkalemia from coexisting rhabdomyolysis)!',
  },
  'parkinsonism-hyperpyrexia syndrome': {
    englishMeaning: 'Fulminant rigidity, hyperthermia, autonomic storm & high CK triggered by sudden stoppage of Parkinsonian dopaminergic drugs',
    clinicalNote: 'Clinically indistinguishable from antipsychotic-induced NMS -> immediately resume dopaminergic therapy (Levodopa via NGT and/or Bromocriptine) alongside aggressive cooling and hydration!',
  },
  'esophageal food impaction': {
    englishMeaning: 'Acute food bolus lodged in the esophagus — complete obstruction (drooling) demands Emergent Endoscopy within 2–6h (all < 24h)',
    clinicalNote: 'NEVER administer meat tenderizer/papain (causes esophageal perforation!), NEVER blindly push with a bougie/NGT, and do not delay endoscopy > 24h (pressure necrosis risk); Glucagon 1 mg IV has low/uncertain success (~30%) and may trigger vomiting/aspiration!',
  },
  'steakhouse syndrome': {
    englishMeaning: 'Classic meat-bolus impaction almost always unmasking underlying structural pathology (EoE in younger adults; Schatzki Ring/stricture in older adults)',
    clinicalNote: 'Mandates endoscopic disimpaction (< 2–6h if unable to handle secretions; < 24h overall) PLUS esophageal biopsies/follow-up PPI/dilation to address the underlying pathology!',
  },
  'eosinophilic esophagitis': {
    englishMeaning: 'Allergic/immune-mediated esophagitis (≥ 15 eos/HPF; rings/furrows) — leading cause of food impaction in children and adults < 50 yrs',
    clinicalNote: 'Always suspect in young/atopic patients with Steakhouse Syndrome; obtain esophageal biopsies (at index or follow-up EGD) and initiate PPI therapy + gastroenterology follow-up for swallowed topical steroids or dietary therapy.',
  },
  'schatzki ring': {
    englishMeaning: 'Smooth circumferential mucosal ring at the distal gastroesophageal junction causing episodic solid-food dysphagia & impaction',
    clinicalNote: 'Classic structural culprit in older adults with Steakhouse Syndrome (often linked to GERD/hiatal hernia); managed via endoscopic dilation plus acid suppression (PPI).',
  },
  'body packing': {
    englishMeaning: 'Ingestion of sealed (packing) or hastily wrapped (stuffing) illicit drug packets — ENDOSCOPY STRICTLY CONTRAINDICATED!',
    clinicalNote: 'NEVER attempt endoscopic retrieval (risk of fatal packet rupture!). Confirm by low-dose abdominal CT; asymptomatic body packers receive PEG Whole Bowel Irrigation + ICU observation until clear stools/CT; ANY sign of cocaine toxicity, rupture, or bowel obstruction mandates EMERGENT SURGERY!',
  },
  'emergent endoscopy': {
    englishMeaning: 'Flexible upper GI endoscopy (EGD/OGD) for foreign-body extraction, UGIB (≤ 12–24h), caustic grading & alarm dysphagia',
    clinicalNote: 'ASGE/ESGE foreign-body timing: EMERGENT < 2h for esophageal button battery; EMERGENT < 2–6h for esophageal sharp object or complete food obstruction (drooling); URGENT < 24h for blunt esophageal object/coin, partial food impaction, gastric sharp object/multiple magnets, or size > 2.5×6 cm (CONTRAINDICATED in Body Packing!). Also definitive for UGIB, caustic injury (12–24h), and alarm dyspepsia.',
  },
  'tracheoesophageal fistula': {
    englishMeaning: 'Catastrophic esophageal wall perforation into the trachea (TEF) or aorta (AEF -> lethal exsanguination) from button batteries',
    clinicalNote: 'Esophageal button batteries generate alkaline current causing full-thickness liquefaction necrosis within 2 hours — Aortoesophageal Fistula can even present days to weeks AFTER battery extraction with sentinel hematemesis!',
  },
  'button battery': {
    englishMeaning: 'Highest-urgency ingested foreign body: alkaline electrical current causes transmural esophageal burn within 2 hours',
    clinicalNote: 'Immediate CXR looking for the Double-Ring/Halo sign (vs coin); if age > 1 year and ingestion < 12h, give 10 mL Honey q10min (max 6 doses) as a bridging coat while rushing to < 2-hour Emergent Endoscopy — NEVER delay OR for NPO status!',
  },
  'double-ring sign': {
    englishMeaning: 'Concentric inner halo (AP CXR) and stepped profile (lateral CXR) confirming a Button Battery rather than a benign coin',
    clinicalNote: 'Always obtain BOTH AP and lateral neck/chest radiographs for any round metallic radiopaque ingestion — a Double-Ring/Step-Off sign triggers immediate < 2-hour emergent endoscopic extraction!',
  },
  'multiple magnet ingestion': {
    englishMeaning: 'Surgical emergency: ≥ 2 magnets (or magnet + metal) attract across bowel walls causing pressure necrosis, fistula & perforation',
    clinicalNote: 'Urgently retrieve via endoscopy (< 24h) while reachable in esophagus/stomach; if post-pyloric, admit for serial X-rays and perform emergent surgery at the first sign of non-progression or abdominal tenderness/vomiting!',
  },
  odynophagia: {
    englishMeaning: 'Painful swallowing and inability to manage oral secretions — cardinal red flag for complete esophageal obstruction or injury',
    clinicalNote: 'Signals complete esophageal impaction, button battery/caustic burn, esophageal perforation, or epiglottitis -> keep strictly NPO, safeguard the airway, and activate emergent endoscopy/ENT!',
  },
  'esophageal perforation': {
    englishMeaning: 'Transmural esophageal tear presenting with severe chest/back pain, subcutaneous crepitus, pneumomediastinum & sepsis',
    clinicalNote: 'Mortality climbs steeply after 24 hours -> strict NPO, IV resuscitation, broad-spectrum anaerobic IV antibiotics + IV PPI, CT/water-soluble contrast esophagram (NEVER Barium!), and emergent thoracic/GI surgery!',
  },
  mediastinitis: {
    englishMeaning: 'High-mortality acute infection of the mediastinum complicating esophageal perforation or descending deep neck infection',
    clinicalNote: 'Requires immediate hemodynamic resuscitation, broad-spectrum anaerobic + MRSA IV antibiotics, CT chest confirmation, and emergent surgical mediastinal drainage/debridement.',
  },
  'foreign body ingestion': {
    englishMeaning: 'Swallowed non-food items triaged strictly by object type, dimensions (> 2.5 cm wide or > 6 cm long), and radiographic location',
    clinicalNote: '80–90% of blunt gastric objects pass spontaneously; immediate danger flags are esophageal location, button batteries (< 2h), sharp/pointed objects, multiple magnets, oversized objects (> 2.5×6 cm), and illicit drug packets (NO endoscopy!).',
  },
  'caustic ingestion': {
    englishMeaning: 'Corrosive alkali (deep liquefactive esophageal burn) or acid (coagulative gastric injury) ingestion emergency',
    clinicalNote: '4 ABSOLUTE NEVER-DOS: NEVER induce vomiting, NEVER neutralize with acid/base (exothermic thermal burn!), NEVER pass a blind NGT, and NEVER give Activated Charcoal! Protect airway early, start IV fluids + PPI, and arrange CT/endoscopy within 12–24h!',
  },
  'physiologic esophageal narrowings': {
    englishMeaning: 'The 3 anatomic esophageal constriction zones where FBs impact: UES/Cricopharyngeus (~C6), aortic arch (~T4), and LES (~T10)',
    clinicalNote: 'Pediatric coins/batteries lodge most often at the Cricopharyngeus (C6); mid-esophageal impactions near the aortic arch carry catastrophic Aortoesophageal Fistula risk; adult food boluses impact mostly at the LES.',
  },
};

export function getLocalizedGlossaryTerm(
  term: GlossaryTerm,
  lang: 'ar' | 'en'
): {
  term: string;
  fullExpansion?: string;
  meaning: string;
  clinicalNote: string;
} {
  if (lang === 'en') {
    const en = MEDICAL_GLOSSARY_EN[term.term.trim().toLowerCase()];
    if (en) {
      return {
        term: term.term,
        fullExpansion: en.fullExpansion || term.fullExpansion,
        meaning: en.englishMeaning,
        clinicalNote: en.clinicalNote,
      };
    }
    return {
      term: term.term,
      fullExpansion: term.fullExpansion,
      meaning: term.fullExpansion || term.term,
      clinicalNote: /[\u0600-\u06FF]/.test(term.clinicalNote)
        ? `Clinical term (${term.term}): ${term.fullExpansion || 'refer to standard clinical reference'}.`
        : term.clinicalNote,
    };
  }

  return {
    term: term.term,
    fullExpansion: term.fullExpansion,
    meaning: term.arabicMeaning,
    clinicalNote: term.clinicalNote,
  };
}
