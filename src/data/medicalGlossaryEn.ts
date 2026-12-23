import type { GlossaryTerm } from '../types';

export interface GlossaryTermEnglishOverlay {
  englishMeaning: string;
  clinicalNote: string;
  fullExpansion?: string;
}

/**
 * Complete English clinical overlay for all 105 entries in `BUILTIN_MEDICAL_GLOSSARY`.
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
