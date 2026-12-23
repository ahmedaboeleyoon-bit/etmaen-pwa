import type { ProcedureItem } from '../types';

export const PROCEDURES_DATA_EN: ProcedureItem[] = [
  {
    id: 'proc-ecg-7steps',
    title: '7-Step ECG Interpretation + Visual Examples',
    subtitle: 'From fundamentals to high-stakes ER tracings',
    rotation: 'emergency',
    diagram: 'ecg',
    steps: [
      '1) Verify patient ID & Calibration: standard paper speed is 25 mm/s, gain is 10 mm/mV (2 large boxes), and lead aVR should normally be inverted.',
      '2) Heart Rate: for regular rhythms, divide 300 by the number of large boxes between R–R intervals; for irregular rhythms, count R waves in 6 seconds (30 large boxes) and multiply by 10.',
      '3) Rhythm & Regularity: measure R–R spacing across the strip and check whether every QRS complex is preceded by an upright P wave in leads I and II or absent (AF).',
      '4) Cardiac Axis: inspect leads I and aVF — both upright = normal axis; I upright and aVF negative = Left Axis Deviation; I negative and aVF upright = Right Axis Deviation.',
      '5) Waves & Intervals (P, PR, QRS): normal PR interval is 3–5 small boxes (0.12–0.20 s), and normal QRS duration is < 3 small boxes (< 0.12 s).',
      '6) ST Segment & T Wave (most critical ER step!): look for ST elevation (>= 1 mm in 2 contiguous leads, or >= 2 mm in V2–V3 = STEMI!), ST depression, T-wave inversion, or peaked T waves (Hyperkalemia!).',
      '7) Rapid Clinical Correlation: always interpret the tracing alongside the patient’s current symptoms and compare with a prior baseline ECG if available!',
    ],
    pitfalls: [
      'A normal initial ECG does NOT rule out NSTEMI or unstable angina; repeat every 15–30 minutes if chest pain persists!',
      'In Inferior STEMI (II, III, aVF), immediately obtain right-sided leads (V4R) to rule out right ventricular infarction before giving Dinitra.',
    ],
  },
  {
    id: 'proc-abg',
    title: 'Arterial Blood Gas (ABG) Sampling',
    subtitle: 'Artery selection + Modified Allen Test + minimizing pain and complications',
    rotation: 'emergency',
    diagram: 'abg',
    steps: [
      '1) Prepare the syringe: an insulin or ABG syringe flushed with 0.1 mL heparin with all excess expelled (excess heparin falsely alters pH!), plus gauze and ice if transport is delayed.',
      '2) Perform the Modified Allen Test: compress both the radial and ulnar arteries while the patient clenches their fist, then release ulnar pressure and confirm palmar blushing within < 10 seconds.',
      '3) Clean with alcohol and let dry, then palpate the radial pulse with two fingers while positioning the wrist in mild extension (~30 degrees).',
      '4) Insert the needle at a 45-degree angle against arterial flow (pointing toward the elbow) until a bright-red pulsatile flash fills the syringe spontaneously.',
      '5) Collect 1–1.5 mL gently (avoid forceful aspiration to prevent air bubbles), withdraw the needle, and apply firm continuous pressure for 5 minutes (10 minutes if anticoagulated!).',
      '6) Expel all air bubbles immediately and document on the sample whether the patient is on room air or supplemental O2 (and exact flow rate in L/min).',
    ],
    pitfalls: [
      'Air bubbles falsely elevate PaO2 and lower PaCO2; leaving the sample > 15 minutes without ice lowers pH.',
      'NEVER sample from an arm with an AV dialysis fistula or prior axillary lymph node dissection!',
    ],
  },
  {
    id: 'proc-sutures',
    title: 'Wound Suturing & Suture Removal Timing by Site',
    subtitle: 'Suture material and gauge selection + exact removal schedule',
    rotation: 'surgery',
    diagram: 'sutures',
    steps: [
      '1) Examine deep structures FIRST! Test distal sensation, tendon function, and pulses before injecting any local anesthetic.',
      '2) Irrigate copiously with Normal Saline and inspect thoroughly under bright lighting for glass or foreign bodies.',
      '3) Infiltrate wound edges with Lidocaine 1–2% (avoid epinephrine in digits, nose, and ears!), and prep surrounding skin with Betadine.',
      '4) Choose the right suture: non-absorbable for skin (Prolene / Nylon / Silk) and absorbable for deeper layers (Vicryl).',
      '5) Gently approximate edges without excessive tension ("Approximate, don’t strangulate") using evenly spaced stitches with knots placed off the incision line.',
      '6) Assess Tetanus Toxoid vaccination status and clearly document dressing instructions and the exact day for suture removal.',
    ],
    pitfalls: [
      'Heavily contaminated wounds, dog bites, or delayed presentations (> 12–24 hours) should be left open for dressings or closed via delayed primary closure after thorough debridement.',
      'Leaving facial sutures in longer than 5 days causes permanent cross-hatch scarring ("railroad tracks")!',
    ],
    quickTable: [
      { col1: 'Face & Eyelids', col2: 'Prolene / Nylon 5-0 or 6-0', col3: '3 – 5 days' },
      { col1: 'Scalp & Neck', col2: 'Prolene / Silk 3-0 or 4-0', col3: '7 – 10 days' },
      { col1: 'Chest, Abdomen & Arm', col2: 'Prolene / Nylon 3-0 or 4-0', col3: '7 – 10 days' },
      { col1: 'Leg, Back & Over Joints', col2: 'Prolene / Nylon 2-0 or 3-0', col3: '10 – 14 days' },
    ],
  },
  {
    id: 'proc-foley',
    title: 'Urinary Catheterization (Foley Catheter)',
    subtitle: 'Strict aseptic technique + avoiding urethral injury',
    rotation: 'surgery',
    diagram: 'foley',
    steps: [
      '1) Rule out absolute contraindications first (in pelvic trauma: blood at the urethral meatus or a high-riding prostate on exam = DO NOT catheterize before urology evaluation!).',
      '2) Gather supplies: 14–16 Fr adult catheter (silicone or latex), urine collection bag, anesthetic lubricant (Xylocaine Jelly), and 10 mL sterile/distilled water (NOT normal saline!).',
      '3) Maintain strict asepsis with Betadine and sterile gloves; instill lidocaine jelly into the male urethra and wait 2 minutes.',
      '4) Advance the catheter gently until urine flows into the bag, then advance all the way to the Y-junction hub BEFORE inflating the balloon!',
      '5) Inflate the balloon with 10 mL distilled water only (if the patient reports sudden pain, deflate immediately — you are in the urethra, not the bladder!).',
      '6) Gently pull back until the balloon rests at the bladder neck, secure to the thigh, keep the bag below bladder level at all times, and always reduce the foreskin in uncircumcised males!',
    ],
    pitfalls: [
      'Inflating the balloon with Normal Saline can crystallize and block the deflation valve later — always use distilled water!',
      'In large chronic urinary retention (> 800 mL), monitor closely for hypotension, hematuria, or post-obstructive diuresis.',
    ],
  },
  {
    id: 'proc-cannula',
    title: 'IV Cannula Sizes & Color Coding',
    subtitle: 'Choosing the ideal gauge for every ER scenario',
    rotation: 'emergency',
    diagram: 'cannula',
    steps: [
      '1) Clean over the vein with alcohol in a circular motion and wait 15 seconds to dry (prevents site contamination).',
      '2) Anchor the skin distal to the vein with your thumb to prevent rolling, and insert the cannula at a 15–30 degree angle with bevel up.',
      '3) Once blood flashback appears in the rear chamber, lower the angle to 5–10 degrees and advance 2 mm further to ensure the plastic catheter tip is inside the lumen.',
      '4) Hold the metal stylet stationary, withdraw it slightly, and thread the plastic catheter smoothly into the vein without force.',
      '5) Occlude the vein proximal to the catheter tip to prevent blood spill while removing the needle and attaching the cap/extension, then confirm patency with a 3–5 mL Normal Saline flush.',
    ],
    pitfalls: [
      'Placing a blue 22G cannula in a patient with hemorrhagic shock or UGIB is a critical mistake; shock requires two large-bore 16G–18G lines!',
      'Always check for swelling or pain (extravasation) before infusing irritating IV medications.',
    ],
    quickTable: [
      { col1: '16G Gray (Large-bore)', col2: '~180 mL/min', col3: 'Trauma, shock, rapid blood transfusion' },
      { col1: '18G Green (Wide-bore)', col2: '~90 mL/min', col3: 'ER resuscitation, surgery, CT contrast' },
      { col1: '20G Pink (Standard)', col2: '~60 mL/min', col3: 'Most ward patients and routine IV fluids' },
      { col1: '22G Blue / 24G Yellow', col2: '20–36 mL/min', col3: 'Elderly with fragile veins, children & infants' },
    ],
  },
  {
    id: 'proc-ngt',
    title: 'Nasogastric Tube (NGT / Ryle) Insertion',
    subtitle: 'Accurate measurement + placement confirmation before use',
    rotation: 'surgery',
    diagram: 'ngt',
    steps: [
      '1) Rule out basilar skull fracture or severe midface fractures (Raccoon eyes / Battle sign -> nasal NGT is strictly contraindicated!).',
      '2) Measure insertion length with the tube itself (NEX method): tip of Nose -> Earlobe -> Xiphoid process, and mark the spot.',
      '3) Position the patient upright at 45 degrees, apply lidocaine jelly to the tube tip, and advance horizontally along the nasal floor through the wider nostril (NOT upward!).',
      '4) When the tube reaches the pharynx, ask the patient to flex their neck forward and swallow sips of water (if persistent coughing or voice change occurs, withdraw immediately — you are in the trachea!).',
      '5) Once at the mark, confirm position by aspirating gastric contents and testing pH (< 5.5 acidic) or obtaining a CXR if any doubt remains.',
    ],
    pitfalls: [
      'Never rely solely on auscultating air insufflation over the epigastrium before feeding; gastric aspirate pH and CXR are far more reliable.',
      'In small bowel obstruction (SBO), connect the NGT to free drainage and measure output accurately to guide IV fluid replacement.',
    ],
  },
  {
    id: 'proc-burns',
    title: 'Burn Assessment & Fluid Resuscitation (Parkland Formula)',
    subtitle: 'Calculating %TBSA + first 24-hour fluid plan',
    rotation: 'emergency',
    diagram: 'burns',
    steps: [
      '1) Stop the burning process, remove clothing and rings immediately, and cool with tepid running water for 20 minutes (NO ice, toothpaste, or coffee grounds!).',
      '2) Assess the airway: check for singed nasal hairs, carbonaceous sputum, or hoarseness -> possible inhalation injury requiring early intubation!',
      '3) Calculate %TBSA (count partial-thickness 2nd-degree and full-thickness 3rd-degree burns only; exclude superficial erythema): Adult Rule of Nines (Head 9%, each arm 9%, anterior trunk 18%, posterior trunk 18%, each leg 18%, perineum 1%) or patient’s palm = 1%.',
      '4) Calculate Parkland fluids for the first 24 hours from the time of burn (for burns >= 15–20% TBSA): 4 mL x body weight (kg) x %TBSA of Ringer Lactate.',
      '5) Administer the first half over the first 8 hours (counted from time of injury!) and the second half over the next 16 hours, targeting urine output of 0.5–1 mL/kg/hr.',
    ],
    pitfalls: [
      'If the patient arrives 2 hours after the burn, the first half of the 24-hour volume must be infused over the remaining 6 hours!',
      'Do not apply topical antibiotics before proper cleansing; dress with Mepore/vaseline gauze alongside tetanus prophylaxis and IV analgesia.',
    ],
  },
];

export const PROCEDURES_EN_BY_ID: Record<string, ProcedureItem> = Object.fromEntries(
  PROCEDURES_DATA_EN.map((p) => [p.id, p])
);
