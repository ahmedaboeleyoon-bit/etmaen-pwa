import type { DrugFormularyEntry } from '../types';

export interface DrugFormularyEnglishOverlay {
  activeIngredient: string;
  category: string;
  standardDose: string;
  economicAlternatives: Array<{ name: string; note: string }>;
  safety: {
    pregnancy: string;
    lactation: string;
    renal: string;
    hypertension: string;
  };
}

/**
 * Complete hospital-grade English clinical overlay for all 43 curated entries in
 * `EGYPTIAN_DRUG_FORMULARY`. Keyed by curated formulary ID (`drug-*`).
 */
export const EGYPTIAN_DRUG_FORMULARY_EN: Record<string, DrugFormularyEnglishOverlay> = {
  'drug-actrapid': {
    activeIngredient: 'Regular Human Insulin (Short-Acting Clear Insulin)',
    category: 'Diabetes & Emergency',
    standardDose:
      'DKA: 0.1 units/kg/hr IV infusion · Hyperkalemia: 10 units IV with 50 mL Dextrose 50%',
    economicAlternatives: [
      {
        name: 'Humulin R Vial',
        note: 'Same active regular insulin at an economical price; stocked in government hospitals.',
      },
      {
        name: 'Insulagypt R (VACSERA)',
        note: 'Economical Egyptian alternative subsidized under national health insurance.',
      },
    ],
    safety: {
      pregnancy: 'Completely safe in pregnancy (first-line option for gestational diabetes).',
      lactation: 'Completely safe during breastfeeding.',
      renal: 'Reduced insulin clearance in CKD; lower dose and monitor RBS closely to avoid hypoglycemia.',
      hypertension: 'Does not directly elevate BP; monitor serum K+ during IV infusion.',
    },
  },
  'drug-lantus': {
    activeIngredient: 'Insulin Glargine (Long-Acting Basal Insulin)',
    category: 'Diabetes & Internal Medicine',
    standardDose: 'SC OD at the same time daily; typical starting dose 0.2 units/kg/day',
    economicAlternatives: [
      {
        name: 'Basalog / Glaritus',
        note: 'Same Insulin Glargine molecule at a lower cost in the Egyptian market.',
      },
      {
        name: 'Humulin N / Mixtard Vial',
        note: 'Very economical alternative widely available in primary care units and insurance.',
      },
    ],
    safety: {
      pregnancy: 'Humulin N (NPH) or Insulin Detemir is preferred in pregnancy with close monitoring.',
      lactation: 'Completely safe during breastfeeding.',
      renal: 'Reduce dose in CKD patients to prevent nocturnal hypoglycemia.',
      hypertension: 'Safe in hypertensive patients.',
    },
  },
  'drug-aspocid': {
    activeIngredient: 'Acetylsalicylic Acid (Aspirin 75–81 mg)',
    category: 'Cardiology & Antiplatelets',
    standardDose:
      'ACS loading: 300 mg chewed STAT (4 × 75 mg tabs) · Secondary prevention: 75–150 mg PO OD',
    economicAlternatives: [
      {
        name: 'Aspocid 75 mg',
        note: 'Most widely available economical low-dose aspirin in Egypt.',
      },
      {
        name: 'Jusprin 81 mg',
        note: 'Widely stocked enteric-buffered alternative gentle on the stomach.',
      },
    ],
    safety: {
      pregnancy:
        'Low-dose 75–150 mg OD is safe and indicated for preeclampsia prophylaxis up to 36 weeks; avoid analgesic doses.',
      lactation: 'Low doses acceptable if clinically indicated with infant monitoring.',
      renal: 'Preventive low dose generally acceptable; avoid high analgesic doses in CKD.',
      hypertension: 'Control BP below 160/100 mmHg before chronic use to lower bleeding risk.',
    },
  },
  'drug-plavix': {
    activeIngredient: 'Clopidogrel 75 mg (P2Y12 Inhibitor)',
    category: 'Cardiology & Antiplatelets',
    standardDose: 'ACS loading: 300–600 mg PO STAT (4–8 tabs) · Maintenance: 75 mg PO OD',
    economicAlternatives: [
      {
        name: 'Myogrel 75 mg',
        note: 'Reliable Egyptian generic at a significantly lower cost than imported Plavix.',
      },
      {
        name: 'Stroka / Clopidex 75 mg',
        note: 'Economical Egyptian equivalents widely stocked across pharmacies.',
      },
    ],
    safety: {
      pregnancy: 'Use only when clearly necessary (e.g., recent coronary stent) under specialist supervision.',
      lactation: 'Prefer avoidance or pediatric consultation due to limited human lactation data.',
      renal: 'No dose adjustment required in routine CKD.',
      hypertension: 'Avoid with uncontrolled severe HTN; monitor for bleeding and avoid co-administering Omeprazole.',
    },
  },
  'drug-brilique': {
    activeIngredient: 'Ticagrelor 90 mg (Potent P2Y12 Inhibitor)',
    category: 'Cardiology & Emergency',
    standardDose: 'Loading: 180 mg PO STAT (2 tabs) · Maintenance: 90 mg PO BID',
    economicAlternatives: [
      {
        name: 'Local Ticagrelor 90 mg generics (e.g. Ticaloguard / Thromborest)',
        note: 'Same active Ticagrelor 90 mg at a lower cost than imported Brilique.',
      },
      {
        name: 'Clopidogrel 75 mg (Myogrel / Stroka)',
        note: 'Insurance-covered step-down option for patients unable to afford Ticagrelor.',
      },
    ],
    safety: {
      pregnancy: 'Not recommended in pregnancy due to lack of safety data and bleeding risk.',
      lactation: 'Avoid breastfeeding during therapy.',
      renal: 'No dose adjustment needed in CKD (non-dialysis).',
      hypertension: 'May cause transient benign dyspnea or bradycardia; rule out bleeding if BP is uncontrolled.',
    },
  },
  'drug-clexane': {
    activeIngredient: 'Enoxaparin Sodium (LMWH)',
    category: 'Anticoagulation & Thrombosis',
    standardDose: 'Therapeutic: 1 mg/kg SC q12h · VTE Prophylaxis: 40 mg SC q24h',
    economicAlternatives: [
      {
        name: 'Exapine / Lowparin (Same Strength)',
        note: 'Egyptian Enoxaparin equivalents (also available via state-sponsored & insurance coverage).',
      },
      {
        name: 'Unfractionated Heparin (UFH) Amps',
        note: 'Economical inpatient hospital alternative with aPTT monitoring.',
      },
    ],
    safety: {
      pregnancy: 'Safe in pregnancy (does not cross placenta); hold 12–24 hrs prior to delivery/neuraxial block.',
      lactation: 'Safe during breastfeeding.',
      renal: 'CRITICAL: If CrCl < 30 mL/min, reduce therapeutic dose to 1 mg/kg SC OD (q24h)!',
      hypertension: 'Contraindicated in uncontrolled severe HTN due to intracranial hemorrhage risk.',
    },
  },
  'drug-dinitra': {
    activeIngredient: 'Isosorbide Dinitrate 5 mg (Sublingual)',
    category: 'Cardiology & Emergency',
    standardDose: '5 mg SL q5min for angina/chest pain (max 3 doses)',
    economicAlternatives: [
      {
        name: 'Dinitra 5 mg SL Tabs',
        note: 'Very economical and stocked across all Egyptian ER units.',
      },
      {
        name: 'Monomak / Effox (Chronic Prevention)',
        note: 'Long-acting oral nitrates for stable angina prophylaxis.',
      },
    ],
    safety: {
      pregnancy: 'Use in cardiac emergencies or acute pulmonary edema with close maternal BP monitoring.',
      lactation: 'Acceptable for emergency doses with infant observation.',
      renal: 'No renal dose adjustment required.',
      hypertension: 'Lowers BP; STRICTLY contraindicated in hypotension (SBP < 90), RV MI, or recent PDE5 inhibitor (sildenafil) use!',
    },
  },
  'drug-ator': {
    activeIngredient: 'Atorvastatin 10 / 20 / 40 / 80 mg (Statin)',
    category: 'Cardiology & Lipids',
    standardDose: 'ACS high-intensity: 80 mg PO OD · Dyslipidemia: 10–40 mg PO OD',
    economicAlternatives: [
      {
        name: 'Ator / Atorstat / Lipona',
        note: 'Reliable Egyptian Atorvastatin brands at a fraction of imported Lipitor cost.',
      },
      {
        name: 'Simvastatin (Zocor / Simvagen)',
        note: 'Low-cost alternative for mild-to-moderate dyslipidemia.',
      },
    ],
    safety: {
      pregnancy: 'Strictly contraindicated in pregnancy and preconception (teratogenic risk).',
      lactation: 'Contraindicated during breastfeeding.',
      renal: 'Preferred statin in CKD as clearance is predominantly hepatic.',
      hypertension: 'Safe and cardioprotective in hypertensive patients.',
    },
  },
  'drug-controloc': {
    activeIngredient: 'Pantoprazole 40 mg (PPI — Tablets / IV Vial)',
    category: 'Gastroenterology',
    standardDose: 'PO: 40 mg OD 30 min before breakfast · UGIB: 80 mg IV bolus then 8 mg/hr infusion',
    economicAlternatives: [
      {
        name: 'Zurcal / Pantoloc / Antopral 40 mg',
        note: 'Same Pantoprazole 40 mg at economical Egyptian prices.',
      },
      {
        name: 'Omeprazole (Gasec / Risek)',
        note: 'Economical PPI option — avoid if patient is on Clopidogrel (Plavix)!',
      },
    ],
    safety: {
      pregnancy: 'Generally safe in pregnancy after first trimester when clinically needed.',
      lactation: 'Use cautiously for the shortest effective duration.',
      renal: 'No renal dose adjustment needed.',
      hypertension: 'Safe in HTN and the preferred PPI alongside Clopidogrel.',
    },
  },
  'drug-nexium': {
    activeIngredient: 'Esomeprazole / Omeprazole 20–40 mg (PPI)',
    category: 'Gastroenterology',
    standardDose: '20–40 mg PO OD 30 min before breakfast',
    economicAlternatives: [
      {
        name: 'Nexicure / Esoprazole / Esmopump',
        note: 'Egyptian Esomeprazole equivalents at roughly half the imported price.',
      },
      {
        name: 'Pepzol / Omepak (Omeprazole)',
        note: 'Lowest-cost acid suppression option (avoid with Clopidogrel).',
      },
    ],
    safety: {
      pregnancy: 'Omeprazole is extensively studied and safe for GERD in pregnancy.',
      lactation: 'Minimal milk excretion; acceptable when clinically indicated.',
      renal: 'No renal dose adjustment required.',
      hypertension: 'Safe in HTN (switch to Pantoprazole if co-prescribed with Clopidogrel).',
    },
  },
  'drug-farcolin': {
    activeIngredient: 'Salbutamol / Albuterol (SABA Bronchodilator)',
    category: 'Pulmonology & Emergency',
    standardDose:
      'Nebulizer: 0.5–1 mL (2.5–5 mg) + 3 mL NS q20min × 3 doses in 1st hour · MDI: 2 puffs PRN',
    economicAlternatives: [
      {
        name: 'Farcolin Respirator Solution & Inhaler',
        note: 'Trusted Egyptian Salbutamol equivalent at half the cost of imported Ventolin.',
      },
      {
        name: 'Salbovent / Asmasal',
        note: 'Economical local equivalents widely stocked in pharmacies.',
      },
    ],
    safety: {
      pregnancy: 'Safe and strongly recommended in pregnancy to control asthma and prevent fetal hypoxia.',
      lactation: 'Completely safe during breastfeeding.',
      renal: 'Safe in CKD (also used acutely to shift K+ intracellularly in hyperkalemia).',
      hypertension: 'Repeated nebulizations may transiently raise HR/BP; monitor cardiac patients.',
    },
  },
  'drug-atrovent': {
    activeIngredient: 'Ipratropium Bromide 250–500 mcg (SAMA)',
    category: 'Pulmonology & Emergency',
    standardDose: '500 mcg (1 unit-dose vial) mixed with Salbutamol via Nebulizer in acute severe asthma/COPD',
    economicAlternatives: [
      {
        name: 'Ipravent / Combivent equivalents',
        note: 'Available across government chest hospitals for COPD & acute bronchospasm.',
      },
      {
        name: 'Local Ipratropium Nebulizer Solution',
        note: 'Cost-effective hospital nebulization option.',
      },
    ],
    safety: {
      pregnancy: 'Safe via inhalation due to minimal systemic absorption.',
      lactation: 'Safe during breastfeeding.',
      renal: 'Safe without renal dose adjustment.',
      hypertension: 'Safe in HTN (avoid nebulizer mist contact with eyes in narrow-angle glaucoma).',
    },
  },
  'drug-solucortef': {
    activeIngredient: 'Hydrocortisone / Prednisolone (Systemic Corticosteroid)',
    category: 'Pulmonology, Allergy & Emergency',
    standardDose: 'Solu-Cortef: 100–200 mg IV STAT · PO: Prednisolone 40–50 mg OD in morning × 5 days',
    economicAlternatives: [
      {
        name: 'Hostacortin / Predsol (Prednisolone)',
        note: 'Economical oral Prednisolone with identical systemic efficacy to Solupred.',
      },
      {
        name: 'Local Hydrocortisone 100 mg IV Vial',
        note: 'Standard crash-cart stock in all government ERs.',
      },
    ],
    safety: {
      pregnancy: 'Prednisolone and Hydrocortisone are acceptable for acute maternal indications (e.g., severe asthma) for shortest duration.',
      lactation: 'Safe in short bursts (5 days) at moderate doses.',
      renal: 'Safe in CKD without dose reduction.',
      hypertension: 'Elevates BP and blood glucose with prolonged use; monitor during repeated courses.',
    },
  },
  'drug-symbicort': {
    activeIngredient: 'Budesonide + Formoterol (ICS + LABA)',
    category: 'Pulmonology & Internal Medicine',
    standardDose: '1–2 inhalations BID; rinse mouth thoroughly with water after every dose',
    economicAlternatives: [
      {
        name: 'Pulmicort / Budesonide + Farcolin',
        note: 'Lower-cost step-down when combination inhalers exceed budget.',
      },
      {
        name: 'State-insured ICS/LABA inhalers',
        note: 'Covered under Egyptian Health Insurance & state decrees.',
      },
    ],
    safety: {
      pregnancy: 'Budesonide is the best-studied and safest inhaled corticosteroid in pregnancy.',
      lactation: 'Safe during breastfeeding.',
      renal: 'No renal dose adjustment required.',
      hypertension: 'Safe at standard inhaled doses; counsel oral rinsing to prevent thrush.',
    },
  },
  'drug-lasix': {
    activeIngredient: 'Furosemide 40 mg Tabs / 20 mg Amps (Loop Diuretic)',
    category: 'Cardiology, Nephrology & Emergency',
    standardDose: 'Acute pulmonary edema: 40–80 mg slow IV · Maintenance: 20–40 mg PO OD in morning',
    economicAlternatives: [
      {
        name: 'Furosemide / Salurex',
        note: 'Very economical Egyptian Furosemide stocked in all pharmacies.',
      },
      {
        name: 'Edemex (Bumetanide)',
        note: 'Potent loop diuretic alternative in refractory fluid overload.',
      },
    ],
    safety: {
      pregnancy: 'Avoid routinely in pregnancy/preeclampsia (reduces placental perfusion); reserve strictly for life-threatening pulmonary edema.',
      lactation: 'High doses may suppress breast milk production.',
      renal: 'Effective in CKD (often needs higher doses); monitor K+, Na+, Cr, and volume status.',
      hypertension: 'Lowers BP; monitor electrolytes (hypokalemia/hyponatremia) and orthostasis.',
    },
  },
  'drug-lohidran': {
    activeIngredient: 'Oral Rehydration Salts (Low-Osmolarity ORS)',
    category: 'Pediatrics & Gastroenterology',
    standardDose: 'Dissolve 1 sachet in 200 mL clean boiled/cooled water; give 5 mL by spoon q2–3min',
    economicAlternatives: [
      {
        name: 'Rehydran-N / Primary Care ORS Sachets',
        note: 'WHO-standard low-osmolarity ORS at a fraction of ready-to-drink bottle prices.',
      },
      {
        name: 'Rehydrozinc',
        note: 'Combines WHO ORS with Zinc in a single economical sachet.',
      },
    ],
    safety: {
      pregnancy: '100% safe in pregnancy.',
      lactation: '100% safe during breastfeeding.',
      renal: 'Calculate fluid balance carefully in advanced CKD or anuria.',
      hypertension: 'Contains sodium; use for genuine dehydration/diarrhea in hypertensive patients.',
    },
  },
  'drug-zofran': {
    activeIngredient: 'Ondansetron 4–8 mg (5-HT3 Antagonist Antiemetic)',
    category: 'Antiemetic, Emergency & Pediatrics',
    standardDose: 'Pediatrics: 0.15 mg/kg IV/PO · Adults: 4–8 mg slow IV or PO q8h PRN',
    economicAlternatives: [
      {
        name: 'Danset / Emerest / Zofranax',
        note: 'Egyptian Ondansetron equivalents at a fraction of imported Zofran cost.',
      },
      {
        name: 'Meclizine / Vitamin B6 (Navoproxin)',
        note: 'Preferred first-line option for nausea/vomiting of pregnancy.',
      },
    ],
    safety: {
      pregnancy: 'Prefer B6/Doxylamine or Meclizine first; Ondansetron reserved after 10 weeks if refractory.',
      lactation: 'Generally safe for limited short-term doses.',
      renal: 'No renal dose adjustment needed.',
      hypertension: 'Safe in HTN; avoid rapid IV push in patients with QTc prolongation.',
    },
  },
  'drug-sulfozinc': {
    activeIngredient: 'Zinc Sulfate (Syrup / Tabs)',
    category: 'Pediatrics & Nutrition',
    standardDose: 'Age < 6 mo: 10 mg PO OD · Age ≥ 6 mo: 20 mg PO OD × 10–14 days for acute diarrhea',
    economicAlternatives: [
      {
        name: 'Sulfozinc Syrup',
        note: 'Highly economical Egyptian Zinc syrup for pediatric gastroenteritis.',
      },
      {
        name: 'Zincovit / Octozinc',
        note: 'Economical pharmacy alternatives.',
      },
    ],
    safety: {
      pregnancy: 'Safe at recommended daily doses.',
      lactation: 'Safe and beneficial during lactation.',
      renal: 'Safe for short 10–14 day courses.',
      hypertension: 'Completely safe in HTN.',
    },
  },
  'drug-xone': {
    activeIngredient: 'Ceftriaxone 1 g / Cefotaxime 1 g (3rd-Gen Cephalosporin)',
    category: 'Antibiotics & Emergency',
    standardDose:
      'Adults: 1–2 g IV/IM q12–24h · Pediatrics: 50–100 mg/kg/day (avoid Ca2+ solutions & neonates < 28d for Ceftriaxone)',
    economicAlternatives: [
      {
        name: 'Cefaxone / Triaxone / Ceftriaxone-Sandoz',
        note: 'Economical Ceftriaxone IV/IM vials widely stocked across Egyptian hospitals.',
      },
      {
        name: 'Cefotax (Cefotaxime)',
        note: 'Preferred in neonates and biliary disease; economical local vial.',
      },
    ],
    safety: {
      pregnancy: 'Safe and first-line parenteral cephalosporin throughout pregnancy.',
      lactation: 'Safe during breastfeeding.',
      renal: 'Ceftriaxone has dual biliary/renal excretion — usually needs NO renal adjustment!',
      hypertension: 'Safe in HTN (verify no severe IgE-mediated beta-lactam anaphylaxis history).',
    },
  },
  'drug-flagyl': {
    activeIngredient: 'Metronidazole 500 mg (Tabs / IV Infusion)',
    category: 'Antibiotics & Antiprotozoals',
    standardDose: 'PO: 500 mg q8h · IV: 500 mg IV infusion q8h',
    economicAlternatives: [
      {
        name: 'Amrizole / Dumozol 500 mg',
        note: 'Exact Metronidazole 500 mg at very economical Egyptian prices.',
      },
      {
        name: 'Local Metronidazole 500 mg/100 mL IV',
        note: 'Standard low-cost IV infusion stocked in all ERs.',
      },
    ],
    safety: {
      pregnancy: 'Avoid in 1st trimester if possible; generally acceptable in 2nd/3rd trimesters when indicated.',
      lactation: 'Excreted in breast milk and may alter taste; consider alternatives if available.',
      renal: 'No dose adjustment needed in routine CKD.',
      hypertension: 'Safe in HTN (WARNING: potently raises INR in patients on Warfarin!).',
    },
  },
  'drug-augmentin': {
    activeIngredient: 'Amoxicillin + Clavulanate (1 g / 625 mg / Oral Susp)',
    category: 'Antibiotics',
    standardDose: 'Adults: 1 g (875/125 mg) PO q12h × 5–7d · Pediatrics: 45–90 mg/kg/day div q12h',
    economicAlternatives: [
      {
        name: 'Hibiotic 1 g / 457 mg/5 mL Susp',
        note: 'Trusted Egyptian equivalent at roughly half the price of Augmentin.',
      },
      {
        name: 'Megamox / Curam / E-Moxclav',
        note: 'Widely available local equivalents at exact matching strengths.',
      },
    ],
    safety: {
      pregnancy: 'Safe and widely used throughout pregnancy (avoid in penicillin allergy).',
      lactation: 'Safe during breastfeeding.',
      renal: 'If eGFR < 30 mL/min, reduce to 625 mg q12–24h (avoid 1 g/875 mg tablet).',
      hypertension: 'Completely safe in HTN.',
    },
  },
  'drug-zithromax': {
    activeIngredient: 'Azithromycin 500 mg Tabs / 200 mg/5 mL Susp (Macrolide)',
    category: 'Antibiotics',
    standardDose: 'Adults: 500 mg PO OD × 3d · Pediatrics: 10 mg/kg PO OD × 3d',
    economicAlternatives: [
      {
        name: 'Zisrocin / Xithrone / Azrolid 500 mg',
        note: 'Same Azithromycin at less than one-third the imported price.',
      },
      {
        name: 'Delzosin 200 mg/5 mL Susp',
        note: 'Economical pediatric suspension equivalent.',
      },
    ],
    safety: {
      pregnancy: 'Safe in pregnancy for respiratory and STI indications.',
      lactation: 'Safe during breastfeeding.',
      renal: 'Hepatically eliminated — requires NO renal dose adjustment!',
      hypertension: 'Safe in HTN (use caution in patients with QTc prolongation or arrhythmias).',
    },
  },
  'drug-ciprofar': {
    activeIngredient: 'Ciprofloxacin 500 mg (Fluoroquinolone)',
    category: 'Antibiotics & Urology',
    standardDose: '500 mg PO q12h × 5–7d (separate from dairy/iron/antacids by ≥ 2 hrs)',
    economicAlternatives: [
      {
        name: 'Ciprofar / Ciprocin / Cipro 500 mg',
        note: 'Highly economical Egyptian Ciprofloxacin 500 mg tablets.',
      },
      {
        name: 'Ciproflux / Miflonid 500 mg',
        note: 'Widely available local UTI/GI fluoroquinolone options.',
      },
    ],
    safety: {
      pregnancy: 'Avoid in pregnancy and age < 18 yrs (fetal cartilage toxicity concern).',
      lactation: 'Avoid or choose safer alternatives (e.g., Augmentin / Cefixime).',
      renal: 'Reduce dose by 50% (or extend interval to q24h) if CrCl < 30–50 mL/min.',
      hypertension: 'Safe for BP (caution in elderly or steroid users: Achilles tendon rupture & QTc risk).',
    },
  },
  'drug-perfalgan': {
    activeIngredient: 'Paracetamol / Acetaminophen (1 g IV / 500 mg PO)',
    category: 'Analgesic & Antipyretic',
    standardDose: 'Adults: 500–1000 mg q6–8h PRN (max 4 g/day) · Pediatrics: 15 mg/kg q6h',
    economicAlternatives: [
      {
        name: 'Cetal / Abimol / Paramol 500 mg',
        note: 'Economical Egyptian Paracetamol at half the price of Panadol.',
      },
      {
        name: 'Infulgan / Local Paracetamol 1 g/100 mL IV',
        note: 'Economical hospital IV equivalent to imported Perfalgan.',
      },
    ],
    safety: {
      pregnancy: 'First-line safest analgesic and antipyretic throughout all trimesters!',
      lactation: 'Completely safe during breastfeeding.',
      renal: 'Safe in CKD (gold-standard alternative to nephrotoxic NSAIDs!).',
      hypertension: 'Safe — does NOT raise BP unlike NSAIDs.',
    },
  },
  'drug-voltaren': {
    activeIngredient: 'Systemic NSAIDs (Diclofenac / Ketorolac / Ibuprofen)',
    category: 'Analgesic & Anti-Inflammatory',
    standardDose: 'Voltaren 75 mg IM or Cataflam 50 mg PO PRN after meals for shortest duration',
    economicAlternatives: [
      {
        name: 'Declophen / Catafast / Rheumafen',
        note: 'Economical Egyptian Diclofenac equivalents.',
      },
      {
        name: 'Paracetamol (Cetal) when NSAIDs are contraindicated',
        note: 'Safe alternative in CKD, HTN, PUD, heart failure, and pregnancy.',
      },
    ],
    safety: {
      pregnancy: 'AVOID, especially ≥ 20 weeks & 3rd trimester (premature ductus arteriosus closure & oligohydramnios)!',
      lactation: 'Ibuprofen / Diclofenac acceptable for brief short-term use.',
      renal: 'CONTRAINDICATED in CKD, dehydration, or with ACEI/ARB + diuretics — high risk of AKI!',
      hypertension: 'Raises BP, blunts antihypertensives, and causes sodium/fluid retention!',
    },
  },
  'drug-trandate': {
    activeIngredient: 'Labetalol (Combined Alpha + Beta Blocker)',
    category: 'Hypertension, Emergency & OB/GYN',
    standardDose:
      'Severe pregnancy HTN: 20 mg slow IV, then 40 mg, then 80 mg q10min PRN · PO: 100–200 mg BID',
    economicAlternatives: [
      {
        name: 'Labipress',
        note: 'Oral Labetalol option in the Egyptian market.',
      },
      {
        name: 'Aldomet / Epilat Retard',
        note: 'Widely stocked economical alternatives for pregnancy hypertension.',
      },
    ],
    safety: {
      pregnancy: 'First-line global agent for acute severe pregnancy hypertension & preeclampsia!',
      lactation: 'Safe during breastfeeding.',
      renal: 'Safe in CKD without dose adjustment.',
      hypertension: 'Effective antihypertensive — AVOID in asthma, bradycardia, or decompensated HF!',
    },
  },
  'drug-adalat': {
    activeIngredient: 'Nifedipine / Amlodipine (Dihydropyridine CCB)',
    category: 'Hypertension & OB/GYN',
    standardDose:
      'Acute pregnancy HTN: Nifedipine IR 10 mg PO (swallow, NEVER SL) · Chronic: Epilat Retard 20 mg PO BID',
    economicAlternatives: [
      {
        name: 'Epilat / Epilat Retard',
        note: 'Economical Egyptian Nifedipine matching Adalat.',
      },
      {
        name: 'Alkapress / Amlodipine 5 mg generics',
        note: 'Economical once-daily CCB for non-pregnant HTN.',
      },
    ],
    safety: {
      pregnancy: 'Nifedipine (Epilat) is first-line and safe in pregnancy (PO only — NEVER sublingual!).',
      lactation: 'Safe during breastfeeding.',
      renal: 'Excellent and safe in CKD with no dose adjustment.',
      hypertension: 'Core antihypertensive (avoid SL immediate-release capsules due to precipitous hypotension).',
    },
  },
  'drug-aldomet': {
    activeIngredient: 'Methyldopa 250 mg (Centrally Acting Alpha-2 Agonist)',
    category: 'Hypertension & Pregnancy',
    standardDose: '250 mg PO q8–12h (titrate up to 500 mg TID based on BP)',
    economicAlternatives: [
      {
        name: 'Aldomet 250 mg',
        note: 'Economical and universally available in OB/GYN clinics and primary care.',
      },
      {
        name: 'Epilat Retard 20 mg',
        note: 'Safe add-on or alternative in pregnancy hypertension.',
      },
    ],
    safety: {
      pregnancy: 'Longest track record of fetal safety for chronic hypertension in pregnancy!',
      lactation: 'Safe during breastfeeding.',
      renal: 'Safe in CKD; extend dosing interval in severe renal failure.',
      hypertension: 'Gently lowers BP; may cause transient drowsiness (watch for postpartum depression).',
    },
  },
  'drug-capoten': {
    activeIngredient: 'Captopril / Ramipril (ACE Inhibitor)',
    category: 'Hypertension & Cardiology',
    standardDose: 'Hypertensive urgency: 25 mg PO · Chronic HTN/HF: titrate per clinical response',
    economicAlternatives: [
      {
        name: 'Capotril / Capozide',
        note: 'Economical Egyptian Captopril equivalents.',
      },
      {
        name: 'Ramipril / Tritace generics',
        note: 'Covered under public clinics and national insurance.',
      },
    ],
    safety: {
      pregnancy: 'STRICTLY CONTRAINDICATED in pregnancy (fetal renal dysgenesis & teratogenicity)!',
      lactation: 'Captopril acceptable in low amounts under specialist guidance.',
      renal: 'Renoprotective in chronic proteinuric CKD, but AVOID in bilateral RAS, acute Cr rise > 30%, or hyperkalemia.',
      hypertension: 'Cornerstone for HTN, HFrEF, and diabetic nephropathy (warn patient of dry cough).',
    },
  },
  'drug-concor': {
    activeIngredient: 'Bisoprolol 2.5 / 5 / 10 mg (Cardioselective Beta-1 Blocker)',
    category: 'Hypertension & Cardiology',
    standardDose: '2.5–5 mg PO OD in the morning (max 10 mg OD)',
    economicAlternatives: [
      {
        name: 'Biso / Bisocard (Same Strength)',
        note: 'Economical Egyptian Bisoprolol at half the cost of Concor.',
      },
      {
        name: 'Propranolol (Inderal — rate/tremor only)',
        note: 'Inexpensive non-selective beta-blocker — STRICTLY avoid in asthma!',
      },
    ],
    safety: {
      pregnancy: 'Prefer switching to Labetalol in pregnancy and monitor fetal growth.',
      lactation: 'Monitor breastfed infant for bradycardia or lethargy.',
      renal: 'Start low (2.5 mg OD) in severe renal or hepatic impairment.',
      hypertension: 'Excellent in CAD, HFrEF, and tachycardia (caution in severe asthma & bradycardia).',
    },
  },
  'drug-syntocinon': {
    activeIngredient: 'Oxytocin (Uterotonic — PPH Prophylaxis & Treatment)',
    category: 'OB/GYN',
    standardDose: 'PPH prophylaxis: 10 IU IM after delivery · PPH treatment: 20–40 IU in 1 L IV crystalloid infusion',
    economicAlternatives: [
      {
        name: 'Local Oxytocin 5–10 IU Amps',
        note: 'Stocked free of charge in all government maternity hospitals.',
      },
      {
        name: 'Misotac 200 mcg (Misoprostol)',
        note: 'Heat-stable economical uterotonic when refrigeration/IV access is unavailable.',
      },
    ],
    safety: {
      pregnancy: 'Used postpartum or for monitored labor induction with continuous CTG (SAFE in HTN unlike Methergin!).',
      lactation: 'Endogenous hormone — 100% safe during breastfeeding.',
      renal: 'Safe in CKD (monitor fluid balance/hyponatremia with high-dose infusions).',
      hypertension: 'SAFE in preeclampsia/HTN — unlike Methergin which is strictly contraindicated!',
    },
  },
  'drug-kapron': {
    activeIngredient: 'Tranexamic Acid 500 mg (Antifibrinolytic)',
    category: 'Hemorrhage, Emergency & OB/GYN',
    standardDose: 'PPH / Trauma: 1 g slow IV over 10 min (within 3 hrs) · PO: 500–1000 mg q8h',
    economicAlternatives: [
      {
        name: 'Kapron Amps & Tabs',
        note: 'Most widely stocked economical Egyptian Tranexamic Acid.',
      },
      {
        name: 'Cyclokapron equivalents',
        note: 'Economical local antifibrinolytic options.',
      },
    ],
    safety: {
      pregnancy: 'Safe and life-saving in PPH and indicated bleeding emergencies.',
      lactation: 'Safe during breastfeeding.',
      renal: 'Renally cleared; reduce dose in moderate-to-severe CKD.',
      hypertension: 'Safe for BP (contraindicated in active DVT/PE or upper urinary tract hematuria).',
    },
  },
  'drug-calcium': {
    activeIngredient: 'Emergency Resuscitation IV Agents (Calcium Gluconate 10%)',
    category: 'Resuscitation & Emergency',
    standardDose:
      'Ca Gluconate 10%: 10 mL slow IV over 3–5 min in hyperkalemia/MgSO4 toxicity · Adrenaline: 0.5 mg IM in anaphylaxis',
    economicAlternatives: [
      {
        name: 'Hospital ER Crash Cart Stock',
        note: 'Available free in every public and university hospital resuscitation room.',
      },
      {
        name: 'Adrenaline 1 mg/mL Amp + Syringe (vs EpiPen)',
        note: 'Costs pennies and delivers the exact life-saving 0.5 mg IM anaphylaxis dose.',
      },
    ],
    safety: {
      pregnancy: 'Life-saving resuscitation drugs (Adrenaline / Ca Gluconate) are NEVER withheld in pregnancy!',
      lactation: 'Safe in emergency resuscitation.',
      renal: 'Cardioprotective and life-saving in CKD hyperkalemia.',
      hypertension: 'Monitor BP and continuous ECG during slow IV administration.',
    },
  },
  'drug-antinal': {
    activeIngredient: 'Nifuroxazide 200 mg Caps / 220 mg/5 mL Susp',
    category: 'Gastroenterology',
    standardDose: 'Adults: 200 mg PO q6h · Children > 2 yrs: 5 mL PO TID',
    economicAlternatives: [
      {
        name: 'Antinal / Diax',
        note: 'Economical local intestinal antiseptics — remember viral gastroenteritis mainstay is ORS + Zinc!',
      },
      {
        name: 'Kapect Suspension',
        note: 'Gentle soothing adjunct for mild non-invasive diarrhea.',
      },
    ],
    safety: {
      pregnancy: 'Minimal systemic absorption; prioritize ORS first and consult obstetrician.',
      lactation: 'Generally safe due to negligible systemic absorption.',
      renal: 'Not systemically absorbed — safe in CKD.',
      hypertension: 'Safe in HTN.',
    },
  },
  'drug-buscopan': {
    activeIngredient: 'Hyoscine Butylbromide 10 mg Tabs / 20 mg Amp (Antispasmodic)',
    category: 'Colic & Antispasmodics',
    standardDose: '10–20 mg PO q8h PRN or 20 mg slow IV/IM for acute visceral colic',
    economicAlternatives: [
      {
        name: 'Buscopan / Buscamol',
        note: 'Very economical; Visceralgine (Tiemonium) is another widely used Egyptian ER antispasmodic.',
      },
      {
        name: 'Spasmofree',
        note: 'Economical local antispasmodic option.',
      },
    ],
    safety: {
      pregnancy: 'Generally safe for colic after 1st trimester at standard doses.',
      lactation: 'Acceptable PRN for short duration (frequent use may mildly decrease milk flow).',
      renal: 'Safe in CKD without adjustment.',
      hypertension: 'Safe for BP (AVOID in BPH/urinary retention, narrow-angle glaucoma, or tachyarrhythmia).',
    },
  },
  'drug-motilium': {
    activeIngredient: 'Domperidone 10 mg (Prokinetic / Antiemetic)',
    category: 'Gastroenterology & Antiemetics',
    standardDose: '10 mg PO TID 30 min before meals for shortest duration (≤ 7 days)',
    economicAlternatives: [
      {
        name: 'Gastromotil / Motinorm / Farcometil 10 mg',
        note: 'Economical Egyptian Domperidone at half the cost of Motilium.',
      },
      {
        name: 'Ondansetron (Danset) for severe vomiting',
        note: 'Safer than Metoclopramide in children and young adults (no dystonia).',
      },
    ],
    safety: {
      pregnancy: 'Prefer Vitamin B6/Meclizine or Ondansetron for pregnancy nausea.',
      lactation: 'Safe during breastfeeding.',
      renal: 'Reduce frequency to OD or BID in severe CKD.',
      hypertension: 'Safe for BP (AVOID in QTc prolongation, electrolyte deficits, or strong CYP3A4 inhibitors).',
    },
  },
  'drug-zyrtec': {
    activeIngredient: 'Cetirizine 10 mg / Fexofenadine 120–180 mg (2nd-Gen Antihistamine)',
    category: 'Allergy & ENT',
    standardDose: 'Cetirizine 10 mg PO QHS · Fexofenadine 120–180 mg PO OD (non-sedating)',
    economicAlternatives: [
      {
        name: 'Cetirizine / Histazine-1 10 mg',
        note: 'Very economical exact equivalents to Zyrtec 10 mg.',
      },
      {
        name: 'Fexodine / Allersoothe / Mosedin',
        note: 'Economical local equivalents for Telfast and Claritin.',
      },
    ],
    safety: {
      pregnancy: 'Cetirizine and Loratadine are among the safest antihistamines in pregnancy.',
      lactation: 'Loratadine and Cetirizine are safe during breastfeeding.',
      renal: 'Halve Cetirizine dose to 5 mg OD in moderate-to-severe CKD.',
      hypertension: 'Safe in HTN (WATCH OUT for combo cold pills with Pseudoephedrine like Congestal — they raise BP!).',
    },
  },
  'drug-fucidin': {
    activeIngredient: 'Fusidic Acid 2% (Topical Cream / Ointment)',
    category: 'Dermatology & Wounds',
    standardDose: 'Apply thin layer topically to clean lesion BID–TID × 7 days',
    economicAlternatives: [
      {
        name: 'Fusi / Fusiderm / Fucibact 2%',
        note: 'Economical Egyptian Fusidic Acid 2% matching original Fucidin.',
      },
      {
        name: 'Garamycin Cream',
        note: 'Low-cost primary care alternative when Fusidic Acid is unavailable.',
      },
    ],
    safety: {
      pregnancy: 'Completely safe for topical use in pregnancy.',
      lactation: 'Safe (wipe clean before nursing if applied near breast).',
      renal: 'Topical — 100% safe in CKD.',
      hypertension: 'Topical — 100% safe in HTN.',
    },
  },
  'drug-feroglobin': {
    activeIngredient: 'Iron + Folic Acid + Vitamin B12 (Hematinic)',
    category: 'Hematology, Internal Medicine & OB/GYN',
    standardDose: '1–2 caps PO OD (for true IDA in pregnancy/pediatrics, give elemental iron between meals with Vitamin C)',
    economicAlternatives: [
      {
        name: 'Haemojet / Ferose / Fefol',
        note: 'Higher elemental iron content for true iron-deficiency anemia at lower cost!',
      },
      {
        name: 'Primary Care Iron Tablets',
        note: 'Provided free to pregnant women and children in public health units.',
      },
    ],
    safety: {
      pregnancy: 'Essential and completely safe from 2nd trimester for anemia prevention and treatment.',
      lactation: 'Safe and beneficial postpartum.',
      renal: 'Safe in CKD (separate from calcium, antacids, and tea by 2 hours).',
      hypertension: 'Completely safe in HTN (counsel patient that iron turns stools harmlessly dark).',
    },
  },
  'drug-lactulose': {
    activeIngredient: 'Lactulose Oral Solution (Osmotic Laxative & Hepatic Encephalopathy)',
    category: 'Hepatology & Gastroenterology',
    standardDose: 'Constipation: 15–30 mL PO OD · Hepatic encephalopathy: 30 mL PO q6h titrated to 2–3 soft stools/day',
    economicAlternatives: [
      {
        name: 'Sedalac / Laxolac Syrup',
        note: 'Exact Egyptian Lactulose equivalents to Duphalac at lower cost.',
      },
      {
        name: 'Rifaximin (Gastrobiotic / Trencedia)',
        note: 'Economical local Rifaximin for recurrent hepatic encephalopathy prophylaxis.',
      },
    ],
    safety: {
      pregnancy: 'First-line safest osmotic laxative in pregnancy!',
      lactation: '100% safe during breastfeeding.',
      renal: 'Completely safe in CKD and cirrhosis.',
      hypertension: 'Safe in HTN — not systemically absorbed.',
    },
  },
  'drug-marevan': {
    activeIngredient: 'Warfarin 1 / 3 / 5 mg (Vitamin K Antagonist)',
    category: 'Cardiology & Anticoagulation',
    standardDose: 'Titrate strictly to target INR (typically 2.0–3.0; 2.5–3.5 for mechanical mitral valves)',
    economicAlternatives: [
      {
        name: 'Marevan 1 mg / 3 mg / 5 mg',
        note: 'Very affordable; never alter dose without recent INR verification.',
      },
      {
        name: 'Rivaroxaban (Xarelto / Rivarospire)',
        note: 'Non-valvular AF / VTE option without INR monitoring (higher cost; NEVER for mechanical valves!).',
      },
    ],
    safety: {
      pregnancy: 'CONTRAINDICATED in pregnancy (teratogenic & fetal bleeding); switch to LMWH (Clexane)!',
      lactation: 'Safe during breastfeeding (negligible milk transfer).',
      renal: 'Preferred over DOACs in severe CKD / ESRD with close INR monitoring.',
      hypertension: 'Avoid with uncontrolled BP > 180/110 (ICH risk); beware INR spikes with Metronidazole & NSAIDs!',
    },
  },
  'drug-oplex': {
    activeIngredient: 'Antitussive / Expectorant Cough Syrup',
    category: 'Pulmonology & Outpatient',
    standardDose: '5–10 mL PO TID (dry cough: Oplex-N · productive cough: mucolytic e.g. Acetylcysteine)',
    economicAlternatives: [
      {
        name: 'Oplex / Bronchicum / Guava Syrup',
        note: 'Economical symptomatic cough syrups in Egyptian pharmacies.',
      },
      {
        name: 'Acetylcysteine 200 / 600 mg Sachets',
        note: 'Economical and effective mucolytic for thick sputum.',
      },
    ],
    safety: {
      pregnancy: 'Prefer safe herbal options (Guava / Ivy leaf) and consult obstetrician.',
      lactation: 'Choose simple mucolytics free of codeine or decongestants.',
      renal: 'Acetylcysteine is completely safe in CKD.',
      hypertension: 'AVOID Pseudoephedrine-containing cough/cold formulas (e.g., Tussivan-N / Congestal) in HTN!',
    },
  },
  'drug-saline': {
    activeIngredient: 'Isotonic IV Crystalloids (0.9% NaCl / Ringer Lactate)',
    category: 'IV Fluids & Emergency',
    standardDose: 'Resuscitation bolus: 500–1000 mL adults (20 mL/kg pediatrics) · Maintenance: ~100 mL/hr',
    economicAlternatives: [
      {
        name: 'El-Nasr / Otsuka Local IV Bottles',
        note: 'Universally available at nominal cost across all Egyptian hospitals and pharmacies.',
      },
    ],
    safety: {
      pregnancy: 'Safe in pregnancy (restrict rate closely in preeclampsia to prevent pulmonary edema).',
      lactation: '100% safe.',
      renal: 'Monitor JVP/lungs carefully in ESRD/anuria; avoid K+-containing Ringer in severe hyperkalemia.',
      hypertension: 'Titrate cautiously in heart failure and severe HTN to prevent flash pulmonary edema.',
    },
  },
};

/**
 * Returns a localized version of `DrugFormularyEntry` for English (`lang === 'en'`) or
 * preserves the Arabic original when `lang === 'ar'`.
 */
export function localizeFormularyEntry(
  entry: DrugFormularyEntry,
  lang: 'ar' | 'en',
  curatedId?: string | null
): DrugFormularyEntry {
  if (lang !== 'en') return entry;

  const lookupId = curatedId || (entry.id.startsWith('drug-') ? entry.id : null);
  const overlay = lookupId ? EGYPTIAN_DRUG_FORMULARY_EN[lookupId] : undefined;

  if (overlay) {
    return {
      ...entry,
      // Keep exact market activeIngredient if already English, otherwise overlay English
      activeIngredient: /[\u0600-\u06FF]/.test(entry.activeIngredient)
        ? overlay.activeIngredient
        : entry.activeIngredient || overlay.activeIngredient,
      category: /[\u0600-\u06FF]/.test(entry.category) ? overlay.category : entry.category || overlay.category,
      standardDose: overlay.standardDose,
      economicAlternatives: overlay.economicAlternatives,
      safety: {
        pregnancy: { level: entry.safety.pregnancy.level, note: overlay.safety.pregnancy },
        lactation: { level: entry.safety.lactation.level, note: overlay.safety.lactation },
        renal: { level: entry.safety.renal.level, note: overlay.safety.renal },
        hypertension: { level: entry.safety.hypertension.level, note: overlay.safety.hypertension },
      },
    };
  }

  // Generic uncurated market drug in English mode — replace Arabic boilerplate cleanly!
  return {
    ...entry,
    activeIngredient: /[\u0600-\u06FF]/.test(entry.activeIngredient)
      ? 'Check package insert for active ingredient'
      : entry.activeIngredient,
    category: /[\u0600-\u06FF]/.test(entry.category) ? 'Egyptian Market' : entry.category,
    standardDose: /[\u0600-\u06FF]/.test(entry.standardDose)
      ? 'Verify standard dosing by age, weight, indication, and renal/hepatic function per package insert.'
      : entry.standardDose,
    economicAlternatives: entry.economicAlternatives.filter(
      (a) => !/[\u0600-\u06FF]/.test(a.name) && !/[\u0600-\u06FF]/.test(a.note)
    ),
    safety: {
      pregnancy: {
        level: entry.safety.pregnancy.level,
        note: /[\u0600-\u06FF]/.test(entry.safety.pregnancy.note)
          ? 'Verify pregnancy safety category before prescribing.'
          : entry.safety.pregnancy.note,
      },
      lactation: {
        level: entry.safety.lactation.level,
        note: /[\u0600-\u06FF]/.test(entry.safety.lactation.note)
          ? 'Verify lactation compatibility before prescribing.'
          : entry.safety.lactation.note,
      },
      renal: {
        level: entry.safety.renal.level,
        note: /[\u0600-\u06FF]/.test(entry.safety.renal.note)
          ? 'Check if renal dose adjustment (eGFR/CrCl) is required.'
          : entry.safety.renal.note,
      },
      hypertension: {
        level: entry.safety.hypertension.level,
        note: /[\u0600-\u06FF]/.test(entry.safety.hypertension.note)
          ? 'Review cardiovascular & antihypertensive interactions.'
          : entry.safety.hypertension.note,
      },
    },
  };
}
