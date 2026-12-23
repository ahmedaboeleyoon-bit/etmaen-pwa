import type {
  ClinicalQuestion,
  GlossaryTerm,
  ReviewStageContent,
  StudyCard,
  TopicStations,
} from '../types';
import type { TopicStationPack } from './topicStationsMap';

export interface TopicEnOverlay {
  title: string;
  summary: string;
  stageTitle?: string;
  cards: [StudyCard, StudyCard, StudyCard, StudyCard];
  questions: ClinicalQuestion[];
  stages: {
    stage2: ReviewStageContent;
    stage3: ReviewStageContent;
    stage4: ReviewStageContent;
  };
  glossary: GlossaryTerm[];
  stations: TopicStations;
  extraQuestion4: ClinicalQuestion;
}

export const TOPICS_EN: Record<string, TopicEnOverlay> = {
  "seed-er-dka": {
    "title": "Diabetic Ketoacidosis (DKA)",
    "summary": "Step-by-step ER management of DKA in Egyptian emergency departments: IV fluids first, potassium second, then regular insulin.",
    "cards": [
      {
        "id": "scenario",
        "title": "ER Case Scenario",
        "subtitle": "Card 1 of 4",
        "content": "A 22-year-old man with known Type 1 DM is brought to the ER at 3:00 AM by his family with deep, rapid breathing (Kussmaul respiration), repeated vomiting, severe abdominal pain, and fruity acetone breath. He skipped his insulin injections for the past 2 days because he had a viral cold.",
        "bullets": [
          "Vitals: BP 95/60 mmHg, HR 124 bpm (Tachycardia), RR 30/min, Temp 37.8°C, SpO2 98%.",
          "Very dry tongue and sunken eyes (marked clinical dehydration).",
          "Bedside fingerstick RBS reads 'HI' (> 500 mg/dL)."
        ],
        "pearl": "Abdominal pain in DKA can mimic an acute surgical abdomen, yet it improves steadily as acidosis resolves!"
      },
      {
        "id": "red_flags",
        "title": "Red Flags",
        "subtitle": "Card 2 of 4",
        "content": "This patient requires close monitoring and hourly reassessment; any of the following mandates immediate ER senior and ICU escalation:",
        "bullets": [
          "Altered mental status (GCS < 12) or sudden severe headache (suspect Cerebral Edema, especially in children and young adults).",
          "Severe acidosis on ABG/VBG: pH < 7.0 or HCO3 < 5 mEq/L.",
          "Severe potassium derangement (Hypokalemia < 3.3 mEq/L or Hyperkalemia > 5.5 mEq/L with ECG changes).",
          "Persistent hypotension (BP < 90/60 mmHg) despite the first liter of fluids, or signs of concomitant sepsis."
        ],
        "pearl": "Never be falsely reassured by young age; severe DKA warrants an ICU bed and continuous cardiac monitoring."
      },
      {
        "id": "labs",
        "title": "Essential Labs & Workup",
        "subtitle": "Card 3 of 4",
        "content": "Draw baseline labs while securing two large-bore IV cannulas (18G) before IV fluids alter the biochemical picture:",
        "bullets": [
          "Immediate RBS + urine dipstick for ketones (Urine Acetone) — or serum beta-hydroxybutyrate if available.",
          "ABG or VBG to measure pH, HCO3, and calculate Anion Gap (elevated > 12).",
          "Serum electrolytes (Na, K) + renal function (KFT) — serum K+ dictates WHEN it is safe to start insulin!",
          "CBC + CRP + ECG (monitor K+ effects and rule out silent MI as a trigger in older adults) + urinalysis / CXR to search for underlying infection."
        ],
        "pearl": "Remember the 5 I's of DKA precipitants: Infection, Insulin missed, Infarction, Inflammation, Intoxication."
      },
      {
        "id": "treatment",
        "title": "Management & Egyptian Trade Names",
        "subtitle": "Card 4 of 4",
        "content": "The golden ER sequence: IV fluids first -> Potassium second -> Regular IV insulin third!",
        "bullets": [
          "1) IV Fluids: 1 L Normal Saline 0.9% over the first hour, then 500 mL/hr guided by dehydration and BP. Once RBS falls below 250 mg/dL, switch to 5% dextrose with saline (D5 0.45% or D5NS) to prevent sudden hypoglycemia.",
          "2) Potassium (KCl ampoules): If K+ < 3.3 mEq/L, HOLD insulin and replace potassium first (20–40 mEq/L). If K+ is 3.3–5.2 mEq/L, add 20–30 mEq per liter of IV fluid. If K+ > 5.2 mEq/L, hold potassium and recheck in 2 hours.",
          "3) Regular Insulin (Actrapid or Humulin R): fixed-rate IV infusion at 0.1 unit/kg/hr via syringe pump — e.g., a 70 kg patient gets 7 units/hr (50 units Actrapid in 50 mL NS at 7 mL/hr).",
          "4) Monitoring & Transition: RBS q1h + VBG and K+ q2h; treat the precipitant (e.g., Ceftriaxone / Xone for bacterial infection). Stop IV insulin ONLY after anion gap closure AND 1–2 hours after giving the first subcutaneous (SC) basal-bolus dose (e.g., Lantus + Actrapid)."
        ],
        "pearl": "NEVER stop IV insulin just because RBS hits 200 mg/dL! Resolution requires a closed Anion Gap, pH > 7.3, and HCO3 > 18 mEq/L."
      }
    ],
    "questions": [
      {
        "id": "dka-q1",
        "stem": "A DKA patient arrives in the ER with RBS = 480 mg/dL, pH = 7.12, and serum K+ = 3.0 mEq/L. What is the safest and most appropriate immediate action?",
        "options": [
          "Start Actrapid IV infusion STAT to rapidly lower blood glucose",
          "Hold insulin temporarily and start Normal Saline + IV KCl replacement until serum K+ rises above 3.3 mEq/L",
          "Give IV Sodium Bicarbonate STAT to raise the pH",
          "Give a subcutaneous Lantus dose and discharge the patient home"
        ],
        "correctIndex": 1,
        "explanation": "Giving insulin when serum K+ is < 3.3 mEq/L drives potassium intracellularly and can trigger lethal hypokalemia and cardiac arrest! Always hold insulin and replace fluids + KCl first.",
        "deepExplanation": "Total body potassium is always depleted in DKA due to osmotic diuresis, even if initial serum levels appear normal or elevated from acidosis. A presenting K+ < 3.3 indicates profound depletion — strict rule: Fluids + KCl first, then start Actrapid once K+ >= 3.3 mEq/L."
      },
      {
        "id": "dka-q2",
        "stem": "After 4 hours of Normal Saline and Actrapid IV infusion for DKA, RBS is now 220 mg/dL, but pH remains 7.21 and Anion Gap is 18. What should you do next?",
        "options": [
          "Stop IV insulin immediately because glucose has improved",
          "Add 5% Dextrose (D5) to the IV fluids while continuing IV insulin at an adjusted rate until acidosis resolves",
          "Double the insulin infusion rate to close the gap rapidly",
          "Switch the patient immediately to oral hypoglycemic tablets"
        ],
        "correctIndex": 1,
        "explanation": "Glucose drops faster than ketones clear! Once RBS <= 250 mg/dL, add D5 to the IV fluids and keep IV insulin running until the anion gap closes and pH rises > 7.3.",
        "deepExplanation": "The goal of insulin in DKA is not just lowering glucose, but halting lipolysis and ketogenesis. Stopping insulin at RBS 220 causes immediate rebound ketoacidosis; adding D5 prevents hypoglycemia while insulin clears ketones."
      },
      {
        "id": "dka-q3",
        "stem": "A DKA patient has recovered with pH = 7.35, HCO3 = 20 mEq/L, Anion Gap = 10, and is now able to eat. How do you safely transition from IV insulin to SC insulin?",
        "options": [
          "Stop the IV infusion immediately and start SC insulin the next morning",
          "Administer SC insulin and overlap with the IV infusion for 1–2 hours before stopping the pump",
          "Stop the IV infusion for 2 hours, then administer Lantus",
          "Continue the IV infusion for another 48 hours as a precaution"
        ],
        "correctIndex": 1,
        "explanation": "IV regular insulin has a half-life of only 5–10 minutes, whereas SC insulin takes 1–2 hours to take effect; a 1–2 hour overlap prevents rebound DKA!",
        "deepExplanation": "Stopping the Actrapid pump without overlapping SC basal-bolus insulin (e.g., Lantus + pre-meal Actrapid) leaves the patient with zero circulating insulin within 15 minutes and rapidly triggers rebound DKA."
      }
    ],
    "stages": {
      "stage2": {
        "stage": 2,
        "title": "Most Common ER Pitfalls",
        "subtitle": "Stage 2 — Day 1 Review",
        "dayLabel": "Day 1",
        "highlights": [
          "Routine Sodium Bicarbonate administration! Reserve it only for extreme cases (pH < 6.9), as it worsens hypokalemia and raises cerebral edema risk.",
          "Over-aggressive IV fluid rates in elderly or CHF patients, precipitating acute pulmonary edema.",
          "Forgetting to hunt for the underlying trigger (UTI, pneumonia, or silent ACS in older adults)."
        ],
        "clinicalBody": "In busy ER shifts, clinicians often track fingerstick RBS alone while forgetting q2h electrolytes and VBG. Aim for a smooth glucose decline of 50–75 mg/dL per hour rather than a precipitous drop that stresses brain cells.",
        "question": {
          "id": "dka-s2-q",
          "stem": "A 55-year-old DKA patient has pH = 7.14, HCO3 = 11 mEq/L, and K+ = 4.2 mEq/L. A colleague insists on pushing 2 ampoules of IV Sodium Bicarbonate STAT. What is your clinical judgment?",
          "options": [
            "Correct — bicarbonate is always required whenever pH < 7.2",
            "Incorrect — routine bicarbonate is NOT recommended when pH >= 6.9 because it worsens hypokalemia and cerebral edema without improving outcomes",
            "Give bicarbonate only if the patient has hypertension",
            "Give bicarbonate instead of Normal Saline"
          ],
          "correctIndex": 1,
          "explanation": "International guidelines advise against routine bicarbonate in DKA as long as pH >= 6.9; IV fluids and insulin naturally regenerate bicarbonate as ketones are metabolized.",
          "deepExplanation": "Exogenous bicarbonate causes paradoxical CNS acidosis via CO2 diffusion, impairs oxygen unloading from hemoglobin, and drives potassium sharply downward."
        }
      },
      "stage3": {
        "stage": 3,
        "title": "Differential Diagnosis (DDx) & Tricky Twist",
        "subtitle": "Stage 3 — Day 3 Review",
        "dayLabel": "Day 3",
        "highlights": [
          "Euglycemic DKA: full-blown ketoacidosis despite RBS < 250 mg/dL! Suspect immediately in patients on SGLT2 inhibitors (Forxiga / Jardiance) or pregnant patients.",
          "HHS: extreme hyperglycemia (> 600 mg/dL) and profound dehydration in elderly patients, but pH > 7.3 with minimal/no ketones.",
          "Lactic Acidosis (sepsis/shock) or Uremia: high anion gap metabolic acidosis without significant ketonemia/ketonuria."
        ],
        "clinicalBody": "The biggest ER trap is ruling out DKA just because RBS is 190 mg/dL! With widespread SGLT2 inhibitor use in Egypt (Forxiga, Empacrystal, Mellitofix), patients can present with full Euglycemic DKA.",
        "question": {
          "id": "dka-s3-q",
          "stem": "A 48-year-old woman with Type 2 DM taking Empagliflozin (Jardiance) presents with tachypnea, vomiting, and abdominal pain. Labs: RBS = 188 mg/dL, pH = 7.16, HCO3 = 10, Urine Acetone +++, Anion Gap = 20. What is the diagnosis?",
          "options": [
            "Simple viral gastroenteritis since blood glucose is nearly normal",
            "SGLT2i-induced Euglycemic DKA — treat with full DKA protocol and add D5 early",
            "HHS caused by severe dehydration",
            "Anxiety-related hyperventilation syndrome"
          ],
          "correctIndex": 1,
          "explanation": "SGLT2 inhibitors excrete glucose in the urine, keeping RBS < 250 mg/dL despite true DKA! Stop the SGLT2i and run the full DKA protocol with D5 added upfront alongside insulin.",
          "deepExplanation": "Never rely on RBS alone: High Anion Gap Metabolic Acidosis + Ketonuria +++ confirms DKA. Hold the SGLT2 inhibitor and initiate fluids + D5 + Actrapid + K+ monitoring."
        }
      },
      "stage4": {
        "stage": 4,
        "title": "Cost-Effective Alternatives & Complications",
        "subtitle": "Stage 4 — Day 7 Review",
        "dayLabel": "Day 7",
        "highlights": [
          "If a syringe pump is unavailable in a peripheral hospital, mild-to-moderate DKA can be managed with a closely monitored q2h SC rapid-acting insulin protocol or carefully titrated IV drip with nursing supervision.",
          "Cost-effective Egyptian discharge insulins: Mixtard, Humulin N/R, or Insulagypt (under health insurance) instead of expensive pens for budget-limited patients, paired with thorough dosing education.",
          "Two deadliest complications: Cerebral Edema (headache, bradycardia, sudden obtundation -> treat with IV Mannitol or 3% Hypertonic Saline) and severe Hypokalemia."
        ],
        "clinicalBody": "Before discharging any DKA patient, your most vital prescription is 'Sick Day Rules' education: NEVER stop insulin when sick or febrile even if eating less — keep hydrating and check RBS q4h.",
        "question": {
          "id": "dka-s4-q",
          "stem": "An 11-year-old child receiving rapid IV fluids for DKA for 6 hours suddenly develops severe headache, recurrent vomiting, declining consciousness, and marked bradycardia. What is the first suspicion and action?",
          "options": [
            "Increase IV fluid rate because the child is still dehydrated",
            "Suspect Cerebral Edema: reduce IV fluids immediately, elevate head of bed 30°, and give IV Mannitol or 3% Hypertonic Saline STAT",
            "Give Voltaren for the headache and observe",
            "Give an extra large bolus of IV insulin"
          ],
          "correctIndex": 1,
          "explanation": "Severe headache + altered mental status + bradycardia (Cushing triad features) during pediatric DKA treatment indicates life-threatening Cerebral Edema requiring immediate Mannitol or 3% Saline!",
          "deepExplanation": "Cerebral edema is associated with overly rapid osmolarity drops and aggressive fluid administration. Do not delay Mannitol waiting for a head CT when clinical signs are overt — treat first, scan after stabilization."
        }
      }
    },
    "glossary": [
      {
        "term": "Kussmaul",
        "fullExpansion": "Kussmaul Respiration",
        "arabicMeaning": "Deep, rapid compensatory breathing pattern",
        "clinicalNote": "Pulmonary compensation blowing off CO2 to offset severe metabolic acidosis in DKA."
      },
      {
        "term": "Cerebral Edema",
        "fullExpansion": "Acute Brain Swelling",
        "arabicMeaning": "Acute swelling of brain parenchyma",
        "clinicalNote": "Most feared complication of DKA therapy, especially in children; presents with sudden headache, mental status drop, and bradycardia."
      }
    ],
    "stations": {
      "station1": {
        "vitals": [
          {
            "label": "BP",
            "value": "90/60",
            "unit": "mmHg",
            "status": "critical"
          },
          {
            "label": "HR",
            "value": "124",
            "unit": "bpm",
            "status": "critical"
          },
          {
            "label": "RR",
            "value": "30",
            "unit": "Kussmaul",
            "status": "warning"
          },
          {
            "label": "RBS",
            "value": "490",
            "unit": "mg/dL",
            "status": "critical"
          }
        ],
        "patientQuote": "Doctor, my son has been vomiting since dawn, his stomach hurts badly, he is breathing fast, and his breath smells like nail polish remover!",
        "decisionQuestion": "What is your very first action in minute one in the ER?",
        "options": [
          "Two 18G IV lines + 1 L Normal Saline 0.9% STAT while drawing KFT and serum electrolytes (K+)",
          "Give IV Actrapid insulin immediately to drop glucose before starting fluids or checking potassium"
        ],
        "correctIndex": 0,
        "instantFeedback": "Excellent decision! Rehydration and correcting dehydration come first, and you must NEVER start insulin before verifying serum K+.",
        "whyPhysiology": "Dehydration drives stress hormones and worsens acidosis; the first liter of saline restores renal perfusion to excrete ketones, whereas starting insulin before checking K+ can cause fatal hypokalemia."
      },
      "station2": {
        "whatHappens": "Absolute or relative insulin deficiency blocks cellular glucose uptake, forcing massive lipolysis that generates toxic ketone acids and severe osmotic fluid and electrolyte loss.",
        "commonCauses": [
          "Skipping or stopping insulin injections during a viral illness or poor oral intake",
          "Acute infection (pneumonia, UTI, abscess)",
          "New-onset Type 1 DM or silent MI in older adults"
        ],
        "redFlags": [
          {
            "text": "Serum K+ < 3.3 mEq/L on arrival",
            "whyNote": "Insulin shifts K+ intracellularly and can trigger immediate cardiac arrest or VF."
          },
          {
            "text": "Sudden severe headache with altered mental status or bradycardia in children (Cerebral Edema)",
            "whyNote": "Often triggered by overly rapid glucose/osmolarity decline; treat STAT with IV Mannitol."
          },
          {
            "text": "Severe acidosis pH < 7.0 or shock refractory to the first liter of fluids",
            "whyNote": "Indicates immediate need for ICU admission and continuous monitoring."
          }
        ]
      },
      "station3": {
        "subtitle": "Tap the highlighted red value to reveal the most critical warning before starting insulin",
        "labs": [
          {
            "id": "dka-rbs",
            "name": "RBS (Random Blood Sugar)",
            "normalRange": "70 - 140 mg/dL",
            "expectedHere": "> 250 mg/dL (may be lower with SGLT2i)",
            "whyNote": "Target a steady fall of 50–75 mg/dL/hr, and add D5 once RBS reaches 250 mg/dL."
          },
          {
            "id": "dka-abg",
            "name": "ABG / VBG (pH & HCO3)",
            "normalRange": "pH 7.35 - 7.45 · HCO3 22 - 26",
            "expectedHere": "pH < 7.30 · HCO3 < 15 - 18",
            "whyNote": "Venous blood gas (VBG) is completely adequate for q2h pH and HCO3 tracking without painful arterial punctures."
          },
          {
            "id": "dka-k",
            "name": "Potassium (K+)",
            "normalRange": "3.5 - 5.2 mEq/L",
            "expectedHere": "2.9 mEq/L (deceptively severe depletion!)",
            "isCritical": true,
            "redFlagReveal": "Most critical lab on the page! K+ = 2.9 mEq/L means total body stores are severely depleted; starting Actrapid right now will plummet serum K+ and cause lethal arrhythmia!",
            "whyNote": "K+ < 3.3 mandates holding insulin and infusing KCl in IV fluids until K+ exceeds 3.3 mEq/L."
          },
          {
            "id": "dka-ag",
            "name": "Anion Gap & Urine Acetone",
            "normalRange": "AG 8 - 12 · Acetone Negative",
            "expectedHere": "AG > 12 · Ketones ++/+++"
          }
        ]
      },
      "station4": {
        "erRx": [
          {
            "drug": "Normal Saline 0.9%",
            "dose": "1 L over first hour, then 500 mL/hr; switch to D5NS once RBS < 250 mg/dL",
            "egpPrice": "~20–30 EGP / bottle (free in ER)",
            "whyNote": "Replaces the massive 5–7 L deficit and restores renal perfusion before insulin."
          },
          {
            "drug": "KCl Ampoules (Potassium Chloride)",
            "dose": "If K+ < 3.3 hold insulin & give 20–40 mEq/L; if 3.3–5.2 add 20–30 mEq per liter",
            "egpPrice": "~15–25 EGP / ampoule (in ER)",
            "whyNote": "Insulin and acidosis correction shift K+ into cells, risking dangerous hypokalemia."
          },
          {
            "drug": "Actrapid (or Humulin R) IV Infusion",
            "dose": "0.1 unit/kg/hr (e.g., 70 kg -> 7 units/hr) via syringe pump",
            "egpPrice": "~95–130 EGP / vial (covered by insurance)",
            "whyNote": "Low fixed-rate infusion halts ketogenesis effectively without risking cerebral edema."
          }
        ],
        "homeRx": [
          {
            "drug": "Lantus + Actrapid (or Mixtard as a budget alternative)",
            "dose": "Overlap SC dose for 2 hours with IV infusion before stopping pump, then clinic basal-bolus regimen",
            "egpPrice": "Lantus ~170 EGP / pen · Mixtard ~80 EGP",
            "whyNote": "IV Actrapid lasts only 5–10 min; the 2-hour overlap prevents rebound DKA."
          },
          {
            "drug": "Sick Day Rules Counseling",
            "dose": "Never stop insulin during illness + check RBS q4h + maintain oral hydration",
            "egpPrice": "0 EGP (highest-value preventive prescription)"
          }
        ],
        "neverDo": [
          {
            "text": "NEVER start insulin before confirming serum K+ >= 3.3 mEq/L.",
            "whyNote": "Drops K+ precipitously and can cause cardiac arrest."
          },
          {
            "text": "NEVER give routine Sodium Bicarbonate when pH >= 6.9.",
            "whyNote": "Worsens hypokalemia and increases risk of cerebral edema."
          },
          {
            "text": "NEVER stop IV Actrapid simply because RBS hits 200 mg/dL while the Anion Gap is still open."
          }
        ]
      },
      "goldenRule": "Fluids first -> Check K+ before insulin -> Add dextrose below 250 mg/dL."
    },
    "extraQuestion4": {
      "id": "dka-q4",
      "stem": "A DKA patient's RBS drops to 210 mg/dL, but VBG has not been rechecked and the patient is not eating yet; a colleague suggests stopping IV fluids and insulin and discharging on oral pills. What is correct?",
      "options": [
        "Yes, reaching RBS 210 means DKA has completely resolved",
        "Switch IV fluid to D5-containing saline while continuing IV Actrapid until Anion Gap closes, pH > 7.3, and HCO3 > 18",
        "Give IV Sodium Bicarbonate and discharge",
        "Double the Actrapid rate to finish clearing ketones in 10 minutes"
      ],
      "correctIndex": 1,
      "explanation": "Ketones clear much more slowly than glucose; add D5 at RBS 250 to protect against hypoglycemia while continuing IV insulin until the anion gap closes.",
      "deepExplanation": "True DKA resolution is defined by a closed anion gap (< 12), pH > 7.3, and HCO3 > 18 — never by RBS alone."
    }
  },
  "seed-er-stemi": {
    "title": "Acute Myocardial Infarction (ACS / STEMI)",
    "summary": "The golden first 10 minutes for ER chest pain and immediate loading doses using Egyptian trade names.",
    "cards": [
      {
        "id": "scenario",
        "title": "ER Case Scenario",
        "subtitle": "Card 1 of 4",
        "content": "A 56-year-old man, smoker with HTN, walks into the ER at 11:00 PM clutching his central chest (Levine sign) complaining of 'crushing heaviness squeezing my chest' lasting 45 minutes, radiating to his left shoulder and jaw with cold sweats and nausea.",
        "bullets": [
          "Vitals: BP 145/90 mmHg, HR 102 bpm, RR 22/min, SpO2 96% on room air.",
          "Golden rule: obtain a 12-lead ECG within 10 minutes of door arrival before anything else!",
          "ECG shows clear ST-segment elevation in leads V1–V4 (Anterior STEMI)."
        ],
        "pearl": "Remember: in STEMI, NEVER wait for Troponin results to activate the cath lab! ECG alone confirms the diagnosis immediately."
      },
      {
        "id": "red_flags",
        "title": "Red Flags",
        "subtitle": "Card 2 of 4",
        "content": "Place the patient on continuous cardiac monitoring (defibrillator at bedside) and watch closely for these emergencies:",
        "bullets": [
          "Hypotension (BP < 90/60) with cold extremities and altered mentation = Cardiogenic Shock.",
          "Bilateral pulmonary crackles and severe dyspnea = Acute Pulmonary Edema.",
          "Lethal arrhythmias on monitor: VT, VF, or complete heart block (especially in Inferior STEMI).",
          "Sudden tearing chest pain radiating to the back with inter-arm BP difference -> rule out Aortic Dissection before giving ANY antithrombotic!"
        ],
        "pearl": "In Inferior STEMI (II, III, aVF), get right-sided leads (V4R) and avoid nitrates (Dinitra) if RV infarction is present, as nitrates crash BP!"
      },
      {
        "id": "labs",
        "title": "Essential Labs & Workup",
        "subtitle": "Card 3 of 4",
        "content": "Draw labs in parallel with treatment without delaying transfer to Primary PCI:",
        "bullets": [
          "Immediate 12-lead ECG (repeat q15–30min if initial tracing is normal and pain persists).",
          "Cardiac Troponin (confirms myocardial necrosis and diagnoses NSTEMI; repeat at 3 hours if initially negative).",
          "CBC (rule out severe anemia/thrombocytopenia before anticoagulation) + KFT (before cath contrast) + INR/PTT + RBS.",
          "Portable bedside CXR ONLY if it does not delay PCI, to assess pulmonary edema or widened mediastinum."
        ],
        "pearl": "Give supplemental O2 ONLY if SpO2 < 90% or dyspneic; unnecessary hyperoxia causes coronary vasoconstriction!"
      },
      {
        "id": "treatment",
        "title": "Management & Egyptian Trade Names",
        "subtitle": "Card 4 of 4",
        "content": "Immediate loading protocol and Primary PCI activation (Door-to-Balloon < 90–120 minutes):",
        "bullets": [
          "1) Aspirin (Aspocid 75mg or Jusprin 81mg): 300 mg chewed STAT (4 tablets Aspocid 75mg chewed immediately!).",
          "2) Second antiplatelet (P2Y12 inhibitor): Clopidogrel (Plavix / Myogrel / Stroka 75mg) 600 mg loading (8 tablets for PCI, or 300 mg for fibrinolysis) — or Ticagrelor (Brilique 90mg x 2 = 180 mg).",
          "3) Anticoagulation & Statin: IV Heparin or Clexane (Enoxaparin) per PCI protocol + high-intensity statin (Ator / Lipitor 80mg PO STAT).",
          "4) Pain relief: Dinitra 5mg SL if SBP > 100, no RV infarction, and no Sildenafil/PDE5i within 24–48h + small IV Morphine doses only for refractory severe pain.",
          "5) Reperfusion: urgent Primary PCI; if PCI cannot be achieved within 120 min, administer fibrinolysis (Streptokinase / Sedonase or Tenecteplase) within 30 min after screening contraindications."
        ],
        "pearl": "Mandatory question before Dinitra: 'Have you taken any erectile dysfunction medication (Viagra/Cialis) in the past 24–48 hours?' Combining them causes fatal hypotension!"
      }
    ],
    "questions": [
      {
        "id": "stemi-q1",
        "stem": "A 60-year-old man arrives with Inferior STEMI (ST elevation in II, III, aVF), BP 95/60 mmHg, elevated JVP, and completely clear lungs. Which medication is contraindicated right now?",
        "options": [
          "Aspocid 300mg chewed STAT",
          "Dinitra 5mg sublingual (SL)",
          "Cautious IV Normal Saline fluid bolus",
          "Preparing the patient for Primary PCI"
        ],
        "correctIndex": 1,
        "explanation": "Elevated JVP + clear lungs + hypotension in Inferior STEMI signals Right Ventricular Infarction! The RV is strictly preload-dependent, so nitrates dilate veins and cause catastrophic hypotension.",
        "deepExplanation": "Confirmed by ST elevation in V4R, RV infarction is managed with careful IV fluid boluses while strictly avoiding venodilators and diuretics such as Dinitra, Lasix, and Morphine."
      },
      {
        "id": "stemi-q2",
        "stem": "A patient with Anterior STEMI (V1–V4) has SpO2 = 97% on room air and breathes comfortably. What is the correct approach to oxygen therapy?",
        "options": [
          "Place on high-flow O2 mask at 10 L/min immediately",
          "Withhold supplemental oxygen as long as SpO2 >= 90% and there is no respiratory distress",
          "Administer prophylactic Ventolin nebulization",
          "Delay aspirin until SpO2 drops"
        ],
        "correctIndex": 1,
        "explanation": "Modern guidelines confirm oxygen in ACS should only be given if SpO2 < 90% or the patient is dyspneic; excess oxygen triggers coronary vasoconstriction and free-radical injury.",
        "deepExplanation": "The old MONA mnemonic is outdated: oxygen is not routine in normoxic patients, morphine is reserved for refractory pain, while aspirin and rapid reperfusion save myocardium."
      },
      {
        "id": "stemi-q3",
        "stem": "A patient presents with crushing chest pain for 1 hour. The initial ECG is completely normal, yet chest pain continues. What is the proper next step?",
        "options": [
          "Reassure, prescribe Controloc for GERD, and discharge immediately",
          "Keep on cardiac monitor, repeat ECG every 15–30 minutes, and draw serial Troponin (0h and 3h)",
          "Send home and schedule an outpatient echo next week",
          "Give IM Voltaren to see if the pain is musculoskeletal"
        ],
        "correctIndex": 1,
        "explanation": "A normal initial ECG NEVER excludes ACS! The patient may be evolving into STEMI, NSTEMI, or unstable angina — serial ECGs and serial troponins are essential for safety.",
        "deepExplanation": "NSAIDs like Voltaren are strictly contraindicated in ACS due to increased thrombosis and myocardial rupture risk, and relief with antacids never rules out cardiac ischemia."
      }
    ],
    "stages": {
      "stage2": {
        "stage": 2,
        "title": "Most Common ER Pitfalls",
        "subtitle": "Stage 2 — Day 1 Review",
        "dayLabel": "Day 1",
        "highlights": [
          "Swallowing enteric-coated aspirin whole delays absorption by 45 minutes! Always have the patient chew it.",
          "Waiting for Troponin results before transferring an obvious STEMI wastes viable myocardium.",
          "Giving Dinitra without checking BP or asking about PDE5 inhibitors (Viagra/Cialis)."
        ],
        "clinicalBody": "Watch out for silent or atypical MI in diabetics, elderly patients, and women: they often present only with sudden cold sweats, syncope, or epigastric discomfort without classic chest pain.",
        "question": {
          "id": "stemi-s2-q",
          "stem": "A 68-year-old diabetic woman presents with sudden nausea, cold diaphoresis, and mild epigastric pain without chest pain. Which initial test must NEVER be skipped?",
          "options": [
            "Gallbladder ultrasound only",
            "12-lead ECG within 10 minutes + bedside RBS",
            "Stool H. pylori antigen test",
            "Upright abdominal X-ray"
          ],
          "correctIndex": 1,
          "explanation": "Women, elderly, and diabetic patients frequently present with atypical ACS symptoms; immediate 12-lead ECG and RBS are top priorities.",
          "deepExplanation": "Diabetic autonomic neuropathy blunts typical anginal pain, causing MI to present as epigastric pain, sudden dyspnea, or unexplained syncope."
        }
      },
      "stage3": {
        "stage": 3,
        "title": "Differential Diagnosis (DDx) & Tricky Twist",
        "subtitle": "Stage 3 — Day 3 Review",
        "dayLabel": "Day 3",
        "highlights": [
          "The Deadly Six of chest pain: ACS, Aortic Dissection, PE, Tension Pneumothorax, Cardiac Tamponade, Esophageal Rupture.",
          "Aortic Dissection: sudden tearing pain to the back + > 20 mmHg BP difference between arms — giving anticoagulants or thrombolytics can be fatal!",
          "Pericarditis: diffuse concave-up ST elevation with PR depression and pleuritic pain relieved by leaning forward."
        ],
        "clinicalBody": "Before administering any anticoagulant or fibrinolytic for chest pain, check BP in both arms and carefully characterize the pain (crescendo pressure vs sudden tearing back pain).",
        "question": {
          "id": "stemi-s3-q",
          "stem": "A 62-year-old man with uncontrolled HTN arrives with sudden 'knife-like tearing pain between the shoulder blades.' Right arm BP is 185/105 and left arm BP is 140/85. What is the critical next step before any ACS drugs?",
          "options": [
            "Load Plavix and Clexane immediately",
            "Strongly suspect Aortic Dissection, obtain urgent CT Angiography, and withhold ALL antithrombotics",
            "Administer IV Streptokinase STAT",
            "Give an analgesic injection and discharge home"
          ],
          "correctIndex": 1,
          "explanation": "Sudden tearing interscapular pain with > 20 mmHg inter-arm BP differential is classic for Aortic Dissection — anticoagulants or thrombolytics here are fatal!",
          "deepExplanation": "Immediate Aortic Dissection therapy focuses on heart rate then BP control (IV beta-blocker first such as Labetalol/Esmolol) plus emergent cardiothoracic surgery consultation."
        }
      },
      "stage4": {
        "stage": 4,
        "title": "Cost-Effective Alternatives & Complications",
        "subtitle": "Stage 4 — Day 7 Review",
        "dayLabel": "Day 7",
        "highlights": [
          "Budget-friendly Egyptian post-PCI regimen: Aspocid 75mg + local Clopidogrel (Myogrel / Stroka) instead of Brilique if cost-constrained, emphasizing strict adherence to DAPT for 12 months!",
          "Gastric protection with DAPT: prescribe Pantoprazole (Controloc / Zurcal) rather than Omeprazole alongside Clopidogrel to avoid CYP2C19 inhibition.",
          "Early post-MI complications: heart failure, malignant arrhythmias, or mechanical rupture presenting with a new murmur and sudden shock."
        ],
        "clinicalBody": "Crucial Egyptian prescription pearl: avoid Omeprazole with Clopidogrel (Plavix) because it blunts prodrug activation via CYP2C19! Choose Pantoprazole (Controloc / Zurcal) instead.",
        "question": {
          "id": "stemi-s4-q",
          "stem": "A patient discharged after coronary stenting on Aspocid and Plavix (Clopidogrel) requires PPI gastroprotection. Which option best avoids drug-drug interaction?",
          "options": [
            "Omeprazole 40mg OD",
            "Pantoprazole (Controloc) 40mg OD",
            "Stop Plavix and switch to Voltaren",
            "Give aspirin twice daily without a PPI"
          ],
          "correctIndex": 1,
          "explanation": "Pantoprazole (Controloc) has minimal interaction with CYP2C19 needed to activate Clopidogrel, unlike Omeprazole which reduces its antiplatelet efficacy.",
          "deepExplanation": "Blunting Clopidogrel activity after stent placement risks catastrophic acute stent thrombosis; Pantoprazole is the guideline-preferred PPI."
        }
      }
    },
    "glossary": [
      {
        "term": "DAPT",
        "fullExpansion": "Dual Antiplatelet Therapy",
        "arabicMeaning": "Combined aspirin plus P2Y12 inhibitor therapy",
        "clinicalNote": "Aspirin + P2Y12 inhibitor (Plavix or Brilique); premature discontinuation after stenting risks lethal stent thrombosis."
      },
      {
        "term": "Aortic Dissection",
        "fullExpansion": "Tear in the Inner Layer of the Aorta",
        "arabicMeaning": "Intimal tear splitting the aortic wall",
        "clinicalNote": "Sudden tearing chest pain radiating to the back with inter-arm BP differential; antithrombotics are strictly contraindicated."
      }
    ],
    "stations": {
      "station1": {
        "vitals": [
          {
            "label": "BP",
            "value": "145/90",
            "unit": "mmHg",
            "status": "normal"
          },
          {
            "label": "HR",
            "value": "108",
            "unit": "bpm",
            "status": "warning"
          },
          {
            "label": "SpO2",
            "value": "97",
            "unit": "%",
            "status": "normal"
          },
          {
            "label": "Pain",
            "value": "9/10",
            "unit": "Crushing",
            "status": "critical"
          }
        ],
        "patientQuote": "Doctor, it feels like a heavy stone has been sitting on my chest for an hour, going down my left arm, and I'm drenched in sweat!",
        "decisionQuestion": "What is your first action within the first 10 minutes on the ER bed?",
        "options": [
          "Immediate 12-lead ECG and chew 4 tablets Aspocid 75mg (300mg) if no contraindications",
          "Give IM Voltaren for pain and send for routine CXR and abdominal ultrasound"
        ],
        "correctIndex": 0,
        "instantFeedback": "Spot on! 'Time is myocardium': a 12-lead ECG within 10 min and chewed Aspocid save heart muscle, whereas NSAIDs are contraindicated!",
        "whyPhysiology": "Fresh coronary thrombus is driven by platelet aggregation; chewing Aspocid 300mg inhibits TXA2 within minutes, whereas NSAIDs increase free-wall rupture and mortality."
      },
      "station2": {
        "whatHappens": "Sudden complete occlusion of a coronary artery by thrombus over a ruptured atherosclerotic plaque, starving myocardium of oxygen minute by minute.",
        "commonCauses": [
          "Plaque rupture in a smoker or patient with uncontrolled DM or HTN",
          "Severe hyperlipidemia with non-adherence to antiplatelets",
          "Acute thrombosis triggered by severe physical stress or dehydration in elderly patients"
        ],
        "redFlags": [
          {
            "text": "ST elevation in V1–V4 or Inferior leads (II, III, aVF)",
            "whyNote": "Signifies complete vessel occlusion needing immediate reperfusion (Primary PCI < 90–120 min or fibrinolysis)."
          },
          {
            "text": "Sudden tearing back pain + inter-arm BP difference (Aortic Dissection)",
            "whyNote": "NEVER give aspirin, heparin, or thrombolytics — the patient will exsanguinate!"
          },
          {
            "text": "Hypotension in Inferior STEMI (Right Ventricular involvement)",
            "whyNote": "Sublingual Dinitra will crash BP immediately! Obtain V4R first."
          }
        ]
      },
      "station3": {
        "subtitle": "Tap the critical ECG finding to reveal the decisive action",
        "labs": [
          {
            "id": "stemi-ecg",
            "name": "12-Lead ECG",
            "normalRange": "Isoelectric ST segment at baseline",
            "expectedHere": "ST Elevation >= 1–2 mm in >= 2 contiguous leads",
            "isCritical": true,
            "redFlagReveal": "STEMI NEVER waits for Troponin! Once ST elevation appears with ischemic chest pain: activate PCI STAT (Door-to-Balloon < 90 min) or fibrinolysis (< 30 min)!",
            "whyNote": "Troponin can remain negative for the first 2–3 hours; ECG plus clinical presentation guides immediate reperfusion."
          },
          {
            "id": "stemi-trop",
            "name": "Troponin I",
            "normalRange": "< 0.04 ng/mL",
            "expectedHere": "Rises after 3–4 hours (repeat at 3h if initial draw is negative)"
          },
          {
            "id": "stemi-kft",
            "name": "KFT & Electrolytes (K+, Mg, Cr)",
            "normalRange": "K+ 3.5 - 5.2 · Cr 0.6 - 1.2 mg/dL",
            "expectedHere": "Check K+ to prevent arrhythmias and Cr before cath contrast"
          },
          {
            "id": "stemi-cbc",
            "name": "CBC + Coagulation + RBS",
            "normalRange": "Plt > 150k · INR ~1.0",
            "expectedHere": "Rule out severe anemia or active bleeding prior to anticoagulation"
          }
        ]
      },
      "station4": {
        "erRx": [
          {
            "drug": "Aspocid 75mg (4 tablets = 300mg chewed)",
            "dose": "Chewed STAT in ER after excluding active bleeding and Aortic Dissection",
            "egpPrice": "~12–20 EGP / box",
            "whyNote": "Chewing enables rapid buccal and gastric absorption within minutes."
          },
          {
            "drug": "Plavix (Clopidogrel 300–600mg) or Brilique 180mg",
            "dose": "Load 8 tabs Plavix 75mg for PCI (or 4 tabs for fibrinolysis); or Brilique 180mg for PCI",
            "egpPrice": "Plavix ~260 EGP · Clopidex/Myogrel generics ~75 EGP",
            "whyNote": "Dual antiplatelet coverage (DAPT) prevents vessel re-occlusion and stent thrombosis."
          },
          {
            "drug": "Clexane (Enoxaparin) or IV Heparin",
            "dose": "Clexane 1 mg/kg SC (after 30mg IV bolus per protocol) or IV Heparin in cath lab",
            "egpPrice": "~110–145 EGP / syringe (covered by insurance)"
          },
          {
            "drug": "Ator (Atorvastatin 80mg)",
            "dose": "80mg PO STAT once to stabilize the coronary plaque",
            "egpPrice": "~45–65 EGP / strip (two Ator 40mg tabs)"
          }
        ],
        "homeRx": [
          {
            "drug": "Aspocid 75–100mg + Clopidex / Plavix 75mg (DAPT)",
            "dose": "Daily post-stent without missing a single dose for 12 months",
            "egpPrice": "~95–130 EGP / month using Egyptian generic"
          },
          {
            "drug": "Ator 40–80mg + Concor (titrated to BP & HR)",
            "dose": "Ator QHS for lipids + Concor QAM for cardioprotection",
            "egpPrice": "~75–110 EGP / month"
          }
        ],
        "neverDo": [
          {
            "text": "NEVER wait for Troponin to start treatment for a clear STEMI on ECG!"
          },
          {
            "text": "NEVER give Dinitra / Isoket in Inferior STEMI before checking V4R and confirming adequate BP!",
            "whyNote": "RV infarction is preload-dependent; venodilators trigger sudden cardiogenic shock."
          },
          {
            "text": "NEVER prescribe NSAIDs (Voltaren / Cataflam / Ketolac) for ischemic chest pain."
          }
        ]
      },
      "goldenRule": "ECG within 10 minutes -> Chew Aspocid -> Open the occluded artery ASAP."
    },
    "extraQuestion4": {
      "id": "stemi-q4",
      "stem": "A 58-year-old man arrives 1 hour after Inferior STEMI onset at a peripheral hospital without PCI capability. The nearest cath lab is 3 hours away, and he has no bleeding contraindications. What is the best reperfusion strategy?",
      "options": [
        "Manage with analgesics and wait until morning",
        "Administer IV fibrinolysis STAT (Streptokinase / Sedonase or Tenecteplase) within 30 minutes of arrival, then transfer to a PCI center",
        "Give 100% oxygen only and discharge",
        "Give IM Voltaren to reduce inflammation"
      ],
      "correctIndex": 1,
      "explanation": "Golden rule: when Primary PCI cannot be performed within 120 minutes of diagnosis, give IV fibrinolytic therapy (e.g., Streptokinase available in Egyptian hospitals) within 30 minutes, then transfer for pharmaco-invasive PCI.",
      "deepExplanation": "Always verify fibrinolytic contraindications first (prior intracranial hemorrhage, ischemic stroke within 3 months, recent major surgery, uncontrolled BP > 180/110, or suspected aortic dissection)."
    }
  },
  "seed-im-asthma": {
    "title": "Acute Asthma Exacerbation",
    "summary": "Rapid severity assessment, nebulizer protocols with Egyptian brands, and recognizing life-threatening Silent Chest.",
    "cards": [
      {
        "id": "scenario",
        "title": "Internal Medicine & ER Case Scenario",
        "subtitle": "Card 1 of 4",
        "content": "A 26-year-old woman with childhood asthma arrives after a dust storm sitting upright leaning forward, speaking only in broken words, with audible chest wheezing and intense dry cough.",
        "bullets": [
          "Vitals: RR 28/min, HR 118 bpm (Tachycardia), SpO2 91% on room air, BP 125/80 mmHg.",
          "Visible accessory neck muscle use during inspiration.",
          "Rapid classification: Acute Severe Asthma based on inability to complete a full sentence in one breath."
        ],
        "pearl": "Speech is your fastest bedside severity gauge: full sentences = mild/moderate, single words = severe, unable to speak or drowsy = life-threatening!"
      },
      {
        "id": "red_flags",
        "title": "Red Flags",
        "subtitle": "Card 2 of 4",
        "content": "Any single sign below defines Life-Threatening Asthma and demands immediate ICU and anesthesia notification:",
        "bullets": [
          "Silent Chest: disappearance of wheezing alongside clinical worsening means near-total airway obstruction — NOT improvement!",
          "SpO2 < 92%, cyanosis, severe exhaustion, or altered mental status.",
          "Bradycardia or hypotension replacing prior tachycardia.",
          "Elevated PaCO2 on ABG (or even a 'normal' PaCO2 of 40–45 mmHg in a severely tachypneic patient!) = impending respiratory arrest."
        ],
        "pearl": "In an actively tachypneic asthmatic, PaCO2 should be low (< 35); a rising or 'normal' PaCO2 signals respiratory muscle fatigue and imminent arrest!"
      },
      {
        "id": "labs",
        "title": "Essential Labs & Workup",
        "subtitle": "Card 3 of 4",
        "content": "Start O2 and bronchodilator nebulization immediately — NEVER delay therapy for labs or imaging:",
        "bullets": [
          "Continuous pulse oximetry (SpO2), RR, and HR reassessment before and after each nebulizer session.",
          "Obtain ABG in severe exacerbations or if SpO2 < 92% to monitor PaCO2 and pH.",
          "CXR is NOT routine — order only if suspecting pneumonia (fever, purulent sputum), pneumothorax, or poor treatment response.",
          "Check serum K+ after repeated SABA nebulizations, as beta-2 agonists can cause transient hypokalemia."
        ],
        "pearl": "Re-auscultate the chest after every nebulizer treatment to verify air entry is actually improving rather than declining!"
      },
      {
        "id": "treatment",
        "title": "Management & Egyptian Trade Names",
        "subtitle": "Card 4 of 4",
        "content": "Structured first-hour therapy (O2 + dual bronchodilators + early systemic steroids):",
        "bullets": [
          "1) Oxygen: titrate to maintain SpO2 93%–95% (higher target than COPD).",
          "2) Nebulization (SABA + Ipratropium): 0.5–1 mL Farcolin / Ventolin (Salbutamol 2.5–5mg) + 0.5 ampoule Atrovent (Ipratropium 0.5mg) + 2–3 mL Normal Saline, repeated q20min x 3 doses in the first hour.",
          "3) Early Systemic Corticosteroids (onset takes ~4 hours): Solu-Cortef (Hydrocortisone 100–200mg IV) or Solu-Medrol 40–60mg IV, or oral Solupred / Hostacortin (Prednisolone 40–50mg PO) if able to swallow.",
          "4) Refractory Severe Exacerbation after hour 1: IV Magnesium Sulfate (MgSO4) 2g infused slowly over 20 minutes (safe, effective bronchodilator).",
          "5) Discharge Plan: 5-day course of oral Solupred + review/initiate controller ICS inhaler (Symbicort or Seretide) and check inhaler technique."
        ],
        "pearl": "Do NOT prescribe routine antibiotics for viral/allergic asthma flares, and NEVER give sedatives to an acute asthma patient!"
      }
    ],
    "questions": [
      {
        "id": "asthma-q1",
        "stem": "A severe asthma patient initially had diffuse wheezing; 30 minutes later he appears quiet and drowsy, wheezing has completely vanished (Silent Chest), and SpO2 is 86%. What does this mean?",
        "options": [
          "Excellent response to nebulizers — ready for discharge",
          "Life-threatening airway closure and respiratory exhaustion requiring immediate ICU and intubation readiness",
          "Transition to a mild common cold",
          "Harmless side effect of systemic steroids"
        ],
        "correctIndex": 1,
        "explanation": "Silent Chest paired with drowsiness and hypoxemia means almost no air is moving through severely constricted airways! It is the highest-risk sign in acute asthma.",
        "deepExplanation": "Audible wheezing requires airflow; when airways clamp shut and the diaphragm fatigues, breath sounds disappear and CO2 retention causes somnolence."
      },
      {
        "id": "asthma-q2",
        "stem": "You draw an ABG on a severe asthmatic breathing at RR 32/min and get PaCO2 = 43 mmHg (within resting normal range). How do you interpret this value?",
        "options": [
          "Very reassuring since PaCO2 is normal",
          "Critical warning sign of respiratory muscle fatigue and impending respiratory failure",
          "Indicates isolated bacterial pneumonia",
          "Obvious lab error requiring no follow-up"
        ],
        "correctIndex": 1,
        "explanation": "At RR 32/min, PaCO2 should be blown down (< 35 mmHg); a normal or elevated PaCO2 signals failing ventilation!",
        "deepExplanation": "A 'normal or rising PaCO2' in acute severe asthma requires close ICU monitoring, IV MgSO4, and airway preparedness."
      },
      {
        "id": "asthma-q3",
        "stem": "Which IV adjunct has proven efficacy in severe acute asthma not responding adequately to the first 3 sessions of Farcolin + Atrovent?",
        "options": [
          "IM Voltaren",
          "IV Magnesium Sulfate (MgSO4) 2g slowly over 20 minutes",
          "IV Diazepam to calm patient anxiety",
          "IV Augmentin antibiotic"
        ],
        "correctIndex": 1,
        "explanation": "IV MgSO4 (2g over 20 min) relaxes bronchial smooth muscle and reduces hospital admission rates in severe refractory asthma.",
        "deepExplanation": "Sedatives like Diazepam are strictly contraindicated because they depress respiratory drive, and NSAIDs can trigger severe bronchospasm in aspirin-sensitive asthmatics!"
      }
    ],
    "stages": {
      "stage2": {
        "stage": 2,
        "title": "Most Common Internal Medicine Pitfalls",
        "subtitle": "Stage 2 — Day 1 Review",
        "dayLabel": "Day 1",
        "highlights": [
          "Delaying systemic corticosteroids (Solu-Cortef or Solupred) to 'wait and see' after nebulizers — steroids take 4 hours to act, so give them in hour 1.",
          "Discharging on a SABA reliever alone without an inhaled corticosteroid (ICS) controller guarantees repeat ER visits!",
          "Forgetting to check HR, serum K+, and lactate after repeated Farcolin nebulizations."
        ],
        "clinicalBody": "Modern GINA guidelines strictly recommend against SABA-only monotherapy (Ventolin alone); combining an ICS controller (e.g., Symbicort or Pulmicort) dramatically cuts severe exacerbations and asthma mortality.",
        "question": {
          "id": "asthma-s2-q",
          "stem": "An asthma patient receives 5 consecutive Farcolin nebulizations in the ER, develops hand tremors and mild palpitations, and labs show K+ = 3.2 mEq/L. What is the likeliest cause?",
          "options": [
            "Oxygen toxicity",
            "Expected beta-2 agonist effect of repeated SABA doses shifting potassium intracellularly",
            "Acute kidney injury",
            "Adverse effect of Atrovent alone"
          ],
          "correctIndex": 1,
          "explanation": "Beta-2 stimulation by Salbutamol causes tremors, tachycardia, and intracellular potassium shift (the exact mechanism we exploit to treat hyperkalemia!).",
          "deepExplanation": "Always monitor and replenish serum potassium in patients requiring frequent high-dose SABA nebulization."
        }
      },
      "stage3": {
        "stage": 3,
        "title": "Differential Diagnosis (DDx) & Tricky Twist",
        "subtitle": "Stage 3 — Day 3 Review",
        "dayLabel": "Day 3",
        "highlights": [
          "Cardiac Asthma (Acute Pulmonary Edema): elderly patient with wheezing + orthopnea + bibasilar crackles + leg edema -> NOT asthma! Treat with IV Lasix and vasodilators.",
          "Anaphylaxis: sudden wheezing + urticaria/lip swelling + hypotension -> IM Adrenaline STAT.",
          "Vocal Cord Dysfunction or foreign body: inspiratory stridor rather than expiratory wheezing."
        ],
        "clinicalBody": "Golden Internal Medicine rule: 'All that wheezes is not asthma.' In older adults, always auscultate lung bases and check JVP and lower-limb edema to rule out decompensated heart failure.",
        "question": {
          "id": "asthma-s3-q",
          "stem": "A 67-year-old man with HTN and prior MI arrives at 2:00 AM with sudden dyspnea and wheezing. He sleeps on 3 pillows, and exam reveals fine bibasilar crackles plus pitting leg edema. What is the likeliest diagnosis?",
          "options": [
            "First-ever allergic asthma attack",
            "Acute pulmonary edema due to heart failure (Cardiac Asthma)",
            "Simple acute bronchitis",
            "Seasonal dust allergy"
          ],
          "correctIndex": 1,
          "explanation": "New-onset wheezing after age 60 with orthopnea, bibasilar crackles, and leg edema is cardiogenic pulmonary edema; treat with upright posture, O2, IV Lasix, and nitrates if BP permits.",
          "deepExplanation": "High-dose Salbutamol in an ischemic heart failure patient triggers harmful tachycardia and myocardial demand, whereas unloading with Lasix and nitrates gives rapid relief."
        }
      },
      "stage4": {
        "stage": 4,
        "title": "Cost-Effective Alternatives & Complications",
        "subtitle": "Stage 4 — Day 7 Review",
        "dayLabel": "Day 7",
        "highlights": [
          "A standard Ventolin MDI with a spacer delivers efficacy nearly equal to a nebulizer in mild-to-moderate flares at a fraction of the cost and is easy to teach for home use!",
          "Budget-friendly Egyptian options: Farcolin solution, Hostacortin / Predsol tablets, and insurance-covered Budesonide / Beclomethasone inhalers.",
          "Strictly avoid non-selective beta-blockers (Inderal) and aspirin/NSAIDs in sensitive asthmatics."
        ],
        "clinicalBody": "Half of 'uncontrolled asthma' clinic visits stem from poor inhaler technique or skipping mouth rinsing after ICS inhalers (causing oral thrush, leading patients to stop their controller)!",
        "question": {
          "id": "asthma-s4-q",
          "stem": "An asthma patient well-controlled on Symbicort (ICS/LABA) complains of painful white oral plaques and hoarseness. What is the key solution without stopping the controller?",
          "options": [
            "Discontinue Symbicort permanently and rely only on Ventolin",
            "Rinse mouth thoroughly with water and spit after every ICS dose (use a spacer if possible) plus topical antifungal therapy",
            "Double oral steroid dose",
            "Switch Symbicort to Inderal"
          ],
          "correctIndex": 1,
          "explanation": "Oropharyngeal ICS deposition causes oral candidiasis; rinsing and spitting after every inhalation prevents thrush while keeping asthma controlled.",
          "deepExplanation": "Stopping the ICS controller invites life-threatening exacerbations. Treat thrush with Miconazole oral gel (Daktarin) and reinforce rinse-and-spit technique."
        }
      }
    },
    "glossary": [
      {
        "term": "Silent Chest",
        "fullExpansion": "Absence of Breath Sounds & Wheezing in Severe Asthma",
        "arabicMeaning": "Absent air entry and wheezing during severe bronchospasm",
        "clinicalNote": "Life-threatening asthma emergency signaling near-complete airway closure rather than clinical improvement."
      }
    ],
    "stations": {
      "station1": {
        "vitals": [
          {
            "label": "SpO2",
            "value": "89",
            "unit": "%",
            "status": "critical"
          },
          {
            "label": "RR",
            "value": "30",
            "unit": "/min",
            "status": "warning"
          },
          {
            "label": "HR",
            "value": "122",
            "unit": "bpm",
            "status": "warning"
          },
          {
            "label": "Speech",
            "value": "Broken",
            "unit": "words",
            "status": "critical"
          }
        ],
        "patientQuote": "Doctor... my chest... is locked tight... I can't... finish one sentence... and Farcolin at home... didn't help!",
        "decisionQuestion": "What is your immediate intervention in minute one?",
        "options": [
          "O2 mask targeting SpO2 93–95% + Farcolin + Atrovent nebulization + IV Solu-Cortef or Dexamethasone",
          "Give a sedative to reduce anxiety and order a CXR before any bronchodilator"
        ],
        "correctIndex": 0,
        "instantFeedback": "Excellent! Oxygen + rapid bronchodilation + systemic steroids are the lifesaving triad in acute severe asthma; sedatives are strictly forbidden as they depress breathing!",
        "whyPhysiology": "Smooth muscle spasm and mucus edema narrow airways; Farcolin (beta-2) rapidly bronchodilates, Atrovent adds anticholinergic dilation, and steroids extinguish airway inflammation over ~4 hours."
      },
      "station2": {
        "whatHappens": "Acute bronchospasm of airway smooth muscle coupled with mucosal edema and thick mucus plugging narrows air passages and severely impairs expiration.",
        "commonCauses": [
          "Viral upper respiratory infections and winter colds",
          "Dust storms, tobacco smoke, or strong chemical fumes",
          "NSAIDs or non-selective beta-blockers such as Inderal!"
        ],
        "redFlags": [
          {
            "text": "Silent Chest: no audible wheezing despite severe work of breathing!",
            "whyNote": "Airways are so severely obstructed that air barely moves — imminent respiratory arrest!"
          },
          {
            "text": "Normal or elevated pCO2 (>= 45 mmHg) on ABG in a tachypneic patient!",
            "whyNote": "Early in an attack pCO2 drops from hyperventilation; normalization or rise means muscle exhaustion (life-threatening)!"
          },
          {
            "text": "Altered mental status, cyanosis, complete inability to speak, or failure to respond to repeated nebulizers"
          }
        ]
      },
      "station3": {
        "subtitle": "Tap the critical ABG value to avoid the classic asthma blood-gas trap",
        "labs": [
          {
            "id": "asthma-spo2",
            "name": "Pulse Oximetry (SpO2)",
            "normalRange": "95 - 100%",
            "expectedHere": "88 - 92% (target 93 - 95% without excessive hyperoxia)"
          },
          {
            "id": "asthma-pefr",
            "name": "PEFR (if available) & Speech Assessment",
            "normalRange": "> 80% predicted · full sentences",
            "expectedHere": "< 50% predicted · speaks in single words only"
          },
          {
            "id": "asthma-abg",
            "name": "ABG (pCO2 in severe attacks)",
            "normalRange": "pCO2 35 - 45 mmHg",
            "expectedHere": "Normal or rising pCO2 > 42–45 mmHg despite severe tachypnea!",
            "isCritical": true,
            "redFlagReveal": "Deadly trap! A severely tachypneic asthmatic should have low pCO2 (< 35); a pCO2 of 44+ means ventilatory muscles are failing — give IV Magnesium Sulfate and summon ICU STAT!",
            "whyNote": "Indicates impending respiratory failure requiring urgent intensive escalation."
          },
          {
            "id": "asthma-k",
            "name": "Potassium (K+) after repeated nebulizations",
            "normalRange": "3.5 - 5.2 mEq/L",
            "expectedHere": "May dip slightly because Farcolin shifts K+ into cells"
          }
        ]
      },
      "station4": {
        "erRx": [
          {
            "drug": "Farcolin (Salbutamol 1 mL) + Atrovent (Ipratropium 500 mcg)",
            "dose": "Diluted in 3 mL NS nebulized q20min during hour 1 (oxygen-driven if hypoxic!)",
            "egpPrice": "Farcolin ~30 EGP / box · Atrovent ~85 EGP (available in ER)",
            "whyNote": "Combining Atrovent with Farcolin in moderate/severe flares significantly lowers admission rates."
          },
          {
            "drug": "Solu-Cortef 100–200mg IV (or Predsol / Prednisolone 40–50mg PO)",
            "dose": "Given within the first hour to curb airway inflammation and prevent relapse",
            "egpPrice": "Solu-Cortef ~45 EGP · Prednisolone tabs ~25 EGP"
          },
          {
            "drug": "Magnesium Sulfate (MgSO4 2g IV)",
            "dose": "For severe attacks refractory to initial nebulizers: 2g in 100 mL NS IV over 20 minutes",
            "egpPrice": "~15–20 EGP (available in ER)",
            "whyNote": "Relaxes bronchial smooth muscle when first-line nebulizers fall short."
          }
        ],
        "homeRx": [
          {
            "drug": "Oral Prednisolone 40mg OD (Solupred / Hostacortin H)",
            "dose": "QAM for 5 consecutive days post-flare (no taper required for a 5-day burst!)",
            "egpPrice": "~20–45 EGP / box",
            "whyNote": "Dramatically cuts relapse ER visits during the first week."
          },
          {
            "drug": "Daily Controller Inhaler (ICS/LABA: Symbicort or Seretide) + Ventolin PRN",
            "dose": "Verify inhaler technique + avoid dust and trigger fumes",
            "egpPrice": "Symbicort ~380 EGP · Budesonide/Foradil budget alt ~130–190 EGP · Ventolin ~65 EGP"
          }
        ],
        "neverDo": [
          {
            "text": "NEVER give sedatives (Valium / Neuril) to an anxious asthmatic — agitation is driven by hypoxia!",
            "whyNote": "Sedation can precipitate immediate respiratory arrest."
          },
          {
            "text": "NEVER give beta-blockers like Inderal/Concor or trigger NSAIDs."
          },
          {
            "text": "NEVER discharge a moderate/severe exacerbation without a 5-day oral steroid burst and inhaler technique review."
          }
        ]
      },
      "goldenRule": "O2 + Farcolin with Atrovent + Systemic Steroids -> Silent Chest is deadlier than loud wheezing."
    },
    "extraQuestion4": {
      "id": "asthma-q4",
      "stem": "An asthma patient on shift has received 3 sessions of Farcolin + Atrovent + IV Solu-Cortef over 1 hour, yet remains severely dyspneic with SpO2 90% and broken speech. Which IV infusion given over 20 minutes improves bronchodilation?",
      "options": [
        "Lasix 40mg IV bolus",
        "Magnesium Sulfate 2g IV in 100 mL Normal Saline over 20 minutes",
        "Atropine 1mg IV",
        "IV Sodium Bicarbonate"
      ],
      "correctIndex": 1,
      "explanation": "IV Magnesium Sulfate (2g over 20 min) is globally recommended for severe acute asthma unresponsive to initial bronchodilators and steroids.",
      "deepExplanation": "Magnesium blocks calcium influx into bronchial smooth muscle cells, producing safe, effective bronchodilation with routine BP monitoring."
    }
  },
  "seed-peds-ge": {
    "title": "Pediatric Gastroenteritis & Dehydration (GE)",
    "summary": "WHO dehydration grading (Plans A, B, and C), accurate pediatric fluid calculations, and Egyptian ORS brands.",
    "cards": [
      {
        "id": "scenario",
        "title": "Pediatric ER Case Scenario",
        "subtitle": "Card 1 of 4",
        "content": "An 18-month-old toddler (weight 10 kg) is brought by his mother with 7 episodes of watery, non-bloody diarrhea and 4 episodes of vomiting since yesterday. He is irritable and crying with intense thirst, has mildly sunken eyes, yet is alert and drinks eagerly.",
        "bullets": [
          "WHO Dehydration Exam: restless/irritable, sunken eyes, drinks eagerly, and abdominal skin pinch retracts slowly (< 2 seconds).",
          "Classification: Some / Moderate Dehydration (WHO Plan B).",
          "Accurate body weight is the foundation for every pediatric fluid and drug dose!"
        ],
        "pearl": "Do not alarm the mother with immediate IV drips for every gastroenteritis case; proper ORS therapy succeeds in > 90% of mild-to-moderate cases!"
      },
      {
        "id": "red_flags",
        "title": "Red Flags",
        "subtitle": "Card 2 of 4",
        "content": "Any of the following indicates Severe Dehydration (Plan C) or a surgical/metabolic complication requiring immediate admission and IV resuscitation:",
        "bullets": [
          "Lethargy, difficulty waking (lethargic/unconscious), or inability to drink.",
          "Very slow skin pinch (> 2 seconds) + cold extremities + weak, rapid pulse (hypovolemic shock).",
          "Blood and mucus in stool with high fever (dysentery) or green bilious vomiting (-> rule out bowel obstruction!).",
          "Marked abdominal distension or seizures (suspect dysnatremia or hypoglycemia)."
        ],
        "pearl": "Green (bilious) vomiting in a child = immediate pediatric surgery evaluation to exclude bowel obstruction or intussusception!"
      },
      {
        "id": "labs",
        "title": "Essential Labs & Workup",
        "subtitle": "Card 3 of 4",
        "content": "Uncomplicated viral gastroenteritis needs NO routine labs! Reserve lab workup for severe dehydration or admission:",
        "bullets": [
          "Immediate bedside RBS for any lethargic child or prolonged poor intake from vomiting (children develop hypoglycemia quickly!).",
          "Electrolytes (Na, K) + KFT + VBG in severe dehydration to assess sodium balance and acidosis.",
          "Stool analysis ONLY if diarrhea is bloody or persists > 7 days."
        ],
        "pearl": "Most cases are viral (Rotavirus) with watery stools free of blood or pus and require NO antibiotics."
      },
      {
        "id": "treatment",
        "title": "Management & Egyptian Trade Names",
        "subtitle": "Card 4 of 4",
        "content": "WHO-guided rehydration using everyday Egyptian pharmacy brands:",
        "bullets": [
          "1) Plan B (Some Dehydration): Oral Rehydration Solution — ORS (Lohidran, Rehydrozinc, or Hydro-Safe) at 75 mL/kg over 4 hours (= 750 mL for a 10 kg child), given by spoon or needleless syringe (5 mL q2min).",
          "2) Persistent Vomiting Blocking ORS: a single dose of Ondansetron (Zofran / Danset syrup or IV 0.15 mg/kg) settles the stomach and makes oral rehydration succeed!",
          "3) Oral Zinc (essential for 10–14 days to cut duration and recurrence): Sulfozinc or Zinc Origin (10mg OD if < 6 months; 20mg OD if >= 6 months).",
          "4) Plan C (Severe Dehydration / Shock): 20 mL/kg Ringer Lactate or Normal Saline IV bolus STAT, then complete deficit replacement (100 mL/kg: infant < 1 yr -> 30 mL/kg over 1h then 70 over 5h; child >= 1 yr -> 30 over 30min then 70 over 2.5h).",
          "5) Feeding: resume breastfeeding immediately; NEVER prescribe antimotility agents (Imodium) or routine antibiotics!"
        ],
        "pearl": "Educate the mother: dissolve 1 Lohidran sachet in EXACTLY 200 mL of previously boiled, cooled water (one standard teacup) — too little or too much water ruins osmolarity!"
      }
    ],
    "questions": [
      {
        "id": "peds-ge-q1",
        "stem": "A 10 kg child has moderate dehydration (Plan B) from gastroenteritis, and his mother says he vomits whenever he drinks from a cup. What is the most effective practical plan?",
        "options": [
          "Keep NPO strictly for 12 hours",
          "Give a weight-based single dose of Ondansetron (Danset), then administer ORS (750 mL over 4h) by small teaspoon every 2–3 minutes",
          "Give Imodium to stop the diarrhea immediately",
          "Offer boxed fruit juice and soda instead of ORS"
        ],
        "correctIndex": 1,
        "explanation": "A single dose of Ondansetron safely controls vomiting so the child tolerates spoon-fed ORS, avoiding unnecessary IV cannulation in most cases.",
        "deepExplanation": "Boxed juices and sodas are hyperosmolar and worsen osmotic diarrhea, while antimotility drugs are contraindicated in children due to risk of toxic ileus."
      },
      {
        "id": "peds-ge-q2",
        "stem": "A 9-month-old infant arrives with profuse watery diarrhea, severe lethargy, cold extremities, and a skin pinch lasting > 3 seconds. What is the immediate priority?",
        "options": [
          "Spoon-feed ORS and reassess in 4 hours",
          "Immediate IV access + bedside RBS + 20 mL/kg IV bolus of Ringer Lactate or Normal Saline STAT",
          "Prescribe an oral intestinal antiseptic syrup and discharge",
          "Bolus 5% Dextrose in water (D5W) without saline"
        ],
        "correctIndex": 1,
        "explanation": "This infant is in Severe Dehydration with shock (Plan C)! Immediately resuscitate with 20 mL/kg isotonic crystalloid (Ringer Lactate / 0.9% NS) and check bedside RBS.",
        "deepExplanation": "NEVER use hypotonic D5W as a shock resuscitation bolus — it rapidly shifts out of the intravascular space and triggers dangerous hyponatremia."
      },
      {
        "id": "peds-ge-q3",
        "stem": "Why do we add oral Zinc syrup (e.g., Sulfozinc) for 10–14 days to pediatric gastroenteritis prescriptions?",
        "options": [
          "As an antibiotic to eradicate gut bacteria immediately",
          "Accelerates intestinal mucosal healing, shortens diarrhea duration, and reduces recurrence over the next 2–3 months",
          "To stop vomiting within 5 minutes",
          "As an antipyretic substitute for Paracetamol"
        ],
        "correctIndex": 1,
        "explanation": "WHO recommends oral Zinc (10–20 mg OD for 10–14 days) to regenerate intestinal epithelium, reduce severity, and prevent recurrent diarrheal episodes.",
        "deepExplanation": "Mothers often stop Zinc once stools normalize; counsel them gently to finish the full 10–14 day course for lasting protection."
      }
    ],
    "stages": {
      "stage2": {
        "stage": 2,
        "title": "Most Common Pediatric ER Pitfalls",
        "subtitle": "Stage 2 — Day 1 Review",
        "dayLabel": "Day 1",
        "highlights": [
          "Prescribing routine antibiotics (Antinal, Flagyl, or Ceftriaxone) for uncomplicated watery viral diarrhea without blood or high fever.",
          "Giving Metoclopramide (Primperan) injections to children — triggers distressing extrapyramidal dystonia of the neck and eyes!",
          "Failing to check bedside RBS in a lethargic child, assuming dehydration alone explains the drowsiness."
        ],
        "clinicalBody": "Golden pediatric ER rule: stay away from Primperan (Metoclopramide) in children due to acute dystonic reactions, and use weight-based Ondansetron when an antiemetic is genuinely needed.",
        "question": {
          "id": "peds-ge-s2-q",
          "stem": "A 4-year-old child received a Primperan (Metoclopramide) injection at an outside clinic for vomiting and arrives 2 hours later completely alert but with neck twisted backward and eyes deviated upward. What is the cause?",
          "options": [
            "Acute bacterial meningitis",
            "Drug-induced Acute Dystonia (Extrapyramidal reaction) from Primperan",
            "Severe dehydration",
            "Simple febrile seizure"
          ],
          "correctIndex": 1,
          "explanation": "Metoclopramide notoriously triggers acute dystonia (oculogyric crisis / torticollis) in children; it resolves rapidly after Diphenhydramine or Biperiden.",
          "deepExplanation": "A quick medication history in the pediatric ER prevents misdiagnosing drug dystonia as meningitis or status epilepticus!"
        }
      },
      "stage3": {
        "stage": 3,
        "title": "Differential Diagnosis (DDx) & Tricky Twist",
        "subtitle": "Stage 3 — Day 3 Review",
        "dayLabel": "Day 3",
        "highlights": [
          "Intussusception: infant (6–18 months) with severe intermittent colicky crying drawing legs up to the belly, pale/lethargic between bouts, possibly passing red currant jelly stools.",
          "Pediatric DKA: vomiting, abdominal pain, dehydration, and rapid breathing -> ALWAYS check bedside RBS!",
          "Meningitis or UTI: may present early with only fever and vomiting in infants without diarrhea."
        ],
        "clinicalBody": "Not every vomiting, crying infant has gastroenteritis! Ask about crying periodicity (intense paroxysms every 15 minutes?), vomit color (bilious green?), and gently palpate the abdomen.",
        "question": {
          "id": "peds-ge-s3-q",
          "stem": "A 10-month-old infant presents with vomiting and intense crying spells every 15 minutes pulling his knees to his chest, appearing pale and exhausted between bouts, with bloody mucus in the diaper. What is the critical diagnosis?",
          "options": [
            "Routine viral gastroenteritis",
            "Intussusception — needs urgent abdominal ultrasound and pediatric surgery consult",
            "Benign infantile colic",
            "Delayed teething"
          ],
          "correctIndex": 1,
          "explanation": "Intermittent colicky crying with leg drawing and bloody mucoid stool is classic for Intussusception; prompt ultrasound (Target sign) allows pneumatic reduction before bowel necrosis occurs.",
          "deepExplanation": "Dismissing intussusception as 'gastroenteritis' is one of the deadliest pediatric ER misses."
        }
      },
      "stage4": {
        "stage": 4,
        "title": "Cost-Effective Alternatives & Complications",
        "subtitle": "Stage 4 — Day 7 Review",
        "dayLabel": "Day 7",
        "highlights": [
          "Standard Egyptian ORS sachets (Lohidran / MOH unit packets) cost pennies yet provide the exact same medical benefit as expensive pre-mixed bottled solutions.",
          "Major complication: correcting hypernatremic dehydration too quickly causes cerebral edema and seizures — correct slowly over 48 hours.",
          "Post-enteritis persistent diarrhea: sometimes reflects transient secondary lactase deficiency; reduce simple sugars and track weight gain."
        ],
        "clinicalBody": "Teaching mothers exact red-flag return precautions (lethargy, refusal to drink, bloody stool, high fever, no wet diapers for > 6 hours) is the ultimate safety net.",
        "question": {
          "id": "peds-ge-s4-q",
          "stem": "A child admitted with severe dehydration has serum Na+ = 162 mEq/L (Hypernatremic Dehydration). What is the most dangerous error to avoid during fluid replacement?",
          "options": [
            "Resuming breastfeeding once stabilized",
            "Dropping serum sodium too fast (> 10–12 mEq/L per 24 hours), causing Cerebral Edema and seizures",
            "Monitoring body weight and urine output",
            "Checking bedside RBS on admission"
          ],
          "correctIndex": 1,
          "explanation": "In hypernatremic dehydration, brain cells adapt with idiogenic osmoles; rapid Na+ correction draws water into the brain causing severe cerebral edema! Replace deficit gradually over 48 hours.",
          "deepExplanation": "Rule: resuscitate shock first with 0.9% Saline, then lower Na+ slowly at no faster than 0.5 mEq/L per hour."
        }
      }
    },
    "glossary": [
      {
        "term": "Intussusception",
        "fullExpansion": "Telescoping of One Bowel Segment into Another",
        "arabicMeaning": "Bowel segment telescoping into an adjacent segment",
        "clinicalNote": "Pediatric surgical emergency (6–18 mo): episodic crying with knee drawing and red currant jelly stool; diagnosed on US (Target sign)."
      },
      {
        "term": "Acute Dystonia",
        "fullExpansion": "Drug-Induced Involuntary Muscle Contractions",
        "arabicMeaning": "Sudden involuntary muscle spasm triggered by medications",
        "clinicalNote": "Classically follows Primperan (Metoclopramide) in children and young adults; rapidly reversed with antihistamines or anticholinergics."
      }
    ],
    "stations": {
      "station1": {
        "vitals": [
          {
            "label": "Wt",
            "value": "10",
            "unit": "kg",
            "status": "normal"
          },
          {
            "label": "HR",
            "value": "148",
            "unit": "bpm",
            "status": "warning"
          },
          {
            "label": "CRT",
            "value": "2.5",
            "unit": "sec",
            "status": "warning"
          },
          {
            "label": "Eyes",
            "value": "Sunken",
            "unit": "Thirsty",
            "status": "critical"
          }
        ],
        "patientQuote": "Doctor, my 18-month-old has had 8 watery stools, vomits every time he drinks water, keeps looking around thirsty, and refuses to nurse!",
        "decisionQuestion": "In moderate dehydration with an alert child able to drink without shock, what is your first-line plan?",
        "options": [
          "WHO Plan B (Oral ORS): 75 mL/kg over 4 hours by spoon/syringe every 2 min (plus single Ondansetron dose if needed)",
          "Give IM Xone antibiotic + Buscopan + immediate IV drips and NGT insertion"
        ],
        "correctIndex": 0,
        "instantFeedback": "Well done! In an alert, non-shocked child, spoon-fed ORS every 1–2 minutes is the gold standard worldwide; Buscopan and routine antibiotics are contraindicated!",
        "whyPhysiology": "Intestinal SGLT1 cotransporters absorb sodium alongside glucose and water even during active diarrhea! Small sips every 2 minutes prevent emesis far better than gulping a full cup."
      },
      "station2": {
        "whatHappens": "Intestinal infection (mostly viral such as Rotavirus) damages absorptive enterocytes, depleting water, sodium, potassium, and bicarbonate and leading to dehydration and metabolic acidosis.",
        "commonCauses": [
          "Viral gastroenteritis (Rotavirus / Norovirus — > 70–80% of cases!)",
          "Bacterial dysentery (when bloody mucoid stools and high fever are present)",
          "Contaminated formula preparation or foodborne exposure"
        ],
        "redFlags": [
          {
            "text": "Severe lethargy, total inability to drink, CRT > 3 sec, weak rapid pulse (Severe Dehydration)",
            "whyNote": "Oral route has failed — initiate Plan C STAT (20 mL/kg IV Ringer/Saline bolus)!"
          },
          {
            "text": "Hypokalemia + abdominal distension and absent bowel sounds (Hypokalemic Ileus)"
          },
          {
            "text": "Bloody diarrhea with sudden pallor and oliguria -> suspect HUS or Intussusception!"
          }
        ]
      },
      "station3": {
        "subtitle": "Tap the critical clinical trigger that mandates immediate switch to IV resuscitation",
        "labs": [
          {
            "id": "ge-severe",
            "name": "WHO Clinical Dehydration Assessment",
            "normalRange": "Alert · normal eyes · drinks normally · instant skin pinch",
            "expectedHere": "Lethargic/obtunded + CRT > 3s + skin pinch >= 2 sec",
            "isCritical": true,
            "redFlagReveal": "Severe Dehydration (Plan C): DO NOT waste time attempting oral fluids! Place an IV line (or IO if urgent access fails) and push 20 mL/kg Normal Saline or Ringer Lactate STAT!",
            "whyNote": "Silent circulatory collapse in children decompensates abruptly if IV bolus resuscitation is delayed."
          },
          {
            "id": "ge-rbs",
            "name": "Bedside RBS",
            "normalRange": "70 - 140 mg/dL",
            "expectedHere": "High risk of hypoglycemia in fasting/vomiting infants!"
          },
          {
            "id": "ge-elec",
            "name": "Na, K+, KFT & VBG (severe/admitted cases only)",
            "normalRange": "Na 135 - 145 · K+ 3.5 - 5.2",
            "expectedHere": "Hypokalemia & metabolic acidosis; avoid rapid Na+ correction"
          },
          {
            "id": "ge-stool",
            "name": "Stool Analysis (only if prolonged or bloody)",
            "normalRange": "No pus or RBCs",
            "expectedHere": "NOT indicated routinely for uncomplicated viral watery diarrhea"
          }
        ]
      },
      "station4": {
        "erRx": [
          {
            "drug": "Plan B: Oral Rehydration Solution — ORS (Lohydran / Hydro-Safe)",
            "dose": "75 mL/kg over 4 hours by spoon or syringe (10 kg child = 750 mL slowly), plus 50–100 mL after each loose stool",
            "egpPrice": "~10–18 EGP / box of 10 sachets (free at primary health units)",
            "whyNote": "Dissolve 1 sachet in exactly 200 mL of previously boiled, cooled water."
          },
          {
            "drug": "Plan C (Severe Dehydration / Shock): Normal Saline or Ringer Lactate",
            "dose": "20 mL/kg IV bolus STAT (repeat if perfusion stays poor) + check RBS",
            "egpPrice": "~20–30 EGP / bottle"
          },
          {
            "drug": "Danset / Zofran (Ondansetron syrup or ampoule)",
            "dose": "Single dose 0.1–0.15 mg/kg (e.g., 2 mL syrup for a 10 kg child) to enable ORS intake in persistent vomiting",
            "egpPrice": "Danset syrup ~45 EGP · ampoule ~35 EGP",
            "whyNote": "Avoid if diarrhea predominates without refractory vomiting."
          }
        ],
        "homeRx": [
          {
            "drug": "Zinc Origin / Sulfozinc Syrup",
            "dose": "10 mg OD if < 6 months; 20 mg OD if >= 6 months for 10–14 days",
            "egpPrice": "~25–45 EGP",
            "whyNote": "Repairs intestinal mucosa and reduces duration and recurrence for the next 2 months."
          },
          {
            "drug": "Continue Breastfeeding & Early Refeeding (do NOT fast the child!) + ORS after every loose stool",
            "dose": "Avoid commercial fruit juices and carbonated drinks",
            "egpPrice": "0 EGP"
          }
        ],
        "neverDo": [
          {
            "text": "NEVER give antimotility drugs, antispasmodics (Lomotil / Imodium / Buscopan), or Primperan to children!",
            "whyNote": "Pools fluid inside bowel lumen and risks toxic ileus or extrapyramidal dystonia."
          },
          {
            "text": "NEVER stop breastfeeding or routinely switch to lactose-free formula on day 1."
          },
          {
            "text": "NEVER prescribe Flagyl or antibiotics for uncomplicated viral watery diarrhea without blood or high fever."
          }
        ]
      },
      "goldenRule": "Spoon-fed ORS first -> Zinc for 14 days -> No antimotility drugs or Primperan in children."
    },
    "extraQuestion4": {
      "id": "ge-q4",
      "stem": "A 9-month-old infant (weight 8 kg) arrives severely lethargic with deeply sunken eyes, unable to nurse or drink, abdominal skin pinch > 3 sec, and CRT 4 sec. What is the immediate first step?",
      "options": [
        "Send mother home with 3 ORS sachets and Zinc",
        "Initiate Plan C: immediate IV access + 20 mL/kg Normal Saline/Ringer bolus (160 mL STAT) + bedside RBS + notify pediatrics senior",
        "Give IM Primperan to stop vomiting",
        "Prescribe Antinal syrup and wait 4 hours before IV fluids"
      ],
      "correctIndex": 1,
      "explanation": "Severe dehydration (Plan C) with inability to drink requires immediate 20 mL/kg IV crystalloid resuscitation and bedside glucose check.",
      "deepExplanation": "Once pulse and perfusion stabilize, complete deficit replacement (70–100 mL/kg over age-appropriate hours) and reintroduce oral ORS."
    }
  },
  "seed-surg-appendicitis": {
    "title": "Acute Appendicitis",
    "summary": "Clinical diagnosis via Alvarado score, surgical ER traps, and proper preoperative preparation.",
    "cards": [
      {
        "id": "scenario",
        "title": "Surgical ER Case Scenario",
        "subtitle": "Card 1 of 4",
        "content": "A 19-year-old man presents to the surgical ER with abdominal pain that began yesterday as vague periumbilical discomfort and migrated today to the right iliac fossa (RIF), worsening with coughing, walking, and road bumps, accompanied by marked anorexia, nausea, and fever of 37.9°C.",
        "bullets": [
          "Physical Exam: localized tenderness at McBurney's point, positive rebound tenderness, and positive Rovsing sign.",
          "Alvarado Score (MANTRELS) = 8/10 (high probability of acute appendicitis).",
          "Appendicitis is primarily a clinical diagnosis; ultrasound helps, but a non-visualized appendix NEVER rules it out when clinical signs are clear!"
        ],
        "pearl": "In ANY female of childbearing age with lower abdominal pain, a Pregnancy Test is mandatory before diagnosing appendicitis to rule out Ectopic Pregnancy!"
      },
      {
        "id": "red_flags",
        "title": "Red Flags",
        "subtitle": "Card 2 of 4",
        "content": "Stay alert for signs of Perforated Appendicitis or generalized peritonitis:",
        "bullets": [
          "Diffuse abdominal pain with board-like rigidity and generalized rebound tenderness.",
          "High fever (> 38.8°C) with marked tachycardia and hypotension (sepsis).",
          "Sudden brief relief of pain followed rapidly by severe deterioration and high fever (classic sign of appendiceal perforation!).",
          "A palpable tender RIF mass after several days of symptoms (Appendicular Mass -> usually managed conservatively initially rather than immediate surgery)."
        ],
        "pearl": "Do not aggressively palpate an Appendicular Mass; alert the surgical resident promptly since its management differs completely from uncomplicated acute appendicitis!"
      },
      {
        "id": "labs",
        "title": "Essential Labs & Workup",
        "subtitle": "Card 3 of 4",
        "content": "Draw diagnostic labs and preoperative anesthesia labs in one venipuncture to save time:",
        "bullets": [
          "CBC (leukocytosis WBC > 10,000 with neutrophilic shift — though normal WBCs do NOT exclude appendicitis!).",
          "Urinalysis to rule out UTI or right ureteric stone.",
          "Urine or serum Beta-hCG mandatory for every female of reproductive age.",
          "Abdominopelvic US as first-line imaging (safest in children and pregnancy), or CT Abdomen in equivocal adult cases + pre-op labs (KFT, INR, RBS, blood group)."
        ],
        "pearl": "Mild pyuria on urinalysis does NOT exclude appendicitis! An inflamed retrocecal or pelvic appendix can irritate the adjacent ureter."
      },
      {
        "id": "treatment",
        "title": "Management & Egyptian Trade Names",
        "subtitle": "Card 4 of 4",
        "content": "Immediate surgical ER preparation prior to Appendectomy:",
        "bullets": [
          "1) Keep strictly NPO immediately in preparation for anesthesia.",
          "2) IV Fluids: Ringer Lactate or Normal Saline (1–2 L based on hydration status).",
          "3) Preoperative Antibiotics (covering Gram-negatives + Anaerobes): Ceftriaxone 1g IV (Xone / Cefaxone) + Metronidazole 500mg IV (Flagyl / Amrizole) — or Unasyn 1.5g IV per unit protocol.",
          "4) Analgesia: judicious IV analgesia such as Perfalgan (Paracetamol 1g IV) is safe after surgical evaluation; trials confirm it relieves suffering without masking peritoneal signs.",
          "5) Call the surgical resident for evaluation, obtain informed consent, and prepare for laparoscopic or open appendectomy."
        ],
        "pearl": "NEVER give laxatives or enemas to a patient with RIF pain — violent peristalsis can rupture an inflamed appendix!"
      }
    ],
    "questions": [
      {
        "id": "surg-app-q1",
        "stem": "A 24-year-old married woman presents with acute RIF pain, mild dizziness, and a 2-week missed period. Which mandatory test must accompany her appendicitis workup?",
        "options": [
          "Routine chest X-ray",
          "Urine or serum Beta-hCG pregnancy test to exclude Ectopic Pregnancy",
          "Serum triglyceride level",
          "Urgent upper GI endoscopy"
        ],
        "correctIndex": 1,
        "explanation": "Ruptured ectopic pregnancy mimics acute appendicitis and causes lethal internal hemorrhage! Golden ER rule: every woman of reproductive age with lower abdominal pain gets a pregnancy test STAT.",
        "deepExplanation": "Even if the patient denies possible pregnancy or uses contraception, NEVER skip Beta-hCG before surgery or abdominal CT."
      },
      {
        "id": "surg-app-q2",
        "stem": "A 22-year-old man has classic clinical appendicitis (Alvarado = 9), but the ultrasound report states 'appendix not visualized due to bowel gas.' What is the right action?",
        "options": [
          "Discharge the patient home since ultrasound did not see the appendix",
          "Manage based on clinical exam and surgical consult (or obtain CT if uncertain) because non-visualization on US does NOT rule out appendicitis!",
          "Give a strong laxative to clear bowel gas and repeat US in 2 days",
          "Administer IV corticosteroids"
        ],
        "correctIndex": 1,
        "explanation": "Ultrasound sensitivity drops with bowel gas, obesity, or a retrocecal appendix; 'not visualized' means an inconclusive scan, NEVER a normal appendix!",
        "deepExplanation": "Blindly discharging a clinically obvious case based on 'appendix not visualized' frequently leads to readmission 24 hours later with perforation!"
      },
      {
        "id": "surg-app-q3",
        "stem": "Which preoperative antibiotic regimen best covers both aerobic enteric Gram-negatives and anaerobes before appendectomy?",
        "options": [
          "Oral Azithromycin tablets alone",
          "IV Ceftriaxone (Xone) + IV Metronidazole (Flagyl)",
          "Topical antibiotic ointment over the RIF",
          "IV Vitamin C"
        ],
        "correctIndex": 1,
        "explanation": "Appendiceal flora is polymicrobial (Gram-negative rods like E. coli + anaerobes like Bacteroides); Ceftriaxone + Flagyl (or Cefoxitin / Piperacillin-Tazobactam) provides optimal coverage.",
        "deepExplanation": "Administering prophylaxis 30–60 minutes before skin incision markedly reduces surgical site infection and postoperative abscess formation."
      }
    ],
    "stages": {
      "stage2": {
        "stage": 2,
        "title": "Most Common Surgical ER Pitfalls",
        "subtitle": "Stage 2 — Day 1 Review",
        "dayLabel": "Day 1",
        "highlights": [
          "Allowing the patient to drink water or juice before surgical assessment delays anesthesia by hours!",
          "Discharging a patient just because WBCs are normal or fever is absent (early appendicitis often has low-grade or no fever).",
          "Forgetting to examine the inguinal canal and scrotum in young males (Testicular Torsion frequently presents as lower abdominal pain!)."
        ],
        "clinicalBody": "Always inspect the scrotum in any boy or young man with lower abdominal pain — Testicular Torsion causes irreversible infarction within 6 hours if misdiagnosed as abdominal colic!",
        "question": {
          "id": "surg-app-s2-q",
          "stem": "A 15-year-old boy arrives with sudden acute RIF pain and nausea; when asked gently in private, he admits to severe right testicular pain and swelling for 2 hours. What is your top priority?",
          "options": [
            "Wait 4 hours for appendicitis lab results",
            "Suspect Testicular Torsion immediately and summon Urology STAT (golden salvage window < 6 hours)",
            "Give analgesia and discharge home",
            "Order a plain abdominal X-ray"
          ],
          "correctIndex": 1,
          "explanation": "Testicular torsion is a time-critical surgical emergency (< 6h window for salvage), and embarrassed teenagers frequently complain only of lower abdominal pain!",
          "deepExplanation": "One calm, private question and rapid scrotal exam can save a young man's fertility."
        }
      },
      "stage3": {
        "stage": 3,
        "title": "Differential Diagnosis (DDx) & Tricky Twist",
        "subtitle": "Stage 3 — Day 3 Review",
        "dayLabel": "Day 3",
        "highlights": [
          "In females: Ectopic pregnancy, ovarian torsion, ruptured hemorrhagic ovarian cyst, PID.",
          "In children: Mesenteric lymphadenitis (usually following viral URI with higher fever).",
          "In adults > 50 years: always consider cecal carcinoma or right-sided diverticulitis."
        ],
        "clinicalBody": "During the 2nd and 3rd trimesters of pregnancy, the gravid uterus displaces the appendix upward toward the right flank/RUQ — do NOT look only in the RIF!",
        "question": {
          "id": "surg-app-s3-q",
          "stem": "A 28-week pregnant woman presents with nausea, low-grade fever, localized right mid/upper abdominal tenderness, and elevated WBCs. What is the safest first-line imaging?",
          "options": [
            "Immediate contrast CT Abdomen",
            "Abdominal Ultrasound first, followed by non-contrast MRI if inconclusive to avoid ionizing radiation",
            "Serial abdominal X-rays",
            "No imaging since appendicitis does not occur in pregnancy"
          ],
          "correctIndex": 1,
          "explanation": "Appendicitis is the most common non-obstetric surgical emergency in pregnancy! The uterus pushes the appendix upward, and safe workup starts with US followed by non-contrast MRI.",
          "deepExplanation": "Delaying diagnosis in pregnancy dramatically increases perforation rates and preterm labor risk — early, radiation-safe imaging is vital."
        }
      },
      "stage4": {
        "stage": 4,
        "title": "Cost-Effective Alternatives & Complications",
        "subtitle": "Stage 4 — Day 7 Review",
        "dayLabel": "Day 7",
        "highlights": [
          "Wound infection is the most common post-op complication (days 4–7: erythema, throbbing pain, pus -> open stitches, drain, irrigate, and add antibiotics if cellulitis).",
          "Pelvic Abscess: swinging fever + mucoid diarrhea + tenesmus ~1 week post-op -> US/CT and drainage.",
          "Conservative Ochsner-Sherren regimen is reserved strictly for stable Appendicular Mass (IV antibiotics & monitoring) to avoid tearing adherent bowel loops."
        ],
        "clinicalBody": "Remember the 5 Ws of postoperative fever: Wind (atelectasis/pneumonia day 1–2), Water (UTI day 3), Wound (infection day 4–7), Walking (DVT day 5+), Wonder drugs / Abscess.",
        "question": {
          "id": "surg-app-s4-q",
          "stem": "A patient 6 days post-appendectomy for perforated appendicitis returns with fever 38.6°C and a red, swollen, throbbing incision draining pus. What is the primary treatment?",
          "options": [
            "Cover tightly with pressure gauze and keep sutures closed",
            "Partially open sutures to drain pus, irrigate thoroughly with saline, daily dressings, plus antibiotics if surrounding cellulitis",
            "Give oral analgesics without inspecting the incision",
            "Take back to the OR for right hemicolectomy"
          ],
          "correctIndex": 1,
          "explanation": "Golden surgical rule: 'Ubi pus, ibi evacua' (wherever there is pus, drain it)! Antibiotics alone cannot penetrate trapped pus without opening and draining the wound.",
          "deepExplanation": "Removing 1–2 sutures over the fluctuant pocket and irrigating with warm saline rapidly resolves pain and fever within 24 hours."
        }
      }
    },
    "glossary": [
      {
        "term": "Alvarado Score",
        "fullExpansion": "Clinical Scoring System for Acute Appendicitis (MANTRELS)",
        "arabicMeaning": "10-point clinical probability score for acute appendicitis",
        "clinicalNote": "Scores migration, anorexia, nausea, RIF tenderness, rebound, fever, leukocytosis, and left shift; >= 7 indicates high likelihood."
      },
      {
        "term": "Testicular Torsion",
        "fullExpansion": "Twisting of the Spermatic Cord Cutting Off Blood Supply",
        "arabicMeaning": "Acute twisting of the spermatic cord causing testicular ischemia",
        "clinicalNote": "Time-critical surgical emergency (< 6h window); sudden severe testicular/lower abdominal pain with a high-riding testis."
      }
    ],
    "stations": {
      "station1": {
        "vitals": [
          {
            "label": "Temp",
            "value": "38.0",
            "unit": "°C",
            "status": "warning"
          },
          {
            "label": "HR",
            "value": "104",
            "unit": "bpm",
            "status": "warning"
          },
          {
            "label": "Pain",
            "value": "RIF",
            "unit": "Migrating",
            "status": "critical"
          },
          {
            "label": "WBC",
            "value": "14.5",
            "unit": "10^3/µL",
            "status": "warning"
          }
        ],
        "patientQuote": "Doctor, the pain started around my belly button yesterday and I lost my appetite; today it moved down to my lower right side and hurts horribly when I cough!",
        "decisionQuestion": "What mandatory step must be done before taking a young woman with RIF pain to the OR for appendicitis?",
        "options": [
          "Keep NPO + IV fluids + urinalysis and mandatory Pregnancy Test in females to exclude Ectopic Pregnancy",
          "Give IM Voltaren and discharge home since she can still walk"
        ],
        "correctIndex": 0,
        "instantFeedback": "Top professionalism! Keeping the patient NPO and ordering a pregnancy test in every reproductive-age female with RIF pain prevents operating on a missed ectopic pregnancy!",
        "whyPhysiology": "Initial periumbilical pain is visceral (T10); once inflammation reaches the parietal peritoneum, pain localizes sharply to McBurney's point — closely mimicking tubal or ovarian emergencies in women."
      },
      "station2": {
        "whatHappens": "Luminal obstruction of the appendix (by a fecolith or lymphoid hyperplasia) traps bacteria, raises intraluminal pressure, and compromises wall perfusion until perforation occurs.",
        "commonCauses": [
          "Fecolith (hardened fecal stone obstructing the lumen in adolescents and adults)",
          "Lymphoid hyperplasia following viral infection in children and teens",
          "In older adults: cecal malignancy may mimic or obstruct the appendix"
        ],
        "redFlags": [
          {
            "text": "Sudden brief pain relief for ~1 hour followed by diffuse board-like abdominal pain (Peritonitis)",
            "whyNote": "Classic sign of perforation releasing luminal tension before pus floods the peritoneal cavity!"
          },
          {
            "text": "Skipping the Pregnancy Test in a young woman with RIF pain"
          },
          {
            "text": "Giving strong analgesic injections and discharging before surgical evaluation"
          }
        ]
      },
      "station3": {
        "subtitle": "Tap the critical mandatory test before OR transfer or discharge",
        "labs": [
          {
            "id": "app-preg",
            "name": "Urine / Serum Beta-hCG (every reproductive-age female)",
            "normalRange": "Negative",
            "expectedHere": "100% mandatory to exclude Ectopic Pregnancy!",
            "isCritical": true,
            "redFlagReveal": "Classic career-defining miss: a woman goes to the OR for 'appendicitis' and the surgeon finds a ruptured bleeding fallopian tube! A 20-EGP, 15-second pregnancy test is mandatory for every female with RIF pain!",
            "whyNote": "Pair with pelvic US to rule out ovarian torsion or ruptured hemorrhagic cyst."
          },
          {
            "id": "app-cbc",
            "name": "CBC + CRP (Alvarado Score)",
            "normalRange": "WBC 4 - 11 · Neutrophils < 70%",
            "expectedHere": "Elevated WBC (12–18k) with left shift and elevated CRP"
          },
          {
            "id": "app-urine",
            "name": "Urinalysis",
            "normalRange": "Clear of significant pus or RBCs",
            "expectedHere": "Rules out ureteric stone / UTI (remember: an adjacent inflamed appendix can cause mild sterile pyuria!)"
          },
          {
            "id": "app-us",
            "name": "US Abdomen / Pelvis (or CT in equivocal cases)",
            "normalRange": "Diameter < 6 mm · compressible",
            "expectedHere": "Non-compressible tubular structure > 6 mm in RIF"
          }
        ]
      },
      "station4": {
        "erRx": [
          {
            "drug": "Strict NPO + IV Ringer Lactate / Normal Saline",
            "dose": "Immediate preoperative prep (Laparoscopic / Open Appendectomy) — no oral intake or laxatives",
            "egpPrice": "~20–30 EGP / bottle"
          },
          {
            "drug": "Xone (Ceftriaxone 1g) + Flagyl (Metronidazole 500mg) IV",
            "dose": "Preoperative prophylactic dose covering Gram-negatives and anaerobes to reduce wound infection",
            "egpPrice": "Xone ~65–85 EGP · Flagyl ~25–35 EGP (in hospital)",
            "whyNote": "Pre-incision antibiotics markedly lower surgical site and intra-abdominal infections."
          },
          {
            "drug": "Perfalgan 1g IV (judicious analgesia after surgical exam)",
            "dose": "Do not obscure exam before initial surgical evaluation unless plan is established",
            "egpPrice": "~55–75 EGP"
          }
        ],
        "homeRx": [
          {
            "drug": "Post-op discharge: Augmentin / Hibiotic 1g (ONLY if perforated/complicated) + Perfalgan/Cetal",
            "dose": "Uncomplicated laparoscopic appendectomy needs NO prolonged post-op antibiotics! Keep dressing clean and remove sutures on schedule",
            "egpPrice": "Hibiotic ~90–115 EGP · Cetal ~25 EGP"
          },
          {
            "drug": "Early ambulation & gradual diet advancement per surgeon",
            "dose": "Return STAT for fever > 38°C, wound purulence, or persistent vomiting",
            "egpPrice": "0 EGP"
          }
        ],
        "neverDo": [
          {
            "text": "NEVER give laxatives or enemas to a patient with RIF pain!",
            "whyNote": "Forceful peristalsis can immediately rupture the inflamed appendix!"
          },
          {
            "text": "NEVER skip a pregnancy test in any childbearing-age woman with RIF pain."
          },
          {
            "text": "NEVER dismiss RUQ pain in 2nd/3rd trimester pregnancy — the uterus displaces the appendix upward!"
          }
        ]
      },
      "goldenRule": "Periumbilical -> RIF pain -> NPO + Pregnancy test for females -> No laxatives."
    },
    "extraQuestion4": {
      "id": "app-q4",
      "stem": "A 28-week pregnant woman presents with acute RUQ / right flank pain, anorexia, nausea, and fever 38°C. Ultrasound shows a completely normal gallbladder, and urinalysis is completely clear. What belongs at the top of your differential?",
      "options": [
        "Simple GERD",
        "Acute Appendicitis (the enlarging uterus displaces the appendix upward toward the liver in late pregnancy!)",
        "Iron deficiency alone",
        "Normal pregnancy discomfort needing no surgical review"
      ],
      "correctIndex": 1,
      "explanation": "Gravid uterine enlargement lifts the appendix out of the RIF into the RUQ/flank; missing it as biliary or renal pain puts both mother and fetus at serious risk.",
      "deepExplanation": "Involve Surgery and OB/GYN jointly; non-contrast MRI or timely surgical intervention is far safer than delayed perforation."
    }
  },
  "seed-obgyn-preeclampsia": {
    "title": "Pre-eclampsia & Eclampsia",
    "summary": "Complete MgSO4 protocol, pregnancy-safe antihypertensives with Egyptian trade names, and monitoring for toxicity.",
    "cards": [
      {
        "id": "scenario",
        "title": "OB/GYN Triage Scenario",
        "subtitle": "Card 1 of 4",
        "content": "A 27-year-old primigravida at 34 weeks' gestation presents to the OB/GYN emergency department with a severe frontal headache unresponsive to analgesics, blurred vision with flashing lights (photopsia), sharp epigastric and right upper quadrant (RUQ) pain, and sudden facial and hand edema.",
        "bullets": [
          "Blood pressure: BP 165/110 mmHg (rechecked after 15 minutes and remains ≥ 160/110!).",
          "Urine dipstick: 3+ proteinuria (+++).",
          "Immediate classification: Pre-eclampsia with Severe Features — at imminent risk of eclamptic seizures at any moment!"
        ],
        "pearl": "Epigastric pain in a pregnant woman after 20 weeks' gestation = Pre-eclampsia / HELLP until proven otherwise! Never give her an antacid and discharge her without checking blood pressure first!"
      },
      {
        "id": "red_flags",
        "title": "Red Flags",
        "subtitle": "Card 2 of 4",
        "content": "Any of the following findings escalates the case to a top-priority obstetric emergency requiring immediate admission, MgSO4, and urgent blood pressure control:",
        "bullets": [
          "BP ≥ 160/110 mmHg (high risk of maternal intracranial hemorrhage!).",
          "Neurologic symptoms (Imminent Eclampsia): severe headache, blurred vision/diplopia, brisk deep tendon reflexes (Hyperreflexia / Clonus).",
          "Epigastric or RUQ pain (hepatic capsule distension → risk of HELLP syndrome or hepatic rupture).",
          "Acute dyspnea (Pulmonary edema), oliguria (< 30 mL/hr), or vaginal bleeding (placental abruption)."
        ],
        "pearl": "If eclamptic seizures occur: secure the airway + place in left lateral position + administer oxygen + give MgSO4 immediately (NOT Diazepam as first-line)."
      },
      {
        "id": "labs",
        "title": "Required Labs & Investigations",
        "subtitle": "Card 3 of 4",
        "content": "Urgent workup to evaluate maternal end-organ function (rule out HELLP) and assess fetal well-being:",
        "bullets": [
          "CBC (especially platelets — < 100,000 is a severe feature and a hallmark of HELLP!).",
          "Liver function tests (LFT: AST, ALT — elevated ≥ 2× upper limit of normal) + LDH and peripheral blood smear for hemolysis.",
          "Renal function tests (KFT: Creatinine > 1.1 mg/dL is a severe feature) + Uric Acid + Coagulation profile (INR/PTT).",
          "Urine protein testing + fetal heart rate monitoring with CTG and Doppler ultrasound."
        ],
        "pearl": "Never delay starting treatment while waiting for proteinuria results if BP is ≥ 160/110 with severe features!"
      },
      {
        "id": "treatment",
        "title": "Treatment Plan (Egyptian Trade Names)",
        "subtitle": "Card 4 of 4",
        "content": "Goals: prevent/control seizures + lower blood pressure safely + plan delivery (the only definitive cure):",
        "bullets": [
          "1) Seizure prophylaxis & treatment — MgSO4 (Pritchard / Zuspan protocol): loading dose 4 g IV very slowly over 15–20 minutes (diluted in normal saline), followed by maintenance 1 g/hr via syringe pump (or 5 g deep IM into alternate buttocks q4h).",
          "2) Severe hypertension (≥ 160/110) — lower gradually to ~140–150 / 90–100 (avoid abrupt drops that compromise uteroplacental perfusion!): Labetalol IV (Trandate 20 mg then 40 mg) or Hydralazine IV, or immediate/extended-release oral Nifedipine (Adalat / Epilat 10 mg PO — NEVER sublingual!).",
          "3) Chronic/moderate hypertension in pregnancy: Aldomet (Methyldopa 250–500 mg), Epilat Retard / Adalat LA (Nifedipine), or Labetalol — ACEIs and ARBs are strictly contraindicated!",
          "4) Hourly monitoring for MgSO4 toxicity: RR ≥ 16, intact patellar reflex, and urine output ≥ 30 mL/hr (keep antidote ready: 10 mL Calcium Gluconate 10% slow IV)."
        ],
        "pearl": "The definitive treatment for pre-eclampsia is delivery AFTER maternal stabilization (never in the middle of an active seizure or BP of 190!)."
      }
    ],
    "questions": [
      {
        "id": "ob-pe-q1",
        "stem": "A pregnant patient at 33 weeks' gestation is receiving MgSO4 for severe pre-eclampsia. On reassessment, her respiratory rate is 11/min and her patellar reflexes are completely absent. What is the immediate action?",
        "options": [
          "Continue the next scheduled MgSO4 dose as ordered",
          "Stop MgSO4 immediately and give the antidote: 10 mL Calcium Gluconate 10% slow IV over 3 minutes with oxygen",
          "Give an IV Lasix injection solely to boost urine output",
          "Administer an additional dose of Aldomet"
        ],
        "correctIndex": 1,
        "explanation": "Loss of patellar reflexes followed by respiratory depression (< 14–16/min) are classic signs of magnesium toxicity (hypermagnesemia); stop the infusion immediately and give slow IV Calcium Gluconate 10%!",
        "deepExplanation": "Magnesium is cleared renally, so oliguria leads to rapid accumulation and neuro-cardiac toxicity. Calcium Gluconate rapidly antagonizes magnesium at the neuromuscular junction and myocardium within minutes."
      },
      {
        "id": "ob-pe-q2",
        "stem": "Which of the following antihypertensives is strictly contraindicated (teratogenic) during pregnancy and must be discontinued immediately once pregnancy is confirmed?",
        "options": [
          "Methyldopa (Aldomet)",
          "Labetalol (Trandate)",
          "ACE Inhibitors such as Capoten / Tritace, and ARBs",
          "Nifedipine LA (Epilat Retard)"
        ],
        "correctIndex": 2,
        "explanation": "ACEIs and ARBs cause severe fetal malformations, fetal renal failure, and oligohydramnios and are strictly contraindicated in pregnancy; safe alternatives are Aldomet, Labetalol, and Nifedipine.",
        "deepExplanation": "A high-yield staple in every Egyptian OB/GYN and internal medicine clinic: any pregnant hypertensive patient taking Capoten, Concor, or Co-Tareg must have her regimen switched promptly to pregnancy-safe alternatives."
      },
      {
        "id": "ob-pe-q3",
        "stem": "A pregnant woman at 35 weeks' gestation presents to the ER complaining of severe epigastric burning/pain and a mild headache. What is the first step you must never skip before prescribing any treatment?",
        "options": [
          "Prescribe an antacid syrup and discharge her home immediately",
          "Measure blood pressure (BP) and check urine protein to rule out pre-eclampsia and HELLP syndrome",
          "Perform an urgent upper GI endoscopy",
          "Give an intramuscular Voltaren analgesic injection"
        ],
        "correctIndex": 1,
        "explanation": "Epigastric pain in the second half of pregnancy is a classic sign of hepatic capsule swelling/distension in pre-eclampsia/HELLP, and NSAIDs such as Voltaren are contraindicated in the third trimester!",
        "deepExplanation": "Measuring blood pressure takes only one minute and can save both mother and fetus from catastrophic eclampsia or hepatic hemorrhage."
      }
    ],
    "stages": {
      "stage2": {
        "stage": 2,
        "title": "Most Common Mistakes in OB/GYN Triage",
        "subtitle": "Stage 2 — Day 1 Review",
        "dayLabel": "Day 1",
        "highlights": [
          "Placing an Adalat / Epilat capsule sublingually (SL) causes an abrupt, severe BP drop that compromises uteroplacental perfusion; give it orally (PO) only!",
          "Fluid-overloading a pre-eclampsia patient with IV fluids! Her leaky vasculature readily develops acute pulmonary edema (restrict total fluids to ~80 mL/hr).",
          "Giving Methergin for postpartum hemorrhage in a hypertensive or pre-eclamptic patient → strictly contraindicated because it causes severe vasoconstriction and intracranial hemorrhage!"
        ],
        "clinicalBody": "Always remember: a pre-eclamptic patient has generalized vasospasm and hypoalbuminemia; excess IV fluids rapidly accumulate in the lungs, and postpartum Methergin is strictly contraindicated (use Syntocinon or Misotac instead).",
        "question": {
          "id": "ob-pe-s2-q",
          "stem": "A woman with pre-eclampsia has just delivered and develops mild uterine atony (PPH). Which uterotonic agent is contraindicated because of her hypertension?",
          "options": [
            "Oxytocin (Syntocinon) IV infusion",
            "Ergometrine (Methergin) IM or IV",
            "Misoprostol (Misotac) PR or SL",
            "Uterine fundal massage"
          ],
          "correctIndex": 1,
          "explanation": "Methergin (Methylergometrine) causes intense systemic vasoconstriction and severe hypertensive spikes that can precipitate a hemorrhagic stroke in a pre-eclamptic patient!",
          "deepExplanation": "In hypertensive obstetric patients, rely safely on Syntocinon, Misotac, uterine massage, and Tranexamic acid (Kapron)."
        }
      },
      "stage3": {
        "stage": 3,
        "title": "Differential Diagnosis (DDx) & Clinical Twist",
        "subtitle": "Stage 3 — Day 3 Review",
        "dayLabel": "Day 3",
        "highlights": [
          "HELLP Syndrome: can present with only mildly elevated or even normal BP in up to 15% of cases! Always check for the triad: Hemolysis + Elevated Liver enzymes + Low Platelets (< 100k).",
          "Postpartum Eclampsia: pre-eclampsia and eclamptic seizures can present for the first time after delivery — classically within 48 hours, and occasionally weeks postpartum!",
          "Epilepsy or Cerebral Venous Sinus Thrombosis (CVST): consider if seizures persist despite MgSO4 or if focal neurologic deficits are present."
        ],
        "clinicalBody": "Never lower your guard simply because delivery is complete! A patient with pre-eclampsia must remain under strict BP monitoring and MgSO4 infusion for a full 24 hours after delivery or after her last seizure.",
        "question": {
          "id": "ob-pe-s3-q",
          "stem": "A woman had a normal vaginal delivery 18 hours ago (with borderline BPs around 140/90) and suddenly develops a generalized tonic-clonic seizure on the ward with a BP of 170/110. What is the diagnosis and immediate action?",
          "options": [
            "Eclampsia is impossible because she has already delivered",
            "Postpartum Eclampsia: secure the airway + start MgSO4 immediately + cautiously lower BP",
            "Mild hypocalcemia treated with oral vitamin D tablets",
            "Postpartum panic attack"
          ],
          "correctIndex": 1,
          "explanation": "Roughly one-third of eclampsia cases occur postpartum! Treat immediately with the exact same protocol: airway protection, MgSO4, and controlled BP reduction.",
          "deepExplanation": "Counsel every pre-eclampsia patient prior to discharge to return immediately if severe headache, visual disturbances, or epigastric pain recur during the first two weeks postpartum."
        }
      },
      "stage4": {
        "stage": 4,
        "title": "Cost-Effective Alternatives & Complications",
        "subtitle": "Stage 4 — Day 7 Review",
        "dayLabel": "Day 7",
        "highlights": [
          "Golden low-cost prophylaxis for future pregnancies: Aspocid 75–150 mg PO once nightly starting at 12–16 weeks' gestation significantly reduces the risk of recurrent pre-eclampsia!",
          "In peripheral units without a syringe pump, use the Pritchard protocol (4 g MgSO4 slow IV + 10 g deep IM mixed with 1 mL lidocaine to reduce pain) prior to transfer to a tertiary center.",
          "Postpartum follow-up: recheck BP at 6 weeks postpartum to confirm normalization and rule out chronic hypertension."
        ],
        "clinicalBody": "Transfer to a tertiary hospital equipped with NICU and ICU must happen AFTER administering the MgSO4 loading dose and stabilizing blood pressure — never before stabilization.",
        "question": {
          "id": "ob-pe-s4-q",
          "stem": "A woman with a history of severe pre-eclampsia in her first pregnancy presents for antenatal care early in her second pregnancy (13 weeks). What is the most effective, accessible preventive intervention?",
          "options": [
            "Start daily MgSO4 from the third month",
            "Start low-dose aspirin (Aspocid 75–150 mg PO nightly) daily from 12–16 weeks until delivery",
            "Strict complete restriction of water and salt throughout pregnancy",
            "Strict bed rest for 6 months without medications"
          ],
          "correctIndex": 1,
          "explanation": "Low-dose aspirin (75–150 mg nightly) initiated at 12–16 weeks' gestation is the most evidence-based preventive intervention to reduce pre-eclampsia in high-risk pregnancies.",
          "deepExplanation": "Strict salt restriction and prolonged bed rest have not been shown to prevent pre-eclampsia; in fact, strict bed rest increases the risk of venous thromboembolism (DVT)!"
        }
      }
    },
    "glossary": [
      {
        "term": "Imminent Eclampsia",
        "fullExpansion": "Impending Eclamptic Seizures",
        "arabicMeaning": "Pre-eclampsia with severe neurologic/hepatic prodrome threatening imminent seizures",
        "clinicalNote": "Severe headache + blurred vision + epigastric pain + hyperreflexia with elevated BP; mandates immediate MgSO4 before a seizure strikes."
      },
      {
        "term": "CTG",
        "fullExpansion": "Cardiotocography",
        "arabicMeaning": "Electronic fetal heart rate and uterine contraction monitoring",
        "clinicalNote": "Essential assessment to confirm fetal well-being and rule out fetal hypoxia."
      }
    ],
    "stations": {
      "station1": {
        "vitals": [
          {
            "label": "BP",
            "value": "168/110",
            "unit": "mmHg",
            "status": "critical"
          },
          {
            "label": "GA",
            "value": "35",
            "unit": "wks",
            "status": "warning"
          },
          {
            "label": "Headache",
            "value": "Severe",
            "unit": "Blurred vision",
            "status": "critical"
          },
          {
            "label": "Epigastric",
            "value": "Pain",
            "unit": "Imminent!",
            "status": "critical"
          }
        ],
        "patientQuote": "Doctor, I'm eight months pregnant, my head feels like it's going to explode since this morning, my vision is blurry, and my upper stomach is burning badly!",
        "decisionQuestion": "What is the first injection to protect this pregnant patient from seizures right now?",
        "options": [
          "Start Magnesium Sulfate (MgSO4: 4–6 g slow IV load over 15–20 min + 1–2 g/hr) alongside Labetalol/Hydralazine for BP",
          "Give Voltaren IM for the headache and oral Capoten to lower BP, then schedule clinic follow-up next week"
        ],
        "correctIndex": 0,
        "instantFeedback": "Immediate lifesaving call for both mother and fetus! Severe headache + blurred vision + epigastric pain with BP ≥ 160/110 = severe pre-eclampsia with imminent eclampsia, and only MgSO4 prevents seizures! Capoten is lethal/teratogenic to the fetus.",
        "whyPhysiology": "Pre-eclampsia causes cerebral vasospasm and increased intracranial pressure; MgSO4 blocks NMDA receptors and prevents eclamptic seizures far more effectively than Diazepam or Phenytoin."
      },
      "station2": {
        "whatHappens": "Abnormal placentation after 20 weeks releases anti-angiogenic factors that trigger systemic vasoconstriction, raising blood pressure, causing proteinuria and thrombocytopenia, and threatening the kidneys, liver, and brain.",
        "commonCauses": [
          "First pregnancy (Primigravida), multiple gestation, or gestational diabetes",
          "Prior history of pre-eclampsia, chronic hypertension, or renal disease",
          "Missed antenatal BP checks or dismissing third-trimester headache and epigastric pain"
        ],
        "redFlags": [
          {
            "text": "Epigastric or right upper quadrant (RUQ) pain",
            "whyNote": "Indicates hepatic capsule distension and dangerous HELLP syndrome (hemolysis + elevated liver enzymes + low platelets)!"
          },
          {
            "text": "Eclamptic seizures (priority is MgSO4, NOT Valium!)"
          },
          {
            "text": "Loss of patellar reflex, respiratory depression, or urine output < 30 mL/hr during MgSO4",
            "whyNote": "Sign of magnesium toxicity → stop the drip immediately and give Calcium Gluconate 1 g IV!"
          }
        ]
      },
      "station3": {
        "subtitle": "Tap the critical indicator that unmasks HELLP syndrome or magnesium toxicity",
        "labs": [
          {
            "id": "pe-hellp",
            "name": "CBC (Platelets) + LFTs (ALT/AST) + LDH",
            "normalRange": "Plt > 150k · ALT/AST < 40 U/L",
            "expectedHere": "Plt < 100k + ALT/AST ≥ 2× + hemolysis = HELLP!",
            "isCritical": true,
            "redFlagReveal": "HELLP syndrome is an urgent obstetric delivery emergency! Do not assume bleeding will be minor; platelets < 100,000 with epigastric pain and elevated transaminases mean immediate stabilization with MgSO4 and expedited delivery regardless of gestational age!",
            "whyNote": "Epigastric pain in pre-eclampsia often reflects subcapsular hepatic hemorrhage — never dismiss it as reflux!"
          },
          {
            "id": "pe-bp",
            "name": "Blood Pressure, Patellar Reflex & Urine Output Monitoring",
            "normalRange": "BP < 140/90 · Urine > 30 mL/hr",
            "expectedHere": "≥ 160/110 = severe; hold MgSO4 if patellar reflex disappears"
          },
          {
            "id": "pe-urine",
            "name": "Urinalysis (Proteinuria / Albumin)",
            "normalRange": "Negative or Protein/Cr < 0.3",
            "expectedHere": "++ / +++ (but severe features or HELLP establish the diagnosis even if urine is negative!)"
          },
          {
            "id": "pe-fetal",
            "name": "Cardiotocography (CTG) & Obstetric Ultrasound",
            "normalRange": "Baseline 110–160 bpm · reactive tracing",
            "expectedHere": "Assess fetal well-being and growth while preparing for safe delivery once stabilized"
          }
        ]
      },
      "station4": {
        "erRx": [
          {
            "drug": "Magnesium Sulfate (MgSO4) + Ready Antidote (Calcium Gluconate)",
            "dose": "4–6 g slow IV over 15–20 min then 1–2 g/hr (or Pritchard IM if no pump available); antidote: Calcium Gluconate 1 g IV",
            "egpPrice": "~15–25 EGP / ampoule (free in every delivery room and ER)",
            "whyNote": "The only first-line drug proven to prevent and terminate eclamptic seizures."
          },
          {
            "drug": "Labetalol IV (or Hydralazine IV or oral Nifedipine/Epilat)",
            "dose": "If BP ≥ 160/110 → lower smoothly to ~140–150/90–100 (never drop precipitously to avoid compromising placental perfusion!)",
            "egpPrice": "Epilat Retard / Aldomet ~35–75 EGP · IV in hospital"
          }
        ],
        "homeRx": [
          {
            "drug": "Next Pregnancy (Golden Budget Prophylaxis): Aspocid 75–150 mg",
            "dose": "1 tablet PO nightly from 12–16 weeks' gestation until delivery for high-risk mothers",
            "egpPrice": "~15–20 EGP / box",
            "whyNote": "Significantly reduces recurrent pre-eclampsia at minimal cost."
          },
          {
            "drug": "Postpartum BP Control (Aldomet / Norvasc — safe in lactation) & 6-Week Follow-Up",
            "dose": "Strictly avoid ACEIs such as Capoten during pregnancy",
            "egpPrice": "Aldomet ~55 EGP · Norvasc generic ~30 EGP"
          }
        ],
        "neverDo": [
          {
            "text": "NEVER give Capoten / Tritace (ACEIs), ARBs, or Lasix to a pregnant patient with pre-eclampsia!",
            "whyNote": "ACEIs cause fetal renal failure and teratogenicity, and Lasix depletes plasma volume and worsens placental hypoperfusion."
          },
          {
            "text": "NEVER dismiss epigastric pain + headache in a pregnant woman as simple heartburn, prescribe Maalox, and discharge her without measuring BP!"
          },
          {
            "text": "NEVER give Methergine at delivery to a hypertensive or pre-eclamptic patient!"
          }
        ]
      },
      "goldenRule": "Headache or epigastric pain + BP ≥ 160/110 in pregnancy → MgSO4 STAT → NEVER Capoten or Methergine."
    },
    "extraQuestion4": {
      "id": "pe-preg-q4",
      "stem": "An eclampsia patient has been on an MgSO4 infusion for 5 hours. The nurse notes completely absent patellar reflexes, a drop in respiratory rate to 10/min, and only 15 mL of urine output over the past hour. What is your immediate action?",
      "options": [
        "Increase the MgSO4 infusion rate to compensate",
        "Stop MgSO4 immediately and administer the antidote: 10 mL of Calcium Gluconate 10% (1 g) slow IV with oxygen support",
        "Give Lasix 80 mg IV",
        "Give Valium 10 mg IV"
      ],
      "correctIndex": 1,
      "explanation": "Loss of deep tendon reflexes followed by respiratory depression and oliguria indicates acute magnesium toxicity; stopping the infusion immediately and giving Calcium Gluconate 1 g IV rapidly reverses toxicity!",
      "deepExplanation": "This is why hourly monitoring of the magnesium safety triad (RR ≥ 14, urine output ≥ 30 mL/hr, present patellar reflex) is mandatory throughout the entire infusion."
    }
  },
  "seed-er-anaphylaxis": {
    "title": "Acute Anaphylaxis",
    "summary": "Immediate lifesaving intervention in anaphylactic shock: IM Adrenaline in the anterolateral thigh FIRST before any antihistamine!",
    "cards": [
      {
        "id": "scenario",
        "title": "ER Triage Scenario",
        "subtitle": "Card 1 of 4",
        "content": "A 26-year-old man received a Ceftriaxone (Xone) antibiotic injection at a local pharmacy 10 minutes ago. He arrives at the ER scratching intensely, with swollen lips (angioedema), a hoarse voice with inspiratory stridor, and severe dizziness.",
        "bullets": [
          "Vitals: BP 78/48, HR 132 (tachycardia), RR 28, SpO2 90% on room air.",
          "Skin: diffuse urticaria and generalized flushing.",
          "Auscultation: diffuse expiratory wheezes across the chest with laryngeal stridor."
        ],
        "pearl": "Anaphylaxis can present with hypotension and severe abdominal cramping WITHOUT visible urticaria in 10–20% of cases!"
      },
      {
        "id": "red_flags",
        "title": "Red Flags",
        "subtitle": "Card 2 of 4",
        "content": "Adrenaline does not wait for an IV cannula; every minute lost securing the airway means imminent asphyxiation or cardiac arrest:",
        "bullets": [
          "Tongue or laryngeal edema with stridor and severe hoarseness (imminent airway obstruction).",
          "Refractory severe hypotension unresponsive to the first two IM doses → call ICU immediately to start a titrated Adrenaline IV infusion.",
          "Cyanosis, SpO2 < 90%, or progressively declining consciousness.",
          "Delayed recurrence of symptoms after initial recovery (Biphasic Reaction) within 4–12 hours."
        ],
        "pearl": "NEVER give an undiluted IV bolus of Adrenaline to a patient with a pulse and intact perfusion except in ICU using the proper 1:10,000 dilution — otherwise you risk triggering VF or myocardial infarction!"
      },
      {
        "id": "labs",
        "title": "Rapid Assessment & Workup",
        "subtitle": "Card 3 of 4",
        "content": "The diagnosis is 100% clinical — NEVER delay the Adrenaline injection to wait for any lab test!",
        "bullets": [
          "Immediate ABCDE assessment: airway patency, voice quality, pulse, BP, and SpO2.",
          "Continuous ECG monitor after Adrenaline with vital signs rechecked every 5 minutes.",
          "ABG if dyspnea or hypoxemia persists despite repeated Adrenaline doses.",
          "Review drug/food allergy triggers (penicillins, NSAIDs such as Voltaren/Ketolac, insect stings, shellfish)."
        ],
        "pearl": "Patient positioning: lay the patient flat on their back and elevate the legs! NEVER sit them up or stand them suddenly — this triggers Empty Ventricle Syndrome and sudden cardiac arrest."
      },
      {
        "id": "treatment",
        "title": "Treatment Plan (Egyptian Trade Names)",
        "subtitle": "Card 4 of 4",
        "content": "The universal golden rule of emergency medicine: IM Epinephrine/Adrenaline FIRST; everything else is secondary adjunct therapy!",
        "bullets": [
          "1) Adrenaline (1:1000 — 1 mg/1 mL ampoule): 0.3 to 0.5 mL IM into the mid-anterolateral thigh. Pediatric dose: 0.01 mL/kg (max 0.3 mL). Repeat every 5–15 minutes if no improvement.",
          "2) Supine positioning with leg elevation + high-flow O2 (10–15 L/min) + two 18G IV cannulas and 1 L Normal Saline rapidly to restore BP.",
          "3) Adjuncts (ONLY AFTER Adrenaline): Avil ampoule slow IV (or Diphenhydramine) for pruritus, Solu-Cortef 200 mg IV (or Dexamethasone 8 mg IV) to help reduce biphasic risk, plus Farcolin nebulizer for persistent bronchospasm.",
          "4) Observation & discharge: observe for 4–6 hours (or 12–24 hours in severe cases) for biphasic reactions, and provide a clear written allergy alert naming the culprit drug."
        ],
        "pearl": "Deltoid IM or subcutaneous (SC) absorption is much slower; the anterolateral thigh (vastus lateralis) delivers the fastest systemic peak!"
      }
    ],
    "questions": [
      {
        "id": "anaph-q1",
        "stem": "A patient rushes into the ER after a penicillin injection with lip swelling, stridor, and BP 80/50. What is the very first injection you must give immediately?",
        "options": [
          "Slow IV Avil ampoule + Dexamethasone ampoule first",
          "Adrenaline 0.5 mL (1:1000) IM into the anterolateral thigh STAT",
          "Farcolin nebulizer alone and observe for 15 minutes",
          "Dextrose 5% IV infusion to raise blood pressure"
        ],
        "correctIndex": 1,
        "explanation": "IM Adrenaline in the anterolateral thigh is the ONLY first-line lifesaving drug in anaphylaxis; Avil and Solu-Cortef are secondary adjuncts that neither reverse laryngeal edema nor restore BP rapidly!",
        "deepExplanation": "Delaying Adrenaline by starting with antihistamines and steroids is the leading cause of in-hospital anaphylaxis fatalities. Adrenaline acts on Alpha-1 receptors (vasoconstriction and reduced airway edema) and Beta-2 receptors (bronchodilation and mast-cell stabilization)."
      },
      {
        "id": "anaph-q2",
        "stem": "An anaphylactic shock patient's BP improves and wheezing resolves after IM Adrenaline. He asks to stand up and walk to the bathroom. What is the correct medical response?",
        "options": [
          "Allow him to stand as long as his BP has reached 110/70",
          "Strictly prohibit standing; keep him supine with legs elevated under observation for at least 4–6 hours",
          "Discharge him immediately with a Telfast tablet",
          "Stand him upright for a standing chest X-ray"
        ],
        "correctIndex": 1,
        "explanation": "Sudden upright posture during anaphylaxis acutely reduces venous return and can trigger sudden cardiac arrest (Empty Ventricle Syndrome), and observation is mandatory to catch biphasic reactions.",
        "deepExplanation": "Massive vasodilation and capillary plasma leak during anaphylaxis leave the intravascular space depleted; sitting or standing abruptly pools blood in the lower extremities and empties the right ventricle!"
      },
      {
        "id": "anaph-q3",
        "stem": "A patient develops dyspnea after a Xone injection, receives Solu-Cortef + Avil with improvement in itching, but wheezing and BP 85/55 persist after 5 minutes. What should you do?",
        "options": [
          "Give another IV dose of Avil",
          "Give Adrenaline 0.3–0.5 mL IM in the thigh immediately with a rapid 1 L Normal Saline bolus",
          "Give Lasix 100 mg IV",
          "Wait an hour for the corticosteroid to take effect"
        ],
        "correctIndex": 1,
        "explanation": "Persistent bronchospasm or hypotension means ongoing anaphylaxis requiring immediate IM Adrenaline in the thigh plus aggressive IV crystalloid support.",
        "deepExplanation": "Corticosteroids take 4–6 hours for clinical onset and NEVER treat acute shock or upper airway edema."
      }
    ],
    "stages": {
      "stage2": {
        "stage": 2,
        "title": "Most Common Mistakes in the ER",
        "subtitle": "Stage 2 — Day 1 Review",
        "dayLabel": "Day 1",
        "highlights": [
          "Fatal mistake #1: starting with Avil + Dexamethasone and withholding IM Adrenaline out of fear of hypertension.",
          "Fatal mistake #2: injecting undiluted IV Adrenaline in a perfusing anaphylaxis patient → triggers VT/VF and dangerous arrhythmias.",
          "Fatal mistake #3: discharging the patient as soon as initial symptoms resolve without 4–6 hours of observation."
        ],
        "clinicalBody": "Many junior doctors hesitate to give IM Adrenaline out of concern for cardiac effects, yet the IM thigh dose (0.3–0.5 mL) is remarkably safe compared to the lethal risk of asphyxiation from untreated anaphylaxis!",
        "question": {
          "id": "anaph-s2-q",
          "stem": "A colleague suggests giving a full ampoule of Adrenaline (1 mL of 1:1000) IV push directly to a severely allergic patient who is still conscious with a BP of 85/50. What is the right response?",
          "options": [
            "Agree — IV is always faster",
            "Undiluted IV push is contraindicated in a patient with a pulse; give 0.3–0.5 mL IM into the anterolateral thigh",
            "Give it subcutaneously in the abdomen instead",
            "Skip Adrenaline and rely on corticosteroids alone"
          ],
          "correctIndex": 1,
          "explanation": "Undiluted IV 1:1000 Adrenaline is reserved exclusively for cardiac arrest (CPR); in anaphylaxis with a pulse, use IM thigh injection or a carefully diluted ICU IV infusion.",
          "deepExplanation": "Check the concentration: standard Egyptian Adrenaline ampoules are 1 mg/1 mL (1:1000). Undiluted IV push causes catastrophic hypertensive spikes, intracranial hemorrhage, or VF."
        }
      },
      "stage3": {
        "stage": 3,
        "title": "Differential Diagnosis (DDx) & Clinical Twist",
        "subtitle": "Stage 3 — Day 3 Review",
        "dayLabel": "Day 3",
        "highlights": [
          "Vasovagal Attack post-injection: cool pale skin, diaphoresis, and bradycardia — NO angioedema or urticaria.",
          "Anaphylaxis on Beta-Blockers (Concor / Inderal): the patient may be refractory to Adrenaline; give IV Glucagon 1–5 mg alongside IV fluids!",
          "Hereditary Angioedema or ACEi-induced Angioedema (Capoten/Tritace): lip and tongue swelling WITHOUT urticaria that responds poorly to Adrenaline or steroids!"
        ],
        "clinicalBody": "If a patient taking Concor (beta-blocker) develops anaphylactic shock refractory to two doses of Adrenaline, think immediately of IV Glucagon — it bypasses blocked beta receptors to directly stimulate myocardial contractility.",
        "question": {
          "id": "anaph-s3-q",
          "stem": "A patient taking daily Concor for hypertension develops severe anaphylactic shock after a Ketolac injection. Despite two IM Adrenaline doses and 1 L Normal Saline, hypotension persists (75/45). Which additional agent helps here?",
          "options": [
            "Increase corticosteroid dose to 1 g alone",
            "Administer Glucagon IV alongside IV fluids and prepare an infusion",
            "Give Atropine 3 mg STAT",
            "Double the Concor dose to slow the heart rate"
          ],
          "correctIndex": 1,
          "explanation": "Beta-blockers (such as Concor) blunt the response to Adrenaline; Glucagon increases cardiac cAMP independently of beta-receptors, improving heart rate and blood pressure.",
          "deepExplanation": "Also prepare for early definitive airway management (intubation) in refractory laryngeal edema, because once swelling becomes complete, intubation may become impossible."
        }
      },
      "stage4": {
        "stage": 4,
        "title": "Cost-Effective Alternatives & Complications",
        "subtitle": "Stage 4 — Day 7 Review",
        "dayLabel": "Day 7",
        "highlights": [
          "At discharge: when imported EpiPen auto-injectors are unavailable or unaffordable, educate high-risk patients thoroughly and issue a clear written allergy card specifying the culprit generic drug class, alongside a non-sedating antihistamine such as Cetirizine or Fexofenadine (Telfast).",
          "Avoid a classic documentation error: do not write 'allergic to Xone' alone — write 'Cephalosporin class (Ceftriaxone)' so the reaction is not repeated under another brand name like Cefotax!",
          "The deadliest complication is complete laryngeal obstruction (asphyxia) when Adrenaline is delayed or early airway protection is missed."
        ],
        "clinicalBody": "In every Egyptian clinic or central hospital, Adrenaline ampoules are inexpensive and stocked on every crash cart; drill your nursing team on their exact drawer location and rapid withdrawal of 0.5 mL for IM thigh injection.",
        "question": {
          "id": "anaph-s4-q",
          "stem": "When discharging a patient who recovered from anaphylaxis after a Xone (Ceftriaxone) injection, what is the most accurate preventive advice?",
          "options": [
            "Simply tell them to avoid Xone; they can safely take Cefotax",
            "Provide a clear written allergy card documenting Ceftriaxone and its antibiotic class, and advise against unprescribed OTC injections",
            "Take an Avil tablet before every antibiotic injection to prevent anaphylaxis",
            "Rely on outpatient skin testing without Adrenaline on standby"
          ],
          "correctIndex": 1,
          "explanation": "Many Egyptian brand names share the exact same active ingredient! Document both the generic name and drug class, and warn against unnecessary antibiotic injections outside medical supervision.",
          "deepExplanation": "Pre-medicating with an oral antihistamine does NOT prevent lethal anaphylaxis — it merely masks early cutaneous warning signs and delays recognition."
        }
      }
    },
    "glossary": [
      {
        "term": "Stridor",
        "fullExpansion": "Inspiratory Laryngeal Stridor",
        "arabicMeaning": "High-pitched inspiratory sound indicating critical upper airway (laryngeal) narrowing",
        "clinicalNote": "An ominous red flag signaling severe laryngeal edema that demands immediate IM Adrenaline."
      },
      {
        "term": "Biphasic Reaction",
        "fullExpansion": "Biphasic Anaphylaxis",
        "arabicMeaning": "Secondary recurrence of anaphylaxis hours after initial resolution without re-exposure",
        "clinicalNote": "Recurrence of shock and airway compromise 4–12 hours after initial stabilization without a new trigger."
      }
    ],
    "stations": {
      "station1": {
        "vitals": [
          {
            "label": "BP",
            "value": "78/48",
            "unit": "mmHg",
            "status": "critical"
          },
          {
            "label": "HR",
            "value": "132",
            "unit": "bpm",
            "status": "critical"
          },
          {
            "label": "SpO2",
            "value": "90",
            "unit": "%",
            "status": "warning"
          },
          {
            "label": "Airway",
            "value": "Stridor",
            "unit": "Hoarseness",
            "status": "critical"
          }
        ],
        "patientQuote": "Doctor, I got an antibiotic shot at the pharmacy 10 minutes ago — my whole body is itching, my lips swelled up, and I feel like I'm choking!",
        "decisionQuestion": "What is the first injection you draw up and administer right now?",
        "options": [
          "Adrenaline 0.5 mL (1:1000) IM into the mid-anterolateral thigh STAT",
          "Avil ampoule + Dexamethasone ampoule slow IV and wait for improvement"
        ],
        "correctIndex": 0,
        "instantFeedback": "Spot on! IM Adrenaline in the anterolateral thigh is the only drug that opens the larynx and restores BP within minutes; Avil and steroids are strictly secondary adjuncts.",
        "whyPhysiology": "Adrenaline stimulates Alpha-1 vasoconstriction to raise BP and reduce laryngeal edema, Beta-2 bronchodilation, and mast-cell stabilization to halt further histamine release."
      },
      "station2": {
        "whatHappens": "An acute IgE-mediated hypersensitivity cascade releases massive amounts of histamine, causing sudden systemic vasodilation (lethal hypotension), bronchospasm, and laryngeal edema.",
        "commonCauses": [
          "Antibiotic injections (Penicillins, Ceftriaxone/Xone) given in pharmacies",
          "Potent NSAIDs (Ketolac, Voltaren) and radiocontrast media",
          "Bee stings or food triggers (shellfish, peanuts)"
        ],
        "redFlags": [
          {
            "text": "Tongue or laryngeal swelling with stridor and voice hoarseness",
            "whyNote": "Precedes complete airway obstruction; if Adrenaline is delayed, even endotracheal intubation may become impossible."
          },
          {
            "text": "Suddenly sitting or standing the patient upright during shock",
            "whyNote": "Abruptly empties the right ventricle (Empty Ventricle Syndrome) and triggers cardiac arrest!"
          },
          {
            "text": "Recurrence of symptoms 4–12 hours after initial recovery (Biphasic Reaction)"
          }
        ]
      },
      "station3": {
        "subtitle": "100% clinical diagnosis — critical bedside signs dictate immediate action",
        "labs": [
          {
            "id": "anaph-airway",
            "name": "Airway & Voice Assessment",
            "normalRange": "Clear voice, no laryngeal stridor",
            "expectedHere": "Inspiratory stridor + lip and tongue angioedema!",
            "isCritical": true,
            "redFlagReveal": "Stridor signals progressing laryngeal edema narrowing the upper airway; give IM thigh Adrenaline without a second of delay, and alert anesthesia if two doses fail!",
            "whyNote": "Stridor is an upper laryngeal sound, distinct from lower-airway chest wheezes."
          },
          {
            "id": "anaph-bp",
            "name": "Blood Pressure & Heart Rate (BP / HR)",
            "normalRange": "BP ~120/80 · HR 60–100 bpm",
            "expectedHere": "BP < 90/60 with tachycardia > 120 bpm"
          },
          {
            "id": "anaph-spo2",
            "name": "Pulse Oximetry (SpO2)",
            "normalRange": "95–100%",
            "expectedHere": "< 92% with diffuse bronchospasm (wheezes)"
          },
          {
            "id": "anaph-obs",
            "name": "Mandatory Post-Stabilization Observation Period",
            "normalRange": "—",
            "expectedHere": "Observe for 4–6 hours (up to 24 hours in severe cases)"
          }
        ]
      },
      "station4": {
        "erRx": [
          {
            "drug": "Adrenaline (1:1000, 1 mg/1 mL ampoule)",
            "dose": "0.3–0.5 mL IM into mid-anterolateral thigh; repeat q5–15 min PRN (pediatric: 0.01 mL/kg)",
            "egpPrice": "~10–15 EGP / ampoule (available on every crash cart)",
            "whyNote": "The anterolateral thigh muscle achieves systemic blood levels up to 3× faster than deltoid or SC injection."
          },
          {
            "drug": "Normal Saline 0.9% + High-Flow Oxygen",
            "dose": "Lay supine with legs elevated + rapid 1 L Normal Saline bolus via wide-bore 18G IV cannula",
            "egpPrice": "~20–30 EGP / bottle"
          },
          {
            "drug": "Avil + Solu-Cortef 200 mg (or Dexamethasone 8 mg IV)",
            "dose": "ONLY AFTER Adrenaline: relieves urticaria/itching and helps reduce biphasic risk",
            "egpPrice": "Avil ~15 EGP · Dexamethasone ~18 EGP",
            "whyNote": "Corticosteroids take ~4 hours to act; they neither raise BP nor open the larynx acutely."
          }
        ],
        "homeRx": [
          {
            "drug": "Telfast 180 mg (or Cetirizine 10 mg)",
            "dose": "1 tablet PO daily × 3–5 days for residual urticaria without sedation",
            "egpPrice": "Telfast ~95 EGP · Cetirizine budget generic ~22 EGP"
          },
          {
            "drug": "Written Drug Allergy Alert Card",
            "dose": "Clearly document both the generic active ingredient and drug class (e.g., Cephalosporins)",
            "egpPrice": "0 EGP"
          }
        ],
        "neverDo": [
          {
            "text": "NEVER start with Avil and Dexamethasone and delay IM Adrenaline!"
          },
          {
            "text": "NEVER inject undiluted Adrenaline 1:1000 as an IV bolus in a conscious patient with a pulse!",
            "whyNote": "Triggers catastrophic hypertensive surge and lethal VF/VT."
          },
          {
            "text": "NEVER stand the patient upright before full hemodynamic stabilization."
          }
        ]
      },
      "goldenRule": "IM Adrenaline in the anterolateral thigh FIRST before any antihistamine + lay flat and elevate the legs."
    },
    "extraQuestion4": {
      "id": "anaph-q4",
      "stem": "A mother brings her 20 kg child who developed lip swelling, diffuse urticaria, and severe dyspnea after eating shellfish. What is the exact dose of Adrenaline 1:1000 IM into the anterolateral thigh?",
      "options": [
        "1.0 mL IM in the deltoid",
        "0.2 mL (0.01 mL/kg × 20 kg) IM into the anterolateral thigh, repeatable in 5–10 minutes",
        "0.2 mL rapid IV push",
        "Oral Telfast tablet alone without Adrenaline"
      ],
      "correctIndex": 1,
      "explanation": "The standard pediatric anaphylaxis dose is 0.01 mg/kg of 1:1000 Adrenaline (0.01 mL/kg; max 0.3 mL in children, 0.5 mL in adults) IM into the anterolateral thigh.",
      "deepExplanation": "Use a 1 mL syringe (insulin or tuberculin 100-unit syringe) to measure small volumes (0.15–0.3 mL) accurately without dosing errors."
    }
  },
  "seed-er-hypoglycemia": {
    "title": "Severe Hypoglycemia",
    "summary": "Rapid differentiation between hyperglycemic and hypoglycemic coma, the Rule of 15, and when a mandatory 24-hour admission is required.",
    "cards": [
      {
        "id": "scenario",
        "title": "ER Triage Scenario",
        "subtitle": "Card 1 of 4",
        "content": "A 62-year-old man with Type 2 diabetes on Amaryl 4 mg PO each morning is brought to the ER by his son at 4 PM nearly unconscious, drenched in cold sweat, after sudden tremors and confusion prior to losing consciousness.",
        "bullets": [
          "Mandatory first bedside test in any altered mental status: glucometer RBS = 34 mg/dL!",
          "Vitals: BP 145/85, HR 112 (sympathetic surge), cool clammy skin.",
          "History from family: took his morning tablet, barely ate all day, and has mild chronic renal impairment."
        ],
        "pearl": "In ANY patient arriving with altered consciousness, seizures, bizarre behavior, or suspected stroke (hemiparesis): check bedside RBS FIRST before any imaging or treatment decision!"
      },
      {
        "id": "red_flags",
        "title": "Red Flags",
        "subtitle": "Card 2 of 4",
        "content": "Prolonged hypoglycemia causes irreversible neuronal death (Hypoglycemic Brain Injury):",
        "bullets": [
          "Deep coma, seizures, or focal neurologic deficits mimicking an acute stroke (Stroke Mimic).",
          "Long-acting Sulfonylurea trigger (Amaryl, Daonil, Diamicron) → high risk of delayed rebound hypoglycemia after initial recovery!",
          "Malnourished, cachectic, or alcohol-dependent patient → risk of Wernicke Encephalopathy if dextrose is given without Thiamine.",
          "Acute renal or hepatic failure prolonging insulin or oral hypoglycemic clearance."
        ],
        "pearl": "Never label a patient as CVA and wheel them to CT before checking fingerstick RBS! Hypoglycemia can produce complete hemiplegia that resolves completely 5 minutes after IV dextrose."
      },
      {
        "id": "labs",
        "title": "Assessment & Required Labs",
        "subtitle": "Card 3 of 4",
        "content": "Confirm immediately with a bedside fingerstick — NEVER wait for the lab result to start treatment:",
        "bullets": [
          "STAT bedside glucometer RBS (treat immediately if < 70 mg/dL with symptoms or < 54 mg/dL regardless), and recheck in 15 minutes.",
          "Draw venous blood for lab confirmation + renal function (KFT — critical in Amaryl/Metformin users).",
          "CBC, LFTs, and electrolytes as indicated to uncover infection or organ failure precipitating the drop.",
          "ECG in older adults because hypoglycemia and the catecholamine surge can trigger arrhythmias or myocardial ischemia."
        ],
        "pearl": "In chronically hyperglycemic patients, adrenergic symptoms can appear at RBS 75–85 mg/dL (Relative Hypoglycemia)."
      },
      {
        "id": "treatment",
        "title": "Treatment Plan (Egyptian Trade Names)",
        "subtitle": "Card 4 of 4",
        "content": "Guided by consciousness: awake and swallowing safely = Rule of 15; drowsy or unable to swallow = IV Dextrose STAT!",
        "bullets": [
          "1) Alert patient swallowing safely (Rule of 15): 15 g fast-acting sugar (3–4 teaspoons sugar in half a glass of water or half a box of sweetened juice), recheck RBS in 15 min; repeat if still < 70, then give a complex carbohydrate + protein snack.",
          "2) Unconscious or unable to swallow: 50 mL Dextrose 50% (or 150–250 mL Dextrose 10–25% slow IV via a large vein to avoid phlebitis) → delivers ~25 g glucose.",
          "3) Malnourished or alcoholic patients: administer Thiamine (Vitamin B1 — e.g., B-Vit / Neuroton or Thiamine 100 mg IV) before or with dextrose to prevent Wernicke encephalopathy.",
          "4) Monitoring & admission: if triggered by Amaryl, Daonil, or long-acting insulin (Lantus/Mixtard) → DO NOT discharge! Admit for 12–24 hours on Dextrose 10% IV drip with q1–2h RBS checks."
        ],
        "pearl": "Extravasation of concentrated Dextrose 25% or 50% causes tissue necrosis; always use a reliable large-bore vein or dilute to Dextrose 10%."
      }
    ],
    "questions": [
      {
        "id": "hypo-q1",
        "stem": "A 68-year-old diabetic man on Amaryl 4 mg arrives in hypoglycemic coma with RBS 30 mg/dL. After IV Dextrose 25%, he wakes up promptly, his RBS is 135 mg/dL at 20 minutes, and he asks to go home. What is the safest decision?",
        "options": [
          "Discharge him immediately since he is awake with RBS 135",
          "Admit him for 12–24 hours of observation on a Dextrose infusion with serial RBS monitoring because Amaryl is long-acting",
          "Give him a fresh Amaryl tablet to stabilize his blood sugar",
          "Administer Actrapid 10 units before discharge"
        ],
        "correctIndex": 1,
        "explanation": "Sulfonylureas such as Amaryl and Daonil continue stimulating pancreatic insulin release for 24+ hours, causing severe rebound hypoglycemia hours after an initial IV dextrose bolus wears off!",
        "deepExplanation": "Dozens of patients return in deeper coma hours after premature ER discharge following a single bottle of Dextrose 25%! Mandatory 24-hour admission is required for sulfonylurea-induced hypoglycemia, especially in older adults and CKD patients."
      },
      {
        "id": "hypo-q2",
        "stem": "A patient arrives in the ER with sudden right-sided weakness and slurred speech starting 30 minutes ago. What is your very first diagnostic check within the first minute?",
        "options": [
          "Order a STAT CT Brain and administer aspirin",
          "Check bedside glucometer RBS STAT to rule out hypoglycemia mimicking a stroke",
          "Give IV Mannitol",
          "Obtain an ECG alone and observe"
        ],
        "correctIndex": 1,
        "explanation": "Hypoglycemia is the most common stroke mimic and must be ruled out with a bedside fingerstick before the patient ever enters the CT scanner!",
        "deepExplanation": "Remember the golden ER rule: 'Don't ever forget glucose' in every patient with coma, seizures, acute behavioral change, or sudden focal motor deficit."
      },
      {
        "id": "hypo-q3",
        "stem": "A mother brings her 8-year-old child with Type 1 diabetes who is alert and swallowing well, but shaky and diaphoretic with an RBS of 56 mg/dL. What is the best immediate step?",
        "options": [
          "Give him a large hazelnut chocolate bar for long-lasting energy",
          "Apply the Rule of 15: 15 g fast-acting sugar (half a cup of juice or sugar water), then recheck RBS in 15 minutes",
          "Prepare an immediate Actrapid insulin injection",
          "Splash sugar water on his face while he lies down"
        ],
        "correctIndex": 1,
        "explanation": "Chocolate and fatty desserts contain fats that delay gastric emptying and glucose absorption; sugar water or sweetened juice raises blood glucose rapidly within 15 minutes.",
        "deepExplanation": "Once RBS rises > 70 mg/dL with the Rule of 15, follow with a light complex-carb + protein snack (e.g., a cheese sandwich) to prevent rebound hypoglycemia."
      }
    ],
    "stages": {
      "stage2": {
        "stage": 2,
        "title": "Most Common Mistakes in the ER",
        "subtitle": "Stage 2 — Day 1 Review",
        "dayLabel": "Day 1",
        "highlights": [
          "Forcing an obtunded or drowsy patient to drink juice orally → lethal risk of pulmonary aspiration!",
          "Using chocolate or syrupy fatty pastries (basbousa) as initial rescue: fat slows gastric glucose absorption.",
          "Discharging a patient with Amaryl/Daonil-induced hypoglycemia simply because their glucometer normalized transiently."
        ],
        "clinicalBody": "The easiest rule to protect both your patient and yourself: if the patient is wide awake with an intact swallow reflex, give oral juice or sugar water; any drowsiness or hesitation = IV cannula + IV Dextrose STAT.",
        "question": {
          "id": "hypo-s2-q",
          "stem": "A patient with RBS 40 mg/dL is deeply obtunded and responds only to painful stimuli while relatives try to force-feed him mango juice. What is your immediate intervention?",
          "options": [
            "Help them spoon-feed the juice slowly",
            "Stop all oral fluids immediately to protect the airway, place him in the recovery position, and give IV Dextrose",
            "Give him a chewable glucose tablet",
            "Wait for him to wake up spontaneously"
          ],
          "correctIndex": 1,
          "explanation": "Altered mental status abolishes protective gag and cough reflexes — oral fluids risk fatal aspiration pneumonia! Give IV Dextrose (or IM Glucagon) immediately.",
          "deepExplanation": "If IV access is difficult in the ER or at home, Glucagon 1 mg IM raises blood glucose within 10–15 minutes as an emergency bridge until IV access is secured."
        }
      },
      "stage3": {
        "stage": 3,
        "title": "Differential Diagnosis (DDx) & Clinical Twist",
        "subtitle": "Stage 3 — Day 3 Review",
        "dayLabel": "Day 3",
        "highlights": [
          "Altered mental status + cold sweat + tachycardia + normal/high BP = likely Hypoglycemia, contrasting with DKA (severe dehydration + Kussmaul breathing + fruity acetone breath).",
          "Chronic kidney disease (CKD) patients develop hypoglycemia even on small insulin doses because the kidneys clear roughly one-third of circulating insulin and Amaryl metabolites!",
          "Unexplained recurrent hypoglycemia with acute deterioration in a non-diabetic patient should trigger suspicion for Adrenal Crisis or occult Sepsis!"
        ],
        "clinicalBody": "When a diabetic patient stable on the same dose for years suddenly develops recurrent hypoglycemia, the very first lab to order is renal function (Creatinine / eGFR)!",
        "question": {
          "id": "hypo-s3-q",
          "stem": "A 70-year-old man on the same Mixtard dose for 5 years presents twice this week with recurrent hypoglycemia despite eating regularly. What is the most likely explanation?",
          "options": [
            "Spontaneous regeneration of pancreatic beta cells",
            "Worsening renal function reducing renal clearance of insulin",
            "Drinking excessive plain water",
            "Allergy to insulin needles"
          ],
          "correctIndex": 1,
          "explanation": "The kidneys degrade and clear roughly 30–40% of exogenous insulin; declining renal function causes insulin accumulation and recurrent hypoglycemic episodes.",
          "deepExplanation": "Always check serum creatinine and estimated creatinine clearance (CrCl) in any patient with unexplained hypoglycemia and reduce insulin doses promptly."
        }
      },
      "stage4": {
        "stage": 4,
        "title": "Cost-Effective Alternatives & Complications",
        "subtitle": "Stage 4 — Day 7 Review",
        "dayLabel": "Day 7",
        "highlights": [
          "Transition elderly patients off long-acting Amaryl/Daonil to lower-hypoglycemia-risk options such as Gliclazide (Diamicron MR) or DPP-4 inhibitors once stabilized with their internist.",
          "Patient safety counseling: avoid driving or going out alone for at least 2 hours after recovery, and always carry sugar packets or juice.",
          "Safe administration of concentrated dextrose: dilute 50% dextrose with sterile water or use Dextrose 10% in children to minimize venous irritation."
        ],
        "clinicalBody": "Egyptian government hospitals typically stock Dextrose 25%, 10%, and 5% bottles; remember that a 500 mL bottle of Dextrose 25% contains 125 g glucose — give only 100 mL (~25 g) as the initial adult bolus!",
        "question": {
          "id": "hypo-s4-q",
          "stem": "In an ER stocked with 500 mL bottles of Dextrose 25% (and no prefilled Dextrose 50% syringes), approximately how many mL should you give an unconscious adult to deliver the standard ~25 g glucose bolus?",
          "options": [
            "10 mL only",
            "100 mL slow IV through a reliable large-bore cannula, then recheck RBS in 15 minutes",
            "The entire 500 mL bottle over 5 minutes",
            "5 mL subcutaneously"
          ],
          "correctIndex": 1,
          "explanation": "A 25% concentration contains 25 g of glucose per 100 mL; administering 100 mL slowly delivers the safe standard 25 g bolus effectively.",
          "deepExplanation": "Quick concentration math: percentage × 10 = mg/mL. Thus Dextrose 25% provides 25 g per 100 mL, and Dextrose 10% provides 25 g per 250 mL."
        }
      }
    },
    "glossary": [
      {
        "term": "Sulfonylurea",
        "fullExpansion": "Sulfonylurea Oral Hypoglycemics",
        "arabicMeaning": "Insulin-secretagogue oral antidiabetic drug class carrying high risk of prolonged hypoglycemia",
        "clinicalNote": "Includes Amaryl, Daonil, and Diamicron; causes protracted hypoglycemia mandating 24-hour inpatient observation."
      },
      {
        "term": "Wernicke",
        "fullExpansion": "Wernicke Encephalopathy",
        "arabicMeaning": "Acute neurologic syndrome caused by severe Vitamin B1 (Thiamine) deficiency",
        "clinicalNote": "Can be precipitated if concentrated IV dextrose is administered to severely malnourished or alcoholic patients without concurrent Thiamine."
      }
    ],
    "stations": {
      "station1": {
        "vitals": [
          {
            "label": "RBS",
            "value": "34",
            "unit": "mg/dL",
            "status": "critical"
          },
          {
            "label": "BP",
            "value": "145/85",
            "unit": "mmHg",
            "status": "normal"
          },
          {
            "label": "HR",
            "value": "112",
            "unit": "bpm",
            "status": "warning"
          },
          {
            "label": "GCS",
            "value": "10/15",
            "unit": "Semi-comatose",
            "status": "critical"
          }
        ],
        "patientQuote": "Doctor, my dad took his diabetes pill this morning and barely ate — suddenly he's soaked in cold sweat, confused, and completely out of it!",
        "decisionQuestion": "The patient is semi-comatose and cannot swallow safely. What is your immediate action?",
        "options": [
          "Place in recovery position + IV cannula + 25 g IV glucose (100 mL Dextrose 25% or 50 mL Dextrose 50%) slowly",
          "Spoon-feed half a cup of mango juice or sugar water while lying down to wake him up quickly"
        ],
        "correctIndex": 0,
        "instantFeedback": "Exactly right! Any altered consciousness or impaired swallowing = STRICT NPO to prevent pulmonary aspiration; IV Dextrose is the immediate lifesaver!",
        "whyPhysiology": "Hypoglycemia abruptly starves neurons of their sole primary fuel; IV glucose restores consciousness within minutes before permanent brain damage ensues."
      },
      "station2": {
        "whatHappens": "Blood glucose drops below the threshold required to fuel the brain, unleashing an adrenergic surge (diaphoresis, tremor, tachycardia) followed by neuroglycopenia ranging from confusion to seizures and coma.",
        "commonCauses": [
          "Taking insulin or Amaryl/Daonil and skipping or delaying a meal",
          "Declining renal function (impaired clearance of insulin or sulfonylureas)",
          "Sudden strenuous exertion without dose adjustment or extra carbs"
        ],
        "redFlags": [
          {
            "text": "Sulfonylurea tablets (Amaryl / Daonil / Diamicron) in an elderly or CKD patient",
            "whyNote": "Action persists 24+ hours, causing rebound coma within 2 hours of premature discharge!"
          },
          {
            "text": "Seizures or focal stroke-like deficits (Stroke Mimic: slurred speech/hemiplegia)",
            "whyNote": "Every ER patient with altered mental status or motor deficit MUST get a fingerstick RBS before CT!"
          },
          {
            "text": "Cachectic or malnourished patient → risk of Wernicke encephalopathy if given dextrose without Thiamine"
          }
        ]
      },
      "station3": {
        "subtitle": "Tap the critical glucose reading to review the immediate rescue protocol",
        "labs": [
          {
            "id": "hypo-rbs",
            "name": "RBS (Bedside Point-of-Care Glucometer)",
            "normalRange": "70–140 mg/dL",
            "expectedHere": "34 mg/dL (< 54 mg/dL critical!)",
            "isCritical": true,
            "redFlagReveal": "NEVER wait for the venous lab confirmation! Below 54–70 mg/dL with symptoms: administer glucose STAT and recheck after 15 minutes until stably > 100!",
            "whyNote": "Permanent neuronal injury correlates directly with both the depth and duration (in minutes) of hypoglycemia."
          },
          {
            "id": "hypo-kft",
            "name": "Renal Function (Creatinine & eGFR)",
            "normalRange": "Cr 0.6–1.2 mg/dL",
            "expectedHere": "Often elevated → explains recurrent drops on the usual dose",
            "whyNote": "The kidneys clear ~35% of insulin and active Amaryl metabolites."
          },
          {
            "id": "hypo-elec",
            "name": "Serum Electrolytes & Liver Function Tests",
            "normalRange": "Normal LFTs · K+ 3.5–5.2",
            "expectedHere": "Ordered for unexplained recurrent hypoglycemia or malnutrition"
          },
          {
            "id": "hypo-ecg",
            "name": "ECG (in Older Adults)",
            "normalRange": "Normal sinus rhythm",
            "expectedHere": "Sinus tachycardia (adrenergic surge) + rule out triggered MI or arrhythmia"
          }
        ]
      },
      "station4": {
        "erRx": [
          {
            "drug": "Dextrose 25% (100 mL from bottle) or Dextrose 50% (50 mL)",
            "dose": "Slow IV push via a large vein (~25 g glucose) for altered mental status, then recheck RBS in 15 min",
            "egpPrice": "~20–30 EGP / bottle (in ER)",
            "whyNote": "Dilute or use a wide-bore vein to avoid phlebitis from hypertonic dextrose."
          },
          {
            "drug": "Dextrose 10% IV Drip (12–24 hr observation)",
            "dose": "Admit and maintain continuous infusion if triggered by Amaryl/Daonil or long-acting insulin",
            "egpPrice": "~22 EGP / bottle",
            "whyNote": "Prevents rebound coma at home as ongoing drug absorption continues."
          },
          {
            "drug": "Neuroton / B-Vit (Thiamine 100 mg IV)",
            "dose": "Administer before or alongside dextrose in cachectic, severely malnourished, or alcoholic patients",
            "egpPrice": "~15–35 EGP / ampoule"
          }
        ],
        "homeRx": [
          {
            "drug": "Rule of 15 (Alert Patient Swallowing Safely)",
            "dose": "15 g rapid sugar (3–4 teaspoons sugar in half a cup of water or juice) followed by a complex carb + protein meal",
            "egpPrice": "0 EGP",
            "whyNote": "Avoid chocolate and fatty foods because fat delays glucose absorption."
          },
          {
            "drug": "Internist Dose Review (or Switch to Lower-Risk Option like Diamicron MR)",
            "dose": "Step down dosage and review renal function before discharge",
            "egpPrice": "Diamicron 60 MR ~90 EGP · budget generic ~40 EGP"
          }
        ],
        "neverDo": [
          {
            "text": "NEVER discharge a patient who had Amaryl- or Daonil-induced coma just because they woke up with RBS 130!",
            "whyNote": "Long drug half-life will crash their glucose at home within 3–4 hours."
          },
          {
            "text": "NEVER give oral juice or sugar water to a drowsy or unconscious patient."
          },
          {
            "text": "NEVER send a suspected stroke patient to CT before doing a fingerstick RBS!"
          }
        ]
      },
      "goldenRule": "Suspect hypoglycemia in any coma or stroke → NO oral fluids → admit Amaryl cases for 24 hours."
    },
    "extraQuestion4": {
      "id": "hypo-q4",
      "stem": "A fully alert diabetic patient who swallows safely presents shaky and sweaty with RBS 58 mg/dL. You give 15 g of sugar water (Rule of 15), and 15 minutes later his RBS is 92 mg/dL with resolved symptoms. What should you do next to prevent another drop in an hour?",
      "options": [
        "Give Actrapid insulin to correct the rise",
        "Offer a light snack combining complex carbohydrates and protein (e.g., cheese sandwich or yogurt with bread) and review the trigger",
        "Keep him fasting for the next 6 hours",
        "Give an extra Amaryl tablet right away"
      ],
      "correctIndex": 1,
      "explanation": "Simple sugar water raises glucose rapidly but is also consumed quickly; once RBS is > 70 mg/dL, a complex-carb + protein snack sustains glycemia and prevents rebound drops.",
      "deepExplanation": "Also review the timing of his last medication dose and meals so the episode does not recur later the same day."
    }
  },
  "seed-im-htn-crisis": {
    "title": "Hypertensive Crisis (Emergency & Urgency)",
    "summary": "The golden distinction between Emergency and Urgency, when rapid BP lowering is harmful, and safe alternatives to sublingual Capoten.",
    "cards": [
      {
        "id": "scenario",
        "title": "ER Triage Scenario",
        "subtitle": "Card 1 of 4",
        "content": "A 58-year-old woman arrives in the ER with a BP of 210/120 mmHg, reporting a mild occipital headache and distress after a family argument. Physical exam is completely benign — no chest pain, dyspnea, focal weakness, or visual changes.",
        "bullets": [
          "Recheck BP after 15 minutes resting in a quiet room using the proper cuff size → 198/114 mmHg.",
          "Full neurologic exam is intact, lungs are clear, and there is no evidence of Target-Organ Damage (TOD).",
          "Key distinction: this is Hypertensive Urgency, NOT Hypertensive Emergency!"
        ],
        "pearl": "Treat the patient, NOT the monitor number! Rapidly slamming BP down in Hypertensive Urgency causes watershed ischemic stroke!"
      },
      {
        "id": "red_flags",
        "title": "Red Flags (Target-Organ Damage = Emergency)",
        "subtitle": "Card 2 of 4",
        "content": "Any of the following with BP > 180/120 upgrades the case to Hypertensive Emergency requiring ICU admission and titrated IV antihypertensives STAT:",
        "bullets": [
          "Crushing chest pain (ACS / STEMI) or tearing interscapular back pain (Aortic Dissection — check inter-arm BP difference).",
          "Severe dyspnea with bilateral crackles (Acute Pulmonary Edema).",
          "Altered mental status, seizures, severe visual disturbance (Hypertensive Encephalopathy), or acute stroke/ICH.",
          "Pre-eclampsia / Eclampsia in pregnancy, or acute creatinine rise with hematuria."
        ],
        "pearl": "In acute ischemic stroke, DO NOT lower BP unless it exceeds 220/120 (or > 185/110 if thrombolysis is planned) — the ischemic penumbra depends on elevated perfusion pressure!"
      },
      {
        "id": "labs",
        "title": "Required Labs & Investigations",
        "subtitle": "Card 3 of 4",
        "content": "Screen systematically and calmly for acute target-organ damage:",
        "bullets": [
          "Bilateral arm BP measurement to exclude Aortic Dissection + serial checks every 15–30 minutes.",
          "12-lead ECG + Troponin for any chest pain, dyspnea, or older patient.",
          "Renal panel (Creatinine, Na, K) + urinalysis (screen for proteinuria or hematuria).",
          "Fundoscopy (for papilledema if available) + CT Brain ONLY if neurologic deficits or suspicious severe headache are present."
        ],
        "pearl": "Always ask: did the patient skip today's BP pills, or take OTC cold meds containing Pseudoephedrine (e.g., Congestal / Comtrex) or frequent NSAIDs?"
      },
      {
        "id": "treatment",
        "title": "Treatment Plan (Egyptian Trade Names)",
        "subtitle": "Card 4 of 4",
        "content": "Define your target before writing an order: Urgency comes down slowly PO; Emergency comes down via controlled IV infusion!",
        "bullets": [
          "1) Hypertensive Urgency (no TOD): 30 min quiet rest + swallowed oral Capoten 25 mg PO (NEVER crush or give Epilat/Nifedipine capsules sublingually due to precipitous hypotension!) or Norvasc 5–10 mg or Concor as appropriate; target gradual reduction over 24–48 hours with clinic follow-up.",
          "2) Hypertensive Emergency (in ICU): reduce MAP by no more than 20–25% in the first hour (avoid crashing to 120/80!) using Tridil / Nitroglycerin IV infusion for pulmonary edema or ACS, or Labetalol IV.",
          "3) Key exceptions — Aortic Dissection & Eclampsia: in dissection, lower SBP < 120 within 20 minutes starting with an IV beta-blocker first (Labetalol); in pregnancy, use Hydralazine IV, Labetalol, or oral Aldomet / Epilat Retard.",
          "4) Avoid reflexive IV Lasix for every high BP: many patients are volume-depleted, so Lasix worsens renal function and triggers rebound hypertension!"
        ],
        "pearl": "Sublingual immediate-release nifedipine capsules have been banned internationally for decades because they cause unpredictable BP crashes leading to MI or stroke; safe oral options are swallowed Capoten or Amlodipine."
      }
    ],
    "questions": [
      {
        "id": "htn-q1",
        "stem": "A 60-year-old man has a BP of 195/115 with no chest pain, severe headache, or neurologic deficit, and normal baseline screening. He demands 'an injection to bring the pressure down right now.' What is the best approach?",
        "options": [
          "Puncture an Epilat capsule and squeeze it under his tongue immediately",
          "Reassure and rest him for 30 minutes, then adjust/give oral therapy (e.g., swallowed Capoten 25 mg or resuming regular meds) to lower BP gradually over 24–48 hours",
          "Give two ampoules of IV Lasix STAT",
          "Admit him to ICU on a Tridil IV infusion to drop BP to 110/70 within 1 hour"
        ],
        "correctIndex": 1,
        "explanation": "This is Hypertensive Urgency with no TOD; an abrupt BP plunge is far more dangerous than hours of elevated BP because it starves the brain and kidneys of autoregulated perfusion.",
        "deepExplanation": "Sublingual nifedipine capsules and routine IV Lasix are among the most common unsafe ER habits in Egypt; the rule is crystal clear: no TOD = oral therapy and slow gradual reduction."
      },
      {
        "id": "htn-q2",
        "stem": "A patient presents with BP 220/125, severe dyspnea, pink frothy sputum, and diffuse bilateral crackles (Pulmonary Edema). How do you classify this case and what is the first-hour target?",
        "options": [
          "Urgency — give a Norvasc tablet and discharge home",
          "Hypertensive Emergency — admit to ICU/resuscitation and reduce MAP by 20–25% in the first hour using Tridil IV + Lasix",
          "Normal reactive BP due to anxiety",
          "Administer a rapid 1 L IV saline bolus"
        ],
        "correctIndex": 1,
        "explanation": "Acute pulmonary edema is overt target-organ damage (TOD), defining Hypertensive Emergency and requiring controlled 20–25% MAP reduction with IV vasodilators.",
        "deepExplanation": "Tridil (IV Nitroglycerin) plus Lasix lowers both preload and afterload, relieving acute pulmonary congestion rapidly and safely with q5–10 min BP monitoring."
      },
      {
        "id": "htn-q3",
        "stem": "A 72-year-old man presents with left arm and leg weakness for 2 hours (CT rules out hemorrhage). His BP is 195/105 and he is not a thrombolysis candidate. Should you immediately drop his BP to 130/80?",
        "options": [
          "Yes — BP must be lowered below 140/90 immediately",
          "No! In acute ischemic stroke, maintain Permissive Hypertension and do not lower BP unless > 220/120",
          "Yes — using sublingual Capoten",
          "Administer Adrenaline"
        ],
        "correctIndex": 1,
        "explanation": "During the early hours of ischemic stroke, the viable ischemic penumbra relies on elevated arterial pressure; lowering BP expands the infarct core!",
        "deepExplanation": "The sole exception is thrombolysis candidacy (Alteplase / r-tPA), where BP must be carefully lowered below 185/110 prior to lysis."
      }
    ],
    "stages": {
      "stage2": {
        "stage": 2,
        "title": "Most Common Mistakes in the ER",
        "subtitle": "Stage 2 — Day 1 Review",
        "dayLabel": "Day 1",
        "highlights": [
          "Chewing or placing Capoten sublingually is not clinically superior, risks unpredictable drops, and leaves the patient without a chronic maintenance plan.",
          "Skipping urinalysis, urine output review, and ECG when BP exceeds 200.",
          "Diagnosing severe hypertension from a single reading while the patient is in agonizing pain (e.g., renal colic or acute urinary retention)! Treat the pain first and BP will normalize!"
        ],
        "clinicalBody": "ER Basics 101: if a patient arrives in renal colic or acute urinary retention with BP 180/100, that spike is usually pain-driven reactive hypertension! Once you relieve the pain or insert a Foley catheter, the BP drops back to baseline on its own.",
        "question": {
          "id": "htn-s2-q",
          "stem": "A 65-year-old man presents with severe suprapubic pain and inability to urinate for 10 hours (palpable distended bladder) and a BP of 190/105. What is your top priority before giving any antihypertensive?",
          "options": [
            "Start Tridil IV infusion STAT",
            "Decompress the bladder with a urinary catheter and relieve pain first, then recheck BP",
            "Give IV Lasix",
            "Admit to ICU solely for hypertension"
          ],
          "correctIndex": 1,
          "explanation": "Pain and bladder distension surge sympathetic output and BP; addressing the trigger (catheterization + analgesia) usually normalizes BP without risky drug-induced hypotension!",
          "deepExplanation": "Giving Lasix to a patient in acute urinary retention worsens bladder distension, intensifies pain, and drives BP even higher!"
        }
      },
      "stage3": {
        "stage": 3,
        "title": "Differential Diagnosis (DDx) & Clinical Twist",
        "subtitle": "Stage 3 — Day 3 Review",
        "dayLabel": "Day 3",
        "highlights": [
          "Aortic Dissection: severe hypertension + tearing chest pain radiating to the back + > 20 mmHg inter-arm BP gap or absent femoral pulse.",
          "Sympathomimetic / Cocaine / Tramadol toxicity or abrupt withdrawal of antihypertensives (Clonidine rebound).",
          "Posterior Reversible Encephalopathy Syndrome (PRES): headache + blurred vision/cortical blindness + seizures with severe hypertension → resolves with controlled BP lowering."
        ],
        "clinicalBody": "Whenever a hypertensive patient tells you 'I have a sudden knife-like ripping pain between my shoulder blades,' immediately measure BP in BOTH arms, check femoral pulses, and order CT Angiography!",
        "question": {
          "id": "htn-s3-q",
          "stem": "A 59-year-old man presents with BP 210/115 and sudden tearing chest pain radiating between the scapulae. Right arm BP is 210/115 and left arm BP is 165/90. What is the likely diagnosis and first drug class?",
          "options": [
            "Biliary colic — give Buscopan",
            "Aortic Dissection — control heart rate first with an IV Beta-blocker (e.g., Labetalol) before adding a vasodilator",
            "Pneumonia — give Xone",
            "Give sublingual Capoten and observe"
          ],
          "correctIndex": 1,
          "explanation": "A wide inter-arm BP differential with tearing interscapular pain indicates Aortic Dissection; start an IV beta-blocker first to reduce heart rate and shear stress before any vasodilator.",
          "deepExplanation": "Never administer a pure vasodilator (like Hydralazine or Nitroprusside) prior to beta-blockade in dissection, as reflex tachycardia propagates the aortic tear! And NEVER give Clexane or aspirin assuming ACS before ruling out dissection!"
        }
      },
      "stage4": {
        "stage": 4,
        "title": "Cost-Effective Alternatives & Complications",
        "subtitle": "Stage 4 — Day 7 Review",
        "dayLabel": "Day 7",
        "highlights": [
          "Improving long-term adherence in Egypt: high-quality budget generics exist for Norvasc (Amlovas, Regcor), Concor (Bistol, Corasore), and generic Capoten in public hospitals.",
          "For elderly patients who forget multiple loose pills, simplify to a single-pill combination (e.g., Exforge or budget generics like Exforvasc/Alkapress) to boost adherence and prevent crises.",
          "Avoid Capoten (ACEIs) in pregnancy, hyperkalemia > 5.5 mEq/L, or bilateral renal artery stenosis."
        ],
        "clinicalBody": "Most ER hypertensive spikes stem from patients stopping meds due to cost or assuming they are 'cured'; explaining that antihypertensives are daily preventive protection keeps them out of the ICU!",
        "question": {
          "id": "htn-s4-q",
          "stem": "A chronic hypertensive patient cannot afford Norvasc 10 mg, so he splits pills or skips doses weekly, landing him in the ER. What is the best clinical and cost-effective recommendation?",
          "options": [
            "Stop medication completely and drink hibiscus tea only",
            "Switch to an affordable bioequivalent Egyptian generic (Amlodipine 10 mg such as Amlovas or Alkapress) and reinforce daily adherence",
            "Switch to Lasix every other day",
            "Take the pill only when he gets a headache"
          ],
          "correctIndex": 1,
          "explanation": "Providing the identical active ingredient (Amlodipine) via a reliable lower-cost Egyptian generic resolves financial non-adherence and prevents recurrent ER visits.",
          "deepExplanation": "Egyptian generics regulated by the Egyptian Drug Authority (EDA) deliver the same active molecule at a fraction of the price for cost-constrained patients."
        }
      }
    },
    "glossary": [
      {
        "term": "TOD",
        "fullExpansion": "Target-Organ Damage",
        "arabicMeaning": "Acute injury to end organs (heart, brain, kidneys, retina, aorta) from severe hypertension",
        "clinicalNote": "The sole clinical divider between Hypertensive Emergency (ICU + IV therapy) and Urgency (gradual oral therapy)."
      },
      {
        "term": "MAP",
        "fullExpansion": "Mean Arterial Pressure",
        "arabicMeaning": "Average arterial perfusion pressure across one cardiac cycle",
        "clinicalNote": "Calculated as DBP + 1/3(SBP − DBP); first-hour reduction in Hypertensive Emergency must not exceed 20–25%."
      }
    ],
    "stations": {
      "station1": {
        "vitals": [
          {
            "label": "BP",
            "value": "205/118",
            "unit": "mmHg",
            "status": "critical"
          },
          {
            "label": "HR",
            "value": "86",
            "unit": "bpm",
            "status": "normal"
          },
          {
            "label": "Neuro",
            "value": "Intact",
            "unit": "Alert",
            "status": "normal"
          },
          {
            "label": "Chest",
            "value": "Clear",
            "unit": "No pain",
            "status": "normal"
          }
        ],
        "patientQuote": "Doctor, I got a headache after an argument at home; the pharmacy said my pressure is 210 and gave me a note saying I need an injection or a capsule under my tongue right away!",
        "decisionQuestion": "No chest pain, dyspnea, weakness, or severe visual changes (no Target-Organ Damage). What is the safest action right now?",
        "options": [
          "Rest 30 minutes in a quiet room + adjust or give swallowed oral therapy (e.g., Capoten 25 mg PO) to lower BP gradually over 24–48 hours",
          "Puncture an Epilat capsule sublingually STAT or inject IV Lasix to drop BP to 120/80 in 15 minutes"
        ],
        "correctIndex": 0,
        "instantFeedback": "100% sound clinical judgment! Without target-organ damage (TOD), this is Hypertensive Urgency; crashing BP acutely is far riskier than the elevated number and can cause an ischemic stroke!",
        "whyPhysiology": "Cerebral vessels adapted to chronic hypertension shift their autoregulation curve rightward; an abrupt BP plunge cuts blood flow below the autoregulatory floor, causing watershed ischemia."
      },
      "station2": {
        "whatHappens": "Severe BP elevation > 180/120 splits into two distinct entities: Urgency (no organ injury → slow oral lowering) and Emergency (acute organ injury → ICU admission and titrated IV therapy).",
        "commonCauses": [
          "Stopping or inconsistently taking prescribed chronic antihypertensives",
          "Decongestant cold remedies (Congestal/Comtrex) or frequent NSAID injections",
          "Severe acute pain (renal colic or urinary retention) driving a transient reactive BP spike!"
        ],
        "redFlags": [
          {
            "text": "Crushing chest pain or severe dyspnea with pulmonary edema (ACS / Pulmonary Edema)",
            "whyNote": "Upgrades the case to Hypertensive Emergency requiring IV Tridil + ICU admission."
          },
          {
            "text": "Tearing back pain + inter-arm BP discrepancy (Aortic Dissection)",
            "whyNote": "Requires rapid heart-rate and BP reduction starting with IV Labetalol / Beta-blocker first."
          },
          {
            "text": "Severe headache with altered mental status, seizures, or pregnancy (Eclampsia / PRES)"
          }
        ]
      },
      "station3": {
        "subtitle": "The primary workup rules out acute target-organ damage (TOD) before acting on the BP number",
        "labs": [
          {
            "id": "htn-arms",
            "name": "Bilateral Arm BP & Symptom Correlation",
            "normalRange": "< 140/90 · inter-arm difference < 15 mmHg",
            "expectedHere": "≥ 180/120 with thorough screening for TOD or acute pain triggers",
            "isCritical": true,
            "redFlagReveal": "If BP > 180/120 with tearing back pain and > 20 mmHg difference between arms: this is Aortic Dissection! NEVER give a vasodilator before a Beta-blocker, and NEVER give Aspocid/Clexane!",
            "whyNote": "Comparing bilateral arm pressures and femoral pulses detects aortic dissection within seconds."
          },
          {
            "id": "htn-ecg",
            "name": "ECG & Troponin",
            "normalRange": "No acute ischemic changes",
            "expectedHere": "Chronic left ventricular hypertrophy (LVH) or rule out acute ACS"
          },
          {
            "id": "htn-kft",
            "name": "KFT (Creatinine, Na, K+) + Urinalysis",
            "normalRange": "Cr 0.6–1.2 · negative protein and blood",
            "expectedHere": "Detect acute kidney injury or glomerulonephritis"
          },
          {
            "id": "htn-ct",
            "name": "CT Brain (ONLY if Neurologic Signs Present)",
            "normalRange": "No hemorrhage or acute infarct",
            "expectedHere": "Do NOT lower ischemic stroke BP unless > 220/120 (or > 185/110 prior to thrombolysis)"
          }
        ]
      },
      "station4": {
        "erRx": [
          {
            "drug": "Capoten 25 mg (Swallowed PO for Urgency)",
            "dose": "1 tablet PO swallowed if no TOD after 30 min rest (avoid in pregnancy or K+ > 5.5)",
            "egpPrice": "~15–25 EGP / strip",
            "whyNote": "Avoid abrupt drops; target gradual reduction over 24–48 hours."
          },
          {
            "drug": "Tridil / Nitroglycerin IV (Emergency with Pulmonary Edema or ACS)",
            "dose": "Titrated IV infusion via syringe pump to lower MAP by max 20–25% in the first hour",
            "egpPrice": "~80–120 EGP (in ICU and ER hospitals)",
            "whyNote": "Dropping MAP by > 25% in hour 1 risks cerebral or renal infarction."
          },
          {
            "drug": "Labetalol IV (Stroke/Dissection/Pre-eclampsia) or Hydralazine IV in Pregnancy",
            "dose": "Per ICU protocol with BP monitored every 5 minutes",
            "egpPrice": "Available in central ICU and maternity units"
          }
        ],
        "homeRx": [
          {
            "drug": "Norvasc / Amlovas (Amlodipine 5–10 mg) or Concor / Bistol",
            "dose": "Structured daily maintenance dose instead of waiting for headaches",
            "egpPrice": "Amlovas ~25–35 EGP · Bistol ~40 EGP · Norvasc ~130 EGP",
            "whyNote": "Affordable Egyptian generics keep patients consistently adherent every day."
          },
          {
            "drug": "Counseling: Antihypertensives Are Daily, Not 'PRN When High'",
            "dose": "Limit dietary salt and avoid NSAIDs and decongestant cold medications",
            "egpPrice": "0 EGP"
          }
        ],
        "neverDo": [
          {
            "text": "NEVER puncture or place Epilat/Nifedipine or Capoten sublingually to crash BP rapidly!",
            "whyNote": "Causes unpredictable hypoperfusion of the brain and myocardium (MI/Stroke)."
          },
          {
            "text": "NEVER give IV Lasix routinely for every elevated BP without volume overload or pulmonary congestion."
          },
          {
            "text": "NEVER treat the BP number before relieving severe pain or decompressing a distended bladder."
          }
        ]
      },
      "goldenRule": "Treat the patient, not the number: no TOD → slow oral lowering; with TOD → ICU and ≤ 25% drop in hour 1."
    },
    "extraQuestion4": {
      "id": "htn-q4",
      "stem": "A 68-year-old man with poorly controlled hypertension presents with acute severe suprapubic pain and urinary retention for 12 hours (palpable distended bladder), BP 195/108, HR 102, and no chest pain. What is the safest first step?",
      "options": [
        "Give Lasix 80 mg IV to lower BP immediately",
        "Insert a urinary catheter to decompress the bladder and relieve pain first, then recheck BP in 20 minutes",
        "Give sublingual Epilat capsule STAT",
        "Admit to ICU on IV Tridil"
      ],
      "correctIndex": 1,
      "explanation": "Urinary retention and pain spike sympathetic tone and BP; catheter decompression safely relieves both pain and BP, whereas Lasix would worsen bladder overdistension and pain!",
      "deepExplanation": "Rechecking blood pressure after resolving acute pain and anxiety exposes many cases of benign reactive hypertension."
    }
  },
  "seed-im-ugib": {
    "title": "Upper GI Bleeding & Esophageal Varices (UGIB)",
    "summary": "The first 30 minutes in an Egyptian ER with hematemesis or melena: hemodynamic resuscitation, Pantazol, and Sandostatin.",
    "cards": [
      {
        "id": "scenario",
        "title": "ER Triage Scenario",
        "subtitle": "Card 1 of 4",
        "content": "A 54-year-old man with known liver cirrhosis (prior HCV) is brought to the ER by family after two large bouts of dark red hematemesis with clots, foul-smelling black tarry stools (melena), and postural dizziness.",
        "bullets": [
          "Vitals: BP 88/54, HR 118, marked conjunctival pallor, and mild abdominal distension (ascites).",
          "Egyptian ER context: a huge proportion of UGIB cases here are ruptured Esophageal Varices alongside NSAID-induced peptic ulcers!",
          "Rapid severity check: shock indices (tachycardia appears BEFORE hypotension!)."
        ],
        "pearl": "NEVER forcefully insert a routine Ryle NGT in a patient with suspected esophageal varices! Prioritize IV resuscitation, vasoactive drugs, and endoscopy prep."
      },
      {
        "id": "red_flags",
        "title": "Red Flags",
        "subtitle": "Card 2 of 4",
        "content": "Upper GI bleeding is a critical emergency requiring early coordination with endoscopy and ICU teams:",
        "bullets": [
          "Ongoing bright red hematemesis with hypotension (< 90/60) or HR > 110 (active hemorrhagic shock).",
          "Early hepatic encephalopathy (confusion, drowsiness, or flapping tremor/asterixis) triggered by digested blood raising serum ammonia!",
          "Depressed consciousness with active hematemesis → high aspiration risk requiring airway protection (intubation) before endoscopy.",
          "Cirrhotic patient with deep jaundice, tense ascites, and respiratory distress."
        ],
        "pearl": "In cirrhotic patients, GI bleeding rapidly precipitates hepatic encephalopathy and Spontaneous Bacterial Peritonitis (SBP) — prophylactic IV antibiotics are mandatory!"
      },
      {
        "id": "labs",
        "title": "Labs & Immediate Preparation",
        "subtitle": "Card 3 of 4",
        "content": "Draw a full panel while placing IV lines BEFORE crystalloids dilute the sample:",
        "bullets": [
          "Blood Grouping & Cross-matching to reserve 2–4 units of packed RBCs at the blood bank STAT!",
          "CBC (remember Hb may appear falsely normal in the first hours of acute hemorrhage prior to hemodilution!) + Platelets.",
          "PT / INR + LFTs & Albumin + KFTs (watch for an isolated rise in Urea out of proportion to Creatinine from digested blood!).",
          "Arrange urgent Upper GI Endoscopy within 12 hours for suspected varices (within 24 hours for non-variceal bleeding) once resuscitated."
        ],
        "pearl": "Elevated BUN/Urea with a normal Creatinine in a bleeding patient strongly points to Upper GI Bleeding because digested blood proteins are absorbed in the small bowel as ammonia and urea!"
      },
      {
        "id": "treatment",
        "title": "Treatment Plan (Egyptian Trade Names)",
        "subtitle": "Card 4 of 4",
        "content": "Restrictive resuscitation + pharmacologic portal pressure reduction + prompt endoscopic preparation:",
        "bullets": [
          "1) Resuscitation: two wide-bore IV cannulas (16G gray or 18G green) + judicious Normal Saline or Ringer's Lactate; transfuse packed RBCs only if Hb < 7 g/dL (or < 8 in coronary artery disease) — over-transfusion raises portal pressure and triggers variceal rebleeding!",
          "2) Immediate variceal therapy (any suspected cirrhotic): Octreotide (Sandostatin 50 mcg IV bolus then 50 mcg/hr infusion) or Terlipressin, PLUS prophylactic IV antibiotic Ceftriaxone (Xone 1 g IV daily × 5–7 days).",
          "3) IV acid suppression: Omeprazole or Pantoprazole (Controloc / Pantazol 80 mg IV bolus then 8 mg/hr infusion or 40 mg IV q12h) for ulcers and empiric pre-endoscopy coverage.",
          "4) Encephalopathy prophylaxis once vomiting stops/stabilizes: Lactulose (Duphalac) to clear blood from the colon + Vitamin K (Konakion 10 mg IV) if INR is elevated."
        ],
        "pearl": "A restrictive transfusion strategy (target Hb 7–9 g/dL, NOT 11!) in variceal bleeding is proven to reduce mortality and rebleeding!"
      }
    ],
    "questions": [
      {
        "id": "ugib-q1",
        "stem": "A cirrhotic patient presents with brisk hematemesis and is stabilized with two 18G cannulas and saline. Hb is 8.4 g/dL and BP improved to 105/70. What is the best plan for transfusion and medications?",
        "options": [
          "Transfuse 4 units of blood immediately to push Hb above 11",
          "Hold off on extra transfusion for now (restrictive target Hb 7–9) and start Sandostatin IV + Xone 1 g IV + Controloc IV prior to endoscopy",
          "Give aspirin and Clexane to improve hepatic circulation",
          "Discharge for an outpatient endoscopy in one month"
        ],
        "correctIndex": 1,
        "explanation": "Pushing Hb above 9–10 spikes portal venous pressure and ruptures varices again! The priority is starting Octreotide (Sandostatin) and prophylactic Xone immediately.",
        "deepExplanation": "Both Egyptian and international guidelines (Baveno VII) mandate starting vasoactive therapy (Sandostatin/Terlipressin) + Ceftriaxone immediately in bleeding cirrhotics even before endoscopy."
      },
      {
        "id": "ugib-q2",
        "stem": "A 32-year-old man with no liver disease has been taking daily Ketolac injections and Cataflam tablets for 2 weeks for toothache. He presents with melena and dizziness. What is the likely cause and first pharmacologic step alongside IV fluids?",
        "options": [
          "Hereditary esophageal varices → give Terlipressin alone",
          "NSAID-induced bleeding peptic ulcer → start Controloc / Pantazol 80 mg IV bolus + infusion and prepare for endoscopy",
          "Acute appendicitis",
          "Give Cipro antibiotic alone"
        ],
        "correctIndex": 1,
        "explanation": "NSAID overuse is the leading cause of bleeding peptic ulcers in young adults; treat with high-dose IV PPI, stop NSAIDs, and arrange endoscopy.",
        "deepExplanation": "High-dose IV Pantoprazole (Controloc/Pantazol) keeps intragastric pH > 6, stabilizing platelet aggregation and the hemostatic clot over the ulcer base."
      },
      {
        "id": "ugib-q3",
        "stem": "Lab results for a GI bleeding patient show Urea 78 mg/dL with a normal Creatinine of 1.0 mg/dL. How do you interpret this finding?",
        "options": [
          "Acute renal failure requiring urgent hemodialysis",
          "A classic marker of Upper GI Bleeding caused by digestion and absorption of blood proteins in the small intestine",
          "Mandatory laboratory error",
          "Hyperglycemia"
        ],
        "correctIndex": 1,
        "explanation": "Digestion and absorption of intraluminal blood in the upper GI tract raises BUN/Urea (BUN:Creatinine ratio > 30:1) while Creatinine remains normal absent prerenal dehydration.",
        "deepExplanation": "This disproportional urea elevation also helps distinguish upper from lower GI bleeding, as colonic bleeding rarely elevates urea similarly."
      }
    ],
    "stages": {
      "stage2": {
        "stage": 2,
        "title": "Most Common Mistakes in the ER",
        "subtitle": "Stage 2 — Day 1 Review",
        "dayLabel": "Day 1",
        "highlights": [
          "Waiting for Hb to drop in the first hour before acting! Acute hemorrhage loses whole blood, so early Hb is falsely normal until hemodilution occurs.",
          "Forgetting to hold anticoagulants/antiplatelets (Marevan, Plavix, Xarelto) and discuss reversal with the on-call senior.",
          "Focusing solely on IV Controloc while forgetting prophylactic Ceftriaxone (Xone) in a cirrhotic patient."
        ],
        "clinicalBody": "Never judge acute bleeding severity by the initial ER hemoglobin! Vital signs (HR > 110, hypotension, diaphoresis) are far more reliable than the first lab Hb in the opening two hours.",
        "question": {
          "id": "ugib-s2-q",
          "stem": "A patient vomited two cups of dark blood 30 minutes ago; his HR is 124 and BP is 85/55, yet his first lab Hb returns 12.2 g/dL. A colleague says, 'His Hb is great, no anemia!' How do you correct this?",
          "options": [
            "Agree — an Hb of 12.2 rules out dangerous hemorrhage",
            "In acute hemorrhage, plasma and RBCs are lost proportionally so Hb does not drop immediately; clinical shock takes priority and requires resuscitation and admission NOW",
            "The patient is exaggerating the vomiting",
            "Repeat the CBC in one week"
          ],
          "correctIndex": 1,
          "explanation": "Hemodilution takes hours before true Hb decline appears; hypotension and tachycardia prove active hemorrhagic shock right now!",
          "deepExplanation": "Acting on clinical shock signs, active hematemesis, and early cross-matching saves lives before cardiovascular collapse."
        }
      },
      "stage3": {
        "stage": 3,
        "title": "Differential Diagnosis (DDx) & Clinical Twist",
        "subtitle": "Stage 3 — Day 3 Review",
        "dayLabel": "Day 3",
        "highlights": [
          "Mallory-Weiss Tear: hematemesis following forceful repeated retching (in a non-cirrhotic) → usually self-limiting with PPI support.",
          "Hemoptysis vs Hematemesis: is the blood coughed up, bright red, and frothy (pulmonary), or vomited with nausea, food debris, and dark coffee-ground appearance (gastric)?",
          "Pseudo-melena: iron supplements (Feroglobin/Haemojet), activated charcoal, or beets turn stool black WITHOUT foul tarry odor, tachycardia, or hemodynamic decline."
        ],
        "clinicalBody": "If a non-cirrhotic patient reports black stools with no dizziness, normal heart rate, and normal Hb, immediately ask: 'Are you taking iron pills, vitamins, or charcoal tablets?'",
        "question": {
          "id": "ugib-s3-q",
          "stem": "A 7-months-pregnant woman presents worried about pitch-black stools for the past 3 days. Her BP is 115/75, HR 80, with no dizziness or epigastric pain. What is the most important question to ask?",
          "options": [
            "Have you eaten grilled meat?",
            "Did you recently start taking antenatal iron tablets?",
            "Have you been exposed to sunlight?",
            "Admit immediately for urgent endoscopy without asking"
          ],
          "correctIndex": 1,
          "explanation": "Oral iron supplements are routine in pregnancy and produce dark greenish-black stools without bleeding signs or hemodynamic changes (Pseudo-melena).",
          "deepExplanation": "True melena is distinctly loose, glossy black like tar, with a characteristic pungent odor from digested blood, usually accompanied by cramping or orthostasis."
        }
      },
      "stage4": {
        "stage": 4,
        "title": "Cost-Effective Alternatives & Complications",
        "subtitle": "Stage 4 — Day 7 Review",
        "dayLabel": "Day 7",
        "highlights": [
          "Cost-effective secondary prophylaxis after variceal band ligation: Propranolol (Inderal) or Carvedilol titrated carefully to maintain HR > 55 and adequate BP — both are very affordable in Egypt.",
          "For patients with NSAID-induced ulcers who later require analgesics: permanently stop Ketolac and co-prescribe an affordable PPI like Omeprazole (Omez / Pepzol) regularly.",
          "Post-endoscopy care: after variceal banding, advise a soft lukewarm diet for the first few days and avoid spicy or hard foods."
        ],
        "clinicalBody": "Carvedilol achieves greater portal pressure reduction than Inderal and is very affordably priced in Egypt for primary and secondary variceal bleeding prophylaxis whenever BP permits!",
        "question": {
          "id": "ugib-s4-q",
          "stem": "A cirrhotic patient successfully underwent endoscopic variceal band ligation and is discharged with BP 115/75 and HR 78. What is the most effective, affordable long-term medication to prevent rebleeding?",
          "options": [
            "Aspocid 75 mg daily",
            "A non-selective Beta-blocker such as Propranolol (Inderal) or Carvedilol alongside scheduled endoscopic surveillance",
            "Ketolac injections PRN",
            "Controloc for one week alone without a beta-blocker"
          ],
          "correctIndex": 1,
          "explanation": "Non-selective beta-blockers (Inderal or Carvedilol) reduce splanchnic inflow and portal pressure, preventing recurrent variceal hemorrhage at very low cost.",
          "deepExplanation": "Antiplatelets and NSAIDs should be strictly avoided unless deemed essential under specialist hepatology and cardiology supervision."
        }
      }
    },
    "glossary": [
      {
        "term": "Melena",
        "fullExpansion": "Melena (Tarry Black Stool)",
        "arabicMeaning": "Glossy, black, foul-smelling tarry stool from digested upper GI blood",
        "clinicalNote": "Indicates upper GI tract hemorrhage altered by gastric acid and intestinal digestive enzymes."
      },
      {
        "term": "SBP",
        "fullExpansion": "Spontaneous Bacterial Peritonitis",
        "arabicMeaning": "Spontaneous bacterial infection of ascitic fluid in cirrhotic patients",
        "clinicalNote": "A lethal complication in cirrhotic patients with ascites, particularly during variceal hemorrhage — hence immediate prophylactic IV Xone."
      }
    ],
    "stations": {
      "station1": {
        "vitals": [
          {
            "label": "BP",
            "value": "88/54",
            "unit": "mmHg",
            "status": "critical"
          },
          {
            "label": "HR",
            "value": "118",
            "unit": "bpm",
            "status": "critical"
          },
          {
            "label": "Liver",
            "value": "Cirrhosis",
            "unit": "Pallor",
            "status": "warning"
          },
          {
            "label": "Stool",
            "value": "Melena",
            "unit": "Black",
            "status": "warning"
          }
        ],
        "patientQuote": "Doctor, my husband has liver disease — he threw up dark clotted blood twice and has been terribly dizzy for the past hour whenever he lifts his head!",
        "decisionQuestion": "What is your complete first-line bundle in the opening 3 minutes?",
        "options": [
          "Two wide-bore 16–18G IV cannulas + draw Grouping & CBC + Normal Saline + Sandostatin, Xone, and Controloc IV",
          "Insert a Ryle NGT and perform iced-water gastric lavage first before IV cannulas or fluids"
        ],
        "correctIndex": 0,
        "instantFeedback": "Well done! Priority is securing circulation with two wide-bore lines + cross-matching blood + starting variceal vasoactive therapy and antibiotics (Sandostatin + Xone) prior to endoscopy; iced gastric lavage is an outdated myth and harmful!",
        "whyPhysiology": "Cirrhotics bleed briskly from high-pressure varices and rapidly develop shock, while gut bacterial translocation triggers SBP and hepatic encephalopathy; lowering portal pressure with Sandostatin and giving prophylactic Xone are immediately lifesaving."
      },
      "station2": {
        "whatHappens": "Bleeding proximal to the ligament of Treitz — most commonly ruptured esophageal/gastric varices from portal hypertension in Egyptian cirrhotics, or NSAID-induced peptic ulcers.",
        "commonCauses": [
          "Ruptured esophageal varices in cirrhotic patients (prior HCV/HBV or schistosomiasis)",
          "Gastric or duodenal peptic ulcers from excessive Ketolac/Voltaren NSAID use or H. pylori",
          "Mallory-Weiss esophageal mucosal tear after forceful repetitive vomiting"
        ],
        "redFlags": [
          {
            "text": "Ongoing bright red hematemesis with altered mental status or somnolence (Hepatic Encephalopathy)",
            "whyNote": "High pulmonary aspiration risk; may require elective endotracheal intubation before endoscopy."
          },
          {
            "text": "Heart rate > 110 bpm and BP < 90/60 (active hemorrhagic shock)"
          },
          {
            "text": "Do NOT be misled by a normal initial Hb in the first hour of acute hemorrhage!",
            "whyNote": "Whole blood is lost proportionally, so Hb concentration does not drop until IV fluids hemodilute it."
          }
        ]
      },
      "station3": {
        "subtitle": "Tap the highlighted test to reveal the hemoglobin trap and safe variceal transfusion target",
        "labs": [
          {
            "id": "ugib-hb",
            "name": "CBC / Hemoglobin & Cross-Match",
            "normalRange": "Hb 12–16 g/dL · Plt > 150k",
            "expectedHere": "May look normal in hour 1 then drop! Transfusion threshold = Hb < 7",
            "isCritical": true,
            "redFlagReveal": "Golden variceal warning: NEVER over-transfuse to push Hb to 11! The Restrictive Target is Hb 7–9 g/dL because over-transfusion spikes portal pressure and re-ruptures varices!",
            "whyNote": "Transfuse immediately if the patient has active hemorrhagic shock or acute coronary ischemia (< 8 g/dL)."
          },
          {
            "id": "ugib-urea",
            "name": "Urea vs Creatinine (Renal Panel)",
            "normalRange": "Urea 15–40 · Cr 0.6–1.2 mg/dL",
            "expectedHere": "Isolated Urea rise (> 50–70) with relatively normal Creatinine",
            "whyNote": "Digested blood proteins in the small intestine are absorbed and metabolized into blood urea."
          },
          {
            "id": "ugib-inr",
            "name": "PT / INR & LFTs & Albumin",
            "normalRange": "INR ~1.0 · Albumin 3.5–5.0",
            "expectedHere": "Prolonged INR and hypoalbuminemia in cirrhosis"
          },
          {
            "id": "ugib-endo",
            "name": "Upper GI Endoscopy (Timing)",
            "normalRange": "—",
            "expectedHere": "Within 12 hours for varices (within 24 hours for ulcers) post-resuscitation"
          }
        ]
      },
      "station4": {
        "erRx": [
          {
            "drug": "Sandostatin (Octreotide 50 mcg IV bolus + 50 mcg/hr infusion)",
            "dose": "Start immediately in any patient with suspected cirrhosis/varices (pre-endoscopy × 2–5 days)",
            "egpPrice": "~120–165 EGP / ampoule (or Terlipressin available in ICU and ER)",
            "whyNote": "Constricts splanchnic arterioles to rapidly reduce portal pressure and bleeding."
          },
          {
            "drug": "Xone (Ceftriaxone 1 g IV daily)",
            "dose": "1 g IV once daily for 5–7 days in every bleeding cirrhotic patient",
            "egpPrice": "~65–85 EGP / vial (covered by health insurance)",
            "whyNote": "Proven to cut SBP infections, mortality, and variceal rebleeding."
          },
          {
            "drug": "Controloc / Pantazol (Pantoprazole 80 mg IV bolus + 8 mg/hr)",
            "dose": "Start for peptic ulcers and empiric protection in the ER",
            "egpPrice": "Controloc ~110 EGP · Pantazol budget generic ~45–60 EGP / vial"
          }
        ],
        "homeRx": [
          {
            "drug": "Carvedilol 6.25–12.5 mg (or Inderal guided by BP & HR)",
            "dose": "Long-term secondary prophylaxis against variceal rebleeding after endoscopic banding",
            "egpPrice": "~35–55 EGP / box",
            "whyNote": "Lowers portal pressure once BP is stable and HR > 55 bpm."
          },
          {
            "drug": "Duphalac (Lactulose) + Stop All NSAIDs",
            "dose": "2–3 times daily to clear intestinal blood and prevent hepatic encephalopathy + gastroprotection with Omez PRN",
            "egpPrice": "Duphalac syrup ~65 EGP · Omez ~30 EGP"
          }
        ],
        "neverDo": [
          {
            "text": "NEVER forcefully insert an NGT for iced-water gastric lavage in a patient with esophageal varices!"
          },
          {
            "text": "NEVER over-transfuse blood or fluids (above Hb 9) in variceal bleeding lest you trigger re-rupture."
          },
          {
            "text": "NEVER forget prophylactic IV antibiotics (Xone 1 g IV) in a bleeding cirrhotic patient."
          }
        ]
      },
      "goldenRule": "Two wide-bore lines → restrictive transfusion (Hb 7–9) → in cirrhosis start Sandostatin + Xone STAT before endoscopy."
    },
    "extraQuestion4": {
      "id": "ugib-q4",
      "stem": "A 40-year-old man with no liver disease presents with coffee-ground emesis and melena after heavy Ketolac use. After resuscitation, his vitals stabilize. What is the cornerstone IV ER therapy while preparing for endoscopy within 24 hours?",
      "options": [
        "High-dose IV PPI such as Controloc / Pantazol 80 mg IV bolus followed by infusion or 40 mg IV q12h",
        "Additional Ketolac injections to ease abdominal discomfort",
        "Routine transfusion of 6 units of fresh frozen plasma",
        "Oral iron tablets alone"
      ],
      "correctIndex": 0,
      "explanation": "In bleeding peptic ulcers, keeping gastric pH > 6 with high-dose IV Pantoprazole/Omeprazole stabilizes the overlying hemostatic clot and reduces the need for repeat intervention.",
      "deepExplanation": "Also permanently stop NSAIDs and test for H. pylori once stabilized after endoscopy."
    }
  },
  "seed-im-pulm-edema": {
    "title": "Acute Cardiogenic Pulmonary Edema",
    "summary": "Rapid rescue plan (updated LMNOP): Upright positioning, BiPAP, Tridil, Lasix 40-80mg, and hunting for the triggering MI!",
    "cards": [
      {
        "id": "scenario",
        "title": "ER Presentation Scenario",
        "subtitle": "Card 1 of 4",
        "content": "A 66-year-old woman with hypertension and diabetes wakes up at dawn with sudden severe dyspnea (paroxysmal nocturnal dyspnea progressing to orthopnea). She cannot breathe lying flat, is profusely diaphoretic and extremely anxious, and is coughing up frothy white-to-pink-tinged sputum.",
        "bullets": [
          "Vitals: BP 185/105 mmHg, HR 122 bpm, RR 34/min, SpO2 83% on room air!",
          "Auscultation: Bilateral fine basal and mid-zonal inspiratory crepitations + S3 gallop.",
          "NEVER lay the patient flat on her back to examine her or record an ECG!"
        ],
        "pearl": "Sitting the patient bolt upright with legs dangling over the edge of the bed immediately reduces pulmonary venous return within seconds—a free, needle-less intervention!"
      },
      {
        "id": "red_flags",
        "title": "Red Flags",
        "subtitle": "Card 2 of 4",
        "content": "A patient with acute pulmonary edema is drowning internally in alveolar fluid; watch closely for respiratory failure and cardiogenic shock:",
        "bullets": [
          "Persistent SpO2 < 85% with respiratory muscle fatigue (silent chest or exhaustion with slowing RR) → requires immediate NIV/BiPAP or endotracheal intubation.",
          "Pulmonary edema accompanied by hypotension (BP < 90/60 mmHg): this is cardiogenic shock (NEVER give Lasix or Tridil before supporting BP with noradrenaline/dobutamine!).",
          "ST-segment elevation or ischemic changes on ECG (acute MI triggers acute pulmonary edema in a large proportion of patients!).",
          "Very rapid arrhythmia such as AF with RVR compromising ventricular filling."
        ],
        "pearl": "Pulmonary edema with BP 85/50 ≠ pulmonary edema with BP 190/110! The former is lethal cardiogenic shock if given a vasodilator; the latter urgently needs Tridil + Lasix."
      },
      {
        "id": "labs",
        "title": "Required Labs & Investigations",
        "subtitle": "Card 3 of 4",
        "content": "Treat first or in parallel, and draw blood samples while placing the patient on oxygen and continuous monitoring:",
        "bullets": [
          "Immediate 12-lead ECG (with the patient upright!) + Troponin I to rule out ACS/MI or AF.",
          "ABG to assess hypoxemia and detect CO2 retention (hypercapnia) if present.",
          "Renal function and electrolytes (Creatinine, Na, K) before and after repeated doses of Lasix.",
          "Portable CXR once stabilized: bat-wing pulmonary congestion + Kerley B lines (or bedside lung POCUS showing bilateral B-lines!)."
        ],
        "pearl": "Bedside lung ultrasound comparison: diffuse bilateral B-lines without signs of infection confirm pulmonary edema within 30 seconds."
      },
      {
        "id": "treatment",
        "title": "Treatment Plan (Egyptian Trade Names)",
        "subtitle": "Card 4 of 4",
        "content": "Practical evidence-based protocol (prioritizing non-invasive ventilation and vasodilators above all):",
        "bullets": [
          "1) Positioning & Non-Invasive Ventilation (NIV): Sit the patient upright at 90° with legs dangling + high-flow oxygen mask or CPAP/BiPAP immediately (reduces intubation rates and rapidly improves oxygenation!).",
          "2) Sublingual / IV Nitrates (if SBP > 100 mmHg): Sublingual Dinitra / Isoket initially while preparing Tridil (nitroglycerin IV infusion starting at 10–20 mcg/min and titrated to BP) to rapidly reduce preload and afterload.",
          "3) Loop Diuretics (Lasix / Furosemide): 2 ampoules (40–80 mg IV slowly, or double the patient's usual daily dose if already on chronic Lasix) + Foley catheter to monitor hourly urine output!",
          "4) Caution with Morphine: Morphine is no longer given routinely except for severe ischemic chest pain or life-threatening agitation under close monitoring, as it depresses respiration and increases intubation risk!"
        ],
        "pearl": "In sympathetic crashing acute pulmonary edema (SCAPE) with severe hypertension, vasodilation with Tridil is faster and more critical than Lasix because the problem is fluid redistribution rather than true total-body fluid overload!"
      }
    ],
    "questions": [
      {
        "id": "pe-q1",
        "stem": "A 70-year-old patient arrives in the ER with severe dyspnea, SpO2 82%, pink frothy sputum, BP 195/110 mmHg, and diffuse bilateral lung crepitations. What is the most appropriate comprehensive initial intervention?",
        "options": [
          "Lay the patient flat and obtain a CXR first before administering oxygen",
          "Sit upright + BiPAP/CPAP + Tridil IV (after sublingual nitrate) + Lasix 40–80 mg IV",
          "Administer 1 liter of normal saline to boost perfusion",
          "Give a single Farcolin nebulizer session and observe"
        ],
        "correctIndex": 1,
        "explanation": "Upright positioning + NIV (CPAP/BiPAP) + Tridil (unloading the heart) + Lasix are the pillars of rescuing hypertensive acute pulmonary edema.",
        "deepExplanation": "BiPAP/CPAP raises intra-alveolar positive pressure to push fluid out of alveoli and decreases venous return to the heart, serving as the primary life-saving tool to avoid endotracheal intubation."
      },
      {
        "id": "pe-q2",
        "stem": "A patient presents with florid acute pulmonary edema, but BP is 80/50 mmHg with cold, clammy skin (cardiogenic shock). Should you administer Tridil 20 mcg/min + Lasix 80 mg IV right now?",
        "options": [
          "Yes, it is always the exact same protocol",
          "Absolutely contraindicated right now! BP will crash further and cause cardiac arrest; support circulation with noradrenaline/dobutamine, alert ICU, and obtain immediate ECG/Echo",
          "Give sublingual Dinitra only",
          "Give Lasix without Tridil"
        ],
        "correctIndex": 1,
        "explanation": "Hypotension in cardiogenic shock contraindicates nitrates and IV Lasix until adequate perfusion pressure is restored with vasopressors/inotropes.",
        "deepExplanation": "Always check BP before any nitroglycerin: if SBP < 95–100 mmHg, stop and call ICU/cardiology immediately."
      },
      {
        "id": "pe-q3",
        "stem": "Why do modern guidelines restrict routine morphine use in acute pulmonary edema compared to older protocols?",
        "options": [
          "Because it severely elevates blood glucose",
          "Because it depresses the respiratory center, worsens nausea/sedation, and increases the risk of needing intubation",
          "Because it causes severe hypertension",
          "Because it causes diarrhea"
        ],
        "correctIndex": 1,
        "explanation": "Modern evidence advises against routine morphine in pulmonary edema, reserving it only for select cases due to respiratory depression.",
        "deepExplanation": "Current care focuses on NIV + nitroglycerin + loop diuretics while treating the underlying trigger (e.g., urgent PCI for MI or rate/rhythm control for rapid AF)."
      }
    ],
    "stages": {
      "stage2": {
        "stage": 2,
        "title": "Most Common ER Mistakes",
        "subtitle": "Stage 2 — Day 1 Review",
        "dayLabel": "Day 1",
        "highlights": [
          "Leaving an orthopneic patient lying flat on the stretcher → they feel like they are drowning and desaturate within a minute!",
          "Giving a tiny single dose of Lasix (20 mg IV) to a patient already taking 80 mg daily at home! You must give at least their total daily oral dose or double it IV.",
          "Failing to insert a Foley catheter in severe cases, leaving you blind to whether they are responding or in renal shutdown!"
        ],
        "clinicalBody": "In elderly ER patients, COPD exacerbation frequently overlaps with pulmonary edema (cardiac asthma)! Inspect the legs for edema, ask about orthopnea, and check an ECG before flooding them with Farcolin nebulizers or IV fluids!",
        "question": {
          "id": "pe-s2-q",
          "stem": "A chronic heart failure patient taking two Lasix 40 mg tablets daily (80 mg/day) arrives with acute pulmonary edema and BP 155/95 mmHg. What is the appropriate initial IV Lasix dose?",
          "options": [
            "10 mg IV is sufficient",
            "At least equivalent to their daily dose (80 mg IV) or slightly higher alongside Tridil and urine output monitoring",
            "Withhold Lasix and infuse normal saline",
            "An oral Lasix tablet only"
          ],
          "correctIndex": 1,
          "explanation": "Patients chronically taking 80 mg PO develop relative diuretic resistance; giving only 20 mg IV fails to reach the renal tubular response threshold.",
          "deepExplanation": "Rule of thumb: the initial IV bolus should equal or exceed (1–2.5×) the patient's regular total daily oral dose."
        }
      },
      "stage3": {
        "stage": 3,
        "title": "Differential Diagnosis (DDx) & Clinical Twist",
        "subtitle": "Stage 3 — Day 3 Review",
        "dayLabel": "Day 3",
        "highlights": [
          "Silent MI / ACS: Elderly diabetic patients may have no chest pain at all, presenting first with sudden acute pulmonary edema!",
          "Recurrent flash pulmonary edema with BP 230/130 mmHg: suspect bilateral renal artery stenosis.",
          "Non-cardiogenic pulmonary edema (ARDS) in severe pneumonia or sepsis → BP is normal or low, the heart is intact, and excessive Lasix is harmful."
        ],
        "clinicalBody": "Every single case of acute pulmonary edema in the ER MUST get an ECG + Troponin! Many silent myocardial infarctions are diagnosed this way.",
        "question": {
          "id": "pe-s3-q",
          "stem": "A 64-year-old woman with a 20-year history of diabetes presents suddenly with severe dyspnea and pulmonary edema without any chest pain. ECG reveals acute ST elevation in V1–V4. What is the explanation?",
          "options": [
            "Purely psychogenic dyspnea",
            "Silent anterior STEMI causing acute left ventricular failure and pulmonary edema",
            "Lasix toxicity",
            "Seasonal allergy"
          ],
          "correctIndex": 1,
          "explanation": "Diabetic patients develop autonomic neuropathy that masks anginal pain, so acute pulmonary edema is often the first sign of myocardial infarction.",
          "deepExplanation": "Here, pulmonary edema stabilization runs directly alongside preparing for urgent primary PCI and ACS therapy."
        }
      },
      "stage4": {
        "stage": 4,
        "title": "Cost-Effective Alternatives & Complications",
        "subtitle": "Stage 4 — Day 7 Review",
        "dayLabel": "Day 7",
        "highlights": [
          "The top reasons heart failure patients land in Egyptian ERs with pulmonary edema are: missing Lasix/Concor doses, heavy salty meals (pickles/feseekh), or receiving steroid/NSAID injections that retain water and sodium!",
          "Low-cost home self-care: daily morning weights, monitoring ankle swelling, and maintaining guideline heart failure medications (furosemide, Aldactone/spironolactone, Captopril/Enalapril, Bisoprolol), all affordably available via health insurance and state-funded care.",
          "Always recheck serum potassium one week after discharge following intensive IV Lasix dosing."
        ],
        "clinicalBody": "Warn every heart failure patient never to take Ketolac or diclofenac injections for joint pain; many acute pulmonary edema episodes start right after two NSAID shots!",
        "question": {
          "id": "pe-s4-q",
          "stem": "What is the golden history question to uncover why a previously stable heart failure patient suddenly decompensated into acute pulmonary edema?",
          "options": [
            "Did they shower with cold water?",
            "Did they stop their medications, eat excessive salt, or take NSAIDs or corticosteroids over the past few days?",
            "Did they take vitamin C?",
            "Did they sleep in an air-conditioned room?"
          ],
          "correctIndex": 1,
          "explanation": "Diuretic non-adherence, salt indiscretion, and NSAID injections that retain fluid and impair renal perfusion are the #1 daily ER triggers.",
          "deepExplanation": "Discharge counseling to strictly avoid salty pickled foods and NSAID injections prevents rapid ER readmissions."
        }
      }
    },
    "glossary": [
      {
        "term": "NIV / BiPAP",
        "fullExpansion": "Non-Invasive Positive Pressure Ventilation",
        "arabicMeaning": "Mask-delivered non-invasive positive pressure ventilation",
        "clinicalNote": "Raises airway pressure to rapidly clear alveolar edema without needing endotracheal intubation in most patients."
      },
      {
        "term": "Orthopnea",
        "fullExpansion": "Orthopnea (Supine Dyspnea)",
        "arabicMeaning": "Shortness of breath when lying flat",
        "clinicalNote": "A hallmark clinical sign of elevated left ventricular filling pressure and pulmonary congestion; relieved by sitting upright."
      }
    ],
    "stations": {
      "station1": {
        "vitals": [
          {
            "label": "SpO2",
            "value": "83",
            "unit": "%",
            "status": "critical"
          },
          {
            "label": "BP",
            "value": "185/105",
            "unit": "mmHg",
            "status": "critical"
          },
          {
            "label": "RR",
            "value": "34",
            "unit": "/min",
            "status": "critical"
          },
          {
            "label": "HR",
            "value": "122",
            "unit": "bpm",
            "status": "warning"
          }
        ],
        "patientQuote": "Doctor... help me, I'm drowning... I can't lie on my back and I'm coughing up pink frothy fluid!",
        "decisionQuestion": "The patient is clutching the bedrails with SpO2 83%. What is your immediate first safety move and drug order?",
        "options": [
          "Sit upright 90° with legs dangling + high-flow O2/BiPAP + sublingual Dinitra then Tridil IV + Lasix 40–80 mg IV",
          "Lay flat immediately for an ECG and give 1 L normal saline with a Farcolin nebulizer only"
        ],
        "correctIndex": 0,
        "instantFeedback": "Excellent! Laying a pulmonary edema patient flat suffocates them! Upright positioning + BiPAP + Tridil to unload the heart + Lasix is the rapid rescue plan.",
        "whyPhysiology": "High systemic pressure constricts vessels and forces fluid into alveoli; dangling the legs plus nitrates dilate veins to pull congestion off the lungs within minutes, while BiPAP pushes alveolar fluid back out."
      },
      "station2": {
        "whatHappens": "Acute failure of left ventricular pumping spikes pulmonary venous pressure, flooding the alveoli with fluid and blocking oxygen transfer into the blood.",
        "commonCauses": [
          "Hypertensive crisis (SCAPE) or missed heart failure meds + heavy salty meal",
          "Acute myocardial infarction (ACS / silent MI in diabetics!) or rapid AF",
          "Overuse of NSAID injections or steroids causing salt and water retention"
        ],
        "redFlags": [
          {
            "text": "Pulmonary edema with hypotension (SBP < 90/60 mmHg): Cardiogenic Shock!",
            "whyNote": "Strictly contraindicated to give Tridil, Dinitra, or Lasix before supporting BP with noradrenaline/dobutamine!"
          },
          {
            "text": "ST-segment elevation on ECG → acute MI is driving the edema"
          },
          {
            "text": "Altered mental status or severe respiratory exhaustion with SpO2 < 85% despite O2 → endotracheal intubation"
          }
        ]
      },
      "station3": {
        "subtitle": "Tap the critical marker that flips your pulmonary edema management plan 180 degrees",
        "labs": [
          {
            "id": "pe-bp-shock",
            "name": "BP Assessment + 12-Lead ECG (Patient Upright!)",
            "normalRange": "Sinus · SBP 100 - 140 mmHg",
            "expectedHere": "Silent MI/STEMI or hypotension SBP < 90 mmHg with cold extremities",
            "isCritical": true,
            "redFlagReveal": "Unbreakable law: verify SBP > 95–100 mmHg BEFORE any nitroglycerin/Tridil! If a pulmonary edema patient has BP 80/50 mmHg, that is cardiogenic shock and Tridil will arrest their heart immediately!",
            "whyNote": "Silent MI—especially in elderly and diabetic patients—often presents solely as sudden pulmonary edema without chest pain."
          },
          {
            "id": "pe-abg",
            "name": "ABG (Arterial Blood Gas)",
            "normalRange": "PaO2 > 80 · pCO2 35 - 45 · pH 7.35 - 7.45",
            "expectedHere": "Severe hypoxemia (± CO2 retention with fatigue)"
          },
          {
            "id": "pe-kft",
            "name": "KFT & Electrolytes (K+, Cr)",
            "normalRange": "Cr 0.6 - 1.2 · K+ 3.5 - 5.2",
            "expectedHere": "Guides safety of repeated Lasix doses and potassium tracking"
          },
          {
            "id": "pe-cxr",
            "name": "Portable CXR / Lung Ultrasound",
            "normalRange": "Clear lung fields without congestion",
            "expectedHere": "Central bat-wing pulmonary congestion or bilateral B-lines"
          }
        ]
      },
      "station4": {
        "erRx": [
          {
            "drug": "BiPAP / CPAP (NIV) + High-Flow Oxygen",
            "dose": "Keep patient upright 90° with legs dangling off the bed immediately",
            "egpPrice": "Available in ER and ICU units",
            "whyNote": "Single strongest proven measure to reduce the need for endotracheal intubation."
          },
          {
            "drug": "Dinitra / Isoket (SL) → then Tridil (Nitroglycerin IV)",
            "dose": "If SBP > 100 mmHg: Dinitra 5 mg SL while preparing Tridil 10–20 mcg/min, monitoring BP q5min",
            "egpPrice": "Dinitra ~15 EGP · Tridil ~85–115 EGP",
            "whyNote": "Immediately venodilates and shifts fluid out of the lungs faster than diuretics alone!"
          },
          {
            "drug": "Lasix (Furosemide) 40–80 mg IV",
            "dose": "2 ampoules IV slowly (or double usual daily dose in chronic HF) + Foley catheter to track output",
            "egpPrice": "~12–20 EGP / ampoule"
          }
        ],
        "homeRx": [
          {
            "drug": "Regular HF Regimen: Lasix + Concor/Carvedilol + Aldactone/Capoten",
            "dose": "Daily adherence with morning weights and home salt restriction",
            "egpPrice": "~90–140 EGP/month with Egyptian generics"
          },
          {
            "drug": "Strict Warning: Avoid NSAIDs and Salty Pickled Foods",
            "dose": "Just two Voltaren or Ketolac injections can trigger recurrent pulmonary edema within hours!",
            "egpPrice": "0 EGP"
          }
        ],
        "neverDo": [
          {
            "text": "NEVER lay an orthopneic patient flat for an ECG or ultrasound!"
          },
          {
            "text": "NEVER give Tridil/nitrates if SBP < 95–100 mmHg."
          },
          {
            "text": "NEVER use morphine routinely in pulmonary edema—it depresses breathing and raises intubation risk."
          }
        ]
      },
      "goldenRule": "Sit upright → BiPAP → Tridil (if SBP > 100) + full Lasix dose → Rule out acute MI."
    },
    "extraQuestion4": {
      "id": "pe-q4",
      "stem": "A chronic heart failure patient taking two Lasix 40 mg tablets daily (80 mg/day) presents to the ER with acute pulmonary edema and BP 165/95 mmHg. Which starting IV Lasix dose is most appropriate?",
      "options": [
        "A single 20 mg IV ampoule only",
        "At least 80 mg IV (equal to or exceeding the usual daily dose) with Tridil and Foley urine output monitoring",
        "Withhold Lasix completely",
        "One oral Lasix tablet with a large glass of water"
      ],
      "correctIndex": 1,
      "explanation": "Patients chronically exposed to oral loop diuretics develop relative tubular diuretic resistance; the rule is to start with at least 1–2.5× their regular total daily oral dose IV.",
      "deepExplanation": "Monitor hourly urine output via Foley catheter and replace potassium as needed afterward."
    }
  },
  "seed-peds-febrile-seizure": {
    "title": "Pediatric Febrile Seizures",
    "summary": "Distinguishing simple vs. complex febrile seizures, when to abort seizures with diazepam, and common pitfalls with LP or antipyretics!",
    "cards": [
      {
        "id": "scenario",
        "title": "Pediatric ER Presentation Scenario",
        "subtitle": "Card 1 of 4",
        "content": "A panicked mother rushes in carrying her 2-year-old child, whose temperature is 39.6°C with rhinorrhea and pharyngitis since morning. The child suddenly developed generalized tonic-clonic convulsions lasting 3 minutes that stopped before arrival; the child is now mildly drowsy but recognizes his mother.",
        "bullets": [
          "Classic age window: 6 months to 5 years (peak 12–18 months).",
          "Duration < 15 minutes, generalized across the whole body (not focal to one limb), and no recurrence within 24 hours = Simple Febrile Seizure!",
          "The terrified mother asks: \"Doctor, does my son have epilepsy? Is his brain damaged?\""
        ],
        "pearl": "Reassuring the mother is half the treatment! Simple febrile seizures cause neither brain damage nor intellectual disability, and future epilepsy risk is nearly identical to healthy children (~1–2%)!"
      },
      {
        "id": "red_flags",
        "title": "Red Flags & Complex Features",
        "subtitle": "Card 2 of 4",
        "content": "The case shifts from benign simple febrile seizure to suspected meningitis or complex febrile seizure if ANY of the following are present:",
        "bullets": [
          "Seizure lasted > 15 minutes, was focal/unilateral, or recurred more than once within 24 hours (Complex).",
          "Neck stiffness, non-blanching rash (petechiae/purpura → meningococcemia!), bulging fontanelle, or persistent depressed consciousness after recovery.",
          "Age < 6 months or > 5 years, or absence of true fever (always verify with a thermometer!).",
          "Active ongoing seizure > 5 minutes right in front of you in the ER (approaching status epilepticus)."
        ],
        "pearl": "Do not confuse brief post-ictal drowsiness (15–30 minutes) with coma; however, if the child remains persistently lethargic and unresponsive beyond that, immediately suspect CNS infection!"
      },
      {
        "id": "labs",
        "title": "Workup & When to Perform Lumbar Puncture (LP)",
        "subtitle": "Card 3 of 4",
        "content": "A simple febrile seizure in an alert, interactive child requires NEITHER head CT, NOR EEG, NOR extensive routine labs!",
        "bullets": [
          "Check bedside capillary glucose (RBS) STAT if the child is still seizing or markedly lethargic.",
          "Examine thoroughly for the fever source: ears (otitis media), throat, lungs, or urinalysis (especially in girls or fever without a clear source).",
          "Lumbar puncture (LP): mandatory for any suspicion of meningitis; strongly recommended in infants < 12 months with incomplete Hib/PCV vaccinations or prior antibiotic use that may mask meningeal signs.",
          "Do NOT order an EEG or CT brain for a completely typical first simple febrile seizure!"
        ],
        "pearl": "Over-ordering head CTs in ERs for simple febrile seizures exposes children to unnecessary radiation and burdens families with zero clinical benefit!"
      },
      {
        "id": "treatment",
        "title": "Treatment Plan (Egyptian Trade Names)",
        "subtitle": "Card 4 of 4",
        "content": "If the seizure has stopped: find the fever source, treat fever for comfort, and reassure the parents. If active > 5 minutes: abort immediately:",
        "bullets": [
          "1) Active seizure (> 5 minutes): Place in left lateral recovery position + clear the mouth + give O2, and administer diazepam (Valium / Neuril) 0.5 mg/kg rectally or 0.2–0.3 mg/kg IV slowly (≤ 2 mg/min), OR buccal/IM midazolam 0.2 mg/kg.",
          "2) Monitor breathing closely after diazepam (risk of respiratory depression with repeat dosing); never exceed 2 doses without preparing bag-valve-mask ventilation and second-line agents (phenytoin / levetiracetam).",
          "3) After recovery, treat fever for comfort: Cetal (paracetamol) 15 mg/kg/dose or Brufen (ibuprofen) 10 mg/kg/dose (if > 6 months and not dehydrated), and prescribe antibiotics only for a confirmed bacterial focus.",
          "4) Home counseling for parents: if it recurs, lay the child on their side in a safe spot, NEVER put a spoon, fingers, or water in the mouth or rub alcohol on the skin, and time the episode—come straight to the ER if > 5 minutes."
        ],
        "pearl": "A surprising fact to explain gently to parents: antipyretics (Cetal / Brufen) keep the child comfortable, but they do NOT prevent recurrent febrile seizures during future illnesses! Nor do we give daily antiepileptics for simple febrile seizures."
      }
    ],
    "questions": [
      {
        "id": "fs-q1",
        "stem": "A 2.5-year-old child arrived in the ER 3 minutes ago actively having a generalized seizure with temp 39.5°C and no IV cannula yet. What is the fastest intervention to abort the seizure now?",
        "options": [
          "Pour rubbing alcohol or ice water over the child's head to stop the convulsion",
          "Place in lateral recovery position with O2 and give rectal diazepam (0.5 mg/kg) or IM/buccal midazolam immediately",
          "Give oral Cetal syrup while the child is seizing",
          "Send the child straight to CT brain while actively seizing"
        ],
        "correctIndex": 1,
        "explanation": "To stop an active seizure lasting > 2–5 minutes without IV access, give rectal diazepam or IM/buccal midazolam alongside lateral positioning and oxygen.",
        "deepExplanation": "Pouring syrup into a seizing child's mouth causes pulmonary aspiration, while ice water or alcohol triggers vasoconstriction, shivering that raises core temperature, and toxic percutaneous alcohol absorption!"
      },
      {
        "id": "fs-q2",
        "stem": "A 3-year-old had his first generalized febrile seizure lasting 2 minutes, which self-resolved. He is now awake, playful, and has pharyngitis with no meningeal signs. Does he need a head CT or daily Depakine?",
        "options": [
          "Yes, daily Depakine for 2 years to protect his brain",
          "No CT, no EEG, and no daily antiepileptic; reassure the mother, manage fever/source, and give first-aid instructions",
          "Mandatory contrast-enhanced CT brain",
          "Admit to PICU for 1 week"
        ],
        "correctIndex": 1,
        "explanation": "In simple febrile seizures, the adverse effects of chronic antiepileptics far outweigh the benign nature of the episodes, and international guidelines recommend against them.",
        "deepExplanation": "Recurrence risk during future febrile illnesses is ~30%, and children typically outgrow febrile seizures completely by age 5–6 years."
      },
      {
        "id": "fs-q3",
        "stem": "A 7-month-old infant presents with a seizure and temp 39°C. He has missed most routine vaccinations, remains very lethargic an hour later, and has a slightly tense fontanelle. What is the safest decision?",
        "options": [
          "Reassure the mother and discharge with antipyretic suppositories only",
          "Perform a lumbar puncture (LP), admit to rule out meningitis, and initiate IV antibiotics promptly if suspected",
          "Order a urine test in 2 days only",
          "Give oral rehydration solution only"
        ],
        "correctIndex": 1,
        "explanation": "In infants under 12 months with incomplete immunization or persistent lethargy/suspicious signs, ruling out meningitis via LP is top priority!",
        "deepExplanation": "Classic neck stiffness is often absent in infants under 1 year; a bulging/tense fontanelle or failure to return to baseline alertness is a major red flag."
      }
    ],
    "stages": {
      "stage2": {
        "stage": 2,
        "title": "Most Common ER Mistakes",
        "subtitle": "Stage 2 — Day 1 Review",
        "dayLabel": "Day 1",
        "highlights": [
          "Parental myths to correct gently: prying the teeth open with a spoon or fingers (breaks teeth and causes bleeding/choking!) or dousing the child in ice water/rubbing alcohol.",
          "Terrifying mothers about \"abnormal brain electricity\" and ordering an expensive EEG for an obvious simple febrile seizure.",
          "Prescribing antibiotics without any bacterial source simply because a seizure occurred! Over 80% of febrile seizures are triggered by respiratory viruses."
        ],
        "clinicalBody": "Long-term studies have proven that giving scheduled Cetal q4h around the clock does not change the incidence of febrile seizures, though it relieves pain and malaise.",
        "question": {
          "id": "fs-s2-q",
          "stem": "A mother tells you her neighbor advised forcing a spoon into her child's mouth during a seizure so he \"won't swallow his tongue.\" How should you respond calmly and scientifically?",
          "options": [
            "That is good advice to protect the tongue",
            "Strictly forbidden! Nobody can swallow their tongue; a spoon breaks teeth and blocks the airway—simply lay the child on their side",
            "It is better to stuff a dry cloth into the throat",
            "Splash cold water into his mouth during the seizure"
          ],
          "correctIndex": 1,
          "explanation": "Anatomically, \"swallowing the tongue\" is impossible; placing the child in the lateral recovery position safely keeps the airway open and prevents the tongue from falling backward.",
          "deepExplanation": "Debunking this widespread myth is vital for every intern, as many children arrive with fractured teeth or tongue lacerations from forceful attempts to pry the mouth open."
        }
      },
      "stage3": {
        "stage": 3,
        "title": "Differential Diagnosis (DDx) & Clinical Twist",
        "subtitle": "Stage 3 — Day 3 Review",
        "dayLabel": "Day 3",
        "highlights": [
          "Febrile Rigors (severe chills): the child shivers while fully awake and interactive, and shaking stops when you gently hold the limb—unlike true seizures (impaired consciousness + fixed gaze).",
          "Breath-holding spells: vigorous crying followed by cyanosis and brief syncope for seconds with rapid recovery—without fever.",
          "CNS infection (encephalitis / meningitis): fever + seizure + persistent encephalopathy or focal neurologic signs."
        ],
        "clinicalBody": "Ask the mother about the child's eyes and awareness during those seconds: if the child was looking at her and crying while shivering, those were benign febrile rigors rather than a neurological seizure!",
        "question": {
          "id": "fs-s3-q",
          "stem": "A 3-year-old girl with temp 39.2°C shook her arms and legs vigorously for 2 minutes while looking straight at her mother, crying, and calling out coherently. Was this a true febrile seizure?",
          "options": [
            "Yes, a complex febrile seizure",
            "No; these are febrile rigors because consciousness and eye contact remained intact—reassure the mother and give an antipyretic",
            "Yes, give rectal Valium immediately",
            "Yes, she needs a head CT"
          ],
          "correctIndex": 1,
          "explanation": "The key distinction between rigors and generalized seizures is preserved consciousness/eye contact and cessation of shaking when the limb is gently held.",
          "deepExplanation": "Misdiagnosing rigors as seizures triggers needless workups and anxiety, whereas educating parents helps them tell the two apart accurately."
        }
      },
      "stage4": {
        "stage": 4,
        "title": "Cost-Effective Alternatives & Complications",
        "subtitle": "Stage 4 — Day 7 Review",
        "dayLabel": "Day 7",
        "highlights": [
          "Affordable home antipyretics: Cetal / Abimol / Paramol syrup or suppositories (paracetamol) + tepid tap-water compresses on the forehead, axillae, and groins (lukewarm water, never ice!).",
          "Rectal suppositories: Cetal or Dolphin (diclofenac—strictly avoid diclofenac under 1 year of age or in dehydration due to nephrotoxicity!).",
          "Some centers provide diluted diazepam only under specialist guidance for highly anxious recurrent cases at fever onset, but as a rule it is unnecessary."
        ],
        "clinicalBody": "Counsel mothers on safe weight-based dosing in milliliters (never household teaspoons!) when using Cetal or Brufen for distressing high fever.",
        "question": {
          "id": "fs-s4-q",
          "stem": "A mother brings a 10 kg (1-year-old) child with diarrhea, dehydration, and fever, and is about to insert a Dolphin (diclofenac) 25 mg suppository. What is your most critical warning?",
          "options": [
            "Great, give two suppositories together",
            "Diclofenac/ibuprofen are contraindicated in dehydration due to acute kidney injury risk; use paracetamol (Cetal 150 mg) and rehydrate",
            "Combine it with rubbing alcohol on the skin",
            "Avoid all antipyretics completely"
          ],
          "correctIndex": 1,
          "explanation": "NSAIDs (Brufen, Dolphin, Cataflam) reduce renal perfusion and can trigger serious acute kidney injury in dehydrated children; paracetamol is the safe choice.",
          "deepExplanation": "Likewise, aspirin is strictly contraindicated in children under 16 years during viral illnesses due to the risk of fatal Reye syndrome."
        }
      }
    },
    "glossary": [
      {
        "term": "Simple Febrile Seizure",
        "fullExpansion": "Simple Febrile Convulsion",
        "arabicMeaning": "Benign brief generalized seizure triggered by fever",
        "clinicalNote": "A generalized seizure < 15 minutes occurring once within 24 hours in a child aged 6 months to 5 years without CNS infection."
      },
      {
        "term": "Petechiae",
        "fullExpansion": "Non-blanching Petechial Rash",
        "arabicMeaning": "Pinpoint red/purple spots that do not fade under glass pressure",
        "clinicalNote": "A critical red flag for bacterial meningitis/meningococcemia requiring immediate IV antibiotics."
      }
    ],
    "stations": {
      "station1": {
        "vitals": [
          {
            "label": "Temp",
            "value": "39.6",
            "unit": "°C",
            "status": "critical"
          },
          {
            "label": "Age",
            "value": "24",
            "unit": "months",
            "status": "normal"
          },
          {
            "label": "SpO2",
            "value": "98",
            "unit": "%",
            "status": "normal"
          },
          {
            "label": "Duration",
            "value": "3",
            "unit": "min (stopped)",
            "status": "normal"
          }
        ],
        "patientQuote": "Help me doctor! My son was burning up and suddenly convulsed for 3 minutes! Is his brain damaged—does he have epilepsy now?",
        "decisionQuestion": "The seizure stopped before arrival, the child is waking up and recognizing his mother, with no neck stiffness or petechial rash. What is your #1 priority now?",
        "options": [
          "Reassure the mother + examine for the fever source + rule out meningeal signs + give Cetal for comfort",
          "Order an urgent contrast CT brain and EEG immediately and start daily Depakine for 2 years"
        ],
        "correctIndex": 0,
        "instantFeedback": "Calm and 100% correct! Simple febrile seizures are completely benign and need neither CT, EEG, nor chronic antiepileptics; prioritize reassuring the mother and identifying the fever source.",
        "whyPhysiology": "The developing pediatric brain (6 months–5 years) has a temporarily lowered seizure threshold during rapid temperature rises, which resolves naturally with maturation."
      },
      "station2": {
        "whatHappens": "A transient fever-associated electrical discharge in young children (6 months–5 years) without brain infection or chronic epilepsy.",
        "commonCauses": [
          "Upper respiratory viral infections (most common)",
          "Acute otitis media or tonsillitis",
          "Occult urinary tract infection or post-vaccination fever"
        ],
        "redFlags": [
          {
            "text": "Duration > 15 minutes, focal/unilateral seizure, or recurrence within 24 hours (Complex)",
            "whyNote": "Requires pediatric specialist evaluation and observation to exclude intracranial infection/pathology."
          },
          {
            "text": "Non-blanching pinpoint rash (petechiae), bulging fontanelle, or persistent lethargy",
            "whyNote": "Suspected meningitis requiring immediate LP and IV antibiotics."
          },
          {
            "text": "Active seizure continuing > 5 minutes in front of you → abort immediately with benzodiazepine"
          }
        ]
      },
      "station3": {
        "subtitle": "Tap the key clinical discriminator between a benign simple febrile seizure and dangerous meningitis",
        "labs": [
          {
            "id": "fs-meningeal",
            "name": "Consciousness, Fontanelle, Skin Rash & Age Assessment",
            "normalRange": "Awake & recognizes mother · No petechiae or bulging fontanelle",
            "expectedHere": "Age < 12 months unimmunized / persistent lethargy / meningeal signs!",
            "isCritical": true,
            "redFlagReveal": "Critical alert: if an infant < 12 months is under-vaccinated, fails to return to baseline alertness, or shows petechiae/neck stiffness, perform a lumbar puncture (LP) immediately to rule out meningitis!",
            "whyNote": "In young infants, classic nuchal rigidity may be absent, leaving lethargy or a tense fontanelle as the only warning sign."
          },
          {
            "id": "fs-rbs",
            "name": "RBS (if actively seizing or lethargic)",
            "normalRange": "70 - 140 mg/dL",
            "expectedHere": "Rule out hypoglycemia causing convulsions"
          },
          {
            "id": "fs-source",
            "name": "Ear & Throat Exam + Urinalysis",
            "normalRange": "—",
            "expectedHere": "Locate the fever source (80% viral, requiring no antibiotics)"
          },
          {
            "id": "fs-neuro",
            "name": "CT Brain & EEG",
            "normalRange": "—",
            "expectedHere": "NOT indicated at all for a first simple febrile seizure"
          }
        ]
      },
      "station4": {
        "erRx": [
          {
            "drug": "If seizing > 5 min: Valium / Neuril (Diazepam) or Midazolam",
            "dose": "Lateral recovery position + O2 + rectal diazepam 0.5 mg/kg or slow IV 0.2–0.3 mg/kg (or midazolam 0.2 mg/kg)",
            "egpPrice": "Valium / Neuril ampoule ~15–25 EGP (in ER)",
            "whyNote": "Watch respiration closely after dosing and prepare a second-line agent if still seizing after 5 minutes."
          },
          {
            "drug": "Cetal (Paracetamol syrup or suppository)",
            "dose": "15 mg/kg/dose q6h for comfort and gentle fever relief",
            "egpPrice": "~20–32 EGP"
          }
        ],
        "homeRx": [
          {
            "drug": "Cetal + tepid water compresses to neck and axillae",
            "dose": "Strictly NO alcohol or ice water! Treat fever source with antibiotics only if bacterial",
            "egpPrice": "~20–30 EGP",
            "whyNote": "Explain to parents that antipyretics improve comfort but do not prevent recurrent febrile seizures."
          },
          {
            "drug": "Home First-Aid Protocol for Parents",
            "dose": "Lay on side, never force a spoon into the mouth, and time the episode—ER if > 5 minutes",
            "egpPrice": "0 EGP"
          }
        ],
        "neverDo": [
          {
            "text": "NEVER put a spoon or your fingers into a seizing child's mouth \"to prevent tongue swallowing\"!",
            "whyNote": "No one swallows their tongue; a spoon fractures teeth and obstructs the airway."
          },
          {
            "text": "NEVER sponge the child with rubbing alcohol or immerse them in ice water."
          },
          {
            "text": "NEVER prescribe daily antiepileptics or order a CT brain for a 3-minute simple febrile seizure."
          }
        ]
      },
      "goldenRule": "Calm the mother + lay on side + actively exclude meningitis in infants and persistently drowsy children."
    },
    "extraQuestion4": {
      "id": "fs-q4",
      "stem": "A week after her son's first simple febrile seizure, a mother asks: \"If I give him Cetal strictly q4h at the first hint of a cold, will that guarantee the seizure never happens again?\" What is the most accurate scientific answer?",
      "options": [
        "Yes, Cetal prevents febrile seizures 100% of the time",
        "Antipyretics keep the child comfortable and ease pain, but studies prove they do not prevent recurrent febrile seizures; what matters most is calm first aid and knowing it is benign",
        "Give double-dose Brufen plus steroids every week",
        "Never treat fever with anything at all"
      ],
      "correctIndex": 1,
      "explanation": "Sharing this medical fact reassuringly spares parents needless guilt if a seizure recurs despite diligent antipyretic administration!",
      "deepExplanation": "Recurrence risk for simple febrile seizures is ~30% and typically vanishes completely after age 5–6 years."
    }
  },
  "seed-peds-croup-bronchiolitis": {
    "title": "Croup & Acute Bronchiolitis",
    "summary": "Practical differentiation between seal-like barking cough (croup) and wheezing infants under 2 years (bronchiolitis)—what to give and what to avoid!",
    "cards": [
      {
        "id": "scenario",
        "title": "Two Pediatric ER Scenarios",
        "subtitle": "Card 1 of 4",
        "content": "Case A: A 3-year-old wakes at night with a harsh seal-like barking cough, hoarse voice, and distinct inspiratory stridor when crying. Case B: A 4-month-old infant had coryza for 2 days, then developed rapid tachypnea, subcostal retractions, and diffuse bilateral wheezes.",
        "bullets": [
          "Case A is Croup (laryngotracheobronchitis): upper laryngeal narrowing → cornerstone treatment is Dexamethasone!",
          "Case B is Acute Bronchiolitis (usually RSV in children < 2 years): small airway inflammation → cornerstone treatment is nasal saline suctioning + O2 + hydration (NOT steroids or antibiotics!).",
          "Distinguishing the two in the ER ensures effective therapy and prevents harmful overmedication."
        ],
        "pearl": "NEVER forcefully depress the tongue to inspect the throat of a crying child with croup; agitation and crying can abruptly worsen laryngeal obstruction!"
      },
      {
        "id": "red_flags",
        "title": "Red Flags",
        "subtitle": "Card 2 of 4",
        "content": "Keep the child calm in the mother's lap and assess signs of airway compromise from a distance first:",
        "bullets": [
          "In Croup: audible stridor even while quiet and resting (stridor at rest), or marked suprasternal retractions = Severe Croup → nebulized adrenaline STAT!",
          "Drooling + refusal to swallow + leaning forward (tripod posture) + toxic appearance and 40°C fever → suspect Acute Epiglottitis immediately (NEVER inspect the throat!).",
          "In Bronchiolitis: SpO2 < 92%, RR > 60–70/min, apnea episodes (especially < 2 months of age!), or poor feeding.",
          "Cyanosis, lethargy, or impending respiratory exhaustion."
        ],
        "pearl": "A child still crying vigorously and resisting is somewhat reassuring; if a severely tachypneic child suddenly goes quiet and limp, suspect imminent respiratory arrest!"
      },
      {
        "id": "labs",
        "title": "Diagnosis & Required Workup",
        "subtitle": "Card 3 of 4",
        "content": "Both diagnoses are purely clinical—avoid distressing infants with routine X-rays or blood draws in mild-to-moderate illness:",
        "bullets": [
          "Pulse oximetry (SpO2), respiratory rate (RR), and visual inspection for retractions (work of breathing).",
          "Chest auscultation: harsh inspiratory stridor = larynx (croup); expiratory wheezes + fine crepitations in an infant < 1 year = small airways (bronchiolitis).",
          "CXR is NOT routine! Order it only when suspecting foreign body aspiration, secondary bacterial pneumonia, or atypical failure to improve.",
          "Hydration check: wet diapers and adequate feeding vs. signs of dehydration."
        ],
        "pearl": "If sudden stridor or unilateral wheezing starts while a child was eating nuts/seeds or playing with small objects without any preceding cold, think Foreign Body Aspiration immediately!"
      },
      {
        "id": "treatment",
        "title": "Treatment Plan (Egyptian Trade Names)",
        "subtitle": "Card 4 of 4",
        "content": "Clear, severity-based management for each condition without unnecessary antibiotic polypharmacy:",
        "bullets": [
          "1) Mild/Moderate Croup: A single dose of Dexamethasone (0.15–0.6 mg/kg PO or IM—or equivalent prednisolone/dexamethasone syrup/injection such as Epidrone/Apidone) + keeping the child calm in the mother's lap.",
          "2) Severe Croup (stridor at rest): Nebulized adrenaline (5 mL of 1:1000 or 0.5 mL/kg up to 5 mL) + Dexamethasone 0.6 mg/kg, followed by 3–4 hours of ER observation for rebound edema.",
          "3) Acute Bronchiolitis: Nasal saline drops/sprays (Otrivin Baby / Physiomer + gentle nasal suction) before feeds and sleep, small frequent feeds, and inpatient O2 if SpO2 < 92%.",
          "4) What to AVOID in typical Bronchiolitis: No routine Farcolin (at most a single monitored trial—stop if no objective response; rarely works under 6 months!), no corticosteroids, and no antibiotics without bacterial superinfection!"
        ],
        "pearl": "Clearing an infant's nose with saline drops before feeds is the single most impactful home treatment in bronchiolitis because young infants are obligate nasal breathers!"
      }
    ],
    "questions": [
      {
        "id": "crp-q1",
        "stem": "A 3-year-old presents to the ER with a barking cough, but while calm and quiet has no stridor at rest, stable breathing, and SpO2 98%. What is the primary first-line treatment?",
        "options": [
          "Ceftriaxone injections for 5 days",
          "A single dose of Dexamethasone (0.15–0.6 mg/kg PO or IM) while keeping the child calm in the mother's lap plus red-flag instructions",
          "Forceful throat inspection with a tongue depressor and throat swab",
          "Immediate endotracheal intubation"
        ],
        "correctIndex": 1,
        "explanation": "The cornerstone for ALL severities of croup (mild to severe) is a single dose of dexamethasone, which shrinks subglottic edema and halts progression.",
        "deepExplanation": "Nebulized adrenaline is reserved for moderate-to-severe cases displaying stridor at rest or significant respiratory retractions."
      },
      {
        "id": "crp-q2",
        "stem": "A 4-month-old infant has had rhinorrhea and cough for 3 days. Now RR is 54/min, SpO2 is 95%, bilateral wheezes are present, and the infant feeds well. What is the most appropriate outpatient management?",
        "options": [
          "PICU admission with Dexamethasone + Augmentin + 4 Farcolin nebulizers daily",
          "Supportive care: regular nasal saline clearance, small frequent feeds/fluids, and counseling the mother on red flags for return",
          "IV Solu-Cortef for 3 days",
          "Codeine cough suppressant syrup"
        ],
        "correctIndex": 1,
        "explanation": "In viral acute bronchiolitis without hypoxemia or dehydration, international guidelines (AAP/NICE) advise against steroids and antibiotics, relying on nasal saline clearance, hydration, and monitoring.",
        "deepExplanation": "Cough suppressants and sedating antihistamines are strictly contraindicated under 2 years of age due to risks of respiratory depression and sudden infant death!"
      },
      {
        "id": "crp-q3",
        "stem": "A child with severe croup and stridor at rest receives nebulized adrenaline plus IM Dexamethasone, and improves dramatically within 20 minutes. Should you discharge him immediately?",
        "options": [
          "Yes, once the stridor disappears he can go home immediately",
          "No! Nebulized adrenaline wears off within ~2 hours and rebound swelling may recur; observe for at least 3–4 hours before discharge",
          "Give an IM adrenaline shot before sending him home",
          "Keep him NPO for 24 hours"
        ],
        "correctIndex": 1,
        "explanation": "Nebulized epinephrine acts rapidly but transiently (~2 hours); observing for 3–4 hours ensures dexamethasone has taken full sustained effect.",
        "deepExplanation": "If stridor at rest does not return after 3–4 hours with normal SpO2 and good oral intake, safe discharge is appropriate."
      }
    ],
    "stages": {
      "stage2": {
        "stage": 2,
        "title": "Most Common ER Mistakes",
        "subtitle": "Stage 2 — Day 1 Review",
        "dayLabel": "Day 1",
        "highlights": [
          "Inspecting a croup patient's throat with a tongue depressor—provoking crying and worsening laryngeal edema into sudden airway obstruction!",
          "Prescribing steroid syrup + antibiotics + 3 bronchodilators for every infant with simple viral bronchiolitis.",
          "Ordering continuous Farcolin nebulizers for a 3-month-old without assessing response (if one trial does not clearly help, stop it—do not repeat!)."
        ],
        "clinicalBody": "Always remember with infants: a baby whose nose is plugged with thick mucus often looks severely tachypneic and noisy; after saline drops and gentle suctioning, respiratory rate frequently drops dramatically!",
        "question": {
          "id": "crp-s2-q",
          "stem": "An ER nurse prepares a tongue depressor to examine the throat of a 4-year-old with high fever, drooling, muffled voice, and stridor while sitting leaned forward. What should you do?",
          "options": [
            "Hold the child's head firmly to inspect the tonsils",
            "STOP the throat exam immediately! Suspect acute epiglottitis, keep the child calm with the mother, and summon anesthesia/ENT urgently to secure the airway",
            "Give oral antibiotic syrup and defer the exam",
            "Send the child alone to radiology without a physician"
          ],
          "correctIndex": 1,
          "explanation": "Inserting a tongue depressor in acute epiglottitis can provoke complete laryngospasm (total airway occlusion) and immediate cardiopulmonary arrest!",
          "deepExplanation": "The classic epiglottitis triad (the 3 D's): Drooling, Dysphagia, and Distress in a forward-leaning tripod posture."
        }
      },
      "stage3": {
        "stage": 3,
        "title": "Differential Diagnosis (DDx) & Clinical Twist",
        "subtitle": "Stage 3 — Day 3 Review",
        "dayLabel": "Day 3",
        "highlights": [
          "Croup vs. Asthma vs. Bronchiolitis: age < 1 year + first-time wheeze after coryza = usually bronchiolitis; age > 2 years + recurrent wheeze and atopy = asthma; barking cough + inspiratory stridor = croup.",
          "Pertussis (whooping cough): paroxysmal coughing spells ending in an inspiratory whoop or post-tussive emesis in an under-vaccinated infant → requires Azithromycin!",
          "Foreign body aspiration: abrupt choking cough during eating or play without any prior fever or upper respiratory prodrome."
        ],
        "clinicalBody": "Never forget the golden history question in any sudden pediatric cough or wheeze: \"Was the child eating peanuts, seeds, or playing with a small toy when the coughing started?\"",
        "question": {
          "id": "crp-s3-q",
          "stem": "A 20-month-old with zero fever or cold symptoms suddenly develops violent coughing and brief cyanosis in the living room, followed by mild stridor and unilateral chest wheezing. What is the most dangerous diagnosis?",
          "options": [
            "Typical viral croup",
            "Foreign body aspiration requiring emergency evaluation and bronchoscopy",
            "Mild bronchiolitis",
            "Acute tonsillitis"
          ],
          "correctIndex": 1,
          "explanation": "Sudden onset without a viral prodrome plus asymmetric unilateral wheezing strongly indicates an inhaled airway foreign body!",
          "deepExplanation": "Expiratory CXR typically demonstrates hyperinflation (obstructive emphysema) of the affected lung caused by a ball-valve air-trapping effect."
        }
      },
      "stage4": {
        "stage": 4,
        "title": "Cost-Effective Alternatives & Complications",
        "subtitle": "Stage 4 — Day 7 Review",
        "dayLabel": "Day 7",
        "highlights": [
          "Cost-effective Egyptian options: when oral Dexamethasone syrup is unavailable, you can draw the exact weight-based dose from a Dexamethasone ampoule (8 mg/2 mL) and administer it orally mixed in a little juice, or use Prednisolone syrup (Predsol / Xilone 1–2 mg/kg).",
          "In bronchiolitis, a cheap 0.9% normal saline bottle + dropper replaces expensive seawater sprays with identical mucus-loosening efficacy!",
          "Avoid aggressive, frequent deep nasal suctioning that worsens mucosal edema; gentle suctioning before feeds and sleep is enough."
        ],
        "clinicalBody": "Teach mothers in clinic that a 10 EGP bottle of normal saline plus a needleless syringe or dropper works just as well as the priciest pharmacy seawater nasal sprays!",
        "question": {
          "id": "crp-s4-q",
          "stem": "In a district hospital without oral dexamethasone syrup, a 15 kg child arrives with mild-to-moderate croup (needing ~0.3 mg/kg). How can you deliver the dose quickly and affordably?",
          "options": [
            "Substitute Augmentin syrup",
            "Draw up 4.5 mg (~1.1 mL) from a Dexamethasone ampoule (4 mg/mL) and give it orally mixed in a little juice, or as a single IM injection",
            "Give a sedating cough syrup",
            "Delay treatment until tomorrow for the family to buy syrup"
          ],
          "correctIndex": 1,
          "explanation": "IV/IM dexamethasone ampoule solution can be given orally with equal bioavailability in a splash of sweet juice to mask bitterness, or as a single IM dose if vomiting.",
          "deepExplanation": "The active drug is identical and oral dexamethasone absorption reaches 80–90% within an hour."
        }
      }
    },
    "glossary": [
      {
        "term": "Barking Cough",
        "fullExpansion": "Seal-like Barking Cough",
        "arabicMeaning": "Harsh seal-like brassy cough",
        "clinicalNote": "The classic auditory hallmark of croup caused by subglottic mucosal swelling below the vocal cords."
      },
      {
        "term": "RSV",
        "fullExpansion": "Respiratory Syncytial Virus",
        "arabicMeaning": "Common respiratory virus targeting infant small airways",
        "clinicalNote": "The leading viral cause of acute bronchiolitis in infants during autumn and winter."
      }
    ],
    "stations": {
      "station1": {
        "vitals": [
          {
            "label": "Age",
            "value": "3",
            "unit": "years",
            "status": "normal"
          },
          {
            "label": "SpO2",
            "value": "96",
            "unit": "%",
            "status": "normal"
          },
          {
            "label": "Stridor",
            "value": "With crying",
            "unit": "Barking",
            "status": "warning"
          },
          {
            "label": "Temp",
            "value": "38.1",
            "unit": "°C",
            "status": "normal"
          }
        ],
        "patientQuote": "Doctor, my boy woke up at night coughing like a seal with a hoarse voice, and whenever he cries he makes a whistling noise breathing in!",
        "decisionQuestion": "A 3-year-old has mild-to-moderate croup (no stridor while calm at rest). What is your first step?",
        "options": [
          "Single dose of Dexamethasone (0.15–0.6 mg/kg PO or IM) while keeping the child calm in his mother's lap",
          "Forceful throat exam with a tongue depressor + Xone injection + 4 Farcolin nebulizers"
        ],
        "correctIndex": 0,
        "instantFeedback": "Spot on! Keeping the child calm with his mother + a single dose of Dexamethasone is the backbone of all croup severities; agitation from a tongue depressor can close off the larynx!",
        "whyPhysiology": "Subglottic tissue is swollen in croup; crying raises turbulent airflow and worsens airway narrowing, whereas a single dexamethasone dose reduces edema within 1–2 hours."
      },
      "station2": {
        "whatHappens": "Croup is viral laryngeal swelling (> 1 year, barking cough + inspiratory stridor); Bronchiolitis is mucous plugging of small bronchioles in infants < 2 years (coryza then tachypnea + wheezes).",
        "commonCauses": [
          "Parainfluenza virus (most common cause of autumn/winter croup)",
          "RSV (most common cause of acute bronchiolitis under 2 years)",
          "Nasal obstruction in infants abruptly multiplying work of breathing"
        ],
        "redFlags": [
          {
            "text": "Audible stridor even while calm and resting (stridor at rest) with suprasternal retractions",
            "whyNote": "Severe Croup: requires immediate nebulized adrenaline + Dexamethasone and 3–4 hours of observation."
          },
          {
            "text": "Drooling + dysphagia + forward-leaning tripod posture (Epiglottitis)",
            "whyNote": "Strictly NO throat inspection! Call anesthesia and ENT urgently to secure the airway."
          },
          {
            "text": "In Bronchiolitis: SpO2 < 92%, apnea spells (especially < 2 months), or inability to feed"
          }
        ]
      },
      "station3": {
        "subtitle": "Tap the critical clinical sign that immediately separates routine cases from airway emergencies",
        "labs": [
          {
            "id": "cb-stridor",
            "name": "Stridor at Rest vs. Drooling",
            "normalRange": "Quiet breathing without inspiratory noise",
            "expectedHere": "Stridor at rest = Severe Croup (drooling + dysphagia = Epiglottitis!)",
            "isCritical": true,
            "redFlagReveal": "If stridor is audible while calm at rest: give nebulized adrenaline 5 mL (1:1000) immediately alongside Dexamethasone! Even if the child clears completely after the neb, observe for 3–4 hours to catch rebound edema!",
            "whyNote": "Nebulized adrenaline lasts only ~2 hours before corticosteroids achieve full sustained anti-inflammatory effect."
          },
          {
            "id": "cb-spo2",
            "name": "Pulse Oximetry (SpO2) & Respiratory Rate",
            "normalRange": "SpO2 95 - 100% · RR < 40 (> 1 year)",
            "expectedHere": "Admit any bronchiolitis patient if SpO2 drops < 92%"
          },
          {
            "id": "cb-cxr",
            "name": "CXR (Chest X-ray)",
            "normalRange": "—",
            "expectedHere": "Not routine; order only if suspecting foreign body or pneumonia"
          },
          {
            "id": "cb-bronch",
            "name": "Management of Mild Bronchiolitis (< 2 years)",
            "normalRange": "—",
            "expectedHere": "Nasal saline suctioning + feeds/hydration only (no steroids or antibiotics)"
          }
        ]
      },
      "station4": {
        "erRx": [
          {
            "drug": "Croup: Dexamethasone (ampoule/syrup 0.15–0.6 mg/kg) or Epidrone",
            "dose": "Single dose (ampoule fluid can be drawn up and given PO in juice if syrup is unavailable!)",
            "egpPrice": "~12–20 EGP / ampoule · Predsol syrup ~30–45 EGP",
            "whyNote": "One dose usually suffices thanks to dexamethasone's long half-life (36–72 hours)."
          },
          {
            "drug": "Severe Croup: Nebulized Adrenaline 1:1000",
            "dose": "0.5 mL/kg up to 5 mL via nebulizer with 3–4 hours observation after improvement",
            "egpPrice": "~10–15 EGP (in ER)"
          },
          {
            "drug": "Bronchiolitis: Otrivin Baby / Normal Saline + O2 if SpO2 < 92%",
            "dose": "Gentle nasal saline clearance before every feed (avoid routine Farcolin or steroids!)",
            "egpPrice": "Saline drops ~15–25 EGP · Physiomer ~140 EGP"
          }
        ],
        "homeRx": [
          {
            "drug": "Regular nasal saline drops + small frequent feeds",
            "dose": "Before every feed and bedtime, with mild head-of-bed elevation",
            "egpPrice": "~15–20 EGP"
          },
          {
            "drug": "Return Precautions (Red Flags)",
            "dose": "Stridor at rest, fast labored breathing, cyanosis, or feeding < half of normal",
            "egpPrice": "0 EGP"
          }
        ],
        "neverDo": [
          {
            "text": "NEVER aggressively inspect the throat of a child with croup or suspected epiglottitis using a tongue depressor!"
          },
          {
            "text": "NEVER overload an infant with viral bronchiolitis with steroid syrup + antibiotics + cough suppressants!",
            "whyNote": "They do not alter disease course, and cough medicines are contraindicated under 2 years."
          },
          {
            "text": "NEVER send home a croup child who received nebulized adrenaline before observing them for 3–4 hours."
          }
        ]
      },
      "goldenRule": "In Croup: keep calm + Dexamethasone → In Bronchiolitis: clear the nose with saline and skip unnecessary drugs."
    },
    "extraQuestion4": {
      "id": "cb-q4",
      "stem": "A 5-month-old infant developed rhinorrhea 2 days ago and now has cough, fine crepitations and wheezes on auscultation, temp 37.9°C, SpO2 96%, and feeds well once his nose is cleared with saline. What is the best treatment?",
      "options": [
        "5-day Dexamethasone course + Augmentin syrup + cough syrup",
        "Home supportive care: nasal saline drops and suction before feeds + fluids and red-flag monitoring without steroids or antibiotics",
        "Immediate PICU admission on mechanical ventilation",
        "IV Solu-Cortef q6h"
      ],
      "correctIndex": 1,
      "explanation": "This is mild, stable viral bronchiolitis with SpO2 96% and good feeding; global clinical guidelines advise against routine steroids and antibiotics in favor of nasal clearance and follow-up.",
      "deepExplanation": "Counsel the mother that viral bronchiolitis typically peaks around days 3–5 before gradually improving, and to return immediately if feeding drops or severe tachypnea develops."
    }
  },
  "seed-peds-anemia-g6pd": {
    "title": "Iron Deficiency Anemia & G6PD Deficiency (IDA & Favism)",
    "summary": "Practical differentiation between chronic iron deficiency anemia and acute hemolytic crisis in favism (G6PD deficiency) in the Egyptian ER.",
    "cards": [
      {
        "id": "scenario",
        "title": "Pediatric ER Presentation Scenario",
        "subtitle": "Card 1 of 4",
        "content": "A mother brings her 3-year-old boy to the hospital in the morning after he ate Egyptian falafel (taameya) and fava beans (foul medames) the night before: he is suddenly deathly pale, jaundiced, tachycardic, and passing dark tea/cola-colored urine!",
        "bullets": [
          "Golden question: Was the child completely healthy yesterday? Yes! And over just a few hours he became limp, yellow, and passed dark urine!",
          "Exam: Marked pallor + mild-to-moderate jaundice + tachycardia without chronic hepatosplenomegaly → Acute G6PD Hemolytic Crisis (Favism)!",
          "Contrast with IDA: gradual pallor developing over months due to excessive milk/tea intake and iron-poor diet, with NO jaundice or dark urine."
        ],
        "pearl": "In Egypt, G6PD deficiency (favism) is one of the leading causes of emergency pediatric blood transfusion—fava beans, taameya, lentils, and Septrin/aspirin are top triggers!"
      },
      {
        "id": "red_flags",
        "title": "Red Flags",
        "subtitle": "Card 2 of 4",
        "content": "An acute hemolytic crisis in favism can rapidly deteriorate within hours into heart failure or renal injury if not evaluated carefully:",
        "bullets": [
          "Sharp drop in hemoglobin (Hb < 7 g/dL, or < 8 g/dL with tachycardia and tachypnea) → impending anemic heart failure.",
          "Decreased urine output (oliguria) or black/port-wine urine → high risk of hemoglobinuric acute kidney injury!",
          "Marked lethargy, refusal to feed, dizziness, or hypotension.",
          "Critical pitfall: a G6PD enzyme assay ordered DURING an acute crisis can be falsely normal because older deficient RBCs have already lysed, leaving younger enzyme-rich reticulocytes!"
        ],
        "pearl": "NEVER rule out G6PD deficiency just because an enzyme assay came back normal during an acute crisis! Repeat the assay 2–3 months after full recovery."
      },
      {
        "id": "labs",
        "title": "Required Labs & Investigations",
        "subtitle": "Card 3 of 4",
        "content": "In acute hemolysis, draw baseline labs and send blood typing within the first 15 minutes:",
        "bullets": [
          "CBC + reticulocyte count (rises sharply over days) + peripheral blood smear (bite cells / Heinz bodies in G6PD vs. microcytic hypochromic RBCs in IDA).",
          "Blood grouping & cross-matching to reserve packed RBCs if Hb falls.",
          "Total & direct bilirubin (predominantly indirect elevation) + LDH + renal function tests (KFT).",
          "Complete urinalysis (hemoglobinuria: dipstick strongly positive for blood despite absent RBCs on microscopy!)."
        ],
        "pearl": "Urine dipstick \"Blood +++\" alongside microscopy showing \"RBCs: 0–2/HPF\" is the classic laboratory signature of intravascular hemolysis!"
      },
      {
        "id": "treatment",
        "title": "Treatment Plan (Egyptian Trade Names)",
        "subtitle": "Card 4 of 4",
        "content": "Management clearly splits between acute hemolytic crisis (ER emergency) and iron deficiency (outpatient clinic):",
        "bullets": [
          "1) Acute G6PD Crisis: Stop the trigger immediately (food or drug) + admit and give generous IV hydration to protect renal tubules from precipitated hemoglobin + O2 if needed.",
          "2) Packed RBC Transfusion: If Hb < 7 g/dL (or 7–9 g/dL with severe tachycardia/dyspnea) → transfuse slowly (10–15 mL/kg over 3–4 hours, occasionally with a small Lasix dose under pediatric resident supervision) plus folic acid to support erythropoiesis.",
          "3) Iron Deficiency Anemia (IDA): Fix dietary causes (eliminate tea, add eggs/meat/vitamin C, limit cow's milk to < 500 mL/day) + elemental iron 3–6 mg/kg/day (e.g., Haemojet / Feroglobin / Enrich syrup or drops) for 3 full months AFTER Hb normalizes to replenish ferritin stores!",
          "4) Permanent G6PD Avoidance List: Fava beans (foul), taameya, bessara, green broad beans, chickpeas, plus oxidizing drugs such as Septrin/Sutrim, nitrofurantoin (Macrofuran), ciprofloxacin, and high-dose aspirin/vitamin K!"
        ],
        "pearl": "NEVER give iron to a child with G6PD deficiency or thalassemia unless iron deficiency is confirmed! Excess iron deposits in organs; in hemolysis, give folic acid and avoid triggers only."
      }
    ],
    "questions": [
      {
        "id": "g6pd-q1",
        "stem": "A 4-year-old boy presents with sudden pallor, jaundice, and dark tea-colored urine after eating a fava bean sandwich. Labs show Hb 6.2 g/dL, reticulocytes 7%, elevated indirect bilirubin, and urine dipstick Blood +++ with 0–1 RBCs on microscopy. What is the best immediate step?",
        "options": [
          "Prescribe high-dose Haemojet iron syrup and discharge home",
          "Admit to hospital + IV fluids to protect the kidneys + cautious packed RBC transfusion + counseling on the avoidance list",
          "Prescribe Septrin syrup to treat the dark urine",
          "Wait 2 weeks for G6PD enzyme assay results before intervening"
        ],
        "correctIndex": 1,
        "explanation": "Hb 6.2 g/dL with acute intravascular hemolysis requires immediate admission, slow packed RBC transfusion, and vigorous hydration; Septrin is a lethal oxidative trigger that worsens hemolysis!",
        "deepExplanation": "Trimethoprim-sulfamethoxazole (Septrin/Sutrim) is one of the commonest iatrogenic triggers of hemolytic crisis in Egyptian G6PD clinics."
      },
      {
        "id": "g6pd-q2",
        "stem": "Why should a G6PD enzyme assay be repeated 8–12 weeks after an acute hemolytic crisis if the initial test during the crisis came back normal?",
        "options": [
          "Because G6PD is synthesized exclusively in the kidneys",
          "Because older G6PD-deficient RBCs have already hemolyzed, leaving young enzyme-rich reticulocytes that yield a falsely normal result",
          "Because the lab analyzer requires a 2-month fast",
          "Because transfusion blocks all blood testing for 2 years"
        ],
        "correctIndex": 1,
        "explanation": "Newly released reticulocytes contain significantly higher G6PD levels than senescent RBCs, masking deficiency right after a hemolytic attack!",
        "deepExplanation": "Always instruct the mother to strictly follow the G6PD avoidance list and repeat the assay 3 months post-crisis for definitive confirmation."
      },
      {
        "id": "g6pd-q3",
        "stem": "A 2-year-old has gradual pallor without jaundice and normal urine; CBC shows Hb 8.5 g/dL, MCV 62 fL, and high RDW. You start Haemojet 4 mg/kg/day. When do reticulocytes rise as the first sign of response, and how long should therapy continue after Hb normalizes?",
        "options": [
          "Stop iron as soon as Hb normalizes after 3 weeks",
          "Reticulocytes rise within 7–10 days, and iron continues for 2–3 months after Hb normalizes to refill ferritin stores",
          "Bilirubin spikes within the first 2 days",
          "No need to stop tea with meals"
        ],
        "correctIndex": 1,
        "explanation": "The earliest marrow response is a reticulocyte surge at 7–10 days, followed by a 1–2 g/dL Hb rise over 1 month, with 2–3 extra months needed to replenish iron stores (ferritin).",
        "deepExplanation": "Giving iron with orange juice on a relatively empty stomach and separated from milk and tea doubles intestinal absorption."
      }
    ],
    "stages": {
      "stage2": {
        "stage": 2,
        "title": "Most Common ER Mistakes",
        "subtitle": "Stage 2 — Day 1 Review",
        "dayLabel": "Day 1",
        "highlights": [
          "Prescribing Septrin, nitrofurantoin (Macrofuran), or aspirin-containing analgesics to a child with G6PD deficiency or a family history of favism.",
          "Reflexively labeling every pale child as \"iron deficiency\" and prescribing high-dose iron during hemolysis (or thalassemia!).",
          "Stopping iron syrup as soon as Hb hits normal after 1 month—3 months later the child relapses into anemia because iron stores remain empty!"
        ],
        "clinicalBody": "Pediatric clinic rule in Egypt: before writing Septrin, Macrofuran, or strong analgesics, always ask the mother: \"Does the child have favism (G6PD) or ever turn yellow with dark tea-colored urine?\"",
        "question": {
          "id": "g6pd-s2-q",
          "stem": "A child with known G6PD deficiency presents to clinic with mild dysuria. Which antibiotic is safe and appropriate, and which are strictly contraindicated?",
          "options": [
            "Septrin syrup is completely safe and Augmentin should be avoided",
            "Strictly avoid Septrin, Macrofuran, and ciprofloxacin; choose a safe alternative such as cefixime (Suprax) or Augmentin as indicated",
            "Restrict fluids and prescribe ciprofloxacin",
            "All antibiotics trigger G6PD hemolysis"
          ],
          "correctIndex": 1,
          "explanation": "Sulfonamides (Septrin), nitrofurantoin, and fluoroquinolones are major oxidative triggers in G6PD, whereas cephalosporins and penicillins (Augmentin/Suprax/Xone) are generally safe at standard doses.",
          "deepExplanation": "Giving parents a printed card or phone copy of unsafe foods and medications protects the child for life."
        }
      },
      "stage3": {
        "stage": 3,
        "title": "Differential Diagnosis (DDx) & Clinical Twist",
        "subtitle": "Stage 3 — Day 3 Review",
        "dayLabel": "Day 3",
        "highlights": [
          "IDA vs. Beta-Thalassemia Trait: both are microcytic hypochromic (low MCV); however, thalassemia trait has a normal-to-high RBC count (> 5 million) and normal RDW (Mentzer index: MCV/RBC < 13), whereas IDA has MCV/RBC > 13 and elevated RDW!",
          "Severe early neonatal jaundice on day 2 of life in a male newborn → always consider G6PD deficiency alongside ABO/Rh incompatibility!",
          "Oxidant drugs like methylene blue or phenazopyridine (Urisept) can precipitate G6PD crises in both children and adults."
        ],
        "clinicalBody": "If a child's CBC shows Hb 10.8 g/dL, MCV 61 fL, and RBC count 5.9 million/µL: Mentzer index = 10.3 (< 13) → most likely beta-thalassemia trait rather than pure iron deficiency!",
        "question": {
          "id": "g6pd-s3-q",
          "stem": "A 5-year-old's CBC shows Hb 10.9 g/dL, MCV 60 fL, RBCs 5.8 million/µL, and RDW 12.5% (normal). Three months of prior iron therapy failed to raise Hb. What is the most likely diagnosis?",
          "options": [
            "Simple iron deficiency needing longer therapy",
            "Beta-thalassemia trait (Mentzer index < 13 and normal RDW), to be confirmed with Hb electrophoresis and serum ferritin",
            "Acute G6PD crisis",
            "Acute internal hemorrhage"
          ],
          "correctIndex": 1,
          "explanation": "Very low MCV paired with elevated RBC count, normal RDW, and non-response to oral iron is the classic profile of beta-thalassemia trait.",
          "deepExplanation": "Continuing unnecessary iron therapy harms a thalassemia carrier; Hb electrophoresis and serum ferritin settle the diagnosis."
        }
      },
      "stage4": {
        "stage": 4,
        "title": "Cost-Effective Alternatives & Complications",
        "subtitle": "Stage 4 — Day 7 Review",
        "dayLabel": "Day 7",
        "highlights": [
          "Effective low-cost IDA options: ferrous gluconate, iron bisglycinate, or ferric hydroxide polymaltose syrups/drops (e.g., Haemojet, Ferrotron capsules for adults, or free iron syrup provided at primary health care units).",
          "In rural areas and Upper Egypt: drinking tea right after meals or relying excessively on unfortified cow's milk are leading, completely preventable causes of IDA!",
          "Genetic counseling for G6PD: it is an X-linked recessive disorder predominantly affecting males (though females can occasionally be affected more mildly)."
        ],
        "clinicalBody": "Oral iron commonly causes constipation and dark/black stools; warning the mother on day one prevents her from panicking and stopping treatment!",
        "question": {
          "id": "g6pd-s4-q",
          "stem": "Which daily feeding habit should parents be cautioned against because it strongly blocks iron absorption and drives pediatric IDA?",
          "options": [
            "Giving orange juice with meals",
            "Serving tea with or right after meals and relying heavily on > 700 mL/day of cow's milk after 1 year of age",
            "Eating lentils and spinach with lemon juice",
            "Exclusive breastfeeding during the first 6 months"
          ],
          "correctIndex": 1,
          "explanation": "Tannins in tea chelate dietary iron and block absorption, while excess cow's milk causes microscopic GI blood loss and crowds out iron-rich foods.",
          "deepExplanation": "Separating iron from milk and tea by 2 hours and pairing it with vitamin C maximizes absorption at zero extra cost."
        }
      }
    },
    "glossary": [
      {
        "term": "Favism",
        "fullExpansion": "Favism (G6PD Deficiency Crisis)",
        "arabicMeaning": "Acute hemolytic crisis triggered by fava beans or oxidant drugs",
        "clinicalNote": "Sudden red blood cell destruction after fava bean ingestion or oxidative medications, causing pallor, jaundice, and dark tea-colored urine."
      },
      {
        "term": "Mentzer Index",
        "fullExpansion": "MCV / RBC Count Ratio",
        "arabicMeaning": "Ratio distinguishing iron deficiency from thalassemia trait",
        "clinicalNote": "A value < 13 favors thalassemia trait, whereas > 13 favors iron deficiency anemia (IDA)."
      }
    ],
    "stations": {
      "station1": {
        "vitals": [
          {
            "label": "Hb",
            "value": "6.2",
            "unit": "g/dL",
            "status": "critical"
          },
          {
            "label": "HR",
            "value": "146",
            "unit": "bpm",
            "status": "critical"
          },
          {
            "label": "Urine",
            "value": "Dark tea",
            "unit": "Blood+++",
            "status": "critical"
          },
          {
            "label": "Skin",
            "value": "Pallor + Jaundice",
            "unit": "Favism",
            "status": "warning"
          }
        ],
        "patientQuote": "Doctor, my boy ate taameya last night, and this morning his face is white as paper, his eyes are yellow, and his urine looks like dark tea!",
        "decisionQuestion": "What is the immediate urgent management step now (Hb 6.2 g/dL)?",
        "options": [
          "Admit the child + IV hydration to protect the kidneys + arrange slow packed RBC transfusion while stopping all triggers",
          "Prescribe Haemojet iron syrup + Septrin syrup and discharge home for follow-up"
        ],
        "correctIndex": 0,
        "instantFeedback": "100% right! Hb 6.2 g/dL with acute hemolysis demands admission, slow blood transfusion, and prompt IV hydration; iron does not help here and Septrin can trigger fatal hemolysis!",
        "whyPhysiology": "G6PD deficiency strips red blood cells of antioxidant defense against fava beans or Septrin, causing rapid lysis that dumps free hemoglobin into urine and threatens renal tubules."
      },
      "station2": {
        "whatHappens": "G6PD causes sudden acute RBC destruction after oxidative exposure; IDA is slow chronic iron-depletion anemia from tea and poor dietary intake.",
        "commonCauses": [
          "Ingestion of trigger legumes (fava beans/foul, taameya, bessara, lentils) in G6PD",
          "Accidental prescribing of oxidant drugs like Septrin, Macrofuran, ciprofloxacin, or aspirin",
          "In IDA: excessive cow's milk, tea with meals, and low intake of meat and eggs"
        ],
        "redFlags": [
          {
            "text": "Hb < 7 g/dL or severe tachycardia and tachypnea (anemic heart failure)",
            "whyNote": "Requires slow packed RBC transfusion at 10–15 mL/kg over 3–4 hours."
          },
          {
            "text": "Oliguria or very dark/black urine → risk of hemoglobinuric acute kidney injury"
          },
          {
            "text": "Trusting a normal G6PD enzyme assay drawn DURING the acute crisis!",
            "whyNote": "Older deficient cells already lysed, leaving young enzyme-rich reticulocytes temporarily! Repeat after 3 months."
          }
        ]
      },
      "station3": {
        "subtitle": "Tap the hallmark lab finding that confirms acute hemolysis and exposes the acute-phase testing trap",
        "labs": [
          {
            "id": "g6pd-urine",
            "name": "Urinalysis (Dipstick vs. Microscopy)",
            "normalRange": "Blood negative · RBCs 0 - 2",
            "expectedHere": "Dipstick Blood +++ while microscopy shows only 0 - 1 RBCs!",
            "isCritical": true,
            "redFlagReveal": "Hallmark of intravascular hemolysis! The dark urine is NOT intact bleeding RBCs—it is free hemoglobin filtering into the kidneys; start IV hydration STAT to prevent tubular plugging and acute kidney injury!",
            "whyNote": "Elevated LDH, indirect bilirubin, and reticulocytes immediately seal the diagnosis."
          },
          {
            "id": "g6pd-cbc",
            "name": "CBC & Reticulocytes",
            "normalRange": "Hb 11.5 - 14 · Retics 0.5 - 2%",
            "expectedHere": "Acute Hb drop + high Retics · (In IDA: low MCV & high RDW)"
          },
          {
            "id": "g6pd-assay",
            "name": "G6PD Enzyme Assay (Timing)",
            "normalRange": "Within normal reference range",
            "expectedHere": "May be falsely normal during crisis → repeat after 8 - 12 weeks!"
          },
          {
            "id": "g6pd-mentzer",
            "name": "Mentzer Index (MCV ÷ RBCs) for Chronic Anemia",
            "normalRange": "—",
            "expectedHere": "> 13 = IDA · < 13 = suspect Thalassemia Trait"
          }
        ]
      },
      "station4": {
        "erRx": [
          {
            "drug": "IV Hydration (Normal Saline / Dextrose-Saline)",
            "dose": "Protect the kidneys and maintain brisk urine output to flush free hemoglobin",
            "egpPrice": "~20–30 EGP / bottle",
            "whyNote": "Maintaining good urine output is the top safeguard against acute kidney injury during hemolysis."
          },
          {
            "drug": "Packed RBC Transfusion (if Hb < 7 or unstable) + Folic Acid",
            "dose": "10–15 mL/kg slowly over 3–4 hours under observation (NO iron!)",
            "egpPrice": "Nominal fee / free for children at public hospital blood banks"
          }
        ],
        "homeRx": [
          {
            "drug": "G6PD: Permanent Avoidance List + Folic Acid 1 mg",
            "dose": "Avoid fava beans, taameya, lentils + avoid Septrin, Macrofuran, ciprofloxacin, and aspirin",
            "egpPrice": "Folic Acid ~15–25 EGP"
          },
          {
            "drug": "Iron Deficiency (IDA ONLY!): Haemojet / Feroglobin syrup or drops",
            "dose": "3–6 mg/kg/day elemental iron (with vitamin C, 2 h away from tea/milk × 3 months after Hb normalizes)",
            "egpPrice": "Haemojet ~45 EGP · Feroglobin ~110 EGP · Primary health unit iron: free",
            "whyNote": "Stopping iron before refilling ferritin stores causes rapid anemia relapse."
          }
        ],
        "neverDo": [
          {
            "text": "NEVER prescribe Septrin, Macrofuran, or ciprofloxacin to a child with G6PD or a history of tea-colored urine!"
          },
          {
            "text": "NEVER give iron supplements to a child with G6PD deficiency or thalassemia trait."
          },
          {
            "text": "NEVER rule out favism based on a normal enzyme assay drawn during an acute hemolytic crisis!"
          }
        ]
      },
      "goldenRule": "Tea-colored urine + jaundice after fava beans = G6PD → NO Septrin, NO iron → repeat enzyme assay at 3 months."
    },
    "extraQuestion4": {
      "id": "g6pd-q4",
      "stem": "The mother of a 4-year-old with known G6PD deficiency calls asking what fever medication is safe for a common cold right now.",
      "options": [
        "Aspirin tablets or Septrin syrup",
        "Weight-based Cetal (paracetamol) + tepid compresses and fluids, strictly avoiding sulfas, quinolones, and aspirin",
        "Double-dose vitamin K injection",
        "Prophylactic nitrofurantoin syrup"
      ],
      "correctIndex": 1,
      "explanation": "Paracetamol at standard therapeutic doses (15 mg/kg) is completely safe in G6PD deficiency, unlike aspirin, sulfonamides, and nitrofurantoin.",
      "deepExplanation": "Keeping a saved G6PD avoidance list on the parents' phone protects the child from unsafe prescriptions for life."
    }
  },
  "seed-surg-intestinal-obstruction": {
    "title": "Acute Intestinal Obstruction",
    "summary": "The clinical tetrad, mandatory hernial orifice exam, NPO + NGT + IV fluid resuscitation, and red flags for urgent strangulation surgery!",
    "cards": [
      {
        "id": "scenario",
        "title": "Surgical ER Presentation Scenario",
        "subtitle": "Card 1 of 4",
        "content": "A 52-year-old man presents with severe waves of colicky abdominal pain, recurrent vomiting progressing from food contents to yellow-green bilious fluid, worsening abdominal distension, and complete inability to pass stool or flatus for 2 days (absolute constipation). A 10-year-old appendectomy scar is visible on his abdomen.",
        "bullets": [
          "The classic tetrad of bowel obstruction: Pain + Vomiting + Abdominal Distension + Absolute Constipation.",
          "#1 cause of small bowel obstruction: postoperative adhesions → followed by strangulated hernia!",
          "#1 cause of large bowel obstruction (elderly): colorectal cancer or sigmoid volvulus!"
        ],
        "pearl": "NEVER discharge or finish evaluating a bowel obstruction patient in the ER without examining ALL hernial orifices (inguinal and femoral)!"
      },
      {
        "id": "red_flags",
        "title": "Red Flags (Strangulation = Immediate OR Now)",
        "subtitle": "Card 2 of 4",
        "content": "Simple adhesive obstruction may start conservatively, but progression to strangulation and bowel ischemia mandates immediate emergency laparotomy:",
        "bullets": [
          "Pain shifting from intermittent colic to constant severe unremitting pain + rebound tenderness and guarding/rigidity.",
          "Fever (> 38°C), persistent tachycardia unresponsive to IV fluids, or hypotension.",
          "A tense, exquisitely tender, irreducible inguinal, femoral, or umbilical hernia.",
          "Leukocytosis with left shift + elevated lactate on blood gas, or free air under the diaphragm on erect X-ray (perforation)!"
        ],
        "pearl": "In a strangulated hernia, NEVER attempt forceful reduction (forceful taxis) after hours of swelling, erythema, or severe tenderness—you risk pushing gangrenous bowel back into the peritoneal cavity!"
      },
      {
        "id": "labs",
        "title": "Required Imaging & Labs",
        "subtitle": "Card 3 of 4",
        "content": "Rapid resuscitation for either surgery or conservative management starts in the ER with targeted imaging and labs:",
        "bullets": [
          "Erect & Supine Abdominal X-ray + Erect CXR: multiple air-fluid levels (central stepladder pattern in small bowel vs. dilated peripheral frame in large bowel), and most urgently free air under the diaphragm!",
          "Abdominal/pelvic ultrasound (or CT abdomen with IV contrast once stable to pinpoint the transition point, etiology, and signs of bowel ischemia).",
          "CBC + KFT + electrolytes (Na, K—vomiting causes hypokalemia and hypochloremic metabolic alkalosis!) + VBG lactate + blood group & cross-match.",
          "Digital rectal examination (PR exam): is the rectum empty, or does it contain impacted hard stool, a mass, or blood?"
        ],
        "pearl": "Remember the rule: in high small bowel obstruction, vomiting is profuse/early and distension is mild; in large bowel obstruction, distension is massive, obstipation is early, and vomiting is late!"
      },
      {
        "id": "treatment",
        "title": "Treatment Plan (Egyptian Trade Names)",
        "subtitle": "Card 4 of 4",
        "content": "\"Drip & Suck\" resuscitation + electrolyte correction + surgical decision with the surgery resident:",
        "bullets": [
          "1) Strict NPO: Absolutely no food, water, or oral laxatives!",
          "2) Gastric Decompression: Insert a large-bore Ryle nasogastric tube (16–18 Fr) connected to an open drainage bag, charting daily output volume and color.",
          "3) IV Fluid & Electrolyte Resuscitation: Infuse 1 L Normal Saline or Ringer's Lactate to replace third-spaced fluid + KCl replacement ONLY after confirming urine output + Foley catheter to track output (target ≥ 0.5 mL/kg/hr).",
          "4) IV Antibiotics & Measured Analgesia: Ceftriaxone (Xone 1 g) + Metronidazole (Flagyl 500 mg IV), especially if strangulation or surgery is anticipated + Perfalgan IV for pain without masking peritonitis—followed by urgent operative exploration for strangulated hernia or ischemic signs!"
        ],
        "pearl": "NEVER prescribe laxatives, strong antispasmodics like Buscopan, or enemas before excluding mechanical obstruction and strangulation—they can worsen perforation or mask clinical deterioration!"
      }
    ],
    "questions": [
      {
        "id": "io-q1",
        "stem": "A 60-year-old man arrives in the ER with worsening abdominal pain for 2 days, marked distension, obstipation, and vomiting. On exam, you find a firm, exquisitely tender, irreducible lump in the right groin. What is your first decision and action?",
        "options": [
          "Forcefully squeeze the hernia back inside under strong analgesia and discharge him",
          "Diagnose obstructed/strangulated inguinal hernia: NPO + IV access & fluids + NGT + Xone/Flagyl IV and call surgery for immediate OR",
          "Give an ER enema and discharge him",
          "Start oral bowel-prep laxatives for colonoscopy"
        ],
        "correctIndex": 1,
        "explanation": "An irreducible, painful inguinal hernia with bowel obstruction signals imminent strangulation; forceful taxis is dangerous and immediate operative preparation is the only definitive solution.",
        "deepExplanation": "Always examine the inguinal, femoral, and anterior abdominal regions plus old surgical scars—they reveal the etiology within seconds."
      },
      {
        "id": "io-q2",
        "stem": "An erect abdominal X-ray in a patient with profuse vomiting, colic, and a prior surgical scar shows > 4 central air-fluid levels without peritoneal signs. Alongside IV fluids, what is the immediate management?",
        "options": [
          "Have him drink 2 liters of water to flush the blockage",
          "NPO + Ryle NGT decompression + IV fluid and electrolyte replacement (Normal Saline/KCl) + surgical consult for close monitoring or exploration",
          "Voltaren injection and discharge home",
          "Oral Duphalac laxative syrup"
        ],
        "correctIndex": 1,
        "explanation": "Uncomplicated adhesive small bowel obstruction without strangulation starts with Drip & Suck (NPO + NGT + IVF/K+) under close surgical observation; failure to resolve within 48 hours or any deterioration mandates surgery.",
        "deepExplanation": "Persistent vomiting depletes water, chloride, and potassium; leaving hypokalemia uncorrected worsens accompanying bowel ileus!"
      },
      {
        "id": "io-q3",
        "stem": "An elderly patient admitted for conservative management of bowel obstruction suddenly develops constant severe pain instead of intermittent colic after 6 hours, temp rises to 38.5°C, HR climbs to 128 bpm, and abdominal guarding appears. What does this shift signify?",
        "options": [
          "Improving bowel motility and resolution of the obstruction",
          "Bowel strangulation and ischemia/gangrene requiring immediate call to surgery for emergency OR",
          "Expected irritation from the Ryle tube",
          "Simple need for an antacid"
        ],
        "correctIndex": 1,
        "explanation": "Transition from colicky to constant severe pain + fever + tachycardia + peritoneal signs denotes bowel strangulation/necrosis—an immediate surgical emergency!",
        "deepExplanation": "Every hour saved here can mean preserving viable bowel versus requiring extensive bowel resection."
      }
    ],
    "stages": {
      "stage2": {
        "stage": 2,
        "title": "Most Common ER Mistakes",
        "subtitle": "Stage 2 — Day 1 Review",
        "dayLabel": "Day 1",
        "highlights": [
          "Giving heavy analgesics and an enema before excluding mechanical obstruction and examining the groins!",
          "Skipping the digital rectal exam (PR) and missing a low rectal tumor or simple fecal impaction in a bedridden elder!",
          "Allowing an obstructed patient to sip fluids orally after IV access—every drop increases bowel distension, vomiting, and perforation risk."
        ],
        "clinicalBody": "In bedridden elderly patients, complete obstruction is sometimes caused by rock-hard rectal fecal impaction—diagnosed in seconds with one gloved finger on PR exam and solved without a scalpel!",
        "question": {
          "id": "io-s2-q",
          "stem": "A 78-year-old woman bedridden since an old stroke presents with abdominal distension and constipation for 5 days. Before ordering an expensive CT scan, which simple bedside exam can immediately uncover the simplest cause?",
          "options": [
            "Fundoscopic eye exam",
            "Digital rectal examination (PR exam) to check for fecal impaction or a low rectal mass",
            "Audiometry test",
            "Gait assessment"
          ],
          "correctIndex": 1,
          "explanation": "Severe rectal fecal impaction is very common in immobile elderly patients, immediately detected on PR exam, and managed with gentle manual disimpaction and safe enemas once perforation is excluded.",
          "deepExplanation": "Even if a low rectal carcinoma is the culprit, a careful PR exam will frequently palpate it directly."
        }
      },
      "stage3": {
        "stage": 3,
        "title": "Differential Diagnosis (DDx) & Clinical Twist",
        "subtitle": "Stage 3 — Day 3 Review",
        "dayLabel": "Day 3",
        "highlights": [
          "Paralytic Ileus (functional adynamic bowel): distended abdomen without severe colic + completely silent bowel sounds! Triggers: post-op state, severe hypokalemia, pneumonia, or sepsis → treat the cause and potassium, NOT with a scalpel!",
          "Sigmoid Volvulus: elderly patient with massive balloon-like abdominal distension + classic \"coffee bean sign\" on X-ray → urgent endoscopic/rectal tube decompression before perforation.",
          "Acute Mesenteric Ischemia: cardiac/AF patient screaming in agonizing abdominal pain while the abdomen still feels deceptively soft early on (\"pain out of proportion to physical exam\")!"
        ],
        "clinicalBody": "Golden surgical rule: any patient over 65 with AF screaming from excruciating abdominal pain whose belly still feels soft under your hand has Acute Mesenteric Ischemia until proven otherwise by CT angiography!",
        "question": {
          "id": "io-s3-q",
          "stem": "An elderly inpatient 3 days post-orthopedic surgery develops abdominal distension. X-ray shows diffuse gas throughout both small and large bowel, bowel sounds are completely absent, and K+ is 2.6 mEq/L. What is the most likely diagnosis?",
          "options": [
            "Strangulated inguinal hernia",
            "Paralytic ileus caused by surgery and severe hypokalemia—managed conservatively with K+ repletion and bowel rest",
            "Sigmoid volvulus",
            "Acute appendicitis"
          ],
          "correctIndex": 1,
          "explanation": "Recent surgery and hypokalemia are classic triggers of paralytic ileus; absent bowel sounds (unlike early tinkling hyperactive sounds in mechanical obstruction) and gas throughout colon and rectum confirm it.",
          "deepExplanation": "Correcting potassium, treating underlying causes, and maintaining NPO/NGT if needed restore motility spontaneously without surgery."
        }
      },
      "stage4": {
        "stage": 4,
        "title": "Cost-Effective Alternatives & Complications",
        "subtitle": "Stage 4 — Day 7 Review",
        "dayLabel": "Day 7",
        "highlights": [
          "Standard cost-effective Egyptian hospital prep: Normal Saline/Ringer's Lactate with Xone + Flagyl (or Cefotax + Flagyl) and an adequately sized Ryle tube (16 Fr or 18 Fr for thick gastric contents).",
          "Complications of delay: severe dehydration → acute kidney injury → bowel perforation and septic shock.",
          "Post-op prevention after adhesiolysis: early ambulation, chewing gum, small frequent meals, and prompt ER return if colic + obstipation recur."
        ],
        "clinicalBody": "Never underestimate fluid sequestered inside the distended bowel lumen (third spacing); a patient can crash into severe hypovolemic shock without losing a single drop of external blood!",
        "question": {
          "id": "io-s4-q",
          "stem": "When resuscitating an acute bowel obstruction patient with continuous NGT suction losses, which fluids and electrolytes must be replaced once urine output is confirmed?",
          "options": [
            "Oral jelly or fruit juice only",
            "Isotonic crystalloids (Normal Saline / Ringer's Lactate) + potassium (KCl) replacement after confirming urine output",
            "Antiemetics alone without IV fluids",
            "Routine platelet transfusion"
          ],
          "correctIndex": 1,
          "explanation": "Gastric and intestinal fluid losses deplete water, sodium, chloride, and potassium; restoring them stabilizes vitals and prepares the patient safely for anesthesia.",
          "deepExplanation": "Never add IV potassium before confirming renal function and active urine output (\"No pee, no K\")!"
        }
      }
    },
    "glossary": [
      {
        "term": "Third Spacing",
        "fullExpansion": "Intraluminal Fluid Sequestration",
        "arabicMeaning": "Trapping of intravascular fluid inside the bowel wall and lumen",
        "clinicalNote": "Causes severe dehydration and hypotension in bowel obstruction even before large-volume external vomiting occurs."
      },
      {
        "term": "Absolute Constipation",
        "fullExpansion": "Obstipation (No Flatus or Stool)",
        "arabicMeaning": "Complete inability to pass either stool or gas",
        "clinicalNote": "The decisive sign of complete mechanical bowel obstruction compared with ordinary functional constipation."
      }
    ],
    "stations": {
      "station1": {
        "vitals": [
          {
            "label": "BP",
            "value": "95/62",
            "unit": "mmHg",
            "status": "warning"
          },
          {
            "label": "HR",
            "value": "116",
            "unit": "bpm",
            "status": "critical"
          },
          {
            "label": "Abdomen",
            "value": "Distended",
            "unit": "Colicky",
            "status": "warning"
          },
          {
            "label": "Hernia?",
            "value": "Examine",
            "unit": "Mandatory",
            "status": "critical"
          }
        ],
        "patientQuote": "Doctor, my belly is bloated and tearing me apart with cramps, I'm throwing up yellow bile, and I haven't passed stool or gas for 2 days!",
        "decisionQuestion": "What is your first hands-on exam and initial ER management bundle?",
        "options": [
          "Inspect all hernial orifices (inguinal & femoral) + strict NPO + Ryle NGT + IV fluids + PR exam",
          "Give oral laxative Duphalac + enema + Buscopan injection to get the bowels moving"
        ],
        "correctIndex": 0,
        "instantFeedback": "Excellent! Drip & Suck plus checking hernial orifices saves bowel from gangrene, whereas laxatives and enemas are disastrous in mechanical obstruction!",
        "whyPhysiology": "Bowel proximal to the blockage balloons with gas and sequestered fluid (third spacing), draining liters from the circulation and triggering hypovolemic shock before Hb even shifts."
      },
      "station2": {
        "whatHappens": "A mechanical blockage halts passage of luminal contents and gas, distending the bowel wall with fluid and risking blood supply cutoff (strangulation) within hours.",
        "commonCauses": [
          "Postoperative surgical adhesions (#1 cause in small bowel)",
          "Strangulated inguinal, femoral, or umbilical hernia (#2 and most urgent!)",
          "Colorectal tumor or sigmoid volvulus in elderly patients (large bowel)"
        ],
        "redFlags": [
          {
            "text": "Firm, tender, erythematous irreducible hernia (Strangulated Hernia)",
            "whyNote": "NEVER forcefully push it back into the abdomen—straight to the operating room!"
          },
          {
            "text": "Colicky pain turning constant and severe + abdominal guarding/rigidity + fever and HR > 120 bpm",
            "whyNote": "Signals onset of bowel gangrene and necrosis (ischemia/perforation)!"
          },
          {
            "text": "In a patient with AF: agonizing abdominal pain despite a soft abdomen → suspect Mesenteric Ischemia"
          }
        ]
      },
      "station3": {
        "subtitle": "Tap the critical imaging and exam finding that forbids waiting and sends the patient straight to OR",
        "labs": [
          {
            "id": "io-xray",
            "name": "Erect & Supine Abdominal X-ray + Erect CXR",
            "normalRange": "No multiple air-fluid levels or free air",
            "expectedHere": "Multiple air-fluid levels (or free air under the diaphragm!)",
            "isCritical": true,
            "redFlagReveal": "If you see free air under the diaphragm (pneumoperitoneum), abdominal rigidity, or an irreducible tender hernia: the bowel has perforated or strangulated! Prep for emergency OR STAT + Xone/Flagyl IV!",
            "whyNote": "In elderly large bowel obstruction from sigmoid volvulus, X-ray shows the classic coffee-bean sign."
          },
          {
            "id": "io-kft",
            "name": "Electrolytes (Na, K+) & KFT",
            "normalRange": "K+ 3.5 - 5.2 · Cr 0.6 - 1.2",
            "expectedHere": "Hypokalemia from vomiting worsens bowel ileus unless replaced after urine output"
          },
          {
            "id": "io-lactate",
            "name": "VBG Lactate & CBC",
            "normalRange": "Lactate < 2.0 · WBC 4 - 11",
            "expectedHere": "Rising lactate and WBC are critical warning markers of strangulation"
          },
          {
            "id": "io-pr",
            "name": "Rectal Exam (PR) + Hernial Orifices",
            "normalRange": "—",
            "expectedHere": "Rule out fecal impaction in elders, low rectal mass, or femoral hernia"
          }
        ]
      },
      "station4": {
        "erRx": [
          {
            "drug": "\"Drip & Suck\": NPO + Ryle NGT 16–18 Fr + Normal Saline/Ringer's",
            "dose": "Vigorous IV fluid replacement + Foley catheter for urine output + KCl once urine output is verified",
            "egpPrice": "Ryle tube ~25 EGP · Drainage bag ~15 EGP · IV fluids ~25 EGP",
            "whyNote": "Decompresses proximal gas and fluid, curbing vomiting and perforation risk."
          },
          {
            "drug": "Xone (Ceftriaxone 1 g) + Flagyl (Metronidazole 500 mg IV)",
            "dose": "IV perioperative/empiric coverage, especially with suspected strangulation or OR prep",
            "egpPrice": "Xone ~65–85 EGP · Flagyl ~25–35 EGP"
          }
        ],
        "homeRx": [
          {
            "drug": "Post-recovery / Post-op: Gradual diet progression & early ambulation",
            "dose": "Warm liquids advancing to soft diet, avoiding heavy tough fiber for the first 2 weeks plus regular walking",
            "egpPrice": "0 EGP"
          },
          {
            "drug": "Return Precautions: Recurrent colic + obstipation + vomiting",
            "dose": "Immediate ER evaluation for patients with recurrent adhesive obstruction",
            "egpPrice": "0 EGP"
          }
        ],
        "neverDo": [
          {
            "text": "NEVER give laxatives or an enema before excluding mechanical obstruction and strangulated hernia!"
          },
          {
            "text": "NEVER attempt forceful reduction (forceful taxis) on a swollen, tender, strangulated hernia!",
            "whyNote": "You may push necrotic gangrenous bowel back into the peritoneal cavity, triggering fatal septic shock."
          },
          {
            "text": "NEVER add KCl to IV fluids before directly confirming adequate urine output."
          }
        ]
      },
      "goldenRule": "Always check hernias and PR → Drip & Suck (NPO + Ryle + IVF) → Constant pain means emergency OR now."
    },
    "extraQuestion4": {
      "id": "io-q4",
      "stem": "A 75-year-old inpatient 4 days after orthopedic surgery has marked abdominal distension without severe colic. X-ray shows gas throughout both small bowel and colon, bowel sounds are completely silent, and K+ is 2.4 mEq/L. What is the diagnosis and treatment?",
      "options": [
        "Strangulated hernia needing emergency surgery",
        "Functional paralytic ileus secondary to surgery and severe hypokalemia → treat conservatively with K+ repletion, IV fluids, and NPO/NGT if needed",
        "Strong stimulant laxatives immediately",
        "Gastric balloon insertion"
      ],
      "correctIndex": 1,
      "explanation": "Absence of colic, silent abdomen on auscultation, diffuse gas reaching the colon/rectum, and K+ 2.4 mEq/L confirm paralytic ileus, which resolves with potassium correction rather than surgery!",
      "deepExplanation": "Remember: for any patient with an adynamic abdomen, review their medication chart (opioids, anticholinergics) and electrolytes."
    }
  },
  "seed-surg-cholecystitis": {
    "title": "Acute Cholecystitis",
    "summary": "Differentiating biliary colic from acute cholecystitis, eliciting Murphy's sign, and recognizing when gallbladder complications turn life-threatening!",
    "cards": [
      {
        "id": "scenario",
        "title": "Clinical Scenario in the Surgical ER",
        "subtitle": "Card 1 of 4",
        "content": "A 42-year-old moderately obese woman with a history of recurrent postprandial colic after fatty meals (previously resolving within an hour) presents with persistent right upper quadrant (RUQ) pain for 14 hours radiating to the right scapula, accompanied by nausea and a fever of 38.4°C.",
        "bullets": [
          "Vitals: Temp 38.4°C, HR 104 bpm, BP 125/80 mmHg; mild jaundice may occasionally be present or entirely absent.",
          "Physical exam: Positive Murphy's sign (abrupt inspiratory arrest due to pain when palpating beneath the right costal margin).",
          "Difference from simple biliary colic: Uncomplicated biliary colic lasts < 6 hours without fever or leukocytosis."
        ],
        "pearl": "Any biliary pain lasting > 6 hours with fever or a positive Murphy's sign is acute cholecystitis—not transient biliary colic!"
      },
      {
        "id": "red_flags",
        "title": "Red Flags & Ascending Cholangitis",
        "subtitle": "Card 2 of 4",
        "content": "Acute cholecystitis can rapidly progress to suppurative biliary tract infection or gallbladder perforation if these warning signs are missed:",
        "bullets": [
          "Charcot triad: Fever with rigors + frank jaundice + RUQ pain → Ascending cholangitis (biliary sepsis)!",
          "Reynolds pentad: Charcot triad + hypotension + altered mental status → Septic shock requiring urgent ERCP!",
          "Diffuse abdominal pain and board-like rigidity (peritonitis) → Suspect gallbladder perforation or empyema.",
          "Emphysematous cholecystitis, particularly in older diabetic men."
        ],
        "pearl": "True jaundice with tea-colored urine alongside gallbladder pain indicates a stone obstructing the common bile duct (CBD stone), not isolated gallbladder disease!"
      },
      {
        "id": "labs",
        "title": "Required Imaging & Laboratory Workup",
        "subtitle": "Card 3 of 4",
        "content": "The first-line and most accurate ER test for suspected gallbladder disease is abdominal ultrasound—not plain X-ray:",
        "bullets": [
          "Abdominal US: Demonstrates an impacted gallstone + gallbladder wall thickening (> 3–4 mm) + pericholecystic fluid + sonographic Murphy's sign.",
          "CBC (leukocytosis) + CRP.",
          "Full liver function panel (ALT, AST, Total/Direct Bilirubin, Alkaline Phosphatase, GGT — Bilirubin > 3 mg/dL and elevated Alk Phos strongly suggest CBD obstruction!).",
          "Serum Amylase / Lipase to rule out acute pancreatitis (small gallstones frequently obstruct the pancreatic duct!) + ECG for epigastric pain, especially in older adults."
        ],
        "pearl": "Never skip Amylase/Lipase and an ECG in epigastric or RUQ pain! Inferior STEMI and acute pancreatitis can perfectly mimic gallbladder pain."
      },
      {
        "id": "treatment",
        "title": "Management Plan & Egyptian Trade Names",
        "subtitle": "Card 4 of 4",
        "content": "Management of acute cholecystitis centers on admission, stabilization, and early laparoscopic cholecystectomy (ideally within 72 hours):",
        "bullets": [
          "1) Strict NPO + IV fluids (Ringer/Saline) to replace vomiting losses and rest the gallbladder.",
          "2) Safe analgesia: NSAIDs such as Diclofenac (Voltaren 75mg IM) or Ketolac 30mg IV (if renal function and gastric mucosa permit) or Perfalgan 1g IV + an antiemetic (Zofran / Primperan).",
          "3) IV antibiotics covering Gram-negatives and anaerobes: Ceftriaxone (Xone 1–2g IV q24h) + Metronidazole (Flagyl 500mg IV q8h), or Unasyn 1.5–3g IV q6h.",
          "4) Surgical consultation: Early laparoscopic cholecystectomy (within the first 72 hours) yields better outcomes and lower overall cost than delayed surgery!"
        ],
        "pearl": "Per current guidelines, an NG tube is unnecessary unless intractable vomiting occurs; most importantly, early laparoscopic surgery within the first 3 days prevents interval complications!"
      }
    ],
    "questions": [
      {
        "id": "chol-q1",
        "stem": "A 45-year-old woman presents with RUQ pain for 14 hours, fever of 38.2°C, nausea, and a positive sonographic Murphy's sign with a 5 mm gallbladder wall and gallstone on US. Total bilirubin is 1.1 mg/dL (normal) and amylase is normal. What is the correct management plan?",
        "options": [
          "Give mint tea with Buscopan and discharge home",
          "Diagnose acute cholecystitis: admit NPO + IV fluids + appropriate analgesia + IV Xone + Flagyl and refer to surgery for early laparoscopic cholecystectomy",
          "Perform immediate coronary stenting",
          "Treat with extracorporeal shockwave lithotripsy"
        ],
        "correctIndex": 1,
        "explanation": "Pain > 6 hours + fever + wall thickness > 4 mm + positive Murphy's sign confirm acute cholecystitis, which requires hospital admission, initial medical stabilization, and early laparoscopic cholecystectomy.",
        "deepExplanation": "Leaving an acutely inflamed gallbladder without IV antibiotics and inpatient surgical care risks progression to empyema or gallbladder perforation."
      },
      {
        "id": "chol-q2",
        "stem": "A patient with known gallstones arrives in the ER with a fever of 39.5°C, severe rigors, frank scleral icterus, RUQ pain, BP 85/55 mmHg, and incoherent speech. What is this emergency and why is it critical?",
        "options": [
          "Simple biliary colic that resolves with analgesia",
          "Ascending cholangitis with septic shock (Reynolds pentad): a life-threatening emergency requiring resuscitation, broad-spectrum IV antibiotics, and urgent biliary decompression via ERCP",
          "Mild gastritis",
          "Gastroesophageal reflux disease"
        ],
        "correctIndex": 1,
        "explanation": "Charcot triad + hypotension + altered mental status = Reynolds pentad (toxic ascending cholangitis), a fatal infection unless the obstructed bile duct is urgently drained alongside fluids and antibiotics.",
        "deepExplanation": "Antibiotics alone are insufficient because pus is trapped behind an obstructing stone; urgent biliary drainage via ERCP or PTBD is mandatory once hemodynamics are stabilized."
      },
      {
        "id": "chol-q3",
        "stem": "A 55-year-old male smoker with diabetes presents with severe epigastric and RUQ pain, no obvious gallstones on US, no fever, and a completely soft abdomen. Which two tests are mandatory before attributing his pain to gallbladder disease or gastritis?",
        "options": [
          "Vitamin D level only",
          "12-lead ECG (+ Troponin) to rule out inferior MI, and serum Amylase/Lipase to rule out acute pancreatitis",
          "Knee X-ray",
          "ESR only"
        ],
        "correctIndex": 1,
        "explanation": "Inferior angina/STEMI and acute pancreatitis both present with epigastric or RUQ pain in the absence of sonographic gallbladder findings!",
        "deepExplanation": "A 50-something diabetic patient with unexplained upper abdominal pain and a soft abdomen mandates an immediate bedside ECG in the ER!"
      }
    ],
    "stages": {
      "stage2": {
        "stage": 2,
        "title": "Most Common ER Pitfalls",
        "subtitle": "Stage 2 — Day 1 Review",
        "dayLabel": "Day 1",
        "highlights": [
          "Discharging a patient with sonographic acute cholecystitis (5 mm wall + fever) just because pain temporarily improved after an analgesic shot → they return 2 days later with gallbladder perforation or pancreatitis!",
          "Failing to check Bilirubin and Alkaline Phosphatase, thereby missing a common bile duct (CBD) stone requiring ERCP prior to or with surgery.",
          "Underestimating RUQ pain in elderly or diabetic patients without ultrasound → gangrenous cholecystitis can develop without a high fever!"
        ],
        "clinicalBody": "While morphine was traditionally avoided due to concerns over Sphincter of Oddi spasm, in modern practice Voltaren or Ketolac (when not contraindicated) or IV Perfalgan provides highly effective, reliable analgesia.",
        "question": {
          "id": "chol-s2-q",
          "stem": "A patient with gallstones receives an analgesic injection in the ER and appears comfortable an hour later, yet her ultrasound showed a 5.5 mm gallbladder wall with pericholecystic fluid and her temperature is 38.3°C. Is discharge on oral analgesics appropriate?",
          "options": [
            "Yes, as long as the pain improved after the injection",
            "No; sonographic signs of acute inflammation and fever mandate admission, IV antibiotics, and surgical evaluation—analgesics mask pain without treating the inflammation",
            "She only needs gastric lavage",
            "Herbal gallbladder remedies are sufficient"
          ],
          "correctIndex": 1,
          "explanation": "Structural gallbladder wall inflammation (thickened wall + pericholecystic fluid) will not resolve with analgesia alone; admission, IV therapy, and cholecystectomy prevent gangrene and perforation.",
          "deepExplanation": "Temporary pain relief after an ER injection frequently tempts patients to leave against medical advice, only to return in septic shock!"
        }
      },
      "stage3": {
        "stage": 3,
        "title": "Differential Diagnosis (DDx) & Clinical Twist",
        "subtitle": "Stage 3 — Day 3 Review",
        "dayLabel": "Day 3",
        "highlights": [
          "Biliary colic: Postprandial RUQ pain resolving in < 6 hours with no fever, normal WBC, and negative Murphy's sign once the attack subsides → refer to surgical outpatient clinic for elective laparoscopy rather than emergent admission (unless attacks recur relentlessly).",
          "Acute pancreatitis: Severe epigastric pain radiating to the back, persistent vomiting, and Amylase/Lipase > 3× the upper limit of normal!",
          "Right lower lobe pneumonia or Fitz-Hugh-Curtis syndrome in women!"
        ],
        "clinicalBody": "Always distinguish uncomplicated biliary colic (< 6 hours, afebrile, US showing stones only with a thin wall < 3 mm) from acute cholecystitis (> 6 hours, wall > 4 mm, pericholecystic fluid, fever/leukocytosis)!",
        "question": {
          "id": "chol-s3-q",
          "stem": "A 36-year-old woman ate a fatty meal, developed RUQ colic lasting 90 minutes, and is now completely pain-free on arrival. Temp is 36.8°C, abdomen is completely soft, and US shows gallstones with a normal 2 mm wall and no pericholecystic fluid. What is the most accurate diagnosis?",
          "options": [
            "Severe acute cholecystitis requiring immediate admission and overnight surgery",
            "Uncomplicated biliary colic; reassure, advise a low-fat diet, and refer to the surgical clinic for elective laparoscopic cholecystectomy",
            "Ascending cholangitis",
            "Acute appendicitis"
          ],
          "correctIndex": 1,
          "explanation": "Pain resolving in < 6 hours without inflammatory signs (afebrile, normal 2 mm wall, no pericholecystic fluid) diagnoses uncomplicated biliary colic rather than acute cholecystitis.",
          "deepExplanation": "Nevertheless, counsel the patient to return immediately to the ER if pain recurs for > 6 hours or if fever or jaundice develops."
        }
      },
      "stage4": {
        "stage": 4,
        "title": "Cost-Effective Options & Complications",
        "subtitle": "Stage 4 — Day 7 Review",
        "dayLabel": "Day 7",
        "highlights": [
          "While awaiting elective laparoscopy for biliary colic or during recovery: strictly avoid fried foods, heavy ghee, egg yolks, and cream, using physician-guided PRN analgesia if needed.",
          "At university and Ministry of Health hospitals (via state-funded care or health insurance): laparoscopic cholecystectomy is available free or at low cost, avoiding the higher costs and morbidity of delayed open surgery.",
          "Warn against unproven 'stone-dissolving' drugs or unknown herbs that can fragment large stones into small pieces capable of migrating into the CBD and triggering pancreatitis!"
        ],
        "clinicalBody": "Multiple small gallstones are often more dangerous than a single large stone because they easily pass into the CBD, causing obstructive jaundice and acute gallstone pancreatitis!",
        "question": {
          "id": "chol-s4-q",
          "stem": "Which explanation best reassures a patient worried about gallbladder removal who asks, 'Can I live without a gallbladder, or can I take medicine to dissolve the stones instead of surgery?'",
          "options": [
            "Surgery is impossible and herbal remedies should be used to dissolve the stones",
            "Bile is produced by the liver, not the gallbladder; symptomatic gallstones are safely and definitively treated with laparoscopic cholecystectomy to prevent jaundice and pancreatitis, with only mild fatty-food restriction during the first few weeks",
            "Removing the gallbladder prevents digesting any food for life",
            "It is better to wait until the gallbladder ruptures before operating"
          ],
          "correctIndex": 1,
          "explanation": "The gallbladder merely stores and concentrates bile; the liver continues secreting bile into the intestine normally, and the vast majority of patients live completely normal lives after recovery.",
          "deepExplanation": "Addressing the fear of 'living without a gallbladder' empowers patients to proceed with safe, timely laparoscopic cholecystectomy."
        }
      }
    },
    "glossary": [
      {
        "term": "Murphy Sign",
        "fullExpansion": "Sonographic / Clinical Murphy's Sign",
        "arabicMeaning": "Positive Murphy's sign on deep RUQ palpation",
        "clinicalNote": "Abrupt inspiratory arrest caused by pain when the inflamed gallbladder contacts the examiner's hand or ultrasound probe."
      },
      {
        "term": "Charcot Triad",
        "fullExpansion": "RUQ Pain + Fever + Jaundice",
        "arabicMeaning": "Classic diagnostic triad of ascending cholangitis",
        "clinicalNote": "Indicates bacterial infection behind an obstructed CBD, requiring urgent IV antibiotics and emergent ERCP decompression."
      }
    ],
    "stations": {
      "station1": {
        "vitals": [
          {
            "label": "Temp",
            "value": "38.4",
            "unit": "°C",
            "status": "warning"
          },
          {
            "label": "HR",
            "value": "104",
            "unit": "bpm",
            "status": "warning"
          },
          {
            "label": "Site",
            "value": "RUQ",
            "unit": "to shoulder",
            "status": "critical"
          },
          {
            "label": "Sign",
            "value": "Murphy+",
            "unit": "positive",
            "status": "warning"
          }
        ],
        "patientQuote": "Doctor, whenever I eat something fatty I get pain under my right ribs that fades in an hour, but this time it's been stuck for 14 hours, I have a fever, and I can't bear the thought of food!",
        "decisionQuestion": "What is the first test to confirm acute inflammation plus the initial ER management step?",
        "options": [
          "Draw CBC, LFTs, and Amylase, order abdominal ultrasound, keep NPO, start IV fluids and IV Xone + Flagyl",
          "Give a Buscopan injection, order a plain abdominal X-ray, and discharge home"
        ],
        "correctIndex": 0,
        "instantFeedback": "Spot on! Pain lasting > 6 hours with fever and Murphy's sign is acute cholecystitis rather than transient colic, and abdominal US is the first-line diagnostic modality.",
        "whyPhysiology": "Cystic duct impaction lasting > 6 hours traps bile, causing wall edema (> 4 mm) and secondary bacterial infection; plain X-ray misses 80–90% of gallstones!"
      },
      "station2": {
        "whatHappens": "Impaction of a gallstone in the gallbladder neck causes venous congestion, wall edema, and bacterial infection that can progress to empyema, perforation, or CBD obstruction.",
        "commonCauses": [
          "Cholesterol gallstones (most common, 90% — especially triggered by fatty meals)",
          "Acalculous cholecystitis in ICU patients or severe systemic infection",
          "Migration of a small stone into the common bile duct (CBD) → obstructive jaundice and cholangitis!"
        ],
        "redFlags": [
          {
            "text": "Charcot triad (RUQ pain + fever with rigors + jaundice) or hypotension (Reynolds pentad)",
            "whyNote": "Ascending cholangitis: lethal suppurative biliary sepsis requiring urgent ERCP and IV antibiotics!"
          },
          {
            "text": "Severe epigastric pain in a smoker or diabetic without gallstones → rule out Inferior MI and pancreatitis"
          },
          {
            "text": "Generalized abdominal rigidity → suspect gallbladder perforation or empyema"
          }
        ]
      },
      "station3": {
        "subtitle": "Tap the critical lab red flag that shifts management from routine cholecystitis to urgent biliary decompression",
        "labs": [
          {
            "id": "chol-us",
            "name": "Abdominal Ultrasound",
            "normalRange": "Wall < 3 mm · no pericholecystic fluid",
            "expectedHere": "Wall > 4 mm + pericholecystic fluid + gallstone + Murphy+"
          },
          {
            "id": "chol-bili",
            "name": "Bilirubin & Alk Phos (Cholestatic Panel)",
            "normalRange": "Total Bilirubin < 1.2 · Normal Alk Phos",
            "expectedHere": "Bilirubin > 3 + frank jaundice + fever & rigors!",
            "isCritical": true,
            "redFlagReveal": "This indicates common bile duct obstruction (CBD stone / ascending cholangitis)! Routine admission alone is not enough—the patient needs urgent biliary decompression via ERCP alongside immediate IV antibiotics before septic shock sets in!",
            "whyNote": "Bilirubin > 2–3 mg/dL with rising Alk Phos/GGT rules out isolated gallbladder wall inflammation."
          },
          {
            "id": "chol-amy",
            "name": "Serum Amylase & Lipase",
            "normalRange": "< 100–160 U/L",
            "expectedHere": "Rule out concomitant gallstone acute pancreatitis (elevation ≥ 3× ULN)"
          },
          {
            "id": "chol-ecg",
            "name": "ECG + Troponin (in epigastric pain & older adults)",
            "normalRange": "Sinus rhythm without ST changes",
            "expectedHere": "Rule out Inferior STEMI mimicking gallbladder pain"
          }
        ]
      },
      "station4": {
        "erRx": [
          {
            "drug": "NPO + Ringer / Saline IV + Xone (1–2g IV) + Flagyl (500mg IV q8h)",
            "dose": "Admission + Gram-negative & anaerobic coverage, then early laparoscopic cholecystectomy within 72 hours",
            "egpPrice": "Xone ~65–85 EGP · Flagyl ~25–35 EGP (or Unasyn)",
            "whyNote": "Early laparoscopic cholecystectomy within the first 3 days lowers readmissions and complications."
          },
          {
            "drug": "Safe analgesia: Voltaren 75mg IM / Ketolac (if kidneys intact) or Perfalgan 1g IV",
            "dose": "With antiemetic (Danset / Zofran, or Primperan in adults only)",
            "egpPrice": "Voltaren ampoule ~18 EGP · Perfalgan ~60 EGP"
          }
        ],
        "homeRx": [
          {
            "drug": "For transient biliary colic (< 6 hrs) awaiting laparoscopy: strict low-fat diet",
            "dose": "Strictly avoid fried foods, ghee, and egg yolks; follow up at surgical clinic to schedule elective laparoscopy",
            "egpPrice": "0 EGP (free or nominal fee at public hospitals / state-funded care)"
          },
          {
            "drug": "Return precautions: fever, scleral icterus, or pain > 6 hours",
            "dose": "Return immediately to the ER without waiting for the clinic appointment",
            "egpPrice": "0 EGP"
          }
        ],
        "neverDo": [
          {
            "text": "Never discharge a patient with sonographic acute cholecystitis just because pain eased after an analgesic shot!"
          },
          {
            "text": "Never forget an ECG and Amylase for epigastric or RUQ pain in older adults and smokers."
          },
          {
            "text": "Never prescribe herbal remedies or stone-dissolving drugs for multiple small stones without surgical review → risk of CBD obstruction."
          }
        ]
      },
      "goldenRule": "Pain > 6 hours + fever + US wall > 4 mm → Acute cholecystitis requiring admission and early laparoscopic cholecystectomy."
    },
    "extraQuestion4": {
      "id": "chol-q4",
      "stem": "A 40-year-old woman presents to the ER with RUQ colic that lasted 2 hours after a fatty meal and completely resolved. US shows gallstones with a normal thin 2 mm wall and no pericholecystic fluid; temp is 36.8°C and labs are normal. What is the most appropriate action?",
      "options": [
        "Admit to the ICU for biliary sepsis",
        "Diagnose uncomplicated biliary colic: reassure, advise a low-fat diet, refer to the surgical clinic for elective laparoscopic cholecystectomy, and provide red-flag return precautions",
        "Give IV antibiotics for two weeks",
        "Perform emergent ERCP tonight"
      ],
      "correctIndex": 1,
      "explanation": "Absence of fever and Murphy's sign, a normal wall < 3 mm, and pain resolution within < 6 hours distinguish uncomplicated biliary colic from acute cholecystitis, allowing planned elective laparoscopy.",
      "deepExplanation": "If pain later recurs for > 6 hours or fever or jaundice appears, she must return to the ER immediately."
    }
  },
  "seed-surg-wounds-tetanus": {
    "title": "Wound Management, Tetanus & Rabies",
    "summary": "Proper Normal Saline irrigation protocol, when to close versus leave wounds open, the tetanus prophylaxis schedule, and animal bite management!",
    "cards": [
      {
        "id": "scenario",
        "title": "Clinical Scenario in the Surgical ER",
        "subtitle": "Card 1 of 4",
        "content": "Two daily surgical ER staples: (1) A laborer presents 4 hours after sustaining a soil-contaminated puncture laceration on his leg from a rusty nail, with no tetanus shot since childhood! (2) A child is bitten on the arm by a stray dog, and his panicked mother asks: 'Will you stitch it up, and where do we get the serum?'",
        "bullets": [
          "Golden rule for dirty and deep wounds: Copious Normal Saline irrigation under adequate pressure is 10× more effective than pouring Betadine inside the wound!",
          "Closure rule for animal bites and delayed wounds (> 12–24 hours): Leave the wound open (do NOT tightly suture!) except selected cosmetic facial wounds after meticulous cleansing and antibiotic coverage.",
          "Neurovascular and tendon examination BEFORE infiltrating local anesthesia or suturing is a non-negotiable rule!"
        ],
        "pearl": "Pouring alcohol, hydrogen peroxide (H2O2), or concentrated Betadine into an open wound is cytotoxic and destroys healthy healing cells! Irrigate inside the wound with warm Normal Saline only!"
      },
      {
        "id": "red_flags",
        "title": "Red Flags in Wounds & Bites",
        "subtitle": "Card 2 of 4",
        "content": "Before placing a single stitch, make sure you do not miss threatened tendons, bones, or rapidly spreading infection:",
        "bullets": [
          "Pulsatile arterial bleeding, distal numbness (nerve injury), or inability to flex/extend a digit (tendon laceration) → immediate hand/vascular surgery referral!",
          "Wound communicating with a joint or exposed bone (open fracture / septic joint risk) → urgent OR washout + IV antibiotics.",
          "Bites to the face, head, or hands from an unknown dog or deep cat bites (very high Pasteurella infection risk!) → strict antibiotic coverage plus Rabies Immune Globulin (RIG) + vaccine.",
          "Pain out of proportion + subcutaneous crepitus → suspect gas gangrene / necrotizing fasciitis!"
        ],
        "pearl": "In hand and finger wounds, use Lidocaine with Adrenaline only with extreme caution; plain Lidocaine is preferred to avoid any ambiguity or digital ischemia!"
      },
      {
        "id": "labs",
        "title": "Patient Assessment & Decision Workup",
        "subtitle": "Card 3 of 4",
        "content": "A rapid bedside checklist guides tetanus prophylaxis, rabies management, and imaging decisions:",
        "bullets": [
          "Time since injury? (Golden period < 6–12 hours, extending up to 24 hours in the highly vascular face.)",
          "Is the wound clean or tetanus-prone (contaminated with soil, rust, feces, bite, burn, or open fracture)?",
          "Immunization history: Has the patient completed ≥ 3 documented tetanus doses, and was the last booster < 5 years or > 10 years ago?",
          "Plain X-ray for broken glass or metal-shard injuries to detect retained foreign bodies or underlying fractures!"
        ],
        "pearl": "A rusty nail in the foot of a worker with unknown tetanus status or > 5 years since their last dose in a dirty wound = Tetanus Toxoid + Tetanus Immune Globulin (TIG) in separate muscles!"
      },
      {
        "id": "treatment",
        "title": "Management Plan & Egyptian Trade Names",
        "subtitle": "Card 4 of 4",
        "content": "Practical step-by-step protocol for wound cleansing, tetanus, and animal bites in Egypt:",
        "bullets": [
          "1) Cleansing & closure: Local anesthesia (Lidocaine) + debridement of devitalized tissue and foreign bodies + copious Normal Saline irrigation (500 mL via wide-bore syringe/catheter pressure) + primary closure for clean timely wounds, or open dressing with daily review for dirty/bite wounds.",
          "2) Golden Tetanus Schedule: (a) Clean wound + ≥ 3 doses: give Tetanus Toxoid only if > 10 years since last dose. (b) Dirty/contaminated wound + ≥ 3 doses: give Tetanus Toxoid only if > 5 years since last dose. (c) Unknown or < 3 doses: clean wound gets Toxoid alone; dirty wound gets BOTH Toxoid + TIG (in two different muscles IM) plus series completion later!",
          "3) Animal Bite (Rabies) Protocol: Immediate continuous washing with running water and soap for 15 minutes → do NOT suture bite wounds (except loose cosmetic facial approximation after RIG infiltration!) → direct immediately to the Fever/Central Hospital Animal Bite Unit for rabies vaccine (Days 0, 3, 7, 14, 28) + RIG infiltrated around Category III wounds (bleeding bites or saliva on broken skin).",
          "4) Prophylactic antibiotics when indicated (bites, dirty, and deep wounds): Amoxicillin/Clavulanate (Augmentin / Hibiotic 1g q12h × 5–7 days, adding Flagyl for heavy contamination); remember that minor clean sutured wounds do NOT require routine antibiotics!"
        ],
        "pearl": "Tetanus Toxoid (vaccine) and TIG (immunoglobulin) MUST be injected into two completely separate muscles (e.g., right and left deltoids) so the immunoglobulin does not neutralize the vaccine!"
      }
    ],
    "questions": [
      {
        "id": "wnd-q1",
        "stem": "A 38-year-old construction worker steps on a mud- and rust-covered nail, sustaining a deep foot puncture wound. He does not recall ever receiving a tetanus shot in his life. What is the correct decision?",
        "options": [
          "Clean with Betadine and rely on Augmentin alone",
          "Irrigate copiously with Normal Saline, cleanse the wound, administer both Tetanus Toxoid and TIG in two separate muscles, and leave the wound open for follow-up",
          "Give Tetanus Toxoid alone and wait 5 years",
          "Suture the wound tightly over the dirt to stop bleeding"
        ],
        "correctIndex": 1,
        "explanation": "A dirty (tetanus-prone) wound with an unknown or < 3-dose immunization history mandates both active vaccine (Toxoid) and immediate passive protection (TIG) at separate sites, while leaving the wound open to drain.",
        "deepExplanation": "Preformed TIG antibodies protect the patient immediately during the first 2 weeks until the body mounts its own antibody response to Tetanus Toxoid!"
      },
      {
        "id": "wnd-q2",
        "stem": "A child is brought to the ER 1 hour after a bleeding dog bite to his forearm. What is the first ER action, and how should closure be handled?",
        "options": [
          "Cauterize the wound with coffee grounds or henna to prevent rabies and suture immediately",
          "Wash continuously with running water and soap for 15 minutes + leave the wound unsutured + refer immediately to the Animal Bite Unit for rabies vaccine and RIG + prescribe prophylactic Augmentin",
          "Perform tight cosmetic closure and discharge with Cetal",
          "Give a Voltaren injection only and send home"
        ],
        "correctIndex": 1,
        "explanation": "Fifteen minutes of running water and soap removes a large proportion of rabies viral inoculum; suturing bite wounds traps bacteria and virus inside, sharply increasing severe infection and rabies risk!",
        "deepExplanation": "Dog and cat bite flora include aerobic and anaerobic pathogens (notably Pasteurella), making Augmentin/Hibiotic the antibiotic of choice."
      },
      {
        "id": "wnd-q3",
        "stem": "Before injecting local anesthetic and cleaning a palmar hand or volar wrist laceration caused by broken glass, which mandatory exam protects you from a clinical and medicolegal disaster?",
        "options": [
          "Asking the patient's blood group only",
          "Testing and documenting neurovascular status (sensation, pulses, capillary refill) and tendon integrity (active movement of each digital joint) BEFORE anesthesia",
          "Ordering a chest X-ray",
          "Closing rapidly now and examining function in one week"
        ],
        "correctIndex": 1,
        "explanation": "Documenting intact sensation and active finger motion before anesthesia immediately uncovers median/ulnar nerve or flexor tendon transection, routing the patient to the OR instead of closing skin over a severed tendon!",
        "deepExplanation": "Lidocaine numbness masks nerve injury! Always test nerves and tendons in front of the patient and document findings in the chart before picking up the anesthetic syringe!"
      }
    ],
    "stages": {
      "stage2": {
        "stage": 2,
        "title": "Most Common ER Pitfalls",
        "subtitle": "Stage 2 — Day 1 Review",
        "dayLabel": "Day 1",
        "highlights": [
          "Pouring hydrogen peroxide (H2O2) or alcohol inside an open wound → destroys healing fibroblasts and delays closure!",
          "Suturing dog/cat bites or delayed contaminated wounds in the ER, or closing a glass laceration without excluding a retained glass shard.",
          "Injecting Tetanus Toxoid and TIG in the same syringe or same muscle → they neutralize each other and lose efficacy!"
        ],
        "clinicalBody": "In Egypt, clinicians frequently face pressure from families applying coffee grounds or traditional ointments, or insisting on suturing a bite 'so it won't leave a scar' — stick to evidence-based care and explain that closure traps pus!",
        "question": {
          "id": "wnd-s2-q",
          "stem": "A patient presents 3 hours after a palmar laceration from a shattered glass cup. Neurovascular and tendon exams are completely intact. What must you do before closing the wound?",
          "options": [
            "Pour alcohol inside the wound and suture quickly",
            "Cleanse and irrigate copiously with Normal Saline, obtain an X-ray if any retained glass shard is suspected, and close only if completely clean",
            "Pack ground coffee into the wound to stop bleeding",
            "Leave tiny glass shards because the body dissolves them"
          ],
          "correctIndex": 1,
          "explanation": "Almost all glass fragments (> 1–2 mm) are radiopaque on plain X-ray; missing a retained piece inside the hand leads to abscess formation, chronic pain, and delayed tendon damage.",
          "deepExplanation": "Most commercial glass shows clearly on standard X-rays, whereas wood or plastic is better detected using bedside ultrasound."
        }
      },
      "stage3": {
        "stage": 3,
        "title": "Differential Diagnosis (DDx) & Clinical Twist",
        "subtitle": "Stage 3 — Day 3 Review",
        "dayLabel": "Day 3",
        "highlights": [
          "Cat bite vs dog bite to the hand: narrow, needle-like cat teeth inoculate Pasteurella deep into tendon sheaths and rapidly infect within 12 hours! Requires early Augmentin and very close follow-up.",
          "Human 'fight bite' (laceration over the MCP knuckle from punching someone's teeth): even more heavily contaminated than dog bites (Eikenella corrodens) → NEVER suture + give Augmentin!",
          "Differentiating simple cellulitis from a fluctuant abscess: an abscess requires incision & drainage (I&D) plus washout—antibiotics alone will not cure trapped pus!"
        ],
        "clinicalBody": "Golden rule of surgery: 'Where there is pus, let it out' — a mature fluctuant abscess is treated by incision and drainage (I&D), not by escalating antibiotic doses!",
        "question": {
          "id": "wnd-s3-q",
          "stem": "A young man presents with a small superficial laceration over his knuckle (MCP joint) after punching someone's teeth in a fight and asks for 3 quick stitches. What is the safest management?",
          "options": [
            "Suture it tightly right away",
            "Recognize this as a high-risk 'fight bite': irrigate copiously, examine the extensor tendon, leave the wound open, start prophylactic Augmentin, and arrange close follow-up/hand surgery review",
            "Cover with an adhesive bandage without washing",
            "Administer rabies serum only"
          ],
          "correctIndex": 1,
          "explanation": "Human oral flora inoculated next to the MCP joint causes devastating septic arthritis or tenosynovitis if sealed shut with sutures!",
          "deepExplanation": "Always examine the wound with the fist clenched (in the exact punching posture) so a retracted extensor tendon laceration isn't missed when the finger is extended!"
        }
      },
      "stage4": {
        "stage": 4,
        "title": "Cost-Effective Options & Complications",
        "subtitle": "Stage 4 — Day 7 Review",
        "dayLabel": "Day 7",
        "highlights": [
          "In Egypt, rabies vaccine, RIG, and tetanus shots are available free of charge at government Fever Hospitals, central hospitals, and Ministry of Health Animal Bite Centers.",
          "Budget-friendly home care after clean suturing: dry sterile dressing change every 48 hours with gentle external Betadine wipe and thorough drying; keep clean and dry for the first 48 hours unless instructed otherwise.",
          "Cost-effective antibiotics for contaminated wounds: Hibiotic / Curam / Megamox (more affordable equivalents of Augmentin with the exact same active ingredients)."
        ],
        "clinicalBody": "Never compromise on same-day referral of any animal-bite victim or unimmunized dirty-wound patient to the nearest Fever Hospital unit — rabies is 100% fatal once symptoms appear, yet 100% preventable with timely Day-0 prophylaxis!",
        "question": {
          "id": "wnd-s4-q",
          "stem": "What is the most accurate and cost-effective discharge advice for a patient whose clean 2-hour-old forearm laceration was just sutured, asking whether he needs antibiotics and expensive daily dressings?",
          "options": [
            "Prescribe three injectable antibiotics for 10 days for prophylaxis",
            "Clean early-closed wounds do not require routine antibiotics; dry sterile dressing care, watching for redness/pus/fever, and timely suture removal (7–10 days for the arm) are sufficient",
            "Open the wound at home every 2 hours and wipe with alcohol",
            "Remove the sutures after 2 days"
          ],
          "correctIndex": 1,
          "explanation": "Prescribing antibiotics for a well-cleaned, early-closed simple laceration increases resistance and cost without proven benefit; clean dry care and infection surveillance are key.",
          "deepExplanation": "Exceptions warranting antibiotics include contaminated wounds, animal/human bites, severe immunosuppression/uncontrolled diabetes, or deep tissue/joint involvement."
        }
      }
    },
    "glossary": [
      {
        "term": "TIG",
        "fullExpansion": "Tetanus Immune Globulin",
        "arabicMeaning": "Preformed passive tetanus antibodies for immediate protection",
        "clinicalNote": "Given in dirty wounds to patients with inadequate immunization (< 3 doses or unknown) in a separate muscle from Tetanus Toxoid."
      },
      {
        "term": "Fight Bite",
        "fullExpansion": "Clenched-Fist Human Bite Injury",
        "arabicMeaning": "Knuckle laceration from striking another person's teeth",
        "clinicalNote": "Must be left open with copious irrigation and Augmentin coverage due to virulent oral flora and proximity to the MCP joint."
      }
    ],
    "stations": {
      "station1": {
        "vitals": [
          {
            "label": "Wound",
            "value": "Nail/Soil",
            "unit": "dirty",
            "status": "warning"
          },
          {
            "label": "Age",
            "value": "4",
            "unit": "hrs",
            "status": "normal"
          },
          {
            "label": "Tetanus",
            "value": "Unknown",
            "unit": "history",
            "status": "critical"
          },
          {
            "label": "NV Exam",
            "value": "Intact",
            "unit": "tendons",
            "status": "normal"
          }
        ],
        "patientQuote": "Doctor, I stepped on a rusty muddy nail 4 hours ago, and I honestly can't remember ever getting a tetanus shot as an adult!",
        "decisionQuestion": "What is the single best initial approach to this soil-contaminated wound and tetanus prophylaxis?",
        "options": [
          "Copious Normal Saline irrigation + leave wound open + give Tetanus Toxoid and TIG in two separate muscles",
          "Pour alcohol and Betadine inside the wound and suture it tightly without tetanus immunoglobulin"
        ],
        "correctIndex": 0,
        "instantFeedback": "Well done! Pressurized Normal Saline flushes bacteria without injuring tissue, whereas depriving a soil-contaminated wound of TIG and Toxoid risks lethal tetanus!",
        "whyPhysiology": "Tightly closing a wound over soil and devitalized tissue creates an ideal anaerobic pocket for Clostridium tetani; active toxoid takes ~2 weeks to build immunity, so immediate TIG is mandatory."
      },
      "station2": {
        "whatHappens": "Safe wound management relies on four pillars: pre-anesthesia neurovascular/tendon exam + copious water/Saline decontamination + open-vs-closed decision + tetanus or rabies coverage.",
        "commonCauses": [
          "Glass and knife lacerations (easily sever tendons and nerves beneath a tiny skin cut!)",
          "Nail punctures, soil-contaminated wounds, and road traffic injuries (tetanus risk)",
          "Dog, cat, and animal bites (rabies and Pasteurella infection risk)"
        ],
        "redFlags": [
          {
            "text": "Loss of tendon motion, digital numbness, or pulsatile arterial bleeding",
            "whyNote": "Check nerves and tendons BEFORE Lidocaine! Local anesthetic completely masks nerve injury!"
          },
          {
            "text": "Dog, cat, or human bite over a hand knuckle (Fight Bite)",
            "whyNote": "Never suture bite wounds (except loose facial approximation after RIG)! Start Augmentin immediately."
          },
          {
            "text": "Pain out of proportion + subcutaneous crepitus (Gas Gangrene)"
          }
        ]
      },
      "station3": {
        "subtitle": "Tap the critical rule in the tetanus and animal-bite protocol to avoid a life-threatening mistake",
        "labs": [
          {
            "id": "wnd-tetanus",
            "name": "Tetanus Prophylaxis Rule (Clean vs Dirty)",
            "normalRange": "≥ 3 doses + last booster < 5 yrs (for dirty wounds)",
            "expectedHere": "Unknown or < 3 doses + dirty wound = BOTH Toxoid + TIG!",
            "isCritical": true,
            "redFlagReveal": "Critical alert: In a dirty nail/soil wound with unknown immunization (< 3 doses), give BOTH Tetanus Toxoid and Tetanus Immunoglobulin (TIG) in two completely separate muscles! Never mix them in one syringe or inject into the same arm!",
            "whyNote": "For a completely clean wound, only Toxoid is needed if > 10 years have elapsed or history is unknown (no TIG)."
          },
          {
            "id": "wnd-nv",
            "name": "Pre-Anesthesia Neurovascular & Tendon Exam",
            "normalRange": "Full active joint motion & intact 2-point discrimination",
            "expectedHere": "Mandatory documentation before any Lidocaine injection"
          },
          {
            "id": "wnd-xray",
            "name": "Plain X-ray (Glass & Metal-Shard Wounds)",
            "normalRange": "Soft tissues free of retained foreign bodies",
            "expectedHere": "Most glass (> 1–2 mm) is radiopaque on standard X-ray"
          },
          {
            "id": "wnd-rabies",
            "name": "Dog / Cat Bite Rabies Protocol",
            "normalRange": "—",
            "expectedHere": "Running water & soap 15 min + no suturing + rabies vaccine & RIG at Fever Hospital"
          }
        ]
      },
      "station4": {
        "erRx": [
          {
            "drug": "Copious Normal Saline 0.9% irrigation + Lidocaine Plain",
            "dose": "Pressurized 50 mL syringe irrigation + foreign-body removal; avoid Adrenaline in digits",
            "egpPrice": "Saline bottle ~20–30 EGP · Lidocaine ampoule ~12 EGP",
            "whyNote": "Never pour H2O2 or alcohol inside an open wound as it kills repairing cells."
          },
          {
            "drug": "Tetanus Toxoid + TIG (in two separate muscles)",
            "dose": "Follow clean/dirty schedule; for dog bites refer immediately to the Fever Hospital Animal Bite Unit",
            "egpPrice": "Available free or at nominal cost at ER & Fever Hospitals"
          },
          {
            "drug": "For bites & dirty wounds only: Augmentin / Hibiotic 1g",
            "dose": "q12h × 5–7 days (early-closed clean wounds do NOT need routine antibiotics!)",
            "egpPrice": "Augmentin ~125 EGP · Hibiotic / Curam budget ~85–110 EGP"
          }
        ],
        "homeRx": [
          {
            "drug": "Dry sterile dressing q48h + Cetal / Brufen for pain",
            "dose": "Keep wound clean and dry for the first 48 hours",
            "egpPrice": "Gauze & tape ~25–40 EGP · Cetal ~25 EGP"
          },
          {
            "drug": "Approximate suture removal timelines",
            "dose": "Face 4–5 days · Abdomen/Arm 7–10 days · Leg/Back 10–14 days",
            "egpPrice": "0 EGP"
          }
        ],
        "neverDo": [
          {
            "text": "Never suture a dog bite, cat bite, abscess, or delayed contaminated wound!"
          },
          {
            "text": "Never inject TIG and Tetanus Toxoid in the same syringe or same muscle."
          },
          {
            "text": "Never pour alcohol or hydrogen peroxide into an open wound or pack it with coffee grounds!"
          }
        ]
      },
      "goldenRule": "Check nerves & tendons first → Irrigate with Saline only → Never suture bites → Inject Toxoid & TIG in separate muscles."
    },
    "extraQuestion4": {
      "id": "wnd-q4",
      "stem": "A university student presents 1 hour after a clean 2 cm forehead laceration from bumping into a wardrobe at home. He completed all childhood vaccines and received a school tetanus booster 6 years ago. After Saline irrigation and cosmetic closure, does he need tetanus prophylaxis now?",
      "options": [
        "Yes, give both Toxoid + TIG immediately",
        "No tetanus shot is needed now: for a clean wound in a patient with ≥ 3 prior doses, a booster Toxoid is only given if > 10 years have passed since the last dose",
        "Yes, give 5 doses of rabies serum",
        "Leave the clean forehead wound open without suturing"
      ],
      "correctIndex": 1,
      "explanation": "Memorize the cutoff intervals: 10 years for clean wounds and 5 years for dirty wounds; since this wound is clean and his booster was 6 years ago, he is protected.",
      "deepExplanation": "Had the wound been soil-contaminated with 6 years elapsed (> 5 years), a single booster dose of Toxoid alone (without TIG) would suffice because he completed ≥ 3 primary doses."
    }
  },
  "seed-obgyn-pph": {
    "title": "Postpartum Hemorrhage (PPH)",
    "summary": "Rapid resuscitation of the fastest OB/GYN killer: the 4 T's rule, uterine massage, Syntocinon, Methergine, and Cyclokapron!",
    "cards": [
      {
        "id": "scenario",
        "title": "Clinical Scenario in the OB/GYN Delivery Suite",
        "subtitle": "Card 1 of 4",
        "content": "A 29-year-old woman (para 4) delivered vaginally 20 minutes ago when the nurse calls out urgently: 'Doctor, she's bleeding heavily, soaking the bed, and her blood pressure is dropping!' On abdominal palpation, the uterus is large, soft, and boggy above the umbilicus (boggy atonic uterus).",
        "bullets": [
          "Definition: Blood loss > 500 mL after vaginal delivery or > 1000 mL after cesarean section (or any volume causing hemodynamic instability!).",
          "Leading cause in 70–80% of cases: Uterine atony (Tone)!",
          "Classic 4 T's mnemonic for etiology: Tone (atony), Tissue (retained placenta), Trauma (cervical/vaginal/uterine laceration), Thrombin (coagulopathy)."
        ],
        "pearl": "Do NOT wait for hypotension in a postpartum woman! Young obstetric patients maintain normal BP until they have lost ~30% of blood volume—the earliest true alarm is tachycardia (HR > 100–110 bpm)!"
      },
      {
        "id": "red_flags",
        "title": "Red Flags & Obstetric Shock",
        "subtitle": "Card 2 of 4",
        "content": "Postpartum hemorrhage kills faster than almost any other obstetric emergency unless you immediately activate the hemorrhage code and summon the OB/GYN resident and specialist:",
        "bullets": [
          "HR > 110 bpm or BP < 90/60 mmHg with pallor, diaphoresis, and tachypnea (Shock Index = HR/SBP ≥ 1.0 is a critical red alert!).",
          "A firmly contracted, rock-hard uterus despite brisk bright-red vaginal bleeding → inspect immediately for Trauma (cervical or vaginal wall laceration, or uterine rupture)!",
          "Non-clotting blood or oozing from IV cannula sites → progression into DIC (Thrombin)!",
          "Lifesaving habit: Always inspect the delivered placenta for intact cotyledons with no missing lobe."
        ],
        "pearl": "If the uterus contracts hard like a stone yet bleeding continues, take your hand off the abdomen and inspect the cervix and vagina immediately with good lighting and a speculum!"
      },
      {
        "id": "labs",
        "title": "Urgent Labs & Resuscitation Prep",
        "subtitle": "Card 3 of 4",
        "content": "Call the obstetric emergency immediately and draw blood tubes while establishing two wide-bore IV lines (16G or 18G):",
        "bullets": [
          "Type & cross-match and reserve 2–4 units of Packed RBCs + Fresh Frozen Plasma immediately from the blood bank!",
          "CBC + Platelets + Fibrinogen + PT/PTT (to exclude DIC) + KFT/LFTs.",
          "Empty the bladder immediately with a Foley catheter: a distended bladder physically prevents uterine contraction (causing atony and bleeding) and enables accurate urine output monitoring!",
          "Bedside ultrasound (once rapid initial measures are underway) to verify an empty uterine cavity free of retained placental tissue or trapped clots."
        ],
        "pearl": "One of the simplest yet most overlooked lifesaving moves in the delivery suite: inserting a Foley catheter to empty the bladder! Often the uterus firms up within a minute!"
      },
      {
        "id": "treatment",
        "title": "Management Plan & Egyptian Trade Names",
        "subtitle": "Card 4 of 4",
        "content": "Simultaneous second-by-second actions (call for help + uterine massage + uterotonics + tranexamic acid):",
        "bullets": [
          "1) Bimanual massage & bladder emptying: Immediate bimanual uterine massage to expel clots and stimulate tone + Foley catheter + two 16–18G IV lines with warmed Normal Saline/Ringer Lactate + oxygen.",
          "2) First-line uterotonic (Oxytocin / Syntocinon): 10–40 IU in 1 L Saline/Ringer infused briskly at a controlled rate (or 10 IU IM if IV access is not yet established)—NEVER rapid IV push to avoid severe hypotension!",
          "3) Second-line uterotonics: Methylergometrine (Methergine 0.2mg IM — STRICTLY contraindicated in hypertension or pre-eclampsia!) + Misoprostol (Misotac 800–1000 mcg PR = 4–5 tablets of 200 mcg rectally).",
          "4) Antifibrinolytic lifesaver: Tranexamic Acid (Cyclokapron / Kapron 1g IV slowly over 10 minutes, as early as possible and within 3 hours of birth! Repeat 1g after 30 minutes if bleeding persists). For refractory atony, insert a tamponade balloon (Bakri / Condom-Foley) or transfer immediately to the OR!"
        ],
        "pearl": "Tranexamic acid (Cyclokapron) 1g IV within the first 3 hours was proven globally (WOMAN trial) to cut PPH mortality by one-third!"
      }
    ],
    "questions": [
      {
        "id": "pph-q1",
        "stem": "A woman who delivered vaginally 15 minutes ago is bleeding heavily; abdominal palpation reveals a soft, enlarged uterus at the umbilicus (atonic). She has known pre-eclampsia and her current BP is 155/100 mmHg. Which medication is strictly contraindicated here?",
        "options": [
          "Syntocinon (Oxytocin) IV drip",
          "Methergine (Methylergometrine)",
          "Cyclokapron (Tranexamic acid 1g IV)",
          "Misotac (Misoprostol 800 mcg PR)"
        ],
        "correctIndex": 1,
        "explanation": "Methergine (ergometrine) causes severe vasoconstriction and spikes blood pressure, risking eclamptic seizures or intracranial hemorrhage in pre-eclamptic/hypertensive patients!",
        "deepExplanation": "Safe and effective alternatives in this patient are Syntocinon IV drip + rectal Misotac + IV Cyclokapron + uterine massage and bladder emptying."
      },
      {
        "id": "pph-q2",
        "stem": "A postpartum patient with brisk hemorrhage undergoes uterine massage; the uterus becomes firmly contracted and rock-hard like a ball under your hand, yet bright-red blood continues pouring out vaginally. What is the most likely cause and next step?",
        "options": [
          "It is still mild uterine atony; wait another hour",
          "Likely Trauma (cervical, vaginal, or perineal laceration); inspect the entire genital tract immediately with bright lighting and a speculum and repair the tear",
          "Hypertension alone",
          "Administer Clexane"
        ],
        "correctIndex": 1,
        "explanation": "Ongoing hemorrhage despite a firmly contracted uterus rules out atony as the sole cause and directs immediate evaluation of the other T's—starting with Trauma, followed by Retained tissue or DIC.",
        "deepExplanation": "Speculum examination with strong overhead lighting and gentle suction reveals cervical lacerations within moments."
      },
      {
        "id": "pph-q3",
        "stem": "Based on the global WOMAN trial for PPH management, which inexpensive, safe drug should be administered at 1g IV slowly within the first 3 hours for all causes of PPH?",
        "options": [
          "Vitamin K only",
          "Tranexamic acid (Cyclokapron / Kapron 1g IV), repeating a second 1g dose after 30 minutes if bleeding continues",
          "IV Heparin",
          "IV Lasix"
        ],
        "correctIndex": 1,
        "explanation": "Tranexamic acid inhibits fibrinolysis (stabilizing clots) and is indicated across all PPH etiologies (atony or trauma) within the first 3 hours.",
        "deepExplanation": "Remember to administer it slowly IV over 10 minutes alongside—never instead of—Syntocinon and uterine massage."
      }
    ],
    "stages": {
      "stage2": {
        "stage": 2,
        "title": "Most Common Delivery Suite Pitfalls",
        "subtitle": "Stage 2 — Day 1 Review",
        "dayLabel": "Day 1",
        "highlights": [
          "Pushing a 10 IU Syntocinon ampoule as a rapid IV bolus → triggers precipitous, potentially fatal hypotension! Always infuse in IV fluids or give IM.",
          "Delaying a second wide-bore IV cannula and blood cross-match; a patient can decompensate within 10 minutes while a blue 22G cannula flows far too slowly.",
          "Giving Methergine to a hypertensive patient or forgetting to empty the bladder with a Foley catheter."
        ],
        "clinicalBody": "Ironclad delivery-suite rule: 'Green 18G or gray 16G cannulas, notify the OB/GYN resident, and alert the blood bank the very instant bleeding exceeds normal!'",
        "question": {
          "id": "pph-s2-q",
          "stem": "During vaginal delivery PPH, why is injecting 10 IU of Syntocinon rapidly as an undiluted IV push strictly avoided?",
          "options": [
            "Because it raises blood pressure to 250 mmHg",
            "Because it causes acute peripheral vasodilation, dangerous hypotension, and arrhythmias; it must be infused diluted in IV fluids or given IM",
            "Because it only causes mild nausea",
            "Because it has no effect intravenously"
          ],
          "correctIndex": 1,
          "explanation": "An undiluted rapid IV bolus of oxytocin causes profound vasodilation and sudden cardiovascular collapse, especially during active bleeding or spinal anesthesia!",
          "deepExplanation": "In an urgent setting without IV access or fluids ready, give 10 IU IM safely first, then establish IV access and infusion."
        }
      },
      "stage3": {
        "stage": 3,
        "title": "Differential Diagnosis (DDx) & Clinical Twist",
        "subtitle": "Stage 3 — Day 3 Review",
        "dayLabel": "Day 3",
        "highlights": [
          "Uterine inversion: hemorrhage + profound neurogenic shock out of proportion to visible blood loss + absent abdominal uterine fundus with a fleshy mass filling the vagina! (Treat with immediate manual replacement BEFORE giving uterotonics!)",
          "Secondary PPH (24 hours up to 6–12 weeks postpartum): most often retained placental products or endometritis → antibiotics + evacuation if indicated.",
          "Amniotic fluid embolism or placenta accreta → catastrophic sudden hemorrhage and collapse requiring Massive Transfusion Protocol."
        ],
        "clinicalBody": "If a patient plunges into sudden severe shock and the uterine fundus vanishes from under your hand on the abdomen after forceful cord traction → immediately suspect uterine inversion and do NOT give Syntocinon until it is replaced!",
        "question": {
          "id": "pph-s3-q",
          "stem": "After forceful placental traction, a woman abruptly collapses into shock with BP 70/40 mmHg. On abdominal exam, the uterine fundus is completely absent and a bleeding fleshy mass fills the vagina. What is the first action?",
          "options": [
            "Give high-dose Methergine and Syntocinon immediately",
            "Recognize uterine inversion: withhold uterotonics temporarily and immediately attempt manual uterine replacement upward (Johnson maneuver) alongside rapid fluid/blood resuscitation",
            "Pull the placenta/mass further downward",
            "Discharge home"
          ],
          "correctIndex": 1,
          "explanation": "Giving uterotonics during inversion clamps the cervical ring tightly around the inverted uterus, making reduction impossible! Manually replace the uterus first, then give Syntocinon to hold it in place.",
          "deepExplanation": "This is why unguarded cord traction is strictly forbidden—always use controlled cord traction while counter-supporting the uterus suprapubically!"
        }
      },
      "stage4": {
        "stage": 4,
        "title": "Cost-Effective Options & Complications",
        "subtitle": "Stage 4 — Day 7 Review",
        "dayLabel": "Day 7",
        "highlights": [
          "The world-famous budget lifesaver used widely across Egyptian central hospitals for refractory atony as a bridge to OR: Condom Balloon Tamponade (sterile condom tied onto a Foley catheter) — same principle as an expensive Bakri balloon!",
          "Lowest-cost pre-delivery prevention: correct antenatal anemia with iron and folic acid before the 9th month—a mother entering labor at Hb 11 g/dL tolerates delivery far better than one at Hb 8 g/dL!",
          "Prophylactic Syntocinon at delivery of the anterior shoulder (Active Management of the 3rd Stage) cuts PPH incidence by > 50%."
        ],
        "clinicalBody": "Allowing a pregnant woman to enter labor at Hb 8 g/dL means even a 500 mL blood loss can push her toward transfusion and shock; antenatal anemia correction is the true first line of defense!",
        "question": {
          "id": "pph-s4-q",
          "stem": "At a remote central hospital where commercial Bakri balloons are out of stock and uterine atony persists despite uterotonics, what effective low-cost bridge can be used while arranging transfer or surgery?",
          "options": [
            "Leave the patient untreated",
            "Assemble a Condom Balloon Tamponade (sterile condom tied to a Foley catheter and inflated with Normal Saline inside the uterine cavity to exert internal pressure)",
            "Administer Aspirin 300mg",
            "Pack unsterile gauze inside the abdomen"
          ],
          "correctIndex": 1,
          "explanation": "Condom-Foley balloon tamponade is endorsed by FIGO and WHO for resource-limited settings, effectively tamponading bleeding uterine sinuses at minimal cost.",
          "deepExplanation": "Follow immediately with IV antibiotic coverage and continuous monitoring by the obstetric team."
        }
      }
    },
    "glossary": [
      {
        "term": "4 Ts of PPH",
        "fullExpansion": "Tone, Tissue, Trauma, Thrombin",
        "arabicMeaning": "The four core etiologies of postpartum hemorrhage",
        "clinicalNote": "Tone (uterine atony, 70%), Tissue (retained placenta), Trauma (laceration), Thrombin (coagulopathy)."
      },
      {
        "term": "Shock Index",
        "fullExpansion": "Heart Rate / Systolic BP",
        "arabicMeaning": "Bedside clinical indicator of early hemorrhagic shock",
        "clinicalNote": "Normal is 0.5–0.7; ≥ 0.9–1.0 in a postpartum patient signals early hemorrhagic shock requiring immediate blood prep even before frank hypotension!"
      }
    ],
    "stations": {
      "station1": {
        "vitals": [
          {
            "label": "BP",
            "value": "90/56",
            "unit": "mmHg",
            "status": "warning"
          },
          {
            "label": "HR",
            "value": "118",
            "unit": "bpm",
            "status": "critical"
          },
          {
            "label": "Uterus",
            "value": "Boggy",
            "unit": "above umbilicus",
            "status": "critical"
          },
          {
            "label": "Shock Idx",
            "value": "1.31",
            "unit": "critical!",
            "status": "critical"
          }
        ],
        "patientQuote": "Doctor, she delivered 15 minutes ago and is soaking the entire bed with bright-red blood—her face is pale and her pulse is racing!",
        "decisionQuestion": "The instant your hand feels a soft, boggy (atonic) uterus on her abdomen, what is your simultaneous first response?",
        "options": [
          "Call hemorrhage code + bimanual uterine massage + empty bladder with Foley + two 16–18G IV lines + Syntocinon drip & Cyclokapron 1g IV",
          "Push 10 IU Syntocinon rapidly IV and wait without placing a Foley catheter"
        ],
        "correctIndex": 0,
        "instantFeedback": "Bravo! Massage + bladder emptying + diluted Syntocinon infusion + Cyclokapron within 3 hours save lives, whereas rapid IV push Syntocinon crashes blood pressure!",
        "whyPhysiology": "Contracting myometrial fibers act as 'living ligatures' compressing spiral arteries after placental separation; a full bladder blocks contraction and keeps the uterus boggy and bleeding!"
      },
      "station2": {
        "whatHappens": "Blood loss > 500 mL after vaginal birth or > 1000 mL after cesarean section driven by one of the 4 T's—most commonly uterine atony (Tone, 70%).",
        "commonCauses": [
          "Tone (70%): Uterine atony after prolonged labor, macrosomia, or grand multiparity",
          "Trauma (20%): Cervical or vaginal tear (firm uterus yet continuous bright-red flow!)",
          "Tissue & Thrombin (10%): Retained placental lobe or coagulopathy (DIC)"
        ],
        "redFlags": [
          {
            "text": "Firm, rock-hard contracted uterus despite brisk ongoing bright-red hemorrhage",
            "whyNote": "This is NOT isolated atony! Inspect immediately with bright light and speculum for cervical or vaginal tears!"
          },
          {
            "text": "Shock Index (HR ÷ SBP) ≥ 1.0 even before severe hypotension appears"
          },
          {
            "text": "Absent uterine fundus with a fleshy mass in the vagina after cord traction (Uterine Inversion)"
          }
        ]
      },
      "station3": {
        "subtitle": "Tap the key bedside metric that distinguishes atony from genital-tract trauma and catches shock early",
        "labs": [
          {
            "id": "pph-si",
            "name": "Shock Index (HR ÷ SBP) & Uterine Tone",
            "normalRange": "0.5–0.7 · Firm uterus below umbilicus",
            "expectedHere": "≥ 1.0 (HR exceeds SBP) with boggy uterus — or firm uterus with ongoing flow!",
            "isCritical": true,
            "redFlagReveal": "Never wait for BP to collapse to recognize decompensation! Young postpartum women compensate via tachycardia first; once HR matches or exceeds SBP (e.g., HR 118 / SBP 90), activate blood bank transfusion protocols immediately! And if the uterus is firm yet bleeding continues, inspect for Trauma at once!",
            "whyNote": "Visual blood-loss estimation is notoriously inaccurate; heart rate and Shock Index are far more reliable."
          },
          {
            "id": "pph-cross",
            "name": "Grouping & Cross-match + CBC & Coagulation",
            "normalRange": "Fibrinogen > 200 · INR ~1.0",
            "expectedHere": "Reserve 2–4 units Packed RBCs + rule out consumptive coagulopathy (DIC)"
          },
          {
            "id": "pph-placenta",
            "name": "Placental Inspection & Foley Bladder Emptying",
            "normalRange": "Complete placenta with intact lobes",
            "expectedHere": "Rule out retained lobe and remove bladder obstruction to uterine contraction"
          },
          {
            "id": "pph-us",
            "name": "Bedside US (for persistent hemorrhage)",
            "normalRange": "Empty uterine cavity",
            "expectedHere": "Detect retained clots or placental products"
          }
        ]
      },
      "station4": {
        "erRx": [
          {
            "drug": "Syntocinon (Oxytocin 10–40 IU in 1 L Saline/Ringer)",
            "dose": "Controlled IV infusion (or 10 IU IM if no IV line yet) + bimanual massage & bladder emptying",
            "egpPrice": "~15–25 EGP / ampoule (stocked in every delivery suite)",
            "whyNote": "Never administer as an undiluted rapid IV push due to severe hypotension risk."
          },
          {
            "drug": "Cyclokapron / Kapron (Tranexamic Acid 1g IV)",
            "dose": "1g IV slowly over 10 min within 3 hours of delivery (repeat 1g after 30 min if bleeding persists)",
            "egpPrice": "Kapron ~35–50 EGP / ampoule",
            "whyNote": "Stabilizes clots and cuts PPH mortality by one-third."
          },
          {
            "drug": "Methergine (0.2mg IM — avoid in hypertension!) + Misotac (800–1000 mcg PR)",
            "dose": "Misotac 4–5 tablets rectally + intrauterine tamponade balloon (Bakri or Condom-Foley) if atony persists",
            "egpPrice": "Methergine ~20 EGP · Misotac ~25 EGP"
          }
        ],
        "homeRx": [
          {
            "drug": "Post-hemorrhage anemia recovery (Ferrotron / Ferrosac IV)",
            "dose": "Recheck CBC at 24–48 hours and rebuild iron stores throughout the puerperium",
            "egpPrice": "Ferrotron ~85 EGP · Primary care unit iron free"
          },
          {
            "drug": "Postpartum return precautions",
            "dose": "Return immediately for recurrent heavy bright-red bleeding, fever, or foul-smelling lochia",
            "egpPrice": "0 EGP"
          }
        ],
        "neverDo": [
          {
            "text": "Never give Methergine to a patient with hypertension or pre-eclampsia!"
          },
          {
            "text": "Never push 10 IU of undiluted Syntocinon rapidly IV!"
          },
          {
            "text": "Never skip cervical and vaginal inspection when the uterus is firm yet bleeding continues!"
          }
        ]
      },
      "goldenRule": "Massage + empty bladder → Syntocinon drip + Cyclokapron within 3 hours → Never give Methergine in hypertension."
    },
    "extraQuestion4": {
      "id": "pph-q4",
      "stem": "Ten minutes after a normal vaginal delivery, a patient begins bleeding heavily. On abdominal exam, the uterine fundus is firm, hard, and well-contracted below the umbilicus, and the placenta delivered completely intact. Which 4 T's etiology is most likely?",
      "options": [
        "Uterine atony (Tone)",
        "Trauma (cervical, vaginal, or perineal laceration requiring immediate lighted speculum exam and surgical repair)",
        "Vitamin D deficiency",
        "Insufficient oral water intake during labor"
      ],
      "correctIndex": 1,
      "explanation": "A hard, well-contracted uterus with brisk bright-red bleeding argues against atony (Tone) as the main cause and puts genital-tract Trauma at the top of immediate inspection.",
      "deepExplanation": "Position strong lighting, inspect all vaginal walls and the entire cervix with ring forceps, and suture the tear instead of wasting time massaging an already contracted uterus!"
    }
  },
  "seed-obgyn-ectopic": {
    "title": "Ectopic Pregnancy",
    "summary": "The sacred OB/GYN ER rule: every woman of reproductive age with abdominal pain or bleeding gets a pregnancy test + beta-hCG + TVUS until proven otherwise!",
    "cards": [
      {
        "id": "scenario",
        "title": "Clinical Scenario in the OB/GYN ER",
        "subtitle": "Card 1 of 4",
        "content": "A 26-year-old married woman whose menstrual period is 10 days overdue presents to the ER with acute sharp lower abdominal pain (LIF/RIF), mild dark vaginal spotting, and orthostatic dizziness upon standing.",
        "bullets": [
          "Vitals: BP 94/58 mmHg, HR 116 bpm, facial pallor, and sometimes shoulder-tip pain (diaphragmatic irritation from intraperitoneal blood!).",
          "Sacred ER rule for EVERY woman of childbearing age (15–49 years) with lower abdominal pain, dizziness, or bleeding: perform an immediate pregnancy test (Urine/Serum β-hCG) and NEVER rely on 'I can't be pregnant, I have an IUD!'",
          "If pregnancy does occur despite an IUD, contraceptive failure, or prior ectopic history, the relative probability of an ectopic implantation is significantly higher!"
        ],
        "pearl": "Never exclude ectopic pregnancy just because the patient has an IUD or reports 'bleeding around her period time'! That spotting is typically decidual shedding, not a true menses."
      },
      {
        "id": "red_flags",
        "title": "Red Flags (Ruptured Ectopic = Immediate OR)",
        "subtitle": "Card 2 of 4",
        "content": "A ruptured tubal ectopic causes lethal internal hemorrhage capable of exsanguinating a patient within an hour unless OB/GYN surgery is mobilized immediately:",
        "bullets": [
          "Hypotension (BP < 90/60 mmHg), tachycardia (HR > 110 bpm), or sudden syncope.",
          "Severe abdominal pain with guarding/rigidity (peritonism), distension, or shoulder-tip pain (Kehr sign from blood beneath the diaphragm).",
          "Bedside FAST / pelvic US showing free hemoperitoneum in the pelvis and Morison's pouch alongside a positive pregnancy test!",
          "Rapidly dropping hemoglobin or marked cervical motion tenderness (examine gently!)."
        ],
        "pearl": "Never perform an aggressive bimanual pelvic exam in a stable patient with suspected ectopic pregnancy—excessive pressure can rupture the distended fallopian tube!"
      },
      {
        "id": "labs",
        "title": "Labs & Ultrasound (TVUS + Quantitative β-hCG)",
        "subtitle": "Card 3 of 4",
        "content": "In hemodynamically stable patients, diagnosis integrates the quantitative β-hCG level with high-resolution transvaginal ultrasound:",
        "bullets": [
          "STAT urine pregnancy test + Quantitative Serum β-hCG + Blood Group & Rh (mandatory!) + CBC.",
          "Transvaginal Ultrasound (TVUS): Search for an intrauterine pregnancy (IUP); when β-hCG exceeds the discriminatory zone (1500–2000 mIU/mL, up to 3500 in modern cutoffs) with an empty uterus plus an adnexal mass or free fluid = ectopic pregnancy is highly likely!",
          "In a stable early pregnancy with β-hCG < 1500 and no free fluid: repeat quantitative β-hCG in the SAME lab at 48 hours (a healthy IUP rises by ≥ 50–66% in 48 hours, whereas an ectopic rises slowly, plateaus, or drops!).",
          "Blood Group & Rh: If the mother is Rh-negative, administer Anti-D Immunoglobulin to protect future pregnancies!"
        ],
        "pearl": "Never forget Anti-D Immunoglobulin for an Rh-negative woman after any ectopic pregnancy or miscarriage! Omitting it risks severe hemolytic disease in future fetuses."
      },
      {
        "id": "treatment",
        "title": "Management Plan & Egyptian Trade Names",
        "subtitle": "Card 4 of 4",
        "content": "Management hinges on hemodynamic stability and strict eligibility criteria for surgery versus medical Methotrexate:",
        "bullets": [
          "1) Hemodynamically unstable / ruptured tube (hemoperitoneum): Strict NPO + two 16–18G IV lines + 1 L warmed Normal Saline/Ringer + cross-matched Packed RBCs + immediate OR (Laparoscopy or Emergency Laparotomy for salpingectomy/salpingostomy).",
          "2) Medical Methotrexate (single-dose 50 mg/m² IM): Strictly for carefully selected, completely stable patients with no rupture or free hemorrhage, mass < 3.5 cm without fetal cardiac activity, β-hCG < 5000, normal LFTs/KFT/CBC, and guaranteed compliance with Day 4 and Day 7 follow-up!",
          "3) Expectant management: Rarely chosen for tiny asymptomatic cases with steadily falling β-hCG under direct specialist supervision.",
          "4) Post-Methotrexate counseling: Strictly avoid folic acid/multivitamins, strong NSAIDs, and conception for 3 months after Methotrexate, and return immediately to the ER if severe pain or dizziness occurs!"
        ],
        "pearl": "If a patient cannot reliably return for serial lab checks or lives in a remote village far from emergency care, laparoscopic surgery is far safer than Methotrexate!"
      }
    ],
    "questions": [
      {
        "id": "ect-q1",
        "stem": "A 25-year-old woman arrives in the ER with dizziness and sharp lower abdominal pain for 3 hours. She states she has an IUD and thinks her last period was normal, just 2 days shorter. BP is 88/54 mmHg and HR is 122 bpm. What is the first ER test alongside IV access and ultrasound?",
        "options": [
          "Rule out pregnancy completely because she has an IUD",
          "STAT pregnancy test (Urine/Serum β-hCG) + emergency ultrasound (FAST/TVUS) and blood cross-match for suspected ruptured ectopic pregnancy",
          "Give Buscopan and order a stool analysis",
          "Wait until morning for a contrast X-ray"
        ],
        "correctIndex": 1,
        "explanation": "IUDs are highly effective at preventing pregnancy, but when failure occurs, the proportion of ectopic pregnancies is much higher! Hypotension and pain in a woman of reproductive age demand an immediate pregnancy test and bedside US.",
        "deepExplanation": "OB/GYN emergency motto: 'Every woman of reproductive age with abdominal pain or bleeding is pregnant (and ectopic) until proven otherwise!'"
      },
      {
        "id": "ect-q2",
        "stem": "A completely stable woman in early pregnancy without severe pain or heavy bleeding has a Quantitative β-hCG of 2800 mIU/mL. TVUS shows a completely empty uterine cavity (no IUP), a small right adnexal mass, and a small amount of pelvic fluid. How is this interpreted?",
        "options": [
          "Normal intrauterine pregnancy that will appear next week",
          "Strongly suspicious for ectopic pregnancy since β-hCG exceeds the discriminatory zone with no IUP; refer to the OB/GYN specialist to weigh Methotrexate versus laparoscopy",
          "Early pre-eclampsia",
          "Routine colonic gas distension"
        ],
        "correctIndex": 1,
        "explanation": "When β-hCG exceeds 2000–3500 mIU/mL with an empty uterus on TVUS and an adnexal mass, ectopic pregnancy is the leading diagnosis (barring rare very early multiples or completed miscarriage, resolved by specialist evaluation).",
        "deepExplanation": "Transvaginal US (TVUS) is far more sensitive than transabdominal US in early pregnancy—transabdominal US typically cannot visualize a gestational sac until β-hCG reaches ~6000!"
      },
      {
        "id": "ect-q3",
        "stem": "An O-negative woman is diagnosed and treated for an ectopic pregnancy. Which critical prophylactic injection must be confirmed within 72 hours?",
        "options": [
          "Insulin injection",
          "Anti-D Immunoglobulin (Rhogam) IM to prevent Rh alloimmunization in future pregnancies",
          "Dexamethasone injection",
          "No injection is needed once the pregnancy ends"
        ],
        "correctIndex": 1,
        "explanation": "Every Rh-negative woman who experiences an ectopic pregnancy or miscarriage needs Anti-D to prevent maternal anti-D antibody formation that could cause erythroblastosis fetalis in future pregnancies.",
        "deepExplanation": "In Egypt, the first-trimester dose is typically 50 mcg or the standard available 300 mcg IM preparation depending on emergency unit stock."
      }
    ],
    "stages": {
      "stage2": {
        "stage": 2,
        "title": "Most Common ER Pitfalls",
        "subtitle": "Stage 2 — Day 1 Review",
        "dayLabel": "Day 1",
        "highlights": [
          "Rushing to diagnose 'appendicitis', 'gastroenteritis', or 'IBS' in a young woman without ordering a 20 EGP pregnancy test!",
          "Administering Methotrexate to a stable ectopic patient without verifying CBC, KFT, and LFTs—or without ensuring she can attend Day 4 and Day 7 follow-up visits!",
          "Forgetting post-op Anti-D Immunoglobulin for an Rh-negative woman."
        ],
        "clinicalBody": "You may be covering the surgical ER when a 24-year-old woman arrives with RIF pain and mild vomiting — NEVER label her 'appendicitis' before seeing a negative pregnancy test!",
        "question": {
          "id": "ect-s2-q",
          "stem": "A 24-year-old married woman enters the surgical ER with acute RIF pain suspicious for appendicitis; BP is 100/65 mmHg and HR is 108 bpm. Which 15-second test is mandatory before prepping her for appendectomy?",
          "options": [
            "Vitamin B12 level",
            "STAT pregnancy test plus pelvic ultrasound to rule out ruptured ectopic pregnancy or ovarian torsion",
            "Serum TSH",
            "Shoulder X-ray"
          ],
          "correctIndex": 1,
          "explanation": "Acute RIF pain in a young woman spans appendicitis, ectopic pregnancy, and ovarian cyst rupture/torsion—a rapid pregnancy test is your primary safeguard.",
          "deepExplanation": "Opening the abdomen through a small appendectomy (Gridiron) incision only to discover a bleeding ruptured tubal pregnancy is a notorious surgical pitfall caused by omitting a simple pregnancy test!"
        }
      },
      "stage3": {
        "stage": 3,
        "title": "Differential Diagnosis (DDx) & Clinical Twist",
        "subtitle": "Stage 3 — Day 3 Review",
        "dayLabel": "Day 3",
        "highlights": [
          "PUL (Pregnancy of Unknown Location): Positive pregnancy test, but TVUS shows neither an IUP nor an ectopic mass (could be a very early normal pregnancy < 5 weeks, miscarriage, or early ectopic) → in a stable patient, repeat β-hCG in exactly 48 hours!",
          "Ovarian torsion or hemorrhagic corpus luteum cyst: sudden severe pelvic pain with a negative pregnancy test (or alongside a normal IUP)!",
          "Heterotopic pregnancy: simultaneous intrauterine AND ectopic pregnancy! Extremely rare naturally, but significantly more common after IVF/ICSI or ovulation induction (Clomid)!"
        ],
        "clinicalBody": "When an IVF/ICSI patient has a visible gestational sac inside the uterus yet presents with severe unilateral pain and free pelvic fluid, do NOT rule out ectopic—think Heterotopic Pregnancy!",
        "question": {
          "id": "ect-s3-q",
          "stem": "A completely stable woman with no pain or bleeding has a positive pregnancy test (β-hCG = 620 mIU/mL), and TVUS shows no intrauterine sac, no adnexal mass, and no free fluid. What is the scientifically correct next step?",
          "options": [
            "Take her immediately to the OR for salpingectomy",
            "Diagnose PUL (Pregnancy of Unknown Location): reassure, explain red-flag symptoms, and repeat quantitative β-hCG in 48 hours at the same lab with follow-up TVUS",
            "Administer Methotrexate immediately today",
            "Give a medical abortion pill immediately"
          ],
          "correctIndex": 1,
          "explanation": "At 620 mIU/mL, this may simply be a normal very early IUP too small to appear on TVUS; repeating β-hCG at 48 hours avoids inadvertently terminating a healthy desired pregnancy!",
          "deepExplanation": "A rise exceeding 53–66% over 48 hours generally reassures toward a viable IUP, re-imaged by TVUS once β-hCG surpasses ~1500–2000."
        }
      },
      "stage4": {
        "stage": 4,
        "title": "Cost-Effective Options & Complications",
        "subtitle": "Stage 4 — Day 7 Review",
        "dayLabel": "Day 7",
        "highlights": [
          "Crucial technical & financial tip: Repeat the 48-hour quantitative β-hCG at the EXACT SAME laboratory using the same assay kit, because inter-lab assay variations can distort the doubling trend!",
          "University hospitals and tertiary centers provide both minimally invasive laparoscopy and cost-effective medical Methotrexate when criteria are met.",
          "Emotional counseling: reassure the patient she has NOT lost her future fertility! Even after unilateral salpingectomy, natural conception rates via the remaining tube remain good—emphasize getting an early TVUS at 5–6 weeks in her next pregnancy to confirm intrauterine location."
        ],
        "clinicalBody": "Compassionate psychological support for a woman who abruptly lost a pregnancy matters as much as the surgery; telling her 'Rest assured, your chances of a healthy future pregnancy remain strong and we'll confirm it early by ultrasound at week 5' lifts enormous anxiety.",
        "question": {
          "id": "ect-s4-q",
          "stem": "After a successful right salpingectomy for an ectopic pregnancy, a tearful patient asks at discharge: 'Does this mean I can never have children again, and what is the most important step in my next pregnancy?'",
          "options": [
            "She can never conceive naturally again",
            "Reassure her that natural conception through the remaining healthy tube remains very possible, and advise an early ultrasound at 5–6 weeks as soon as a period is missed and a test turns positive to confirm intrauterine implantation",
            "She must take oral contraceptives for life",
            "No prenatal follow-up is needed until the fourth month next time"
          ],
          "correctIndex": 1,
          "explanation": "The contralateral healthy fallopian tube captures oocytes and allows normal pregnancy, though prior ectopic raises recurrence risk to ~10%—making an early confirmation scan essential for safety.",
          "deepExplanation": "Also diagnose and treat any chronic pelvic inflammatory disease (PID) before attempting the next pregnancy."
        }
      }
    },
    "glossary": [
      {
        "term": "TVUS",
        "fullExpansion": "Transvaginal Ultrasound",
        "arabicMeaning": "High-resolution vaginal pelvic ultrasound",
        "clinicalNote": "Visualizes an early intrauterine gestational sac at β-hCG ~1500–2000 mIU/mL, far earlier and more accurately than transabdominal US."
      },
      {
        "term": "PUL",
        "fullExpansion": "Pregnancy of Unknown Location",
        "arabicMeaning": "Positive pregnancy test with no visible sac on TVUS yet",
        "clinicalNote": "A provisional status resolved in stable patients by repeating quantitative β-hCG after 48 hours."
      }
    ],
    "stations": {
      "station1": {
        "vitals": [
          {
            "label": "BP",
            "value": "88/54",
            "unit": "mmHg",
            "status": "critical"
          },
          {
            "label": "HR",
            "value": "122",
            "unit": "bpm",
            "status": "critical"
          },
          {
            "label": "Pain",
            "value": "Lower Abd",
            "unit": "dizziness",
            "status": "critical"
          },
          {
            "label": "LMP",
            "value": "Delayed",
            "unit": "2 wks",
            "status": "warning"
          }
        ],
        "patientQuote": "Doctor, I have terrible cramps in my lower belly, my shoulder hurts, and I get so dizzy when I stand—but I have an IUD, so I definitely can't be pregnant!",
        "decisionQuestion": "What is the first test to order for any young woman with lower abdominal pain and dizziness despite an IUD?",
        "options": [
          "STAT pregnancy test + FAST/TVUS for pelvic blood + two wide-bore IVs & blood cross-match (Ectopic until proven otherwise!)",
          "Trust that the IUD rules out pregnancy, give an antispasmodic and iron tablets, and discharge home"
        ],
        "correctIndex": 0,
        "instantFeedback": "You just saved her life! An IUD reduces overall pregnancy risk, yet if conception occurs despite it, ectopic likelihood is dramatically higher! A 2-minute pregnancy test and FAST scan prevent lethal internal bleeding.",
        "whyPhysiology": "A ruptured tubal wall pools blood in the peritoneal cavity, irritating the phrenic nerve beneath the diaphragm (Kehr shoulder-tip pain) while causing massive occult hemorrhage before a drop appears externally."
      },
      "station2": {
        "whatHappens": "Implantation of a fertilized ovum outside the uterine cavity (> 95% in the fallopian tube), expanding until it ruptures the narrow tubal wall and triggers fatal internal hemorrhage.",
        "commonCauses": [
          "Prior pelvic inflammatory disease (PID), adhesions, or prior pelvic/cesarean surgeries",
          "History of previous ectopic pregnancy or tubal surgery",
          "IUD failure, progestin-only mini-pills, or assisted reproduction (IVF/ICSI)"
        ],
        "redFlags": [
          {
            "text": "Hypotension + tachycardia + sudden syncope or shoulder-tip pain",
            "whyNote": "Ruptured ectopic + hemoperitoneum → NPO, two wide-bore IVs, blood cross-match, and immediate OR!"
          },
          {
            "text": "β-hCG exceeding 2000 mIU/mL with a completely empty uterine cavity on TVUS"
          },
          {
            "text": "Forceful bimanual vaginal exam in a stable patient → risks rupturing the distended tube in your hands!"
          }
        ]
      },
      "station3": {
        "subtitle": "Tap the decisive diagnostic threshold linking transvaginal ultrasound with quantitative β-hCG",
        "labs": [
          {
            "id": "ect-hcg",
            "name": "Pregnancy Test + Quantitative β-hCG & TVUS",
            "normalRange": "At β-hCG > 1500–2000 an IUP sac should be visible",
            "expectedHere": "Empty uterus (no IUP) at β-hCG ≥ 2000 + free fluid/adnexal mass!",
            "isCritical": true,
            "redFlagReveal": "β-hCG crossing the discriminatory zone (1500–2000 mIU/mL) without an intrauterine sac on TVUS (especially with free fluid) = ectopic pregnancy until proven otherwise! Do NOT wait 48 hours if pain or free fluid is present—call OB/GYN and prep the OR immediately!",
            "whyNote": "If β-hCG < 1500 and the patient is completely stable with no pain or free fluid (PUL), repeat β-hCG in 48 hours at the same lab."
          },
          {
            "id": "ect-rh",
            "name": "Blood Group & Rh + CBC",
            "normalRange": "Stable Hb · Rh +/-",
            "expectedHere": "Cross-match blood if bleeding + administer Anti-D if Rh-negative!"
          },
          {
            "id": "ect-fast",
            "name": "FAST / Pelvic Ultrasound",
            "normalRange": "No free intraperitoneal blood",
            "expectedHere": "Hemoperitoneum in the pelvis or Morison's pouch upon rupture"
          },
          {
            "id": "ect-mtx-labs",
            "name": "LFTs + KFT + CBC (only if candidate for Methotrexate)",
            "normalRange": "Normal hepatic & renal panels",
            "expectedHere": "Methotrexate is contraindicated if liver/kidney labs are abnormal or follow-up is unreliable!"
          }
        ]
      },
      "station4": {
        "erRx": [
          {
            "drug": "Ruptured/Unstable: NPO + two 16–18G IVs + blood cross-match + emergency laparoscopy/laparotomy",
            "dose": "Immediate OR preparation (Laparoscopy / Laparotomy) alongside aggressive fluid/blood resuscitation",
            "egpPrice": "Available at ER and central OB/GYN hospitals"
          },
          {
            "drug": "Strictly selected stable cases: Methotrexate 50 mg/m² IM (under OB/GYN specialist only)",
            "dose": "Strict criteria: stable, mass < 3.5 cm without cardiac activity, β-hCG < 5000, reliable Day 4 & 7 follow-up",
            "egpPrice": "~120–180 EGP (in hospitals)",
            "whyNote": "If she lives in a remote village and cannot guarantee follow-up, laparoscopy is safer."
          },
          {
            "drug": "Anti-D Immunoglobulin (for Rh-negative patients)",
            "dose": "Administer within 72 hours of diagnosis/intervention to protect future pregnancies",
            "egpPrice": "~900–1400 EGP at pharmacies (available free at health insurance, fever, and OB/GYN units!)"
          }
        ],
        "homeRx": [
          {
            "drug": "Post-Methotrexate rules: avoid folic acid & NSAIDs; return immediately for pain",
            "dose": "Avoid conception for 3 months after Methotrexate and monitor β-hCG until negative (zero)",
            "egpPrice": "0 EGP"
          },
          {
            "drug": "Emotional reassurance for future fertility",
            "dose": "Natural pregnancy chances remain excellent via the remaining tube; get an early scan at 5–6 weeks next time",
            "egpPrice": "0 EGP"
          }
        ],
        "neverDo": [
          {
            "text": "Never rule out pregnancy in a young woman with lower abdominal pain even if she swears she has an IUD or vaginal bleeding!"
          },
          {
            "text": "Never perform a rough bimanual vaginal exam in suspected ectopic pregnancy."
          },
          {
            "text": "Never forget Anti-D Immunoglobulin if her blood group is Rh-negative!"
          }
        ]
      },
      "goldenRule": "Any young woman with abdominal pain or dizziness = STAT pregnancy test + US even with an IUD → and never forget Anti-D."
    },
    "extraQuestion4": {
      "id": "ect-q4",
      "stem": "A woman at 6 weeks gestation following ICSI has a confirmed intrauterine gestational sac with cardiac activity on ultrasound, yet presents today with severe right-sided pelvic pain, mild hypotension, and free pelvic fluid. Does a viable intrauterine sac exclude a concurrent ectopic pregnancy?",
      "options": [
        "Yes, it excludes ectopic pregnancy 100% of the time",
        "No! After ICSI/IVF or ovulation induction, heterotopic pregnancy (simultaneous intrauterine and ectopic gestation) can occur and requires urgent surgical pelvic evaluation",
        "The pain is solely from progesterone support",
        "Administer Methotrexate immediately"
      ],
      "correctIndex": 1,
      "explanation": "Following ICSI/IVF and ovarian stimulation, heterotopic pregnancy incidence rises to ~1%; Methotrexate is contraindicated here to preserve the viable intrauterine fetus, so the ectopic tube is treated laparoscopically.",
      "deepExplanation": "Keeping heterotopic pregnancy in mind for IVF/ICSI patients saves both the mother and her intrauterine fetus."
    }
  },
  "seed-obgyn-uti-anemia-preg": {
    "title": "UTI & Anemia in Pregnancy",
    "summary": "Why silent bacteriuria in pregnancy MUST be treated, safe vs contraindicated antibiotics by trimester, and the antenatal iron-correction protocol!",
    "cards": [
      {
        "id": "scenario",
        "title": "Clinical Scenario in the Antenatal OB/GYN Clinic",
        "subtitle": "Card 1 of 4",
        "content": "A pregnant woman at 22 weeks gestation (5th month) attends routine antenatal follow-up reporting mild dysuria and urinary frequency. Her screening urinalysis shows 25–30 pus cells with positive nitrites, and her CBC returns Hb = 9.2 g/dL with MCV = 74 fL.",
        "bullets": [
          "Why is UTI in pregnancy so high-stakes? Even asymptomatic bacteriuria progresses in 30–40% of untreated pregnancies to acute pyelonephritis and preterm labor!",
          "Anemia thresholds in pregnancy: Hb < 11 g/dL in the 1st and 3rd trimesters, or < 10.5 g/dL in the 2nd trimester → 9.2 g/dL with low MCV clearly confirms iron-deficiency anemia!",
          "Pregnancy demands meticulous antibiotic selection ensuring complete fetal safety at every gestational age."
        ],
        "pearl": "Golden obstetric rule: Asymptomatic bacteriuria in non-pregnant women is usually left untreated, but in pregnancy it MUST ALWAYS be treated with a safe antibiotic followed by a test-of-cure culture!"
      },
      {
        "id": "red_flags",
        "title": "Red Flags (Pyelonephritis in Pregnancy)",
        "subtitle": "Card 2 of 4",
        "content": "Once infection ascends from the bladder to the kidneys, it becomes a mandatory inpatient emergency to protect both mother and fetus:",
        "bullets": [
          "High fever > 38°C with chills/rigors and persistent vomiting preventing oral hydration.",
          "Severe flank/loin pain with marked costovertebral (renal) angle tenderness.",
          "Preterm uterine contractions triggered by infection and fever → risk of miscarriage, preterm birth, or maternal sepsis/ARDS.",
          "Severe anemia (Hb < 7 g/dL) with dyspnea, tachycardia, and dizziness in the late 3rd trimester approaching delivery."
        ],
        "pearl": "Any pregnant woman with fever + flank pain + vomiting = immediate ward admission, IV fluids, IV Ceftriaxone (Xone), and continuous fetal heart-rate monitoring!"
      },
      {
        "id": "labs",
        "title": "Required Labs & Investigations",
        "subtitle": "Card 3 of 4",
        "content": "Do not rely on a quick dipstick alone when symptoms recur or fever is present:",
        "bullets": [
          "Urinalysis + Urine Culture & Sensitivity (clean-catch midstream specimen obtained before antibiotics whenever possible!), plus a repeat culture (test of cure) after finishing therapy.",
          "Full CBC + Serum Ferritin (distinguishes iron-deficiency anemia from thalassemia trait) + renal function tests if pyelonephritis is suspected.",
          "Obstetric ultrasound to verify fetal cardiac activity, growth, and uterine quiescence in febrile cases.",
          "Screen out pre-eclampsia, occult bleeding, or gestational diabetes, which worsens UTIs and impairs immunity."
        ],
        "pearl": "Hemoglobin dips slightly during the 2nd trimester due to plasma volume expansion (physiological anemia of pregnancy), yet Hb < 10.5 g/dL or low MCV always warrants treatment!"
      },
      {
        "id": "treatment",
        "title": "Management Plan & Egyptian Trade Names",
        "subtitle": "Card 4 of 4",
        "content": "Clear breakdown of pregnancy-safe versus strictly contraindicated regimens:",
        "bullets": [
          "1) Safe oral antibiotics for simple cystitis/ASB (5–7 days): Amoxicillin/Clavulanate (Augmentin / Hibiotic 1g q12h), Cefuroxime (Zinnat 500mg q12h), Cephalexin, or Fosfomycin (Monurol 3g single-dose sachet per protocol). Nitrofurantoin (Macrofuran) may be used in the 2nd trimester but must be avoided after 36–38 weeks and in G6PD deficiency!",
          "2) Inpatient Pyelonephritis: Ceftriaxone (Xone 1–2g IV daily) + IV hydration + Paracetamol (Cetal/Perfalgan) for fever until afebrile for 48 hours, then step down to culture-guided oral therapy for a total of 10–14 days.",
          "3) Contraindicated antibiotics in pregnancy: Ciprofloxacin / Levofloxacin (Cipro/Tavanic), Doxycycline / Tetracyclines, and Septrin (especially in the 1st trimester as a folate antagonist and near term due to neonatal kernicterus/jaundice)!",
          "4) Antenatal anemia therapy: Therapeutic elemental iron 100–200 mg/day (e.g., Feroglobin / Ferrotron / Prisoline at therapeutic dosing alongside Folitab/folic acid and vitamin C—strictly separating iron from calcium tablets by at least 2 hours!). If Hb < 8.5 g/dL late in pregnancy or oral intolerance occurs → clinic IV iron such as Ferric carboxymaltose or Iron sucrose (Ferrosac)!"
        ],
        "pearl": "The #1 mistake in Egyptian antenatal clinics: swallowing calcium and iron tablets together right after lunch! Calcium blocks iron absorption—separate calcium to morning and iron to night (or vice versa)!"
      }
    ],
    "questions": [
      {
        "id": "obuti-q1",
        "stem": "A pregnant woman at 18 weeks gestation attends routine follow-up with zero dysuria or fever, yet her screening urine culture grows E. coli > 100,000 CFU/mL (Asymptomatic Bacteriuria). What is the proper action?",
        "options": [
          "Withhold antibiotics as long as there is no burning or pain",
          "Treat promptly with a pregnancy-safe sensitivity-guided antibiotic (such as Augmentin or Zinnat for 5–7 days), then repeat a test-of-cure urine culture",
          "Prescribe Ciprofloxacin 500mg for 3 days",
          "Prescribe Doxycycline 100mg"
        ],
        "correctIndex": 1,
        "explanation": "Leaving asymptomatic bacteriuria untreated in pregnancy carries a 30–40% risk of progression to acute pyelonephritis and preterm labor; fluoroquinolones (Cipro) and tetracyclines are strictly contraindicated in pregnancy!",
        "deepExplanation": "All pregnant women should undergo urine screening at their initial prenatal visit, with a repeat culture after completing therapy."
      },
      {
        "id": "obuti-q2",
        "stem": "A pregnant woman at 38 weeks gestation (near term) presents with simple cystitis. Why does the clinician choose Cefuroxime (Zinnat) or Augmentin over Nitrofurantoin (Macrofuran) at this gestational age?",
        "options": [
          "Because Macrofuran causes weight gain",
          "Because Nitrofurantoin is avoided near term (≥ 36–38 weeks) due to the risk of neonatal hemolytic anemia from immature fetal red-cell enzymes—and it does not treat renal parenchymal infection if it ascends!",
          "Because Zinnat accelerates labor",
          "Because Macrofuran is contraindicated in non-pregnant patients"
        ],
        "correctIndex": 1,
        "explanation": "ACOG and FDA advise avoiding Nitrofurantoin and sulfonamides in late 3rd trimester/near term to protect against neonatal hemolysis and hyperbilirubinemia.",
        "deepExplanation": "Also remember that Macrofuran achieves therapeutic levels in bladder urine only, never renal tissue—so it is strictly unsuitable for pyelonephritis!"
      },
      {
        "id": "obuti-q3",
        "stem": "A woman at 24 weeks gestation with Hb 9.0 g/dL has been taking her iron and calcium tablets together with light tea after lunch, with no rise in Hb after two months. What is the single most helpful instruction to boost absorption without causing toxicity?",
        "options": [
          "Double her calcium tablets alongside the iron",
          "Separate calcium and iron by at least 2–4 hours, avoid tea around iron, take iron with vitamin C or orange juice, and monitor Retics/Hb response or switch to IV iron if needed",
          "Stop iron entirely and rely solely on blackstrap molasses",
          "Drink a glass of milk directly with her iron pill"
        ],
        "correctIndex": 1,
        "explanation": "Calcium, dairy products, and tea tannins slash iron absorption by more than half; proper temporal separation multiplies efficacy and resolves pseudo-refractory anemia!",
        "deepExplanation": "If Hb remains < 9.5 g/dL despite proper adherence or delivery is approaching (> 34 weeks), promptly switch to calculated IV iron (e.g., Ferrosac) to avoid blood transfusion!"
      }
    ],
    "stages": {
      "stage2": {
        "stage": 2,
        "title": "Most Common Antenatal Clinic Pitfalls",
        "subtitle": "Stage 2 — Day 1 Review",
        "dayLabel": "Day 1",
        "highlights": [
          "Prescribing NSAIDs (Voltaren/Brufen/Ketolac) for flank or pelvic pain in the 3rd trimester → triggers premature closure of the fetal ductus arteriosus (PDA) and oligohydramnios!",
          "Attempting outpatient oral therapy or Macrofuran for acute pyelonephritis → leads to treatment failure, septic shock, or preterm labor.",
          "Allowing patients to co-administer iron with calcium or drink tea right after lunch."
        ],
        "clinicalBody": "In the 3rd trimester (after 28–30 weeks), treat ALL NSAIDs as an absolute red line! The safe analgesic and antipyretic throughout pregnancy is Paracetamol (Cetal/Abimol/Perfalgan).",
        "question": {
          "id": "obuti-s2-q",
          "stem": "A pregnant woman at 33 weeks gestation presents with right flank discomfort from a UTI or muscle strain and requests a strong analgesic injection. Which drug class MUST be strictly avoided at this gestational age?",
          "options": [
            "Paracetamol (Perfalgan 1g IV or Cetal)",
            "Diclofenac / Ibuprofen (Voltaren / Cataflam / Brufen) due to fetal ductus arteriosus closure and oligohydramnios",
            "Warm oral water",
            "Left lateral decubitus positioning"
          ],
          "correctIndex": 1,
          "explanation": "Prostaglandin inhibitors (NSAIDs) after 28–30 weeks prematurely close the fetal ductus arteriosus and reduce fetal urine output, causing severe oligohydramnios.",
          "deepExplanation": "Therapeutic-dose Paracetamol remains safe across all three trimesters for both pain and fever."
        }
      },
      "stage3": {
        "stage": 3,
        "title": "Differential Diagnosis (DDx) & Clinical Twist",
        "subtitle": "Stage 3 — Day 3 Review",
        "dayLabel": "Day 3",
        "highlights": [
          "Pyelonephritis vs Preterm labor vs Chorioamnionitis vs Appendicitis in pregnancy: marked pyuria and flank pain point to the kidney, whereas abdominal guarding and sepsis with a cephalad-displaced appendix point to appendicitis!",
          "Polydipsia, dysuria, bacteriuria, and glycosuria can unmask underlying gestational diabetes mellitus!",
          "Interpret urine cultures carefully: mixed bacterial flora with abundant squamous epithelial cells indicates vaginal contamination → repeat with a proper clean-catch midstream sample!"
        ],
        "clinicalBody": "The gravid uterus in the 2nd and 3rd trimesters pushes the appendix upward toward the liver! If a mid-pregnancy patient has right flank pain and nausea yet a completely clean urinalysis, NEVER exclude appendicitis!",
        "question": {
          "id": "obuti-s3-q",
          "stem": "A pregnant woman at 26 weeks presents with right upper flank pain, nausea, and a fever of 38°C. A meticulously collected urinalysis is completely clear with zero pus cells or bacteria. Which dangerous diagnosis must be considered immediately?",
          "options": [
            "Routine uncomplicated cystitis without pyuria",
            "Acute appendicitis (as the gravid uterus displaces the appendix cephalad to the right flank/RUQ!), requiring urgent surgical exam and ultrasound",
            "Mild iron-deficiency anemia",
            "Normal abdominal skin stretching"
          ],
          "correctIndex": 1,
          "explanation": "During pregnancy, the appendix migrates upward toward the RUQ/right flank; a completely clean urinalysis mandates urgent exclusion of acute appendicitis before perforation threatens both mother and fetus!",
          "deepExplanation": "Delaying appendectomy in pregnancy by misattributing right-sided pain to a false UTI or renal stone sharply increases fetal mortality if perforation occurs."
        }
      },
      "stage4": {
        "stage": 4,
        "title": "Cost-Effective Options & Complications",
        "subtitle": "Stage 4 — Day 7 Review",
        "dayLabel": "Day 7",
        "highlights": [
          "Budget-friendly antenatal care in Egypt: MOH primary health units provide iron and folic acid capsules free or at nominal cost (elemental ferrous iron), and Ferrosac provides an affordable IV iron sucrose option for poor oral responders.",
          "Free habits to prevent recurrent pregnancy UTIs: drink 2.5–3 L of water daily, never hold urine, void immediately after intercourse, and wipe front-to-back only.",
          "Optimizing iron stores builds maternal reserve so vaginal or cesarean delivery proceeds safely without needing blood transfusions."
        ],
        "clinicalBody": "Three free parting instructions at every prenatal visit: (1) drink plenty of water, (2) never hold urine, and (3) take iron at night completely separate from morning calcium! These three steps prevent half of antenatal clinic complications.",
        "question": {
          "id": "obuti-s4-q",
          "stem": "A woman in her 7th month of pregnancy stops taking oral iron capsules due to severe constipation and abdominal cramps, despite her Hb dropping to 8.8 g/dL. What is the most practical and safe alternative before delivery?",
          "options": [
            "Let her enter delivery at Hb 8.8 g/dL",
            "Switch to a gentler alternate-day oral formulation or transition to clinic IV iron sucrose (Ferrosac) for rapid, safe Hb restoration",
            "Prescribe Ciprofloxacin to stop the constipation",
            "Transfuse 4 units of blood electively in the clinic without an emergency indication"
          ],
          "correctIndex": 1,
          "explanation": "Alternate-day dosing reduces GI side effects and hepcidin blockade in mild cases, whereas Hb 8.8 g/dL in the 7th month with oral intolerance benefits greatly from safe, calculated IV iron sucrose (Ferrosac)!",
          "deepExplanation": "IV iron sucrose is safely administered after the 1st trimester (2nd and 3rd trimesters) in a monitored clinic room at very reasonable cost under hospital insurance."
        }
      }
    },
    "glossary": [
      {
        "term": "Asymptomatic Bacteriuria",
        "fullExpansion": "≥ 10^5 CFU/mL in Clean-Catch Urine without Symptoms",
        "arabicMeaning": "Significant urinary bacterial growth without dysuria",
        "clinicalNote": "Must ALWAYS be treated in pregnant women with a safe antibiotic (Augmentin/Zinnat/Cephalexin) to prevent pyelonephritis and preterm birth."
      },
      {
        "term": "Hepcidin",
        "fullExpansion": "Iron-Regulating Peptide Hormone",
        "arabicMeaning": "Master hormone regulating intestinal iron absorption",
        "clinicalNote": "Multiple daily iron doses spike hepcidin and block gut uptake; once-daily or alternate-day dosing often improves absorption with fewer GI side effects."
      }
    ],
    "stations": {
      "station1": {
        "vitals": [
          {
            "label": "GA",
            "value": "22",
            "unit": "wks",
            "status": "normal"
          },
          {
            "label": "Temp",
            "value": "37.1",
            "unit": "°C",
            "status": "normal"
          },
          {
            "label": "Hb",
            "value": "9.2",
            "unit": "g/dL",
            "status": "warning"
          },
          {
            "label": "Urine",
            "value": "Pus 30",
            "unit": "Nitrite+",
            "status": "warning"
          }
        ],
        "patientQuote": "Doctor, I'm 5 months pregnant; my lab report showed pus in my urine even though it barely burns, and my iron isn't going up even though I take it with my calcium pill after lunch!",
        "decisionQuestion": "How should you handle silent bacteriuria plus co-administered calcium and iron?",
        "options": [
          "Treat pregnant bacteriuria mandatorily with a safe antibiotic (Augmentin or Zinnat) + separate iron from calcium by 3–4 hours",
          "Leave the urine pus untreated since there is no burning, and double both iron and calcium together"
        ],
        "correctIndex": 0,
        "instantFeedback": "Excellent clinical judgment! Silent bacteriuria in pregnancy must never be ignored because it progresses to pyelonephritis and preterm labor, while calcium and dairy block iron uptake when taken together!",
        "whyPhysiology": "Progesterone relaxes ureteric smooth muscle, facilitating bacterial ascent to the kidneys (pyelonephritis) in 30–40% of cases; meanwhile calcium directly competes with iron for intestinal absorption channels."
      },
      "station2": {
        "whatHappens": "Physiological ureteral dilation in pregnancy markedly increases the risk of ascending renal infection and preterm labor, while fetal demand and plasma expansion rapidly deplete iron reserves.",
        "commonCauses": [
          "Urinary stasis from progesterone relaxation and uterine compression (especially right-sided)",
          "Failing to screen and treat asymptomatic bacteriuria in early prenatal visits",
          "Taking iron, calcium, and tea together in one meal, wasting absorption"
        ],
        "redFlags": [
          {
            "text": "Fever > 38°C + flank pain + vomiting (Pyelonephritis)",
            "whyNote": "Mandates immediate hospital admission + IV fluids + IV Xone and fetal surveillance for preterm labor!"
          },
          {
            "text": "Prescribing pregnancy-contraindicated antibiotics such as Ciprofloxacin/Tavanic, Doxycycline, or Septrin"
          },
          {
            "text": "Right flank pain and fever with a completely clean urinalysis in pregnancy → rule out upward-displaced appendicitis!"
          }
        ]
      },
      "station3": {
        "subtitle": "Tap the warning criterion that decides inpatient hospital admission versus safe outpatient clinic therapy",
        "labs": [
          {
            "id": "obuti-pyelo",
            "name": "Urinalysis + Culture (with Fever & Flank Pain)",
            "normalRange": "Pus < 5 · No fever or flank pain",
            "expectedHere": "Bacteria > 10^5 ± fever 38.5°C & flank pain (Pyelonephritis!)",
            "isCritical": true,
            "redFlagReveal": "Critical alert: In pregnancy, ANY UTI accompanied by fever, flank pain, and vomiting must NEVER be treated at home with oral pills or Macrofuran! Admit immediately for IV fluids and IV Xone to prevent maternal sepsis and preterm labor!",
            "whyNote": "Macrofuran (Nitrofurantoin) concentrates only in bladder urine, fails to treat renal tissue, and must be avoided near term (≥ 36–38 weeks)."
          },
          {
            "id": "obuti-hb",
            "name": "CBC (Pregnancy Hemoglobin Thresholds)",
            "normalRange": "≥ 11.0 (1st & 3rd trimesters) · ≥ 10.5 (2nd trimester)",
            "expectedHere": "Hb < 10.5 or low MCV → regular therapeutic iron replacement"
          },
          {
            "id": "obuti-ferritin",
            "name": "Serum Ferritin (if anemia persists)",
            "normalRange": "> 30 ng/mL",
            "expectedHere": "Low (< 15–30) confirms iron deficiency over thalassemia trait"
          },
          {
            "id": "obuti-toc",
            "name": "Post-Treatment Urine Culture (Test of Cure)",
            "normalRange": "Negative culture",
            "expectedHere": "Repeat 1 week after finishing antibiotics to confirm complete eradication"
          }
        ]
      },
      "station4": {
        "erRx": [
          {
            "drug": "Pyelonephritis (Inpatient): Xone (Ceftriaxone 1–2g IV daily)",
            "dose": "With IV fluids + Perfalgan/Cetal for fever until 48 hours afebrile, then step down to oral therapy",
            "egpPrice": "Xone ~65–85 EGP · Perfalgan ~60 EGP (in hospital)",
            "whyNote": "Safest and most effective empirical coverage for renal pathogens across all trimesters."
          },
          {
            "drug": "Severe or late anemia (< 8.5 in 8th/9th month): Ferrosac IV",
            "dose": "Calculated clinic IV Iron Sucrose infusions to rapidly restore Hb pre-delivery and avoid transfusion",
            "egpPrice": "~180–240 EGP / ampoule box (available under hospital health insurance)"
          }
        ],
        "homeRx": [
          {
            "drug": "Simple cystitis: Augmentin / Hibiotic 1g or Zinnat 500mg",
            "dose": "q12h × 5–7 days (budget Augmentin equivalents are equally effective and safe across all trimesters)",
            "egpPrice": "Hibiotic ~90–115 EGP · Zinnat ~140–180 EGP",
            "whyNote": "Completely safe for the fetus, unlike fluoroquinolones and tetracyclines."
          },
          {
            "drug": "Antenatal anemia: Ferrotron / Feroglobin (or free MOH unit iron) + calcium separation",
            "dose": "Take iron before lunch or at night with vitamin C; take calcium after breakfast well away from tea and dairy",
            "egpPrice": "Ferrotron ~85 EGP · Ferrous iron free at MOH primary care units"
          }
        ],
        "neverDo": [
          {
            "text": "Never prescribe Ciprofloxacin / Levofloxacin / Tavanic, Doxycycline, or Septrin (1st trimester / near term) to a pregnant patient!"
          },
          {
            "text": "Never prescribe NSAIDs (Voltaren/Brufen/Ketolac) in the 3rd trimester (> 28–30 weeks)!",
            "whyNote": "Causes premature closure of the fetal ductus arteriosus and oligohydramnios."
          },
          {
            "text": "Never use Macrofuran for pyelonephritis or late in pregnancy (≥ 36–38 weeks)."
          }
        ]
      },
      "goldenRule": "Treat pregnant bacteriuria even without symptoms → Never give Cipro or 3rd-trimester NSAIDs → Separate iron from calcium."
    },
    "extraQuestion4": {
      "id": "obuti-q4",
      "stem": "A pregnant woman at 32 weeks gestation develops mild flank ache from a UTI along with a severe headache and asks you to prescribe a Voltaren injection or Brufen tablets. What is the pharmacological rule at this stage of pregnancy?",
      "options": [
        "Voltaren and Brufen are completely safe in the 8th and 9th months",
        "ALL NSAIDs are strictly contraindicated in the 3rd trimester (> 28–30 weeks) because they close the fetal ductus arteriosus and cause oligohydramnios; use Cetal / Paracetamol safely",
        "IV Ketolac is a safer choice",
        "Prescribe Ciprofloxacin for pain relief"
      ],
      "correctIndex": 1,
      "explanation": "Prostaglandin inhibitors (NSAIDs) after 28–30 weeks impair fetal circulation (premature PDA closure) and fetal renal perfusion (oligohydramnios); Paracetamol remains the safe choice.",
      "deepExplanation": "This is one of the most common practical clinic scenarios—counseling pregnant women never to self-medicate with OTC pharmacy analgesics protects the fetus."
    }
  }
};

export const TOPIC_STATIONS_EN: Record<string, TopicStationPack> = Object.fromEntries(
  Object.entries(TOPICS_EN).map(([id, overlay]) => [
    id,
    {
      stations: overlay.stations,
      extraQuestion4: overlay.extraQuestion4,
    },
  ])
);
