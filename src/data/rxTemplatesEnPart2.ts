import type { RxTemplateTranslation } from './rxTemplatesEnPart1';

export const RX_TEMPLATES_EN_PART2: Record<string, RxTemplateTranslation> = {
  // =========================================================================
  // PART 2 TAIL & PART 3: EMERGENCY RESUSCITATION & SPECIALTY BUNDLES (rx-76 .. rx-100)
  // =========================================================================

  'rx-76': {
    title: 'Acute Pelvic Inflammatory Disease & PPROM Guardrails (Acute PID & PPROM)',
    complaint:
      'PID (after negative pregnancy test + GC/CT NAAT and HIV/STI screening): lower abdominal pain + cervical motion tenderness · PPROM (pregnant): leakage of amniotic fluid (Sterile Speculum exam only + GBS swab!)',
    prescription: [
      {
        drug: '1) PID Outpatient (non-pregnant, stable): Cefaxone 500mg IM + Doxycycline 100mg PO + Flagyl 500mg PO',
        dose: '**Ceftriaxone 500mg IM** single dose STAT + **Doxycycline 100mg PO q12h + Metronidazole 500mg PO q12h x 14d**. *(Inpatient IV PID for TOA/pregnancy/vomiting/sepsis/72hr failure: **Ceftriaxone 1–2g IV + Doxycycline 100mg + Metronidazole 500mg**; **in pregnancy: Ceftriaxone or Clindamycin 900mg IV q8h + Gentamicin — NO Doxycycline!**)*',
        duration: '14d complete course',
      },
      {
        drug: '2) PPROM Bundle (24+0 to 33+6 wk without infection): Steroids + MgSO4 (< 32 wk) + Latency Antibiotics + GBS!',
        dose: '**Fetal lung maturity (24+0–33+6 wk):** **Dexamethasone 6mg IM (= 1.5 mL of 8mg/2mL amp) q12h x 4 doses**. **Neuroprotection (< 32 wk if delivery anticipated):** **MgSO4 4g IV load then 1g/hr IV**! **Latency antibiotics (NO Augmentin!):** **ACOG (7d):** Ampicillin 2g IV q6h + Azithromycin 1g PO (or Erythromycin IV) x 48hr → then Amoxicillin 250mg PO q8h x 5d — or **RCOG (10d):** Erythromycin 250mg PO q6h x 10d. (+ GBS swab, CTG monitoring, and delivery planning at **34+0 to 36+6 wk**!)',
        duration: 'OB/GYN admission & close monitoring',
      },
    ],
    alternatives: [
      'In **Chorioamnionitis** (maternal fever, maternal/fetal tachycardia, uterine tenderness, foul discharge): **broad-spectrum IV antibiotics STAT** (**Ampicillin 2g IV q6h + Gentamicin 5mg/kg IV q24h**, add **Metronidazole 500mg IV** if C-section!) + **expedited delivery**!',
    ],
    neverDo: [
      'NEVER perform a digital vaginal exam (Digital PV) in PPROM unless active labor/imminent delivery (causes fatal chorioamnionitis!) — use Sterile Speculum only!',
      'NEVER use Augmentin for PPROM latency (increases neonatal NEC risk!); NEVER give Doxycycline in pregnancy!',
    ],
    disposition:
      'PID: mandatory 72hr review, partner treatment, and HIV/STI testing; PPROM: immediate OB/GYN admission with infection surveillance, CTG monitoring, and delivery at 34–36+6 wk or immediately if chorioamnionitis.',
    patientAdvice: [
      'In PID: sexual partner(s) must be treated concurrently and abstain from intercourse until full treatment completion to protect fertility and fallopian tubes.',
    ],
    redFlags: [
      'Positive pregnancy test with pelvic pain (Ectopic Pregnancy — rx-99!)',
      'In PPROM: fever, maternal/fetal tachycardia, or uterine tenderness = Chorioamnionitis (Ampicillin + Gentamicin IV and immediate delivery!)',
      'Bleeding, umbilical cord prolapse, or non-reassuring CTG',
    ],
  },

  'rx-77': {
    title: 'Adult Cardiac Arrest & Resuscitation (AHA 2025 ACLS & Post-ROSC)',
    complaint:
      'Unresponsive patient, no normal breathing, and no carotid pulse (Carotid Pulse Check ≤ 10 sec)',
    prescription: [
      {
        drug: '1) Immediate High-Quality CPR + Attach Defibrillator',
        dose: 'Chest compressions **100–120/min**, depth **5–6 cm**, full recoil, minimize pauses **< 10 sec**, rotate compressor q2min (30:2 before intubation · 1 breath q6sec after advanced airway)',
        duration: 'Immediate continuous STAT',
      },
      {
        drug: '2) Shockable Rhythm (VF / Pulseless VT): 120–200J Biphasic Shock + Adrenaline + Amiodarone IV',
        dose: 'Shock **120–200J** per manufacturer (or max energy) → 2 min CPR → **Adrenaline 1mg IV/IO (1mg/1mL amp)** after 2nd shock then **q3–5min** → **Amiodarone IV (Cardiomep / Amiron / Cardionorm / Farcodarone) 300mg IV** after 3rd shock then **150mg IV** after 4th shock',
        duration: 'ACLS Emergency',
        egpNote:
          'Egypt traps: Cordarone is PO only (use Cardiomep / Amiron / Cardionorm 150mg/3mL or Farcodarone 50mg/mL IV), and verify Epinephrine amp is 1mg/mL NOT 0.25mg/mL!',
      },
      {
        drug: '3) Non-Shockable Rhythm (Asystole / PEA): NO Shock! Adrenaline 1mg IV/IO STAT + Treat 5Hs & 5Ts',
        dose: '**Adrenaline 1mg IV/IO STAT** then **q3–5min** + treat reversible causes (**Hypoxia, Hypovolemia, H+ acidosis, Hypo/Hyperkalemia, Hypothermia · Tension PTX, Tamponade, Toxins, Thrombosis MI/PE**)',
        duration: 'ACLS Emergency',
      },
      {
        drug: '4) Post-ROSC Care (AHA 2025 Update): SpO2 90–98% + MAP ≥ 65 + Temp Control ≥ 36hr!',
        dose: 'Titrate O2 (**SpO2 90–98%**) + **MAP ≥ 65 mmHg** + temperature control **32–37.5°C for ≥ 36hr** + avoid hyperventilation (ETCO2 35–45) + 12-Lead ECG within 10 min (**emergent PCI for STEMI or cardiogenic/electrical instability only!**)',
        duration: 'Post-ROSC ≥ 36hr',
      },
    ],
    alternatives: [
      'Alternative to Amiodarone in refractory VF/pVT: **Plain Lidocaine (NO Epinephrine!)** **1–1.5 mg/kg IV** then 0.5–0.75 mg/kg (**max 3 mg/kg** — avoid Lidocaine + Epinephrine amps!); for Torsades de Pointes: **MgSO4 10% (2g IV)** — Egypt trap: **EIPICO 10mL (1g)** vs **Otsuka 25mL (2.5g)**!',
    ],
    neverDo: [
      'NEVER deliver an electrical shock in Asystole or PEA (does not restore pulse and interrupts CPR!).',
      'NEVER administer routine Atropine, Calcium, or Sodium Bicarbonate in cardiac arrest (only for specific indications such as hyperkalemia or TCA toxicity), and NEVER inject Lidocaine-with-Epinephrine amps IV!',
      'NEVER interrupt chest compressions > 10 sec for intubation or pulse checks!',
    ],
    disposition:
      'Immediate ICU / CCU admission post-ROSC with direct cath-lab activation for STEMI or cardiogenic/electrical instability.',
    patientAdvice: [
      'Maintain clear, direct communication with family and document exact shock times and medication doses by clock minute in the medical chart.',
    ],
    redFlags: [
      'Persistent unresponsiveness with ETCO2 < 10 mmHg after 20 min of high-quality CPR',
      'Recurrent VF/VT after ROSC',
      'Suspected untreated Tension Pneumothorax or Hyperkalemia',
    ],
  },

  'rx-78': {
    title: 'Adult Sepsis & Septic Shock (SSC 2021 Bundle)',
    complaint:
      'Suspected infection + acute organ dysfunction (hypotension SBP < 90 or MAP < 65, tachypnea RR ≥ 22, altered mentation, oliguria, or Lactate > 2)',
    prescription: [
      {
        drug: '1) Draw 2 Blood Cultures + Serum Lactate + Full Sepsis Labs Before Antibiotics (No Delay!)',
        dose: 'Antibiotic window (SSC 2021): **within 1hr** for septic shock or definite/probable sepsis, and **within 3hr** of rapid assessment for possible sepsis without shock!',
        duration: 'STAT within 15–60 min',
      },
      {
        drug: '2) Broad-Spectrum IV Antibiotics by Source (Separate Lung vs Abdomen + Vancomycin Loading!)',
        dose: '**Severe CAP:** **Ceftriaxone 2g IV** + **Azithromycin 500mg IV (Zithromax / Xithrone / Rame-Zithro)** or **Levofloxacin 750mg IV (Alfacef / Levoflotanet)** · **Intra-abdominal:** **Ceftriaxone 2g IV + Flagyl 500mg IV** (or **Cefepime + Flagyl / Tazocin / Meropenem** — avoid Unasyn!) · **Shock / Nosocomial / MRSA risk:** **Cefepime** or **Meropenem 1g IV q8h** + **Vancomycin load 25–30 mg/kg IV (max 3g over 1.5–2hr)** then 15–20 mg/kg IV q8–12h!',
        duration: 'STAT then de-escalate per cultures',
        egpNote:
          'Egypt traps: Cefaxone 1g IM contains lidocaine (use IV vial only!); beware nephrotoxicity (AKI) combining Tazocin + Vancomycin (prefer Cefepime or Meropenem)!',
      },
      {
        drug: '3) Balanced Crystalloids First: Ringer Lactate 30 mL/kg over First 3hr (Caution in HFrEF / ESRD!)',
        dose: 'Prefer **balanced crystalloids (Ringer Lactate)** in **250–500 mL** boluses with dynamic reassessment of BP, lungs, urine output, and Lactate — **use smaller cautious boluses in HFrEF and ESRD!**',
        duration: 'First 3hr',
      },
      {
        drug: '4) First-Line Vasopressor: Noradrenaline (MAP ≥ 65) + Egypt 2nd-Line: Adrenaline + Hydrocortisone',
        dose: 'Start **Noradrenaline (Levophrine 4mg/4mL, Norepinephrine-Mirola 4mg/4mL, or Mylan / Vitaris 8mg/4mL)** early if **MAP < 65** (temporary peripheral line permitted) · **Refractory shock in Egypt:** add **Adrenaline IV infusion** (Vasopressin is unregistered in Egypt!) + **Hydrocortisone 50mg IV q6h**!',
        duration: 'Continuous ICU infusion',
        egpNote:
          'Egypt traps: Vasopressin is unregistered (0; Glypressin is for varices/HRS only!), Levophrine/Mirola 4mg/4mL vs Mylan/Vitaris 8mg/4mL (2x!), and Solu-Cortef 100mg vs Sigmacortin 500mg (5x!).',
      },
    ],
    alternatives: [
      'Urgent source control within 6–12hr: abscess drainage, infected line removal, ureteric stenting for obstructive pyelonephritis, or emergency laparotomy.',
    ],
    neverDo: [
      'NEVER delay IV antibiotics awaiting imaging or culture results in septic shock; NEVER use Unasyn for intra-abdominal sepsis (high E. coli resistance) or Flagyl instead of atypical coverage in severe CAP!',
      'NEVER use Dopamine first-line instead of Noradrenaline; NEVER combine Tazocin + Vancomycin unnecessarily when Cefepime or Meropenem is available (elevates AKI risk!).',
      'NEVER mix Ceftriaxone (Cefaxone) in the same IV line with Ringer Lactate without normal saline flush (calcium precipitation!), and NEVER inject lidocaine-containing Cefaxone IM IV!',
    ],
    disposition:
      'Immediate ICU / Intermediate Care admission with Foley catheter for strict urine output (target ≥ 0.5 mL/kg/hr) and repeat Lactate in 2–4hr.',
    patientAdvice: [
      'Re-evaluate and narrow antibiotic spectrum (de-escalation) promptly once culture sensitivities return at 48–72hr.',
    ],
    redFlags: [
      'MAP < 65 despite fluids and Noradrenaline',
      'Lactate ≥ 4 mmol/L or failure to clear',
      'Anuria, declining consciousness, or respiratory failure',
    ],
  },

  'rx-79': {
    title: 'Organophosphate Poisoning in Egypt (Atropinization Protocol)',
    complaint:
      'Agricultural/insecticide exposure + DUMBELS syndrome (profuse bronchorrhea, diaphoresis, salivation, pinpoint pupils, bradycardia, seizures, muscle fasciculations)',
    prescription: [
      {
        drug: '1) Staff PPE + Full Undressing & Soap-Water Decontamination + O2 & Airway Suctioning',
        dose: 'Remove all contaminated clothing into sealed bags STAT to halt ongoing dermal absorption and protect medical staff from secondary poisoning!',
        duration: 'Immediate STAT',
      },
      {
        drug: '2) Atropine IV Doubling Protocol (Adults & Pediatrics) + Monitor Atropine Toxicity!',
        dose: '**Adult:** start **1–2mg IV** · **Pediatric:** **0.02–0.05 mg/kg IV** → **double dose q3–5min** until **clear chest (dry lungs) + HR > 80 + SBP > 80** → then continuous IV infusion at **10–20% of total loading dose/hr**! **If atropine toxicity develops** (delirium, temp > 38.5°C, absent bowel sounds): **pause infusion 30–60 min then restart at 70–80% rate!**',
        duration: 'ER STAT then 24–72hr',
        egpNote:
          'True endpoint to stop doubling is dry lungs (clear chest), NOT pupil dilation!',
      },
      {
        drug: '3) Oximes (Poison Centers) + Diazepam (Neuril / Epival) or Dormicum for Seizures/Agitation',
        dose: '**Pralidoxime 30 mg/kg IV** over 30 min then **8 mg/kg/hr** (OPs only — not required for carbamate poisoning!) + for seizures: **Neuril / Epival (Diazepam) 10mg IV** or **Dormicum (Midazolam)**.',
        duration: 'Per toxicity severity',
        egpNote:
          'Egypt market: Pralidoxime / Obidoxime (Toxogonin) are unregistered in retail pharmacies (0) and available only in central poison centers; Valium is PO only; watch Dormicum 5mg vs 15mg!',
      },
    ],
    alternatives: [
      'Defer intubation until after atropinization and adequate oxygenation to prevent hypoxic cardiac arrest; use Rocuronium instead of Succinylcholine (Rotamethonium).',
    ],
    neverDo: [
      'NEVER perform routine gastric lavage or induce emesis (Egyptian OPs are dissolved in petroleum hydrocarbons → fatal chemical aspiration pneumonitis!).',
      'NEVER use **Succinylcholine (Rotamethonium)** for RSI (causes hours-long prolonged paralysis via cholinesterase inhibition!).',
      'NEVER stop Atropine merely because pupils dilate while lungs remain wet with secretions, and NEVER touch the patient or clothing without PPE gloves!',
    ],
    disposition:
      'Immediate ICU / Poison Center admission with 48–72hr monitoring for Intermediate Syndrome (respiratory/neck muscle weakness).',
    patientAdvice: [
      'Mandatory psychiatric evaluation prior to discharge if intentional ingestion; counsel on safe locked pesticide storage away from children.',
    ],
    redFlags: [
      'Profuse bronchorrhea with dropping SpO2',
      'Neck flexor or respiratory muscle weakness (urgent intubation)',
      'Atropine toxicity (delirium/temp > 38.5°C) or recurrent seizures',
    ],
  },

  'rx-80': {
    title: 'Aluminum Phosphide "Wheat Pill" Poisoning in Egypt (ER Emergency)',
    complaint:
      'Ingestion of grain-preservation tablet (garlic/rotten-fish odor) + severe vomiting, abdominal pain, refractory hypotension, severe acidosis, or arrhythmias',
    prescription: [
      {
        drug: '1) Room Ventilation + Staff PPE + Pure Paraffin or Coconut Oil (Only if Awake & Protecting Airway!)',
        dose: '**50–100 mL pure liquid paraffin or coconut oil** within first 1–2hr **ONLY if awake with intact airway** (or via NG after cuffed intubation to prevent lipoid pneumonia!) — **NOT A SINGLE DROP OF WATER!** Ensure room ventilation and staff PPE against PH3 gas off-gassing from emesis!',
        duration: 'Early single dose STAT',
        egpNote:
          'Fatal Egypt trap: NEVER use Laxofin (aqueous suspension of Mg(OH)2 + paraffin oil — its water immediately liberates lethal PH3 gas!).',
      },
      {
        drug: '2) Cardiac & Shock Resuscitation: MgSO4 10% (Load + Maintenance) + Noradrenaline / Dobutamine (Cautious Fluids)',
        dose: '**MgSO4 10%:** **1–2g IV slowly** → then maintenance **1g IV q6h** (monitor patellar reflex / Mg / renal function) + **avoid fluid overload** (echo-guided) + **Noradrenaline** (4 vs 8mg) + **Dobutamine** (250mg/5mL vs 20mL) + **Hydrocortisone 100mg IV**.',
        duration: 'Emergency ICU',
        egpNote:
          'Egypt concentration trap: MgSO4 EIPICO 10mL (= 1g) vs MgSO4 Otsuka 25mL (= 2.5g)!',
      },
      {
        drug: '3) Severe Acidosis Correction (NaHCO3) + Antioxidants (IV NAC) + Caution with Danset (QTc)!',
        dose: 'Check ABG, K+, and ECG q1–2h · **NaHCO3** only if pH < 7.1 with adequate ventilation (**verify amp strength: 8.4% = 1 mEq/mL vs 4.2% and 5%!**) · **IV NAC** (**Hidonac / Rotacysteine / Sunnycysteine 200mg/mL**, load 150 mg/kg — **2x Egypt trap: Fluimucil 300mg/3mL = 100mg/mL half strength!**) · **Extreme caution with Danset** (prolongs QTc in severe cardiotoxicity!).',
        duration: 'Emergency ICU',
      },
    ],
    alternatives: [
      'Ain Shams, Cairo, and Tanta Poison Center protocols support adjunctive IV NAC (using 200mg/mL Egypt vials) and Vitamin C/E in ICU alongside early airway protection.',
    ],
    neverDo: [
      '#1 Fatal Contraindication in Egypt: NEVER give water, milk, juice, aqueous/saline gastric lavage, or aqueous **Laxofin** (water instantaneously releases lethal phosphine PH3 gas!).',
      'NEVER give paraffin oil to an obtunded patient without cuffed endotracheal intubation (fatal lipoid pneumonia!), NEVER flood a poisoned myocardium with fluids, and NEVER discharge early even if initial 1st-hour vitals look normal!',
    ],
    disposition:
      'Mandatory immediate ICU / Poison Center admission on continuous ECG monitoring for at least 48–72hr.',
    patientAdvice: [
      'Immediate family education: never give water or milk after grain-pill ingestion and transfer directly to the nearest poison center.',
    ],
    redFlags: [
      'Hypotension SBP < 90 or tachycardia',
      'ECG changes (VT/VF/ST elevation/Heart Block/QTc prolongation)',
      'Severe metabolic acidosis (pH < 7.2) or altered mentation',
    ],
  },

  'rx-81': {
    title: 'Paracetamol, Bleach/Caustics, Kerosene & Button Battery Ingestion (ER Toxins)',
    complaint:
      'Top Egyptian ER toxins: Paracetamol overdose (> 150 mg/kg), bleach/lye or kerosene ingestion, or child swallowing a button battery',
    prescription: [
      {
        drug: '1) Paracetamol Toxicity (Dart/ACMT 2023): Activated Charcoal (1–2hr) + IV N-Acetylcysteine (100 kg Weight Cap!)',
        dose: '**Activated charcoal 1 g/kg PO (max 50g — central poison center powder only)** within **1–2hr** (up to 4hr for massive/ER ingestions) · Draw 4hr APAP level + **IV NAC** (start STAT if presenting **> 8hr** or assay unavailable! **100 kg weight cap** [UK: 110 kg]): **150 mg/kg** over 1hr → **50 mg/kg** over 4hr → **100 mg/kg** over 16hr (**double final stage to 200 mg/kg over 16hr for massive ≥ 30g ingestion**; or use modern **12hr SNAP protocol**)!',
        duration: '≥ 21hr until stopping criteria met',
        egpNote:
          'Egypt traps: Fluimucil 300mg/3mL (= 100mg/mL) is HALF the strength of Hidonac / Rotacysteine / Sunnycysteine (200mg/mL)! Eucarbon / Carbonecol gas capsules are useless for poisoning!',
      },
      {
        drug: '2) Bleach/Lye (Corrosives) & Kerosene: Airway Assessment + NPO + Lung/Endoscopy Follow-Up',
        dose: '**Kerosene:** monitor SpO2 + **CXR at 6hr** (chemical pneumonitis) · **Corrosives:** distinguish **dilute household bleach** (usually mild/supportive if asymptomatic) from **lye/caustic soda (NaOH) & industrial bleach** (**Controloc IV + upper endoscopy within 12–24hr** if drooling/dysphagia/oral burns)!',
        duration: '6–24hr observation',
      },
      {
        drug: '3) Button Battery Ingestion: STAT CXR → Endoscopy < 2hr if Esophageal (or 24–48hr in Stomach if High-Risk!)',
        dose: 'If child **> 1 yr** and ingestion **< 12hr**: give **10 mL honey PO q10min** (up to 6 doses) en route to endoscopy! **Esophageal = emergent endoscopy < 2hr!** **Gastric:** endoscopy within **24–48hr** if age **< 5 yr and battery ≥ 20mm**, symptomatic, or co-ingested magnet!',
        duration: 'Emergent endoscopy < 2hr',
        egpNote:
          'Critical warning: NEVER give honey to infants < 1 yr (risk of Infant Botulism)!',
      },
    ],
    alternatives: [
      'Do NOT stop NAC at 21hr unless ALL **4 stopping criteria (Dart 2023)** are met: **APAP < 10 mcg/mL + INR < 2.0 + normal or decreasing ALT/AST + clinically stable patient**; otherwise continue infusion!',
    ],
    neverDo: [
      'NEVER insert a **blind NG tube**, induce vomiting, perform gastric lavage, give charcoal, or neutralize with acid/vinegar in bleach/lye or kerosene ingestion (esophageal perforation and fatal aspiration pneumonitis!).',
      'NEVER delay CXR or wait for an esophageal button battery to pass in stool (perforates esophagus/aorta within 2hr!), and NEVER stop NAC at 21hr before all 4 stopping criteria are satisfied!',
    ],
    disposition:
      'Paracetamol/strong caustics: Poison Center/Medicine admission; asymptomatic kerosene at 6hr with normal CXR: discharge with red flags; esophageal battery: immediate transfer for emergent endoscopy.',
    patientAdvice: [
      'Never store bleach, kerosene, or lye in water or juice bottles at home; after esophageal battery removal, watch closely for hematemesis or chest pain for 3–4 wk!',
    ],
    redFlags: [
      'Hematemesis or sudden chest pain up to 3–4 wk after esophageal battery removal (fatal delayed aorto-esophageal fistula!)',
      'Severe cough, dyspnea, or desaturation after kerosene, or drooling/hoarseness after lye',
      'RUQ pain or rising ALT/INR after paracetamol overdose',
    ],
  },

  'rx-82': {
    title: 'Scorpion Sting & Snake Bite in Egypt (Egypt MOH Antivenom Protocol)',
    complaint:
      'Scorpion sting (burning pain, diaphoresis, vomiting, hypertension, dyspnea — common in Upper Egypt/governorates) or snake bite (ascending swelling, bleeding, ptosis)',
    prescription: [
      {
        drug: '1) Immediate First Aid: Reassure & Immobilize Limb at Heart Level + Wound Cleaning + Paracetamol + Tetanus',
        dose: 'Remove rings/watches STAT before swelling + draw **CBC, PT/INR, Fibrinogen, renal panel, and 20WBCT clotting test** for snake bite (analgesia with Paracetamol PO/IV only — **NO NSAIDs / Aspirin!**)',
        duration: 'Immediate STAT',
      },
      {
        drug: '2) Scorpion Sting (Grade 2–3 or Children): Scorpion Antivenom (1–5 Amps IV) + Oral Prazosin',
        dose: '**Scorpion Antivenom: 1–5 amps IV** infusion in Normal Saline over 30–60 min (**same dose for child and adult!**) + **Prazosin (Minipress 1–2mg) PO:** **30 mcg/kg pediatric / 0.5–1mg adult**, **repeat after 3hr then q6h** to break catecholamine storm (hold/use caution if **SBP < 90**)!',
        duration: 'ICU / 24hr observation',
        egpNote:
          'Egypt market: Scorpion antivenom is unregistered in retail pharmacies and stocked only at central MOH hospitals & poison centers — keep Adrenaline IM ready at bedside!',
      },
      {
        drug: '3) Snake Bite: Polyvalent Snake Antivenom (4–10 Amps IV) + Egyptian Cobra Neurotoxicity Plan!',
        dose: '**Polyvalent Snake Antivenom: 4–10 amps IV** in Normal Saline over 30–60 min (**same dose for child and adult!**); repeat if **20WBCT / INR** remains prolonged at 6hr · **Egyptian neurotoxic cobra** (ptosis/respiratory weakness): early intubation + **Neostigmine 0.5–1.5mg (0.04 mg/kg child) + Atropine 0.6mg IV (0.02 mg/kg child)**!',
        duration: 'Admit ≥ 24hr',
        egpNote:
          '5x Egypt trap: Epistigmin 0.5mg/mL amp vs Epistigmin 2.5mg/mL vial and Neostigmine 1mg/mL! Snake antivenom is stocked in MOH hospitals.',
      },
    ],
    alternatives: [
      'Grade 1 scorpion sting (isolated local pain in an adult without systemic signs): analgesia (Paracetamol / local Lidocaine) + 4–6hr ER observation.',
    ],
    neverDo: [
      'NEVER perform a **skin sensitivity test for antivenom (WHO Ban)** — unreliable and delays lifesaving therapy; instead keep **Adrenaline IM** at bedside and infuse slowly under close monitoring!',
      'NEVER give **NSAIDs / Aspirin** (worsen coagulopathic bleeding!), NEVER incise the bite, suck venom, or apply a **tourniquet** (causes gangrene and worsens hemotoxic viper injury!).',
      'NEVER inject antivenom IM in snake bite with elevated INR, and NEVER discharge a scorpion-stung child before ≥ 6–12hr observation.',
    ],
    disposition:
      'Pediatric scorpion stings, Grade 2–3 stings, or any symptomatic snake bite: 24hr ICU/ward admission; stable Grade 1: observe 4–6hr then discharge with red flags.',
    patientAdvice: [
      'Calmness and limb immobilization slow systemic venom spread; mark limb circumference with a pen hourly to track swelling progression.',
    ],
    redFlags: [
      'Dyspnea or pink frothy sputum (acute scorpion-induced pulmonary edema)',
      'Gum/wound bleeding, hematuria, or prolonged INR / 20WBCT',
      'Ptosis, dysphagia, or respiratory weakness (neurotoxic cobra!)',
    ],
  },

  'rx-83': {
    title: 'Acute Burns & ER Fluid Resuscitation (ATLS 11th Ed / ABA)',
    complaint:
      'Thermal, electrical, or chemical burn — assess airway first, calculate %TBSA (exclude 1st-degree; use Lund-Browder in children!), and start resuscitation',
    prescription: [
      {
        drug: '1) Cool with Tepid Water 20 min (Caution if > 20% TBSA!) + Remove Rings/Clothing + Airway & CO/Cyanide Check',
        dose: 'Any inhalation injury sign (singed nasal hairs, soot, hoarseness, enclosed-space fire) = **immediate early intubation** + check **COHb & Lactate (suspect cyanide if > 8–10!)**; **avoid excessive cooling in > 20% TBSA** to prevent hypothermia!',
        duration: 'Immediate STAT',
        egpNote:
          'Egypt market: Cyanokit 5g IV is unregistered (0) — NEVER confuse it with Depovit B12 1mg IM (5,000x weaker!).',
      },
      {
        drug: '2) Burn Fluids (≥ 20% Adults · ≥ 10% Children): Ringer Lactate + Glucose Maintenance for Children < 20–30 kg!',
        dose: '**ATLS / Parkland (exclude 1st-degree burns; use Lund-Browder in kids!):** **2 mL x kg x %TBSA** adults (**3 mL** children; **4 mL x kg x %TBSA for high-voltage electrical burns!**) → **half over first 8hr from time of burn**, half over next 16hr (urine target: **0.5 mL/kg/hr adult · 1 mL/kg/hr child · 1–1.5 electrical**). **Mandatory for children < 20–30 kg:** add **dextrose maintenance (D5% + 0.45% NaCl or D5% + RL via 4-2-1 rule)** to prevent fatal hypoglycemia!',
        duration: 'First 24hr from burn time',
      },
      {
        drug: '3) Strong IV Analgesia + Tetanus + Dry Sterile Gauze or Cling Film Prior to Transfer (No Ointments!)',
        dose: '**Morphine / Fentanyl IV** (**2x Egypt trap: Morphine 10 vs 20 mg/mL!**) + **Perfalgan 1g IV** + Tetanus + **dry sterile gauze or Cling Film only before burn-center transfer** (do NOT apply Mebo/Dermazin before burn-unit evaluation!).',
        duration: 'ER & Transfer',
        egpNote:
          'Post-assessment minor home burns: Mebo 0.25% oint (NOT Mebo Scar/C/Sea!); Dermazin (Silver Sulfadiazine) delays healing, forms pseudoeschar, and is contraindicated in < 2 mo, late pregnancy, G6PD, and sulfa allergy!',
      },
    ],
    alternatives: [
      'High-voltage electrical burns: **4 mL/kg/%TBSA** + **24hr ECG monitoring** + check **CK** and urine color (rhabdomyolysis) + raise urine output target to **1–1.5 mL/kg/hr**!',
    ],
    neverDo: [
      'NEVER apply direct ice, toothpaste, flour, or coffee on burns, and NEVER smear **Mebo or Dermazin before urgent transfer to a burn center** (obscures burn depth)!',
      'NEVER forget **dextrose maintenance fluids in children < 20–30 kg** (fatal hypoglycemia!), and NEVER calculate the first 8hr from ER arrival instead of **actual time of burn**!',
      'NEVER prescribe routine prophylactic systemic antibiotics on Day 1 without infection, and NEVER use Dermazin in infants < 2 mo, G6PD, late pregnancy, or sulfa allergy.',
    ],
    disposition:
      'Immediate burn-center transfer for: > 10% deep burns, face/hands/feet/genitalia/major joints, circumferential burns (escharotomy risk), electrical/chemical, or inhalation injury.',
    patientAdvice: [
      'Maintain normothermia, prevent dehydration, and adhere to sterile dressings and burn-center follow-up.',
    ],
    redFlags: [
      'Hoarseness, stridor, or carbonaceous sputum (fatal airway edema!)',
      'Cold pulseless limb with circumferential burn',
      'Tea-colored urine, oliguria, or Lactate > 8',
    ],
  },

  'rx-84': {
    title: 'Severe Hyponatremia & Fatal Overcorrection Ceiling (Na+ < 125 mEq/L)',
    complaint:
      'Na+ < 125 mEq/L with acute neurologic symptoms (seizures, coma, severe vomiting, respiratory arrest) or chronic hyponatremia with osmotic demyelination syndrome (ODS) risk',
    prescription: [
      {
        drug: '1) Acute Seizures or Coma ONLY: Hypertonic Saline 3% IV Bolus (Safe Peripherally!)',
        dose: '**Adult:** **100–150 mL 3% NaCl IV** over 20 min · **Pediatric:** **2–3 mL/kg IV (max 100–150 mL)** over 10–20 min (repeat once or twice only until seizures stop or Na+ rises by **4–6 mEq/L** only!)',
        duration: 'ER STAT',
        egpNote:
          'Egypt market: 3% Sodium Chloride is available (250/500 mL Otsuka / Ultimate / Mottahedoon) and safe for bolus via peripheral IV cannula!',
      },
      {
        drug: '2) Without Severe Neurologic Symptoms: Treat by Volume Status & Rule Out Adrenal/Thyroid Failure!',
        dose: 'Hypovolemic → cautious Normal Saline · Euvolemic (SIADH) → fluid restriction after **ruling out adrenal insufficiency (rx-86) and hypothyroidism** · Hypervolemic (HF/cirrhosis) → fluid restriction + diuretics + check Na+ q4–6h.',
        duration: 'During admission',
      },
      {
        drug: '3) Monitor Correction Ceiling & Hourly Urine Output + Overcorrection Rescue (D5W + Desmopressin)',
        dose: 'General ceiling: **≤ 10 mEq/L in first 24hr** (**≤ 8 mEq/L/d** thereafter); **strict ≤ 6–8 mEq/L cap in high ODS-risk** (cirrhosis, malnutrition, alcoholism, Na+ ≤ 105, hypokalemia)! If urine jumps > 100 mL/hr or Na+ rises too fast → **D5W IV** + **Desmopressin (Minirin 4mcg/mL): 1–2 mcg (= 0.25–0.5 mL) IV/SC q6–8h** STAT!',
        duration: 'First 48hr',
        egpNote:
          'Egypt market: Minirin 4mcg/mL amp is available — measure precisely (1–2 mcg = 0.25–0.5 mL only)!',
      },
    ],
    alternatives: [
      'Always exclude pseudohyponatremia by calculating glucose-corrected Na+: add **1.6 per 100 mg/dL glucose above 100** (and **2.4** when glucose **> 400 mg/dL**!).',
    ],
    neverDo: [
      'NEVER exceed **≤ 10 mEq/L in first 24hr** (or **≤ 6–8 mEq/L in high ODS-risk**: cirrhosis, malnutrition, alcohol, Na+ ≤ 105, hypokalemia — causes permanent paralysis/coma from ODS!).',
      'NEVER infuse 3% NaCl rapidly in asymptomatic chronic hyponatremia, and NEVER diagnose SIADH before ruling out adrenal insufficiency (rx-86) and hypothyroidism.',
    ],
    disposition:
      'Immediate ICU / Intermediate Care admission for any Na+ < 120 or symptomatic patient with q4h serum Na+ checks.',
    patientAdvice: [
      'Review offending drugs (thiazides, SSRIs, Carbamazepine) and follow prescribed daily fluid limits.',
    ],
    redFlags: [
      'Seizures or deteriorating consciousness',
      'Sudden brisk aquaresis > 100–150 mL/hr (heralds fatal rapid Na+ overcorrection!)',
      'New dysphagia or limb weakness 2–6d post-correction (ODS)',
    ],
  },

  'rx-85': {
    title: 'Acute Thyroid Storm — Mandatory Sequence (Burch-Wartofsky ≥ 45)',
    complaint:
      'High fever > 39°C + tachycardia > 140 or rapid AF + agitation/delirium or HF/jaundice in hyperthyroidism (Burch-Wartofsky ≥ 45)',
    prescription: [
      {
        drug: '1) Rate Control & Block T4→T3 Conversion: Propranolol (If No HF/Asthma!) or ICU Esmolol IV',
        dose: '**Propranolol (Inderal) 60–80mg PO q4–6h** (or **Mayestrotense 1mg/mL: 0.5–1mg IV slowly over 10 min** on monitor) · **In acute thyrotoxic HF or asthma:** **NO Propranolol** — use **Esmolol IV (Brevibloc)** cautiously titrated in ICU!',
        duration: 'Immediate STAT',
      },
      {
        drug: '2) Block Hormone Synthesis FIRST (≥ 1hr Before Iodine!): PTU (Thyrocil) or Carbimazole (Thyrocarbin)',
        dose: '**PTU (Thyrocil 50mg): 500–1000mg PO/NG load** then **250mg q4h** (preferred in storm & 1st trimester — monitor LFTs!) or **Carbimazole (Thyrocarbin 5/20mg): 20mg PO/NG q4–6h** (max **≤ 120mg/d**).',
        duration: 'Immediate STAT',
        egpNote:
          'Egypt market: Thyrocarbin 5/20mg is available when Neomercazole is scarce; Thyrocil 50mg for PTU.',
      },
      {
        drug: "3) At Least 1 Full Hour After PTU/Carbimazole: Lugol's Iodine (Hospital Compounding Only!)",
        dose: "**5–10 drops Lugol's Iodine PO/NG q6–8h** (**≥ 60 min AFTER antithyroid drug** to prevent worsening storm!). (Central hospital compounding only — unregistered in retail pharmacies!)",
        duration: '1hr after Step 2',
        egpNote:
          "Fatal warning: NEVER administer topical Betadine antiseptic orally as a substitute for Lugol's Iodine!",
      },
      {
        drug: '4) Hydrocortisone (300mg IV Load then 100mg q8h!) + Paracetamol Antipyresis + Treat Precipitant',
        dose: '**Hydrocortisone (Solu-Cortef): 300mg IV load STAT** then **100mg IV q8h** + cooling blankets & **Perfalgan 1g IV** + IV fluids & treat triggering infection.',
        duration: 'ICU admission',
        egpNote:
          '5x Egypt trap: Solu-Cortef 100mg vs Sigmacortin 500mg — verify vial strength before injection!',
      },
    ],
    alternatives: [
      'Add **Cholestyramine 4g PO** (**Cholestran / Quantamash 4g**) q6h to bind enterohepatic thyroid hormones in refractory storm.',
    ],
    neverDo: [
      'NEVER give **Propranolol** in **acute thyrotoxic heart failure, shock, or asthma** (triggers fatal cardiogenic shock or severe bronchospasm — use cautious Esmolol IV in ICU!).',
      "NEVER give Lugol's Iodine less than 1hr after PTU/Carbimazole, and NEVER give oral **Betadine**!",
      'NEVER use **Aspirin / Salicylates** and avoid **NSAIDs** for antipyresis in thyroid storm (displace free T4 from binding proteins and amplify toxicity!).',
    ],
    disposition:
      'Immediate ICU admission on continuous ECG monitoring; mortality is high without prompt multi-step therapy.',
    patientAdvice: [
      'Strict lifelong adherence to antithyroid therapy after stabilization — never stop abruptly.',
    ],
    redFlags: [
      'Declining consciousness or coma',
      'Acute heart failure or cardiogenic shock',
      'Jaundice and severe transaminitis',
    ],
  },

  'rx-86': {
    title: 'Acute Adrenal Crisis (ER Protocol)',
    complaint:
      'Fluid-refractory hypotension + abdominal pain, vomiting, severe prostration + hyponatremia, hyperkalemia, and hypoglycemia (especially abrupt steroid withdrawal or Addison disease)',
    prescription: [
      {
        drug: '1) Hydrocortisone (Solu-Cortef) 100mg IV/IM STAT Adult + Pediatric Dosing (Do NOT Wait for Cortisol!)',
        dose: 'Draw quick blood sample (Cortisol / ACTH if feasible) → inject STAT **Adult: 100mg IV STAT (or 100mg IM STAT if IV access delayed!)** then **50mg IV q6h** (or 200mg/24hr infusion) · **Pediatric (50–100 mg/m²):** **< 3 yr: 25mg**, **3–12 yr: 50mg**, **> 12 yr: 100mg IV/IM**!',
        duration: 'STAT then 24–48hr',
        egpNote:
          '5x Egypt trap: Solu-Cortef 100mg vs Sigmacortin 500mg — inspect vial carefully before reconstitution!',
      },
      {
        drug: '2) Fluid & Glucose Resuscitation: 0.9% Normal Saline (NO Plain D5W!) + Monitor Na+ & Urine q4–6h',
        dose: '**Adult:** **1L 0.9% Normal Saline** over 1st hr then 2–3L over 24hr · **Pediatric:** **20 mL/kg 0.9% Normal Saline** + **D25% / D10%** for hypoglycemia + treat precipitant + **monitor urine output & Na+ q4–6h** to prevent rapid Na+ jump (ODS)!',
        duration: 'First 24hr',
      },
    ],
    alternatives: [
      'If Hydrocortisone is momentarily unavailable: give **Dexamethasone 4mg IV STAT** (**Egypt trap: Epidron / Dexamethasone 8mg/2mL amp → 4mg = 1 mL only!**), noting it lacks **mineralocorticoid** activity and must be switched rapidly to Hydrocortisone! (Later PO maintenance: **Cortilon / Astonin-H 0.1mg**).',
    ],
    neverDo: [
      'NEVER delay Hydrocortisone 100mg IV/IM waiting for lab Cortisol results (fatal delay!), and NEVER neglect monitoring urine output and Na+ post-steroid (abruptly shuts off ADH causing aquaresis and rapid Na+ overcorrection/ODS!).',
      'Avoid hypotonic fluids like **plain D5W** (worsens hyponatremia!); Fludrocortisone is unnecessary while on Hydrocortisone 200mg/d (sufficient mineralocorticoid activity at this dose).',
    ],
    disposition:
      'Immediate ICU / Intermediate Care admission monitoring BP, urine output, Na+, K+, and RBS.',
    patientAdvice: [
      'Sick Day Rules: double oral steroid dose during fever/intercurrent illness and carry an adrenal insufficiency emergency medical alert card.',
    ],
    redFlags: [
      'Persistent hypotension despite saline and Hydrocortisone (call ICU for Noradrenaline and rule out sepsis)',
      'Severe hyperkalemia with ECG changes or rapid Na+ spike with brisk diuresis',
      'Recurrent hypoglycemia or altered mentation',
    ],
  },

  'rx-87': {
    title: 'Acute Bacterial Meningitis (NICE NG240 2024)',
    complaint:
      'High fever + severe headache + neck stiffness + altered mentation or petechial rash (hourly fatal emergency!)',
    prescription: [
      {
        drug: '1) Droplet Isolation + 2 Blood Cultures + Dexamethasone (NICE NG240 Cutoffs & 8mg/2mL Amp Trap!)',
        dose: '**Routine for > 3 mo:** **Adult: Dexamethasone 10mg IV q6h x 4d** (**Egypt trap: Epidron / Dexamethasone 8mg/2mL = 4mg/mL so 10mg = 2.5 mL, NOT 1 amp! Sedico 5mg/1mL = 2 amps!**) · **Children > 3 mo: 0.15 mg/kg IV q6h (max 10mg/dose)** · **28d–3 mo:** specialist advice; **NOT routine in neonates ≤ 28d!** Give before/with 1st antibiotic (may start up to **12hr** post-1st dose per NICE or 4hr ESCMID) and **STOP immediately if Listeria confirmed!**',
        duration: 'q6h x 4d',
      },
      {
        drug: '2) Meningitic-Dose IV Antibiotics STAT (< 1hr of Arrival — Do NOT Wait for CT or LP!)',
        dose: '**Ceftriaxone 2g IV q12h** (pediatric: **100 mg/kg/d ÷ 2, max 4g/d** — **IV vial only!**) + **Vancomycin:** adult **load 25–30 mg/kg IV (max 3g)** then 15–20 mg/kg q8–12h · child **15 mg/kg IV q6h**.',
        duration: '10–14d IV',
        egpNote:
          'Egypt traps: Cefaxone 1g IM contains lidocaine and is forbidden IV (use IV vial only!); meningitic dose is 4g/d NOT 1g!',
      },
      {
        drug: '3) Listeria Coverage (> 50 yr / Pregnant / Immunocompromised / < 3 mo): Ampicillin IV (Epicocillin / Ampicillin-Nile)',
        dose: '**Adult:** **Ampicillin 2g IV q4h** · **Pediatric:** **50–75 mg/kg IV q6h** (add **Acyclovir 10 mg/kg IV q8h** if HSV encephalitis suspected with behavior change or focal seizures).',
        duration: '14–21d if Listeria',
      },
    ],
    alternatives: [
      'Severe beta-lactam anaphylaxis: **Meropenem 2g IV q8h** (< 1% cross-reactivity and covers Listeria!) — or **Moxiflox 400mg IV + Vancomycin + NG TMP-SMX for Listeria** (Egypt market: IV TMP-SMX is unregistered — 0!).',
      'CT Brain before LP ONLY if: immunocompromised, CNS disease history, new seizures, papilledema, altered consciousness, or focal deficit — always give Dexamethasone + antibiotics BEFORE CT!',
      'Meningococcal close-contact prophylaxis: **non-pregnant adult:** Ciprofloxacin 500mg PO single dose · **pregnant:** **Ceftriaxone 250mg IM** (avoid Cipro & Rifampicin!) · **children:** **Ceftriaxone 125mg IM (< 15 yr)** or **Rifactine / Rimactane 2% syrup (10 mg/kg PO q12h x 2d)**!',
    ],
    neverDo: [
      'NEVER delay IV antibiotics waiting for CT or LP, and NEVER continue Dexamethasone if **Listeria** is isolated!',
      'NEVER give **Ciprofloxacin prophylaxis to pregnant women or children**, NEVER give **Ceftriaxone to neonates ≤ 28d** (use Ampicillin + Cefotaxime only!), and NEVER inject lidocaine-containing Cefaxone IM IV!',
    ],
    disposition:
      'Immediate ICU / Fever Hospital admission + age/pregnancy-appropriate chemoprophylaxis for household contacts if meningococcal.',
    patientAdvice: [
      'Notify household close contacts immediately to receive age- and pregnancy-appropriate prophylactic medication if Neisseria meningitidis is confirmed.',
    ],
    redFlags: [
      'Rapidly spreading petechiae/purpura (Meningococcemia — fatal shock!)',
      'Dropping GCS or unequal pupils (herniation)',
      'Refractory seizures or hypotension',
    ],
  },

  'rx-88': {
    title: 'Hemorrhagic Shock, Major Trauma & Tension Pneumothorax (ATLS 11th Ed 2025)',
    complaint:
      'MVC / stab / fall with hypotension, tachycardia, or severe dyspnea with unilateral absent breath sounds and distended neck veins',
    prescription: [
      {
        drug: '1) ATLS 11th Primary Survey (xABCDE): Stop Exsanguination First + Balanced Transfusion + Calcium!',
        dose: '**xABCDE** (control catastrophic external bleeding first!) + 2 large-bore 16G IVs + eFAST + **1L warmed Ringer Lactate** → balanced **1:1:1 transfusion (PRBCs:FFP:Platelets)** + **Calcium Gluconate 10% (1–3g IV) per 4–6 blood units** to prevent lethal hypocalcemia (**Diamond of Death** — NO Cal-D B12!). **TBI exception:** NEVER allow **SBP < 100–110**!',
        duration: 'Immediate STAT',
      },
      {
        drug: '2) Kapron / Hemokapron (Tranexamic Acid 500mg/5mL): Mandatory Within ≤ 3hr for Hemorrhage & Mild/Mod TBI!',
        dose: '**Adult:** **1g (= 2 amps of 500mg/5mL)** IV over 10 min then **1g IV infusion over 8hr** · **Pediatric:** **15 mg/kg (max 1g)** IV then 2 mg/kg/hr (reduces mortality in bleeding CRASH-2 & mild/moderate TBI CRASH-3 ONLY within ≤ 3hr!).',
        duration: 'Within first 3hr only',
        egpNote:
          'Egypt market: Kapron / Hemokapron amp is 500mg/5mL (1g = 2 amps)!',
      },
      {
        drug: '3) Tension Pneumothorax (Clinical Diagnosis — No X-Ray!): Immediate Needle Decompression!',
        dose: 'STAT **Needle Decompression** at **4th or 5th ICS anterior/mid-axillary line (AAL/MAL) in adults** (or **2nd ICS mid-clavicular line MCL in children**), followed immediately by **Chest Tube (ICT)**!',
        duration: 'Lifesaving procedure STAT',
      },
    ],
    alternatives: [
      'For life-threatening extremity arterial hemorrhage uncontrolled by direct pressure: apply a commercial tourniquet proximal to the bleed and record exact application time!',
    ],
    neverDo: [
      'NEVER wait for CXR to diagnose tension pneumothorax (decompress immediately!), and NEVER initiate Kapron (TXA) > 3hr post-injury (increases mortality per CRASH-2!).',
      'NEVER apply permissive hypotension in **Traumatic Brain Injury (TBI)** (maintain **SBP ≥ 100–110** for cerebral perfusion!), NEVER flood bleeding trauma patients with cold normal saline liters, and NEVER skip **calcium replacement** during massive transfusion!',
    ],
    disposition:
      'Immediate Trauma/Surgery team activation → emergent OR / ICU per eFAST and resuscitation response.',
    patientAdvice: [
      'Closely track core temperature (warm fluids/blankets), ionized calcium, ABG, and hemoglobin.',
    ],
    redFlags: [
      'Persistent hypotension despite fluids and blood (active internal bleeding — OR STAT!)',
      'GCS drop ≥ 2 points or anisocoria',
      'Free intraperitoneal or pericardial fluid on eFAST',
    ],
  },

  'rx-89': {
    title: 'Hypertensive Emergency with Acute End-Organ Damage (AHA/ACC 2025)',
    complaint:
      'BP ≥ 180/120 with acute target-organ damage (encephalopathy/seizures, ICH, aortic dissection, chest pain, pulmonary edema, or AKI)',
    prescription: [
      {
        drug: '1) General Rule (Encephalopathy / Renal): Egypt IV Labetalol (Rotalabtal / Labipress 5mg/mL) — Lower MAP 15–25%!',
        dose: '**Labetalol IV:** **20mg IV bolus** then **20–80mg IV q10min** or infusion **1–2 mg/min** (**max 300mg!**) to lower MAP 15–25% over 1st hr — **STRICTLY CONTRAINDICATED in asthma, bradycardia, AV block, or acute decompensated HF!**',
        duration: '1st hr then gradual',
        egpNote:
          'Egypt market: IV Nicardipine is completely unregistered (0; only Pelcard SR capsules exist!) — actual IV options are Labetalol (Rotalabtal/Labipress), Nitroglycerin, Esmolol, and Nitroprusside last-resort in ICU!',
      },
      {
        drug: '2) Aortic Dissection Exception: Drop HR First with Esmolol (Brevibloc), Then Lower BP!',
        dose: 'Lower **HR < 60** first with **Esmolol IV (Brevibloc)** (or Labetalol) → then reduce **SBP < 120** within **20 min** (NEVER give vasodilator before beta-blocker!).',
        duration: 'Emergency within 20 min',
      },
      {
        drug: '3) Pulmonary Edema / ACS Exception: Nitroglycerin IV (Tridil / Nitroprinz) — Target SBP < 140 (Preeclampsia: rx-73)',
        dose: '**Tridil / Nitroprinz IV** starting 10–20 mcg/min titrated to **SBP < 140** (+ Lasix for edema) · For ischemic stroke see rx-47 · **Nitroprusside (Nipruss / Nitriate)** is ICU last resort only due to cyanide toxicity!',
        duration: 'ICU / CCU admission',
        egpNote:
          '5x Egypt trap: Tridil 50mg/10mL (= 5mg/mL) vs Nitroprinz / Nitronal 50mg/50mL (= 1mg/mL)!',
      },
    ],
    alternatives: [
      'In **Acute Intracerebral Hemorrhage (ICH):** smoothly lower **SBP to 130–140 mmHg** (avoid precipitous drops > 60 mmHg in 1hr).',
      'In **Pheochromocytoma or Cocaine Crisis:** benzodiazepines + alpha-blocker **Phentolamine (Rogitamine 10mg/mL)** — **NEVER give unopposed beta-blocker!**',
    ],
    neverDo: [
      'NEVER give **Labetalol** in **asthma, bradycardia, AV block, or acute HF**, and NEVER give an unopposed beta-blocker in **cocaine or pheochromocytoma crisis** (paradoxical lethal hypertension)!',
      'NEVER give sublingual Epilat capsule or crash BP abruptly to 120/80, and NEVER give vasodilators (Nitroprusside/Hydralazine) before beta-blocker in aortic dissection!',
    ],
    disposition:
      'Immediate ICU / CCU admission with tight BP titration and organ-specific therapy.',
    patientAdvice: [
      'Transition gradually to oral antihypertensives over 24–48hr once target-organ injury stabilizes.',
    ],
    redFlags: [
      'Tearing chest pain radiating to back with inter-arm BP differential (Aortic Dissection)',
      'Hemiparesis, slurred speech, or seizures',
      'Severe dyspnea (Pulmonary Edema) or anuria',
    ],
  },

  'rx-90': {
    title: 'Dog/Animal Bites & Egyptian Rabies PEP Protocol (MOH / WHO)',
    complaint:
      'Dog, cat, or stray animal bite/scratch (bleeding or abraded wound) — Egypt MOH & WHO Rabies post-exposure prophylaxis',
    prescription: [
      {
        drug: '1) Deep Continuous Wound Washing with Running Water & Soap for 15 Full Minutes + Povidone-Iodine!',
        dose: 'Single most important step worldwide — **removes ~90% of rabies virus locally!** Leave wound open (do NOT suture deep bite wounds!)',
        duration: 'STAT 15 full min',
      },
      {
        drug: '2) Rabies Vaccine (Verorab / Rabipur) IM Deltoid + Rabies Immunoglobulin (HRIG / ERIG) for Category III!',
        dose: '**Vaccine (Cat II & III):** Egypt MOH default **5 doses IM (Days 0, 3, 7, 14, 28 — mandatory in immunocompromised)** (WHO accepts 4-dose 0, 3, 7, 14 in immunocompetent) into **Deltoid** (anterolateral thigh in infants **< 2 yr**). **Previously fully vaccinated:** **2 booster doses only (Days 0 & 3), NO RIG!** · **Cat III RIG:** **HRIG = 20 IU/kg** (**Berirab P 150 IU/mL**: 300/750/1500 IU amps) or **ERIG = max 40 IU/kg (do NOT exceed)** (dilute 2–3x in saline for multiple wounds; **WHO update: infiltrate as much as anatomically feasible into/around wounds only — distant IM injection of remainder is NOT mandatory!** Give up to **Day 7** after 1st vaccine!).',
        duration: 'Egypt 5-dose schedule (d0–28)',
        egpNote:
          'If ERIG/HRIG is unavailable in ER: refer immediately to the MOH Rabies Center / Fever Hospital same day! NEVER inject RIG and vaccine in the same syringe or same limb!',
      },
      {
        drug: '3) Prophylactic Antibiotics vs Pasteurella & Anaerobes (Augmentin) + Tetanus (TT/TIG)',
        dose: '**Adult:** **Augmentin 1g PO q12h** · **Pediatric:** **Augmentin 45 mg/kg/d (amoxicillin component) PO ÷ 2** (457/600 susp) — **x 3–5d prophylaxis** (cat bites/hand/face/deep/immunocompromised) or **x 7–10d established infection** + Tetanus assessment (rx-37).',
        duration: '3–5d prophylaxis (7–10d infection)',
      },
    ],
    alternatives: [
      'Penicillin allergy (non-pregnant adult): **Doxycycline 100mg PO q12h + Metronidazole 500mg PO q8h** (or Clindamycin + Ciprofloxacin).',
      'Penicillin allergy (**pregnant or child < 8 yr**): **Cefuroxime / Ceftriaxone + Flagyl** (if non-anaphylactic) or **TMP-SMX + Clindamycin (Dalacin C)** (avoid TMP-SMX in 1st & 3rd trimesters!).',
    ],
    neverDo: [
      'NEVER inject rabies vaccine into the **gluteal muscle** (complete immunization failure! Use **Deltoid** or infant < 2 yr anterolateral thigh only!).',
      'NEVER inject **HRIG / ERIG** in the same syringe or limb as vaccine, NEVER exceed max dose (**20 IU/kg HRIG / 40 IU/kg ERIG**), and NEVER give RIG after **Day 7** of vaccine or to previously fully vaccinated patients!',
      'NEVER suture animal bite wounds (especially hand, foot, or deep punctures); cosmetic facial wounds require local RIG infiltration first and specialist closure!',
    ],
    disposition:
      'Immediate structured referral to the governorate MOH Rabies Unit / Fever Hospital to complete vaccination and Category III RIG without delay.',
    patientAdvice: [
      'Strictly complete all rabies vaccine dates (Days 0, 3, 7, 14, 28) — rabies is 100% fatal once symptomatic, yet 100% preventable with prompt PEP!',
    ],
    redFlags: [
      'Face, neck, or fingertip bites (shortest incubation — urgent RIG!)',
      'Rapidly advancing erythema, swelling, or pus within 24hr (Pasteurella infection)',
      'Fever or paresthesia at bite site',
    ],
  },

  'rx-91': {
    title: 'Perforated Peptic Ulcer & Acute Peritonitis (ER Pre-Op)',
    complaint:
      'Sudden knife-like abdominal pain rapidly generalizing + board-like rigidity + tachycardia (history of NSAIDs or PUD)',
    prescription: [
      {
        drug: '1) Emergency Pre-Op Prep: NPO + 2 Large-Bore IVs + Balanced Crystalloids + Labs/Cross-Match + Rapid Imaging',
        dose: '**IV-contrast CT Abdomen** is most sensitive if stable or if plain X-ray is inconclusive (**Erect CXR** if CT unavailable or as rapid initial screen) — **NEVER delay surgical consult for imaging!** **NG tube** is NOT mandatory for all (only for vomiting/distension or surgeon/anesthesia preference).',
        duration: 'Immediate STAT',
      },
      {
        drug: '2) Broad-Spectrum Peritonitis IV Antibiotics ± Controloc (Pantoprazole) IV',
        dose: '**Stable community-acquired:** **Cefaxone 2g IV + Flagyl 500mg IV** (Gram-negative + anaerobes). **Septic shock / nosocomial / ESBL risk:** **Tazocin 4.5g IV** or **Meropenem 1g IV** (renal-adjusted! Antifungal only for select high-risk patients, not routine). + **Controloc 80mg IV** then 40mg IV q12h (do not delay OR; not a substitute for high-dose bleeding-ulcer infusion!).',
        duration: 'Pre-op STAT',
      },
      {
        drug: '3) Balanced IV Analgesia (Perfalgan 1g IV / Fentanyl) + Urgent General Surgery Call for OR',
        dose: 'Titrated IV analgesia does NOT mask surgical signs and reduces pain shock until operative source control (absolute priority)',
        duration: 'Until OR',
      },
    ],
    alternatives: [
      'If patient cannot stand for Erect CXR and CT is unavailable: perform Left Lateral Decubitus X-ray without delaying OR in an unstable rigid abdomen.',
    ],
    neverDo: [
      'NEVER give PO food, water, oral medications, or enemas to a patient with a rigid abdomen, and NEVER discharge with an outpatient Rx!',
      'NEVER mix Ceftriaxone (Cefaxone) with Ringer Lactate or any calcium-containing fluid in the same IV line or Y-site (separate and flush with Normal Saline!).',
      'NEVER delay surgical consultation or source control awaiting imaging or PPI.',
    ],
    disposition:
      'Urgent General Surgery admission → emergent OR for perforation repair and peritoneal lavage.',
    patientAdvice: [
      'Post-op recovery: eradicate H. pylori and permanently discontinue NSAIDs.',
    ],
    redFlags: [
      'Board-like abdominal rigidity',
      'Hypotension and tachycardia (Septic Shock)',
      'Free subdiaphragmatic air on X-ray or CT',
    ],
  },

  'rx-92': {
    title: 'Acute Epistaxis ER Protocol',
    complaint:
      'Active nasal bleeding in ER — rapid BP and anticoagulant check, distinguishing anterior (90%) vs posterior bleeding',
    prescription: [
      {
        drug: '1) Sit Upright Leaning Forward + Continuous Pinch of Soft Anterior Cartilage for 15 Min (Trotter)',
        dose: 'Sit patient leaning **forward** + firm continuous compression of soft anterior nasal alae for **15 uninterrupted min** (do not peek!) + cold compress + check BP and INR/CBC',
        duration: 'First 15 min STAT',
      },
      {
        drug: '2) If Bleeding Persists: Cotton Pledget Soaked in Afrin (Oxymetazoline), Otrivin (Xylometazoline), or Topical Kapron (TXA) Amp ± Cautery',
        dose: 'Gently clear clot then insert pledget soaked in **Afrin (Oxymetazoline)** or **Otrivin (Xylometazoline)** (caution in severe HTN/CAD) or **Kapron amp (500mg/5mL)** with pressure **10–15 min**; if clear anterior source visualized → **Silver Nitrate chemical cautery** by ENT/experienced clinician!',
        duration: 'ER acute management',
      },
      {
        drug: '3) Refractory Anterior Bleed: Anterior Nasal Packing (Absorbable Pack if on Anticoagulants / Bleeding Disorder!)',
        dose: 'In anticoagulated/coagulopathic patients use **absorbable packing** (Surgicel / Gelfoam / Nasopore) instead of Merocel/gauze; do NOT prescribe routine prophylactic antibiotics for every anterior pack (decide by pack type, risk factors, infection, and local protocol) with ENT follow-up in 48–72hr for non-absorbable removal',
        duration: 'ENT follow-up 48–72hr',
      },
    ],
    alternatives: [
      'Posterior epistaxis (profuse blood down pharynx, bilateral bleeding, or failed anterior pack): immediate ENT consult for posterior packing (Foley/Rapid Rhino) + admission and airway monitoring.',
    ],
    neverDo: [
      'NEVER tilt the head backward (drains blood into stomach and airway causing vomiting and aspiration!).',
      'NEVER aggressively slash BP with sublingual Epilat for reactive BP elevation during epistaxis (controlling bleeding and anxiety lowers BP naturally!).',
      'Do NOT prescribe routine prophylactic antibiotics for every anterior nasal pack without clear indication or local policy.',
    ],
    disposition:
      'Safe discharge after complete hemostasis and 30 min observation; admit with airway monitoring and ENT consult for posterior bleeding, hypotension, or severe high-INR active hemorrhage.',
    patientAdvice: [
      'Avoid nose blowing, nose picking, hot showers, or heavy lifting for 48hr, and moisturize nares gently with plain petroleum jelly.',
    ],
    redFlags: [
      'Profuse posterior blood dripping down throat from both nostrils (Posterior Epistaxis — admit & monitor airway!)',
      'Dizziness, hypotension, or tachycardia',
      'Severe/life-threatening bleeding on Warfarin with elevated INR → anticoagulation reversal per severity (typically IV Vitamin K + 4-Factor PCC; FFP only if PCC unavailable) under specialist care',
    ],
  },

  'rx-93': {
    title: 'Pediatric Febrile Seizures & Status Epilepticus (ER Protocol)',
    complaint:
      'Actively seizing child in ER or post-ictal after fever-associated seizure — airway protection, STAT RBS, and weight-based termination if > 5 min',
    prescription: [
      {
        drug: '1) Minutes 0–5: ABC + O2 + STAT RBS! (Matches rx-26: IV D10W for Hypoglycemia!)',
        dose: 'Left lateral recovery position + protect head — **NEVER put anything inside the child\'s mouth!** If **RBS < 60** (or < 45 in neonate first 48hr): **D10W 2 mL/kg IV** slowly (APLS/neonates; or **2–5 mL/kg** PALS for > 1 mo in severe hypoglycemia; max **25g**) + start D10W maintenance and recheck RBS in 15 min!',
        duration: 'STAT 0–5 min',
      },
      {
        drug: '2) Minutes 5–10 (1st-Line — Max 2 Doses): Midazolam (Dormicum / Midathetic) or Diazepam IV (Neuril / Epival / Valpam)',
        dose: '**With IV:** **Midazolam 0.15–0.2 mg/kg IV** (max **5–10mg**) or **Diazepam IV (Neuril / Epival 10mg/2mL · Valpam 5mg/mL) 0.15–0.2 mg/kg** (NOT 0.3! max **5mg if < 5 yr**, **10mg if ≥ 5 yr**) slowly **≤ 2 mg/min** · **No IV:** **Midazolam IM 0.2 mg/kg** (5mg for 13–40 kg · 10mg for > 40 kg), **IN 0.2 mg/kg**, or **Buccal 0.3–0.5 mg/kg** (max **10mg**) — or if Midazolam unavailable: **Rectal Diazepam** (0.5 mg/kg 2–5 yr · 0.3 mg/kg 6–11 yr · 0.2 mg/kg ≥ 12 yr, max 10mg) using IV amp via needleless syringe!',
        duration: 'Repeat ONCE after 5 min max',
        egpNote:
          'Fatal Egypt traps (matches rx-46): 5x trap between Dormicum 5mg/5mL (= 1mg/mL) vs Midathetic 5mg/mL & Dormicum 15mg/3mL (= 5mg/mL)! Valium is PO only and Stesolid rectal tubes do NOT exist in Egypt (0)!',
      },
      {
        drug: '3) Minutes 10–20 (2nd-Line): Tiratam IV (Levetiracetam), Phenytin IV (Phenytoin), or Depalept IV (Valproate)',
        dose: '**Levetiracetam (Tiratam 500mg/5mL): 60 mg/kg IV (max 4,500mg)** over 10–15 min (safest!) · or **Phenytoin (Phenytin 100mg/2mL or 250mg/5mL / Epilog / Phentolept): 20 mg/kg IV (max 1,500mg)** in **Normal Saline ONLY** at **≤ 1 mg/kg/min (max 50 mg/min)** on ECG & BP monitor! · or **Valproate (Depalept 500mg/5mL): 40 mg/kg IV (max 3,000mg)** over 10 min (**ONLY if ≥ 2 yr and no liver/mitochondrial disease or pregnancy!**)',
        duration: 'IV loading dose STAT',
        egpNote:
          'Egypt traps (matches rx-46): Epanutin is PO only (0 amps), Phenytin has two strengths (100mg/2mL & 250mg/5mL); NEVER inject Phenytoin IM even if Phentolept label states IM!',
      },
    ],
    alternatives: [
      '**Neonatal seizures (≤ 28d):** **Phenobarbital 20 mg/kg IV** slowly after excluding hypoglycemia (D10W) and hypocalcemia (Egypt note: IV Phenobarbital is NICU-only; retail **Sominaletta** is IM only — rx-46!).',
      '**Simple febrile seizure** (6 mo–5 yr, generalized, < 15 min, once in 24hr, full baseline recovery): no EEG, CT, or chronic AEDs needed — treat fever source (rx-30) and reassure parents!',
    ],
    neverDo: [
      'NEVER give **more than 2 doses of benzodiazepines** (acute respiratory arrest risk — advance STAT to 2nd-line!), and NEVER restrain limbs or force objects into the mouth.',
      'NEVER give **Phenytoin** for **toxin-induced seizures (TCA / Tramadol — matches rx-46)**, NEVER dilute it in **D5W** (precipitates!) or inject IM (even if Phentolept says IM!), and NEVER give **Valproate (Depalept)** under **< 2 yr** or in liver/mitochondrial disease!',
      '**AAP Rule:** **Antipyretics (Paracetamol/Ibuprofen) do NOT prevent recurrent febrile seizures** (give for comfort only!); NEVER omit **LP** with any meningeal sign or in an unimmunized (Hib/PCV) or antibiotic-pretreated **6–12 mo** infant!',
    ],
    disposition:
      'Simple febrile seizure with full return to baseline and identified fever source: discharge after observation and parent reassurance; complex seizure, < 6 mo, or status epilepticus: Pediatrics / PICU admission.',
    patientAdvice: [
      'Simple febrile seizures are completely benign and do not cause brain damage; antipyretics improve comfort but do not prevent recurrence; train parents to place the child on their side, time the event, and rush to ER if > 5 min.',
    ],
    redFlags: [
      'Seizure lasting > 5 min or recurring within 24hr',
      'Focal/unilateral seizure, failure to regain baseline alertness, or age < 6 mo',
      'Neck stiffness, bulging fontanelle, or petechial rash (suspect meningitis — rx-87!)',
    ],
  },

  'rx-94': {
    title: 'Pediatric Diabetic Ketoacidosis (DKA & Cerebral Edema — ISPAD 2022–2024)',
    complaint:
      'Child with vomiting, abdominal pain, Kussmaul breathing, acetone breath, RBS > 200, and pH < 7.3 or HCO3 < 18 mmol/L with beta-OHB ≥ 3 (ISPAD 2022–2024 — brain protection is #1 priority!)',
    prescription: [
      {
        drug: '1) Initial Fluids (ISPAD 2022–2024 / PECARN FLUID): 0.9% Normal Saline 10 mL/kg Bolus (up to 10–20 mL/kg) → Gradual Deficit Replacement',
        dose: 'Initial **10 mL/kg** bolus (up to **10–20 mL/kg** per dehydration/shock) of **0.9% Normal Saline** over **20–30 min** (repeat if shock persists!) → then replace deficit + maintenance evenly over **24–48hr** with **0.9% NaCl** or **(0.45%–0.9% NaCl)** (**NEVER hypotonic 0.18% NaCl / D4.3% in Egypt!**)',
        duration: '1st hr then 24–48hr',
      },
      {
        drug: '2) Insulin ≥ 1hr After Fluids & Confirming K+ ≥ 3.5: Actrapid 0.05–0.1 unit/kg/hr IV + KCl + (D5% / D10%)',
        dose: '**Critical ISPAD 2022–2024 rule: if K+ < 3.5 mmol/L → DELAY insulin and replace K+ first!** When K+ ≥ 3.5 start **0.05–0.1 unit/kg/hr IV** (start 0.05 if < 5 yr; NO IV bolus!) + add **KCl (40 mmol/L in bag, max rate ≤ 0.5 mmol/kg/hr)** once voiding and K+ < 5.5 + add **(D5%)** when **RBS ≤ 250–300** (or falling > 90 mg/dL/hr) and step up to **(D10%)** via **Two-Bag system** instead of stopping insulin before acidosis resolves!',
        duration: 'Until pH ≥ 7.30 & HCO3 ≥ 15–18 (+ SC overlap)',
        egpNote:
          '4 KCl amp traps in Egypt (matches rx-44 & rx-112): 15% 5mL (= 10 mEq), 15% 10mL (= 20 mEq), 1.5% Otsuka 25mL (= 5 mEq), 3% Otsuka 25mL (= 10 mEq) — NEVER IV Push!',
      },
      {
        drug: '3) Cerebral Edema Rescue Always at PICU Bedside: 3% Hypertonic Saline (over 10–15 min) or Mannitol (over 10–20 min) — NO Delay for CT!',
        dose: 'At sudden headache, recurrent vomiting, bradycardia, hypertension, or falling GCS: elevate head 30° and give STAT **3% NaCl (3–5 mL/kg, prefer 5 mL/kg) IV over 10–15 min** (safe peripherally — rx-84) or **Mannitol (0.5–1 g/kg) IV over 10–20 min** (**2x Egypt trap: Mannitol 10% = 5–10 mL/kg vs Mannitol 20% = 2.5–5 mL/kg!**) — **NEVER delay rescue waiting for Brain CT!**',
        duration: 'Immediate rescue STAT',
      },
    ],
    alternatives: [
      'Hourly neuro checks (GCS, pupils, HR/BP) + hourly RBS + q2–4h electrolytes/VBG, always calculating **corrected Na+ (Na + 1.6 x [Glucose - 100] / 100)** (matches rx-84): **failure of measured Na+ to rise as glucose falls is an early warning of cerebral edema!**',
      'Once resolution criteria met (**pH ≥ 7.30**, **HCO3 ≥ 15–18**, tolerating PO): give **SC insulin with overlap of 15–30 min (rapid analog) or 1–2hr (basal/Actrapid)** before stopping IV infusion!',
    ],
    neverDo: [
      'NEVER give an **IV insulin bolus** in children, NEVER start insulin if **K+ < 3.5 mmol/L** (hold and replace K+ first!), and NEVER inject KCl IV push!',
      'NEVER give **NaHCO3** in pediatric DKA (linked to cerebral edema — only if pH < 6.9 with impaired cardiac contractility under PICU!), and NEVER use Egypt hypotonic **(0.18% NaCl / D4.3%)**!',
      'NEVER delay cerebral edema therapy waiting for **Head CT**, and NEVER blindly dump excessive boluses (> 20–40 mL/kg) without true shock!',
    ],
    disposition:
      'Immediate PICU admission for all pediatric DKA with accurate weight, hourly neuro checks, and proper SC overlap prior to stopping IV insulin.',
    patientAdvice: [
      'Educate families on Sick-Day Rules: never omit basal insulin during illness, maintain hydration, check blood/urine ketones whenever RBS > 250, and go to ER if vomiting.',
    ],
    redFlags: [
      'Sudden headache, new vomiting after starting therapy, or failure of measured Na+ to rise as glucose drops',
      'Unexplained bradycardia or hypertension (Cushing Triad)',
      'Irritability, lethargy, or falling GCS (cerebral edema — give 3% NaCl or Mannitol STAT before CT!)',
    ],
  },

  'rx-95': {
    title: 'Neonatal Sepsis & Pathologic Jaundice (NICU ER Protocol)',
    complaint:
      'Neonate ≤ 28d with temp ≥ 38°C or < 36.5°C, lethargy, poor feeding, tachypnea, or pathologic jaundice within first 24hr / extending to palms and soles',
    prescription: [
      {
        drug: '1) Neonatal Sepsis, Meningitis & HSV (≤ 28d): Full Sepsis Workup + Age/Weight-Adjusted IV Antibiotics in NICU',
        dose: '**Sepsis (no meningitis):** **Ampicillin 50 mg/kg/dose IV** (q12h ≤ 7d or < 2 kg; q8h > 7d ≥ 2 kg) + **Gentamicin 4–5 mg/kg IV** (q24h term; q36–48h preterm < 35 wk) or **Cefotaxime 50 mg/kg/dose IV** (q12h ≤ 7d; q8h > 7d) · **Suspected neonatal meningitis (NICE NG240 / rx-87):** **Ampicillin 100 mg/kg/dose IV q8h (= 300 mg/kg/d)** + **Cefotaxime 50 mg/kg/dose IV q8h (≤ 7d) or q6h (> 7d = 200 mg/kg/d)**! · **Suspected Neonatal HSV** (vesicles/seizures/transaminitis/CSF pleocytosis/shock/maternal HSV): add **IV Acyclovir (Zovirax / Aciclovir Mylan / Supraviran 250mg vial) 20 mg/kg/dose IV q8h (= 60 mg/kg/d)**!',
        duration: 'Immediate NICU admission',
        egpNote:
          '4x Gentamicin trap in Egypt: pediatric 20mg/2mL (= 10mg/mL) vs 80mg/2mL, 40mg/mL, and 20mg/0.5mL (= 40mg/mL — 4x!). STAT RBS (matches rx-26): < 45–47 first 48hr (< 60 thereafter) → D10W 2 mL/kg IV + GIR 6–8 mg/kg/min!',
      },
      {
        drug: '2) Pathologic Jaundice (AAP 2022 ≥ 35 wk — Replacing Old Bhutani Curve): Intensive Phototherapy + Escalation of Care + IVIG!',
        dose: '**Pathologic cues:** onset **< 24hr**, rise **≥ 0.3 mg/dL/hr (first 24hr)** or **≥ 0.2 mg/dL/hr (thereafter)** (brisk hemolysis → **STAT DAT!**), or **Direct Bilirubin > 1.0 mg/dL** (always pathologic — rule out biliary atresia & sepsis, and **NEVER subtract Direct from TSB on AAP curves!**) · Draw **TSB + Direct + CBC + Retics + Maternal/Infant Blood Type + Coombs (DAT) + G6PD screen (common in Egypt — rx-56!)** → **Intensive Phototherapy** STAT!',
        duration: 'NICU incubator admission',
        egpNote:
          'Escalation of Care (when TSB is within 2 mg/dL of exchange threshold): STAT NICU transfer + multi-bank intensive phototherapy + IV fluids + Albumin + cross-match + q2h TSB + IVIG (0.5–1 g/kg IV over 2hr, repeat in 12hr) for DAT+ isoimmune hemolysis (ABO/Rh); exchange transfusion at threshold or any Kernicterus sign!',
      },
    ],
    alternatives: [
      '**AAP 2022** curves apply to **≥ 35 wk gestation** (preterm < 35 wk uses dedicated charts!); encourage frequent breastfeeding (8–12x/d) under phototherapy with eye/genital shields, and remember **G6PD assay (rx-56)** can be falsely normal during acute hemolysis — repeat at 3 mo!',
    ],
    neverDo: [
      'NEVER administer Ceftriaxone to any neonate ≤ 28d (displaces bilirubin causing fatal Kernicterus and precipitates with calcium in lungs/kidneys! Use Cefotaxime instead!).',
      'NEVER subtract **Direct Bilirubin** from TSB when plotting AAP 2022 thresholds, NEVER delay **IV Acyclovir** in suspected neonatal HSV, and NEVER discharge a febrile neonate ≤ 28d (≥ 38°C) home!',
      'NEVER rely on home "neon/fluorescent lamps" or sunlight exposure to treat pathologic neonatal jaundice!',
    ],
    disposition:
      'Immediate NICU admission for any neonate ≤ 28d with fever/hypothermia, sepsis signs, suspected HSV, or jaundice exceeding phototherapy / Escalation of Care thresholds.',
    patientAdvice: [
      'Any fever, hypothermia, feeding refusal, day-1 jaundice, or pale chalky stools in the first month of life is an emergency requiring immediate NICU evaluation — never treat jaundice with home lamps or sunlight.',
    ],
    redFlags: [
      'Jaundice in first 24hr, Direct Bilirubin > 1.0 mg/dL, or pale acholic stools (biliary atresia)',
      'Opisthotonos (arched neck/back) or high-pitched cry (Kernicterus)',
      'Apnea, cyanosis, skin vesicles/seizures (HSV), or severe lethargy',
    ],
  },

  'rx-96': {
    title: 'Acute Intestinal Obstruction (ER Pre-Op)',
    complaint:
      'Colicky abdominal pain + bilious/recurrent vomiting + abdominal distension + obstipation (MANDATORY: examine all hernia orifices, prior surgical scars + β-hCG in females!)',
    prescription: [
      {
        drug: '1) Strict NPO + IV Fluids + Selective NG Tube (For Recurrent Vomiting, Severe Distension, or Aspiration Risk)',
        dose: '**Ringer Lactate / Normal Saline** for rehydration — add **K+** **ONLY after confirming urine output, renal function, and serum K+ (NEVER in anuria/AKI!)** + draw CBC, renal panel, Na/K, Lactate, **β-hCG**, and Foley catheter if severe',
        duration: 'Immediate STAT',
      },
      {
        drug: '2) Diagnostic & Pre-Op Prep: IV-Contrast CT Abdomen (Gold Standard!) + IV Analgesia + Surgical Consult',
        dose: '**Perfalgan 1g IV** (max ≤ 4g/d; ≤ 2–3g in liver disease) + **Danset 4mg IV** (check QT) — **NO routine antibiotics for simple conservative adhesive SBO**; if strangulation/shock/emergent OR suspected: **Cefaxone 2g IV + Flagyl 500mg IV** (or escalate to **Tazocin 4.5g / Meropenem 1g** renally adjusted for shock/ESBL!)',
        duration: 'Urgent Surgery admission',
      },
    ],
    alternatives: [
      'In uncomplicated adhesive SBO without strangulation (WSES Bologna): conservative trial 24–72hr with water-soluble contrast challenge (Gastrografin — diagnostic & therapeutic!). Note: plain Erect X-ray sensitivity is only ~50–60% vs IV-contrast CT.',
    ],
    neverDo: [
      'NEVER give oral laxatives (Lactulose / Senna) or enemas in bowel obstruction, and NEVER add IV K+ before confirming urine output and renal safety!',
      'NEVER forget to inspect every hernia orifice (Inguinal / Femoral / Umbilical) — strangulated hernia is an immediate OR emergency!',
      'When giving Ceftriaxone with Ringer Lactate: NEVER mix in the same IV line without Normal Saline flush (calcium precipitation! Verify IV vial, not IM!).',
    ],
    disposition:
      'Admit all cases to General Surgery → emergent OR immediately for any strangulated hernia, bowel ischemia signs, sigmoid volvulus, or cecal dilation > 10–12 cm.',
    patientAdvice: [
      'Track NG tube output volume/color, urine output, and passage of flatus as markers of resolution.',
    ],
    redFlags: [
      'Tender irreducible firm inguinal/femoral/umbilical hernia (Strangulated Hernia — OR STAT!)',
      'Sigmoid volvulus, cecal diameter > 10–12 cm, or pneumoperitoneum',
      'Severe continuous pain, fever, tachycardia, guarding, or elevated Lactate',
    ],
  },

  'rx-97': {
    title: 'Acute Limb Ischemia (6Ps & IV Heparin STAT)',
    complaint:
      'Sudden severe foot/leg pain + pallor + poikilothermia + pulselessness + paresthesia/paralysis (6Ps) — golden limb-salvage window < 6hr!',
    prescription: [
      {
        drug: '1) Immediate Limb-Saving Order: Unfractionated Heparin (UFH) IV STAT (After Excluding Active Bleed, Aortic Dissection & HIT!)',
        dose: '**Heparin 5,000 IU** fixed or **70–80 IU/kg IV bolus (max 10,000 IU)** then **18 IU/kg/hr IV infusion** titrated to **aPTT q6h (1.5–2.5x)** + STAT labs: **CBC (platelets!), PT/INR, aPTT, Cr, K+, CK, Lactate & cross-match**',
        duration: 'STAT before imaging',
        egpNote:
          '5x Egypt trap (matches rx-150): Heparin Leo/Nile/CID/Allmed vial = 5,000 IU/mL x 5mL = 25,000 IU per vial! Cal-Heparine 5,000 IU is SC ONLY! Registered antidote: Protam 10mg/mL (1mg neutralizes ~100 IU, max 50mg slow IV).',
      },
      {
        drug: '2) NPO + Strong IV Analgesia + Keep Limb Horizontal/Slightly Dependent + Immediate Vascular Surgery Call!',
        dose: '**Fentanyl 25–50 mcg IV** or **Morphine 2–4mg slow IV** + **ECG** (rule out AF) + **Handheld Doppler** & Rutherford grading (Class IIb with motor deficit = immediate OR without waiting for CTA!)',
        duration: 'Vascular ER < 6hr',
      },
    ],
    alternatives: [
      'History of HIT (heparin-induced thrombocytopenia): UFH/LMWH forbidden → non-heparin anticoagulant with Vascular/Hematology! In Rutherford Class III (calf rigor, fixed mottling, complete anesthesia/paralysis, absent arterial & venous Doppler): revascularization is contraindicated (fatal reperfusion syndrome → primary amputation!).',
    ],
    neverDo: [
      'NEVER give Heparin before CTA if pulse loss accompanies severe tearing chest/back pain (suspected Aortic Dissection!), and NEVER inject an entire 25,000 IU Heparin vial or inject Cal-Heparine IV!',
      'NEVER elevate the ischemic limb or apply hot compresses (worsens ischemia and causes thermal burns!).',
      'NEVER attempt revascularization in irreversible Rutherford Class III, and NEVER delay Heparin awaiting Doppler when no contraindication exists!',
    ],
    disposition:
      'Immediate Vascular Surgery admission → emergent embolectomy / revascularization within first 6hr (monitor post-op for Compartment Syndrome, hyperkalemia, and CK).',
    patientAdvice: [
      'Strict post-op anticoagulation adherence and embolic source workup (echocardiogram and Holter for AF).',
    ],
    redFlags: [
      'Sensory loss or toe motor weakness (Rutherford IIb — immediate OR!)',
      'Firm calf rigor with fixed blue mottling (Rutherford III) or tearing chest/back pain (Aortic Dissection)',
      'Rising K+/CK or escalating leg pain post-revascularization (Reperfusion Injury / Compartment Syndrome)',
    ],
  },

  'rx-98': {
    title: 'Acute Testicular Torsion (Immediate Surgical Exploration)',
    complaint:
      'Boy or young man with sudden severe unilateral testicular pain (or ANY boy with lower abdominal pain — mandatory scrotal exam!) + nausea/vomiting ± high-riding testis & absent cremasteric reflex (present reflex does NOT exclude torsion!)',
    prescription: [
      {
        drug: '1) Immediate NPO + Emergent Surgical Exploration STAT (No 6hr Cutoff — If No Urologist On-Site, Transfer STAT!)',
        dose: 'Testicular salvage drops every minute, and **presentation > 6hr NEVER cancels exploration!** Consent must include possible orchiectomy if necrotic plus **Bilateral Orchiopexy** as sole definitive repair. *(Temporary **Manual Detorsion** via outward "open-book" rotation may bridge while awaiting OR without delaying surgery 1 min!)*',
        duration: 'Emergent OR STAT',
      },
      {
        drug: '2) Weight-Based IV Analgesia & Antiemetic (BNFc / FDA) Until OR',
        dose: '**Paracetamol IV:** < 10 kg: **7.5 mg/kg IV q4–6h** (max **30 mg/kg/d**) · 10–50 kg: **15 mg/kg IV q4–6h** (max **60 mg/kg/d**, cap 2–3g) · adult > 50 kg: **1g IV** (max 4g/d). + **Morphine 0.05–0.1 mg/kg IV** or **Fentanyl 1 mcg/kg IV** slowly with respiratory monitoring! + **Ondansetron (Danset) 0.1–0.15 mg/kg IV** (max **4mg**, review QT!).',
        duration: 'Pre-op STAT',
      },
    ],
    alternatives: [
      'Scrotal Color Doppler is reserved ONLY for genuinely equivocal cases provided it causes ZERO surgical delay (TWIST score alone neither confirms nor rules out torsion, and intact cremasteric reflex does NOT rule it out!).',
      'History of recurrent self-resolving testicular pain episodes (Intermittent Torsion) → urgent Urology clinic referral for prophylactic fixation.',
    ],
    neverDo: [
      'NEVER delay OR awaiting Doppler in clinically clear torsion, and NEVER cancel exploration solely because > 6hr have elapsed!',
      'NEVER discharge a child/adolescent with acute testicular pain on antibiotics for presumed epididymitis without excluding torsion, and NEVER reflexively give 1g IV Paracetamol to a child without weight calculation!',
      'NEVER skip scrotal examination in any boy/teen presenting with lower abdominal pain, and NEVER miss Fournier\'s Gangrene!',
    ],
    disposition:
      'Immediate Urology admission → emergent OR STAT (or immediate transfer to nearest Urology center without delay).',
    patientAdvice: [
      'The contralateral healthy testis is fixed during the same operation to prevent future torsion; seek ER immediately for any sudden scrotal pain.',
    ],
    redFlags: [
      'Sudden severe testicular pain or lower abdominal pain in a boy with a tender/high-riding testis',
      'Skin necrosis, bullae, subcutaneous crepitus, or rapidly spreading perineal/scrotal infection = Fournier\'s Gangrene (broad-spectrum IV antibiotics, resuscitation & emergent debridement!)',
      'Long symptom duration (never delays surgical exploration!)',
    ],
  },

  'rx-99': {
    title: 'Ectopic Pregnancy, First-Trimester Bleeding & Anti-D Guardrails',
    complaint:
      'Woman of childbearing age with lower abdominal pain, syncope, vaginal bleeding, or shoulder-tip pain — STAT mandatory β-hCG before any decision! (In IVF: seeing an intrauterine sac does NOT rule out Heterotopic Pregnancy!)',
    prescription: [
      {
        drug: '1) Unstable Patient (Hypotension / Tachycardia / Guarding — Suspected Ruptured Ectopic): Immediate OR!',
        dose: '2 large-bore **16–18G IVs** + cross-match 2–4 units PRBCs + **NPO** + **emergent OR STAT** (NEVER delay shock resuscitation/OR for formal ultrasound or quantitative β-hCG!)',
        duration: 'Immediate STAT',
      },
      {
        drug: '2) Stable Patient: Transvaginal Ultrasound (TVS) + Serial 48hr Quantitative β-hCG — NO Methotrexate Until Confirmed!',
        dose: '**Absent IUP at β-hCG 1,500–3,500 does NOT alone diagnose ectopic** (may be viable early IUP or miscarriage; for desired/potentially viable pregnancy use higher discriminatory threshold up to **3,500** with **48hr repeat β-hCG & repeat TVS**!). **Methotrexate contraindications:** absolute (liver/hematologic/pulmonary disease, PUD, breastfeeding, instability) and relative (mass > 3.5 cm, fetal cardiac activity, high hCG).',
        duration: 'Urgent OB/GYN evaluation & follow-up',
      },
      {
        drug: '3) Anti-D (Rhogam) for Rh-Negative — Per Gestational Age & Event (ACOG 2024 Update!)',
        dose: '**ACOG 2024 update:** permits forgoing Rh testing and Anti-D in bleeding/pregnancy loss **< 12 wk** (does NOT explicitly include **ectopic**, and follow local hospital/Egypt policy!). At **≥ 12 wk** or indicated ectopic: **Anti-D IM within 72hr** (dose per gestational age and fetomaternal bleed volume).',
        duration: 'Within 72hr if indicated',
      },
    ],
    alternatives: [
      'Stable threatened miscarriage: manage per diagnosis (**strict bed rest does NOT prevent miscarriage!**). Incomplete miscarriage **AFTER confirming IUP and ruling out ectopic**: **Misoprostol (Misotac) 600mcg PO or 400mcg SL** (or OB/GYN evacuation — Oxytocin is NOT routine first-line for incomplete miscarriage!).',
    ],
    neverDo: [
      'NEVER administer Methotrexate or Misoprostol before confirming diagnosis and ruling out a viable IUP or ectopic pregnancy (respectively)!',
      'NEVER discharge any reproductive-age female with abdominal pain or syncope without β-hCG, and NEVER overlook Heterotopic Pregnancy in IVF patients!',
    ],
    disposition:
      'Any suspected ectopic: urgent OB/GYN evaluation; unstable: emergent OR; stable Pregnancy of Unknown Location (PUL): mandatory 48hr β-hCG follow-up with strict return precautions.',
    patientAdvice: [
      'Return to ER immediately for any dizziness, fainting, sudden severe abdominal or shoulder-tip pain, or heavy bleeding.',
    ],
    redFlags: [
      'Syncope, hypotension, or tachycardia > 100',
      'Sharp shoulder-tip pain (diaphragmatic irritation from hemoperitoneum!)',
      'Heavy vaginal bleeding soaking > 2 pads/hr',
    ],
  },

  'rx-100': {
    title: 'Antepartum Hemorrhage ≥ 20 Weeks (Previa vs Abruption — NO Digital PV!)',
    complaint:
      'Vaginal bleeding in pregnancy ≥ 20 wk: painless bright-red blood (Placenta Previa) vs painful woody-hard uterus (Placental Abruption) — assess Placenta Accreta risk with any prior C-section and low-lying placenta!',
    prescription: [
      {
        drug: '1) Maternal Resuscitation & Fetal Assessment Per Bleeding Severity + DIC / MTP Labs!',
        dose: '2 large-bore 16G IVs + draw **CBC, Type & Rh, PT/INR, Fibrinogen, Calcium** + cross-match & activate **MTP (warming, calcium, Fibrinogen)** per severity + left lateral tilt + **CTG** per gestational age and stability',
        duration: 'Immediate STAT',
      },
      {
        drug: '2) Placental Ultrasound (TVS is Safe & More Accurate than Abdominal — RCOG 27a!) + Anti-D for ALL Rh- + Steroids & MgSO4!',
        dose: '**STRICTLY NO Digital PV!** Specialist **Transvaginal Ultrasound (TVS)** is safe and most accurate for placental localization! **Anti-D (Rhogam) for EVERY bleeding Rh- woman regardless of gestation or stability** with **Kleihauer-Betke** dosing! **Dexamethasone 6mg IM q12h x 4** ONLY if **24+0–33+6 wk** with delivery risk within 7d! + **MgSO4 neuroprotection** if delivery anticipated **< 32 wk**!',
        duration: 'Urgent OB/GYN admission',
      },
      {
        drug: '3) Delivery Decision: Emergent C-Section for Instability, Heavy Bleed, or Fetal Distress (NOT Automatic for Stable Previa!)',
        dose: 'Abruption hemorrhage may be **concealed** — judge by maternal shock, uterine rigidity, and Fibrinogen; **stable Placenta Previa** is managed by gestational age, placental edge, and Accreta evaluation.',
        duration: 'Emergent OB OR if indicated',
      },
    ],
    alternatives: [
      'A gentle sterile speculum exam is performed ONLY after Placenta Previa is excluded by ultrasound (TVS is the gold standard for placental margin — RCOG 27a).',
    ],
    neverDo: [
      'NEVER perform a digital vaginal exam (Digital PV) in any pregnant woman bleeding at ≥ 20 wk before excluding Placenta Previa by ultrasound!',
      'NEVER forget Anti-D (+ Kleihauer) in any bleeding Rh- woman, NEVER underestimate concealed abruption, and NEVER miss Placenta Accreta screening with prior C-section!',
    ],
    disposition:
      'Mandatory immediate OB/GYN / Labor & Delivery admission with Blood Bank, Anesthesia, and NICU readiness.',
    patientAdvice: [
      'All second-half pregnancy bleeding requires close inpatient monitoring under senior OB/GYN supervision.',
    ],
    redFlags: [
      'Maternal hypotension or tachycardia (Shock Index ≥ 0.9)',
      'Woody-hard severely painful uterus or falling Fibrinogen (DIC)',
      'Fetal bradycardia or recurrent decelerations on CTG',
    ],
  },

  // =========================================================================
  // PART 4: 13 HIGH-YIELD EGYPTIAN ER & PRIMARY CARE PROTOCOLS (rx-101 .. rx-113)
  // =========================================================================

  'rx-101': {
    title: 'Chronic Essential Hypertension Management (Clinic — ESC 2024)',
    complaint:
      'Sustained clinic BP ≥ 140/90 on two separate visits (confirm via HBPM/ABPM + baseline labs: renal panel, Na+/K+, glucose, lipids, urinalysis, ECG)',
    prescription: [
      {
        drug: '1) First-Line (Low-Dose Titrated Start): Single-Pill Dual Combo (ACEi/ARB + CCB or Diuretic) — or Monotherapy for Low-Risk Grade 1 / Frail Elderly!',
        dose: 'Egypt examples: **Exforge 5/80 or 5/160 (Amlodipine + Valsartan)**, **Coveram (Perindopril + Amlodipine)**, or **Co-Tareg (Valsartan + HCTZ)** OD with component titration! *(ESC 2024 target: **120–129 / 70–79** conditioned on tolerability, age, CKD, and HBPM without orthostasis!)*',
        duration: 'Chronic ongoing',
        egpNote:
          'Egypt formulation check: Co-Tareg & Exforge HCT contain HCTZ (NOT Indapamide), whereas Triplixam & Natrilix SR contain Indapamide — monitor Na+, K+, and gout!',
      },
      {
        drug: '2) Compelling Comorbidity Selection: DM/Albuminuria → ACEi/ARB · CAD/HF → Beta-Blocker + ACEi/ARB',
        dose: '**Ramipril (Tritace) 2.5–10mg OD**, **Perindopril (Coversyl) 5–10mg OD**, or **Valsartan / Candesartan** — recheck **Cr & Na+/K+ within 1–2 wk** of starting or uptitrating (do NOT wait 4 wk!)',
        duration: 'Chronic ongoing',
      },
      {
        drug: '3) Step 3 (Uncontrolled BP): Triple Combo (ACEi/ARB + CCB + Diuretic) → Spironolactone for Resistant HTN (Rule Out Secondary / Primary Aldosteronism!)',
        dose: 'Add **Natrilix SR 1.5mg OD (Indapamide)** or triple pill (**Triplixam** / **Exforge HCT**); true resistant HTN: **Spironolactone 25mg OD** (if K+ < 4.5 & eGFR ≥ 30 with early/serial K+ & Cr checks!)',
        duration: 'Chronic ongoing',
      },
    ],
    alternatives: [
      'In frail elderly, orthostatic hypotension, or low-risk Grade 1 HTN: initiate low-dose monotherapy; in pregnancy see rx-28 (Labetalol / Nifedipine ER / Methyldopa).',
    ],
    neverDo: [
      'NEVER combine ACEi + ARB together (AKI and hyperkalemia!).',
      'NEVER prescribe ACEi, ARB, or Spironolactone to a pregnant woman or woman planning pregnancy (fatal fetal renal teratogenicity!).',
      'Do NOT use a beta-blocker as routine first-line monotherapy for uncomplicated HTN without a cardiac indication (CAD, HF, AF, or pregnancy).',
    ],
    disposition:
      'Recheck **Cr & Na+/K+ in 1–2 wk** after initiating ACEi/ARB/MRA, then review home BP at 4 wk; refer to exclude **Primary Aldosteronism** and secondary HTN if age < 40 yr or resistant HTN.',
    patientAdvice: [
      'Limit salt (< 5 g/d), lose excess weight, walk 30 min daily, stop smoking, and take daily medication consistently.',
    ],
    redFlags: [
      'BP ≥ 180/120 with severe headache, blurred vision, chest pain, or dyspnea (Hypertensive Emergency — rx-89!)',
      'Creatinine rise > 30% or K+ > 5.5 after starting ACEi/ARB/MRA',
      'Severe orthostatic dizziness or syncope',
    ],
  },

  'rx-105': {
    title: "Adult Peripheral Facial Nerve Palsy (Bell's Palsy — 72hr Rule & Eye Protection)",
    complaint:
      'Acute unilateral total hemifacial weakness (inability to raise eyebrow or close eye!) — after excluding central stroke and inspecting ear canal/pinna!',
    prescription: [
      {
        drug: '1) Cornerstone for Adults (Within First 72hr!): Prednisolone (Solupred 20mg or Hostacortin 5mg)',
        dose: '**60mg PO OD in morning after breakfast x 5d** → then **taper by 10mg/d x 5d** (10d total; adult dose — screen & monitor **diabetes/glucose, PUD, TB, active infection, HTN, and pregnancy**!)',
        duration: '10d total (first 72hr golden!)',
        egpNote:
          'Early oral corticosteroids within 72hr are the single strongest determinant of complete recovery worldwide!',
      },
      {
        drug: '2) Mandatory Corneal Protection (Prevent Corneal Ulcer & Blindness!): Daytime Drops + Nighttime Ointment & Taping',
        dose: 'Preservative-free artificial tears (**Refresh / Systane / Tears Guard**) **q1–2h daytime** + **lubricating eye gel/ointment (Corneregel) and gentle medical eyelid taping during sleep!**',
        duration: 'Until complete eyelid closure returns',
      },
      {
        drug: '3) Antiviral (Severe/Complete Palsy or Ramsay Hunt ONLY — With Steroids & Renal Adjustment!): Valacyclovir / Acyclovir',
        dose: 'NOT routine for all Bell\'s palsy! For severe/complete paralysis or **Ramsay Hunt**: **Valacyclovir 1000mg PO q8h x 7d** (or Acyclovir 800mg PO 5x/d for Ramsay Hunt / 400mg 5x/d for Bell\'s) — **MANDATORY CrCl adjustment in CKD & elderly!**',
        duration: '7d (renally adjusted)',
      },
    ],
    alternatives: [
      'Always inspect pinna and external ear canal for vesicles (Ramsay Hunt Syndrome — severe otalgia + vesicles → zoster-dose antiviral + steroids).',
    ],
    neverDo: [
      'Stroke screen: if forehead movement is spared (Forehead Sparing) or any other neuro deficit exists → suspect Central Stroke (rx-47) → urgent neuro exam & CT/MRI!',
      'NEVER prescribe antiviral monotherapy without steroids, and NEVER prescribe Valacyclovir/Acyclovir without renal CrCl adjustment!',
      'NEVER omit daytime drops and nighttime corneal taping/ointment (exposure keratitis can permanently blind the eye!).',
    ],
    disposition:
      'Outpatient follow-up in 2 wk; immediate ER referral for any stroke sign, and urgent Ophthalmology referral for eye pain, redness, or exposure keratitis.',
    patientAdvice: [
      'Over 80% recover fully within 3–8 wk; wear sunglasses outdoors to protect the eye and avoid aggressive early electrical stimulation.',
    ],
    redFlags: [
      'Forehead moves normally or limb weakness, slurred speech, or severe vertigo (acute stroke!)',
      'Eye redness, pain, or blurred vision (corneal ulcer — Ophthalmology STAT!)',
      'Gradual slow progression > 2 wk or no recovery by 3 mo (MRI to rule out tumor)',
    ],
  },

  'rx-102': {
    title: 'Dermatophyte Infections & Pityriasis Versicolor (Tinea & Fungal Skin)',
    complaint:
      'Tinea corporis/cruris/pedis (annular scaly plaques with raised active border & pruritus) or Pityriasis Versicolor on chest/back (hypo/hyperpigmented fine-scaly macules worsening in summer)',
    prescription: [
      {
        drug: '1) Tinea Corporis / Cruris / Pedis: Terbinafine 1% Cream (Lamisil / Lamifen)',
        dose: 'Apply **topically BID** over lesion plus 2 cm margin **x 1–2 wk** (body/groin) or **x 2–4 wk** (feet; consider resistant T. indotineae if failing!)',
        duration: '1–4 wk per site',
      },
      {
        drug: '2) Pityriasis Versicolor (Common in Egyptian Summer): Ketoconazole 2% Shampoo (Nizoral / Nizapex)',
        dose: 'Lather onto affected areas, leave **5–10 min** before rinsing **OD x 5–7d** (extensive only: **Itraconazole 200mg PO OD x 5–7d** with food, NO PPIs — **FORBIDDEN in HFrEF!** — or **Fluconazole 300mg = two 150mg caps PO q1wk x 2 wk**, check QT & Warfarin/SU interactions!)',
        duration: '5–7d (pigment returns slowly)',
        egpNote:
          'Reassure patient: hypopigmented spots take months to repigment; Egypt has no 300mg Fluconazole cap (dose = 2 x 150mg such as Diflucan/Flucoral/Alkanazole)!',
      },
      {
        drug: '3) Pediatric Tinea Capitis & Extensive Tinea: Griseofulvin or Itraconazole Syrup (or Terbinafine Tabs)',
        dose: '**Children (M. canis common from Egyptian cats; 0 Terbinafine syrup!):** **Griseofulvin 2.5% syrup (Griseovin / Ultragriseofulvin)** microsize **20–25 mg/kg/d PO** (or ultramicrosize 10–15) with fatty meal/milk **x 6–8+ wk** · or **Itraconazole syrup (Itrafungex 10mg/mL)** **5 mg/kg/d PO x 4–6 wk** · for Trichophyton in pill-swallowers: **Terbinafine PO OD** (< 20 kg: 62.5mg · 20–40 kg: 125mg · > 40 kg/adult: 250mg **x 4 wk**) + Nizoral shampoo!',
        duration: '4–8 wk per species',
      },
    ],
    alternatives: [
      'Budget-friendly pregnancy-safe topical alternatives: plain Clotrimazole (Canesten / Dermatin 1% plain ONLY — NO Dermatin Cort!) or Miconazole 2% cream BID x 4 wk.',
    ],
    neverDo: [
      '#1 Egypt prescribing error: NEVER prescribe combination steroid creams (Kenacomb / Quadriderm / Pandermal / Dermovate / Dermatin Cort / Elica-M / Daktacort / Borgasone Trio / Momenta) for tinea (drives fungal spread, Tinea Incognito, and skin atrophy!).',
      'NEVER prescribe oral Terbinafine, Itraconazole, or Fluconazole in pregnancy/lactation; NEVER give Itraconazole in heart failure (HFrEF — FDA Boxed Warning!) or with CYP3A4 drugs (Statins/Warfarin/CCBs); check baseline ALT/AST before prolonged oral therapy!',
    ],
    disposition:
      'Outpatient clinic therapy; Dermatology referral for tinea capitis/unguium or non-response at 4 wk.',
    patientAdvice: [
      'Dry skin folds and toe webs thoroughly after ablution/showering, wear loose cotton clothing, never share towels or combs, and screen household cats.',
    ],
    redFlags: [
      'Boggy painful purulent scalp mass (Kerion — prompt oral therapy to prevent scarring alopecia)',
      'Diabetic patient with tinea pedis fissures (Cellulitis risk — treat early!)',
      'Jaundice or dark urine during oral antifungal therapy (stop STAT and check LFTs)',
    ],
  },

  'rx-103': {
    title: 'Eczema & Contact Dermatitis (AAD 2024)',
    complaint:
      'Intensely pruritic erythematous dry fissured plaques or weeping vesicles (flexural atopic dermatitis or detergent/nickel/dye contact reaction)',
    prescription: [
      {
        drug: '1) Half of Real Therapy (All Cases): Thick Fragrance-Free Emollient (Vaseline / Bepanthen / Panthenol / Cetaphil)',
        dose: 'Apply **TID–QID** and immediately within 3 min after a lukewarm bath (Soak & Seal rule to restore skin barrier!)',
        duration: 'Daily continuous',
      },
      {
        drug: '2) Site-Matched Topical Steroid — Face, Folds & Infants: Alfacort / Micort 1% / Novacortin 1% ONLY!',
        dose: '**Face/neck/folds/infants:** **Alfacort / Micort 1% / Novacortin 1% / Hydrocortisone 1% oint** BID **x 5–7d** · **Trunk & limbs (adults):** plain **Elocon / Metaz / Allerzone / Elocortin / Borgasone 0.1%** OD **x 7–14d**',
        duration: '5–14d then stop/taper',
        egpNote:
          'Egypt traps (matches rx-106): Cortiderm is unregistered, plain Elica is unregistered (only Elica-M & stinging Elicasal!), Hydrocort 0.1% is mid-potency Butyrate (forbidden on face/infants!), and avoid Borgasone Plus/Trio, Betnovate-C/N, & Fucicort! Dose by FTU.',
      },
      {
        drug: '3) Secondary Infection & Severe Nocturnal Pruritus (AAD 2023–2024: NO Routine Antihistamines for Eczema Itch!)',
        dose: '**Localized honey crusts/pus only:** **Bactroban / Mupirocin 2%** (superior to Fucidin due to resistance; avoid combo Skinoprocin!) · Severe nighttime sleep disruption short-term only: **Atarax (Hydroxyzine 10mg)** PO QHS (**EMA/MHRA warning: QT prolongation; avoid in elderly [Beers] & 1st trimester!**)',
        duration: '5–7d PRN',
      },
    ],
    alternatives: [
      'Recurrent facial/eyelid eczema (≥ 2 yr): steroid-sparing TCI (Tarolimus 0.03% or Elidel 1%; Tacrolimus 0.1% for ≥ 16 yr). Severe widespread contact dermatitis > 20% BSA ONLY (NOT atopic dermatitis!): oral Prednisolone tapered over 14–21d to prevent rebound.',
    ],
    neverDo: [
      'NEVER apply potent or mid-potency steroids (Dermovate / Betnovate / Hydrocort 0.1% Butyrate / Elicasal) to face, eyelids, folds, or diaper area (atrophy, glaucoma, adrenal suppression!).',
      'NEVER prescribe depot IM steroid injections (Diprofos / Depo-Medrol IM) or routine oral steroids for atopic dermatitis (AAD strongly advises against due to severe rebound!).',
    ],
    disposition:
      'Outpatient management with trigger identification/avoidance (detergents, nickel, fragrances, wool); Dermatology referral for severe chronic disease.',
    patientAdvice: [
      'Take brief lukewarm (not hot!) showers with gentle fragrance-free cleansers, wear cotton-lined gloves for dishwashing, and avoid scratching to prevent infection.',
    ],
    redFlags: [
      'Monomorphic painful punched-out vesicles with fever (Eczema Herpeticum — urgent Acyclovir STAT!)',
      'Spreading warm erythema, pus, and fever (Cellulitis)',
      'Severe facial/lip swelling or dyspnea (Anaphylaxis)',
    ],
  },

  'rx-104': {
    title: 'Herpes Zoster / Shingles — First 72hr Rule',
    complaint:
      'Severe unilateral burning/lancinating pain followed by grouped vesicles on an erythematous base along a single dermatome not crossing midline',
    prescription: [
      {
        drug: '1) Antiviral (Within First 72hr; MANDATORY CrCl Adjustment!): Valacyclovir or Acyclovir',
        dose: '**Valacyclovir PO x 7d:** CrCl ≥ 50: **1g q8h** · 30–49: **1g q12h** · 10–29: **1g q24h** · < 10: **500mg q24h** (post-HD) · **Acyclovir PO x 7d (preferred in pregnancy):** CrCl > 25: **800mg 5x/d** · 10–25: **800mg q8h** · < 10: **800mg q12h**',
        duration: '7d complete course',
        egpNote:
          'Egypt pack-count traps: Valtrovir/Cicloherp 1g = 7 tabs only (need 3 boxes = 21 tabs!) · Valysernex 1g = 20 tabs (1 short!) · Valtrex 500mg = 42 tabs (complete) · Acivirax/Cycloviral 800mg = 20 tabs only (complete 35-tab boxes: Zovirax / Acyclovir 800 Stada / Virustat)! Start even > 72hr if new vesicles, immunocompromised, or HZO.',
      },
      {
        drug: '2) Neuropathic Burning Pain Control (Matches rx-116): Cetal 1g + Gabapentin or Pregabalin (FDA & Egypt Law Guardrails)',
        dose: '**Cetal 1g PO q6–8h** (max 4g/d; avoid NSAIDs with Acyclovir in elderly due to AKI!) + severe neuropathic pain: titrate **Gabapentin (Gaptin/Conventin)** or **Pregabalin 75mg QHS** (or Amitriptyline in non-elderly post-ECG) + plain **Calamine 15% lotion ONLY** (rx-65)!',
        duration: '1–4 wk titrated',
        egpNote:
          'FDA & Egypt legal warning (rx-116): Pregabalin/Gabapentin risk fatal respiratory depression with opioids/sedatives/COPD/elderly, require CrCl adjustment, and forbid abrupt stop/pregnancy; Pregabalin formulations (Lyrica/Kemirica) are Schedule 1 psychotropics in Egypt (Decree 172/2011) & API Schedule 3 narcotics (Decree 475/2019)!',
      },
    ],
    alternatives: [
      'Hutchinson Sign (nasal tip / periocular vesicles = HZO): primary therapy is immediate systemic oral antiviral + same-day emergency Ophthalmology referral (Acyclovir 3% eye oint is added by Ophthalmology for epithelial keratitis only!). Post-recovery prevention ≥ 50 yr: Shingrix vaccine.',
    ],
    neverDo: [
      'NEVER prescribe Acyclovir or Valacyclovir to elderly or CKD patients without checking serum Cr, applying CrCl table, and ensuring hydration (neurotoxicity, hallucinations & crystal nephropathy!), and NEVER co-prescribe NSAIDs in elderly!',
      'NEVER ignore forehead or nasal-tip vesicles (blindness risk), NEVER prescribe Pregabalin/NSAIDs in pregnancy, and NEVER abruptly stop gabapentinoids.',
      'NEVER prescribe routine oral antibiotics (viral!) or apply topical steroids onto zoster vesicles.',
    ],
    disposition:
      'Outpatient care isolating exposed vesicles from pregnant women, neonates, and immunocompromised; admit for **IV Acyclovir (10 mg/kg IBW in obesity IV q8h with CrCl adjustment & IV hydration!)** if disseminated (> 20 lesions outside dermatome) or severely immunocompromised.',
    patientAdvice: [
      'Keep rash covered with clean cotton clothing and wash hands frequently — exposed vesicles can transmit chickenpox to non-immune contacts, especially pregnant women and newborns, until all lesions crust over!',
    ],
    redFlags: [
      'Vesicles around eye or on nasal tip (Hutchinson Sign — Ophthalmology ER STAT!)',
      'Facial palsy with ear pain and ear vesicles (Ramsay Hunt Syndrome)',
      'Disseminated rash or hallucinations/headache/neck stiffness (Zoster Encephalitis or renal neurotoxicity)',
    ],
  },

  'rx-108': {
    title: 'Knee & Joint Osteoarthritis (Clinic — NICE NG226 / ACR)',
    complaint:
      'Mechanical knee/joint pain worse with activity and stairs, relieved by rest + brief morning stiffness < 30 min + crepitus',
    prescription: [
      {
        drug: '1) Safest 1st-Line Pharmacotherapy for Superficial Joints (Knee/Hand): Topical Diclofenac Gel 1%',
        dose: '**Voltaren Emulgel / Olfen / Declophen Gel 1%** (highest in Egypt: Diclac 4%–5%; avoid Adwiflam!) apply **TID–QID** — **NICE NG226 note:** **Paracetamol is NOT recommended routinely** due to poor efficacy and is reserved only for short-term use when NSAIDs are contraindicated (max 3g/d in elderly)!',
        duration: 'PRN (safe long-term)',
        egpNote:
          'Egypt trap: Voltaren / Olfen / Declophen gels are ALL 1% strength in Egypt (0% of 2% strength exists!); topical gel works for knee/hand but does not penetrate deep hip joints.',
      },
      {
        drug: '2) 2nd-Line (PRN Lowest Dose & Shortest Course After Excluding Contraindications!): Risk-Matched Oral NSAID + PPI',
        dose: '**Naproxen 500mg PO q12h** (lowest CV risk) · or **Celebrex 200mg PO OD** (lower GI risk, still carries CV/renal risk!) · or **Mobic (Meloxicam) 7.5mg PO OD** in elderly + **MANDATORY Controloc / Omeprazole 20–40mg PO OD** (forbidden with anticoagulants, pregnancy ≥ 20 wk, or CKD/HF!)',
        duration: '5–10d during flare only',
      },
      {
        drug: '3) Core Non-Pharmacologic Therapy (Superior to Any Pill!): Weight Loss + Quadriceps Strengthening + PT',
        dose: '**5–10% weight loss** markedly cuts knee pain + daily quad strengthening + intra-articular **Kenacort-A (Triamcinolone 40mg)** by Orthopedics ONLY for severe flare with effusion after ruling out septic arthritis and gout (rx-21) — **max 3–4 injections/yr per joint!**',
        duration: 'Continuous lifestyle therapy',
      },
    ],
    alternatives: [
      'For chronic pain unable to tolerate NSAIDs: Duloxetine 30–60mg PO OD (rx-116 guardrails: forbidden if eGFR < 30, liver disease, or MAOI; watch Serotonin Syndrome! Glucosamine has very limited benefit).',
    ],
    neverDo: [
      'NEVER prescribe chronic daily oral or injectable NSAIDs in elderly or patients with CKD, HTN, HF, anticoagulants, PUD, or pregnancy ≥ 20 wk.',
      'NEVER inject intra-articular steroids into a hot, red, swollen joint before arthrocentesis rules out Septic Arthritis and gout (rx-21), and NEVER exceed 3–4 injections/yr (accelerates cartilage loss!).',
    ],
    disposition:
      'Clinic & physiotherapy follow-up; Orthopedics referral for arthroplasty evaluation if persistent nocturnal pain or functional disability despite conservative care.',
    patientAdvice: [
      'Avoid deep squatting, sitting cross-legged on the floor, and repetitive stairs; wear cushioned footwear and maintain daily quadriceps strengthening.',
    ],
    redFlags: [
      'Hot, intensely red swollen joint with fever and inability to move (Septic Arthritis — emergency!)',
      'Sudden mechanical knee locking or instability after trauma',
      'Morning stiffness > 1hr with symmetric small hand joint swelling (Rheumatoid Arthritis)',
    ],
  },

  'rx-106': {
    title: 'Diaper Dermatitis, Infantile Colic & Physiologic GER (Clinic / PHU)',
    complaint:
      'Top 3 daily infant complaints in clinic/PHU: diaper rash, evening colicky crying, or simple spitting up in a thriving infant gaining weight normally',
    prescription: [
      {
        drug: '1) Irritant Diaper Dermatitis: Frequent Changes + Airing + Thick Zinc Oxide Barrier (Sudocrem / Zinc Olive)',
        dose: 'Wash with lukewarm water (NO scented wipes!) + pat dry + **thick coat of Zinc Oxide with every diaper change** (acts as physical shield against urine & stool!)',
        duration: 'With every change until healed',
      },
      {
        drug: '2) Beefy-Red Fold Rash with Satellite Papules (Candida): Nystatin (Nocandida) or Miconazole (Miconaz / Micoban 2% Cream)',
        dose: 'Apply **Miconaz / Micoban 2% cream** (or **Nocandida cream**) **BID–TID x 7–10d** under Zinc Oxide — ONLY if severely inflamed: weak **Hydrocortisone 1% (Alfacort / Micort 1% / Novacortin 1%)** very thin layer **x 3–5d ONLY!**',
        duration: '7–10d',
        egpNote:
          'Critical Egypt traps: Hydrocort 0.1% & Texacort 0.1% are mid-potency Hydrocortisone Butyrate (FORBIDDEN in diaper area!), avoid Miconaz-H (steroid combo) & Vioderm (Clioquinol); note Micoban 2% cream is safe for diapers unlike Micoban Oral Gel which contains Lidocaine!',
      },
      {
        drug: '3) Infantile Colic & Physiologic GER ("Happy Spitter"): Reassurance + Feeding Posture ± L. reuteri (Breastfed) / Simethicone',
        dose: 'Burp infant + hold upright **20–30 min post-feed** + avoid overfeeding · **Lactobacillus reuteri DSM 17938 (10^8 CFU/d):** beneficial ONLY in **breastfed infants** (**use plain brands: BioGaia Protectis / Swivesine / Oraonce / Rutagia / Santaflata**!) · **Simethicone (Baby Rest 40mg/0.6mL):** safe optional choice but **NOT proven superior to placebo** for colic!',
        duration: 'Resolves spontaneously by 3–4 mo',
        egpNote:
          'Egypt Vitamin D trap: combo L. reuteri drops (Todiphi / Twinidro / Nanobacillus / Vstomaco / Reutibacilli / Torminovant / LC drops) already contain 400 IU Vit D3 — stop Vidrop or use plain L. reuteri to prevent double dosing!',
      },
    ],
    alternatives: [
      '**Cow\'s Milk Protein Allergy (CMPA):** suspect if severe colic or refractory reflux accompanies **blood/mucus in stool, eczema, or poor weight gain** → trial strict maternal dairy elimination **2–4 wk** in breastfed (or switch to **extensively hydrolyzed formula eHF** in formula-fed) under pediatrician supervision!',
      'Always differentiate benign physiologic GER (happy thriving baby) from red flags: non-bilious projectile vomiting at 3–6 wk (Pyloric Stenosis — rx-145) or green bilious vomiting (Malrotation/Volvulus — surgical emergency!).',
    ],
    neverDo: [
      'NEVER apply **Kenacomb**, **Betnovate**, **Dermovate**, **Hydrocort 0.1% / Texacort 0.1% (mid-potency Butyrate)**, **Miconaz-H / Vioderm**, or talcum powder to the infant diaper area (high systemic absorption, pulmonary toxicity, skin atrophy!).',
      'NEVER prescribe PPIs (**Nexium / Omeprazole**) or **Motilium / Primperan** for a happy spitter gaining weight well, and NEVER **elevate crib mattress head** for reflux (AAP 2022 Safe Sleep: sliding & SIDS risk!).',
      'NEVER give hazardous Egypt infant colic/teething remedies: **Visceralgine**, **Spasmotal** (contains **Phenobarbitone**!), **Aqua Gripe / Gripe Water** (contains **Sodium Bicarbonate**), **Dentinox 0.33% teething gel** (contains **Lidocaine** — FDA infant warning!), or unknown herbs (apnea & seizures!).',
    ],
    disposition:
      'Home care, parental reassurance, and growth-chart tracking at PHU; urgent ER referral for any bilious or projectile vomiting or bloody stools.',
    patientAdvice: [
      'Evening crying (colic) is normal, peaks at 6 wk, and resolves by 3–4 mo; NEVER shake a baby under any circumstance!',
      'Safe Sleep rules (AAP 2022): place baby flat on back on a firm mattress with no pillows or mattress elevation even with reflux, and stop swaddling once baby starts attempting to roll (~2–3 mo)!',
    ],
    redFlags: [
      'Green bilious vomiting (emergent bowel obstruction STAT!)',
      'Projectile vomiting after every feed at 3–6 wk with weight loss (Pyloric Stenosis — see rx-145)',
      'Blood or mucus in stool (CMPA/intussusception), lethargy, fever, or poor weight gain',
    ],
  },

  'rx-107': {
    title: 'Pediatric Iron Deficiency Anemia & Nutritional Rickets (PHU / Clinic)',
    complaint:
      'Pallor and fatigue with microcytic anemia (low MCV) — or delayed walking/teething, bowed legs, wrist widening, and elevated ALP (Rickets)',
    prescription: [
      {
        drug: '1) Pediatric IDA: Ferrous Salts (Ferronil / Ferramino / Ferabrom — Highest Efficacy), Sytron (Sodium Feredetate), or IPC (Ferose / Haemojet / Hydroferrin)',
        dose: '**3–6 mg/kg/d elemental iron** — prefer **3 mg/kg PO OD** (matches JAMA BESTIRON & rx-25; **ferrous salts outperform IPC in speed of Hb rise!**). **Egypt ferrous liquids (0 plain Ferrous Sulfate syrup!):** **Ferronil 125mg/5mL** (Ferrous Fumarate ≈ **41mg elemental/5mL**) or **Ferramino / Ferabrom** (Ferrous Bisglycinate) · **well-tolerated ferric EDTA alternative:** **Sytron (Sodium Feredetate = 27.5mg elemental/5mL)** · **if using IPC (Ferose/Haemojet/Hydroferrin):** 10 kg example = **30mg elemental/d** (= **3 mL of 50mg/5mL syrup** or **0.6 mL of 50mg/mL drops**) **x 3 mo AFTER Hb normalizes!**',
        duration: '3 mo after Hb normalization',
        egpNote:
          'Egypt iron concentration traps: 10x trap in Hydroferrin & Haemopower (syrup 50mg/5mL vs drops 50mg/mL!) and 2x trap in Polysacc (100mg/5mL) — always calculate on actual pack elemental iron!',
      },
      {
        drug: '2) Daily Rickets Prophylaxis (Every Egyptian Child): Vidrop Drops (Vitamin D3 — 2,800 IU/mL ≈ 100 IU/drop — Verify Drop Strength!)',
        dose: 'Age **0–12 mo: 400 IU PO OD** (= **4 drops Vidrop**) · Age **≥ 1 yr: 600 IU PO OD** (= **6 drops Vidrop**) year-round',
        duration: 'Daily prophylaxis',
        egpNote:
          'Fatal Egypt trap (up to 25x variation across Vit D3 drops!): 4/6 drops applies ONLY to Vidrop (2,800 IU/mL)! Compare Devarol-S drops (4,500 IU/mL), Diviton-D Forte / Bonefit (10,000 IU/mL — 3.5x!), For Kids D3 / Lingazym (400 IU/drop — 4x!), vs Life D / Sanso D3 (400 IU/mL — 1/7th of Vidrop!).',
      },
      {
        drug: '3) Active Nutritional Rickets (Global Consensus): Daily Oral Vitamin D3 ≥ 12 wk + Mandatory Elemental Oral Calcium!',
        dose: '**Vitamin D3 PO OD x ≥ 12 wk:** < 12 mo = **2,000 IU/d** · 1–12 yr = **3,000–6,000 IU/d** · > 12 yr = **6,000 IU/d** **+ elemental oral Calcium ≥ 500 mg/d** (diet + supplement, or **30–75 mg/kg/d**) to prevent hypocalcemia during bone healing! **Egypt elemental Ca calculation:** **Osteocare Liquid** (150mg elemental + 75 IU D3/5mL) · **Caldin Zinc** (150mg + 200 IU D3/5mL) · **Hi-Cal 1200mg/5mL** (Glubionate = **only 78mg elemental/5mL — 15x salt-vs-elemental trap!** Hi-Cal Forte = **117mg/5mL**; plain Pedical does not exist — only Egy Pedical Plus)!',
        duration: '≥ 12 wk then maintenance',
        egpNote:
          'Stoss therapy (for non-adherence ONLY — Global Consensus) & Devarol-S 200,000 IU toxicity in Egypt: < 3 mo = STRICTLY FORBIDDEN! · 3–12 mo = 50,000 IU only (Devarol-S 200k = 4x toxic overdose!) · 1–12 yr = 150,000 IU · > 12 yr = 300,000 IU!',
      },
    ],
    alternatives: [
      'Recheck CBC + Retics at 4 wk of iron (expect Hb rise ≥ 1 g/dL); if no rise despite adherence → check **Mentzer Index (MCV/RBC < 13)** & **Hb Electrophoresis** to rule out Thalassemia Trait!',
      '**Hypocalcemic tetany/seizures (matches rx-112):** **Plain Calcium Gluconate 10%** (**0.5–1 mL/kg = 50–100 mg/kg IV slowly over 10 min** on ECG, max **10–20 mL** — NEVER **Cal-D B12**!).',
    ],
    neverDo: [
      'NEVER inject **Devarol-S (200,000 IU)** in an infant **< 12 mo** (forbidden < 3 mo; 3–12 mo Stoss dose is 50,000 IU only!), and NEVER repeat it monthly or empirically for walking delay without confirmed rickets (hypervitaminosis D & nephrocalcinosis!).',
      'NEVER prescribe **One Alpha (Alfacalcidol — matches rx-115)** for simple nutritional rickets (causes acute hypercalcemia without replenishing 25-OH-Vit D stores!), and NEVER give therapeutic Vit D in severe rickets without co-prescribing oral Calcium (**Hungry Bone Syndrome**!).',
      'NEVER give whole cow\'s milk before 1 yr or > 500 mL/d after 1 yr (top hidden cause of pediatric IDA!), and NEVER dose high-strength D3 drops (**10,000 IU/mL**) using Vidrop drop counts!',
    ],
    disposition:
      'Recheck CBC/ALP/Ca/PO4/25-OH-Vit D in clinic at 4–8 wk; ER transfer if Hb < 7 with dyspnea or hypocalcemic tetany/seizures (rx-112).',
    patientAdvice: [
      'Give iron with Vitamin C (orange/lemon juice) and separate from milk and tea by 2hr; always check the exact Vitamin D drop concentration printed on the bottle before counting drops; introduce meat, liver, lentils, and eggs.',
    ],
    redFlags: [
      'Severe pallor with dyspnea and tachycardia (Hb < 7 — hospital transfusion!)',
      'Seizures, carpopedal spasm, or stridor (Tetany / acute hypocalcemia — ER Ca Gluconate 10% see rx-112!)',
      'Failure of rickets to heal despite adherence (suspect Vit D-resistant rickets — Pediatric Endo referral)',
    ],
  },

  'rx-109': {
    title: 'Adult Acute Asthma Exacerbation (ER — GINA 2026)',
    complaint:
      'Severe dyspnea, wheezing, broken speech, tachypnea, or falling SpO2 in an asthmatic in ER (exclude Anaphylaxis first: if suspected → Epinephrine IM FIRST!)',
    prescription: [
      {
        drug: '1) Titrated O2 ONLY if SpO2 < 92% (Target 92–95% — Max 95%) + Farcolin + Atrovent Nebs First Hour!',
        dose: '**If Anaphylaxis suspected alongside asthma: Epinephrine IM FIRST!** — then **Farcolin (Salbutamol) 2.5–5mg (= 0.5–1 mL of 5mg/mL)** + **Atrovent (Ipratropium) 500mcg** in 3 mL Saline **Neb q20min x 3 doses** in 1st hr (monitor serum K+ with intensive nebs!)',
        duration: 'First hour in ER STAT',
      },
      {
        drug: '2) Early Systemic Corticosteroid Within 1st Hour (PO = IV Efficacy if Able to Swallow!)',
        dose: '**Solupred / Prednisolone 40–50mg PO STAT** (or **Hydrocortisone / Solu-Cortef 100–200mg IV** or **Solu-Medrol 40–60mg IV** if unable to swallow or severe flare!) — onset takes 4hr, never delay!',
        duration: 'STAT then x 5d (rx-08)',
      },
      {
        drug: '3) Severe Refractory Exacerbation (PEF < 50% or Poor Neb Response): MgSO4 10% IV',
        dose: '**MgSO4 10% (Egypt 1g/10mL amp): 2 amps (= 20 mL = 2g)** diluted in 100 mL Saline IV **over 20 min** single dose **with ECG, BP, and electrolyte (K+/Mg) monitoring!**',
        duration: 'Single rescue dose STAT',
      },
    ],
    alternatives: [
      'Upon sustained stability (observe ≥ 1hr post-last neb, comfortable speech/walking, SpO2 ≥ 94%, PEF > 60–80%, and K+ checked if heavy nebs): discharge on Step-up controller Rx (rx-08) with written Asthma Action Plan and 2–7d review.',
    ],
    neverDo: [
      'NEVER give sedatives (Dormicum / Valium) to an anxious, air-hungry asthmatic (agitation signals hypoxia and sedatives trigger immediate respiratory arrest!).',
      'NEVER prescribe routine antibiotics in asthma flares (mostly viral/allergic) and NEVER use routine IV Aminophylline (high toxicity without superiority!).',
      'Do NOT be fooled by a "Silent Chest" or normal/elevated PaCO2 (≥ 42–45 mmHg) in a tachypneic patient — these herald impending ventilatory failure requiring immediate ICU/airway team evaluation (assessing mentation, fatigue, oxygenation, ABG, and treatment response — NOT blind automatic intubation without assessment!) while continuing bronchodilators, steroids, and MgSO4.',
    ],
    disposition:
      'Ward/ICU admission for severe refractory flare, hypoxemia, rising PaCO2, or exhaustion; stable discharge after ≥ 1hr observation (PEF > 60–80%, clinical stability, K+ safe) on rx-08 with 2–7d follow-up.',
    patientAdvice: [
      'Daily adherence to controller ICS/Formoterol inhaler is the only way to prevent ER bounce-backs; always verify correct inhaler technique.',
    ],
    redFlags: [
      'Suspected Anaphylaxis (urticaria/lip swelling/hypotension → Epinephrine IM STAT!)',
      'Silent chest, inability to speak single words, altered mentation, severe exhaustion, or SpO2 < 90% (immediate ICU/airway evaluation!)',
      'Normal or rising PaCO2 (≥ 42–45 mmHg) in a breathless patient (impending ventilatory failure — STAT ICU/Airway review!)',
    ],
  },

  'rx-110': {
    title: 'Carbon Monoxide (CO) & Tramadol/Opioid Toxicity (Naloxone Protocol)',
    complaint:
      'Winter gas water-heater/heater or fire exposure (headache, dizziness, family syncope) — or Tramadol/heroin/morphine overdose (pinpoint pupils, RR < 12, coma)',
    prescription: [
      {
        drug: '1) CO Poisoning (Gas Heaters / Fires): Immediate 100% O2 (Non-Rebreather 15 L/min) + COHb & Cyanide Check!',
        dose: '**100% O2 via Non-Rebreather Mask STAT** (cuts CO half-life to ~60–90 min) + draw **ABG Co-oximetry (COHb) & Lactate** + **ECG & Troponin**! Continue until asymptomatic and COHb < 3–5% (**in house fires with Lactate > 8–10:** suspect **Cyanide toxicity**!).',
        duration: 'STAT continuous (4–6hr; pregnant ≥ 6–12hr)',
        egpNote:
          'HBOT indications: COHb > 25% (> 15% in pregnancy!), syncope, neuro deficit, MI, or pH < 7.1. Egypt note: Cyanokit 5g is unregistered (0; NEVER confuse with Depovit B12 1mg IM!).',
      },
      {
        drug: '2) Opioid / Tramadol Toxicity: BVM Ventilation First → Naloxone (Rescuerix / Xeropium 0.4mg/mL)',
        dose: '**Adult:** **Naloxone 0.4mg IV** (or low-dose titration **0.04–0.1mg IV** in opioid-dependent & Tramadol; or **0.4–2mg IM/SC** if no IV) · **Pediatric (< 20 kg):** **0.1 mg/kg IV/IM (max 2mg)** — repeat q2–3min until **respiration restored (RR ≥ 12)** (**total diagnostic trial cap 10mg!**).',
        duration: 'ER STAT + observe 4–6hr',
        egpNote:
          'Egypt market: Narcan & intranasal spray are unregistered (0) — stocked IV/IM/SC amps are Rescuerix / Xeropium 0.4mg/mL.',
      },
      {
        drug: '3) Egyptian Tramadol Trap: Low-Dose Naloxone Titration + Dormicum/Neuril for Seizures + Check RBS & Serotonin!',
        dose: '**Avoid large Naloxone boluses in Tramadol overdose** (precipitates seizures! Use 0.04–0.1mg strictly for respiratory depression) · Treat seizures with **Midazolam (Dormicum 5 vs 15mg)** or **Diazepam (Neuril / Epival)** + check **RBS (hypoglycemia!)** + **ECG (QTc prolongation)** + watch for **Serotonin Syndrome** (hyperthermia/clonus/rigidity).',
        duration: 'Observe 4–6hr post-last Naloxone',
      },
    ],
    alternatives: [
      'In pregnant CO poisoning: fetal Hb binds CO with higher affinity → require **longer 100% O2 (≥ 6–12hr — 5x maternal washout time)** and lower HBOT threshold (COHb > 15%)!',
    ],
    neverDo: [
      'Fatal CO trap: standard fingertip Pulse Oximeter falsely reads 98–100% despite lethal asphyxia! NEVER trust SpO2 — rely on clinical status and ABG Co-oximetry!',
      'NEVER discharge opioid overdose patients immediately upon waking after Naloxone (re-sedation/apnea recurs in 30–60 min — ≥ 4–6hr observation mandatory!), and NEVER slam high-dose Naloxone empirically in Tramadol toxicity!',
    ],
    disposition:
      'Admit/observe ≥ 4–6hr for opioid/Tramadol toxicity (24hr for Methadone/ER opioids); ICU / HBOT referral for severe CO poisoning and all pregnant exposures.',
    patientAdvice: [
      'In gas-heater incidents: screen all exposed family members and inspect heater ventilation; seek Neurology review if memory, mood, or movement changes appear weeks after CO poisoning.',
    ],
    redFlags: [
      'Syncope, seizures, chest pain, or Lactate > 8–10 in fires/CO poisoning',
      'Delayed Neurologic Sequelae of CO (DNS at 2–40d: memory loss, behavioral change, parkinsonism)',
      'Recurrent RR < 10 post-Naloxone, Serotonin Syndrome, or Tramadol-induced hypoglycemia',
    ],
  },

  'rx-111': {
    title: 'Symptomatic Bradycardia & Acute Heart Block (AHA 2025 ACLS & PALS)',
    complaint:
      'HR < 50/min with instability signs (hypotension, dizziness/syncope, altered mentation, ischemic chest pain, or pulmonary edema) + STAT 12-Lead ECG',
    prescription: [
      {
        drug: '1) Adult 1st-Line (Non-Transplant!): Atropine 1mg IV Bolus (Egypt 1mg/1mL Amp)',
        dose: '**1mg rapid IV push** (repeat **q3–5min** up to **max total 3mg**) with O2, IV access, 12-Lead ECG, and STAT **K+**! (In children HR < 60 with poor perfusion: oxygenation/ventilation + CPR + **Epinephrine 0.01 mg/kg IV** FIRST — NO Atropine unless cholinergic toxicity / primary vagal tone!)',
        duration: 'STAT (max 3mg)',
      },
      {
        drug: '2) Refractory to Atropine, Mobitz II, 3rd-Degree AV Block, or Heart Transplant: TCP or Adrenaline / Dopamine Infusion!',
        dose: '**Transcutaneous Pacing (TCP)** STAT (with light analgesia/sedation) or IV infusion **Adrenaline (2–10 mcg/min)** or **Dopamine (5–20 mcg/kg/min)** bridging to temporary transvenous pacing in CCU!',
        duration: 'CCU / ICU Emergency',
        egpNote:
          'Egypt traps: verify Adrenaline is 1mg/mL (NOT 0.25mg/mL!), and Dopamine amp is 200mg/5mL!',
      },
      {
        drug: '3) Treat Reversible Causes & Toxin Antidotes (Beta-Blocker / CCB / Digoxin / K+ / MI)!',
        dose: 'Exclude STAT **K+ (rx-43)** & **Inferior MI (rx-41)** · **Beta-blocker OD:** **Glucagon 3–5mg IV (GlucaGen 1mg/mL) + HIET (high-dose insulin euglycemia)** · **CCB OD:** **IV Calcium + HIET** · **Digoxin toxicity:** correct K+/Mg++ and avoid cardioversion if possible (DigiFab is unregistered in Egypt — 0!)',
        duration: 'Immediate STAT',
      },
    ],
    alternatives: [
      'Completely asymptomatic stable bradycardia (e.g., athlete, sleep, or HR 45 with normal BP and mentation): do NOT give Atropine — observe and review medications only!',
    ],
    neverDo: [
      'NEVER give **Atropine to Heart Transplant patients** (denervated heart — risks paradoxical high-grade AV block or sinus arrest; go directly to TCP or Adrenaline!).',
      'NEVER give sub-therapeutic Atropine < 0.5mg (paradoxical bradycardia!), and NEVER give Atropine before oxygenation/CPR & **Epinephrine** in pediatric bradycardia (HR < 60 with poor perfusion)!',
      'NEVER waste time repeating Atropine in unstable wide-QRS 3rd-Degree AV Block — initiate Transcutaneous Pacing STAT!',
    ],
    disposition:
      'Immediate CCU admission for temporary transvenous or permanent pacemaker evaluation and treatment of underlying ischemia/toxicity.',
    patientAdvice: [
      'Audit all cardiac/antihypertensive pills (Concor / Inderal / Verapamil / Digoxin) and prevent accidental double dosing.',
    ],
    redFlags: [
      'Mobitz Type II or Complete (3rd-Degree) Heart Block with wide QRS',
      'Recurrent syncope (Stokes-Adams attacks) or pauses > 3 sec',
      'Inferior STEMI, K+ > 6.0, or Beta-blocker/CCB overdose',
    ],
  },

  'rx-112': {
    title: 'Severe Hypokalemia & Acute Hypocalcemia / Tetany (Electrolyte ER)',
    complaint:
      'Hypokalemia (K+ < 3.5; critical < 2.5 with weakness or U-waves) — or acute hypocalcemic tetany (carpopedal spasm, perioral paresthesia, laryngospasm, or post-thyroidectomy)',
    prescription: [
      {
        drug: '1) Severe Hypokalemia (< 2.5, ECG Changes, or NPO): Diluted KCl in Normal Saline After Confirming Urine Output!',
        dose: '**Peripheral IV:** **40 mEq (e.g. two 15% 10mL KCl amps) in 1000 mL Normal Saline** at **≤ 10 mEq/hr = 250 mL/hr (1L over 4hr!)** · **ICU Central Line:** up to **≤ 20 mEq/hr** on continuous ECG · **Mild/Moderate (2.5–3.4):** PO is safer (**Geo Pota-K 600 SR / Slow K 600mg = 8 mEq** or **Sanso Potassium 200mg ~5 mEq / syrup**).',
        duration: 'Recheck K+ q2–4h',
        egpNote:
          '4 KCl strength traps in Egypt: 15% 5mL (10 mEq), 15% 10mL (20 mEq), 1.5% Otsuka 25mL (5 mEq), 3% Otsuka 25mL (10 mEq) — avoid premixed KCl + D5% bags (use Normal Saline or KCl 0.3% in 0.9% NS only!).',
      },
      {
        drug: '2) Acute Hypocalcemia / Tetany / Long QTc: Plain Calcium Gluconate 10% Slow Bolus → Continuous Infusion!',
        dose: '**1–2 amps (= 10–20 mL = 1–2g) Calcium Gluconate 10%** in 50–100 mL D5%/NS **slow IV over 10–20 min** on ECG → then **ICU continuous infusion (0.5–1.5 mg/kg/hr elemental Ca)** with q4–6h Ca checks (**extreme caution if on Digoxin!**) + oral Ca & One Alpha as indicated.',
        duration: 'STAT then infusion & labs',
        egpNote:
          'Egypt trap: NEVER use Cal-D B12 (contains Vit D2/B12) — use plain Calcium Gluconate 10% amps ONLY!',
      },
      {
        drug: '3) Mandatory Hidden Key for Both: Check & Replace Magnesium (MgSO4 10% IV) with Renal Adjustment!',
        dose: '**MgSO4 10% (2g IV over 30–60 min)** — **refractory hypokalemia and hypocalcemia WILL NOT correct while Mg++ stays low!** (**In CrCl < 30 or anuria: reduce dose 50% or avoid under close monitoring!**)',
        duration: 'Adjunctive replacement',
        egpNote:
          '4 MgSO4 strength traps in Egypt: EIPICO 1g/10mL vs Otsuka 2.5g/25mL vs Magnisol 0.5g/5mL vs Diasporal Forte 640mg!',
      },
    ],
    alternatives: [
      'Always calculate albumin-corrected Ca (Ca + 0.8 x [4 - Albumin]) or draw Ionized Calcium in liver/ICU patients; remember acute carpopedal spasm may stem from hyperventilation alkalosis and respond to reassurance!',
    ],
    neverDo: [
      '#1 ER lethal error: NEVER inject **KCl 15% undiluted IV push** (instant cardiac arrest!), NEVER dilute KCl in **D5W** or use premixed KCl+D5% (insulin drives K+ lower!), and NEVER infuse KCl before confirming urine output!',
      'NEVER push **Calcium Gluconate** rapidly IV (bradycardia/asystole — double caution with **Digoxin**!), NEVER use **Cal-D B12**, and NEVER mix Calcium in the same IV line with Ceftriaxone or NaHCO3!',
    ],
    disposition:
      'Inpatient admission with continuous ECG telemetry for any K+ < 2.5, ECG changes, or true hypocalcemic tetany (especially post-thyroidectomy).',
    patientAdvice: [
      'Address underlying cause (diuretics, chronic vomiting/diarrhea, or lifelong adherence to Calcium and One Alpha post-thyroidectomy).',
    ],
    redFlags: [
      'Ascending muscle weakness, dyspnea, or VT/Torsades in hypokalemia',
      'Laryngospasm/stridor, seizures, or QTc prolongation in hypocalcemia',
      'Swelling or severe burning at IV cannula during Calcium/KCl infusion (STOP line STAT!)',
    ],
  },

  'rx-113': {
    title: 'Core Eye Emergencies: Chemical Burn, Corneal Abrasion & Open Globe (ER)',
    complaint:
      'Bleach/lye/lime/acid splash to eye (seconds-matter sight-saving emergency!) — or acute painful tearing post-scratch, or suspected Open Globe rupture',
    prescription: [
      {
        drug: '1) Chemical Eye Burn (BEFORE Any Exam or Visual Acuity!): Immediate Copious Irrigation ≥ 30 Min + pH Check After 5–10 Min!',
        dose: '1 drop topical anesthetic in ER ONLY (**Benox 0.4%**) → **continuous irrigation with 1–2L Normal Saline / Ringer Lactate for ≥ 30 min** with **double eyelid eversion** to sweep lime/lye particles → **wait 5–10 min after stopping irrigation before measuring pH** until **7.0–7.4** → **STAT Ophthalmology ER transfer!**',
        duration: 'Immediate seconds-matter ≥ 30 min',
        egpNote:
          'Alkali burns (lye/lime/ammonia/strong bleach) are worse than acids because they cause liquefactive necrosis deep into cornea! NEVER attempt chemical neutralization!',
      },
      {
        drug: '2) Simple Corneal Abrasion (After Excluding Open Globe & Foreign Body): Steroid-Free Antibiotic Drops!',
        dose: '**Vigamox (Moxifloxacin 0.5%)** or **Ofloxacin** (**MANDATORY anti-Pseudomonas drop like Moxifloxacin / Ciprofloxacin for contact-lens wearers!**) 1 drop **q4–6h x 5d** + **Cetal** PO (avoid **Brufen / NSAIDs** if **Hyphema** present!) + Ophthalmology review within 24–48hr.',
        duration: '5d',
      },
      {
        drug: '3) Suspected Open Globe Injury: Rigid Eye Shield — ZERO Drops or Pressure + Broad-Spectrum IV Antibiotics + Antiemetic + Tetanus!',
        dose: 'Place **rigid protective Eye Shield** without touching globe + **broad-spectrum IV antibiotic** + **IV antiemetic (Danset)** to prevent IOP spike from vomiting + **Tetanus** prophylaxis + **STAT Ophthalmic OR transfer!**',
        duration: 'Immediate Ophthalmology OR transfer',
      },
    ],
    alternatives: [
      'Nighttime lubrication for simple abrasion in non-contact-lens wearers (registered Egypt eye ointments — **NO Erythromycin, unregistered as eye oint in Egypt!**): **Tobrex / Tobrin / Avazir 0.3% eye oint**, **Terramycin / Oxypol 5g eye oint** (warning: do NOT dispense 14g dermatologic Terramycin!), **Miphenicol / Epiphenicol 1%**, **Ciprocin 0.3% eye oint**, or **Fucithalmic 1%**.',
    ],
    neverDo: [
      'NEVER dispense topical anesthetic **Benox (Benoxinate)** for home use (causes corneal melt & perforation!), NEVER attempt **chemical neutralization** (exothermic burn!), and NEVER prescribe **Erythromycin eye ointment** (does NOT exist in Egypt — all registered forms are skin gels/ointments!).',
      'NEVER prescribe steroid or steroid-combo eye drops/ointments (**Pred Forte, Tobradex, Maxitrol, Dexatobrin, Thalmotobrin D, Co-Avazir, Dexaflox, Loxtra, Duoeffectum, Cortiphen, Terracortril, Spersadex Comp, Ocuphenicol-D**) for a red/abraded eye before slit-lamp exam (triggers catastrophic HSV/fungal corneal perforation!)!',
      'In **Open Globe:** NEVER instill ANY drops/ointments, check IOP, press, or irrigate the eye! NEVER patch an abrasion in contact-lens wearers or vegetative trauma (Pseudomonas!) or give NSAIDs with Hyphema.',
    ],
    disposition:
      'Chemical burn, suspected Open Globe, Hyphema, metallic/intraocular foreign body, or severe vision drop: same-hour transfer to Eye Hospital! Simple abrasion: Ophthalmology follow-up within 24–48hr.',
    patientAdvice: [
      'With corneal abrasion: strictly avoid rubbing the eye or wearing contact lenses until an ophthalmologist confirms complete corneal healing.',
    ],
    redFlags: [
      'Corneal opacification/whitening or limbal ischemia (blanching) in chemical burn',
      'Teardrop pupil or anterior chamber blood (Hyphema) — suspect Open Globe!',
      'Worsening pain, redness, purulent discharge, or vision drop after 24hr',
    ],
  },

  // =========================================================================
  // PART 5: 22 ULTRA-ACCURATE EGYPTIAN OUTPATIENT CLINIC & PRIMARY CARE RX (rx-114 .. rx-135)
  // =========================================================================

  'rx-114': {
    title: 'Dyslipidemia & Statins Management (Clinic — ESC / ACC)',
    complaint:
      'Elevated LDL-C (target stratified by ASCVD risk category!) — or severe hypertriglyceridemia TG ≥ 500 mg/dL (pancreatitis risk — treat secondary causes & DM first!)',
    prescription: [
      {
        drug: '1) First-Line (Risk- & CrCl-Matched Statin): Ator / Lipitor 40–80mg or Crestor (Rosuvastatin) 20–40mg',
        dose: '1 tab PO OD (target **LDL < 55** for Very-High-Risk ASCVD only; **< 70–100** for high/moderate risk). **Critical renal adjustment:** if **CrCl < 30**, start **Rosuvastatin 5mg PO OD and NEVER exceed 10mg**! Watch statin CYP interactions with **Clarithromycin, Azoles, & Cyclosporine**!',
        duration: 'Lifelong continuous',
      },
      {
        drug: '2) If LDL Target Missed on Max Tolerated Statin: Add Ezetrol / Choletimb 10mg (Ezetimibe)',
        dose: '**10mg PO OD** alongside statin (yields ~20% additional LDL reduction with excellent safety)',
        duration: 'Continuous',
      },
      {
        drug: '3) Severe Hypertriglyceridemia TG ≥ 500 mg/dL (Plus DM, Alcohol & Weight Control): Renally Adjusted Fenofibrate!',
        dose: '**eGFR ≥ 60:** **Lipanthyl Supra 160mg PO OD** with meal · **eGFR 30–59:** **Lipanthyl 160mg is UNSUITABLE!** Max **100mg standard (Finorate 100mg in Egypt)** or **67mg micronized** · **eGFR < 30: STRICTLY CONTRAINDICATED!** *(For select high-risk ASCVD/DM patients with TG 135–499 on statin: pure Icosapent Ethyl EPA — Vascepa unregistered in Egypt)*',
        duration: 'Continuous with Cr & lipid monitoring',
      },
    ],
    alternatives: [
      'True statin myalgia: check CK (only if symptomatic, NOT routinely!) & TSH → try alternate lower-dose statin + Ezetimibe; refractory/very-high-risk ASCVD (not only familial hypercholesterolemia!): refer for **PCSK9i**.',
    ],
    neverDo: [
      'NEVER prescribe Fenofibrate if **eGFR < 30**, and NEVER prescribe Lipanthyl Supra 160mg at **eGFR 30–59**! NEVER combine Gemfibrozil + Statin (fatal rhabdomyolysis!).',
      'Generally avoid statins in pregnancy and lactation (except rare extreme ASCVD cases via specialist risk-benefit).',
      'Do NOT discontinue statins for mild transient ALT elevation (< 3x ULN) or because cholesterol normalized.',
    ],
    disposition:
      'Repeat Lipid Profile in **4–12 wk** with baseline ALT (CK only if muscle symptoms); refer for PCSK9i if above goal in very-high-risk ASCVD or FH.',
    patientAdvice: [
      'Adopt a Mediterranean diet (olive oil, fish, fiber, cut refined sugars/fried foods) plus 150 min/wk brisk walking.',
    ],
    redFlags: [
      'Severe muscle pain/weakness with dark urine (Rhabdomyolysis — stop statin & check CK/Cr STAT!)',
      'TG ≥ 1000 mg/dL with severe epigastric pain (Acute Pancreatitis — rx-68!)',
      'ALT > 3x ULN accompanied by jaundice',
    ],
  },

  'rx-115': {
    title: 'Adult Vitamin D & Vitamin B12 Deficiency (Clinic)',
    complaint:
      'Confirmed Vitamin D deficiency (25(OH)D < 20 ng/mL; severe < 10–12) with Ca/Cr check — or B12 deficiency (< 200 pg/mL) with paresthesia, MCV > 100 anemia, or chronic Metformin',
    prescription: [
      {
        drug: '1) Vitamin D Deficiency (< 20 ng/mL): Cholecalciferol (Vitamin D3) 50,000 IU PO Weekly x 8 wk',
        dose: '**50,000 IU PO q1wk (Breva D3 / Cholecalcital / Ossofortin 50,000 IU) with a fatty meal x 8 wk** (or **Davalindi 5,000 IU PO OD x 8 wk**) → then maintenance **1,000–2,000 IU PO OD** with reassessment!',
        duration: '8 wk load then maintenance',
        egpNote:
          'Check serum Ca and renal function and repeat 25(OH)D after 3 mo (do NOT repeat loading without retesting!).',
      },
      {
        drug: '2) Vitamin B12 Deficiency: Depovit B12 (Hydroxocobalamin) or Betolvex (Cyanocobalamin) 1000mcg IM',
        dose: '**With neurologic symptoms (Hydroxocobalamin — Depovit B12):** **1000mcg IM on alternate days until neurologic improvement plateaus** (NOT just 6 shots!) then **1mg IM q2mo lifelong**! **Without neuro signs:** 1000mcg IM 3x/wk x 2 wk then q2–3mo (or monthly for Betolvex; or **1000–2000mcg PO OD** if no malabsorption). *(**Monitor serum K+ in severe anemia** over first 48hr for abrupt hypokalemia!)*',
        duration: 'Per etiology (lifelong if Pernicious)',
      },
    ],
    alternatives: [
      'Common Egypt B12 deficiency causes: chronic Metformin (periodic B12 check by duration/risk), long-term PPIs, bariatric surgery, vegan diet; co-replace Folic Acid if concurrently deficient.',
    ],
    neverDo: [
      'NEVER treat routine nutritional Vitamin D deficiency with One Alpha (Alfacalcidol) or Calcitriol (causes hypercalcemia and nephrocalcinosis!).',
      'NEVER give Folic Acid monotherapy for macrocytic anemia (MCV > 100) before excluding/treating B12 deficiency (masks anemia while subacute spinal cord degeneration progresses!), and NEVER neglect K+ checks when treating severe B12 anemia!',
    ],
    disposition:
      'Clinic follow-up with repeat CBC/Retics (+ K+ in severe anemia) for B12 and 25(OH)D at 3 mo.',
    patientAdvice: [
      'Vitamin D absorbs best with the main meal; do not replace confirmed therapy with sun exposure alone.',
    ],
    redFlags: [
      'Ataxia, gait unsteadiness, or lower limb weakness (Subacute Combined Degeneration — intensive IM B12 STAT!)',
      'Polydipsia, nausea, constipation, and hypercalcemia (Vitamin D toxicity)',
      'Severe anemia or new muscle weakness/arrhythmia after starting B12 (check K+!)',
    ],
  },

  'rx-116': {
    title: 'Diabetic Peripheral Neuropathy (Clinic — ADA / FDA)',
    complaint:
      'Stocking-glove burning, tingling, and numbness in a diabetic — perform monofilament foot & pulse exam and exclude B12/TSH/CKD first; pick drug by comorbidities!',
    prescription: [
      {
        drug: '1) Option 1 (Ideal with Depression / Chronic Pain): Cymbalta / Duloxeprin (Duloxetine)',
        dose: 'Start **30mg PO QAM x 1 wk** then **60mg PO OD** (**avoid if eGFR < 30 or significant liver disease**; monitor BP & mood; **FORBIDDEN with MAOI; watch Serotonin Syndrome with Tramadol/SSRIs!**)',
        duration: 'Evaluate response at 4–8 wk',
      },
      {
        drug: '2) Option 2 (Strict CrCl Adjustment & FDA Respiratory Warning!): Pregabalin (Lyrica/Kemirica) or Gabapentin',
        dose: '**Pregabalin:** start 75mg PO QHS → 75–150mg PO q12h (**CrCl caps:** 30–60: max 300mg/d; 15–30: max 150mg/d; < 15: max 75mg/d!). **Gabapentin:** start 300mg PO QHS → 300–600mg PO TID (**CrCl caps:** 30–59: 200–700mg/d; 15–29: 200–300mg/d!). **FDA Warning:** risk of **fatal respiratory depression** with opioids, CNS depressants, COPD, and elderly!',
        duration: 'Continuous if effective',
      },
      {
        drug: '3) Option 3 Budget Choice (Non-Elderly Without Cardiac / BPH / Glaucoma Contraindications): Tryptizol (Amitriptyline)',
        dose: '**10–25mg PO QHS** (titrate slowly up to 50–75mg; **FORBIDDEN post-recent MI or with Heart Block/arrhythmia** — obtain ECG if CV risk factors!) + optimize HbA1c & periodic B12 for Metformin users!',
        duration: 'Continuous if effective',
      },
    ],
    alternatives: [
      'Alpha-Lipoic Acid (Thiotacid 600mg) has less consistent evidence and is NOT an equivalent substitute for first-line agents.',
    ],
    neverDo: [
      'Lethal FDA Warning for Gabapentinoids (Pregabalin/Gabapentin): **fatal respiratory depression risk** combined with opioids/benzodiazepines or in COPD/elderly; NEVER prescribe without CrCl adjustment!',
      'NEVER prescribe chronic Tramadol/opioids, NEVER give Amitriptyline to elderly, post-MI, heart block, glaucoma, or BPH patients, and NEVER give Duloxetine with MAOI, liver disease, or eGFR < 30!',
      'NEVER skip physical diabetic foot and pedal pulse examination in clinic!',
    ],
    disposition:
      'Clinic follow-up at 4–6 wk to assess pain relief, side effects, and routine diabetic foot screening.',
    patientAdvice: [
      'Inspect feet daily with a mirror, wear wide medical footwear, never walk barefoot or use hot water bottles, and never mix Pregabalin/Gabapentin with sedatives or opioids.',
    ],
    redFlags: [
      'Foot ulcer, wound, or hot red swollen foot (Diabetic Foot / Charcot Foot — rx-70!)',
      'Ascending motor weakness or marked asymmetry',
      'Excessive somnolence or bradypnea on Pregabalin/Gabapentin',
    ],
  },

  'rx-117': {
    title: 'Tension-Type Headache & Trigeminal Neuralgia (Clinic)',
    complaint:
      'Tension headache: bilateral band-like pressing pain without nausea/throbbing · Trigeminal neuralgia: brief electric-shock facial jabs triggered by eating or washing face',
    prescription: [
      {
        drug: '1) Tension Headache: Acute Analgesia (Respecting MOH Limits!) — Daily Amitriptyline for Prevention (NOT PRN!)',
        dose: '**Acute attack:** Paracetamol 1g PO, Ibuprofen 400mg PO, or Naproxen 500mg PO (**avoid ≥ 15 d/mo** simple analgesics or **≥ 10 d/mo** combo/triptans!). **Frequent chronic TTH:** **Amitriptyline 10–25mg PO QHS daily** (takes weeks — NEVER PRN!).',
        duration: 'PRN acute / daily preventive',
      },
      {
        drug: '2) Trigeminal Neuralgia (Global 1st-Line): Tegretol (Carbamazepine) — SJS/TEN, Pregnancy & Interaction Warnings!',
        dose: 'Start **100mg PO q12h** and titrate gradually to control (**200–400mg PO q12h**; better-tolerated alternative: **Trileptal / Oxcarbazepine 300mg PO q12h**). **Labs:** CBC, Na+, LFTs. **Fatal FDA Warning:** STOP immediately for ANY rash (**SJS/TEN risk**; HLA-B*1502 testing in at-risk Asian ancestry!). **Teratogenic, causes hormonal contraception failure, and drops Warfarin & DOAC levels!**',
        duration: 'Chronic with CBC, Na+ & LFT monitoring',
        egpNote:
          'Brain MRI is appropriate to exclude secondary causes (especially age < 40 yr, bilateral pain, or fixed sensory loss!).',
      },
    ],
    alternatives: [
      'If Carbamazepine/Oxcarbazepine fails or is not tolerated: Pregabalin / Gabapentin / Baclofen and Neurosurgery referral.',
    ],
    neverDo: [
      'Lethal Carbamazepine contraindications: **AV block, bone marrow suppression, MAOI, and skin rash (SJS/TEN — stop STAT!)**; **teratogenic, invalidates OCPs & Implanon, and reduces Warfarin/DOAC efficacy!**',
      'NEVER allow frequent analgesic overuse (≥ 15 d/mo simple or ≥ 10 d/mo combination → Medication Overuse Headache!) and NEVER prescribe preventive Amitriptyline PRN!',
      'NEVER extract healthy teeth in trigeminal neuralgia!',
    ],
    disposition:
      'Clinic follow-up; Neurology referral + Brain MRI (mandatory if age < 40 yr, fixed facial numbness, or bilateral involvement).',
    patientAdvice: [
      'Stop Tegretol and go to ER immediately if any skin rash or mouth ulcers appear; avoid pregnancy on it and use non-hormonal contraception.',
    ],
    redFlags: [
      'Skin rash, mouth ulcers, or fever on Carbamazepine (SJS/TEN — stop & ER STAT!)',
      'Thunderclap headache (SAH) or new headache > 50 yr with jaw claudication (Giant Cell Arteritis — ESR/CRP & STAT steroids!)',
      'Persistent facial numbness, bilateral trigeminal neuralgia, or onset < 40 yr',
    ],
  },

  'rx-118': {
    title: 'Stable Chronic HFrEF — The 4 Pillars of GDMT (Clinic — ESC / AHA)',
    complaint:
      'Stable chronic heart failure with reduced EF (EF ≤ 40%) in clinic — systematically initiating all 4 mortality-reducing GDMT pillars!',
    prescription: [
      {
        drug: '1) Pillar 1 + Pillar 2: Entresto (Exact Strengths!) or ACEi + Evidence-Based Beta-Blocker (Once Euvolemic!)',
        dose: '**Entresto (Sacubitril/Valsartan):** **24/26mg → 49/51mg → 97/103mg PO q12h** (mandatory **36hr washout** after ACEi; **FORBIDDEN if prior Angioedema!**) or **Tritace 2.5→10mg PO OD** + **Concor (Bisoprolol) 1.25→10mg PO OD** or **Dilatrend (Carvedilol) 3.125→25mg PO q12h** (**Carvedilol FORBIDDEN in asthma!** Reduce/hold if HR < 60, SBP < 90, or AKI!).',
        duration: 'Lifelong',
      },
      {
        drug: '2) Pillar 3 + Pillar 4: SGLT2i (Jardiance / Forxiga 10mg) + MRA (Spironolactone 25mg)',
        dose: '**Jardiance / Empacoza or Forxiga 10mg PO QAM** (including non-diabetics per eGFR cutoff — **hold during acute illness/vomiting/surgery to prevent euglycemic DKA!**) + **Spironolactone 25mg PO OD** (only if K+ < 5.0 & eGFR > 30; **recheck K+ & Cr in 3–7d then monthly during titration** — do NOT wait 2 wk!).',
        duration: 'Lifelong',
      },
      {
        drug: '3) Volume & Congestion Control Only (Loop Diuretic): Lasix 40mg or Torsemide 10–20mg',
        dose: 'Titrate to lowest dose maintaining euvolemic dry weight (may require daily adjustment per weight and congestion)',
        duration: 'Per congestion status',
      },
    ],
    alternatives: [
      'Confirmed iron deficiency in HFrEF (**Ferritin < 100** or **100–299 with TSAT < 20%**): IV iron (**Ferinject**) improves exercise capacity — **FDA Boxed Warning (2026): check serum phosphate in at-risk patients and before any repeat dose within 3 mo!**',
    ],
    neverDo: [
      'NEVER use **ARNI (Entresto), ACEi, MRA, or SGLT2i in pregnancy** (discontinue/switch immediately when planning or confirming pregnancy!).',
      'NEVER give Entresto with any history of **Angioedema** or within **36hr** of last ACEi; NEVER give **Carvedilol in asthma**; NEVER use **NSAIDs, Diltiazem/Verapamil, or Pioglitazone** in HFrEF!',
      'NEVER initiate beta-blocker during acute pulmonary edema/low-output instability, and NEVER skip checking K+/Cr within 3–7d of starting Spironolactone!',
    ],
    disposition:
      'Cardiology review q2–4wk with K+/Cr check 3–7d after MRA; immediate ER for > 2 kg weight gain in 3d or orthopnea/PND (rx-42).',
    patientAdvice: [
      'Weigh yourself every morning, limit salt (< 5 g/d), temporarily hold SGLT2i during vomiting/diarrhea/severe illness, and never stop cardiac medications without your physician.',
    ],
    redFlags: [
      'Weight gain > 2 kg within 3d or orthopnea/PND (acute decompensation — rx-42!)',
      'SBP < 90 or HR < 60 with dizziness/syncope or AKI',
      'K+ > 5.5 or lip/laryngeal swelling (Angioedema — ER STAT!)',
    ],
  },

  'rx-119': {
    title: 'Adult Primary Care GAD, Depression & Insomnia (NICE NG222)',
    complaint:
      'Adults ≥ 18 yr ONLY (< 18 yr → specialist referral!) — chronic anxiety, depression, or insomnia after screening suicidality, mania history, and organic causes as indicated!',
    prescription: [
      {
        drug: '1) Psychological Therapy (CBT) 1st-Line in Mild Depression/GAD + SSRI by Severity & Patient Choice (NICE NG222!)',
        dose: '**Do NOT offer routine SSRI first-line in less-severe depression before CBT unless patient prefers it!** When indicated: **Sertraline (Lustral/Moodapex) 25mg PO QAM x 1 wk then 50mg QAM** (preferred post-MI & generally compatible with breastfeeding monitoring infant) or **Escitalopram (Cipralex) 5mg PO OD x 1 wk then 10mg OD** (**max 10mg in elderly ≥ 65 yr; QT warning!**).',
        duration: '6–12 mo post-remission (taper off)',
        egpNote:
          'Follow-up within 1 wk for young adults < 25 yr (1–2 wk for others); full effect takes 2–4 wk and NEVER stop abruptly!',
      },
      {
        drug: '2) Chronic Insomnia: CBT-I is Primary — NOT Routine Melatonin!',
        dose: 'Fixed wake time, avoid evening screens/caffeine, and rule out **Sleep Apnea, mania, substance use, & culprit drugs** (**Melatonin 3mg PO QHS** short-term in select cases only)',
        duration: 'Lifestyle + CBT-I',
      },
    ],
    alternatives: [
      'Order TSH / CBC / B12 / Vit D when clinical cues or risk factors exist (not reflexively for every patient); refer for SNRI or Psychiatry if first SSRI fails.',
    ],
    neverDo: [
      'NEVER apply this protocol to patients **< 18 yr** (refer immediately to Child & Adolescent Psychiatry!), and NEVER initiate SSRI without excluding **Bipolar Disorder** and assessing **suicidality**!',
      'Key SSRI hazards: **QT prolongation (especially Escitalopram)**, **bleeding risk with NSAIDs/anticoagulants**, **hyponatremia in elderly**, and **Serotonin Syndrome** with Tramadol/Triptans/MAOI!',
      'NEVER prescribe chronic Benzodiazepines (Xanax / Calmepam / Ativan / Neuril) for insomnia or GAD!',
    ],
    disposition:
      'Review within **1 wk for ages < 25 yr** (1–2 wk for others); urgent Psychiatry referral for active suicidal ideation, psychosis, mania, or failure of 2 trials.',
    patientAdvice: [
      'Daily physical exercise and CBT double recovery rates; never stop medication abruptly and contact your doctor immediately for worsening anxiety or self-harm thoughts.',
    ],
    redFlags: [
      'Active suicidal thoughts or self-harm plan (psychiatric emergency & immediate safety protection!)',
      'Manic symptoms (decreased need for sleep without fatigue, pressured speech, impulsivity — Bipolar)',
      'Hallucinations, delusions, severe postpartum depression, or age < 18 yr',
    ],
  },

  'rx-120': {
    title: 'Acne Vulgaris — Mild, Moderate & Severe (Clinic — AAD 2024)',
    complaint:
      'Open/closed comedones, inflammatory papules/pustules on face/back, or deep painful nodules causing scarring',
    prescription: [
      {
        drug: '1) Foundation for ALL Grades: Adapalene 0.1% QHS + Benzoyl Peroxide 5% QAM (or Fixed Combo Adapalene Duo Forte / Acniact)',
        dose: '**Adapalene / Acnescave 0.1% Gel** (or **Marpalene 0.1% cream**) pea-sized dot **QHS** (start every other night first 2 wk!) + **Akneroxid-5 / Panoxyl 5% QAM** (0 plain 2.5% BP in Egypt; bleaches fabrics!) + oil-free moisturizer & sunscreen!',
        duration: '8–12 wk for full clinical effect',
      },
      {
        drug: '2) Moderate Inflammatory Acne: Topical Clindasol 1% (Always with BP!) or Oral Doxycycline (or Hormonal in Females)',
        dose: '**Topical:** **Clindasol 1% / Dalacin T** with BP (**avoid Clindagram/Clindanoid which contain Tretinoin!**) · **Oral (> 8 yr, non-pregnant):** **Doxycycline 100mg PO OD** (or BID if severe) **upright with full glass of water, stay upright 30–60 min, separate dairy/iron 2hr**, max 3–4 mo alongside BP+Retinoid! · **Females (AAD 2024):** **Spironolactone 50–100mg PO OD** (strict contraception!) or **COCs** (especially with PCOS — rx-128)',
        duration: '8–12 wk (max 3–4 mo for Doxy)',
        egpNote:
          'Pregnancy-safe: Azaderm / Skinoren 20% (Egypt has 20% NOT 15%!) or Aknemycin 2% / Acne Benz ONLY — fatal pregnancy trap: avoid Erytin / Isoromyderm / Isotretoderm (contain retinoids!).',
      },
    ],
    alternatives: [
      'Severe nodulocystic/scarring acne: Dermatology referral for Isotretinoin (Netlook 10/20/40mg or Roaccutane 10/20mg) with 2 contraceptive methods (1 mo pre, during, 1 mo post) and mandatory monthly β-hCG; per AAD 2024: check LFTs & Lipids at baseline and peak dose (~Month 2) only in healthy patients without routine CBC, and ban blood donation for 1 mo post-stop!',
    ],
    neverDo: [
      'NEVER prescribe Adapalene, Tretinoin, Isotretinoin, Doxycycline, or Spironolactone in pregnancy or women planning pregnancy (severe teratogenicity!).',
      'NEVER combine Doxycycline + Isotretinoin (causes Pseudotumor Cerebri & vision loss!).',
      'NEVER prescribe topical or oral antibiotics for acne > 3–4 mo or as monotherapy without Retinoid + Benzoyl Peroxide.',
    ],
    disposition:
      'Dermatology review at 8–12 wk; early Dermatology referral for deep nodulocystic or early scarring acne.',
    patientAdvice: [
      'Never pick or squeeze acne lesions (causes permanent scars and hyperpigmentation!); visible improvement begins gradually at 6–8 wk — consistency, moisturizer, and sunscreen are essential.',
    ],
    redFlags: [
      'Deep painful cystic nodules leaving scars (Dermatology referral for Isotretinoin)',
      'Fever, arthralgias, and severely ulcerating acne (Acne Fulminans)',
      'Hyperandrogenism signs and irregular menses (evaluate PCOS — rx-128)',
    ],
  },

  'rx-121': {
    title: 'Seborrheic Dermatitis & Dandruff (Clinic)',
    complaint:
      'Greasy yellow/white scalp scales with pruritus or erythematous flaking on eyebrows, nasolabial folds, and chin (flares in winter and stress)',
    prescription: [
      {
        drug: '1) Scalp: Ketoconazole 2% Shampoo (Nizoral / Nizapex / Ketoderm / Konazole) — or Selenium Sulfide 1% (Selengena / Selsun Blue)',
        dose: 'Lather onto scalp and leave foam **5–10 full min before rinsing**, **twice weekly x 4 wk** → then q1–2wk maintenance! (**Egypt market note:** Selengena & Selsun Blue are **1%** NOT 2.5%; no Ciclopirox shampoo exists in Egypt — Mycoster 1% is a leave-on scalp solution!)',
        duration: '4 wk then weekly maintenance',
      },
      {
        drug: '2) Face, Eyebrows & Nasolabial Folds: Ketoconazole 2% Cream + Brief Alfacort / Micort 1% for Flares Only',
        dose: '**Ketoconazole 2% cream** BID **x 2–4 wk** (ONLY for severe redness/itch: **Alfacort / Micort 1% / Novacortin 1%** BID **x 3–5d ONLY** — NOT Hydrocort 0.1% Butyrate! — or **Elidel 1% / Tarolimus 0.03%** for recurrent flares!)',
        duration: '2–4 wk',
      },
    ],
    alternatives: [
      'Infantile Cradle Cap: apply mineral/baby oil or white petrolatum pre-bath, gently brush scales, and wash with mild baby shampoo — NEVER olive oil (feeds Malassezia yeast and disrupts infant skin barrier!).',
    ],
    neverDo: [
      'NEVER apply potent or mid-potency steroids (Betnovate / Dermovate / Hydrocort 0.1% Butyrate) on face or eyebrows (atrophy & severe rebound!).',
      'NEVER apply olive oil to infantile cradle cap, and do not promise a 1-week cure — this chronic relapsing condition needs weekly maintenance shampoo.',
    ],
    disposition:
      'Outpatient clinic care; Dermatology referral if psoriasis or tinea capitis suspected, or abrupt severe/refractory seborrheic dermatitis in an adult (exclude HIV or Parkinson disease).',
    patientAdvice: [
      'Leave medicated shampoo lathered on the scalp for a full 5 min before rinsing — rinsing immediately removes its antifungal action against Malassezia.',
    ],
    redFlags: [
      'Scaly alopecia patch with cervical lymphadenopathy in a child (Tinea Capitis — oral therapy rx-102!)',
      'Sudden severe/refractory seborrheic dermatitis in an adult (screen HIV or Parkinson)',
      'Thick silvery elbow/knee plaques (Psoriasis) or warm purulence',
    ],
  },

  'rx-122': {
    title: 'Cutaneous Warts (Verruca) & Corns (Clinic)',
    complaint:
      'Rough painful hyperkeratotic papule on hand or sole with pinpoint black dots (thrombosed capillaries — HPV)',
    prescription: [
      {
        drug: '1) Clinic 1st-Line (Healthy Patients Without DM/PAD and ≥ 2 yr!): Collomak / Cornide (Salicylic Acid)',
        dose: 'Soak in warm water **5–10 min** → gently pare surface → shield surrounding normal skin with Vaseline → apply **1 drop Collomak (20% Salicylic + 5% Lactic + 2% Polidocanol)** strictly onto wart **QHS daily x 6–12 wk** (**flammable due to Acetone; avoid large surface areas!**)',
        duration: '6–12 wk with steady adherence',
      },
      {
        drug: '2) Refractory, Facial, or Anogenital Warts: Dermatology Referral for Cryotherapy or Aldara (Imiquimod 5%)',
        dose: 'Cryotherapy q2–3wk · Non-pregnant anogenital warts: **Aldara (Imiquimod 5%)** 3x/wk QHS up to 16 wk (wash off after 6–10hr, weakens latex condoms, **avoid in pregnancy — pregnancy uses Cryotherapy or TCA ONLY; 0 Podophyllotoxin in Egypt!**)',
        duration: 'Per Dermatology sessions',
      },
    ],
    alternatives: [
      'Watchful waiting is acceptable for painless warts in children (spontaneous clearance within 1–2 yr!). For frictional corns (no black dots): proper wide footwear and silicone pads — NO keratolytics in diabetics!',
    ],
    neverDo: [
      'Limb-saving contraindication: NEVER prescribe Collomak, Cornide, or salicylic acid corn plasters to any diabetic, neuropathic, or PAD patient (chemical burn → diabetic foot ulcer/amputation!), NEVER use < 2 yr or over large areas (salicylism!).',
      'NEVER apply Salicylic Acid to face, genitalia, or fissured/bleeding skin, and NEVER use Imiquimod in pregnancy!',
    ],
    disposition:
      'Outpatient home care for healthy individuals; Dermatology / Diabetic Foot referral for diabetics, immunocompromised, or anogenital, facial, or peri/subungual warts.',
    patientAdvice: [
      'Never cut warts with scissors or razors (spreads HPV to adjacent skin), keep Collomak away from open flames, and wear sandals in public pools and gyms.',
    ],
    redFlags: [
      'Diabetic, peripheral neuropathy, or immunocompromised patient (immediate referral without keratolytics!)',
      'Persistent bleeding, rapid color/shape change, or ulceration (exclude skin malignancy)',
      'Anogenital warts (Dermatology & STI screen) or peri/subungual warts',
    ],
  },

  'rx-123': {
    title: 'Plantar Fasciitis (Heel Spur) & Tendinitis (Clinic — JOSPT 2023)',
    complaint:
      'Sharp stabbing inferior heel pain on first morning steps (or after prolonged sitting) easing gradually with walking',
    prescription: [
      {
        drug: '1) True Cornerstone (JOSPT 2023 — > 85% Success): Specific Plantar Fascia Stretching + Silicone Heel Cup + Ice + Low-Dye Taping',
        dose: '**Pull toes back to stretch plantar fascia & Achilles tendon 30 sec x 3 reps BEFORE first morning step** + **roll frozen water bottle 10–15 min** + **silicone Heel Cup** & **Low-Dye Taping** + progressive high-load strengthening + **Dorsiflexion Night Splint** if refractory > 6 wk!',
        duration: '6–12 wk daily',
      },
      {
        drug: '2) Topical & Brief Oral Analgesia (After Excluding Pregnancy ≥ 20 wk & NSAID Contraindications!): Diclofenac Gel 1% + Short Naproxen / Brufen',
        dose: '**Voltaren / Olfen Gel 1%** topically TID (avoid Adwiflam & topical NSAIDs in late pregnancy!) + brief **Naproxen 500mg PO q12h** or **Brufen 400mg PO q8h x 5–7d** with PPI (forbidden in pregnancy ≥ 20 wk, anticoagulants, HF/IHD, CKD/PUD → alternative **Cetal 1g PO** max ≤ 4g/d!)',
        duration: '5–7d PRN',
      },
    ],
    alternatives: [
      'Lateral heel X-ray is unnecessary for diagnosis (bony heel spurs are incidental in healthy people); for Achilles tendinopathy, eccentric / heavy slow resistance (HSR) loading is primary; if failing at 3 mo refer to PT or ESWT.',
    ],
    neverDo: [
      'NEVER inject corticosteroids into the Achilles tendon even once (tendon rupture risk!) and NEVER repeat heel steroid injections (fat-pad atrophy & plantar fascia rupture!).',
      'NEVER prescribe oral or late-pregnancy topical NSAIDs to a pregnant woman with plantar fasciitis (very common in pregnancy!) or to anticoagulated/CKD/PUD patients.',
    ],
    disposition:
      'Clinic & physiotherapy follow-up; Orthopedics referral if persistent > 3–6 mo despite consistent stretching and night splint.',
    patientAdvice: [
      'Step immediately into soft cushioned house slippers upon getting out of bed; weight loss noticeably accelerates recovery.',
    ],
    redFlags: [
      'Sudden Achilles pop with inability to plantarflex and positive Thompson test (Achilles tendon rupture!)',
      'Burning numbness radiating across sole (Tarsal Tunnel Syndrome or lumbar radiculopathy)',
      'Warm swelling or constant nocturnal rest pain (stress fracture or inflammatory spondyloarthropathy)',
    ],
  },

  'rx-124': {
    title: 'Carpal Tunnel Syndrome (Clinic — AAOS 2024)',
    complaint:
      'Numbness, tingling, and pain in thumb, index, middle, and radial ring finger waking patient at night (Flick Sign) — common in pregnancy, DM, & thyroid disease (clinical diagnosis via CTS-6!)',
    prescription: [
      {
        drug: '1) First-Line (Short-Term Relief in Mild/Moderate & Pregnancy!): Neutral Wrist Splint',
        dose: 'Wear a **Neutral Wrist Splint** nightly throughout sleep **x 6–8 wk** + minimize repetitive wrist flexion (**AAOS 2024 note:** splinting and steroid injection give **short-term symptom relief only** and do not alter long-term disease course!)',
        duration: '6–8 wk',
      },
      {
        drug: '2) Screen Treatable Secondary Causes + Safe Analgesia (NO NSAIDs in Pregnancy & NO Excess B6!)',
        dose: 'Check **TSH**, **HbA1c**, & **Vitamin B12** (for DM/Metformin — rx-115/rx-116) + brief **Cetal 1g PO** PRN (**NO NSAIDs in pregnancy ≥ 20 wk, CKD/PUD/anticoagulants** — per **AAOS 2024:** NSAIDs, diuretics, and **Vitamin B6** do NOT alter disease progression!)',
        duration: 'Initial workup',
      },
    ],
    alternatives: [
      'Key AAOS May 2024 update: diagnosis is clinical via CTS-6 — do NOT order routine NCS/EMG or ultrasound when clinical diagnosis is clear (reserve for diagnostic doubt, excluding cervical radiculopathy/ulnar nerve, or surgical planning; avoid MRI). Refer early for surgical release (open or endoscopic equal outcomes) if bothersome symptoms persist, numbness becomes constant, or thumb weakness/atrophy develops!',
    ],
    neverDo: [
      'NEVER delay surgical referral when thumb weakness, thenar muscle atrophy, or constant 24hr numbness is present (permanent median nerve damage requires early release!).',
      'NEVER prescribe NSAIDs for pregnancy-related CTS, and NEVER chronically overdose Vitamin B6 (> 100–200mg/d via Neuroton/Milga combos — causes paradoxical sensory neuropathy!).',
    ],
    disposition:
      'Follow up at 6–8 wk (pregnancy CTS usually resolves postpartum!); early Surgical referral for persistent symptoms, constant numbness, or any motor atrophy.',
    patientAdvice: [
      'Avoid sleeping with flexed wrists and take frequent breaks from prolonged smartphone gripping or repetitive manual work.',
    ],
    redFlags: [
      'Weak grip, dropping objects, or thenar muscle wasting (urgent surgical release!)',
      'Constant 24hr numbness and loss of sensation',
      'Little/ring finger numbness or neck-radiating pain (ulnar neuropathy or cervical radiculopathy)',
    ],
  },

  'rx-125': {
    title: 'Dry Eye, Blepharitis & Stye (Clinic — AAO 2024)',
    complaint:
      'Tender eyelid margin lump (stye/chalazion), lid-margin flaking/itching, or burning eye strain with screens (WITHOUT vision loss or deep eye pain!)',
    prescription: [
      {
        drug: '1) Stye (Hordeolum) & Blepharitis: Warm Compresses + Lid Cleansers (AAO 2024)',
        dose: '**Clean warm water compresses 10–15 min TID–QID** + gentle lid massage + lash-margin hygiene with **lid wipes / Hypochlorous acid 0.01%** (baby shampoo can irritate eyes & disrupt lipid layer; tea tree oil for Demodex!)',
        duration: '7–14d (drains spontaneously)',
      },
      {
        drug: '2) Topical Antibiotic (Purulent/Bacterial Lid Infection ONLY) + Preseptal Cellulitis Guardrails!',
        dose: 'Simple styes usually need NO topical antibiotic; if purulent: **Tobrex / Tobrin / Avazir 0.3% eye oint** (note **Fucithalmic 1% is viscous drops**, NOT ointment!) BID **x 5–7d** · **Spreading eyelid redness/swelling (Preseptal Cellulitis):** **Augmentin 1g PO q12h** (superior to Ceporex + add MRSA coverage if purulent/stye) with **mandatory 24–48hr review and mandatory IV admission for ANY infant < 1 yr or severe case!**',
        duration: '5–7d (24–48hr review for Preseptal)',
      },
      {
        drug: '3) Dry Eye Disease: Truly Preservative-Free SDU Artificial Tears!',
        dose: '**Refresh Plus unidoses / Systane SDU / Optive SDU / Polyfresh SDU** 1 drop OU **4–6x/d** (plus bedtime **Polyfresh Night** oint if severe, warning of temporary blur) + **20–20–20** screen rule!',
        duration: 'Safe daily continuous',
        egpNote:
          'Critical Egypt traps: Hyfresh 0.2% 10mL bottle contains BAK! Refresh Tears 15mL contains Purite & Systane 10mL contains Polyquad (only SDU vials are truly preservative-free!); beware Idroflog SDU containing hidden Hydrocortisone 0.001% — NEVER use as routine tear drop!',
      },
    ],
    alternatives: [
      'Chronic painless Chalazion (> 2 mo despite warm compresses): refer to Ophthalmology clinic for simple incision & curettage.',
    ],
    neverDo: [
      'NEVER squeeze a stye with fingers or lance with a needle (pushes infection into orbit causing Orbital Cellulitis or cavernous sinus thrombosis!).',
      'NEVER prescribe steroid drops or hidden steroid combos (Tobradex / Maxitrol / Dexatobrin / Co-Avazir / Dexaflox / Loxtra / Idroflog SDU — matches rx-113) without Ophthalmology exam, and NEVER treat Preseptal Cellulitis outpatient in an infant < 1 yr!',
    ],
    disposition:
      'Outpatient care for simple cases; inpatient IV admission for Preseptal Cellulitis in infants < 1 yr or severe disease; immediate Eye ER transfer for any suspected Orbital Cellulitis!',
    patientAdvice: [
      'Avoid eye makeup and contact lenses until the stye fully heals, and minimize direct AC airflow onto the eyes.',
    ],
    redFlags: [
      'Severe lid swelling/erythema with painful eye movements, proptosis, or diplopia (Orbital Cellulitis — IV admission ER STAT!)',
      'Recurrent Chalazion at the exact same spot in an older adult (Ophthalmology biopsy to exclude Sebaceous Gland Carcinoma!)',
      'Acute vision loss, deep ocular pain, or severe photophobia',
    ],
  },

  'rx-126': {
    title: 'Routine Antenatal Care, Supplements & Vaccines (WHO / ACOG / MOH)',
    complaint:
      'Pregnant woman at routine PHU or clinic visit — evidence-based supplements, comprehensive 1st-trimester labs, safe vaccines, and Anti-D prophylaxis',
    prescription: [
      {
        drug: '1) Folate, Iron & Calcium (Per Intake & Hb/Ferritin) + Low-Dose Aspirin ONLY for High Preeclampsia Risk',
        dose: '**Folic Acid 400–800mcg PO OD** (500mcg common in Egypt; **5mg PO OD** for DM, AEDs, or prior NTD — continue folate with iron throughout pregnancy!) + **elemental Iron 30–60mg PO OD** (therapeutic dose per Hb/Ferritin) + **Calcium (1.5–2g/d per WHO for low dietary intake — separate ≥ 2hr from iron!)** + **Aspocid 75–150mg PO QHS** for high preeclampsia risk (start 12–28 wk, ideally < 16 wk).',
        duration: 'Throughout pregnancy & lactation',
      },
      {
        drug: '2) Mandatory Comprehensive 1st-Trimester Labs (CDC / ACOG) + 24–28 wk OGTT!',
        dose: '**CBC, Blood Group & Rh + Antibody Screen (1st trimester!), early Urine Culture (screen ASB!), HBsAg, HCV, HIV, & Syphilis** + **Rubella/Varicella immunity** (vaccinate non-immune **postpartum ONLY!**) + **Thalassemia** screen per history + **75g OGTT at 24–28 wk**.',
        duration: '1st visit + 24–28 wk',
      },
      {
        drug: '3) Recommended Pregnancy Vaccines + Anti-D for Rh-Negative',
        dose: '**Tdap at 27–36 wk every pregnancy** + **seasonal inactivated Influenza** + **seasonal RSV vaccine at 32–36 wk (if available)** · **Rh- (unsensitized):** **Anti-D 300mcg IM at 28 wk** + dose within **72hr postpartum if newborn is Rh+**!',
        duration: 'Antenatal schedule',
      },
    ],
    alternatives: [
      'Vitamin D3 (600–1000 IU PO OD) is safe; check BP, weight, urine protein, fundal growth, and fetal movement at every visit, tailoring visit intervals to risk.',
    ],
    neverDo: [
      'NEVER administer live vaccines during pregnancy (**MMR / Varicella** — postpartum only for non-immune!), and NEVER prescribe high-dose Vitamin A, Retinoids, ACEi/ARBs, Statins, Doxycycline, or Fluoroquinolones!',
      'NEVER give NSAIDs after 20–28 wk gestation (ductus arteriosus closure & oligohydramnios), and NEVER take iron simultaneously with calcium, milk, or tea!',
      'Do NOT rely rigidly on "< 10 kicks in 2hr" — **ANY noticeable change or decrease in fetal movement warrants immediate same-day assessment!**',
    ],
    disposition:
      'Risk-stratified antenatal visits (e.g. q4wk → q2wk → weekly); any BP ≥ 140/90 requires urgent evaluation (ER STAT if ≥ 160/110 or symptomatic — rx-73).',
    patientAdvice: [
      'Avoid excessive liver in 1st trimester, raw meats, and unpasteurized dairy; drink water to thirst; report immediately to ER for any drop or change in fetal movement.',
    ],
    redFlags: [
      'BP ≥ 140/90 with symptoms or ≥ 160/110 (Preeclampsia — rx-73!)',
      'Any vaginal bleeding or fluid leakage (rx-99 / rx-100!)',
      'Any noticeable drop or change in fetal movement (same-day evaluation STAT — do not wait to count 10 kicks!)',
    ],
  },

  'rx-127': {
    title: 'Primary Dysmenorrhea & Stable Heavy Menstrual Bleeding (Clinic — NICE NG88)',
    complaint:
      'Severe menstrual cramps in a young woman without pelvic pathology — or heavy/irregular menstrual bleeding in a stable woman (MANDATORY β-hCG, pelvic exam & CBC first — TSH/US as indicated!)',
    prescription: [
      {
        drug: '1) Primary Dysmenorrhea: Defined-Dose NSAIDs with Clear Contraindications (Start at First Drop of Bleeding!)',
        dose: '**Naproxen 500mg PO then 250mg q6–8h** (max **1250mg/d**), **Brufen 400–600mg PO q6–8h** (max **2400mg/d**), or **Ponstan (Mefenamic Acid) 500mg PO q8h** (max 1500mg/d x 2–3d only) after food. **Contraindications:** PUD/bleed, CKD, anticoagulants, NSAID asthma, & pregnancy!',
        duration: 'First 2–3d of menses only',
      },
      {
        drug: '2) Heavy Menstrual Bleeding (HMB — Post-Negative β-hCG!): Mirena (1st-Line Long-Term — NICE NG88) or Kapron (TXA)',
        dose: '**Mirena LNG-IUS:** 1st-line long-term pharmacotherapy to reduce HMB (NICE NG88)! **Non-hormonal during bleeding:** **Kapron (Tranexamic Acid) 1g PO q8h** (per formulation strength, max **3–4g/d** with **renal adjustment!**) **x 3–5d** + iron replacement (rx-25)!',
        duration: 'First 3–5d (TXA) / long-term (Mirena)',
        egpNote:
          'Fatal warning: Kapron (TXA) is contraindicated with prior/active thromboembolism (DVT/PE) and combined OCPs (COCs) per label — adjust dose in renal impairment!',
      },
    ],
    alternatives: [
      'Long-term control if Mirena declined: Combined OCPs (COCs) or continuous progestin after WHO MEC eligibility screen (rx-128).',
    ],
    neverDo: [
      'NEVER treat irregular uterine bleeding before performing β-hCG pregnancy test, pelvic exam, and CBC (could be miscarriage or Ectopic — rx-99!).',
      'NEVER omit **Endometrial Biopsy** in: (1) age **≥ 45 yr**, (2) ANY postmenopausal bleeding, or (3) **ANY age with risk factors** (obesity, PCOS, Tamoxifen, or persistent intermenstrual/irregular bleeding — NICE NG88)!',
    ],
    disposition:
      'Clinic follow-up with pelvic exam, CBC (+ US/TSH as indicated), and endometrial biopsy whenever indicated; immediate ER if hypotension, Hb < 7, or heavy ongoing hemorrhage.',
    patientAdvice: [
      'For menstrual cramps: taking NSAIDs at the very first sign of bleeding (with food and no contraindications) doubles pain relief.',
    ],
    redFlags: [
      'Any postmenopausal bleeding or persistent irregular bleeding with obesity/PCOS/Tamoxifen/age ≥ 45 yr (mandatory endometrial biopsy!)',
      'Dizziness, severe pallor, tachycardia, or bleeding soaking ≥ 1 pad/hr',
      'Progressive pelvic pain or dyspareunia (suspect Endometriosis)',
    ],
  },

  'rx-128': {
    title: 'PCOS & Safe Contraception Selection (Clinic — WHO MEC 2025)',
    complaint:
      'Oligomenorrhea/hirsutism/acne (PCOS — Rotterdam) — or choosing safe contraception (mandatory BP check, VTE & WHO MEC screening!)',
    prescription: [
      {
        drug: '1) PCOS (Not Seeking Pregnancy): 5–10% Weight Loss + COCs (With VTE Screen) ± Metformin for Metabolic Indications',
        dose: '**5–10% weight loss** (1st-line) + **COCs** for cycle regulation & endometrial protection (note: **Drospirenone pills like Yasmin** may carry relatively higher VTE risk!). **Metformin (Cidophage XR 500→1500mg PO OD):** NOT routine for every PCOS — reserve for metabolic dysfunction/IGT/obesity or when COCs are unsuitable!',
        duration: 'Review q3–6mo',
        egpNote:
          'For PCOS fertility induction: global 1st-line is Letrozole under OB/GYN supervision (do NOT assume Metformin prevents GDM or preeclampsia!).',
      },
      {
        drug: '2) Estrogen-Free Contraception (Lactating / HTN / Migraine with Aura): POPs, IUD, or Implanon (NOT Zero-Contraindication!)',
        dose: '**Progestin-only pills:** **Cerazette (Desogestrel)** missed-pill window **12hr** · **Microlut (Levonorgestrel)** missed-pill window **3hr ONLY!** — or **Copper / Hormonal IUD** — or **Implanon implant**. *(Warning: **ALL hormonal methods including Implanon, POPs, & Mirena are STRICTLY CONTRAINDICATED in current breast cancer!**)*',
        duration: 'Per chosen method',
      },
    ],
    alternatives: [
      'Healthy non-lactating woman after BP & WHO MEC check: low-estrogen COCs (Gynera / Marvelon / Yasmin). *(Key distinction: Migraine WITHOUT aura < 35 yr = WHO MEC Cat 2, NOT Cat 4!)*',
    ],
    neverDo: [
      'Fatal COC Contraindications (WHO MEC Cat 4): (1) **current breast cancer** (forbids ALL hormonal methods!), (2) **Migraine WITH aura at ANY age**, (3) **prior DVT/PE, thrombophilia, IHD, stroke, or severe liver disease**, (4) **BP ≥ 160/100** (140–159/90–99 = Cat 3), (5) **smoker ≥ 35 yr smoking ≥ 15 cig/d** (< 15 = Cat 3), (6) **breastfeeding < 6 wk = Cat 4, and 6 wk–6 mo = Cat 3 (WHO MEC 2025)!**',
      'Watch enzyme-inducer failures of **COCs & Implanon**: **Carbamazepine, Phenytoin, & Rifampicin** cause contraceptive failure (use Copper IUD or non-interacting method)!',
      'NEVER leave a PCOS patient amenorrheic > 3–4 mo without endometrial protection (endometrial hyperplasia/cancer risk!).',
    ],
    disposition:
      'PHU / OB/GYN follow-up with regular BP checks plus OGTT and lipid panel screening in PCOS.',
    patientAdvice: [
      'Respect missed-pill windows strictly: Cerazette within 12hr, Microlut within 3hr only (if > 3hr late, use barrier backup 48hr); for COCs missing ≥ 2 pills, use backup for 7d.',
    ],
    redFlags: [
      'Unilateral leg swelling/pain or dyspnea/chest pain on COCs (DVT/PE — stop & ER STAT!)',
      'Severe new headache or new visual aura',
      'Missed menses with abdominal pain (rule out pregnancy!)',
    ],
  },

  'rx-129': {
    title: 'Osteoporosis & Alendronate / Denosumab Guardrails (Clinic — AACE / FDA)',
    complaint:
      'Postmenopausal woman or older adult with DEXA T-score ≤ -2.5, fragility fracture, or chronic PO steroids > 3 mo (screen secondary causes first: CBC, Ca, Albumin, PO4, Cr/CrCl, ALP, TSH, 25(OH)D!)',
    prescription: [
      {
        drug: '1) First-Line: Alendronate 70mg (Fosamax 70mg / Osteonate 70mg) — ONLY if CrCl ≥ 35 mL/min!',
        dose: '**70mg PO once weekly QAM on empty stomach with plain water (200 mL)** + **stay upright (standing/sitting) 30–60 min before ANY food, drink, other pill, or lying down!** (After 3–5 yr: discuss **Drug Holiday** ONLY in low/moderate risk; high-risk continues or switches!).',
        duration: '3–5 yr then risk reassessment',
        egpNote:
          'Severe esophageal hazard: taking with juice/coffee or lying down causes esophageal ulcer/perforation! Very-High-Risk fracture patients → specialist referral to consider anabolic agent first!',
      },
      {
        drug: '2) Co-Therapy: Calcium (1,000–1,200mg/d Diet + Supplement) + Vitamin D3 (Per Level, 800–1,000 IU/d)',
        dose: 'Ensure normal **serum Calcium & 25(OH)D BEFORE starting any osteoporosis agent** + weight-bearing resistance & balance exercises!',
        duration: 'Continuous',
      },
    ],
    alternatives: [
      'Oral intolerance / severe GERD (provided **CrCl ≥ 35 mL/min**): **Aclasta (Zoledronic Acid 5mg IV annually — caution: NOT oncology Zometa 4mg!)**.',
      'Advanced CKD (**CrCl < 35 mL/min**): **refer to Endo/Nephrology** for CKD-MBD evaluation — **NEVER prescribe Denosumab reflexively** due to **FDA Boxed Warning** for severe fatal hypocalcemia!',
    ],
    neverDo: [
      'FDA Boxed Warning for Denosumab (Prolia): (1) **severe/fatal hypocalcemia in advanced CKD** (especially dialysis & CKD-MBD — refer to specialist!), (2) **NEVER abruptly stop or delay Denosumab doses** (triggers **rebound multiple vertebral fractures** — must transition to follow-on agent!).',
      'NEVER prescribe Alendronate or Zoledronic Acid if **CrCl < 35 mL/min**, esophageal stricture/achalasia, inability to sit upright 30 min, or uncorrected hypocalcemia!',
      'NEVER forget osteoporosis prophylaxis on Prednisolone ≥ 5–7.5mg/d for ≥ 3 mo; do NOT delay therapy in very-high-risk patients waiting for routine dental exams!',
    ],
    disposition:
      'Individualize DEXA monitoring intervals by risk and therapy (not rigidly q2yr for all); dental check if risk factors exist without delaying very-high-risk treatment.',
    patientAdvice: [
      'Fall-proofing the home (night lighting, removing slippery rugs, bathroom grab bars) prevents hip fractures as effectively as medication.',
    ],
    redFlags: [
      'Severe chest pain or odynophagia/dysphagia after Alendronate (esophageal ulcer — stop STAT!)',
      'New persistent thigh or groin pain (Atypical Femur Fracture — bilateral femur X-rays!)',
      'Paresthesia/tetany after Denosumab (emergent severe hypocalcemia!) or chronic jaw pain (ONJ)',
    ],
  },

  'rx-130': {
    title: 'Adult Acute Bacterial Prostatitis & Epididymo-Orchitis (EAU 2026 / CDC)',
    complaint:
      'Adults ONLY (prepubertal boys → Pediatric Urology!) — Prostatitis: fever, rigors, dysuria & perineal pain · Epididymitis: gradual testicular pain/swelling after excluding torsion (rx-98!) & Fournier\'s Gangrene!',
    prescription: [
      {
        drug: '1) Acute Bacterial Prostatitis (Pre-Treatment Urine Culture + Blood Cultures if Febrile/Toxic!)',
        dose: '**Severe / high fever / toxic / PO intolerant (EAU 2026):** start IV **Ceftriaxone 2g IV q24h** (± **Gentamicin 5mg/kg IV** or **Amikacin 15mg/kg IV**, renally adjusted) then step down to prostate-penetrating PO **per culture**. **Mild stable:** do NOT prescribe blind FQs in high-resistance settings — choose susceptible oral agent (**Ciprofloxacin 500mg PO q12h**, **Levofloxacin 500mg PO q24h**, or **Septrin DS 800/160mg PO q12h**, renally adjusted!). Duration: **2–4 wk** (IDSA 2025: ≥ 10–14d per response).',
        duration: '2–4 wk (≥ 10–14d)',
      },
      {
        drug: '2) Epididymo-Orchitis (By Sexual History + NAAT & Urine Culture — NOT Arbitrary Age 35 Cutoff!)',
        dose: '**Suspected STI:** single-dose **Ceftriaxone** (**500mg IM** CDC; **1g** if ≥ 150 kg; or **1g IM/IV** **EAU 2026**) + **Doxycycline 100mg PO q12h x 10–14d**. **Insertive anal intercourse:** **Ceftriaxone + Levofloxacin 500mg PO OD x 10d**. **Enteric organism (post-gonorrhea exclusion & per susceptibility):** **Levofloxacin 500mg PO OD x 10–14d** (CrCl-adjusted & screen FQ contraindications!).',
        duration: '10–14d',
      },
      {
        drug: '3) Supportive Care: Full-Dose Analgesia + Scrotal Elevation & Ice Packs (+ Tamsulosin Only for Partial Retention)',
        dose: '**Brufen (Ibuprofen) 400mg PO q8h** with food (only if no NSAID contraindications: CKD/PUD/CV) or **Cetal (Paracetamol) 500mg–1g PO q6h** (max **≤ 4g/d**!) + scrotal support & cold packs (Tamsulosin 0.4mg is NOT mandatory for all!).',
        duration: '5–7d',
      },
    ],
    alternatives: [
      'STI cases (CDC): treat **all partners from past 60d**, screen **HIV & Syphilis**, and abstain from intercourse **≥ 7d until symptoms resolve**!',
      'Acute urinary retention in acute prostatitis: avoid routine urethral Foley — prefer **Suprapubic catheterization** by Urology!',
    ],
    neverDo: [
      'Fatal contraindication in acute prostatitis: NEVER perform prostatic massage or vigorous DRE (triggers instant Septic Shock!), and avoid routine urethral catheterization for retention.',
      'NEVER diagnose acute sudden scrotal pain as epididymitis without excluding testicular torsion (rx-98!), NEVER miss Fournier\'s Gangrene, and NEVER ignore persistent post-treatment mass/swelling (get US to exclude testicular tumor!).',
      'NEVER give blind empiric fluoroquinolones in high-resistance settings, and honor all FQ warnings (tendon/aorta/QT/myasthenia/renal).',
    ],
    disposition:
      'Immediate IV admission for acute prostatitis with high fever, sepsis, or retention; 48–72hr culture review; **mandatory scrotal US for any persistent post-treatment mass to exclude testicular cancer!**',
    patientAdvice: [
      'Complete the full course, return if fever fails to settle within 48–72hr or swelling persists afterward, and ensure partner treatment, STI testing, and ≥ 7d abstinence in STI cases.',
    ],
    redFlags: [
      'Sudden severe testicular pain (Testicular Torsion — OR STAT rx-98!)',
      'Perineal/scrotal necrosis, bullae, or subcutaneous crepitus = Fournier\'s Gangrene (broad IV antibiotics & emergent debridement STAT!)',
      'Urinary retention, sepsis, or persistent mass/swelling post-therapy (US to rule out abscess or testicular cancer!)',
    ],
  },

  'rx-131': {
    title: 'Impacted Cerumen (Ear Wax) & Acute Laryngitis / Hoarseness (Clinic)',
    complaint:
      'Cerumen: post-shower ear fullness and conductive hearing loss with occluding wax on otoscopy · Laryngitis: hoarseness/aphonia after URTI or vocal strain',
    prescription: [
      {
        drug: '1) Softening Impacted Cerumen (ONLY if Intact TM & Neither Diabetic Nor Immunocompromised!): Remowax 5% / Wax Out / Glycerin Bicarbonate Drops',
        dose: '**3–5 ear drops into affected ear BID x 3–5d** to soften wax → followed by gentle body-temp (37°C) irrigation or dry ENT suction if needed!',
        duration: '3–5d pre-irrigation',
      },
      {
        drug: '2) Acute Viral Laryngitis & Hoarseness: True Vocal Rest + Hydration + Cetal PRN',
        dose: '**True voice rest** (avoid shouting AND **avoid whispering** — whispering strains vocal cords more than quiet speech!) + oral hydration & cool/ambient humidification (avoid hot steam inhalation due to scald risk & poor evidence!) + treat GERD if present',
        duration: '7–14d (self-limited)',
      },
    ],
    alternatives: [
      'In ANY diabetic or immunocompromised patient (even painless!), TM perforation, or prior ear surgery: skip water irrigation and refer directly to ENT for dry **Microsuction**!',
    ],
    neverDo: [
      'NEVER irrigate ears with water in diabetics or immunocompromised patients (Malignant Otitis Externa risk!) or with TM perforation, purulent otorrhea, prior ear surgery, or severe otalgia!',
      'NEVER prescribe routine antibiotics or oral steroids for simple viral laryngitis/hoarseness, and avoid hot-steam inhalation (scald burns!).',
      'NEVER advise cotton buds (push wax deeper onto TM and lacerate canal!).',
    ],
    disposition:
      'Outpatient care; **mandatory Laryngoscopy referral for hoarseness persisting > 4 wk, or earlier/urgently if red flags** (smoking & age > 40 yr heighten urgency without changing the 4-wk ceiling).',
    patientAdvice: [
      'Drink plenty of fluids, rest your voice without whispering, and avoid smoking and dust during laryngitis.',
    ],
    redFlags: [
      'Hoarseness persisting > 4 wk (or earlier in smokers/concerning history — ENT laryngoscopy!)',
      'Inspiratory stridor, neck mass, hemoptysis, or dyspnea/dysphagia (urgent evaluation STAT!)',
      'Severe vertigo, severe otalgia, or bloody/purulent ear discharge',
    ],
  },

  'rx-132': {
    title: 'Stable Chronic Adult Asthma Maintenance (Clinic — GINA 2025/2026 Track 1)',
    complaint:
      'Adult asthmatic in clinic (daytime/nocturnal symptoms or frequent Ventolin use) — modern GINA 2025/2026 Track 1 anti-inflammatory reliever strategy!',
    prescription: [
      {
        drug: '1) Preferred Global Track 1 (GINA Steps 1–2 Mild Asthma): PRN ICS-Formoterol ONLY!',
        dose: '**Symbicort Turbuhaler 160/4.5 (Budesonide-Formoterol)** or **Foster 100/6 (Beclometasone-Formoterol):** **1 puff PRN** (seek same-day medical review if needing **> 12 puffs/d** Symbicort 160/4.5 or **> 8 puffs/d** Foster 100/6!)',
        duration: 'Continuous PRN',
        egpNote:
          'GINA 2025–2026: even mild asthma receives PRN ICS-Formoterol — SABA-only Ventolin monotherapy is obsolete!',
      },
      {
        drug: '2) Moderate Asthma (GINA Steps 3–4 — Most-Day Symptoms or Night Waking): Daily + PRN ICS-Formoterol (MART)',
        dose: '**Symbicort 160/4.5:** 1 puff (Step 3) or 2 puffs (Step 4) **BID + PRN** (review if **> 12 puffs/d**) — or **Foster 100/6:** 1 puff **BID + PRN** (review if **> 8 puffs/d**) + **rinse & spit** (in MART, it is the sole reliever — do NOT co-prescribe parallel Ventolin!)',
        duration: 'Continuous with q1–3mo review',
      },
      {
        drug: '3) Budget Alternative (Track 2): Daily Regular ICS Inhaler (Flixotide / Pulmicort) + PRN Ventolin',
        dose: 'With pressurized MDIs use a **Spacer** to boost lung delivery & reduce oral deposition (device/technique dependent); **Montelukast (Singulair 10mg PO QHS)** is adjunctive only after weighing alternatives (**FDA Boxed Warning: monitor neuropsychiatric/behavioral/sleep effects** — NOT equivalent to intranasal steroid for allergic rhinitis!)',
        duration: 'Continuous',
      },
    ],
    alternatives: [
      'Before escalating at every clinic visit, verify 3 things: (1) direct observation of inhaler technique, (2) daily adherence, (3) control of allergic rhinitis (rx-07), GERD (rx-09), & tobacco cessation!',
    ],
    neverDo: [
      'NEVER treat any adult asthmatic with SABA monotherapy (Ventolin / Farcolin alone) without ICS per GINA 2025–2026 (using ≥ 3 SABA canisters/yr predicts fatal exacerbations!).',
      'When on MART (ICS-Formoterol), do NOT add routine parallel SABA (Ventolin) rescue; NEVER prescribe LABA monotherapy without ICS in asthma!',
      'Avoid non-selective beta-blockers (Inderal / Propranolol) and NSAIDs in aspirin-exacerbated respiratory disease (AERD).',
    ],
    disposition:
      'Clinic review at 1–3 mo with a written Asthma Action Plan and technique/adherence audit before stepping up; Pulmonology referral for uncontrolled severe asthma (Step 5 / Biologics).',
    patientAdvice: [
      'Rinse mouth with water and spit after every ICS dose to prevent hoarseness and oral thrush; always carry your designated plan reliever (ICS-Formoterol in MART, or SABA only in Track 2).',
    ],
    redFlags: [
      'Exceeding > 12 puffs/d Symbicort 160/4.5 or > 8 puffs/d Foster 100/6 (same-day urgent medical review!)',
      'Reliever use > 2x/wk or ≥ 3 SABA canisters/yr',
      'Acute severe dyspnea with broken speech (ER STAT — rx-109!)',
    ],
  },

  'rx-133': {
    title: 'MASLD (Fatty Liver) & Compensated Cirrhosis Surveillance (Clinic — EASL 2024–2026)',
    complaint:
      'Ultrasound hepatic steatosis (MASLD — #1 liver finding in Egypt!) or compensated cirrhosis clinic follow-up — true disease-modifying care & HCC/variceal surveillance',
    prescription: [
      {
        drug: '1) Fatty Liver (MASLD): Gradual Weight Loss + Exercise + FIB-4 → Elastography Risk Stratification',
        dose: 'Realistic goals: **5% weight loss** improves steatosis, **7–10%** improves MASH inflammation, **≥ 10%** improves fibrosis + **150 min/wk** aerobic + resistance exercise + black coffee optional if no contraindications (pregnancy/arrhythmia/GERD/anxiety). **Triage:** **FIB-4 < 1.3** (< 2.0 if > 65 yr) low risk; **1.3–2.67 (indeterminate) → Elastography / FibroScan**; **> 2.67 → Hepatology referral**!',
        duration: 'Continuous lifestyle & follow-up',
        egpNote:
          'Honest patient counseling: Silymarin / Legalon ("liver-protection pills") have minimal effect and NEVER substitute for weight loss!',
      },
      {
        drug: '2) Statins, Cardiometabolic Agents & Modern MASH Therapies (By Indication & Fibrosis Stage F2–F3!)',
        dose: '**Statins (Ator / Crestor):** indicated and generally safe in compensated liver disease when CV-indicated (do NOT withhold for mild ALT < 3x ULN; monitor symptoms/LFTs). **Metabolic meds:** individualize by DM, CV, CKD & weight (**GLP-1 / SGLT2i**; avoid **Pioglitazone** in HF, decompensated cirrhosis, & fracture risk). **Non-cirrhotic F2–F3 MASH (EASL/FDA 2025–2026):** **Semaglutide 2.4mg SC** (Egypt: Wegovy/Ozempic) or **Resmetirom** (unregistered in Egypt — forbidden in decompensated cirrhosis!); **Vitamin E 800 IU/d** only for select non-diabetic biopsy-proven MASH after risk discussion.',
        duration: 'Continuous with periodic review',
      },
      {
        drug: '3) Compensated Cirrhosis Surveillance Schedule (Child-Pugh / MELD, HCC & Variceal Prophylaxis)',
        dose: '**Abdominal Ultrasound q6mo** (± **AFP** per protocol/imaging quality) for early HCC screening + **Child-Pugh / MELD** scoring + **Variceal evaluation** (apply **Baveno VII** platelet + Elastography criteria before endoscopy; start **Carvedilol** ONLY for CSPH or high-risk varices with safe BP & renal function!) + **HAV & HBV vaccination** if non-immune + nutrition.',
        duration: 'q6mo lifelong',
      },
    ],
    alternatives: [
      'Always exclude in any Egyptian patient with elevated liver enzymes: viral hepatitis (HBsAg & HCV Ab — 100 Million Health initiative!) and culprit drugs/unregulated herbs.',
    ],
    neverDo: [
      'NEVER prescribe NSAIDs (Cataflam / Voltaren / Ketolac), sedatives, or unknown herbal remedies in cirrhosis (precipitate variceal bleed, hepatorenal AKI, and hepatic encephalopathy!).',
      'Do NOT withhold clinically indicated Statins in fatty liver for mild ALT elevation (< 3x ULN), and NEVER prescribe Pioglitazone or Resmetirom in decompensated cirrhosis!',
    ],
    disposition:
      'Periodic clinic surveillance; **FIB-4 1.3–2.67 → Elastography**; Hepatology referral for **FIB-4 > 2.67**, elevated liver stiffness, portal hypertension signs, focal liver lesion, or decompensation.',
    patientAdvice: [
      'Completely eliminate sodas and sweetened juices (fructose is the #1 fuel for liver fat!) and strictly maintain q6mo cirrhosis surveillance.',
    ],
    redFlags: [
      'New jaundice, ascites, or leg edema (progression to decompensated cirrhosis)',
      'Hematemesis or black tarry stools Melena (ER STAT — rx-50!)',
      'Sleep reversal or confusion (Hepatic Encephalopathy — rx-16!)',
    ],
  },

  'rx-134': {
    title: 'Pediatric Chronic Constipation & Nocturnal Enuresis (Clinic — NASPGHAN / ICCS)',
    complaint:
      'Child with painful hard stools ≤ 2x/wk, stool withholding, or encopresis — or nocturnal enuresis at age ≥ 5 yr (post-urinalysis & RBS!)',
    prescription: [
      {
        drug: '1) Pediatric Functional Constipation (Global 1st-Line — NASPGHAN): PEG 3350 (Movicol Paediatric / Macrogol) or Lactulose (Sedalac)',
        dose: '**PEG 3350 (Movicol Paediatric / Junior; 6.563g/sachet — HALF adult Movicol sachet!):** maintenance **0.4–0.8 g/kg/d PO** (disimpaction first 3–6d: **1–1.5 g/kg/d**) · Ubiquitous Egypt alternative: **Lactulose (Sedalac) 1–2 mL/kg/d PO** (÷ 1–2 doses; **FORBIDDEN in Galactosemia — rx-15!**) for **≥ 2–3 mo minimum** (NOT 1 wk!)',
        duration: '2–3 mo then very gradual taper',
        egpNote:
          'Egypt traps: dispense Movicol Paediatric (6.563g/sachet) and NEVER colonoscopy-prep Fortrans! Behavioral training: unhurried toilet sitting 5–10 min post-meals with footstool support and zero punishment.',
      },
      {
        drug: '2) Primary Nocturnal Enuresis (≥ 5 yr — Post-Negative Urine, Glucose & Constipation!): Behavioral Therapy & Enuresis Alarm',
        dose: 'Zero scolding/punishment + structured daytime hydration tapering fluids 2hr pre-bedtime & pre-sleep voiding + **Enuresis Alarm** (highest long-term cure rate!)',
        duration: '3–6 mo',
      },
      {
        drug: '3) Approved Enuresis Pharmacotherapy (≥ 6 yr FDA/ICCS, or ≥ 5 yr NICE CG111): Oral/Sublingual Minirin / Desmodjust / Omegapress ONLY!',
        dose: '**Oral tabs (Minirin / Desmodjust / Omegapress):** **0.2mg PO** 1hr pre-bed (max **0.4mg**) · **or Sublingual (Minirin Melt):** **120mcg SL** (max **240mcg** — **bioequivalence trap: 120mcg Melt = 0.2mg tab!**) **STRICT fluid restriction from 1hr before dose until 8hr next morning** + **Sick-Day Hold Rule: STOP IMMEDIATELY during vomiting, diarrhea, or any fluid-imbalance illness!**',
        duration: '3 mo then 1-wk drug-free reassessment',
        egpNote:
          'Fatal Egypt trap: 3 Desmopressin nasal sprays remain registered in Egypt (Minirin nasal spray / Apo-Desmopressin / Egypress 10mcg) — STRICTLY BANNED for nocturnal enuresis (FDA/ICCS/MHRA warning: fatal hyponatremic seizures!).',
      },
    ],
    alternatives: [
      'Treating occult constipation alone cures a large proportion of pediatric enuresis because a loaded rectum compresses the bladder!',
    ],
    neverDo: [
      '**Fatal Egypt trap:** NEVER prescribe ANY **Desmopressin nasal spray** for bedwetting (**Minirin nasal spray / Apo-Desmopressin / Egypress 10mcg** — lethal **hyponatremic seizures**!), NEVER allow evening excess water with Minirin, and NEVER continue during **gastroenteritis/vomiting/diarrhea (Sick-Day Hold — stop STAT!)**!',
      'NEVER give **sodium phosphate enemas in Egypt (Enemax enema / Phosphates enema — brand Fleet does not exist!)** to children **< 2 yr** (FDA warning: fatal hyperphosphatemia, hypocalcemia, cardiac arrest!), and NEVER give **Lactulose** in **Galactosemia (rx-15)**!',
      'NEVER stop pediatric laxatives after 1 wk once stools soften (relapses within days — requires 2–3 mo!), and NEVER miss delayed meconium > 48hr or neonatal-onset constipation (suspect **Hirschsprung Disease** — Pediatric Surgery referral!).',
    ],
    disposition:
      'Clinic follow-up q4wk; Pediatric Surgery or Pediatric Nephrology referral for any organic red flag or daytime urinary incontinence.',
    patientAdvice: [
      'Children never intentionally wet the bed or withhold stools — calm encouragement with star charts speeds recovery; with Minirin, strictly limit evening fluids and stop immediately if vomiting, diarrhea, or high fever occurs.',
    ],
    redFlags: [
      'Delayed meconium > 48hr at birth, severe abdominal distension, or failure to thrive (Hirschsprung)',
      'Secondary enuresis after > 6 mo dryness with polydipsia or daytime wetting (rule out DM/DKA & UTI STAT!)',
      'Leg weakness or lumbosacral hairy patch/dimple (Spinal Dysraphism) or headache/vomiting/seizures on Minirin (emergent hyponatremia!)',
    ],
  },

  'rx-135': {
    title: 'Egypt MOH Pediatric Vaccines, Post-Vaccine Fever & Complementary Feeding (PHU)',
    complaint:
      'PHU & clinic reference for the Egypt MOH EPI vaccination schedule, true vs false contraindications, and optimal first-2-year nutrition',
    prescription: [
      {
        drug: '1) Egypt MOH Mandatory EPI Schedule + Key Optional Vaccines',
        dose: '**Birth:** HepB (**within first 24hr**) + OPV-0 + **BCG** · **2, 4, 6 mo:** Pentavalent (DPT+Hib+HepB) + OPV + **IPV (3 mandatory injected doses)** · **9 mo:** OPV + **Vitamin A (1 cap = 100,000 IU)** · **12 mo:** **MMR-1 + OPV ONLY** (**NO Penta or DPT at 12 mo!**) · **18 mo:** **MMR-2 + DPT booster (NOT Penta!) + OPV + Vitamin A (2 caps = 200,000 IU)**! (Key optional: **Rotavirus** before 15 wk, **PCV**, **Varicella** at 1 yr)',
        duration: 'Birth through 18 mo schedule',
        egpNote:
          'Always verify the local health-office vaccination card for any periodic Egypt MOH EPI updates.',
      },
      {
        drug: '2) Post-Vaccine Fever or Injection-Site Pain: Cetal PRN ONLY + Cool Compress',
        dose: '**Cetal (Paracetamol) 15 mg/kg/dose PO q6h** (max **60–75 mg/kg/d**) **ONLY if fever rises or infant is uncomfortable** (NOT prophylactically pre-vaccine as it may mildly blunt antibody response!) + cool damp cloth on injection site!',
        duration: '24–48hr post-vaccine',
      },
      {
        drug: '3) Optimal Complementary Feeding (WHO 2023 / AAP): Exclusive Breastfeeding 6 mo → Solids at 6 mo',
        dose: '**From 4 mo (exclusively breastfed — AAP):** **prophylactic Iron 1 mg/kg/d PO** until iron-rich solids established · **At 6 mo:** iron-rich solids (**well-cooked whole egg**, not yolk only, lentils, mashed liver/meat, oats, pureed vegetables/fruits; **plain yogurt & unsalted pasteurized cheese allowed from 6 mo**) + **early peanut strictly as smooth thinned butter mixed in water/yogurt or fine powder** (NO whole nuts < 4 yr due to choking — rx-147!) + **Vidrop (4 drops < 1 yr · 6 drops ≥ 1 yr — verify drop strength rx-107!)**',
        duration: 'First 2 yr',
      },
    ],
    alternatives: [
      '**False Contraindications (Do NOT Delay Vaccination!):** mild coryza without high fever, mild diarrhea, current antibiotic course, or stable prematurity (vaccinate by chronologic age).',
      '**Critical Preterm < 2 kg HepB Exception:** delaying birth dose (until 1 mo or discharge) applies **ONLY if mother is HBsAg-negative!** If mother is **HBsAg-positive or unknown** → **MANDATORY HepB vaccine + HBIG 0.5mL IM within 12hr of birth regardless of weight** (does NOT count toward primary 3-dose series — give 3 subsequent doses starting at 1 mo = 4 total doses!).',
    ],
    neverDo: [
      'NEVER give **honey** to any infant < 1 yr (fatal **Infant Botulism**!), and NEVER give **fruit juices, added sugar, or added salt** before 1 yr (AAP / WHO 2023)!',
      'NEVER give **whole cow\'s or buffalo milk as main drink** before 1 yr (occult GI bleeding & severe IDA — whereas plain yogurt & unsalted pasteurized cheese are allowed from 6 mo!), and NEVER give **whole nuts/seeds** under 4 yr (choking — rx-147!).',
      'NEVER give live vaccines (**BCG / OPV / MMR / Rotavirus / Varicella**) to severely immunocompromised children or those on chemotherapy/high-dose steroids, and NEVER delay **HepB + HBIG** in a < 2 kg preterm of an HBsAg+ mother!',
    ],
    disposition:
      'Plot weight, length, and head circumference growth charts at every PHU vaccine visit and verify local health-office updates.',
    patientAdvice: [
      'Observe the infant for 15 min after vaccination; mild site redness/swelling or low fever in the first 48hr is normal — do not give prophylactic antipyretics before shots.',
      'Introduce well-cooked whole egg and smoothly thinned peanut butter from 6 mo; avoid honey, whole cow\'s milk as a drink, juices, sugar, and salt before 1 yr, and avoid whole nuts before 4 yr.',
    ],
    redFlags: [
      'Severe allergic reaction (lip swelling or breathing difficulty — Anaphylaxis rx-35!)',
      'Inconsolable high-pitched crying > 3hr, seizures, or severe lethargy post-vaccine',
      'Severe expanding suppurative axillary lymphadenitis post-BCG or faltering growth curve',
    ],
  },

  // =========================================================================
  // PART 6: FINAL 15 HIGH-YIELD CLINIC & ER PROTOCOLS TO COMPLETE 150 (rx-136 .. rx-150)
  // =========================================================================

  'rx-136': {
    title: 'Warfarin (Marevan) Supratherapeutic INR & Reversal (ASH)',
    complaint:
      'Mechanical valve or AF patient on Marevan with INR > 4.5 — ANY head trauma on Warfarin mandates STAT CT Brain even if asymptomatic!',
    prescription: [
      {
        drug: '1) INR 4.5–10 Without Bleeding: Hold 1–2 Doses Marevan + Recheck INR in 24–48hr (Audit Cause!)',
        dose: 'Do NOT give routine Vitamin K (only **1–2.5mg PO** if very high bleeding risk); resume at adjusted dose based on cause, prior maintenance dose, and drug interactions!',
        duration: 'Follow-up in 24–48hr',
      },
      {
        drug: '2) INR > 10 Without Bleeding: Hold Marevan + Konakion MM (Vitamin K1) 2.5–5mg PO!',
        dose: '**Konakion MM 10mg/1mL** is officially licensed for both **IV & PO** use in Egypt → draw **0.25–0.5 mL PO** (for non-bleeding high INR ONLY, NOT major bleeding!) + recheck INR in 24hr',
        duration: 'Single dose + 24hr INR check',
      },
      {
        drug: '3) Major / Life-Threatening / Intracranial Bleed at Any Elevated INR: ASH-Dosed 4-Factor PCC + Slow IV Konakion 10mg!',
        dose: '**4-Factor PCC (ASH):** INR 2–<4: **25 U/kg** (max 2,500) · INR 4–6: **35 U/kg** (max 3,500) · INR > 6: **50 U/kg** (max 5,000) — *(only if PCC unavailable: **FFP 15 mL/kg**)* + **Vitamin K1 (Konakion MM) 10mg slow IV infusion in 50 mL Saline over 30 min** + hold Marevan & admit STAT!',
        duration: 'Emergent reversal STAT',
      },
    ],
    alternatives: [
      'INR targets depend on mechanical valve type, position, and patient risk factors (AF & DVT/PE = 2.0–3.0; mechanical valves per cardiothoracic report).',
      'Top Egypt drug interactions spiking INR: **Daktarin / Miconazole Oral Gel (even topical oral gel!), Septrin, Amiodarone, Flagyl, Cipro, Klacid, Fluconazole, & NSAIDs!**',
    ],
    neverDo: [
      'NEVER discharge any patient on Warfarin after head trauma without a **STAT CT Brain**, even if completely asymptomatic!',
      'NEVER inject Vitamin K IM (huge hematoma!), NEVER give IV push fast (anaphylactoid reaction!), and NEVER give 10mg Vitamin K to a non-bleeding mechanical valve patient!',
    ],
    disposition:
      'Non-bleeding: close 24–48hr review; any internal bleed, falling Hb, or head injury: immediate ER admission and reversal!',
    patientAdvice: [
      'Keep daily leafy-green intake steady and never start any antibiotic, painkiller, or even oral antifungal gel (Daktarin/Miconaz) without telling your doctor you take Marevan!',
    ],
    redFlags: [
      'Any head bump on Warfarin (STAT CT Brain even if asymptomatic!) or headache/slurred speech/weakness (ICH!)',
      'Hematemesis, melena, or gross hematuria',
      'Tachycardia, hypotension, or dropping Hb',
    ],
  },

  'rx-137': {
    title: "Chronic Hyperthyroidism & Graves' Disease (Clinic — ATA / MHRA)",
    complaint:
      "Palpitations, weight loss, heat intolerance, tremor, and proptosis (Graves') with suppressed TSH & elevated FT4/FT3 — check baseline CBC & LFTs BEFORE starting!",
    prescription: [
      {
        drug: '1) Clinic 1st-Line (Non-Pregnant — With Effective Contraception Throughout!): Carbimazole (Neomercazole 5mg / Thyrocarbin 20mg)',
        dose: '**15–30mg PO OD** per FT4/FT3 severity (alert: **Thyrocarbin is 20mg NOT 5mg!**) → maintenance **5–10mg PO OD** guided by **FT4/FT3 q4–6wk** (NOT TSH alone!). **MHRA warning:** effective contraception mandatory throughout Carbimazole!',
        duration: "12–18 mo for Graves'",
      },
      {
        drug: '2) Symptom Control (Palpitations & Tremor): Inderal (Propranolol) 10–40mg',
        dose: '**20–40mg PO q8h** (extreme caution/avoid in **asthma, bradycardia, HF, & DM** — even cardioselective beta-blockers require caution in asthma!)',
        duration: 'First 4–8 wk until FT4 normalizes',
      },
      {
        drug: '3) Pregnancy (Lowest Dose Keeping FT4 at Upper Normal — NO Block-and-Replace!): PTU 1st Trimester → Carbimazole',
        dose: '**1st trimester (to wk 16):** **PTU (Thyrocil 50mg): 50–150mg/d PO ÷ q8h** (lowest effective dose!) → **2nd & 3rd trimesters:** switch to **Carbimazole** at lowest dose keeping FT4 near upper normal limit!',
        duration: 'Endo + OB/GYN co-management',
      },
    ],
    alternatives: [
      "Definitive options for Graves' or toxic nodule: Radioactive Iodine (RAI — contraindicated in pregnancy, lactation, & active/severe orbitopathy!) or Thyroidectomy.",
    ],
    neverDo: [
      '2 Fatal MHRA/ATA Warnings: (1) If **Agranulocytosis** occurs (fever/sore throat/mouth ulcers → stop drug & STAT CBC): **NEVER switch to PTU or vice versa due to fatal cross-reactivity!** (2) If **Acute Pancreatitis** occurs: **STOP Carbimazole permanently and NEVER re-challenge!**',
      'NEVER prescribe Carbimazole in 1st trimester or without effective contraception in reproductive-age women, and NEVER give RAI in pregnancy or lactation!',
    ],
    disposition:
      'Baseline CBC/LFTs pre-therapy, then FT4/FT3 q4–6wk (STAT CBC only if symptomatic, not routine asymptomatic); ER STAT for thyroid storm (rx-85).',
    patientAdvice: [
      'Stop smoking completely (worsens Graves\' eye disease!), use reliable contraception on Carbimazole, and stop the drug & obtain same-day CBC for any fever or sore throat.',
    ],
    redFlags: [
      'Fever with sore throat or mouth ulcers (Agranulocytosis — stop drug & STAT CBC; NEVER switch to PTU!)',
      'Severe acute abdominal pain (pancreatitis — permanent stop!) or jaundice (hepatotoxicity)',
      'Fever > 39°C, HR > 140, and delirium (Thyroid Storm — rx-85!)',
    ],
  },

  'rx-138': {
    title: 'Gestational Diabetes Mellitus & Postpartum Screening (ADA 2026)',
    complaint:
      'Confirmed GDM on 75g OGTT at 24–28 wk (fasting ≥ 92 · 1hr ≥ 180 · 2hr ≥ 153) — preventing macrosomia, neonatal hypoglycemia, and Euglycemic DKA!',
    prescription: [
      {
        drug: '1) First-Line (Controls 70–85% of Cases!): Individualized Medical Nutrition + 30 min/d Walking + 4x/d SMBG',
        dose: 'Strict pregnancy targets (ADA 2026): fasting **< 95 mg/dL** · 1hr postprandial **< 140 mg/dL** · 2hr postprandial **< 120 mg/dL**! (1–2 wk trial per baseline hyperglycemia)',
        duration: 'Throughout pregnancy',
      },
      {
        drug: '2) Global Preferred 1st-Line Pharmacotherapy (ADA/ACOG): Subcutaneous Insulin with Weekly Dose Titration!',
        dose: 'Basal (**NPH / Glargine / Degludec** — note: **Insulin Detemir / Levemir is being discontinued globally!**) for fasting + prandial (**Actrapid / NovoRapid**) before meals — with structured weekly adjustment!',
        duration: 'Until delivery then reassess',
        egpNote:
          'Insulin is the globally preferred first-line pharmacotherapy for GDM (ADA 2026) due to no clinically significant placental transfer!',
      },
      {
        drug: '3) Secondary Alternative ONLY (If Insulin Declined/Infeasible After Counseling on Placental Transfer): Cidophage (Metformin)',
        dose: '**500–2,000mg/d PO** checking renal/hepatic status — **CONTRAINDICATED in hypertension, preeclampsia, or IUGR risk (ADA 2026)!** Do NOT use Glibenclamide/Amaryl first-line!',
        duration: 'Under close OB monitoring',
      },
    ],
    alternatives: [
      'Mandatory postpartum follow-up: **75g OGTT at 4–12 wk postpartum** (ADA 2026) then screen **q1–3yr** lifelong + **immediate newborn glucose check** at birth!',
      'Hypoglycemia management (**< 70 mg/dL** — NOT < 60!): **15g rapid carbs PO** and recheck in 15 min!',
    ],
    neverDo: [
      'NEVER prescribe Metformin in pregnant women with hypertension, preeclampsia, or IUGR risk (ADA 2026), and NEVER use SGLT2i, GLP-1 RA, DPP-4i, Statins, or ACEi/ARBs in pregnancy!',
      'NEVER rule out DKA in pregnancy merely because RBS < 200 mg/dL — **pregnancy predisposes to Euglycemic DKA at lower glucose levels → check ketones for ANY vomiting or acute illness!**',
    ],
    disposition:
      'Weekly/biweekly High-Risk OB clinic; individualize delivery timing by glycemic control, medication need, fetal growth, and BP (not automatically 39 wk for all!).',
    patientAdvice: [
      'Divide intake into 3 meals + 2–3 snacks rich in whole grains and protein; breastfeeding postpartum markedly lowers lifelong risk of Type 2 Diabetes.',
    ],
    redFlags: [
      'Vomiting or acute illness with positive ketones even if RBS < 200 mg/dL (Pregnancy Euglycemic DKA — ER STAT!)',
      'Reduced fetal movements or BP ≥ 140/90',
      'Recurrent hypoglycemia < 70 mg/dL on insulin (treat immediately with 15g fast sugar!)',
    ],
  },

  'rx-139': {
    title: 'Aphthous Ulcers, Herpes Labialis & Acute Dental Abscess (Clinic / ER)',
    complaint:
      'Top 3 oral complaints in clinic/ER: painful aphthous ulcer, grouped lip vesicles, or acute toothache with facial/gingival swelling',
    prescription: [
      {
        drug: '1) Simple Aphthous Ulcers: Topical Kenalog in Orabase (Triamcinolone) or Oracure / Jogel',
        dose: 'Apply **TID–QID after meals and QHS** + warm salt-water rinses (if severely recurrent check **CBC, Ferritin, B12, Folate** & screen Behcet disease!)',
        duration: '5–7d',
      },
      {
        drug: '2) Recurrent Herpes Labialis (Within First 24–48hr ONLY!): Valtrex (Valacyclovir) or Acyclovir',
        dose: '**Valacyclovir 2g PO q12h x 1d ONLY** (**mandatory CrCl adjustment in CKD & elderly** to prevent neuro/nephrotoxicity!) — or **Acyclovir 400mg PO 5x/d x 5d** (topical cream has minimal benefit vs PO!)',
        duration: '1d (Valacyclovir) or 5d',
      },
      {
        drug: '3) Acute Dental Abscess: Dental Drainage / Tooth Intervention is Primary — Antibiotics ONLY for Spread, Systemic Signs, or Delayed Care!',
        dose: '**1st-line: Amoxicillin (E-Mox 500mg) PO q8h x 5d**; if failing or spreading swelling: **add Metronidazole (Flagyl 500mg PO q8h) to Amoxicillin** or **switch to Augmentin 875/125mg (1g) PO q12h** (do NOT routinely stack Augmentin + Flagyl — redundant anaerobic coverage!) + **Paracetamol and/or Brufen** ONLY after checking CKD, PUD, pregnancy, anticoagulants, & liver cap!',
        duration: '5d + urgent dentist referral',
      },
    ],
    alternatives: [
      'Penicillin allergy in dental abscess (ADA 2019): non-severe → Cephalexin 500mg PO q6h; severe → Azithromycin 500mg PO Day 1 then 250mg x 4d — avoid routine Clindamycin when safe alternatives exist due to C. difficile risk!',
      'Localized toothache without spreading swelling or fever needs NO antibiotics — appropriate analgesia (screening NSAID/liver limits) + dental referral for definitive drainage!',
    ],
    neverDo: [
      'Fatal ER Trap (Ludwig\'s Angina!): NEVER discharge a dental abscess with submandibular/floor-of-mouth induration, tongue elevation, dysphagia/dyspnea, or trismus → STAT airway security, admission, and broad-spectrum IV antibiotics!',
      'NEVER routinely combine Augmentin + Metronidazole in simple dental abscess (duplicate anaerobic coverage), and avoid routine Clindamycin when safer alternatives exist (C. difficile risk)!',
      'NEVER prescribe antibiotics for viral or autoimmune oral ulcers!',
    ],
    disposition:
      'Urgent dentist referral for drainage/definitive dental care; STAT ER airway management & ENT/Anesthesia call for any Ludwig\'s Angina sign.',
    patientAdvice: [
      'Avoid spicy/acidic foods with aphthous ulcers, and never touch or kiss a newborn during active herpes labialis (fatal neonatal HSV risk!).',
    ],
    redFlags: [
      'Submental/floor-of-mouth woody swelling, elevated tongue, drooling, or stridor (Ludwig\'s Angina — STAT airway & IV admission!)',
      'Severe trismus or periorbital spread of facial swelling',
      'Painless indurated oral ulcer non-healing > 3 wk in a smoker (rule out oral squamous carcinoma!)',
    ],
  },

  'rx-140': {
    title: 'Male UTI & Catheter-Associated UTI (IDSA 2025 / EAU 2026)',
    complaint:
      'Male urinary symptoms (distinguish afebrile localized vs systemic/febrile/obstructive/prostatic/catheterized — do NOT automatically label every male UTI complicated!) — or symptomatic CAUTI (mandatory urine culture + blood cultures if febrile!)',
    prescription: [
      {
        drug: '1) Male UTI (Pre-Treatment Urine Culture — Tailor to Susceptibility & Local Resistance!)',
        dose: 'Do NOT prescribe blind FQs where resistance is high! Guided by culture & CrCl: **Ciprofloxacin 500mg PO q12h**, **Levofloxacin 500–750mg PO OD**, or **Septrin DS (TMP-SMX 800/160mg) 1 tab PO q12h** *(monitor **K+ & Cr**; watch Septrin interactions with **Warfarin & Methotrexate** and hyperkalemia with **ACEi/ARB**!)*. **Duration:** rapid clinical response without prostatitis allows **IDSA 2025: 5–7d** (FQ) / **7d** (non-FQ); **febrile or suspected prostatitis → 10–14d** (EAU 2026: 14d)!',
        duration: '5–7d (afebrile rapid response) / 14d (febrile/prostate)',
      },
      {
        drug: '2) Symptomatic CAUTI ONLY: Replace Indwelling Catheter if Prolonged → Culture Fresh Catheter → Severity & CrCl-Guided Antibiotic!',
        dose: 'Replace aged catheter pre-culture due to biofilm (do NOT use empiric Augmentin!). **Mild susceptible:** **Levofloxacin 500–750mg PO OD** or susceptible PO agent (5–7d if rapid response). **Severe / inpatient (CrCl-adjusted & guided by prior cultures/resistance):** **Ceftriaxone 2g IV q24h**, **Tazocin 4.5g IV q8h**, or **Meropenem 1g IV q8h** for **7d** with rapid improvement (**10–14d** if delayed response).',
        duration: '7d (rapid response) / 10–14d (delayed)',
      },
    ],
    alternatives: [
      'Single best CAUTI prevention is **removing the Foley catheter the earliest moment it is no longer clinically needed**; chronic indwelling catheters are **NOT changed on a fixed routine schedule** but only for clinical indication (EAU 2026)!',
      'Watch atypical CAUTI presentations in elderly or spinal cord injury: **new Delirium** or **Autonomic Dysreflexia**!',
    ],
    neverDo: [
      'NEVER treat asymptomatic pyuria, cloudy/foul urine, or positive urine culture without symptoms (Asymptomatic Bacteriuria) in catheterized patients, and NEVER give routine prophylactic antibiotics for indwelling catheters!',
      'NEVER collect urine cultures from the drainage bag or tubing port; NEVER give Tazocin/Meropenem/Levofloxacin without CrCl adjustment or empiric Augmentin for CAUTI!',
      'Avoid Nitrofurantoin or Fosfomycin whenever fever, prostatitis, or systemic involvement is suspected.',
    ],
    disposition:
      'Prostate exam, urinary US, and PVR for recurrent male UTI; immediate IV admission & blood cultures for high fever, sepsis, AKI, or PO intolerance.',
    patientAdvice: [
      'For chronic catheters: always keep collection bag below bladder level, maintain closed drainage, and seek care if blocked or symptomatic (routine unindicated exchanges are unnecessary).',
    ],
    redFlags: [
      'Rigors, fever > 38.5°C, and hypotension (Urosepsis — STAT IV admission & blood cultures!)',
      'New delirium in an elderly patient or Autonomic Dysreflexia in spinal cord injury',
      'Any visible hematuria without infection = urgent Urology & cystoscopy workup (do not wait until age 50!)',
    ],
  },

  'rx-141': {
    title: 'Rotator Cuff Pain, Tennis Elbow & Cervicalgia (Clinic — AAOS / NICE)',
    complaint:
      'Shoulder pain with overhead reach/sleeping on side (Rotator Cuff / Frozen Shoulder), lateral elbow pain (Tennis Elbow), or neck stiffness radiating to arm',
    prescription: [
      {
        drug: '1) Safe 1st-Line: Targeted Physiotherapy + Voltaren / Olfen Gel 1% + Short Oral NSAID (If No Contraindications!)',
        dose: '**Diclofenac Gel 1%** (avoid Adwiflam!) topically TID–QID + **Naproxen 500mg PO q12h** or **Brufen 400mg PO q8h x 5–7d** with PPI (forbidden in pregnancy ≥ 20 wk, anticoagulants, HF/IHD, CKD/PUD, & AERD!) + **shoulder Pendulum exercises** or **eccentric exercises + Counterforce brace for Tennis Elbow**',
        duration: '5–7d med + 6 wk PT',
      },
      {
        drug: '2) Cervical Radiculopathy with Clear Neuropathic Pain ONLY: Cetal 1g + Cautious Short Trial of Gabapentin / Pregabalin',
        dose: '**Cetal 1g PO q6–8h** (max 4g/d; ≤ 2–3g in liver/elderly) + **weak NICE evidence for gabapentinoids** so reserve for cautious short trial ONLY (**Gabapentin 300mg** first or **Pregabalin 75mg QHS** per **rx-116** guardrails: FDA respiratory warning, CrCl adjustment, no abrupt stop/pregnancy!)',
        duration: '2–6 wk with response review',
        egpNote:
          'Egypt law (rx-116): Pregabalin formulations (Lyrica/Kemirica) are Schedule 1 psychotropics (Decree 172/2011) & API Schedule 3 narcotics (Decree 475/2019)! Shoulder: subacromial steroid injection ONLY (max 1–2 shots; avoid ~3 mo prior to rotator cuff repair surgery!).',
      },
    ],
    alternatives: [
      'Frozen Shoulder (loss of both active & passive ROM): strongly linked to diabetes & thyroid disease → check HbA1c & TSH! In Tennis Elbow: eccentric exercises & PT outperform steroid injections long-term.',
    ],
    neverDo: [
      'Tennis Elbow Paradox (JAMA/AJSM): AVOID steroid injections in tennis elbow (worse 1-yr outcomes and 54–72% relapse rate!), and NEVER inject steroids intratendinously or repeatedly!',
      'NEVER immobilize simple neck strain in a cervical collar for weeks, and NEVER prescribe Pregabalin/Gabapentin without CrCl check and FDA respiratory warning (opioids/sedatives/COPD/elderly)!',
      'NEVER miss acute left shoulder pain with diaphoresis/dyspnea (STAT ECG to exclude ACS!) or right shoulder pain referred from gallbladder/diaphragm.',
    ],
    disposition:
      'Physiotherapy & 4–6 wk clinic review; urgent Cervical MRI for myelopathy; early shoulder US/MRI & Orthopedics referral for Drop Arm.',
    patientAdvice: [
      'Raise computer/phone screens to eye level, sleep on a medium supportive pillow, and keep up scapular and neck strengthening exercises.',
    ],
    redFlags: [
      'Sudden inability to abduct arm after injury (Drop Arm = full-thickness rotator cuff tear — early Orthopedics!)',
      'Progressive hand clumsiness, gait ataxia, or bladder dysfunction (Cervical Myelopathy — urgent MRI!)',
      'Acute left shoulder pain with sweating/dyspnea (ECG for ACS!), right shoulder biliary pain, or fever/weight loss',
    ],
  },

  'rx-142': {
    title: 'Onychomycosis, Mild Plaque Psoriasis & Alopecia (Clinic — AAD / BAD)',
    complaint:
      'Thickened yellow crumbling nails, erythematous elbow/knee plaques with silvery scale (Psoriasis), or telogen/androgenetic hair shedding',
    prescription: [
      {
        drug: '1) Onychomycosis (MANDATORY Lab Confirmation KOH / PAS / Culture First!): Terbinafine 250mg (Lamisil / Lamifen)',
        dose: '**250mg PO OD** (baseline LFTs & repeat at 4–6 wk; watch CYP2D6 interactions): **6 wk fingernails · 12 wk toenails** · Alternative: **Itraconazole pulse 200mg PO q12h x 1 wk/mo** (2 pulses hands / 3 feet; **FDA Boxed Warning: FORBIDDEN in HFrEF!** + CYP3A4 + with food, NO PPIs) · Superficial < 50% sparing matrix: **Amorolfine 5% lacquer** 1–2x/wk x 6–12 mo',
        duration: '6 wk (hands) · 12 wk (feet)',
        egpNote:
          'Egypt pack trap: Lamisil / Lamifen 250mg = 14 tabs (= 2 wk only; 12-wk toenail course needs 6 boxes = 84 tabs)! ~50% of dystrophic nails are NOT fungal — lab confirmation is mandatory (AAD Choosing Wisely).',
      },
      {
        drug: '2) Mild Plaque Psoriasis: Daivobet Oint/Gel or Calcipoheal-Cort Oint (Calcipotriol + Betamethasone)',
        dose: 'Apply **OD QHS** (oint 4 wk / gel up to 8 wk; **strict cap ≤ 15g/d, ≤ 100g/wk, & ≤ 30% BSA** to prevent hypercalcemia & adrenal suppression!) + emollient **Vaseline / Carbamide-Memphis 10% / Urecare 10%** (**beware Carbamide Nutrinourish cream — contains ZERO urea!**) — face/folds: **Alfacort / Micort 1%** or **Tarolimus / Elidel**!',
        duration: '4–8 wk then twice-weekly maintenance',
      },
      {
        drug: '3) Alopecia: Telogen Effluvium (Ferritin/CBC/TSH/Vit D & Reassurance!) · Androgenetic: Performa 5% / Hair Plus-Back 5% / Regaine 5% (Minoxidil)',
        dose: '**Minoxidil 5%** (men 6 sprays BID; women 5% foam OD or 2% BID) — results take 4–6 mo with temporary shedding wks 4–8 (**LETHAL toxicity to cats & dogs!**) · **Men ONLY:** optional **Finasteride 1mg PO OD (Nopecia / Prohair 1mg)** — 5x trap vs Proscar/Prostec/Fincar 5mg! (halves serum PSA + counsel rare sexual/mood effects)',
        duration: 'Continuous for AGA (not Telogen)',
        egpNote:
          'Egypt brand trap: Perform top. gel is a muscle analgesic gel (Menthol+Camphor), NOT Minoxidil! Correct registered brands: Performa Extra Strength 5%, Hair Plus-Back 2%–5%, Regaine 5%, Minoxidil-MUP 5%, & AIG Minoxidil!',
      },
    ],
    alternatives: [
      'Lactation safety (LactMed): topical Minoxidil is forbidden in pregnancy, but acceptable during established lactation provided hands are washed, scalp dries completely, and ZERO skin/hair contact occurs with infant (infant hypertrichosis risk!). Extensive psoriasis (> 10% BSA) or psoriatic arthritis: Dermatology/Rheumatology referral for Methotrexate or biologics.',
    ],
    neverDo: [
      'NEVER prescribe oral or injectable systemic steroids (Prednisolone / Diprofos / Depo-Medrol) for psoriasis (precipitates fatal Generalized Pustular Psoriasis!), and NEVER apply occlusion over Daivobet, exceed 100g/wk, or use in pustular/erythrodermic/guttate psoriasis or hypercalcemia.',
      'NEVER give Finasteride to reproductive-age women (Category X) — pregnant women must NOT even handle crushed/broken tablets (male fetal genital malformation!); NEVER give Minoxidil in pregnancy or oral Terbinafine in pregnancy/lactation or without baseline LFTs & KOH proof!',
    ],
    disposition:
      'Dermatology follow-up; counsel onychomycosis patients that healthy nail outgrowth takes 6–12 mo after completing pills.',
    patientAdvice: [
      'Telogen effluvium (postpartum, post-fever, crash dieting) resolves spontaneously in 3–6 mo after optimizing iron (Ferritin > 50–70), protein, and stress; wash hands well after Minoxidil and keep strictly away from children and pets.',
    ],
    redFlags: [
      'Erythema covering > 90% BSA or fever with widespread pustules in psoriasis (Erythrodermic / Pustular Psoriasis — inpatient ER!)',
      'Painful swollen "sausage" digits with psoriasis (Psoriatic Arthritis)',
      'Sudden smooth round bald patch (Alopecia Areata — Dermatology) or jaundice on Terbinafine',
    ],
  },

  'rx-143': {
    title: 'Sickle Cell Vaso-Occlusive Crisis & Chronic Care (ASH / NHLBI)',
    complaint:
      'Sickle cell patient (child or adult) with acute bone/back/chest pain — rapid analgesia within 30 min (age/weight-dosed), cautious fluids without overload, and ACS screening!',
    prescription: [
      {
        drug: '1) ER Rapid Analgesia (Within 30–60 Min — Age/Weight & Renal Adjusted!): Morphine IV + Paracetamol ± Ketorolac',
        dose: '**Morphine 0.05–0.1 mg/kg IV** (or Fentanyl 1 mcg/kg IV) reassessing q15–30min with **respiratory/sedation monitoring & bedside Naloxone!** + **Paracetamol** (kids: **15 mg/kg**, max 60 mg/kg/d; adults: **1g**, max ≤ 4g/d!) + **Ketorolac** (ONLY if kidneys intact, ≤ 5d) + **keep warm + Incentive Spirometry** (prevents ACS!).',
        duration: 'STAT within 30 min',
      },
      {
        drug: '2) Fluids ONLY if Dehydrated (Avoid Overload!) + O2 if Hypoxemic + Urgent Fever Protocol!',
        dose: 'Correct dehydration cautiously without pulmonary overload (worsens **Acute Chest Syndrome**!) + O2 only if SpO2 drops below baseline/hypoxemic + CBC/Retics/CXR. **ANY fever ≥ 38.5°C:** blood cultures, urgent workup, and STAT IV antibiotics (**Ceftriaxone** age/weight-dosed: child 50–100 mg/kg, adult 2g IV)!',
        duration: 'During crisis',
      },
      {
        drug: '3) Chronic Hematology Clinic: Hydroxyurea + Annual Pediatric TCD + Vaccines & Folate!',
        dose: '**Annual Transcranial Doppler (TCD)** for ages **2 yr through adolescence (HbSS / Sβ0)** to prevent stroke! + **Hydroxyurea (Hydrea)** initiated & titrated under Hematology (**15–35 mg/kg/d** with CBC/renal/LFT monitoring & **contraception!** — NOT an ER auto-refill!) + pneumococcal, meningococcal, & flu vaccines (+ Penicillin prophylaxis < 5 yr & Folic Acid 1mg per protocol).',
        duration: 'Lifelong Hematology care',
      },
    ],
    alternatives: [
      'Simple or exchange transfusion is indicated in ACS, stroke, severe anemia drop, or pre-op — **lethal simple-transfusion rule: NEVER raise Hb > 10 g/dL (hyperviscosity & stroke risk)!**',
    ],
    neverDo: [
      'NEVER transfuse simple PRBCs above **Hb 10 g/dL** (hyperviscosity stroke!), NEVER flood lungs with IV fluids, and NEVER use Pethidine (Meperidine) or cold compresses!',
      'NEVER delay opioids or omit respiratory monitoring/Naloxone readiness, and NEVER auto-give adult doses (1g Paracetamol / 2g Ceftriaxone) to a child without weight calculation!',
      'NEVER dismiss any fever ≥ 38.5°C (functional asplenia → STAT cultures & IV antibiotics!).',
    ],
    disposition:
      'Immediate admission for uncontrolled pain, fever ≥ 38.5°C, chest pain/ACS, Hb/Retic drop (aplastic crisis), or priapism.',
    patientAdvice: [
      'Keep annual pediatric TCD appointments, stay hydrated, avoid cold exposure, and rush to ER for any fever, chest pain, or painful erection lasting > 2hr.',
    ],
    redFlags: [
      'Chest pain + fever + falling SpO2 or new CXR infiltrate (Acute Chest Syndrome — O2, antibiotics, Incentive Spirometry, & transfusion/exchange!)',
      'Painful erection: present to ER at > 2hr for Urology intervention before the urgent surgical threshold (≥ 4hr — Priapism!)',
      'Severe headache/weakness (stroke) or sudden splenomegaly in a child (Splenic Sequestration)',
    ],
  },

  'rx-144': {
    title: 'Breastfeeding Issues & Lactation Medication Safety Guide (ABM / LactMed)',
    complaint:
      'Cracked sore nipples, painful breast engorgement, maternal worry over milk supply, or questions on drug safety during breastfeeding',
    prescription: [
      {
        drug: '1) Sore/Cracked Nipples: Deep Latch Correction + Pure Lanolin — Treat Thrush ONLY After Confirmation!',
        dose: 'Apply thin **Pure Lanolin** post-feed + evaluate latch & pain etiology first. **Confirmed nipple/oral thrush:** **Miconazole 2% cream (Daktarin/Miconaz)** thin layer to nipples post-feed (wipe off residue pre-next feed) + **Mycostatin (Nystatin 100,000 IU/mL)** to infant: **1 mL** (0.5 mL each cheek) **QID x 7–14d**!',
        duration: '5–7d (cracks) / 7–14d (confirmed thrush)',
      },
      {
        drug: '2) Painful Breast Engorgement: On-Demand Feeding + Cold Compresses + Compatible Analgesia Within Caps',
        dose: '**Ibuprofen (Brufen) 400mg PO q8h** (max 1,200–1,600mg/d after screening renal/PUD contraindications) or **Paracetamol 500mg–1g PO q6h** (max **≤ 4g/d**!) + gentle reverse-pressure softening pre-latch & cold packs post-feed.',
        duration: '2–4d',
      },
      {
        drug: '3) Generally Breastfeeding-Compatible Drug Map (LactMed / ABM — Verify Dose & Infant Status!)',
        dose: '**Generally compatible:** Paracetamol, Ibuprofen, Amoxicillin, Augmentin, Ceporex, Azithromycin, Ceftriaxone, Sertraline, Labetalol, Nifedipine, Controloc, Cerazette, Insulin, Metformin. *(NICE alert for **Aldomet / Methyldopa**: switch off within 2d postpartum due to **postpartum depression** risk!)* · **Best galactagogue:** frequent effective on-demand nursing (NOT forced 3L water chugging!)',
        duration: 'Quick clinic reference',
      },
    ],
    alternatives: [
      'Best objective signs of adequate milk intake: **≥ 6 wet diapers/d** (after Day 5) + **age-appropriate weight gain** (e.g. ~150–200 g/wk first 3 mo, tapering naturally thereafter) — NOT breast fullness or crying!',
    ],
    neverDo: [
      'STRICTLY AVOID during lactation: Codeine / Tramadol (infant respiratory depression!), high-dose analgesic Aspirin, Amiodarone, Lithium, Methotrexate/chemotherapy, and Radioactive Iodine!',
      'Avoid oral decongestants (Pseudoephedrine) & COCs in first 6 mo, avoid continuing Aldomet postpartum (depression risk), and do NOT diagnose nipple thrush without ruling out poor latch!',
      'NEVER instruct mothers to stop breastfeeding for routine fever, compatible antibiotics, or mastitis (rx-75!).',
    ],
    disposition:
      'Support, reassurance, and infant weight follow-up at PHU; evaluate mastitis or abscess if localized hot erythema, pain, or fever (rx-75).',
    patientAdvice: [
      'Proper deep latch and frequent day-and-night on-demand feeding are the true drivers of milk supply; drink water to thirst without forcing excess.',
    ],
    redFlags: [
      'Hot red tender breast wedge with fever (Mastitis — rx-75!)',
      'Fluctuant tender breast lump (Breast Abscess — US & needle aspiration while continuing breastfeeding!)',
      'Fewer than 6 wet diapers/d or infant weight loss/plateau',
    ],
  },

  // --- 6 Specialized Life-Saving ER Protocols (rx-145 .. rx-150) ---

  'rx-145': {
    title: 'Pediatric Intussusception & Hypertrophic Pyloric Stenosis (ER Surgery)',
    complaint:
      'Intussusception (6 mo–3 yr): episodic severe crying drawing legs up + inter-episode lethargy + vomiting/blood · Pyloric stenosis (3–6 wk): non-bilious projectile vomiting in a hungry infant!',
    prescription: [
      {
        drug: '1) Intussusception (APSA): NPO + IV + RL/NS + STAT Abdominal US (Target Sign) → Non-Operative Reduction!',
        dose: 'Once US-confirmed (and NO perforation/peritonitis): **image-guided Pneumatic or Hydrostatic Enema Reduction** — > 80–90% success (**safe repeat attempt allowed** if partial reduction in stable child without perforation!). **APSA guideline: NO routine prophylactic antibiotics before uncomplicated enema reduction!** (If perforation or shock: **IV antibiotics & emergent OR STAT!**)',
        duration: 'Pediatric Surgery & Radiology ER STAT',
      },
      {
        drug: '2) Hypertrophic Pyloric Stenosis: Correct Dehydration, Electrolytes & Alkalosis with Dextrose + Saline + KCl Pre-Op!',
        dose: '**NPO** + electrolytes, VBG, & **RBS** (**Hypochloremic Hypokalemic Metabolic Alkalosis!**) → if dehydrated: **0.9% Normal Saline 10–20 mL/kg IV bolus** → then **1.5x maintenance** with **D5% in 0.9% NaCl** (or **D5% in 0.45% NaCl** once Cl improves — **NEVER omit Dextrose in a fasting infant! rx-26**) **+ KCl 20–40 mEq/L** (once voiding; matches rx-112) with serial RBS until **Cl > 100, HCO3 < 26–30, K+ ≥ 3.5, & urine 1–2 mL/kg/hr** → safe **Ramstedt Pyloromyotomy**!',
        duration: '24–48hr correction then OR',
        egpNote:
          'Egypt market: D5% in 0.9% NaCl & D5% in 0.45% NaCl are stocked (Otsuka / Allmed / El-Nile / El-Nasr) — NEVER Ringer Lactate or 0.18% NaCl / D4.3%! Avoid routine continuous NG suction (selective only for severe distension/emesis, replacing losses 1:1 with NS!).',
      },
    ],
    alternatives: [
      'Intussusception may present with isolated severe lethargy/somnolence BEFORE Red Currant Jelly stool (late sign — NEVER wait for it!) — order STAT abdominal US for any infant with unexplained vomiting & lethargy!',
      '**Age > 3 yr** (or > 2–3 recurrences): strong suspicion for a **Pathologic Lead Point** (Meckel / polyp / HSP / lymphoma) requiring surgical workup!',
    ],
    neverDo: [
      'NEVER run **dextrose-free** maintenance in a fasting pyloric stenosis infant (fatal hypoglycemia!), NEVER give **Ringer Lactate** (lactate converts to bicarb worsening alkalosis!), NEVER use **0.18% NaCl / D4.3%** (hyponatremia!), and avoid **routine continuous NG suction** (strips HCl worsening alkalosis!).',
      'NEVER take a pyloric stenosis infant to anesthesia/OR **BEFORE correcting** metabolic alkalosis, hypokalemia, and hypochloremia (post-op apnea risk!).',
      'NEVER wait for bloody Red Currant Jelly stool to diagnose intussusception, NEVER attempt **enema** with rigid abdomen, free air, or shock (perforation = OR STAT!), and do NOT give routine prophylactic antibiotics before simple stable enema reduction (APSA).',
    ],
    disposition:
      'Pediatric Surgery admission; after uncomplicated pneumatic reduction of intussusception, 4–6hr ER observation with PO challenge suffices if reliable follow-up/proximity ensured (or 24hr admit if remote); pyloric stenosis stays admitted until full correction and pyloromyotomy.',
    patientAdvice: [
      'Early intussusception recurrence is ~5–10% — rush back to ER immediately if crying spells, vomiting, or lethargy return; after pyloromyotomy infants resume feeds gradually and safely within 24hr.',
    ],
    redFlags: [
      'Severe lethargy, bilious green vomiting, or Red Currant Jelly bloody stool',
      'Rigid distended abdomen or hypotension (Perforation / Necrosis — OR STAT!)',
      'Hypoglycemia, severe dehydration/hypokalemia, or Cl < 90 in pyloric stenosis, or intussusception age > 3 yr',
    ],
  },

  'rx-146': {
    title: 'Heat Stroke, Heat Exhaustion & Drowning (WMS 2024 / AHA-AAP 2024)',
    complaint:
      'Egyptian summer: core rectal temp ≥ 40°C with delirium/seizures/coma (fatal Heat Stroke!) — or drowning survivor with dyspnea, hypoxemia, or cardiac arrest',
    prescription: [
      {
        drug: '1) Heat Stroke (WMS 2024): Immediate Rapid Cooling Under Rectal Temp Monitoring (Target < 39°C Within 30 Min!)',
        dose: '**Exertional:** **Cold-Water Immersion (CWI)** is 1st-line! · **Classic (elderly):** undress + **evaporative cooling (tepid water mist + powerful fans)** + ice packs + cooled IV RL/NS + check RBS, CK, K+, Cr, INR · **STOP aggressive cooling at rectal temp 38.3–38.8°C** to prevent overshoot hypothermia; give **Dormicum IV** (3x Egypt trap: 5 vs 15mg!) for severe shivering impeding cooling!',
        duration: 'STAT within first 30 min',
      },
      {
        drug: '2) Drowning (AHA/AAP 2024 Update): Oxygenation & Ventilation FIRST (5 Rescue Breaths + CPR Before AED!) + Selective C-Spine',
        dose: 'Drowning cardiac arrest: begin STAT with **5 rescue breaths** then **full CPR with ventilations BEFORE delaying resuscitation for an AED!** (**Selective** C-spine immobilization ONLY if diving/trauma suspected!) · Awake/symptomatic: high-flow O2 or **CPAP** for pulmonary edema + observe **≥ 6–8hr**!',
        duration: 'ER STAT + 6–8hr observation',
      },
    ],
    alternatives: [
      'Heat Exhaustion (temp < 40°C with completely intact mentation & profuse sweating): move to AC room, remove clothing, oral water/ORS or 1L IV Saline, and observe.',
    ],
    neverDo: [
      'Fatal Heat Stroke mistakes: NEVER rely on **antipyretics (Cetal / Brufen / Voltaren)**, **Dantrolene** (IV Dantrolene is unregistered in Egypt — 0!), or **alcohol sponge baths** (toxic absorption & vasoconstriction blocking heat loss)!',
      'NEVER perform abdominal thrusts (Heimlich) to "expel lung water" in drowning (triggers fatal vomiting/aspiration & delays CPR!).',
      'NEVER prescribe routine prophylactic antibiotics or steroids for drowning (antibiotics ONLY if submerged in grossly sewage-contaminated water or later secondary pneumonia!).',
    ],
    disposition:
      'Heat stroke: immediate ICU admission for 48hr liver/renal/coagulation monitoring; asymptomatic drowning with normal SpO2: observe 6–8hr then discharge with red flags; any hypoxemia or crackles: ICU admission.',
    patientAdvice: [
      'Egyptian summer prevention: avoid peak midday sun, hydrate regularly with water and electrolytes, and never leave children or elderly inside parked cars or unsupervised near pools.',
    ],
    redFlags: [
      'Altered mentation, delirium, or seizures with rectal temp ≥ 40°C',
      'Tea-colored urine, rising CK/K+, or bleeding (Rhabdomyolysis / DIC)',
      'Post-drowning worsening cough, dyspnea, crackles, or SpO2 < 94%',
    ],
  },

  'rx-147': {
    title: 'Acute Epiglottitis & Foreign Body Choking (AHA 2025)',
    complaint:
      'Epiglottitis (children & adults): high fever, severe odynophagia, drooling, Tripod posture (4 Ds) · Choking: sudden asphyxiation unable to cough or speak',
    prescription: [
      {
        drug: '1) Acute Epiglottitis: Complete Calm in Parent\'s Lap + Controlled OR Airway Intubation → THEN IV Antibiotics!',
        dose: '**Call Anesthesia & ENT STAT for controlled OR intubation** → ONLY AFTER airway is secured: **Ceftriaxone IV (Cefaxone IV vial ONLY!):** child **50–100 mg/kg/d (max 2g/d)** / adult **2g IV** + **Vancomycin** (**15–20 mg/kg IV** adult / **15 mg/kg IV q6h** child) + optional **Dexamethasone IV after airway secured**!',
        duration: 'Emergent airway STAT',
        egpNote:
          'Egypt trap: use Cefaxone IV vial ONLY (NEVER inject lidocaine-containing IM vial IV!); watch for adult Epiglottitis (severe sore throat out of proportion to normal oropharynx + dysphagia!).',
      },
      {
        drug: '2) Complete Choking (Mandatory AHA 2025 Update!): 5-and-5 for Adults & ≥ 1 yr · Heel of One Hand for Infants < 1 yr!',
        dose: '**Adults & children ≥ 1 yr (AHA 2025):** **5 Back Blows alternating with 5 Abdominal Thrusts (Heimlich / "5-and-5")** (or 5 chest thrusts in pregnancy/obesity) · **Infants < 1 yr (AHA 2025):** **5 head-down Back Blows** then **5 Chest Thrusts using the HEEL OF ONE HAND (2-finger technique officially retired!)** → if unresponsive: **start CPR STAT!**',
        duration: 'Seconds-matter rescue STAT',
      },
      {
        drug: '3) Suspected Bronchial Foreign Body (Peanut/Seeds/Toy — Unilateral Wheeze!): Rigid Bronchoscopy',
        dose: 'Any child with prior choking episode followed by chronic cough or unilateral wheeze even with normal CXR → refer **Thoracic Surgery / ENT for Rigid Bronchoscopy!**',
        duration: 'Admission & bronchoscopy',
      },
    ],
    alternatives: [
      'If choking victim can forcefully cough and speak (partial obstruction): encourage forceful coughing only — do NOT slap their back lest the object lodge deeper!',
    ],
    neverDo: [
      'Fatal Epiglottitis traps: NEVER inspect throat with a **tongue depressor**, NEVER **send to Radiology**, and NEVER force supine positioning or IV sticks before Anesthesia & ENT are ready (crying/agitation instantly snaps airway shut!).',
      'NEVER perform abdominal thrusts (**Heimlich**) on an **infant < 1 yr** (liver rupture!), and NEVER perform blind finger sweeps in a choking mouth (pushes object deeper!).',
    ],
    disposition:
      'Immediate ICU / OR admission for all Epiglottitis or suspected airway foreign body; medical evaluation after any abdominal/chest thrusts to exclude internal injury.',
    patientAdvice: [
      'Never give whole nuts, peanuts, seeds, popcorn, or whole grapes to children under 4 yr.',
    ],
    redFlags: [
      'Drooling, muffled "hot potato" voice, and Tripod posture (or unexplained severe odynophagia in an adult!)',
      'Cyanosis, complete silence, or loss of consciousness while choking',
      'Unilateral wheeze or unilateral diminished air entry in a child',
    ],
  },

  'rx-148': {
    title: 'Acute Suppurative Cholangitis & Lower GI Bleeding (Tokyo / ACG 2023)',
    complaint:
      'Cholangitis: Charcot Triad (fever/rigors + jaundice + RUQ pain) or shock · LGIB: bright-red rectal bleeding (Hematochezia)',
    prescription: [
      {
        drug: '1) Acute Cholangitis: Resuscitation + Blood Cultures + CrCl-Adjusted IV Antibiotics + Urgent ERCP!',
        dose: 'IV fluids + 2 blood cultures → **Community-acquired:** **Cefaxone 2g IV + Flagyl 500mg IV** or **Tazocin 4.5g IV** (adjust dose/interval per **CrCl**!). **Nosocomial / ESBL risk / severe shock:** **Meropenem 1g IV** (renally adjusted; NOT routine for all!) → **urgent ERCP biliary drainage** (emergent post-resuscitation in shock/persistent obstruction; within 24hr if stable needing drainage).',
        duration: 'Typically 4–7d (or shorter) post-successful ERCP & cultures',
      },
      {
        drug: '2) Acute Lower GI Bleeding (LGIB): Resuscitation + Restrictive Transfusion + EGD to Exclude UGIB + CTA if Unstable!',
        dose: '2 large-bore 16–18G IVs + CBC, INR, cross-match; **transfusion threshold:** **Hb < 7 g/dL** (**< 8 g/dL** for ischemic heart disease or brisk ongoing hemorrhage). **Unstable brisk bleed → STAT CT Angiography (CTA)**; **stable patient → colonoscopy after resuscitation & bowel prep** (not necessarily urgent within hours).',
        duration: 'Admission & GI endoscopy evaluation',
      },
    ],
    alternatives: [
      'In brisk hematochezia with hypotension/tachycardia, 10–15% originate from a rapid Upper GI Bleed (UGIB) → **Upper Endoscopy (EGD)** is the gold standard to exclude it (NG tube lavage is NOT reliable to rule out UGIB — ACG 2023!).',
      'Anticoagulants / Antiplatelets: **reversal (rx-136) is reserved strictly for life-threatening hemorrhage**; do NOT automatically hold without balancing thrombotic risk, and **resume anticoagulation promptly once hemostasis achieved** (typically within 7d — ACG 2023)!',
    ],
    neverDo: [
      'NEVER rely on antibiotics alone in obstructed cholangitis (pressurized biliary pus causes fatal septic shock without ERCP decompression!), and NEVER give Tazocin or Meropenem without CrCl adjustment.',
      'NEVER give NSAIDs during active GI bleeding, and NEVER reflexively reverse or permanently stop anticoagulants for mild bleeding without assessing thromboembolic risk!',
    ],
    disposition:
      'Immediate Endoscopy Unit / ICU admission for all Acute Cholangitis and for LGIB with Shock Index ≥ 1, Hb drop, or frail/comorbid elderly.',
    patientAdvice: [
      'After LGIB stabilization: complete colonoscopy to diagnose exact source (diverticula, hemorrhoids, or exclude colon cancer) and confirm exact timing to restart blood thinners.',
    ],
    redFlags: [
      'Reynolds Pentad (fever + jaundice + RUQ pain + hypotension + altered mentation = emergent ERCP & ICU!)',
      'Massive hematochezia with hypotension or Hb < 7 (< 8 in CAD)',
      'Active life-threatening bleed on Marevan or DOAC',
    ],
  },

  'rx-149': {
    title: 'Severe Acute Agitation & Psychotic Crisis (ER — ACEP 2023)',
    complaint:
      'Violently agitated, delirious, or acutely psychotic ER patient threatening self/staff safety — rule out lethal medical/organic causes FIRST!',
    prescription: [
      {
        drug: '1) Mandatory Step 1 Before Any Sedative: Exclude Lethal Medical Causes of Agitation (Delirium / Organic)!',
        dose: 'Check STAT: **RBS (hypoglycemia!)**, **SpO2 (hypoxia!)**, **temp & BP (sepsis / ICH!)**, intoxication / alcohol-sedative withdrawal, and urinary retention in elderly!',
        duration: 'Immediate STAT',
      },
      {
        drug: '2) Verbal De-Escalation → Oral First if Safe → Imminent Physical Danger: Actual Egypt-Stocked IM Regimens!',
        dose: '**(A) Haloperidol 5mg IM (Halonace / Haloprol / Haloperidol 5mg/mL ONLY!) + Midazolam 2.5–5mg IM** (3x trap: Dormicum 5 vs 15mg!) · **(B) or Olanzapine 10mg IM (Zyprexa 10mg vial) ALONE** (follow FDA/EMA guardrail separating from parenteral benzos by ≥ 1–2hr, especially with alcohol, to prevent respiratory arrest!) · **(C) or Ketamine 4 mg/kg IM** for extreme imminent violence (10x trap: Ketam/Ketamar 500mg/10mL vs Katalar 50mg/10mL!) · **Elderly > 65 yr / Delirium:** **Haloperidol 0.5–1mg ONLY** (avoid benzos in non-withdrawal delirium!) + **ECG for QTc** & SpO2 monitoring!',
        duration: 'Single dose with close monitoring',
        egpNote:
          'Egypt market: IM Promethazine, IM Lorazepam, IM/IV Diphenhydramine, & Droperidol are UNREGISTERED (0)! Registered Acute Dystonia antidote in Egypt: Biperiden (Akineton / Kinoprid 5mg/mL) 2.5–5mg slow IV/IM!',
      },
    ],
    alternatives: [
      'If agitation stems from alcohol/sedative withdrawal or stimulant toxicity (Tramadol / crystal meth "Shabu" / cocaine): **Benzodiazepines (Neuril/Epival IV Diazepam or Dormicum IM/IV Midazolam)** are 1st-line & safest — NOT Haloperidol!',
    ],
    neverDo: [
      'Fatal Egypt traps: NEVER inject **long-acting depot Haloperidol amps (Haloperidol Retard 50/100mg, Haloprol Decanoas 100mg, Peridol 100mg IM)** in acute agitation! NEVER inject sedatives before checking **RBS & SpO2**!',
      'NEVER restrain a patient face-down (**Prone Restraint**) or compress chest/neck (positional asphyxia & sudden cardiac arrest!).',
      'NEVER give Haloperidol in Parkinson disease, Lewy Body Dementia, or **QTc > 500ms**, and avoid combining IM Olanzapine with parenteral benzodiazepines in ER (FDA/EMA)!',
    ],
    disposition:
      'Monitor vitals and respiration q15min post-sedation → Psychiatry referral after medical clearance, or Medicine/ICU admission for organic Delirium.',
    patientAdvice: [
      'Maintain safe staff/patient exit pathways, remove sharp objects, and carefully document indication and dose of sedation in the chart.',
    ],
    redFlags: [
      'Severe lead-pipe rigidity + high fever + diaphoresis post-antipsychotic (Neuroleptic Malignant Syndrome — ICU STAT!)',
      'Apnea or falling SpO2 post-sedation',
      'Chest pain, seizures, or QTc > 500ms',
    ],
  },

  'rx-150': {
    title: 'Massive / High-Risk Pulmonary Embolism — Cat D–E (ER — AHA/ACC 2026)',
    complaint:
      'AHA/ACC 2026 Staging: Category D (impending RV failure / normotensive shock with elevated lactate) or Category E (SBP < 90 > 15 min or PEA arrest) — activate PERT team STAT!',
    prescription: [
      {
        drug: '1) Cautious RV Resuscitation: High-Flow O2 + Fluids ≤ 500 mL ONLY! + Noradrenaline + Activate PERT',
        dose: '**NO fluid flooding** (max **250–500 mL** ONLY because excess volume overdistends RV and triggers arrest!) → start **Noradrenaline** early (**2x Egypt trap: 4mg/4mL vs 8mg/4mL!**) to protect RV coronary perfusion and activate **PERT**!',
        duration: 'Immediate STAT',
      },
      {
        drug: '2) Lifesaving Systemic Thrombolysis — After Excluding Absolute Bleeding Contraindications!',
        dose: '**Alteplase (Actilyse):** **100mg IV over 2hr** (10mg bolus + 90mg infusion; **max 1.5 mg/kg if weight < 65 kg!**) · **In Cardiac Arrest:** **0.6 mg/kg (max 50mg) IV bolus** and **continue CPR for 60–90 min post-lysis!** · **Egypt alternative (Streptokinase — Sedonase):** prefer **accelerated 2hr regimen (1.5M IU over 2hr)** over 24hr regimen (**FORBIDDEN if previously exposed > 5d ago!**).',
        duration: 'Lifesaving ER STAT',
        egpNote:
          'Egypt trap: Sedonase comes in BOTH 750K IU & 1.5M IU vials — verify strength before mixing!',
      },
      {
        drug: '3) Shock Anticoagulation: Unfractionated Heparin (UFH) — Whereas LMWH is Preferred in Stable PE (rx-54)!',
        dose: '**Heparin 80 IU/kg IV bolus** then **18 IU/kg/hr IV** (preferred in shock / imminent lysis / CrCl < 30; **LMWH / Clexane is preferred for most stable PE — see rx-54!**). **UFH during lysis:** MUST hold during **Streptokinase**, and practically hold during **Alteplase** in ER then resume without bolus once aPTT < 2x ULN (noting ESC 2019 allows continuation with Alteplase).',
        duration: 'Immediate in ICU',
        egpNote:
          '5x Egypt trap: Heparin vial (Leo/Nile/CID/Allmed) is 5,000 IU/mL x 5mL = 25,000 IU/vial! Registered antidote: Protam 10mg/mL (1mg neutralizes ~100 IU; max 50mg slow IV).',
      },
    ],
    alternatives: [
      'If absolute thrombolysis contraindication exists (prior ICH, recent neurosurgery, active major bleed) in shock (Cat D–E): Catheter-directed or Surgical Embolectomy via **PERT**!',
    ],
    neverDo: [
      'NEVER dump liters of IV fluid into massive PE (bows interventricular septum into LV causing instant arrest!), and NEVER re-administer **Streptokinase** if received > 5d previously!',
      'Avoid unnecessary intubation whenever possible (positive-pressure ventilation & induction drugs abruptly crash BP in massive PE — if unavoidable, prime Noradrenaline FIRST!).',
      'NEVER give systemic thrombolysis for stable low-risk PE (Categories A–B, and NOT routine in stable Cat C — see rx-54 where LMWH/DOAC alone applies!).',
    ],
    disposition:
      'Immediate ICU / CCU admission with bedside echocardiography and Pulmonary Embolism Response Team (PERT) activation.',
    patientAdvice: [
      'Post-stabilization discharge: strict anticoagulant adherence and workup for thromboembolic source (lower-limb Doppler & risk factors).',
    ],
    redFlags: [
      'Persistent SBP < 90, normotensive shock with rising lactate (Cat D–E), or PEA arrest',
      'Severe RV dilation (McConnell Sign / D-shaped LV) on bedside echo',
      'Internal hemorrhage or sudden mental status drop post-thrombolysis (STOP infusion STAT & CT Brain!)',
    ],
  },

  // ============================================================================
  // PART 7: ER GROUP 1 CRITICAL PROTOCOLS — VERA HEALTH VERIFIED (rx-151 .. rx-161)
  // ============================================================================

  'rx-151': {
    "title": "Adult Hyperosmolar Hyperglycemic State (Adult HHS — ADA/EASD/JBDS 2024)",
    "complaint": "Glucose ≥ 600 mg/dL + effective osmolality > 300 (total > 320 mOsm/kg) + ketones < 3.0 + pH ≥ 7.30 & HCO3 ≥ 15 + severe dehydration (AMS not required!)",
    "prescription": [
      {
        "drug": "1) IV Fluids FIRST Before Insulin + Potassium Check (K+ < 3.5 Hold Rule!)",
        "dose": "**Normal Saline 0.9%** or **Ringer Lactate**: **500–1,000 mL/hr x 2–4h** (**250mL** in HF/ESKD); add **Dextrose 5%** at **< 250** (0.45% ONLY if osmolality stalls). **K+ < 3.5 → HOLD insulin** & give **KCl 15% IV** (≤ 10 mEq/hr); **3.5–5.0 → 20–30 mmol/L** after UOP. Corrected Na+ (**+1.6**, **+2.4** if > 400 — **rx-84**).",
        "duration": "Continuous 24–48h per osmolality",
        "egpNote": "4 Egypt KCl 15% IV traps (rx-44): 15% (5mL=10 / 10mL=20 mEq), 1.5% (5 mEq), 3% (10 mEq) — NEVER IV push!"
      },
      {
        "drug": "2) Delayed Half-DKA IV Insulin: Actrapid 0.05 U/kg/hr (NO Bolus)",
        "dose": "Delay insulin until after initial fluids, then start **Actrapid** (**Insuman Rapid** / **Insulinagypt R**) at **0.05 U/kg/hr IV, NO bolus** (**50U/50mL NS**). Continue with **Dextrose 5%** at < 250 until osmolality resolves. **Safe fall limits:** glucose **≤ 90–120 mg/dL/hr**, Na+ **≤ 10/24h**, osmolality **≤ 3 mOsm/kg/hr**.",
        "duration": "Until osmolality < 300 & alert",
        "egpNote": "Verify 0.05 U/kg/hr (NOT 0.1!) in pure HHS — 50U Actrapid 100 IU/mL in 50mL NS."
      },
      {
        "drug": "3) Mandatory VTE Prophylaxis (Clexane 40mg SC) + Precipitant Hunt",
        "dose": "Severe hyperosmolality carries high thrombosis risk → start **Clexane 40mg/0.4mL SC OD** (or **Heparin 5,000 IU SC q8–12h** if **CrCl < 30**, or mechanical if bleeding) + treat precipitants STAT (**infection/pneumonia/UTI, MI rx-41, stroke**).",
        "duration": "Throughout admission",
        "egpNote": "5x Heparin trap if CrCl < 30: vial = 5,000 IU/mL x 5mL (25,000 IU); Cal-Heparine is SC ONLY!"
      }
    ],
    "alternatives": [
      "**Mixed DKA/HHS** (ketones ≥ 3.0 or pH < 7.30 or HCO3 < 15): use **Adult DKA protocol (rx-44)** with earlier **0.1 U/kg/hr** insulin once K+ ≥ 3.5 (Peds: **rx-94**).",
      "**SC Transition:** once osmolality **< 300** + UOP ≥ 0.5 mL/kg/hr + alert + glucose < 270 → switch to **SC basal-bolus** with **2–4h basal overlap** before stopping IV."
    ],
    "neverDo": [
      "NEVER start **0.1 U/kg/hr** or insulin pre-fluids in pure HHS (shock/Cerebral Edema!), and NEVER stop at 250 (add **Dextrose 5%** until resolved!).",
      "NEVER start insulin if **K+ < 3.5**, NEVER push **KCl 15% IV** or exceed **10 mEq/hr** peripherally, and confirm urine output first!",
      "NEVER drop osmolality **> 3 mOsm/kg/hr** or Na+ **> 10/24h**, NEVER use **0.45% NaCl** for initial Na+ rise, or skip **Clexane 40mg SC**!"
    ],
    "disposition": "Immediate ICU / HDU admission with hourly RBS, q2–4h electrolytes/osmolality/VBG, and strict urine output monitoring.",
    "patientAdvice": [
      "Follow Sick Day Rules: check glucose often during illness/vomiting, stay hydrated, and seek care early before severe hyperglycemia."
    ],
    "redFlags": [
      "Worsening mentation, seizures, or severe headache during correction (Cerebral Edema!)",
      "K+ < 3.5, oliguria/anuria, or pulmonary edema during fluid resuscitation",
      "Chest pain (MI — rx-41), focal weakness, leg swelling/dyspnea (DVT/PE), or pH < 7.30"
    ]
  },
  'rx-152': {
    "title": "Acute Aortic Dissection (ACC/AHA & ESC 2024)",
    "complaint": "Abrupt severe tearing chest/back/abdominal pain, limb BP/pulse deficit, syncope/shock, or neuro deficit (normal CXR/ECG does NOT rule out!)",
    "prescription": [
      {
        "drug": "1) Arterial Line + IV Opioid (Morphine / Fentanyl) + Emergent CTA/TEE",
        "dose": "2 large-bore IVs + bilateral arm BP + **Arterial Line** + immediate analgesia: **Morphine 2–4mg IV** titrated (or **Fentanyl 25–50mcg IV**). **Imaging:** stable → **CTA** chest/abdomen/pelvis STAT; unstable → **Bedside TEE** (negative TTE does NOT exclude!) + cross-match & call Cardiothoracic Surgery STAT!",
        "duration": "Immediate STAT within minutes",
        "egpNote": "2x Egypt trap: Morphine amps come in 10mg/mL and 20mg/mL — double-check before drawing!"
      },
      {
        "drug": "2) Mandatory Step 1: IV Beta-Blocker FIRST to HR ≤ 60 bpm Before Vasodilators!",
        "dose": "**(A) Labipress 5mg/mL IV** or **Rotalabtal 5mg/mL IV** (Egypt ER 1st-line): **20mg IV/2m** → **40–80mg q10min** (or **1–2 mg/min**; max **300mg**) · **(B) Brevibloc IV (Esmolol):** **0.5–1 mg/kg** → **50–300 mcg/kg/min** · **(C) Metopronad 5mg/5mL IV:** **5mg IV q5min x 3**. (Avoid in bradycardia/AV block/shock/asthma!)",
        "duration": "Continuous until OR / ICU stable",
        "egpNote": "Egypt market (rx-89): Trandate & Betaloc are PO only; Brevibloc is 250mL Premixed bag only."
      },
      {
        "drug": "3) Step 2 (After HR ≤ 60): SBP < 120 in 20m + Stanford Type A/B Surgery",
        "dose": "If **SBP ≥ 120** after rate control → lower **< 120 within 20 min** using **Tridil 50mg/10mL IV** or **Nitronal 50mg/50mL IV** (**10–20 mcg/min**; or **Nipruss** ICU). **Stanford Type A:** immediate open OR! **Type B:** **ICU** + urgent **TEVAR** if complicated (rupture/malperfusion/refractory pain or HTN).",
        "duration": "Within 20m then OR / ICU",
        "egpNote": "5x trap (rx-89): Tridil 50mg/10mL (5mg/mL) vs Nitronal 50mg/50mL (1mg/mL); Nicardipine IV unavailable."
      }
    ],
    "alternatives": [
      "If beta-blocker contraindicated (severe asthma) & **LVEF > 40%**: use **Verapamil IV** (**Isoptin 5mg/2mL IV**) for HR (Diltiazem is PO only in Egypt — **rx-45**).",
      "Type A with **Tamponade (rx-154):** immediate OR is definitive; avoid pericardiocentesis except tiny last-resort tap in imminent arrest."
    ],
    "neverDo": [
      "NEVER give **Nitroglycerin IV** or **Nitroprusside IV** before beta-blockade, and NEVER give **Hydralazine** (reflex tachycardia ruptures aorta!).",
      "NEVER give **Heparin** / **Clexane 40mg** (**rx-97**) or thrombolysis before excluding dissection, and NEVER place **IABP** in Acute Severe AR!",
      "NEVER exclude dissection by a **normal CXR**, **normal/ACS ECG**, or **negative TTE**, and avoid NSAIDs!"
    ],
    "disposition": "Type A: immediate Cardiothoracic OR; Type B: immediate ICU with Arterial Line & Vascular consult (TEVAR if complicated).",
    "patientAdvice": [
      "Post-repair or stabilized Type B: strict lifelong BP/HR control, avoid heavy lifting, and keep scheduled CTA/MRA follow-up."
    ],
    "redFlags": [
      "Hypotension, syncope, or high JVP (aortic rupture or Tamponade — rx-154!)",
      "BP differential, cold pulseless limb (rx-97!), or stroke/paraplegia",
      "New AR murmur with pulmonary edema, or severe abdominal pain/anuria (malperfusion)"
    ]
  },
  'rx-153': {
    "title": "Adult VT with a Pulse & Torsades de Pointes (AHA/ERC 2025)",
    "complaint": "Wide-complex tachycardia (QRS ≥ 120 ms) with pulse — treat as VT until proven otherwise! Triage: unstable, stable monomorphic, or polymorphic / TdP",
    "prescription": [
      {
        "drug": "1) Unstable VT or Sustained Polymorphic/TdP: Immediate Shock STAT!",
        "dose": "**Unstable** (SBP < 90/80, syncope, ischemia, HF): **Monomorphic VT** → **Synchronized Cardioversion 120–150 J** (brief **Dormicum 5mg IV** if conscious without delay; refractory: **Amiodarone 300mg IV** then re-shock). **Sustained Polymorphic VT / TdP** → **Unsynchronized 200J Defib STAT** (NEVER delay for MgSO4!).",
        "duration": "Immediate electrical rescue STAT",
        "egpNote": "3x Dormicum 5mg IV trap (vs 15mg/3mL); if pulseless start ACLS STAT (rx-77)."
      },
      {
        "drug": "2) Stable Monomorphic VT (ONE Agent Only!): Amiodarone IV or Plain Lidocaine IV",
        "dose": "**(A) Amiodarone IV** (**Cardiomep / Amiron / Cardionorm 150mg/3mL**): **150mg IV in 100mL D5W / 10m** → **1 mg/min x 6h** → **0.5 mg/min x 18h** · **(B) Plain Lidocaine IV** (ischemia/long QT): **1–1.5 mg/kg** (max 3) → **1–4 mg/min**. *(**Adenocor 6mg/2mL IV** ONLY if stable regular SVT-aberrancy likely — **rx-45**!)*",
        "duration": "First 24h on CCU telemetry",
        "egpNote": "Cordarone is PO only; plain Lidocaine IV only (NO Epinephrine); Adenocor IV NOT Adenosin Forte IM!"
      },
      {
        "drug": "3) Torsades de Pointes (Long-QT): Magnesium Sulfate 10% IV + K+ > 4.0 + Pacing",
        "dose": "**Magnesium Sulfate 10% IV** **2g (20mL = 2 EIPICO 10mL amps)** over 1–2m emergent or 10m stable (**even if Mg normal!**) + stop QT drugs + **K+ > 4.0 mmol/L** (**rx-112**) + **Overdrive Pacing** (or **Isoproterenol IV ~5 mcg/min** for **acquired** pause-dependent TdP ONLY — NEVER Congenital LQTS!).",
        "duration": "Emergent STAT & CCU monitoring",
        "egpNote": "4 Egypt MgSO4 10% traps (0 of 50% — rx-73): EIPICO 10mL=1g (2 amps=2g) vs Otsuka 25mL=2.5g & Magnisol 0.5g!"
      }
    ],
    "alternatives": [
      "**Normal-QT Polymorphic VT:** usually **acute ischemia / STEMI (rx-41)** → unsync defib + **urgent PCI** + beta-blocker or **plain Lidocaine IV** (or **Amiodarone IV**).",
      "**Congenital LQTS** with recurrent TdP: beta-blocker + **Magnesium Sulfate 10% IV** + **K+ > 4.0** + **Overdrive Pacing** — NEVER **Isoproterenol IV**!"
    ],
    "neverDo": [
      "NEVER give **Verapamil IV** (**Isoptin 5mg/2mL IV**) or **Diltiazem** in undifferentiated wide-complex tachycardia (collapse and VF!).",
      "NEVER give **Amiodarone IV** in **acquired long-QT TdP** (worsens QT storm!), and NEVER give **Isoproterenol IV** in **Congenital LQTS** or ischemia!",
      "NEVER delay unsynchronized defib in sustained TdP for MgSO4, NEVER stack antiarrhythmics, and NEVER give **Adenosine** in irregular/WPW WCT!"
    ],
    "disposition": "Immediate CCU / ICU admission with telemetry, K+/Mg2+ repletion, echo, and urgent PCI (if ischemic) or EP/ICD consult.",
    "patientAdvice": [
      "Strictly avoid QT-prolonging drugs, maintain regular K+/Mg2+ monitoring, and follow up closely with Electrophysiology."
    ],
    "redFlags": [
      "Loss of pulse or consciousness (start ACLS STAT — rx-77!)",
      "Electrical Storm (≥ 3 VT/VF episodes in 24h — emergent CCU/EP!)",
      "Chest pain or STEMI ECG (urgent PCI — rx-41!) or QTc > 500 ms"
    ]
  },
  'rx-154': {
    "title": "Acute Pericarditis & Cardiac Tamponade (ACC 2025 / ESC)",
    "complaint": "Pericarditis (≥ 2/4: pleuritic pain better leaning forward, rub, diffuse concave ST↑ + PR↓, effusion) · Tamponade: Beck triad, tachycardia, narrow PP, shock",
    "prescription": [
      {
        "drug": "1) Cardiac Tamponade (Fatal Emergency!): Bedside Echo + Urgent Pericardiocentesis",
        "dose": "**Echo:** RA/RV collapse + dilated fixed IVC (rapid bleeds tamponade even when small!). **Definitive:** urgent echo-guided **Pericardiocentesis** with plain **Lidocaine IV** (OR drainage for dissection **rx-152**/trauma/purulent/clotted). **Temporary bridge:** cautious **Normal Saline 0.9% 250–500 mL** ONLY if hypotensive.",
        "duration": "Emergent lifesaving STAT",
        "egpNote": "Use plain Lidocaine IV ONLY (NO Epinephrine); remember Tamponade in 5Ts of PEA arrest (rx-77)!"
      },
      {
        "drug": "2) Low-Risk Acute Pericarditis: Mandatory Colchicine 0.5mg x 3 Months (No Taper)",
        "dose": "Mandatory with NSAID to slash recurrence: **≤ 70 kg:** **Colchicine 0.5mg PO OD** · **> 70 kg:** **0.5mg PO BID** for **3 full months** (no taper). Contraindicated in **CrCl < 15**, severe liver failure, or with **Clarithromycin** / **Cyclosporine** (**rx-21**).",
        "duration": "3 full months (no taper)",
        "egpNote": "3-strength trap (rx-21): verify 0.5mg (Colchicine/Colmediten) or 0.6mg NOT Colchiopo 1mg; NEVER Inflacolch!"
      },
      {
        "drug": "3) High-Dose Brufen 600mg or Aspirin 500mg + Controloc 40mg PO (CRP Taper)",
        "dose": "Pick ONE for 1–2 wk until pain-free & **CRP normal**, then taper: **(A) Brufen 600mg PO q8h** (up to 800mg; taper 200–400mg q1–2wk; avoid post-MI/CKD/HF) · **(B) or Aspirin 500mg** (**750–1000mg PO q8h**; preferred post-MI **rx-41**; taper 250–500mg) + **Controloc 40mg PO OD** (or **Omeprazole 20mg PO OD**).",
        "duration": "1–2 wk then CRP-guided taper",
        "egpNote": "Aspegic is IV/IM only; for high-dose PO use Aspirin 500mg / Ecoprin 325mg / Rivo 320mg NOT Aspocid 75mg!"
      }
    ],
    "alternatives": [
      "**Steroids (2nd-line ONLY)** if NSAID fails/contraindicated & TB/bacterial ruled out: **Prednisolone** (**Solupred**) **0.2–0.5 mg/kg/d** + **Colchicine 0.5mg**, very slow taper (NO 1 mg/kg/d!).",
      "**Mandatory Admission:** fever > 38°C, elevated Troponin (**Myopericarditis** — exclude STEMI **rx-41**!), large effusion, oral anticoagulation, immunosuppression, or trauma."
    ],
    "neverDo": [
      "In **Tamponade:** NEVER give **diuretics (Lasix IV)** or **nitrates** (preload crash!), and NEVER apply **high-PEEP / aggressive PPV** pre-drainage!",
      "NEVER give **1st-line steroids** or **1 mg/kg/d** (high recurrence/TB!), and NEVER give **Brufen 600mg** **post-MI** (use **Aspirin 500mg**!).",
      "NEVER combine **Colchicine 0.5mg** with **Clarithromycin** or **CrCl < 15**, NEVER use **Inflacolch** / **Aspocid 75mg**, or discharge high-risk cases!"
    ],
    "disposition": "Tamponade or high-risk feature: immediate CCU; stable low-risk: outpatient Colchicine + NSAID/Aspirin + PPI with 1-wk CRP check.",
    "patientAdvice": [
      "Avoid strenuous exercise until CRP & echo normalize (≥ 3 mo athletes); finish 3 mo Colchicine and stop if severe diarrhea."
    ],
    "redFlags": [
      "Hypotension, syncope, dyspnea, or high JVP (Tamponade — urgent drainage!)",
      "Fever > 38°C, elevated Troponin, or STEMI ECG changes (rx-41)",
      "Tearing back pain (Aortic Dissection — rx-152!) or no improvement after 7d"
    ]
  },
  'rx-155': {
    "title": "Acute Traumatic Brain Injury, Concussion & Elevated ICP (ACEP/BTF)",
    "complaint": "Acute blunt head trauma (GCS 3–15), concussion, skull fracture, or raised ICP/herniation signs (unequal pupils, repeated vomiting, falling GCS, Cushing triad)",
    "prescription": [
      {
        "drug": "1) ATLS Stabilization & BTF Targets + CCHR Head CT Rule (INVALID on Anticoagulants!)",
        "dose": "Intubate **GCS ≤ 8**. **BTF** (NO permissive hypotension — **rx-88**): **SBP ≥ 100 (50–69y) / ≥ 110 (other)**, SpO2 ≥ 94%, PaCO2 35–40, HOB 30°, **Normal Saline 0.9%**, **Perfalgan 1g IV**. **CT:** ALWAYS **GCS ≤ 12** or anticoagulants (**rx-136**); **GCS 13–15** → **CCHR** (GCS<15 @2h, skull/basilar fx, ≥2 vomits, age≥65).",
        "duration": "Immediate STAT & neuro checks"
      },
      {
        "drug": "2) Kapron IV (≤ 3h ONLY!) + Immediate ICP Osmotherapy: 3% NaCl or Mannitol 20%",
        "dose": "**Kapron IV** (**Hemokapron 500mg/5mL**): **1g IV/10m → 1g/8h** **≤ 3h ONLY** for **GCS 9–12** or **GCS 13–15 + CT-ICH** (NOT normal CT!). **ICP/Herniation:** **3% NaCl** (**Hypertonic Saline 150–250mL IV/10–20m** — prefer if hypotensive/CKD; Na+ ≤ 155–160) or **Mannitol 20% 0.5 g/kg IV/15–20m** (avoid if hypotensive/anuric).",
        "duration": "Immediate STAT rescue",
        "egpNote": "Kapron = 500mg/5mL (2 amps=1g); 2x trap Mannitol 10% vs Mannitol 20% (23.4% unavailable); check for crystals!"
      },
      {
        "drug": "3) 7-Day Seizure Prophylaxis (Severe TBI/ICH Only): Tiratam IV + Reversal (rx-136)",
        "dose": "**GCS ≤ 8 or CT-ICH only:** **Tiratam / Levetiracetam 500mg/5mL IV**: load **1000–1500mg (20 mg/kg) IV** → **500mg IV/PO q12h x 7d ONLY** (NOT concussion!). **Reversal STAT in ICH (rx-136):** Warfarin → **4F-PCC** (or **FFP 15 mL/kg**) + **Konakion MM 10mg IV** slow (NEVER IM!); Heparin → **Protam 10mg/mL IV**.",
        "duration": "7d prophylaxis + STAT reversal",
        "egpNote": "Keppra is PO only in Egypt (use Tiratam 500mg/5mL IV!); fallback Phenytin IV in NS ONLY ≤ 50 mg/min & NEVER IM!"
      }
    ],
    "alternatives": [
      "If **Tiratam IV** unavailable in severe TBI: **Phenytin IV** (**Phenytoin 20 mg/kg IV** in NS ONLY at ≤ 50 mg/min; ≤ 25 elderly/cardiac on ECG; NEVER IM — **rx-46**).",
      "Uncomplicated concussion (**GCS 15**, normal CT/CCHR-neg): discharge with observer 24–48h & **graded return to activity** (no prolonged dark-room rest!) + **Cetal 500mg** (avoid NSAIDs 24–48h)."
    ],
    "neverDo": [
      "NEVER give **corticosteroids (Dexamethasone / Methylprednisolone)** in acute TBI (CRASH proved increased mortality!).",
      "NEVER use **routine hyperventilation (PaCO2 < 35)** (brief 30–35 bridge ONLY in herniation!), hypotonic/D5W fluids, or permissive hypotension (**rx-88**).",
      "NEVER skip CT via CCHR on **anticoagulants (rx-136)**, NEVER give **Kapron IV** > 3h / normal CT, and NEVER give **Phenytin IV** / **Konakion MM 10mg** IM!"
    ],
    "disposition": "Neurosurgery & Neuro-ICU for ICH, skull fx, GCS < 15, or anticoagulant bleed; discharge GCS 15 concussion with observer 24–48h.",
    "patientAdvice": [
      "Return gradually to activity with an adult observer for 24–48h; avoid sedatives, driving, and contact sports until medically cleared."
    ],
    "redFlags": [
      "Worsening severe headache unresponsive to analgesia or repeated vomiting (≥ 2)",
      "Increasing drowsiness, confusion, difficulty waking, or GCS drop ≥ 2",
      "Unequal pupils, focal weakness/slurred speech, seizures, or nasal/ear CSF leak"
    ]
  },
  'rx-156': {
    "title": "Subarachnoid Hemorrhage & Thunderclap Headache (AHA/ASA 2023)",
    "complaint": "Sudden severe thunderclap headache peaking in seconds/minutes (worst ever) ± syncope, neck stiffness, photophobia, vomiting, CN III palsy, or low GCS",
    "prescription": [
      {
        "drug": "1) Thunderclap Workup: CT Brain < 6h vs LP > 6h + Aneurysm Repair < 24h!",
        "dose": "**Non-contrast CT Brain STAT:** **< 6h** in alert intact patient (expert read) generally excludes SAH (beware severe anemia/uncertain onset). **> 6h & neg CT:** mandatory **LP** for RBCs & **xanthochromia** (NOT CTA alone!). **Confirmed SAH → CTA** + **coiling/clipping < 24h** + **EVD** + reverse anticoagulants (**rx-136**).",
        "duration": "STAT workup & repair < 24h"
      },
      {
        "drug": "2) Controlled BP (SBP < 160 Pre-Securing) with Labipress 5mg/mL IV + Euvolemia",
        "dose": "Lower HTN to **SBP < 160 mmHg** avoiding swings & **MAP < 65**: **Labipress 5mg/mL IV** or **Rotalabtal 5mg/mL IV** (**20mg IV** → **20–80mg q10min** or **1–2 mg/min**, max 300mg; or **Brevibloc** ICU). **Normal Saline 0.9% Euvolemia ONLY** + **Perfalgan 1g IV** + **Fentanyl 25–50mcg IV** + **Danset 4mg IV** + **Sedalac PO**.",
        "duration": "STAT until aneurysm secured",
        "egpNote": "Egypt market (rx-89): Trandate is PO only; Nicardipine IV unavailable — use Labipress / Rotalabtal 5mg/mL IV!"
      },
      {
        "drug": "3) Enteral Nimodipine (60mg PO/NGT q4h x 21d) — Class I Mandatory!",
        "dose": "Start early: **Nimodipine 60mg** (2 x 30mg) **PO/NGT q4h x 21 days** to reduce DCI & improve outcomes (**Nimodipine 30mg Pharco** / **Nimo 30mg** / **Futanorm 30mg** — avoid illegal-import Nimotop tabs!). If hypotension: fix volume first → if persistent, **split to 30mg q2h** and avoid stopping!",
        "duration": "q4h for full 21 days",
        "egpNote": "FATAL WARNING: NEVER inject oral capsule liquid IV (arrest!); ICU central-line Nimotask IV ONLY if enteral impossible!"
      }
    ],
    "alternatives": [
      "Seizure prophylaxis (**high-risk ONLY:** MCA, ICH, hydrocephalus, poor grade): **Tiratam IV 1000mg → 500mg q12h x 7d** — **NEVER Phenytoin IV** (lowers **Nimodipine 30mg PO**!).",
      "**Symptomatic DCI (days 4–14):** Neuro-ICU controlled **induced hypertension** ONLY (NO Triple-H!). Once SAH & secondary causes excluded: treat headache per **rx-52**."
    ],
    "neverDo": [
      "FATAL: **NEVER inject oral Nimodipine 30mg liquid IV** (arrest!), NEVER skip **LP xanthochromia > 6h** via CTA alone, or call it migraine (**rx-52**)!",
      "NEVER give routine **Kapron IV (TXA)** in aSAH (no benefit), and NEVER use **Triple-H / prophylactic hypervolemia** (strict **Euvolemia ONLY**!).",
      "NEVER permit **MAP < 65** or **Phenytoin IV (Phenytin)**, and NEVER give **Aspirin / NSAIDs / Heparin / Clexane** before aneurysm obliteration!"
    ],
    "disposition": "Immediate transfer/admission to 24h Neurosurgery & Neurointerventional Neuro-ICU for coiling/clipping (< 24h) and EVD.",
    "patientAdvice": [
      "Maintain quiet bed rest, avoid straining (use stool softener), and take every q4h Nimodipine dose for the full 21 days."
    ],
    "redFlags": [
      "Sudden GCS drop or recurrent thunderclap headache/vomiting (rebleed → EVD!)",
      "New weakness, slurred speech, or confusion on days 4–14 (vasospasm / DCI!)",
      "Severe hypotension (MAP < 65) post-Nimodipine, new seizure, or blown pupil"
    ]
  },
  'rx-157': {
    "title": "Acute Viral Encephalitis — HSV (EAN/ESCMID 2026)",
    "complaint": "Cortical dysfunction: confusion, behavioral/psychosis change, speech/memory deficit, focal signs, or seizures ± fever (no fever does NOT exclude HSV!)",
    "prescription": [
      {
        "drug": "1) Empiric Acyclovir IV STAT (< 6h — NEVER Wait for LP/CT/MRI/PCR!) + CrCl Table",
        "dose": "**Acyclovir IV** (**Zovirax IV** / **Supraviran IV**): **10 mg/kg IV q8h over ≥ 1h** (**IBW/AdjBW** in severe obesity!) + **Normal Saline 0.9%** hydration & daily Cr/BUN (prevent crystal AKI!). **CrCl adjust:** >50: q8h · 25–50: q12h · 10–25: q24h · <10: 5mg/kg q24h · HD: post-HD. Full **14–21 days IV**!",
        "duration": "14–21 days full IV course",
        "egpNote": "2x Egypt trap: Zovirax IV & Supraviran IV come in 250mg & 500mg vials — verify strength, NEVER infuse < 1h or start PO!"
      },
      {
        "drug": "2) Concurrent Bacterial Meningitis Coverage (rx-87): Cefaxone 2g IV + Vancomycin IV ± Ampicillin IV",
        "dose": "**Cefaxone 2g IV** (IV vial ONLY!) **q12h** + **Vancomycin IV** (**25–30 mg/kg** load/1.5–2h → **15–20 mg/kg q8–12h**) + **Ampicillin IV** (**Epicocillin 2g IV q4h**) for *Listeria* risk (**age ≥ 50, pregnancy, immunocompromise, cirrhosis/alcohol — rx-87**). Stop ONLY once bacterial meningitis is definitively excluded!",
        "duration": "STAT until bacterial ruled out",
        "egpNote": "Egypt traps (rx-87): Cefaxone 1g IM has Lidocaine (NEVER IV!), and NEVER mix Cefaxone 2g IV with Ringer Lactate!"
      },
      {
        "drug": "3) LP + Brain MRI + EEG & Early HSV PCR (< 72h) False-Negative Trap + Seizures",
        "dose": "**LP** (pressure, cells, protein/glucose, Gram/culture, **HSV-1/2 & VZV PCR**; CT pre-LP ONLY if mass/focal/coma/seizure/immunocompromise — NEVER delay meds!). **PCR Trap:** early **< 72h** neg PCR can be false-negative → keep **Acyclovir IV** & **repeat LP in 3–7d**! **MRI** + **EEG** (seizures: **Tiratam IV — rx-46**).",
        "duration": "Workup & inpatient monitoring"
      }
    ],
    "alternatives": [
      "Severe beta-lactam anaphylaxis: **Meronem 1g IV** (**2g IV q8h**; covers *Listeria* — **rx-87**). If repeat PCR negative with psychosis/seizures (**rx-149**) → evaluate **Autoimmune Encephalitis**!",
      "**Corticosteroids:** NOT routine in HSV — consider with Neuro-ICU ONLY for severe cerebral edema/mass effect with **3% NaCl / Mannitol 20% (rx-155)**."
    ],
    "neverDo": [
      "NEVER delay **Acyclovir IV** (**< 6h**) for LP/CT/MRI/PCR, and NEVER stop after ONE early negative PCR (**< 72h**) if suspicion persists (repeat LP 3–7d!).",
      "NEVER start **oral Acyclovir**, NEVER dose on total weight in severe obesity, and NEVER skip ≥ 1h infusion, hydration, or CrCl adjustment!",
      "NEVER give **routine steroids** (no mass effect), skip **Ampicillin IV** for *Listeria*, or give **Cefaxone 1g IM** IV / w/ **Ringer Lactate** (**rx-87**)!"
    ],
    "disposition": "Immediate Neuro-ICU / ICU admission with daily Cr/BUN & UOP, Brain MRI, EEG, and full 14–21d IV therapy.",
    "patientAdvice": [
      "Complete the full 14–21 day inpatient IV Acyclovir course without interruption; switching early to pills risks severe brain relapse."
    ],
    "redFlags": [
      "Rapidly worsening coma or blown pupil (temporal edema/herniation → Neuro-ICU STAT!)",
      "Recurrent seizures or unexplained coma (nonconvulsive status → EEG & rx-46!)",
      "Rising creatinine or oliguria during Acyclovir IV (crystal nephropathy!)"
    ]
  },
  'rx-158': {
    "title": "Febrile Neutropenia — Oncology ER (ASCO/IDSA / NCCN / ECIL-10)",
    "complaint": "Oncology/chemo patient with fever (single ≥ 38.3°C or ≥ 38.0°C ≥ 1h) + ANC < 500/uL (or expected < 500 within 48h) — IV antibiotic < 60 MINUTES!",
    "prescription": [
      {
        "drug": "1) Golden Hour (< 60m): 2 Blood Cultures (Peripheral + Every Port Lumen) → STAT IV Monotherapy!",
        "dose": "Draw **2 blood cultures** + CBC/Cr/Lactate (**NEVER wait for ANC/imaging!**). Pick **ONE CrCl-adjusted agent:** **(A) Maxipime 2g IV** (**Cefepime 2g IV q8h**; adjust CrCl for neurotoxicity!) · **(B) Tazocin 4.5g IV** (**Advoctam**/**Piprataz 4.5g q6h**) · **(C) Meronem 1g IV** (**Meropenem 1g IV q8h** — prefer in shock/ESBL!).",
        "duration": "First IV dose < 60 min",
        "egpNote": "Pipracil is plain without Tazobactam (use Tazocin 4.5g!); avoid Tazocin + Vancomycin (AKI trap — rx-78)!"
      },
      {
        "drug": "2) Targeted Escalation ONLY (NO Routine Vancomycin or Amikin 500mg/2mL!)",
        "dose": "Add **Vancomycin IV** (**25–30 mg/kg** load → **15–20 mg/kg q8–12h**) ONLY for shock, Port/line infection, pneumonia, SSTI, MRSA, or Gram+ blood culture. Anaerobes (**Cefepime 2g IV** + **Flagyl 500mg IV**) for **typhlitis**; **Amikin 500mg/2mL IV** (**15 mg/kg q24h**) ONLY for shock/MDR; antifungals if fever **> 4–7d**.",
        "duration": "Targeted escalation, daily review"
      },
      {
        "drug": "3) Low-Risk Oral Discharge (MASCC ≥ 21 + ≥ 4h Obs) & Non-Routine G-CSF",
        "dose": "Stable low-risk (**MASCC ≥ 21**, ANC < 7d, no focal infection or recent quinolone, **≥ 4h obs**): **Cipro 500mg PO BID + Augmentin 1g PO BID** (PCN allergy: Cipro 500mg + **Clindamycin 300mg PO**). **Filgrastim 300mcg SC / 480mcg SC:** NOT routine — ONLY high-risk complications (ANC ≤ 100, ≥ 10d, sepsis/pneumonia, age ≥ 65).",
        "duration": "Discharge ≥ 4h obs + 24h f/u",
        "egpNote": "1.6x Filgrastim trap: Zarzio 30 MIU/0.5mL = 300mcg vs Zarzio 48 MIU/0.5mL = 480mcg!"
      }
    ],
    "alternatives": [
      "**Septic Shock (rx-78):** **Ringer Lactate** + **Noradrenaline** (**Levophrine 4mg/4mL** vs **8mg/4mL** 2x trap!) for MAP ≥ 65 + **Meronem 1g IV + Vancomycin IV ± Amikin 500mg/2mL IV**.",
      "Severe beta-lactam anaphylaxis: **Aztreonam** (**Lactreonam 1–2g IV q8h**) + **Vancomycin IV** (Aztreonam has zero Gram+ coverage!)."
    ],
    "neverDo": [
      "STRICT ABSOLUTE BAN: **NO rectal temp, NO PR exam, NO suppositories, and NO enemas** (fatal polymicrobial septic shock!).",
      "NEVER delay the first IV antipseudomonal **> 60 min** waiting for CBC/ANC or imaging, and NEVER wait for hypotension!",
      "NEVER add **Vancomycin IV** / **Amikin 500mg/2mL** routinely, use plain **Pipracil** for **Tazocin**, or skip **Cefepime 2g IV** CrCl adjustment!"
    ],
    "disposition": "Oncology/Isolation/ICU admission for high-risk FN (MASCC < 21, heme, shock); low-risk discharge after ≥ 4h obs & 24h f/u.",
    "patientAdvice": [
      "Any fever ≥ 38.0°C on chemo is an ER emergency — check temp orally/axillary only and never use rectal suppositories."
    ],
    "redFlags": [
      "Hypotension (SBP < 90 / MAP < 65), tachypnea, rigors, or confusion (rx-78!)",
      "Severe abdominal pain, diarrhea, or perianal pain (typhlitis or abscess!)",
      "Port-a-Cath erythema/pus, new hypoxia, or persistent fever > 4–7 days"
    ]
  },
  'rx-159': {
    "title": "Necrotizing Fasciitis & Fournier Gangrene (NSTI — GAIS 2026)",
    "complaint": "Severe pain out of proportion to skin + rapid erythema/edema spread, hemorrhagic bullae/ecchymosis/anesthesia/crepitus, sepsis, or perineal necrosis (Fournier)",
    "prescription": [
      {
        "drug": "1) Immediate Surgical Debridement (< 6h) + Shock Resuscitation (rx-78) — Clinical Call!",
        "dose": "Mark skin borders & call General Surgery (+ Urology/Plastics for **Fournier Gangrene**) for **OR debridement < 6h** + **planned re-exploration q12–24h** + deep OR tissue cultures (NOT surface swabs!). Parallel: 2 blood cultures + **Ringer Lactate** + **Noradrenaline** (**Levophrine 4mg/4mL** 2x trap) to **MAP ≥ 65**.",
        "duration": "STAT resuscitation & OR < 6h",
        "egpNote": "2x Egypt trap (rx-78): Noradrenaline comes as Levophrine 4mg/4mL vs Noradrenaline Mylan 8mg/4mL!"
      },
      {
        "drug": "2) Broad IV Antibiotics: Tazocin 4.5g / Meronem 1g IV + Vancomycin IV / Averozolid IV",
        "dose": "Start STAT: **Tazocin 4.5g IV q6h** (**Advoctam**/**Piprataz**; CrCl) **OR Meronem 1g IV q8h** (**Meropenem 1g IV**; or **Tienam 500mg IV q6h**) **+** **Vancomycin IV** (**20–35 mg/kg** load → **15–20 mg/kg q8–12h**) **OR Linezolid 600mg IV q12h** (**Averozolid IV 300mL**). Avoid **Tazocin + Vancomycin** (AKI **rx-78**!).",
        "duration": "STAT until deep OR cultures",
        "egpNote": "Pipracil is plain (use Tazocin!); 3x Linezolid IV trap (Averozolid): 100mL=200mg, 600mg dose = full 300mL bottle!"
      },
      {
        "drug": "3) Mandatory Antitoxin: Dalacin C 600mg IV / Alfaclindamycin 600mg IV (NEVER Monotherapy!)",
        "dose": "**Clindamycin 600–900mg IV q8h** (or **600mg q6h**) slow IV infusion over **20–40 min** (NEVER rapid IV push — arrest!) with beta-lactam to block GAS/Staph exotoxins for **48–72h** until stable. *(Alternative: **Linezolid 600mg IV q12h** covers BOTH MRSA + antitoxin, ideal in renal impairment!)*",
        "duration": "48–72h until shock resolves",
        "egpNote": "Clindam is PO caps only in Egypt (0 IV)! Registered IV: Dalacin C 600mg IV & Alfaclindamycin IV (300/600/900mg)!"
      }
    ],
    "alternatives": [
      "**Water wounds (Vibrio/Aeromonas):** **Ciprocin 400mg IV + Cefaxone 2g IV** (flush line before **Ringer Lactate**!) or **Vibramycin 100mg PO/NG q12h** (Doxycycline is PO only in Egypt!).",
      "**Confirmed GAS/STSS:** Penicillin G IV + **Dalacin C 600mg IV** (IVIG only in refractory STSS). Distinguish Fournier from Torsion (**rx-98**), Prostatitis (**rx-130**), Cellulitis (**rx-69**)."
    ],
    "neverDo": [
      "NEVER rule out NSTI by a **low LRINEC score** or absent fever/crepitus, and NEVER delay **OR (< 6h)** for CT/MRI, HBO, or IVIG!",
      "NEVER treat **Fournier Gangrene** with antibiotics alone (needs OR + q12–24h re-exploration), and NEVER give **Clindamycin IV monotherapy** or rapid push!",
      "Egypt traps: NEVER use **Pipracil** for **Tazocin**, **Clindam** IV, **Linezolid IV 100mL** for 600mg, or **Cefaxone 2g IV** w/ **Ringer Lactate**!"
    ],
    "disposition": "Emergent Surgery (+ Urology/Plastics for Fournier) for OR < 6h, planned q12–24h re-exploration, and immediate ICU admission.",
    "patientAdvice": [
      "This rapidly spreading deep infection requires immediate OR cleaning with IV antibiotics and usually repeat OR cleanings q12–24h."
    ],
    "redFlags": [
      "Severe pain out of proportion to skin or rapid erythema spread over hours (rx-69!)",
      "Hemorrhagic bullae, dusky necrosis, skin anesthesia, crepitus, or gray fluid",
      "Hypotension, rising lactate, confusion, or rapid perineal/scrotal swelling (Fournier)"
    ]
  },
  'rx-160': {
    "title": "Acute Mesenteric Ischemia (AMI)",
    "complaint": "Sudden severe abdominal pain out of proportion to a soft benign exam, especially with AF, vascular disease, shock, or hypercoagulability",
    "prescription": [
      {
        "drug": "1) Multiphasic IV-Contrast CTA Without Oral Contrast + Immediate Stabilization (NPO + Fluids + Opioids)",
        "dose": "Order **Multiphasic CTA IV** STAT **WITHOUT oral contrast** (do NOT delay for moderate Cr rise; normal lactate NEVER rules out AMI!) · Parallel: **NPO** + **NGT** if vomiting/ileus + **Ringer Lactate** or **Normal Saline 0.9%** + IV analgesia (**Fentanyl 25–50mcg IV** or **Morphine 2–4mg IV**).",
        "duration": "STAT without delay",
        "egpNote": "2x Morphine trap (10 vs 20mg/mL)! Normal US, plain X-ray, or normal lactate NEVER exclude early AMI."
      },
      {
        "drug": "2) Immediate IV Heparin + Broad Enteric IV Antibiotics (Cefaxone 2g IV + Flagyl IV or Tazocin)",
        "dose": "**Heparin 80 IU/kg IV** (~5,000 IU = **1mL ONLY**) then **18 IU/kg/hr** (exclude bleeding & **rx-152**) · Start STAT: **Cefaxone 2g IV q24h** (IV vial only) **+** **Flagyl 500mg IV q8h**, or **Tazocin 4.5g IV q6h** (or **Meronem 1g IV q8h** in shock — **CrCl**-adjusted).",
        "duration": "STAT until OR/stabilization",
        "egpNote": "5x Heparin trap (25,000 IU/5mL vial; 5,000 IU = 1mL!); Cal-Heparine is SC ONLY; antidote Protam 10mg/mL."
      },
      {
        "drug": "3) Urgent Surgery/Vascular Decision + Minimize Splanchnic Vasopressors (Arterial · NOMI · MVT)",
        "dose": "**Peritonitis / free air / necrosis -> immediate Laparotomy (+ Second-Look)** · **No peritonitis -> urgent Endovascular** or vascular revascularization · If shock persists post-fluids: lowest **Noradrenaline** (**Levophrine 4mg/4mL** — 4 vs 8mg trap!) and avoid splanchnic vasoconstrictors.",
        "duration": "Emergent Surgery/Vascular/IR STAT",
        "egpNote": "Cefaxone 2g IV vial only & flush before Ringer (rx-91); Pipracil is plain without Tazobactam!"
      }
    ],
    "alternatives": [
      "**Mesenteric Venous Thrombosis (MVT)** without peritonitis: initial non-operative **Heparin IV**, NPO, and IV antibiotics with serial abdominal exams.",
      "If late bloody diarrhea occurs: rapidly distinguish from non-ischemic lower GI bleeding (**rx-148**) via STAT CTA."
    ],
    "neverDo": [
      "NEVER exclude AMI from a **normal lactate**, delay **CTA** for moderate Cr elevation, or give **oral contrast** before CTA!",
      "NEVER give **Digoxin** or potent alpha-agonists in **NOMI** or AMI with AF, and NEVER withhold IV opioid analgesia!",
      "NEVER inject **Cal-Heparine** IV, draw all 25,000 IU of **Heparin**, or mix **Cefaxone 2g IV** with **Ringer Lactate** without flushing!"
    ],
    "disposition": "STAT **General Surgery + Vascular + IR** consult & **ICU**: laparotomy for peritonitis or urgent revascularization otherwise.",
    "patientAdvice": [
      "AMI is a vascular emergency where minutes save bowel; adhere strictly to lifelong anticoagulation post-discharge if AF or MVT."
    ],
    "redFlags": [
      "Sudden severe pain out of proportion to soft abdomen in AF or vascular disease",
      "Guarding/peritonitis, free air, bloody stool, or rapidly rising lactate",
      "Refractory hypotension or rapid multi-organ failure despite fluids"
    ]
  },
  'rx-161': {
    "title": "Acute Transfusion Reactions & Massive Transfusion Protocol (MTP)",
    "complaint": "Reaction during/after blood transfusion (fever, rigors, back pain, hypotension, dyspnea, dark urine) · or massive hemorrhage needing immediate MTP",
    "prescription": [
      {
        "drug": "1) First 60 Seconds for ANY Reaction: STOP + NEW Saline Line + ID Check + Clean DAT Labs",
        "dose": "**STOP transfusion STAT** & disconnect bag + old tubing (**NEVER flush!**) -> keep vein open with **Normal Saline 0.9%** via **NEW tubing** -> 2-person bedside ID check -> notify Blood Bank & draw clean peripheral labs (**DAT**, crossmatch, hemolysis, coags, urine; cultures if sepsis suspected).",
        "duration": "Mandatory first 60 sec STAT"
      },
      {
        "drug": "2) Lethal Reactions: AHTR · Anaphylaxis (Epinephrine 0.5mg IM 1mg/mL) · Sepsis",
        "dose": "**AHTR (ABO):** **0.9% NaCl** targeting UO **1–2 mL/kg/hr** + **Noradrenaline** + DIC care · **Anaphylaxis:** **Epinephrine 0.5mg IM (1mg/mL)** thigh q5min (**rx-35**) + later **IgA** check · **Sepsis (esp. Platelets):** cultures + **Vancomycin** + **Cefepime 2g** or **Tazocin 4.5g** STAT (**rx-78**)!",
        "duration": "STAT resuscitation & ICU",
        "egpNote": "Egypt traps: Epinephrine 1mg/mL not 0.25 (4x), Solu-Cortef 100 not 500 (5x), Levophrine 4mg/4mL not 8mg (2x)!"
      },
      {
        "drug": "3) Respiratory Split: TRALI (≤ 6h — NO Diuretics!) vs TACO (≤ 12h — Lasix IV)",
        "dose": "**TRALI (≤ 6h):** acute hypoxemia & edema **WITHOUT fluid overload** -> O2 / ICU ventilation (**NO Lasix IV** — worsens shock!) · **TACO (≤ 12h):** edema with **hypertension & ↑ JVP** -> upright + NIV (**rx-42**) + **Lasix 20–40mg IV** slow.",
        "duration": "STAT respiratory care",
        "egpNote": "2x Lasix IV trap (20mg/2mL vs 40mg/4mL)! Diphenhydramine IV = 0 in Egypt (mild: Chlorophenalex 10mg/2mL IV)."
      },
      {
        "drug": "4) Adult MTP (1:1:1): Kapron IV ≤ 3h + Calcium + Warming > 36°C + Cryoprecipitate",
        "dose": "Activate if **ABC ≥ 2** or **≥ 3 PRBC/hr**: **1:1:1 (PRBC:FFP:Plt)** + **Cryoprecipitate** (blood bank for **Fibrinogen > 1.5–2 g/L**) + **Kapron 1g IV** then **1g/8h ≤ 3h** in trauma (**rx-88**) & PPH (**rx-40**) ONLY + **Calcium Gluconate 10% (10–30mL)** peripheral or **Calcium Chloride 10%** central only (**iCa2+ > 1.0**) + warm **> 36°C**!",
        "duration": "Continuous with q30–60min labs",
        "egpNote": "Kapron 500mg/5mL IV (1g = 2 amps); Calcium Chloride 10% central only; NEVER Cal-D B12 or Calcium in blood line!"
      }
    ],
    "alternatives": [
      "**Mild ONLY (exclude lethal first):** **FNHTR** -> **Perfalgan 1g IV** or **Cetal 500mg PO**; **Mild Allergic** -> **Chlorophenalex 10mg/2mL IV** or **Zyrtec 10mg PO** (no restart if severe!).",
      "Confirmed **IgA** deficiency needs **Washed PRBCs**; without TEG/ROTEM in MTP, guide via q30–60min CBC, INR, Fibrinogen, and VBG."
    ],
    "neverDo": [
      "NEVER **flush old blood tubing**, assume **FNHTR** before ruling out **AHTR/Sepsis**, or draw post-reaction labs from the blood line!",
      "NEVER give **Lasix IV** in **TRALI**, treat **Anaphylaxis** with **Solu-Cortef** over **Epinephrine 0.5mg IM (1mg/mL)**, or delay **Sepsis** abx!",
      "NEVER wait for **10 units/24h** for MTP, give routine **Kapron IV** in GI bleed, give **Calcium Chloride 10%** peripherally, or **Ringer/D5W** in blood!"
    ],
    "disposition": "Immediate **ICU** for AHTR, TRALI, severe TACO, Anaphylaxis, Sepsis, and MTP with Blood Bank & Hemovigilance reporting.",
    "patientAdvice": [
      "Alert staff immediately for chills, fever, dyspnea, itching, or back pain during transfusion, and carry an alert card if severe."
    ],
    "redFlags": [
      "Fever/rigors, back/chest pain, hypotension, or dark urine (AHTR/Sepsis!)",
      "Acute dyspnea ≤ 6h without overload (TRALI) or ≤ 12h with HTN (TACO)",
      "Massive bleed ≥ 3 PRBC/hr or iCa2+ < 1.0 and temp < 36°C during MTP"
    ]
  },

  // ============================================================================
  // PART 8: ER GROUP 2 TOXICOLOGY & ENVIRONMENTAL PROTOCOLS — VERA HEALTH VERIFIED (rx-162 .. rx-168)
  // ============================================================================

  'rx-162': {
    "title": "Tricyclic Antidepressant (TCA) Overdose (AHA/ERC 2025)",
    "complaint": "Overdose of Tryptizol, Anafranil, or Tofranil with CNS depression, seizures, hypotension, or ECG: QRS > 100/160 ms or aVR R > 3 mm",
    "prescription": [
      {
        "drug": "1) Lifesaving 1st-Line: Sodium Bicarbonate 8.4% IV (QRS > 100 ms, Shock, or Seizures)",
        "dose": "Start STAT without waiting for TCA levels: **Sodium Bicarbonate 8.4% IV (1 mEq/mL)** **1–2 mEq/kg** (50–100mL adult) bolus **q3–5min** until QRS narrows & BP recovers -> ICU infusion (**150 mEq** in 1L D5W at 150–250mL/hr) targeting **pH 7.45–7.55** (**HARD CEILING: pH ≤ 7.55 & Na+ ≤ 155 mEq/L**!).",
        "duration": "STAT boluses then ICU infusion",
        "egpNote": "4 Egypt NaHCO3 strengths: use 8.4% (Sunny Pharma 50mL / Otsuka 25mL) — NOT 4.2%, 5%, or 2.1%!"
      },
      {
        "drug": "2) Seizures & Agitation (Neuril / Dormicum IV — NO Phenytoin IV!) + Activated Charcoal",
        "dose": "**Diazepam IV (Neuril / Epival 10mg/2mL: 5–10mg IV)** or **Midazolam IV (Dormicum 5–10mg IV/IM)** (refractory: **Propofol IV** post-intubation) · **Activated Charcoal 1 g/kg (max 50g) PO/NG** early **ONLY with protected airway** (never delay resuscitation!).",
        "duration": "STAT & PRN seizures",
        "egpNote": "50g charcoal is ER stock ONLY (Eucarbon != pure — rx-81!); Dormicum 3x (5 vs 15mg); Valium is PO only."
      },
      {
        "drug": "3) Shock (Noradrenaline) + Refractory VT/VF (Plain Lidocaine IV) + Rescue (Intralipid 20%)",
        "dose": "**Hypotension:** fluids + **Noradrenaline IV** (**Levophrine 4mg/4mL** — 4 vs 8mg trap!) · **Bicarb-refractory VT/VF:** **Plain Lidocaine IV** **1–1.5 mg/kg** bolus (max 3mg/kg) then **1–4 mg/min** · **Rescue ONLY:** **Intralipid 20% IV** (**1.5 mL/kg** bolus then **0.25 mL/kg/min**).",
        "duration": "ICU infusion until rhythm/BP stable",
        "egpNote": "Plain Lidocaine IV only without adrenaline (rx-77); Intralipid 20% / Smoflipid 20% rescue only (NO 10%/Kabiven!)."
      }
    ],
    "alternatives": [
      "Repeat **12-Lead ECG** serially; asymptomatic patients with **QRS < 100 ms** for **≥ 6h** rarely deteriorate (except SR tabs like **Anafronil SR 75mg** needing longer monitoring).",
      "Monitor & replete **K+** and **iCa2+** during alkalinization (**rx-112**); for associated TdP give **MgSO4 10% IV (2g)** (**rx-153**)."
    ],
    "neverDo": [
      "NEVER give **Flumazenil** (intractable seizures/arrest!) or **Physostigmine** (fatal bradyarrhythmia & asystole in TCA!).",
      "NEVER give **Phenytoin IV** (**rx-46**) or **Amiodarone IV**/Class Ia-Ic, push **pH > 7.55** / **Na+ > 155**, or wait for TCA levels!",
      "NEVER give charcoal with unprotected airway (or **Eucarbon**), or inject adrenaline-**Lidocaine**, **10%** lipids, or **Kabiven**!"
    ],
    "disposition": "STAT **ICU** for QRS > 100 ms, shock, seizures, or SR tabs; well IR cases with QRS < 100 ms ≥ 6h need psych clearance.",
    "patientAdvice": [
      "Intentional overdoses need urgent psych evaluation; lock Tryptizol, Anafranil, and Tofranil well out of children's reach."
    ],
    "redFlags": [
      "QRS > 100 ms (seizures) or > 160 ms (VT/VF) or terminal R in aVR > 3 mm",
      "Recurrent seizures, rapid CNS drop, or loss of airway protection",
      "Refractory shock or pH > 7.55 / Na+ > 155 during NaHCO3 infusion"
    ]
  },
  'rx-163': {
    "title": "Beta-Blocker & Calcium Channel Blocker Overdose + HIET (AHA 2025)",
    "complaint": "CCB (Amlodipine / Epilat Retard / Isoptin Retard / Diltiazem): shock & bradycardia + hyperglycemia · BB (Inderal / Betacor): shock & bradycardia + hypoglycemia",
    "prescription": [
      {
        "drug": "1) Start HIET EARLY in Shock: Actrapid IV (1 -> 10 U/kg/hr) + Dextrose IV + RBS/K+",
        "dose": "**NEVER wait for Calcium/Atropine to fail!** **Actrapid IV** **1 U/kg** bolus then **1 U/kg/hr** up to **10 U/kg/hr** (concentrated!) + **Dextrose 25% / 10% IV** **0.5–1 g/kg** bolus then infusion targeting **RBS 100–200** (**persists hours post-HIET!**) · Check **RBS q15–30min** & **K+** (in **Sotalol** keep **K+ > 4.0**!).",
        "duration": "Continuous ICU infusion per perfusion",
        "egpNote": "Plain Actrapid / Humulin R ONLY (NO Mixtard!) + plain Dextrose (rx-26) + KCl peripheral ≤ 10 mEq/hr (rx-112)!"
      },
      {
        "drug": "2) Noradrenaline / Epinephrine 1mg/mL IV + Calcium IV (CCB) + GlucaGen / Atropine",
        "dose": "**With HIET:** **Noradrenaline IV** (Amlodipine) or **Epinephrine 1mg/mL IV** (BB/bradycardia) · **CCB:** **Calcium Gluconate 10% IV** (**30–60mL** peripheral) or **Calcium Chloride 10%** (**10–20mL** central only) q10–20min · **BB (don't delay HIET):** **GlucaGen 1mg/mL** (**3–5mg IV** + **Danset 4mg IV**) · **Atropine 0.5–1mg IV** (max 3mg).",
        "duration": "STAT then ICU titration",
        "egpNote": "GlucaGen is pricey (~323 EGP/vial) — never delay HIET for it! Calcium Chloride 10% central only; NO Cal-D B12 (rx-43)!"
      },
      {
        "drug": "3) Fortrans WBI (Stable ONLY) + Charcoal + Propranolol/Sotalol + Intralipid 20% Rescue",
        "dose": "**Activated Charcoal 1 g/kg (max 50g)** if airway safe · **Fortrans WBI (1.5–2 L/hr)** for **Epilat Retard / Isoptin Retard** **if stable & airway safe!** · **Oral Propranolol 40mg tab** (wide QRS) -> **NaHCO3 8.4% IV** (**rx-162**) · **Sotalol** TdP -> **MgSO4 10% 2g** (**rx-153**) · **Rescue:** **Intralipid 20%** (**1.5 mL/kg** -> **0.25/min**).",
        "duration": "Guided by agent & stability",
        "egpNote": "Fortrans 4 sachets is Egypt's affordable WBI; Intralipid 20% rescue only (NO 10% or Kabiven!); MgSO4 is 10% only."
      }
    ],
    "alternatives": [
      "**Bedside clue:** **Hyperglycemia + bradycardia = CCB** (esp. Verapamil); **hypoglycemia + bradycardia = BB** (**rx-26**). SR tabs need **≥ 24h ICU monitoring** even if initially well!",
      "Avoid fluid overload in myocardial depression (pulmonary edema!); hemodialysis clears **Sotalol** & **Atenolol** only — **NOT Verapamil!**"
    ],
    "neverDo": [
      "NEVER delay **HIET** waiting for Calcium, Atropine, or **GlucaGen**, and NEVER stop **Dextrose IV** immediately after HIET (delayed hypoglycemia!).",
      "NEVER run **Fortrans WBI** or charcoal in shock, vomiting, or unprotected airway (arrest/aspiration!), and NEVER flood fluids!",
      "NEVER dialyze **Verapamil**, inject **Calcium Chloride 10%** peripherally, use **Cal-D B12**, or let **K+ < 4.0** in **Sotalol**!"
    ],
    "disposition": "Immediate **ICU** for shock, bradycardia, ECG changes, or SR ingestions (**≥ 24h** continuous monitoring with Toxicology).",
    "patientAdvice": [
      "Never double up missed heart or blood pressure doses, and keep Epilat Retard, Isoptin, and Inderal locked away from children."
    ],
    "redFlags": [
      "Hypotension (SBP < 90), symptomatic bradycardia, or high-grade AV block",
      "Hyperglycemia with bradycardia (CCB) or hypoglycemia with bradycardia (BB)",
      "QRS > 100 ms (Propranolol), TdP (Sotalol), or acute pulmonary edema"
    ]
  },
  'rx-164': {
    "title": "Acute & Chronic Salicylate / Aspirin Toxicity (EXTRIP)",
    "complaint": "Overdose of Aspirin (Aspocid / Ecoprin) or pediatric topical Methyl Salicylate (Moov / Deep Heat / Algason): tinnitus, hyperpnea (resp alkalosis + HAGMA), delirium",
    "prescription": [
      {
        "drug": "1) Egypt Urine Alkalinization Mix: Sodium Bicarbonate 8.4% IV + Mandatory KCl (K+ > 4.0!)",
        "dose": "**Sodium Bicarbonate 8.4% IV** (**1–2 mEq/kg**) bolus -> infuse **150 mEq in 1L D5W** (**3x 50mL vials of 8.4%** after removing 150mL D5W) **+ 40 mEq KCl** at **150–250 mL/hr** targeting **Urine pH 7.5–8.0**, **arterial pH ≤ 7.55**, and **K+ > 4.0** (hypokalemia causes Paradoxical Aciduria!).",
        "duration": "Continuous with q2h K+/ABG/Urine pH",
        "egpNote": "Verify NaHCO3 8.4% (NOT 4.2% or 5%!) and KCl (peripheral ≤ 10 mEq/hr, NEVER IV push — rx-112)!"
      },
      {
        "drug": "2) Dextrose IV for Altered Mentation Even If RBS Normal + Charcoal (SDAC / MDAC)",
        "dose": "**CNS Neuroglycopenia (rx-26):** give **Dextrose 25% (100mL)** or **Dextrose 10% (250mL) IV** for ANY AMS, delirium, or seizure **even if RBS is normal!** · **Activated Charcoal 1 g/kg (max 50g) PO/NG** with protected airway; repeat (**MDAC 25–50g q4h**) for EC tabs (**Ecoprin / Aspirin Protect**) or bezoar!",
        "duration": "STAT & MDAC per serial levels",
        "egpNote": "50g charcoal is ER stock ONLY (NOT Eucarbon — rx-81!); use plain Dextrose without NaCl!"
      },
      {
        "drug": "3) Emergent Intermittent Hemodialysis (IHD Over CRRT) + Avoid the Fatal Intubation Trap!",
        "dose": "**STAT IHD criteria:** level **> 100 mg/dL** (or **> 90** w/ AKI/CKD), AMS/seizures, pulmonary edema/hypoxemia, or **pH ≤ 7.20** (watch post-HD rebound!) · **Intubation trap:** avoid if breathing well; if unavoidable -> mobilize HD + **NaHCO3 8.4%** bolus BEFORE induction, match **Minute Ventilation** & forbid apnea!",
        "duration": "Emergent IHD + rebound monitoring"
      }
    ],
    "alternatives": [
      "**Lab & chronic traps:** repeat salicylate **q2h** (EC **Ecoprin / Aspirin Protect** delays peaks 12–24h; chronic toxicity in elderly/CKD kills at 30–40; spurious normal AG occurs!).",
      "**Egypt pediatric trap:** **5mL (1 tsp) Methyl Salicylate oil** ≈ 7,000mg aspirin (lethal to toddlers!) — ingesting **Moov / Deep Heat / Algason** needs alkalinization & HD readiness!"
    ],
    "neverDo": [
      "STRICTLY BANNED: **Acetazolamide (Cidamex)** in salicylate toxicity (drives salicylic acid into brain -> cerebral edema & death!).",
      "NEVER casually intubate or allow **Apnea / Permissive Hypercapnia** (drops pH -> cardiac arrest!), and NEVER intubate just to give charcoal!",
      "NEVER alkalinize urine without **K+ > 4.0** (Paradoxical Aciduria!), flood fluids, or withhold **Dextrose IV** in AMS because RBS is normal!"
    ],
    "disposition": "Immediate **ICU / Toxicology** for symptomatic or high-level cases with early **IHD** mobilization and q2h levels/ABG/K+.",
    "patientAdvice": [
      "Lock aspirin tablets and topical rubefacients (Moov, Deep Heat, Algason) away from children — one teaspoon of oil can be fatal."
    ],
    "redFlags": [
      "Any AMS, delirium, seizures, or coma (STAT IHD + Dextrose!)",
      "Respiratory fatigue, slowing breaths, or pulmonary edema (arrest risk!)",
      "pH ≤ 7.20, level > 100 mg/dL, or pediatric Moov / Deep Heat / Algason ingestion"
    ]
  },
  'rx-165': {
    "title": "Methanol & Ethylene Glycol Poisoning — Toxic Alcohols (EXTRIP)",
    "complaint": "Bootleg alcohol (Methanol: blurred/snowstorm vision, blindness) or antifreeze (Ethylene Glycol: flank pain, AKI, Lactate Gap) with high OG & HAGMA",
    "prescription": [
      {
        "drug": "1) Start ADH Blockade STAT Without Waiting for Levels: Egypt Ethanol Protocol (Fomepizole = 0!)",
        "dose": "**Compounded Medical Ethanol (10% in D5W central over 1h, or ~20% PO/NG pharma-grade):** load **0.6 g/kg** -> maintain **66 mg/kg/hr** (or **100–154 mg/kg/hr** chronic drinker) targeting serum ethanol **100–150 mg/dL** · **DURING HD: DOUBLE infusion rate!** Monitor **RBS** closely (**rx-26**)!",
        "duration": "Until acidosis resolves & level < 20",
        "egpNote": "Fomepizole = 0 in Egypt (NEVER Antizole = Albendazole dewormer!) and NEVER 70% rubbing alcohol or cologne!"
      },
      {
        "drug": "2) Leucovorin 50mg IV (Methanol) · B1/B6 IV (EG) + NaHCO3 8.4% if pH < 7.30",
        "dose": "**Methanol:** **Leucovorin (Calcium Folinate) 1 mg/kg (max 50mg) IV q4–6h** (or Folic Acid 50mg PO if unavailable) · **Ethylene Glycol:** **Thiamine 100mg + Pyridoxine 50mg IV q6h** (hospital stock; or **Becozyme / B-Com IV** interim) · **If pH < 7.30:** **Sodium Bicarbonate 8.4% IV** (**1–2 mEq/kg**) without delaying HD!",
        "duration": "q4–6h until toxin fully cleared",
        "egpNote": "33x Leucovorin trap (30–1,000mg)! B1/B6: hospital stock or Becozyme / B-Com IV — NO Neurobion / Tri-B IV or Betolvex!"
      },
      {
        "drug": "3) Emergent Intermittent Hemodialysis (IHD) + Selective Calcium in Ethylene Glycol",
        "dose": "**STAT IHD criteria (faster than CRRT!):** **pH ≤ 7.15**, visual deficit, coma/seizures, **AKI**, or high gap (**AG > 24–27** or **OG > 50**) until **AG < 18** · **EG Calcium:** **Calcium Gluconate 10% (10–20mL IV)** **ONLY** for tetany, seizures, or ECG changes (**rx-112**)!",
        "duration": "Emergent IHD until AG < 18 & recovery",
        "egpNote": "Confirm NaHCO3 8.4% (not 4.2%/5%) and Calcium Gluconate 10% (NO Cal-D B12 — rx-43)!"
      }
    ],
    "alternatives": [
      "**Lab traps (rx-84):** check **Osmolar Gap** & **Anion Gap** together (early normal AG or late falling OG never rules out toxicity!); POC vs lab **Lactate Gap** is a golden EG clue!",
      "**Isopropanol:** high OG + ketonemia **WITHOUT HAGMA** -> supportive care only (no ethanol or HD needed!)."
    ],
    "neverDo": [
      "NEVER wait for toxic alcohol levels or oxalate crystals before **Ethanol**, and NEVER give **Activated Charcoal** (ineffective & aspiration risk!).",
      "NEVER confuse **Fomepizole** with **Antizole** (dewormer!), use 70% rubbing alcohol, or forget to **DOUBLE Ethanol during HD**!",
      "NEVER inject **Neurobion / Tri-B** IV, rely on **Betolvex**, or give IV Calcium for asymptomatic hypocalcemia in EG!"
    ],
    "disposition": "Immediate **ICU** at a center with emergent **IHD**, serial ABG/AG/RBS monitoring, eye exam (Methanol), and Poison Center consult.",
    "patientAdvice": [
      "Bootleg alcohol and antifreeze cause blindness or kidney failure; go to ER immediately for visual blurring and inform doctors honestly."
    ],
    "redFlags": [
      "Blurred/snowstorm vision, scotomata, or optic disc hyperemia",
      "Severe acidosis (pH ≤ 7.15 or AG > 24–27) or marked Lactate Gap",
      "Flank pain, oliguria/AKI, seizures, or hypoglycemia on Ethanol infusion"
    ]
  },
  'rx-166': {
    "title": "Benzodiazepine & Anticholinergic Overdose (AHA 2025)",
    "complaint": "Sedatives: coma/respiratory depression (esp. w/ opioids/alcohol) · Anticholinergics: agitated delirium, dry skin/axillae, mydriasis, fever, urinary retention",
    "prescription": [
      {
        "drug": "1) Benzo Overdose: Airway Support + 12-Lead ECG + Naloxone FIRST if Opioids Suspected!",
        "dose": "**1st-line for benzos:** airway & ventilatory support (O2, bag-mask, or intubation) + **RBS (rx-26)** + **mandatory 12-Lead ECG** · If hypoventilation, miosis, or opioid/Tramadol co-ingestion (**rx-110**): give **Naloxone (Rescuerix / Xeropium 0.4mg/mL)** **0.2–2mg IV/IM q2–3min** FIRST before considering Flumazenil!",
        "duration": "STAT stabilization & monitoring",
        "egpNote": "Narcan nasal spray = 0 in Egypt — use Rescuerix / Xeropium 0.4mg/mL IV/IM! Routine UDS does NOT exclude toxicity."
      },
      {
        "drug": "2) Flumazenil 0.5mg/5mL IV — Strictly Isolated Confirmed Benzo Overdose ONLY!",
        "dose": "**ONLY** for confirmed **pure** benzo overdose (procedural/naive child) **AFTER excluding:** chronic benzo dependence, seizures, mixed overdose (**TCA / Tramadol / Diphenhydramine**), or **QRS > 100 ms**! Dose: **Flumazenil 0.2mg (= 2mL) IV** over 30s (max 1mg) + **monitor ≥ 2–4h** for **Resedation**!",
        "duration": "Cautious bolus + ≥ 2–4h monitoring",
        "egpNote": "All Egypt brands (Benzovieri / Anexnil / Anexate) are 0.5mg/5mL (0.2mg = 2mL)!"
      },
      {
        "drug": "3) Anticholinergic Toxicity: NaHCO3 8.4% if QRS > 100 ms + Titrated Neuril / Dormicum IV",
        "dose": "**If ECG shows QRS > 100 ms (Diphenhydramine/TCA — rx-162):** **Sodium Bicarbonate 8.4% IV** (**1–2 mEq/kg**; max **pH ≤ 7.55** & **Na+ ≤ 155**) · **Antimuscarinic delirium (Egypt 1st-line):** **Diazepam IV (Neuril / Epival 10mg/2mL: 5–10mg IV)** or **Midazolam IV (Dormicum: 2–5mg IV)** q10–15min PRN!",
        "duration": "Titrate until delirium resolves",
        "egpNote": "Common Egypt culprits: Parkinol, Sultan, Allergyl, Buscopan, Datura, Tryptizol! Watch Dormicum 3x trap (5 vs 15mg)!"
      },
      {
        "drug": "4) Active Cooling + Foley Catheter + Egypt Reality (Physostigmine = 0 — NO Neostigmine IV!)",
        "dose": "**Active cooling** via mist/fans/ice (**rx-146** — NO antipyretics!) + **Normal Saline 0.9%** & check CK for rhabdomyolysis + **Foley catheter** STAT (urinary retention is a classic hidden driver of agitation!) · **Physostigmine = 0 in Egypt**, so **IV Benzos + cooling + Foley** are 1st-line!",
        "duration": "Supportive ICU monitoring"
      }
    ],
    "alternatives": [
      "**Bedside split:** **dry skin/axillae & urinary retention** = anticholinergic (incl. excess **Atropine** in **rx-79**) vs **diaphoresis** = sympathomimetic or serotonin (clonus)!",
      "For large early oral ingestion (< 1–2h) with protected airway: hospital 50g charcoal (**NOT Eucarbon — rx-81!**)."
    ],
    "neverDo": [
      "NEVER give **Flumazenil** in chronic benzo use, seizures, mixed OD (**TCA / Tramadol**), or **QRS > 100 ms**, before **Naloxone**, or discharge < 2–4h!",
      "NEVER substitute **Neostigmine IV (Epistigmin)** for **Physostigmine** (= 0 in Egypt — cannot cross BBB; causes severe cholinergic crisis!).",
      "NEVER give routine **Haloperidol**, use unmedicated restraint (**Prone Restraint — rx-149**), use antipyretics over cooling, or skip a **Foley**!"
    ],
    "disposition": "Admit **ICU / Toxicology** for apnea, persistent delirium/fever, or QRS > 100 ms; observe ≥ 2–4h post-Flumazenil + psych eval.",
    "patientAdvice": [
      "Lock sedatives, allergy meds, and Parkinol from children, never mix with Tramadol or alcohol, and seek psych care if intentional."
    ],
    "redFlags": [
      "QRS > 100 ms, terminal R in aVR, or long QTc (NaHCO3 8.4% IV & rx-162!)",
      "Temp ≥ 39–40°C, severe persistent agitation, or dark urine & rising CK",
      "Hypoventilation, rising ETCO2, or resedation post-Flumazenil or Naloxone"
    ]
  },
  'rx-167': {
    "title": "Alcohol/Delirium Tremens & Opioid/Tramadol Withdrawal",
    "complaint": "Alcohol/sedative: 6–24h tremor/sweats -> 12–48h seizures -> 48–96h DT (delirium, hallucinations, fever) · Opioid/Tramadol (COWS): mydriasis, piloerection, GI storm",
    "prescription": [
      {
        "drug": "1) Alcohol Withdrawal & Delirium Tremens: Titrate Diazepam IV (Neuril / Epival 10mg/2mL IV)",
        "dose": "Rule out **RBS (rx-26)**, sepsis, ICH (**rx-149**) · **Diazepam (Neuril / Epival 10mg/2mL IV or Valinil PO):** **5–20mg PO/IV q1–2h** (CIWA-Ar ≥ 8–10); in **DT**: **5–10–20mg IV q5–10min** to **RASS 0 to -1**! Mild-moderate cirrhosis: **Apo-Lorazepam 2mg PO** (or cautious IV **Dormicum**).",
        "duration": "Titrate to calm RASS 0 to -1",
        "egpNote": "Lorazepam IV = 0 in Egypt! Librax has Clidinium (ban high doses) and Sominaletta is IM-only (NEVER IV)!"
      },
      {
        "drug": "2) Thiamine Before/With Glucose + MgSO4 10% + KCl + Na+ ODS Cap (rx-84)",
        "dose": "**Thiamine IV/IM** before/with glucose (never delay Dextrose in hypoglycemia **rx-26!**): prophylaxis **200–300mg/d** x 3–5d; suspected **Wernicke** (confusion/ataxia/ophthalmoplegia): **500mg IV TID** x 2–3d + **MgSO4 10% (2g IV — rx-112)** + **KCl** + **Folic Acid 5mg PO OD** + Na+ **≤ 6–8 mEq/L/24h (rx-84)**!",
        "duration": "Prophylaxis 3–5d (500mg TID Wernicke)",
        "egpNote": "Use hospital pure Thiamine (or Becozyme / B-Com IV interim) — NO Neurobion / Tri-B IV & Betolvex is B12 only!"
      },
      {
        "drug": "3) Opioid & Tramadol Withdrawal (COWS): Detoxydine / Hopdetox + Danset 4mg + Imodium + Buscopan",
        "dose": "**Lofexidine (Detoxydine / Hopdetox 0.2mg PO):** **0.4–0.6mg PO q6h** (max 2.4mg/d; **HOLD if SBP < 90 or HR < 55!**) + **Danset 4mg IV/PO q8h** + **Imodium Instant 2mg PO** (4mg then 2mg, max 16mg/d) + **Buscopan (10mg PO or 20mg IV/IM)**, **Cetal** (≤ 2g/d cirrhosis) & fluids.",
        "duration": "Supportive 3–7d course",
        "egpNote": "Detoxydine / Hopdetox 0.2mg (Lofexidine) is locally stocked instead of Clonidine; plain Buscopan not Compositum!"
      },
      {
        "drug": "4) Alcohol/Tramadol Withdrawal Seizures (Benzos ONLY) + Refer MOHP/GSMHAT (16023) for Buprenorphine",
        "dose": "**Alcohol & Tramadol PO (Tamol / Contramal) seizures:** **Neuril / Epival IV** or **Dormicum IV** 1st-line (**rx-46** — NO **Phenytoin IV**!) · **Buprenorphine:** refer to **MOHP / GSMHAT (16023)**; initiate ONLY at **COWS ≥ 8–12**!",
        "duration": "Immediate referral to 16023 centers",
        "egpNote": "Buprenorphine = 0 retail (16023 centers only); Naltrexone (Deltrexone / Revia) is BANNED in active withdrawal!"
      }
    ],
    "alternatives": [
      "**Refractory DT (> 40mg/hr Diazepam IV):** ICU **Propofol IV** or **Precedex IV**; **Haloperidol (Halonace 5mg/mL)** adjunct ONLY post-benzos with normal QTc.",
      "**Chronic sedative withdrawal (Xanax / Rivotril / Calmepam):** stabilize with **Diazepam (Neuril / Valinil PO)** and medical taper to prevent seizures."
    ],
    "neverDo": [
      "NEVER use **Haloperidol monotherapy** in **DT** or **depot (Decanoas / Retard)**, and NEVER give **Phenytoin IV** for alcohol/Tramadol PO seizures!",
      "NEVER give high-dose **Librax** (Clidinium delirium!), **Sominaletta** IV (IM only!), **Neurobion / Tri-B** IV, or raise **Na+ > 6–8/24h (rx-84)**!",
      "NEVER give **Naltrexone (Deltrexone / Revia)** or **Naloxone** in active withdrawal, or start **Buprenorphine** before **COWS ≥ 8–12**!"
    ],
    "disposition": "Admit **ICU** for DT, refractory withdrawal, seizures, or Wernicke; ward for moderate alcohol; refer opioid/Tramadol to **16023**.",
    "patientAdvice": [
      "Stopping heavy alcohol, sedatives, or Tramadol abruptly at home risks fatal seizures; call the confidential MOHP hotline 16023."
    ],
    "redFlags": [
      "Confusion, hallucinations, fever, or tachycardia 48–96h post-alcohol (DT — ICU!)",
      "Seizures, ataxia, or ophthalmoplegia (Wernicke — Thiamine 500mg IV TID!)",
      "Clonus & fever on Tramadol (Serotonin — rx-110!) or hypotension on Lofexidine"
    ]
  },
  'rx-168': {
    "title": "Electrical Injury, Lightning Strike & Accidental Hypothermia",
    "complaint": "Electrical shock (< 1,000V vs ≥ 1,000V) or lightning (apnea/arrest, Lichtenberg marks, TM rupture) · or accidental hypothermia < 35°C (esp. < 30°C)",
    "prescription": [
      {
        "drug": "1) Electrical Injury: Isolate Power + Fluids for UO 1–1.5 mL/kg/hr + Fasciotomy + Tetagam P",
        "dose": "**Isolate power FIRST!** **NEVER rely on Parkland** (tiny burns hide deep myonecrosis!) -> **Normal Saline 0.9% / Ringer Lactate** for **UO 1–1.5 mL/kg/hr** + CK/K+/ECG (**NO routine NaHCO3/Mannitol**; NaHCO3 only for pH < 7.2 or hyper-K **rx-43**) + **urgent Fasciotomy** for compartment syndrome + Td & **Tetagam P 250 IU IM (rx-37)**!",
        "duration": "STAT resuscitation & q4–6h UO/CK",
        "egpNote": "Tetavax = 0 in Egypt (hospital Td + Tetagam P 250 IU IM); NO Dermazin / Mebo before burn center (rx-83)!"
      },
      {
        "drug": "2) Lightning (Reverse Triage!) + Admission vs Safe Low-Voltage Discharge Criteria",
        "dose": "**Lightning (Reverse Triage):** treat **apneic/pulseless victims FIRST** (pulse often returns while apnea persists!); **Lichtenberg** marks are transient (no excision); check eardrums & ECG · **Admit ≥ 24h:** **≥ 1,000V**, LOC, abnormal ECG, rhabdo, or **child lip burn** (bleed days 5–14!) · Well **< 1,000V** normal ECG discharges.",
        "duration": "STAT triage & ≥ 24h observation"
      },
      {
        "drug": "3) Hypothermia (< 35°C): Core Temp + 1-Min Pulse Check + Horizontal Handling + Trunk Rewarming (40–42°C)",
        "dose": "Measure **core temp** & check pulse/breathing **1 full minute** + **RBS (rx-26)** · **Gentle horizontal handling ONLY** (avoid VF!) · **Rewarm TRUNK FIRST** (warm air/blankets on thorax/abdomen — **NO limb-first warming** -> Afterdrop!) + **40–42°C Normal Saline 0.9% / Ringer Lactate** & humidified O2!",
        "duration": "Continuous rewarming until ≥ 35°C",
        "egpNote": "Warm IV bags to 40–42°C before infusion and keep Dextrose 25% / 10% IV ready for hypoglycemia (rx-26)!"
      },
      {
        "drug": "4) Temp-Modified ACLS (< 30°C vs 30–35°C) — Not Dead Until Warm and Dead!",
        "dose": "**< 30°C:** max **1–3 shocks**, defer **Amiodarone IV** (**Cardiomep / Amiron 150mg/3mL IV**), and hold (or max 1 dose) **Epinephrine 1mg/mL** until **≥ 30°C** · **30–35°C:** standard shocks & **Epinephrine 1mg IV q6–10min** · **> 35°C:** standard ACLS (**rx-77**)! **Not dead until warm** (ignore Osborn / old K+ > 7)!",
        "duration": "Continuous CPR until fully rewarmed",
        "egpNote": "Cordarone is PO only in Egypt (IV = Cardiomep / Amiron once ≥ 30°C); Epinephrine 4x trap (1mg/mL not 0.25 — rx-77)!"
      }
    ],
    "alternatives": [
      "**Refractory hypothermia (Myxedema Coma — rx-86):** **Hydrocortisone 100mg IV (Solu-Cortef)** **FIRST**, then crushed **Eltroxin / Euthyrox 200–400mcg NG** (**Levothyroxine IV = 0** in Egypt!).",
      "Treat electrical **hyperkalemia** in parallel (**Calcium Gluconate 10% + Actrapid + Dextrose — rx-43**) & warm lavage if ECMO unavailable."
    ],
    "neverDo": [
      "NEVER rely on **Parkland**, give routine **NaHCO3 / Mannitol** for rhabdomyolysis, excise **Lichtenberg** marks, or ignore **Reverse Triage**!",
      "NEVER handle cold patients roughly/upright, warm **limbs before trunk (Afterdrop!)**, infuse cold fluids, or check pulse **< 1 minute**!",
      "NEVER repeat shocks or give **Amiodarone IV** **< 30°C**, declare death before rewarming, or give **Levothyroxine** before **Hydrocortisone 100mg IV**!"
    ],
    "disposition": "Admit **ICU / Burn Center** for high voltage, lightning, rhabdo, or hypothermia < 32°C; well < 1,000V normal ECG discharges.",
    "patientAdvice": [
      "Return to ER immediately for palpitations, dark urine, or tight limb pain after shock; watch a child's lip 5–14d after cord bite."
    ],
    "redFlags": [
      "Tea-colored urine, rising CK, hyperkalemia, or oliguria (Rhabdomyolysis!)",
      "Severe progressive limb pain, tense swelling, or numbness (Fasciotomy!)",
      "Core temp < 30°C, AMS, bradycardia, or arrest (trunk warming & temp ACLS!)"
    ]
  },
  'rx-169': {
    "title": "Open Fractures & Acute Compartment Syndrome (COT/OTA/ACEP & BOAST)",
    "complaint": "Open fracture (wound to bone — Gustilo I–III) · or Compartment Syndrome: pain out of proportion, passive-stretch pain, tense limb (pulses NEVER rule it out!)",
    "prescription": [
      {
        "drug": "1) Open Fracture: STAT IV Antibiotics Within < 1h (Top Infection-Preventing Step!)",
        "dose": "**FIRST (< 1h pre-X-ray/OR):** **Gustilo I–II:** **Zinol (Cefazolin)** **2g IV** then **1–2g q8h** (24h) · **Gustilo III (severe soft-tissue):** add **Cefaxone 2g IV q24h** (IV vial only!) or **Gentamicin 5 mg/kg IV q24h** (avoid CKD/crush) · **Soil/farm:** add **Flagyl 500mg IV q8h** or **Tazocin 4.5g IV q6h** alone!",
        "duration": "First IV dose < 1h (24–72h)",
        "egpNote": "Zinol is Egypt's SOLE Cefazolin! Trap: Cefozon & Cefazone are Cefoperazone NOT Cefazolin; Pipracil is plain!"
      },
      {
        "drug": "2) Open Fracture Bedside Care + Tetanus (rx-37) + Analgesia (NO Probing!)",
        "dose": "**Why no probing?** ER probing/swabs drive flora deeper! -> Remove loose debris only + **Normal Saline 0.9%**-moistened sterile gauze + padded splint + document **neurovascular exam pre/post** + **Tetagam P 250 IU IM** & **Td (rx-37)** + **Fentanyl 25–50mcg IV** or **Morphine 2–4mg IV** (avoid NSAIDs!) -> urgent OR.",
        "duration": "STAT bedside care until OR",
        "egpNote": "2x Morphine trap (10 vs 20mg/mL); Perfalgan / Injectmol 1g IV is a safe adjunct; MOHP Td + Tetagam P 250 IU IM."
      },
      {
        "drug": "3) Acute Compartment Syndrome: Split Casts to Skin + Heart Level + Urgent Fasciotomy!",
        "dose": "**Early clinical call:** escalating pain out of proportion & severe passive-stretch pain (if obtunded: **ΔP = DBP − pressure ≤ 30 mmHg**) -> **remove/split ALL casts & dressings to skin STAT** + **keep limb at HEART level** (**why?** elevating cuts perfusion!) + fix hypotension + emergent **Fasciotomy (< 6h)**!",
        "duration": "Emergent limb-saving OR (< 6h)",
        "egpNote": "Palpable pulses NEVER rule out Compartment Syndrome (pulselessness/paralysis are late — rx-97); avoid nerve blocks!"
      }
    ],
    "alternatives": [
      "Severe beta-lactam allergy: **Dalacin C / Alfaclindamycin 600mg IV** (30m infusion) or **Vancomycin 15–20 mg/kg IV** (+ **Gentamicin** in Type III; avoid **Tazocin + Vancomycin** — **rx-158**!).",
      "Egypt **Gentamicin 4x trap:** confirm **Garamycin / Epigent 80mg/2mL** (not **20mg/0.5mL** or **Cidomycin 160mg**); NEVER mix **Cefaxone 2g IV** with **Ringer Lactate** (**rx-78**)!"
    ],
    "neverDo": [
      "NEVER delay IV abx **> 1h** in open fractures, or substitute **Cefozon / Cefazone** (Cefoperazone!) or plain **Pipracil** for **Zinol (Cefazolin)**!",
      "NEVER probe an open fracture, perform high-pressure ER lavage, take ER wound cultures, or repeatedly uncover the sterile dressing pre-OR!",
      "NEVER wait for **pulselessness** in Compartment Syndrome, and NEVER **elevate above heart level**, apply ice, or place a **nerve block**!"
    ],
    "disposition": "Emergent Ortho admit: STAT OR for Fasciotomy, vascular injury, or heavy contamination; urgent debridement for open fractures.",
    "patientAdvice": [
      "Alert staff immediately for escalating pain despite analgesics, new numbness, or tight casts, and never uncover the sterile dressing."
    ],
    "redFlags": [
      "Pain out of proportion escalating despite opioids or on passive toe/finger stretch",
      "Progressive paresthesia, rock-hard swelling, or ΔP ≤ 30 mmHg (STAT Fasciotomy!)",
      "Cold pulseless limb, arterial bleed, or heavy soil/farm contamination (rx-88 / rx-97)"
    ]
  },
  'rx-170': {
    "title": "Acute Rhabdomyolysis (EAST Guideline)",
    "complaint": "Muscle pain/swelling, weakness & dark urine post-crush, immobility, seizures, exertion, or statins — CK > 1,000 (AKI rises > 5,000) & heme+ dipstick without RBCs!",
    "prescription": [
      {
        "drug": "1) Cornerstone: Early Isotonic IV Fluids (Normal Saline / Ringer) Targeting UO 1–2 mL/kg/hr",
        "dose": "**Goal:** flush myoglobin & prevent AKI! -> **Normal Saline 0.9%** or **Ringer Lactate** (**1–2 L** bolus then **200–500 mL/hr**) for **UO 1–2 mL/kg/hr (~200–300 mL/hr)** until **CK** falls & urine clears (**if K+ > 5.5 or anuric: NS 0.9% only!**) · **Watch lungs:** stop fluids STAT if anuric or pulmonary edema appears!",
        "duration": "Until CK trends down & urine clears",
        "egpNote": "EAST rule: NO routine NaHCO3 or Mannitol (no AKI benefit!); if Mannitol ever used, watch 2x trap (10% vs 20%)!"
      },
      {
        "drug": "2) Lethal Electrolytes: Treat Hyperkalemia FIRST (rx-43) + NO Asymptomatic Calcium!",
        "dose": "**ECG + K+ FIRST (fastest killer!):** muscle breakdown spikes K+ fast -> treat STAT (**Calcium Gluconate 10% IV** + **Actrapid** + **Dextrose** + **Farcolin Neb** — **rx-43**) · **Calcium rule:** early hypocalcemia enters damaged muscle -> **NEVER replace if asymptomatic** (**why?** calcification & rebound hyper-Ca!) — tetany/ECG only!",
        "duration": "STAT rescue & q6–12h labs",
        "egpNote": "Calcium Gluconate 10% (Misr / Calcionate) is peripheral-safe; Calcium Chloride 10% central only; NO Cal-D B12 (rx-112)!"
      },
      {
        "drug": "3) Risk Stratification (McMahon ≥ 6) + Stop Culprit + Compartment Check + Dialysis Rules",
        "dose": "Serial **CK q6–12h** (peaks d1–3), **Cr, K+, HCO3, Ca2+, PO4, coags (DIC)** & **compartment check (rx-169)**! · Stop culprit STAT (statin **rx-114**, seizures, fever) · **Admit:** **McMahon ≥ 6**, **CK > 5,000**, AKI, or hyper-K · **Dialysis:** renal indications ONLY (refractory hyper-K, acidosis, anuria/overload) — NOT **CK** level!",
        "duration": "Admit with q6–12h serial labs"
      }
    ],
    "alternatives": [
      "**Sodium Bicarbonate 8.4% IV:** NOT routine for alkalinization — ONLY for severe acidosis (**pH < 7.1–7.2**) or hyper-K with acidosis (**rx-43**, **rx-168**); normal urine color never excludes it!",
      "Selected low-risk (**McMahon ≤ 3**, falling **CK**, normal Cr/K+, reliable PO intake): possible discharge with generous oral fluids & 24–48h repeat **CK/Cr**."
    ],
    "neverDo": [
      "NEVER give routine **NaHCO3**, **Mannitol**, or **Lasix IV** to force UO (zero AKI benefit; worsens hypocalcemia & heme-cast precipitation!).",
      "NEVER replace **asymptomatic early hypocalcemia** (causes metastatic calcification & rebound hypercalcemia!), and NEVER dialyze solely to clear **CK**!",
      "NEVER give **NSAIDs (Ketolac / Voltaren / Brufen)** or **Gentamicin** (worsen AKI!), **Succinylcholine** (hyper-K arrest!), or **KCl** in oliguria!"
    ],
    "disposition": "Admit Medicine/ICU for McMahon ≥ 6, CK > 5,000, AKI, hyper-K, or crush/compartment; low-risk (≤ 3) may discharge with 24–48h labs.",
    "patientAdvice": [
      "Stop the offending drug (e.g. statin), avoid NSAIDs, and return to ER immediately if urine darkens/drops or palpitations occur."
    ],
    "redFlags": [
      "Hyperkalemia with ECG changes or sudden weakness (treat STAT — rx-43!)",
      "Oliguria/anuria, rapidly rising creatinine, or dyspnea & crackles on IV fluids",
      "Tense painful limb swelling (Compartment Syndrome — rx-169!) or bleeding (DIC)"
    ]
  },
  'rx-171': {
    "title": "Acute Angle-Closure Glaucoma & Central Retinal Artery Occlusion (AACG & CRAO)",
    "complaint": "AACG: rock-hard red eye, halos, fixed mid-dilated pupil, headache & vomiting · CRAO (Eye Stroke!): sudden painless monocular blindness + RAPD + cherry-red spot",
    "prescription": [
      {
        "drug": "1) Acute Angle-Closure Glaucoma (AACG): STAT IOP Lowering — Cidamex 500mg PO + Danset 4mg IV + 3 Drops",
        "dose": "**FIRST (Acetazolamide IV unavailable in Egypt!):** **Danset 4mg/2mL IV** + **Cidamex 250mg x 2 (500mg PO STAT)** then 250mg QID + **Perfalgan 1g IV**; **Drops (space 5m):** **Cusimolol 0.5%** (no asthma/bradycardia) + **Alfabrimo 0.2%** (or **Alphagan P 0.15%**) + **Pred Forte 1%** (**NEVER Isopto Sterofrin — mydriatic!**).",
        "duration": "STAT until angle opens (LPI)",
        "egpNote": "Egypt market: use Cusimolol / Timolol-Elnile 0.5%, Alfabrimo 0.2% (NOT Brimillergy 0.025%!), & plain Pred Forte 1%!"
      },
      {
        "drug": "2) AACG: Deferred Isopto Carpine 2% + Mannitol 20% IV if Refractory -> Urgent Bilateral LPI!",
        "dose": "**Why defer Pilocarpine?** At IOP > 40–50 the ischemic iris won't respond -> start **Isopto Carpine 2%** (1 drop q15min x 2 then q6h) **30–60m AFTER IOP starts falling!** · **If refractory or severe vomiting:** **Mannitol 20% IV** (**1–1.5 g/kg over 30–60m**; avoid HF/AKI!) · **Definitive:** urgent **bilateral Laser PI (LPI)**!",
        "duration": "Until IOP drops & urgent LPI",
        "egpNote": "2x Mannitol trap (20% not 10%; warm if crystals!); Isopto Carpine is 1–2% only in Egypt (only Ocucarpine 4% has 4%)."
      },
      {
        "drug": "3) Central Retinal Artery Occlusion (CRAO = Eye Stroke!): Rule Out GCA FIRST + Code Stroke (rx-47)",
        "dose": "**FIRST if age ≥ 50 (save fellow eye!):** **ESR + CRP + CBC** & ask jaw/temporal pain -> if **GCA** suspected give **Solu-Medrol 500–1,000mg IV OD x 3d STAT** before biopsy! · **Then Code Stroke (rx-47) STAT:** **CT + CTA head/neck** (**Actilyse < 4.5h is a stroke-center-only decision** after recent negative RCTs!).",
        "duration": "STAT Stroke / Ophtho emergency",
        "egpNote": "Fatal trap: Solu-Medrol 500mg / Globisolone are IV; NEVER inject IM-only Depo-Medrol 40mg/mL IV!"
      }
    ],
    "alternatives": [
      "If **Cidamex** contraindicated (sulfa allergy/severe CKD): add **Trusopt 2% (Dorzolamide)** or **Azopt 1%**; if **Topiramate**-induced (bilateral closure) -> stop STAT (**LPI alone won't fix it!**).",
      "**CRAO** predicts imminent cerebral stroke & MI (**rx-47**) -> complete **ECG, echo & carotid imaging** on Stroke Unit even if early fundus exam looks normal!"
    ],
    "neverDo": [
      "NEVER instill ANY mydriatic in **AACG** (**Tropicamide / Mydriacyl**, **Atropine** eye drops, or **Isopto Sterofrin** containing Phenylephrine!).",
      "NEVER give **Cusimolol 0.5%** in asthma/bradycardia, give **Pilocarpine** early before IOP falls, or use steroid drops in corneal/HSV ulcer (**rx-113**)!",
      "NEVER delay **CRAO Code Stroke (rx-47)** for ocular massage/paracentesis (unproven!), or wait for biopsy before **Solu-Medrol** in **GCA**!"
    ],
    "disposition": "AACG: urgent Ophtho for bilateral LPI after IOP control; CRAO: STAT Stroke Center transfer (rx-47) + Ophtho/Rheum for GCA.",
    "patientAdvice": [
      "Acute glaucoma needs bilateral laser to protect vision; sudden painless vision loss is an eye stroke needing immediate ER care."
    ],
    "redFlags": [
      "Severe eye pain, headache, vomiting, halos & rock-hard eye (not migraine!)",
      "Sudden painless monocular vision loss + RAPD (activate Code Stroke STAT!)",
      "Age ≥ 50 with jaw claudication, scalp pain, or high ESR/CRP (GCA — Solu-Medrol!)"
    ]
  },
  'rx-172': {
    "title": "Myasthenic Crisis & Guillain-Barré Syndrome (MG Crisis & GBS)",
    "complaint": "Myasthenic Crisis (MG): fatigable weakness, bulbar/respiratory failure, normal reflexes · GBS: ascending weakness, areflexia, BP/HR swings (normal SpO2 is a trap!)",
    "prescription": [
      {
        "drug": "1) Shared Airway Check (20/30/40 Rule) + Early Intubation & Lethal Paralytic Rules!",
        "dose": "**Normal SpO2 is a LETHAL trap!** Check q2–4h **20/30/40** (**FVC < 20**, **NIF weaker than -30**, **MEP < 40**), **single-breath count < 20**, or bulbar/cough failure -> **early RSI!** · **Airway:** **MG** cut **Esmeron ~50% (0.5–0.6 mg/kg)**; **GBS** **BAN Succinylcholine (Rotamethonium)** (hyper-K!) & use **Esmeron 1.2 mg/kg**!",
        "duration": "q2–4h checks & early STAT RSI",
        "egpNote": "Esmeron / Rocubromide 50mg/5mL (41 EGP) & Versasurge / Bridion exist in Egypt; titrate Propofol carefully in GBS!"
      },
      {
        "drug": "2) Myasthenic Crisis (MG): IVIG or PLEX + HOLD Mestinon Post-Intubation",
        "dose": "**STAT rescue:** **IVIG 0.4 g/kg/day IV x 5d** (**Octagam 5%** or **Privigen 10%**) **or PLEX (5 sessions)** · **Intubated:** **HOLD Mestinon (Pyridostigmine)** (**why?** cuts secretions/aspiration; resume at weaning!) · Treat triggers (**Cefaxone 2g IV / Augmentin**); no solo ER steroids (**steroid dip** — ICU only)!",
        "duration": "5d IVIG or 5 PLEX sessions",
        "egpNote": "2x Egypt IVIG trap: 5% (Octagam / Intraglobin F) is 2x volume of 10% (Privigen / Gamunex-C); NEVER give IM IV!"
      },
      {
        "drug": "3) Guillain-Barré Syndrome (GBS): IVIG or PLEX + ICU Autonomic Monitoring (NO Steroids!)",
        "dose": "**Diagnostic trap:** Week-1 **LP** may be **NORMAL** and NEVER excludes GBS! -> Start **IVIG 0.4 g/kg/day x 5d** **or PLEX** (never run PLEX right after IVIG — washes it out!) · **Mandatory ICU:** BP/HR autonomic lability + **Clexane 40mg SC OD** + **Gabapentin** for neuropathic pain — **NO steroids (ineffective!)**!",
        "duration": "5d IVIG or 5 PLEX sessions",
        "egpNote": "Full IVIG costs ~80–250K EGP (MOHP decree/ICU); university-hospital PLEX is equally effective and faster to access!"
      }
    ],
    "alternatives": [
      "**MG-BANNED drugs (top Egypt trigger!):** **Gentamicin / Amikin**, **Cipro / Tavanic**, **Azithromycin (Zithromax)**, **MgSO4 (rx-73)**, **Beta-blockers (Concor / Inderal)**, & sedatives unintubated!",
      "Severe **GBS** hypertensive swings: short-acting ICU agents only (**Brevibloc / Labipress IV**); NEVER inject **Depo-Medrol** IV (IM-only!) if steroids needed for MG."
    ],
    "neverDo": [
      "NEVER trust **early normal SpO2 or ABG** in MG or GBS (hypercapnia is pre-arrest!), and NEVER rule out **GBS** from a normal Week-1 LP!",
      "LETHAL BAN in **GBS**: NEVER give **Succinylcholine (Rotamethonium)** for RSI (hyper-K arrest!), and NEVER give **steroids** (ineffective & harmful!).",
      "BANNED in **MG**: **Gentamicin**, **Cipro**, **Azithromycin**, **MgSO4**, **Beta-blockers**, **Mestinon** while intubated, or **IM Gamma Globulin** IV!"
    ],
    "disposition": "Immediate ICU admission with telemetry and q2–4h FVC/NIF for all MG Crisis or GBS cases with prompt IVIG or PLEX.",
    "patientAdvice": [
      "MG patients must carry a banned-drug card, check before any antibiotic, and visit ER immediately for swallowing or breathing trouble."
    ],
    "redFlags": [
      "Single-breath count < 20, FVC < 20 mL/kg, NIF weaker than -30, or weak cough",
      "Neck-flexor weakness (head drop) or FVC drop > 30–50% over hours",
      "Wild BP swings, abrupt bradycardia on suctioning, or arrhythmias (GBS ICU!)"
    ]
  },
  'rx-173': {
    "title": "Severe Hypercalcemia Crisis & Acute Hypernatremia",
    "complaint": "Severe Hypercalcemia (≥ 14 or symptomatic): dehydration, vomiting, confusion, short QT · Hypernatremia (> 145, severe > 155): thirst, lethargy, seizures, DI",
    "prescription": [
      {
        "drug": "1) Severe Hypercalcemia: Normal Saline FIRST + Fast Calcitonin Bridge (First 48h)",
        "dose": "Correct for albumin (**+0.8x[4−Alb]**) or check **ionized Ca** + ECG · **FIRST:** **Normal Saline 0.9%** (**200–500 mL/hr** cautiously; UO **100–150 mL/hr** — **NO routine Lasix IV!**) · **SECOND (fast 4–6h):** **Miacalcic / Salmocalcin** **4 IU/kg SC/IM q12h** for **48h ONLY** (**why?** tachyphylaxis — pair with Zometa/Xgeva!).",
        "duration": "Continuous fluids + 48h Calcitonin",
        "egpNote": "2x Egypt injectable Calcitonin trap: 50 vs 100 IU/mL (Miacalcic / Salmocalcin SC/IM); nasal spray fails!"
      },
      {
        "drug": "2) Definitive Hypercalcemia Therapy: Zometa 4mg IV or Xgeva 120mg SC (CKD) + Steroids",
        "dose": "**Onset 2–4d:** **(A) Zometa 4mg IV** (or **Fresenius Kabi 4mg**, 360 EGP!) in 100mL NS over **≥ 15m** post-hydration (**avoid if CrCl < 35!**) · **(B) CKD (CrCl < 35) or refractory:** **Xgeva 120mg SC** (**watch severe hypocalcemia!**) · **(C) Lymphoma/sarcoid/Vit D:** **Solu-Cortef 100mg IV q8h** or **Solupred 40–60mg PO OD**!",
        "duration": "Definitive dose + Ca2+/K+/Mg checks",
        "egpNote": "Egypt traps (rx-129): Zometa 4mg oncology NOT Aclasta 5mg; Xgeva 120mg NOT Prolia 60mg (CKD hypocalcemia alert)!"
      },
      {
        "drug": "3) Acute Hypernatremia: Fix Shock FIRST -> Free Water (Cap ≤ 10 mEq/L/24h) + Minirin IV/SC for Central DI",
        "dose": "**Shock:** **Normal Saline 0.9%** first · **Stable:** Free Water Deficit (**TBWx[Na/140−1]**) via **PO/NG**, **Glucose 5% IV**, or **Sodium Chloride 0.45% IV** · **Cap (cerebral edema!):** chronic/unknown **≤ 10 mEq/L/24h (≤ 0.5/hr)** (acute < 24h to 1/hr) + **Na+ q2–4h** · **Central DI:** **Minirin 4mcg/mL** (**1–2mcg IV/SC q12–24h**).",
        "duration": "Gradual correction with q2–4h Na+",
        "egpNote": "Glucose 5% & NG water are universal in Egypt (plain Glucose 5% no KCl; plain 0.45% NaCl); Minirin 4mcg/mL exists!"
      }
    ],
    "alternatives": [
      "**Emergent Low-Ca Hemodialysis:** for life-threatening hypercalcemia (**> 18**, coma, arrhythmia, or HF/anuria intolerant of fluids); use **Lasix 20–40mg IV** ONLY if true volume overload develops!",
      "**Nephrogenic DI** (lithium, hypercalcemia, hypokalemia — unresponsive to **Minirin**): stop culprit, fix Ca2+/K+, and match ongoing free water losses."
    ],
    "neverDo": [
      "NEVER give routine **Lasix IV** in hypercalcemia (worsens dehydration & calcium!), **Ringer Lactate** (contains calcium!), or nasal **Calcitonin**!",
      "NEVER infuse **Zometa 4mg IV** fast (< 15m) or in **CrCl < 35**, mix up **Aclasta 5mg** / **Prolia 60mg**, or miss post-**Xgeva 120mg SC** hypocalcemia!",
      "NEVER drop **Na+ > 10 mEq/L/24h** in chronic/unknown hypernatremia (fatal cerebral edema!), start **Glucose 5%** in shock, or hang **Glucose 5% + KCl**!"
    ],
    "disposition": "Admit Medicine/ICU for ECG, q2–4h Na+/Ca2+/K+/Mg, and UO monitoring; consult Oncology/Endocrine/Nephrology for etiology or HD.",
    "patientAdvice": [
      "Stay well hydrated, keep regular calcium/sodium labs, and never take Vitamin D or calcium unsupervised — especially in cancer."
    ],
    "redFlags": [
      "Worsening confusion, coma, seizures, or cerebral edema from rapid sodium drop",
      "Calcium ≥ 14–18 with shortened QT, severe bradycardia, or anuria (STAT HD!)",
      "Severe hypocalcemic tetany post-Xgeva 120mg SC or abrupt hyponatremia post-Minirin"
    ]
  },
  'rx-174': {
    "title": "Myxedema Coma (ETJ 2026 & Egypt Enteral Protocol)",
    "complaint": "Hypothermia + bradycardia/hypotension + coma + hypoventilation/hypercapnia + hyponatremia/hypoglycemia (treat on suspicion — NEVER wait for TSH/FT4!)",
    "prescription": [
      {
        "drug": "1) Immediate ICU: Airway/Ventilation + Passive Blanket Rewarming + Baseline Labs FIRST",
        "dose": "**FIRST (never wait!):** draw **TSH + Free T4 + Random Cortisol**, glucose/Na+/VBG/ECG/cultures · **Airway:** early intubation for hypercapnia/coma (**avoid sedatives!**) · **Passive rewarming ONLY** (blankets/warm room — **why?** rapid warming causes vasodilation & lethal shock!) + cautious warm fluids + **Dextrose 25% IV** (**rx-26**).",
        "duration": "Continuous STAT ICU resuscitation",
        "egpNote": "TSH may be normal in central hypothyroidism; Noradrenaline response stays blunted until Solu-Cortef & LT4 are on board!"
      },
      {
        "drug": "2) Steroids FIRST (Mandatory Before Thyroxine!): Solu-Cortef 100mg IV STAT then q8h",
        "dose": "**FIRST (before or with thyroxine!):** **Solu-Cortef (Hydrocortisone) 100mg IV STAT** then **100mg IV q8h** (or **50mg IV q6h**) until adrenal insufficiency is excluded (**rx-86**) · **Why before thyroxine?** Thyroid hormone speeds cortisol clearance and precipitates **fatal acute adrenal crisis & shock**!",
        "duration": "Until adrenal insufficiency excluded",
        "egpNote": "5x Egypt trap: confirm Solu-Cortef 100mg vial (16 EGP), NOT Sigmacortin 500mg (5x dose — rx-86)!"
      },
      {
        "drug": "3) Egypt Reality (Levothyroxine IV = 0 & T3 = 0): Crushed NG Eltroxin / Euthyrox + Empiric Abx",
        "dose": "**Egypt reality:** **IV Levothyroxine & T3 unavailable in Egypt** -> crush **Eltroxin / Euthyrox** via **NG tube**: **300–500 mcg STAT** (**200–300 mcg** elderly/CAD on ECG!) then **75–100 mcg OD** (separate from feeds/iron/Ca!) · **Occult sepsis (no fever!):** start **Cefaxone 2g IV** or **Tazocin 4.5g IV** post-cultures!",
        "duration": "STAT load then daily OD maintenance",
        "egpNote": "Egypt NG options: Eltroxin / Euthyrox / Tyraxine / Equithera 100mcg; track response via Free T4, NOT early TSH!"
      }
    ],
    "alternatives": [
      "**Hyponatremia (rx-84):** **3% NaCl 100–150 mL** ONLY for seizures/severe coma; check **Na+ q4–6h** as **Solu-Cortef** can trigger rapid water diuresis exceeding the **6–8 mEq/L/24h** ODS cap!",
      "If severe ileus precludes NG absorption: aqueous rectal **Eltroxin / Euthyrox** enema is a temporary rescue; see **rx-168** if core hypothermia is < 32°C."
    ],
    "neverDo": [
      "NEVER give **Levothyroxine** before **Solu-Cortef 100mg IV** (adrenal crisis!), wait for **TSH/FT4**, or waste time hunting **IV LT4 / T3**!",
      "NEVER use **rapid active external rewarming** (vasodilation & shock!) or give **sedatives/opioids** to a hypercapnic patient without an airway!",
      "NEVER miss **occult infection** without fever, overcorrect **Na+ > 6–8 mEq/L/24h** (**ODS — rx-84**), or mix **Cefaxone 2g IV** with **Ringer (rx-78)**!"
    ],
    "disposition": "Immediate ICU admission with telemetry, mechanical ventilation readiness, q4–6h temp/glucose/Na+/VBG, and daily Free T4.",
    "patientAdvice": [
      "Take daily thyroid tablets on an empty stomach without stopping, and seek urgent care for infection, severe cold, or drowsiness."
    ],
    "redFlags": [
      "Worsening somnolence, hypoventilation, or rising CO2 on VBG (early intubation STAT!)",
      "Refractory hypotension, core temp < 34°C, or severe bradycardia/ischemia on ECG",
      "Severe hypoglycemia (rx-26) or hyponatremic seizures (rx-84)"
    ]
  },
  'rx-175': {
    "title": "Spontaneous Pneumothorax & Pleural Empyema (BTS 2023 / ERS 2024)",
    "complaint": "Non-tension PTX (tension in rx-88): sudden chest pain, dyspnea & reduced breath sounds · Empyema: fever, pleuritic pain & purulent/loculated effusion on US",
    "prescription": [
      {
        "drug": "1) Primary Spontaneous PTX (PSP — Healthy Lung): Treat Symptoms NOT Size! Observe or Aspirate",
        "dose": "**Exclude tension PTX first (rx-88)!** **Stable, mild symptoms:** conservative observation & repeat CXR regardless of size · **Symptomatic:** **Needle Aspiration** preferred first (plain **Lidocaine 1–2%**) -> if fails: **small-bore 8–14 Fr chest tube** to underwater seal (**NO routine early suction** — re-expansion edema!).",
        "duration": "Reassess & repeat CXR at 4h",
        "egpNote": "2x Egypt plain Lidocaine trap (Kahicaine 1% / Debocaine 2%): max 4.5 mg/kg (≤ 30mL of 1% or 15mL of 2% — rx-162)."
      },
      {
        "drug": "2) Secondary Spontaneous PTX (SSP — COPD / ILD): Admit + O2 88–92% + Small-Bore Chest Tube",
        "dose": "**Why higher risk?** Poor lung reserve & longer air leak -> **mandatory admission** + controlled O2 targeting **SpO2 88–92%** (hypercapnia risk!) + **small-bore 8–14 Fr chest tube** in triangle of safety to underwater seal (**NO initial ambulatory device** and **NO routine early suction** to avoid re-expansion edema!).",
        "duration": "Admit with daily air-leak checks",
        "egpNote": "NEVER clamp a bubbling chest tube (instant tension PTX!) — consider suction later ONLY if lung fails to re-expand."
      },
      {
        "drug": "3) Pleural Empyema: US-Guided Thoracentesis + Light Criteria + Small-Bore ≤ 14 Fr Drain STAT",
        "dose": "**US-guided tap FIRST:** send **pH via blood-gas analyzer**, protein/LDH (**Light criteria** classifies exudate), glucose, Gram stain & blood-culture bottles · **Insert ≤ 14 Fr small-bore drain STAT if:** **frank pus**, **pH ≤ 7.20**, positive Gram/culture, or **loculated collection** (**why?** antibiotics alone fail without drainage!).",
        "duration": "Continuous drainage + saline flushes"
      },
      {
        "drug": "4) STAT IV Antibiotics for Empyema + Egypt Reality (DNase = 0 -> Thoracic Surgery VATS in 24–48h!)",
        "dose": "**Community:** **Cefaxone 2g IV q24h + Flagyl 500mg IV q8h** (or **Unasyn 3g IV q6h** / 2x **Sulbin 1.5g**) · **Hospital:** **Tazocin 4.5g IV q6h** (or **Meronem 1g IV q8h**) **+ Vancomycin 15–20 mg/kg IV** · **Egypt reality (DNase = 0 in Egypt!):** if drainage fails -> **Thoracic Surgery (VATS) within 24–48h!**",
        "duration": "IV then oral step-down (2–6 weeks)",
        "egpNote": "Sulbin max vial is 1.5g (2 vials = 3g), NEVER plain Pipracil! Solo Actilyse without DNase does NOT replace VATS!"
      }
    ],
    "alternatives": [
      "Severe PCN allergy in empyema: **Dalacin C 600mg IV q8h** (or **Flagyl 500mg IV**) + **Levofloxacin 750mg IV / Meronem 1g IV**; unfit **SSP** leak -> **Autologous Blood Patch**.",
      "Post-PTX discharge: **quit smoking**, **NO air travel** until full CXR healing, and **NO scuba diving permanently** unless definitive pleurectomy!"
    ],
    "neverDo": [
      "NEVER apply **routine early suction** (re-expansion edema!), **clamp a bubbling drain**, use an **initial ambulatory device in SSP**, or blind O2 in COPD!",
      "NEVER treat **pus or pH ≤ 7.20** with abx alone, give **Gentamicin** in empyema (inactivated in pus!), or mix **Cefaxone 2g IV** with **Ringer (rx-78)**!",
      "NEVER delay **VATS** surgical referral hunting unavailable **DNase** in Egypt, or instill solo **Actilyse / Streptokinase** intrapleurally!"
    ],
    "disposition": "Mild stable PSP: discharge with CXR follow-up; SSP, drain, or empyema: Pulmonology admit with IV abx & early VATS consult.",
    "patientAdvice": [
      "Quit smoking now, avoid flying until CXR confirms full healing, avoid scuba diving permanently, and return STAT for sudden dyspnea."
    ],
    "redFlags": [
      "Severe dyspnea, shock, or distended neck veins (tension PTX — decompress STAT rx-88!)",
      "Violent cough & hypoxia after rapid drainage (re-expansion pulmonary edema!)",
      "Persistent fever/sepsis or undrained collection at 24–48h (urgent VATS consult!)"
    ]
  },
  'rx-176': {
    "title": "Serotonin Syndrome vs Neuroleptic Malignant Syndrome (SS vs NMS)",
    "complaint": "High fever + rigidity/tremor + altered mentation + autonomic instability (BP/HR/sweating) after psych meds, Tramadol, Averozolid, Primperan, or Levodopa withdrawal",
    "prescription": [
      {
        "drug": "1) Rapid Bedside Differentiation (SS vs NMS) + Stop Offending Agent STAT!",
        "dose": "**Serotonin Syndrome (SS — hours):** after **SSRI / Tramadol / Averozolid (Linezolid)** -> **clonus + hyperreflexia (legs > arms) + diarrhea** · **NMS (days):** after **Halonace / Neurazine / Primperan** or **Levodopa** stop -> **lead-pipe rigidity + hyporeflexia + markedly high CK** -> **stop culprit** (or **restart Levodopa**!).",
        "duration": "STAT bedside call & stop culprit",
        "egpNote": "Hunter criteria aid SS (overlap occurs); top Egypt hospital trigger: Averozolid (Linezolid) or Tramadol + SSRI!"
      },
      {
        "drug": "2) Shared Lifesaving Resuscitation: IV/IM Benzodiazepines + Active Cooling + Fluids + Esmeron RSI",
        "dose": "**Shared 1st-line (lifesaving!):** **Neuril / Valpam (Diazepam) 5–10mg IV** or **Dormicum 2–5mg IV/IM** q10–15min + **active external cooling STAT** (**Paracetamol fails!**) + **Normal Saline** for **rhabdo (rx-170)** · **Temp > 41°C:** **early intubation + Esmeron (Rocuronium)** (**LETHAL BAN on Succinylcholine!**).",
        "duration": "Continuous ICU resuscitation until afebrile",
        "egpNote": "3x Egypt Midazolam trap (Dormicum 5mg vs 15mg/3mL — rx-46); Lorazepam IV is unavailable in Egypt!"
      },
      {
        "drug": "3) Egypt-Realistic Adjuncts (NEVER Delay Resuscitation!): Triactin for SS vs Parlodel / PK-Merz IV for NMS",
        "dose": "**SS:** **Triactin 4mg (Cyproheptadine)** PO/NG (**12mg load** = 3 tabs/30mL syrup -> **2mg q2h**, max **32mg/d**; 0 IV!) · **NMS:** **Parlodel / Lactodel 2.5mg** PO/NG (**2.5–5mg q8h**) or **PK-Merz 200mg/500mL IV** (**Amantadine IV** in Egypt!) · **Egypt reality:** **Dantrium IV = 0** (oral **Dantrelax 25/50mg** only).",
        "duration": "Adjunct until resolved (NMS ≥ 10d)",
        "egpNote": "Egypt traps: NO Dantrelax Compound (hepatotoxic Paracetamol!) & NO vaginal Bromotemia instead of oral Parlodel!"
      }
    ],
    "alternatives": [
      "Check **CK, Cr, K+, Ca2+, LFTs, coags (DIC), VBG & ECG** for **rhabdomyolysis (rx-170)**; differentiate from **anticholinergic toxidrome (rx-166)** (dry skin & absent bowel sounds!).",
      "Refractory **NMS** or persistent catatonia: Psychiatry consult for **ECT**; taper **Parlodel** slowly after **≥ 10 days** post-resolution to prevent rebound NMS!"
    ],
    "neverDo": [
      "LETHAL BAN: NEVER give **Succinylcholine (Rotamethonium)** for RSI (hyper-K arrest!) or use **physical restraint without sedation** (**rx-149**).",
      "NEVER use **Cetal / Paracetamol** for fever (**rx-146**), and NEVER give **Neurazine / Halonace / Primperan** in **NMS** or **Parlodel** in **SS**!",
      "NEVER waste time seeking **Dantrium IV** (unavailable in Egypt!), give **Dantrelax Compound** (Paracetamol!), or delay cooling/benzos for **Triactin**!"
    ],
    "disposition": "Admit ICU with continuous cardiac & core temperature monitoring, q6–12h CK/K+/renal panels, and Toxicology/Psychiatry input.",
    "patientAdvice": [
      "Never combine Tramadol or Linezolid with antidepressants, and never stop Parkinson medications abruptly without a physician."
    ],
    "redFlags": [
      "Core temp > 41°C or severe rigidity impairing ventilation (early Esmeron RSI STAT!)",
      "Surging CK, tea-colored urine, hyperkalemia, or acute kidney injury (rx-170 / rx-43)",
      "Wild BP/HR swings, seizures, coma, or coagulopathy/bleeding (DIC)"
    ]
  },
  'rx-177': {
    "title": "Foreign Body Ingestion & Esophageal Food Impaction (ESGE / ESPGHAN)",
    "complaint": "Dysphagia/food impaction with drooling (inability to swallow saliva!) or ingestion of button battery, sharp object, multiple magnets, or illicit drug packets",
    "prescription": [
      {
        "drug": "1) Clear Endoscopy Timing (EGD): Emergent < 2–6h vs Urgent < 24h (ESGE / ESPGHAN)",
        "dose": "**Emergent (< 2h, max 6h):** **complete esophageal obstruction** (drooling/unable to swallow saliva!), **esophageal button battery**, or **sharp esophageal FB** · **Urgent (< 24h):** noncomplete food bolus, blunt esophageal FB, gastric sharp FB, **multiple magnets** (bowel fistula!), or object **> 2.5 cm wide or > 6 cm long**!",
        "duration": "STAT endoscopy timing triage",
        "egpNote": "Airway/anesthesia backup for children, proximal objects & complete obstruction; NEVER delay battery EGD for fasting!"
      },
      {
        "drug": "2) Correct Imaging (Battery vs Coin + Noncontrast CT) — BAN Oral Contrast Pre-EGD!",
        "dose": "**AP & lateral neck/chest/abdomen X-ray:** battery shows **Double-Halo** & **Step-Off** vs coin — **presume battery if unsure!** · **Noncontrast CT:** perforation/mediastinitis, radiolucent fish/chicken bones, or delayed battery **> 12h** (aortoesophageal fistula!) · **NO oral Barium / Gastrografin pre-EGD** (aspiration & blinds scope!).",
        "duration": "Rapid imaging without delaying EGD"
      },
      {
        "drug": "3) Honey for Child > 12mo Battery (rx-81) + Optional GlucaGen + Post-EGD EoE Biopsy & PPI",
        "dose": "**Child > 12mo** battery **≤ 12h** able to swallow: **Honey 10 mL PO q10min up to 6 doses** (**BANNED < 12mo — Botulism!**) · **Stable noncomplete food bolus:** **GlucaGen 1mg IV** weak & causes vomiting (**10.6%** — **NEVER delay EGD!**) · **Post-EGD:** **EoE biopsy (up to 46%!)** & **Controloc / Nexium 40mg PO OD** if injury/EoE.",
        "duration": "STAT bridge + 8w PPI only if needed",
        "egpNote": "GlucaGen 1mg/mL costs 323 EGP in Egypt & matched placebo in RCTs; skip routine PPI without injury/GERD/EoE!"
      },
      {
        "drug": "4) Illicit Drug Packets (Body-Packers vs Body-Stuffers): Fortrans if Stable, Surgery if Rupture!",
        "dose": "**Asymptomatic Body-Packers:** monitored admission + **Fortrans (Macrogol — rx-163)** whole-bowel irrigation until packets clear (**NEVER attempt endoscopy — packet rupture risk!**) · **Any toxicity (cocaine/opioid), obstruction, rupture, or symptomatic Body-Stuffer:** **toxidrome resuscitation + immediate surgery STAT!**",
        "duration": "Admit until clearance or emergent OR",
        "egpNote": "Fortrans (66 EGP) for stable packers only (no obstruction/perforation); call Tox/Surgery early for Body-Stuffers!"
      }
    ],
    "alternatives": [
      "Asymptomatic coin or blunt object **< 2.5 x 6 cm** already in stomach: safe outpatient stool watch & weekly X-ray; return if retained > 3–4 weeks or symptoms develop.",
      "Uncomplicated removal tolerating liquids with no chest pain/fever: discharge with GI follow-up (**EoE biopsy** results or stricture dilation)."
    ],
    "neverDo": [
      "NEVER use **meat tenderizer/papain** (perforates esophagus!), **cola/soda**, **Buscopan**, **blind pushing**, **emesis**, or **blind finger sweeps**!",
      "NEVER give **honey to infants < 12 months** (**Botulism — rx-81**), or delay endoscopy for **GlucaGen 1mg IV** or **oral Barium / Gastrografin contrast**!",
      "NEVER retrieve **drug packets (Body-Packers)** endoscopically (fatal rupture!), or rely on **Fortrans** when toxicity or obstruction is present!"
    ],
    "disposition": "GI Endoscopy/ENT per timing (< 2h or < 24h); admit mucosal injury, batteries, multiple magnets, and drug-packet ingestions.",
    "patientAdvice": [
      "Keep batteries and magnets away from children, and return STAT post-endoscopy for chest/belly pain, fever, or vomiting blood."
    ],
    "redFlags": [
      "Drooling, inability to swallow saliva, choking, or dyspnea (emergent < 2h EGD STAT!)",
      "Severe chest/back pain, fever, or subcutaneous emphysema (esophageal perforation!)",
      "Hematemesis after delayed battery (aortoesophageal fistula!) or toxic Body-Packer"
    ]
  },
};
