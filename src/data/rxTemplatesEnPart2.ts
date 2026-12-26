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
    "title": "Adult Hyperosmolar Hyperglycemic State (HHS — ADA/EASD/JBDS 2024)",
    "complaint": "ADA/EASD/JBDS 2024 criteria: plasma glucose ≥ 600 mg/dL (33.3 mmol/L) + effective osmolality > 300 mOsm/kg (2xNa + Glucose/18) or total > 320 mOsm/kg + beta-hydroxybutyrate < 3.0 mmol/L (or urine ketones < 2+) + no significant acidosis (pH ≥ 7.30 & HCO3 ≥ 15 mmol/L) — altered mental status is NO LONGER required for diagnosis! Severe dehydration; hunt precipitants STAT",
    "prescription": [
      {
        "drug": "1) IV Fluid Resuscitation FIRST Before Insulin: Normal Saline 0.9% or Balanced Crystalloid (Ringer Lactate)",
        "dose": "Start STAT at **500–1,000 mL/hr for the first 2–4 hr** in adults without cardiac/renal compromise (replace estimated deficit over **24–48 hr**; JBDS: ~50% in first 8–12 hr, remainder over 12–24 hr) · **Older adults / HF / ESKD:** cautious small boluses (**~250 mL**) with frequent reassessment of BP, lungs, oxygenation, and urine output · **When to use 0.45% NaCl?** NEVER solely for expected initial Na+ rise as glucose drops — appropriate **ONLY** when osmolality is not declining despite adequate positive fluid balance and insulin · **Add Dextrose 5% or 10%:** once glucose approaches **< 250 mg/dL** (**< 14 mmol/L** JBDS) to continue insulin until hyperosmolality resolves without hypoglycemia!",
        "duration": "Continuous 24–48 hr guided by osmolality",
        "egpNote": "Egypt market: Sodium Chloride 0.9%, Ringer Lactate, Sodium Chloride 0.45% (El Nasr / Otsuka / Ultimate / Mottahedoon 500mL), and Glucose 5%/10% are registered — NEVER use 0.18% NaCl or D4.3%!"
      },
      {
        "drug": "2) Potassium Before Insulin (K+ < 3.5 Hold Rule!) + Corrected Sodium (rx-84)",
        "dose": "Check K+, Na+, Urea/Cr, VBG, beta-OHB, CBC, and ECG before insulin: **If K+ < 3.5 mmol/L:** **HOLD insulin completely** and replace KCl with cardiac monitoring until K+ ≥ 3.5 (peripheral max **≤ 10 mEq/hr**!) · **If K+ 3.5–5.0:** add **20–30 mmol/L** to IV fluids after confirming urine output (goal **4.0–5.0 mmol/L**) · **If K+ > 5.0:** hold K+ and recheck **q2–4h** (if hyperkalemic with ECG changes treat STAT — **rx-43**!) · **Corrected Na+ (rx-84):** add **+1.6 mEq/L** per 100 mg/dL glucose > 100, and **+2.4 mEq/L** when glucose **> 400 mg/dL**!",
        "duration": "With IV fluids; recheck q2–4h",
        "egpNote": "4 Egyptian KCl ampoule strengths (matching rx-44 & rx-112): 15% 5mL (= 10 mEq), 15% 10mL (= 20 mEq), 1.5% Otsuka 25mL (= 5 mEq), 3% Otsuka 25mL (= 10 mEq) — NEVER IV push and avoid premixed KCl+D5% bags while hyperglycemic (use NS or KCl 0.3% IV + NS)!"
      },
      {
        "drug": "3) Delayed Half-DKA-Dose IV Regular Insulin: Actrapid / Insuman Rapid / Insulinagypt R (0.05 U/kg/hr)",
        "dose": "In **pure HHS** (no significant ketonemia/acidosis): **delay insulin until after initial fluid resuscitation**, starting once glucose stops falling adequately with fluids alone or osmolality plateaus, at a fixed rate of **0.05 U/kg/hr IV with NO bolus** (Egypt prep: **50 U Actrapid in 50 mL NS = 1 U/mL**; e.g., 70 kg = **3.5 mL/hr**!) · Once glucose reaches **~250 mg/dL**, add Dextrose and **maintain ~0.05 U/kg/hr** titrated to osmolality & glucose trajectory · **Safe correction limits:** glucose fall **≤ 90–120 mg/dL/hr**, Na+ fall **≤ 10 mmol/L in 24 hr**, and osmolality fall **≤ 3 mOsm/kg/hr** (3–8 max JBDS; 2024 consensus favors ≤ 3!).",
        "duration": "Until HHS resolution criteria met",
        "egpNote": "Egypt market: Actrapid HM 100 IU/mL, Insuman Rapid 100 IU/mL, Insulinagypt R 100 IU/mL, or Human Insulin R Vacsera-Bioton — verify 0.05 U/kg/hr (NOT 0.1!) in pure HHS!"
      },
      {
        "drug": "4) Mandatory VTE Prophylaxis: Clexane 40mg SC OD + Precipitant Workup",
        "dose": "Severe hyperosmolarity carries extreme DVT/PE and arterial thrombosis risk → start **prophylactic LMWH (Clexane / Lowparin / Exapine 40mg/0.4mL SC OD)** unless therapeutic anticoagulation is indicated or bleeding contraindication exists (use mechanical prophylaxis if bleeding; if **CrCl < 30:** **UFH 5,000 IU SC q8–12h**) + aggressively investigate and treat precipitants (**infection/pneumonia/UTI, MI rx-41, stroke, drugs, thrombosis**).",
        "duration": "Throughout hospital stay",
        "egpNote": "5x Egypt trap if UFH needed for CrCl < 30: Heparin vial (Leo/Nile/CID) = 5,000 IU/mL x 5mL (25,000 IU/vial!), and Cal-Heparine 5,000 IU is SC ONLY!"
      }
    ],
    "alternatives": [
      "**Mixed DKA/HHS:** If significant ketonemia (**beta-OHB ≥ 3.0 mmol/L**) or acidosis (**pH < 7.30 or HCO3 < 15**), mortality is higher → manage per **Adult DKA protocol (rx-44)** with earlier IV insulin at **0.1 U/kg/hr** once K+ ≥ 3.5! (For pediatrics see **rx-94**.)",
      "**Resolution & SC Transition (ADA/EASD/JBDS 2024):** effective/total osmolality **< 300 mOsm/kg** + restored volume with **UOP ≥ 0.5 mL/kg/hr** + baseline mental status + **glucose < 15 mmol/L (270 mg/dL)** → transition to **SC basal-bolus** with **2–4 hr basal overlap** before stopping IV insulin!",
      "**Phosphate:** Routine replacement is NOT recommended; reserve for clinically significant severe hypophosphatemia (**< 1.0 mg/dL** with respiratory/cardiac/muscle weakness — 0 K-Phos SKUs in Egypt; only **Glycophos** in selected tertiary ICUs)."
    ],
    "neverDo": [
      "NEVER reflexively start **0.1 U/kg/hr** insulin or start insulin before fluids in pure HHS (precipitous osmolality drop triggers **vascular collapse and Cerebral Edema!**).",
      "NEVER start insulin if **K+ < 3.5 mmol/L**, NEVER give KCl IV push, NEVER exceed **10 mEq/hr peripherally**, and confirm urine output first!",
      "NEVER switch to **0.45% NaCl** solely for expected initial Na+ rise (calculate corrected Na+ **rx-84** and track osmolality!), and NEVER stop insulin solely because glucose hits **250 mg/dL** (add dextrose until hyperosmolality resolves!).",
      "NEVER allow rapid drops in glucose (**> 90–120 mg/dL/hr**), Na+ (**> 10 mmol/L/24 hr**), or osmolality (**> 3 mOsm/kg/hr**); NEVER give routine **NaHCO3** or unmonitored fluid loads in HF/ESKD/frailty; and NEVER omit precipitant workup (infection, MI, stroke) or VTE prophylaxis (LMWH)!"
    ],
    "disposition": "Immediate ICU / HDU admission with hourly bedside glucose, electrolytes/Cr/VBG/osmolality q2–4h, strict fluid balance and urine output monitoring, and precipitant treatment.",
    "patientAdvice": [
      "Follow Sick Day Rules: monitor blood glucose frequently during any illness, fever, or vomiting, maintain hydration, and contact a clinician early before severe hyperglycemia develops.",
      "Post-discharge: review diabetes regimen with Internal Medicine/Endocrinology and watch for leg swelling or dyspnea."
    ],
    "redFlags": [
      "Worsening mentation, seizures, severe headache, or bradycardia during correction (suspected Cerebral Edema or overly rapid osmolality drop!)",
      "K+ < 3.5 mmol/L, oliguria/anuria, or pulmonary edema during fluid resuscitation",
      "Chest pain or ECG changes (concomitant MI — rx-41), focal weakness (stroke), or leg swelling/dyspnea (DVT/PE)",
      "Rising beta-OHB ≥ 3.0 mmol/L or falling pH < 7.30 (Mixed DKA/HHS — switch to rx-44 protocol!)"
    ]
  },

  'rx-152': {
    "title": "Acute Aortic Dissection (ACC/AHA 2022 & ESC 2024)",
    "complaint": "Abrupt severe tearing/ripping migrating chest, back, or abdominal pain, syncope/shock, limb pulse or BP differential, new neurological deficit, or new diastolic AR murmur (normal CXR or nondiagnostic ECG does NOT exclude dissection!)",
    "prescription": [
      {
        "drug": "1) Monitoring + Arterial Line + IV Opioid Analgesia (Morphine / Fentanyl) + Emergent Imaging (CTA vs Bedside TEE)",
        "dose": "2 large-bore IVs + bilateral arm BP + **mandatory Arterial Line** + immediate IV opioid analgesia to blunt sympathetic surge: **Morphine 2–10 mg/70 kg IV** over 3–5 min (start **2–4mg** titrated — **2x Egypt trap: 10mg/mL vs 20mg/mL!**) or **Fentanyl 25–50 mcg IV** (Fentanyl-Hameln 100mcg/2mL) · **Imaging:** stable patient → **CTA Chest + Abdomen + Pelvis** STAT; unstable or CTA unavailable → **Bedside TEE** preferred (TTE detects tamponade/AR/LV dysfunction, but **negative TTE does NOT exclude dissection!**) + type & cross-match and call Cardiothoracic Surgery STAT!",
        "duration": "Immediate within minutes STAT",
        "egpNote": "2x Egypt trap: Morphine amps come in BOTH 10mg/mL and 20mg/mL — double-check concentration before drawing! Never delay workup for normal CXR."
      },
      {
        "drug": "2) Mandatory Anti-Impulse Step 1: IV Beta-Blocker FIRST to HR ≤ 60 bpm Before Any Vasodilator!",
        "dose": "Control **HR ≤ 60 bpm** (ESC 2024; 60–80 ACC/AHA) FIRST to cut dP/dt shear stress: **(A) Labetalol IV (practical Egypt ER 1st-line — Labipress 5mg/mL IV or Rotalabtal 5mg/mL IV!):** **20mg IV** over 2 min then **40–80mg q10min** (or **1–2 mg/min** infusion; **max 300mg cumulative!**) · **(B) Esmolol IV (Brevibloc Premixed 10mg/mL 250mL bag in cardiac centers):** **0.5–1 mg/kg IV** load over 1 min (0.05–0.1 mL/kg from bag!) then **50–300 mcg/kg/min** · **(C) Practical Egypt alternative:** **Metoprolol IV (Metopronad 5mg/5mL):** **5mg slow IV q5min x 3** · **Beta-blocker contraindications:** bradycardia, advanced AV block, cardiogenic shock, overt HF, or severe asthma!",
        "duration": "Continuous until OR or ICU stabilization",
        "egpNote": "Critical Egypt traps (matching rx-89): (1) Trandate is ORAL 200mg ONLY (0 IV!) — registered IV vials are Labipress 5mg/mL IV & Rotalabtal 5mg/mL IV! (2) Brevibloc is a 250mL Premixed bag ONLY (~1,134 EGP, no 10mL bolus amps)! (3) Betaloc/Lopresor are oral ONLY — sole IV brand is Metopronad 5mg/5mL!"
      },
      {
        "drug": "3) Anti-Impulse Step 2 (ONLY After HR ≤ 60): SBP < 120 Within ~20 min via Nitroglycerin IV or Nitroprusside (ICU)",
        "dose": "**ONLY AFTER HR ≤ 60 bpm** and **SBP remains ≥ 120 mmHg:** lower to **SBP < 120 mmHg within ~20 min** (AHA/ACC 2025) or lowest preserving end-organ perfusion (slightly higher tolerated in malperfusion!) using actual Egypt-registered IV agents: **(A) Nitroglycerin IV (Tridil 50mg/10mL or Nitroprinz / Nitronal 50mg/50mL):** start **10–20 mcg/min** and titrate · **(B) Sodium Nitroprusside IV (Nipruss 60mg / Nitriate 50mg — ICU ONLY, wrap tubing from light, watch cyanide toxicity):** **0.25–0.5 mcg/kg/min** titrated · **Egypt note:** US guideline drugs **Nicardipine IV** and **Clevidipine IV** are **UNREGISTERED IV in Egypt (0)!**",
        "duration": "Within 20 min then continuous ICU titration",
        "egpNote": "5x Egypt trap (matching rx-89): Tridil 50mg/10mL (= 5mg/mL) vs Nitroprinz / Nitronal 50mg/50mL (= 1mg/mL)! Nicardipine is oral caps only in Egypt (Pelcard SR 50mg) and Clevidipine is 0!"
      },
      {
        "drug": "4) Definitive Surgical Pathway by Stanford Classification (Type A Immediate OR · Type B by Complications)",
        "dose": "**Stanford Type A (any ascending aorta involvement):** **Immediate Cardiothoracic Surgery / urgent open repair** — medical therapy is ONLY a bridge to OR! · **Uncomplicated Type B:** **ICU** + optimal medical therapy + serial imaging/exams + early vascular surgery involvement (emergent TEVAR is NOT default) · **Complicated Type B** (rupture, organ malperfusion, rapid expansion, refractory pain/HTN): **urgent TEVAR** (or open repair if anatomy unsuitable).",
        "duration": "Immediate Surgery / Vascular activation"
      }
    ],
    "alternatives": [
      "If beta-blockers are strictly contraindicated (severe asthma/bronchospasm) and **LVEF > 40%**: use **Verapamil IV (Isoptin 5mg/2mL or Izoptomil 2.5mg/mL)** for rate control — **Diltiazem IV is UNREGISTERED in Egypt (0 — matching rx-45)!**",
      "If Type A dissection presents with **Cardiac Tamponade (rx-154):** immediate surgical repair is definitive; avoid needle pericardiocentesis except as a last-resort minimal-volume tap in imminent arrest because sudden BP surges worsen rupture!"
    ],
    "neverDo": [
      "NEVER give a **pure vasodilator BEFORE beta-blockade** (Nitroglycerin IV or Nitroprusside IV — or Nicardipine/Clevidipine internationally) and NEVER give **Hydralazine** (unpredictable vasodilation triggers reflex tachycardia, increases dP/dt shear, and ruptures the aorta!).",
      "NEVER give **empiric anticoagulation (Heparin / LMWH — see rx-97!) or thrombolysis** before excluding aortic dissection (instant fatal hemorrhage!), and avoid therapeutic anticoagulation in confirmed dissection unless compelling multidisciplinary indication.",
      "NEVER place an **IABP** in acute severe aortic regurgitation (**Acute Severe AR**), and NEVER give **NSAIDs** (worsen HTN and renal injury!).",
      "NEVER exclude aortic dissection based on a **normal CXR**, **normal/ACS-like ECG**, or **negative TTE**!"
    ],
    "disposition": "Stanford Type A: immediate Cardiothoracic OR transfer; Stanford Type B: immediate ICU admission with Arterial Line and urgent Vascular Surgery consult (emergent TEVAR for Complicated Type B).",
    "patientAdvice": [
      "After repair or stabilized Type B dissection: strict lifelong BP and HR control, avoid heavy lifting or isometric straining, and attend scheduled serial CTA/MRA surveillance."
    ],
    "redFlags": [
      "Hypotension, syncope, or elevated JVP (aortic rupture or cardiac tamponade — rx-154!)",
      "Limb BP differential, pulseless/cold limb (limb malperfusion — rx-97!), or stroke/paraplegia (spinal cord ischemia)",
      "New diastolic murmur with acute pulmonary edema (acute severe AR) or myocardial infarction (MI)",
      "Severe abdominal pain or anuria (mesenteric/renal malperfusion) or refractory pain/hypertension"
    ]
  },

  'rx-153': {
    "title": "Adult VT with a Pulse & Torsades de Pointes (AHA/ERC 2025)",
    "complaint": "Wide-complex tachycardia (QRS ≥ 120 ms) with palpable pulse — assume VT until proven otherwise! Immediately triage into unstable, stable monomorphic, or polymorphic / Torsades de Pointes",
    "prescription": [
      {
        "drug": "1) Unstable VT or Sustained Polymorphic VT / TdP: Immediate Shock STAT (Synchronized Monomorphic · Unsynchronized Polymorphic!)",
        "dose": "**Instability signs:** hypotension/shock (AHA **SBP < 80** · ERC/ESC **SBP < 90** w/ poor perfusion), altered mentation/syncope, ischemic chest pain, or acute HF/pulmonary edema · **(A) Unstable Monomorphic VT with pulse:** immediate **Synchronized Cardioversion 120–150 J** with stepwise escalation (brief sedation if conscious without delaying shock! If refractory: **Amiodarone 300mg IV over 10–20 min**, then repeat cardioversion — ERC 2025) · **(B) Sustained Polymorphic VT or Torsades de Pointes:** treated as **UNSTABLE regardless of apparent BP** → immediate **UNSYNCHRONIZED max-energy defibrillation (200J Biphasic)** since sync fails on changing QRS morphology — **NEVER delay shock to mix MgSO4!**",
        "duration": "Immediate electrical rescue STAT",
        "egpNote": "3x Egypt sedation trap (matching rx-46): Midazolam comes in BOTH 5mg/mL and 15mg/3mL — never delay shock for sedation in unstable patients! If pulseless, start ACLS STAT (rx-77)."
      },
      {
        "drug": "2) Stable Monomorphic VT: Amiodarone IV or Plain Lidocaine IV (Procainamide IV & Sotalol IV = 0 in Egypt!)",
        "dose": "**NEVER combine multiple antiarrhythmics!** Pick one agent (or sedated elective synchronized cardioversion): **(A) Amiodarone IV (practical Egypt 1st-line — Cardiomep / Amiron / Cardionorm / Ronecard / Farcodarone 150mg/3mL):** **150mg IV in 100mL D5W over 10 min** (repeat PRN) → **1 mg/min x 6 hr** → **0.5 mg/min x 18 hr** · **(B) Plain Lidocaine IV (useful in acute ischemia or QT prolongation!):** **1–1.5 mg/kg IV** bolus, then **0.5–0.75 mg/kg PRN** (max 3 mg/kg), maintenance **1–4 mg/min** · **Global note:** **Procainamide IV** (10–15 mg/kg over 20 min) and **Sotalol IV** (100mg) cited in AHA/ERC are **UNREGISTERED IV in Egypt (0)!**",
        "duration": "First 24 hr on CCU telemetry",
        "egpNote": "Fatal Egypt traps (matching rx-45 & rx-77): (1) Cordarone is ORAL 200mg ONLY (registered IV = Cardiomep / Amiron / Cardionorm / Ronecard 150mg/3mL or Farcodarone 50mg/mL)! (2) Use PLAIN Lidocaine ONLY (Pharco B / Otsuka / Kahicaine / Debocaine) — NEVER Lidocaine + Epinephrine amps!"
      },
      {
        "drug": "3) Torsades de Pointes (Long-QT TdP): MgSO4 10% IV (2g Even If Mg Normal!) + K+ > 4.0 + Overdrive Pacing / Isoproterenol",
        "dose": "**(A) Magnesium (NEVER delay shock in sustained TdP!):** **Magnesium Sulfate 10% (2g = 20 mL = two EIPICO 10mL amps)** IV/IO over **1–2 min** in emergency or **10 min** if stable (repeatable once — **give EVEN IF serum Mg is normal!**) · **(B) Fix triggers:** stop all QT-prolonging drugs, optimize **K+ > 4.0 mmol/L** (> 4.5 ESC — see **rx-112**!) and Mg2+ · **(C) Recurrent pause-dependent TdP:** **Temporary Overdrive Pacing** is preferred; or **Isoproterenol IV ~5 mcg/min** titrated for **ACQUIRED long-QT TdP with bradycardia/pauses ONLY** (**CONTRAINDICATED in Congenital LQTS or ischemia!**).",
        "duration": "Emergent STAT & CCU monitoring",
        "egpNote": "4 Egyptian MgSO4 10% strengths (0 of 50% in Egypt — matching rx-73 & rx-112!): EIPICO 10% 10mL (= 1g; 2g = 2 amps!) vs Otsuka 10% 25mL (= 2.5g — 2 amps = 5g overdose!) vs Magnisol 0.5g/5mL vs Diasporal Forte 640mg! Sole Isoproterenol SKU (0.2mg/mL) is cardiac-ICU only — Overdrive Pacing is practical Egypt backup!"
      },
      {
        "drug": "4) Adenosine IV Trial (Adenocor / Caden 6mg/2mL ONLY) — One Strict Condition ONLY!",
        "dose": "**Adenosine 6mg → 12mg rapid IV push + 20mL flush** is permitted **ONLY** for **stable, regular, monomorphic WCT** when **SVT with aberrancy** is genuinely plausible (see **rx-45**) — **NEVER in irregular, polymorphic, unstable WCT, or suspected pre-excited AF (WPW)!**",
        "duration": "Under continuous ECG monitoring",
        "egpNote": "Fatal Egypt trap (matching rx-45): Adenocor / Caden 6mg/2mL ONLY — NEVER inject IM Adenosin Forte or Epinosine B Forte (ATP + B12) IV!"
      }
    ],
    "alternatives": [
      "In **Normal-QT Polymorphic VT:** most commonly **acute coronary ischemia / STEMI (rx-41)** → unsynchronized defib if sustained + **urgent PCI evaluation** + beta-blocker (if tolerated) or **plain Lidocaine IV** (or Amiodarone IV) + K+/Mg2+ optimization.",
      "In **Congenital Long-QT Syndrome** with recurrent TdP: **beta-blockers + MgSO4 10% + K+ > 4.0 + Overdrive Pacing** — strictly AVOID Isoproterenol!"
    ],
    "neverDo": [
      "NEVER give **Verapamil (Isoptin)** or **Diltiazem** in undifferentiated wide-complex tachycardia (severe hypotension, collapse, and deterioration to VF!).",
      "NEVER give **Amiodarone IV, Sotalol, or Procainamide** in **acquired long-QT Torsades de Pointes** (prolongs QT further and fuels TdP storm!), and NEVER give **Isoproterenol** in **Congenital LQTS** or acute ischemia!",
      "NEVER delay **unsynchronized defibrillation** in sustained polymorphic VT / TdP to prepare MgSO4 or attempt sync, and NEVER stack multiple antiarrhythmics in stable monomorphic VT!",
      "NEVER give **Adenosine** in irregular, polymorphic, unstable, or suspected **pre-excited AF (WPW)**, and NEVER inject **Lidocaine + Epinephrine**, **MgSO4 50%**, or **IM Adenosin Forte** IV!"
    ],
    "disposition": "Immediate CCU / ICU admission for all VT and Torsades with continuous telemetry, electrolyte repletion, echo, and urgent Cardiology/PCI (if ischemic) or Electrophysiology (EP / ICD) consult.",
    "patientAdvice": [
      "Strictly avoid QT-prolonging medications (certain macrolides/fluoroquinolones, antiemetics, antipsychotics), maintain regular K+/Mg2+ checks, and follow up closely with Electrophysiology."
    ],
    "redFlags": [
      "Loss of pulse or unresponsiveness (switch immediately to ACLS — rx-77!)",
      "Electrical Storm (≥ 3 VT/VF episodes within 24 hr — emergent CCU/EP!)",
      "Chest pain or STEMI ECG changes (acute ischemia requiring emergent PCI — rx-41!)",
      "Hypotension (SBP < 90/80), pulmonary edema, or QTc > 500 ms with recurrent TdP"
    ]
  },

  'rx-154': {
    "title": "Acute Pericarditis & Cardiac Tamponade (ACC 2025 / ESC)",
    "complaint": "Acute Pericarditis (≥ 2 of 4: pleuritic/positional chest pain better leaning forward, pericardial friction rub, diffuse concave ST elevation + PR depression with reciprocal PR elevation in aVR, new/worsening effusion) · Tamponade: Beck triad (hypotension, elevated JVP, muffled heart sounds — often incomplete!), pulsus paradoxus, tachycardia, narrow pulse pressure, shock",
    "prescription": [
      {
        "drug": "1) Cardiac Tamponade (Fatal Emergency!): Bedside Echo + Urgent Pericardiocentesis",
        "dose": "**Bedside Echo findings:** RA systolic collapse, RV early-diastolic collapse, dilated non-collapsible IVC, respiratory inflow variation, swinging heart (**hemodynamic diagnosis: rapid blood accumulation causes tamponade even with small effusion!**) · **Definitive therapy:** **urgent echo/fluoro-guided Pericardiocentesis** using plain Lidocaine 1–2% local anesthesia · **Surgical drainage mandatory for:** aortic dissection (**rx-152**), penetrating trauma, purulent infection, clotted hemopericardium, or loculated/malignant effusion · **Temporary bridge ONLY:** cautious **Normal Saline 0.9% bolus (250–500 mL ONLY!)** if hypotensive without pulmonary edema (vasopressors as bridge ONLY!).",
        "duration": "Emergent lifesaving STAT",
        "egpNote": "Egypt trap: use PLAIN Lidocaine 1–2% for local infiltration (NEVER Lidocaine + Epinephrine), and remember Tamponade is a core 5Ts cause of PEA arrest (rx-77)!"
      },
      {
        "drug": "2) Low-Risk Acute Pericarditis (After Excluding STEMI & High-Risk Features): Mandatory Colchicine x 3 Months (ICAP / ACC 2025)",
        "dose": "Mandatory adjunct with NSAID/Aspirin (**ICAP trial** cut recurrence from **37.5% to 16.7%**): **≤ 70 kg:** **0.5mg PO OD** · **> 70 kg:** **0.5mg PO BID** for **3 full months (NO taper!)** — **contraindicated in CrCl < 15 mL/min, severe hepatic impairment, or fatal CYP3A4/P-gp interactions (Clarithromycin, Cyclosporine — see rx-21!)**.",
        "duration": "3 full months (no taper)",
        "egpNote": "3-strength & combo Egypt trap (matching rx-21!): verify 0.5mg tabs (Colchicine El Nasr 500mcg / Colmediten / Gouryst) or 0.6mg (Colchiopo 0.6mg) — NOT 1mg (Colchiopo 1mg)! NEVER use Inflacolch (+ Dicycloverine), Goutyless, or Uricol/Urosolvine sachets!"
      },
      {
        "drug": "3) High-Dose Anti-Inflammatory NSAID or Aspirin + Mandatory PPI (Controloc 40mg / Omeprazole 20mg PO) — CRP-Guided Taper!",
        "dose": "Choose ONE until symptom resolution & **CRP normalization** (typically 1–2 wk), then taper: **(A) Ibuprofen (Brufen / Profinal / Alphafen 600–800mg):** **600–800mg PO q8h** → taper by **200–400mg q1–2wk** (**avoid post-MI, advanced CKD, HF, active GI bleed, or pregnancy > 20 wk!**) · **(B) or Aspirin (preferred post-MI / CAD — rx-41!):** **750–1000mg PO q8h** → taper by **250–500mg q1–2wk** · **+ Mandatory PPI gastroprotection:** **Omeprazole 20mg PO** or **Pantoprazole 40mg (Controloc 40mg / Zurcal 40mg / Peptoloc 40mg) PO OD** before meals!",
        "duration": "1–2 wk then CRP-guided taper",
        "egpNote": "Egypt traps: (1) Aspegic is injectable vials ONLY (0 oral sachets!) — for high-dose oral Aspirin use Aspirin 500mg, Rivo Micro 320mg, Ecoprin 325mg, or Aspocid 300mg, NOT Aspocid 75mg (10–13 tabs/dose!)! (2) Ibuprofen IV is 0 in Egypt — inpatient NPO fallback: Indocid (NOT Indocin!) or Liometacen 50mg/2mL IV cautiously (avoid in CAD/elderly!)."
      },
      {
        "drug": "4) Corticosteroids (Solupred / Prednisolone) — STRICTLY Last-Resort 2nd-Line at Low-to-Moderate Dose ONLY!",
        "dose": "**FORBIDDEN as 1st-line!** Restrict strictly to NSAID contraindication/intolerance, failure of NSAID + Colchicine, systemic autoimmune disease, or selected pregnancy — AFTER **excluding TB pericarditis and bacterial infection**! Dose: **Prednisone / Prednisolone 0.2–0.5 mg/kg/d** + **Colchicine** + very slow taper (**high-dose steroids like 1 mg/kg/d significantly increase recurrence & steroid dependence!**).",
        "duration": "Very slow CRP-guided taper"
      }
    ],
    "alternatives": [
      "**Critical Pericarditis vs STEMI ECG Distinction (rx-41):** STEMI shows convex/horizontal ST elevation in a contiguous coronary territory with **reciprocal ST depression** outside aVR/V1, dynamic evolution, and regional wall-motion abnormality; **Troponin elevation** can occur in **Myopericarditis** → admit, assess LV function on echo, and rule out ACS!",
      "**High-Risk Admission Criteria (Do NOT Discharge!):** fever **> 38°C**, subacute onset, large effusion or tamponade physiology, failure to improve after ~1 wk NSAID, suspected **Myopericarditis / LV dysfunction**, immunosuppression, trauma, **oral anticoagulation**, or suspected bacterial/TB/malignant etiology!"
    ],
    "neverDo": [
      "In **Cardiac Tamponade:** NEVER give **diuretics (Lasix)** or **nitrates** (preload-dependent → immediate hemodynamic collapse!), and NEVER apply **aggressive positive-pressure ventilation / high PEEP** prior to drainage (obliterates venous return → PEA arrest!).",
      "NEVER prescribe **corticosteroids as 1st-line** or high-dose (**1 mg/kg/d**) in acute pericarditis (dramatically raises recurrence & catastrophic in TB/bacterial cases!), and NEVER give **Ibuprofen / NSAIDs** in **post-MI pericarditis** (impairs scar healing — use **Aspirin**!).",
      "NEVER combine **Colchicine** with **Clarithromycin / Cyclosporine** or give in **CrCl < 15**, NEVER dispense **Inflacolch** or **Colchiopo 1mg** mistakenly for 0.5mg, and NEVER prescribe **Aspocid 75mg** for high-dose pericarditis therapy!",
      "NEVER discharge acute pericarditis with any high-risk feature (fever > 38°C, elevated Troponin, large effusion, or oral anticoagulation) or before excluding STEMI (rx-41) and Aortic Dissection (rx-152)!"
    ],
    "disposition": "Cardiac tamponade or any high-risk feature (fever > 38°C, Myopericarditis, large effusion, oral anticoagulation, immunosuppression, trauma, suspected TB/bacterial/malignant): immediate CCU/Cardiology admission; stable low-risk: outpatient Colchicine x 3 mo + NSAID/Aspirin + PPI with Cardiology & CRP follow-up in 1 wk.",
    "patientAdvice": [
      "Strictly restrict strenuous exercise/sports until symptoms resolve and CRP & echo normalize (and ≥ 3 mo for athletes or in Myopericarditis).",
      "Complete the full 3-month Colchicine course with PPI gastroprotection without abrupt cessation to prevent recurrence; stop Colchicine immediately if severe diarrhea develops."
    ],
    "redFlags": [
      "Hypotension, dizziness/syncope, worsening dyspnea, or distended neck veins (Cardiac Tamponade — emergent drainage!)",
      "Fever > 38°C, elevated Troponin, or focal STEMI ECG changes (rx-41)",
      "Tearing back pain or inter-arm BP differential (Aortic Dissection — rx-152!)",
      "Failure to improve after 7d of therapy, severe diarrhea on Colchicine, or melena (GI bleed)"
    ]
  },

  'rx-155': {
    "title": "Acute Traumatic Brain Injury, Concussion & Elevated ICP (ACEP 2023 / CRASH-3 / BTF)",
    "complaint": "Acute blunt head trauma (GCS 3–15), concussion, suspected skull fracture, or signs of elevated ICP / herniation (pupillary asymmetry, repeated vomiting, declining GCS, or Cushing triad)",
    "prescription": [
      {
        "drug": "1) ATLS Stabilization & BTF Secondary-Injury Targets + CCHR Head CT Rule (INVALID on Anticoagulants!)",
        "dose": "**Airway & C-spine:** Intubate STAT for **GCS ≤ 8**, airway loss, refractory hypoxemia, or rapid decline · **BTF physiological targets (NO permissive hypotension — rx-88!):** Maintain **SBP ≥ 100 mmHg (age 50–69)** and **≥ 110 mmHg (age 15–49 or > 70)**, **SpO2 ≥ 94%** (avoid < 90%), and **PaCO2 35–40 mmHg** (**NO routine hyperventilation!** Brief PaCO2 30–35 mmHg ONLY as a temporary rescue bridge for impending herniation!) + elevate HOB **30°**, keep neck midline, loosen tight collars/ties + **isotonic fluids ONLY (Normal Saline 0.9%)** and strict normothermia/euglycemia (**Perfalgan 1g IV** for fever) · **Non-contrast CT Head:** ALWAYS for **GCS 9–12** and **3–8**; in **GCS 13–15** with LOC/amnesia/disorientation apply **Canadian CT Head Rule (CCHR)** (**NOT valid to omit CT in patients on anticoagulants or non-aspirin antiplatelets → mandatory CT, rx-136!**): **High-risk:** GCS < 15 at 2h, suspected open/depressed skull fracture, basilar skull fracture signs (hemotympanum, raccoon eyes, CSF oto/rhinorrhea, Battle sign), ≥ 2 vomiting episodes, age ≥ 65 · **Medium-risk:** retrograde amnesia ≥ 30 min, or dangerous mechanism (pedestrian struck, vehicle ejection, fall from height).",
        "duration": "Immediate STAT assessment & close neuro checks"
      },
      {
        "drug": "2) Tranexamic Acid — CRASH-3: Kapron / Hemokapron 500mg/5mL (Strictly Within ≤ 3 Hours Only!)",
        "dose": "**Dose:** **1g (= 2 amps 500mg/5mL) IV over 10 min**, then **1g IV infusion over 8 hours** — MUST start **≤ 3 hours** from injury! · **Strict eligibility:** Adult acute TBI ≤ 3h with **mild-to-moderate TBI (GCS 9–12)** OR **mild TBI (GCS 13–15) WITH CT-proven intracranial hemorrhage** (**NOT for uncomplicated concussion with normal CT!**). Severe TBI (**GCS 3–8**): no clear mortality benefit (RR 0.99); NEVER delay airway, CT, osmotherapy, or neurosurgery for TXA! Adjust for renal impairment; avoid in active thrombosis or SAH (**rx-156**).",
        "duration": "10-min load then 8-hr infusion (≤ 3h window only)",
        "egpNote": "Egypt market (matches rx-88): Kapron / Hemokapron ampoules are 500mg/5mL (2 ampoules = 1g)!"
      },
      {
        "drug": "3) Elevated ICP / Suspected Herniation Osmotherapy (Do NOT Wait for ICP Monitor!): 3% NaCl or 20% Mannitol",
        "dose": "**Hypertonic Saline 3% NaCl:** **2–5 mL/kg IV over 10–20 min** (practical adult bolus 150–250 mL; peripheral-IV safe — **rx-84**). **PREFERRED over Mannitol when hypotensive, hypovolemic, or renally impaired!** (Hold further bolus if Na+ > 155–160 mmol/L, severe hyperchloremic acidosis, or volume overload) · **OR 20% Mannitol:** **0.5 g/kg IV over 15–20 min** (range **0.25–1 g/kg** = **2.5–5 mL/kg of 20% Mannitol** vs **5–10 mL/kg of 10% Mannitol!**) — avoid in hypotension, hypovolemia, renal failure/anuria, pulmonary edema, or serum osmolality ≥ 320 mOsm/kg.",
        "duration": "Immediate STAT rescue for herniation signs",
        "egpNote": "Egypt traps (matches rx-84 & rx-94): 23.4% NaCl = 0 in Egypt — use registered 3% NaCl (Otsuka / Ultimate / Mottahedoon 250/500mL)! Watch the 2x trap between Mannitol 10% and Mannitol 20%, and inspect/warm bottles for crystals before infusion!"
      },
      {
        "drug": "4) 7-Day Early Seizure Prophylaxis (Severe TBI Only): Tiratam (Levetiracetam 500mg/5mL) + Urgent Reversal (rx-136)",
        "dose": "**Severe TBI (GCS ≤ 8) / ICH ONLY:** **Levetiracetam IV (Tiratam 500mg/5mL):** load **1000–1500mg (or 20 mg/kg) IV**, then **500mg IV/PO q12h x 7 days ONLY** (preferred over Phenytoin IV for equal efficacy with fewer side effects/interactions; does NOT prevent late epilepsy; **NOT routine in mild TBI / uncomplicated concussion!**) · **Immediate Anticoagulant Reversal in TBI with ICH (rx-136 & rx-47):** Warfarin → **4F-PCC** (or **FFP 15 mL/kg** fallback) + **Konakion MM / Phytovit MM 10mg slow IV** (NEVER IM!) · Dabigatran → **Idarucizumab** (tertiary center) · FXa inhibitors → **Andexanet / 4F-PCC** · Heparin → **Protamine (Protam 10mg/mL)**; avoid routine platelet transfusion for antiplatelets unless neurosurgery protocol!",
        "duration": "7d seizure prophylaxis + immediate STAT reversal",
        "egpNote": "Egypt traps (matches rx-46 & rx-136): Keppra has 0 IV SKUs in Egypt — use Tiratam 500mg/5mL! If Phenytoin IV (Phenytin 100mg/2mL vs 250mg/5mL) is used as fallback: dilute in Normal Saline ONLY, <= 50 mg/min, and NEVER inject IM even if Phentolept is labeled IM (Fosphenytoin = 0 in Egypt)!"
      }
    ],
    "alternatives": [
      "If **Tiratam IV** is unavailable for 7-day severe-TBI prophylaxis: fallback **Phenytin IV (Phenytoin 20 mg/kg IV)** in **Normal Saline ONLY** at ≤ 50 mg/min (≤ 25 mg/min elderly/cardiac under ECG monitoring; NEVER IM — **rx-46**).",
      "Uncomplicated mild TBI / concussion (**GCS 15**, normal CT or CCHR-negative, reliable observer): safe discharge with **graded return to cognitive/physical activity** (NOT prolonged strict dark-room rest!) + written red-flag sheet + **Cetal / Panadol (Paracetamol)** for headache (avoid NSAIDs/Aspirin first 24–48h)."
    ],
    "neverDo": [
      "NEVER give **corticosteroids (Dexamethasone / Methylprednisolone)** in acute TBI or traumatic raised ICP (**CRASH trial** proved **increased mortality** — Class III Harm! Steroids are for brain tumor edema, NOT trauma!).",
      "NEVER use **routine prophylactic hyperventilation (PaCO2 < 35)** (causes cerebral vasoconstriction/ischemia!), NEVER give hypotonic fluids or routine **D5W**, and NEVER apply **permissive hypotension** in TBI (**rx-88**).",
      "NEVER use **CCHR** to skip head CT in patients on **anticoagulants or non-aspirin antiplatelets** (**rx-136**), NEVER give **Kapron IV (TXA)** in uncomplicated concussion with normal CT or > 3h post-injury, and NEVER inject **Phenytin / Phentolept** or **Konakion MM** intramuscularly (IM)!"
    ],
    "disposition": "Immediate Neurosurgery consult and **Neuro-ICU** admission for any ICH, skull fracture, **GCS < 15**, anticoagulant-associated bleed, or persistent symptoms; safe discharge for uncomplicated **GCS 15** concussion with reliable adult supervision for 24–48h and clear return instructions.",
    "patientAdvice": [
      "After uncomplicated concussion: follow a gradual, step-by-step return to daily, school/work, and physical activity (avoid prolonged strict bed rest in the dark) and ease back briefly if symptoms flare.",
      "Have a reliable adult monitor the patient closely for the first 24–48 hours; avoid sedatives, alcohol, driving, and contact sports until medically cleared."
    ],
    "redFlags": [
      "Worsening severe headache unresponsive to analgesia or repeated vomiting (>= 2 episodes)",
      "Increasing drowsiness, confusion, agitation, difficulty waking, or GCS drop >= 2 points",
      "Unequal pupils, focal weakness or slurred speech, seizures, or clear fluid/blood leaking from the nose or ear (CSF)"
    ]
  },

  'rx-156': {
    "title": "Subarachnoid Hemorrhage & Thunderclap Headache (AHA/ASA 2023 aSAH)",
    "complaint": "Sudden severe thunderclap headache peaking within seconds to minutes (worst headache of life) with or without syncope, neck stiffness, photophobia, vomiting, CN III palsy, or depressed GCS",
    "prescription": [
      {
        "drug": "1) Thunderclap Diagnostic Pathway: Head CT < 6h vs LP > 6h (Xanthochromia) + Urgent CTA!",
        "dose": "**Non-contrast CT Brain STAT:** Performed **< 6 hours** from onset in an alert, neurologically intact patient (high-quality CT read by experienced radiologist) yields **98.7% sensitivity** and generally excludes SAH (*caution:* severe anemia, motion artifact, uncertain onset time, or focal deficit carries residual risk → investigate further!) · **Negative/nondiagnostic CT > 6 hours:** Mandatory **Lumbar Puncture (LP)** for CSF RBCs + **xanthochromia** (**AHA/ASA preferred over CTA alone** — CTA detects aneurysms/incidentalomas, NOT subarachnoid blood!) · **Once SAH is confirmed (CT or LP):** Urgent **brain CTA** (and **DSA** if CTA negative/equivocal) to localize ruptured aneurysm + immediate Neurosurgery / Neurointerventional activation!",
        "duration": "Emergent STAT diagnostic workup"
      },
      {
        "drug": "2) Controlled BP Lowering (SBP < 160 Pre-Securing) with Labipress 5mg/mL IV / Rotalabtal 5mg/mL IV + Euvolemia & Analgesia!",
        "dose": "**BP target prior to aneurysm obliteration:** Controlled gradual lowering of severe HTN to practical **SBP < 160 mmHg**, strictly **minimizing BP variability** and avoiding hypotension (**NEVER MAP < 65 mmHg!**) · **Actual Egypt IV agent:** **Labetalol IV (Labipress 5mg/mL IV / Rotalabtal 5mg/mL IV — NOT oral Trandate!):** **20mg IV bolus** → **20–80mg q10min** or **1–2 mg/min** (max 300mg), or **Esmolol IV (Brevibloc)** in ICU · **Fluids:** **Normal Saline 0.9%** for strict **Euvolemia ONLY (NO Triple-H or prophylactic hypervolemia!)** + analgesia, antiemetics, and stool softener to prevent Valsalva rebleeding: **Perfalgan 1g IV** + cautious **Fentanyl 25–50mcg IV** + **Danset 4mg IV** + **Sedalac / Duphalac**.",
        "duration": "Immediate STAT until aneurysm secured",
        "egpNote": "Egypt market (matches rx-89): Nicardipine IV & Clevidipine IV = 0 in Egypt! Trandate is oral 200mg ONLY — use registered IV Labetalol: Labipress 5mg/mL or Rotalabtal 5mg/mL!"
      },
      {
        "drug": "3) Enteral Nimodipine (60mg PO/NGT q4h x 21d) — Class I Mandatory (BOXED WARNING: NEVER Inject Oral Capsule IV!)",
        "dose": "**Mandatory regimen (AHA/ASA 2023):** **Nimodipine 60mg (= 2 x 30mg tabs/caps) PO or via NGT q4h x 21 days** started as early as feasible (improves functional outcome & reduces delayed cerebral ischemia/DCI!) · **Registered Egypt oral brands:** **Nimodipine 30mg (Pharco)**, **Nimo 30mg**, or **Futanorm 30mg** (**avoid illegal-import Nimotop 30mg tabs!**) · **If hypotension develops:** Correct hypovolemia and reduce other antihypertensives first → if persistent, **split dose to 30mg q2h** and avoid unnecessary interruption! Reduce dose in cirrhosis and monitor CYP3A4 inhibitors.",
        "duration": "q4h for full 21 days",
        "egpNote": "FATAL BOXED WARNING: NEVER aspirate liquid from oral Nimodipine capsules for IV injection (fatal hypotension & cardiac arrest)! Registered dedicated IV vials (Nimotask 10mg/50mL / Brainal 0.02% / Nimotop 0.2mg/mL IV) are ICU fallback ONLY via central line when enteral administration is impossible!"
      },
      {
        "drug": "4) Immediate Anticoagulation Reversal (rx-136) + Urgent Aneurysm Repair (Coiling / Clipping < 24h) & EVD!",
        "dose": "**Immediate anticoagulation reversal (do NOT delay for full drug levels!):** Warfarin → **4F-PCC** (or **FFP 15 mL/kg** Egypt fallback) + **Konakion MM / Phytovit MM 10mg slow IV** (NEVER IM! — **rx-136**) · Dabigatran → **Idarucizumab 5g IV** · FXa inhibitors → **Andexanet / 4F-PCC** · Heparin → **Protam 10mg/mL**; avoid reflexive platelet transfusion · **Definitive care:** Urgent transfer to 24h Neurosurgery / Neurointerventional center for **endovascular coiling or surgical clipping as early as feasible (preferably < 24 hours)** + **emergent EVD** for acute hydrocephalus, IVH, or neurologic decline!",
        "duration": "Urgent within < 24 hours"
      }
    ],
    "alternatives": [
      "Selective seizure prophylaxis (NOT routine for all!): Consider **7-day prophylaxis ONLY** in high-risk aSAH (ruptured **MCA** aneurysm, parenchymal **ICH**, high-grade aSAH, hydrocephalus, cortical infarct, or depressed/fluctuating neuro exam) using **Tiratam (Levetiracetam IV 1000mg load then 500mg q12h x 7d)** — **AVOID Phenytoin IV** (excess morbidity/cognitive harm + CYP3A4 induction lowers Nimodipine levels!).",
      "Symptomatic **Delayed Cerebral Ischemia (DCI — days 4–14):** Manage in Neuro-ICU with controlled **induced hypertension** ONLY (BP augmentation reserved strictly for symptomatic DCI — NEVER prophylactic hypervolemia/Triple-H!).",
      "Once SAH is definitively excluded (CT < 6h or negative LP) along with dangerous secondary causes (RCVS / CVST / arterial dissection): treat primary headache / migraine per **rx-52**."
    ],
    "neverDo": [
      "FATAL BOXED WARNING: **NEVER aspirate oral Nimodipine capsule fluid and inject it IV** (cardiovascular collapse/arrest!), NEVER substitute CTA alone for **LP xanthochromia** to rule out SAH > 6h, and NEVER dismiss thunderclap headache as benign migraine (**rx-52**) without CT/LP!",
      "NEVER give routine **Kapron IV (Tranexamic Acid IV / TXA)** in aSAH (**ULTRA RCT** proved no 6-month functional benefit: 60% vs 64% — AHA/ASA 2023 Class III No Benefit!).",
      "NEVER use **prophylactic hypervolemia or Triple-H therapy** (strict isotonic **Euvolemia ONLY**!), NEVER give routine seizure prophylaxis to all aSAH patients, and **AVOID Phenytoin IV (Phenytin)** in aSAH (worsens outcomes & drops Nimodipine via CYP3A4!).",
      "NEVER permit **MAP < 65 mmHg** or wide BP swings, and NEVER give **Aspirin, NSAIDs, or Heparin/Clexane** prior to aneurysm obliteration!"
    ],
    "disposition": "Immediate transfer/admission to a 24-hour Neurosurgery & Neurointerventional **Neuro-ICU** for urgent **coiling or clipping (< 24h)**, **EVD** capability, and close monitoring for hydrocephalus and DCI.",
    "patientAdvice": [
      "Maintain strict quiet bed rest, avoid straining (use prescribed stool softener), and adhere strictly to every 4-hour Nimodipine doses for the full 21 days to prevent delayed vasospasm.",
      "First-degree relatives of patients with >= 2 affected family members should discuss aneurysm screening with a neurosurgeon."
    ],
    "redFlags": [
      "Sudden drop in consciousness or recurrent thunderclap headache with vomiting (aneurysm rebleeding or acute hydrocephalus needing STAT EVD!)",
      "New limb weakness, slurred speech, or confusion between days 4 and 14 (cerebral vasospasm / DCI!)",
      "Severe hypotension (MAP < 65) after Nimodipine, new seizure, or sudden pupillary dilation"
    ]
  },

  'rx-157': {
    "title": "Acute Viral Encephalitis — HSV (EAN/ESCMID 2026)",
    "complaint": "Cortical/cerebral dysfunction: altered consciousness or cognition, confusion/agitation/psychosis/personality or behavioral change, speech or memory impairment, focal deficit, or new-onset seizures (including nonconvulsive) with or without fever/meningismus — absence of fever or seizures does NOT exclude HSV!",
    "prescription": [
      {
        "drug": "1) Empiric Acyclovir IV STAT (< 6 Hours — NEVER Wait for LP, CT, MRI, or PCR!) + IV Hydration & Renal Table!",
        "dose": "**Dose:** **Acyclovir IV (Zovirax / Aciclovir Mylan / Supraviran):** **10 mg/kg IV q8h infused slowly over ≥ 1 hour** (**use Ideal or Adjusted Body Weight in severe obesity** — max 10 mg/kg/dose or 30 mg/kg/day) · **Mandatory renal protection:** Adequate **Normal Saline 0.9%** maintenance hydration before/during infusion + **daily Cr/BUN** + avoid nephrotoxins (prevents **crystal nephropathy AKI** & neurotoxicity!) · **CrCl renal adjustment (at 10 mg/kg):** **CrCl > 50 → q8h** · **CrCl 25–50 → q12h** · **CrCl 10–25 → q24h** · **CrCl < 10 → 5 mg/kg q24h** · **HD → dose post-dialysis** · **Duration:** **14–21 days IV** (immunocompetent improved by day 14 → 14d; immunocompromised/severe/incomplete recovery → **≥ 21d** + repeat CSF PCR until clear — **oral Acyclovir is NEVER an acceptable initial substitute!**).",
        "duration": "14–21 days full IV course",
        "egpNote": "Egypt 2x vial trap: registered IV Acyclovir vials (Zovirax 250/500mg IV / Aciclovir Mylan / Supraviran 250mg IV) come in BOTH 250mg and 500mg vials — verify vial strength before mixing, NEVER infuse rapidly (< 1h), and NEVER start with oral tablets!"
      },
      {
        "drug": "2) Concurrent Empiric Bacterial Meningitis Coverage Until Excluded (rx-87): Cefaxone 2g IV + Vancomycin IV ± Ampicillin IV!",
        "dose": "**Ceftriaxone (Cefaxone 2g IV vial ONLY!):** **2g IV q12h** + **Vancomycin IV** (**25–30 mg/kg** load over 1.5–2h then 15–20 mg/kg q8–12h) + **Ampicillin (Epicocillin / Ampicillin-Nile) 2g IV q4h** for *Listeria* risk (**age ≥ 50, pregnancy, immunocompromise, alcoholism, or cirrhosis — rx-87!**) · Discontinue antibacterials ONLY once bacterial meningitis is definitively excluded (remember: lymphocytic CSF alone does NOT exclude partially treated bacterial meningitis or *Listeria*!).",
        "duration": "Immediate STAT until bacterial meningitis excluded",
        "egpNote": "Egypt traps (matches rx-87): Cefaxone IM vial contains Lidocaine (FATAL IV — use IV vial ONLY!), and NEVER mix Cefaxone in the same IV line with Ringer Lactate (Calcium precipitation)!"
      },
      {
        "drug": "3) Diagnostic Workup (LP + Brain MRI + EEG) & The Early HSV PCR (< 72h) False-Negative Trap!",
        "dose": "**Lumbar Puncture (LP):** Opening pressure, cell count/diff, protein & glucose (with paired blood glucose), Gram stain/culture, **HSV-1/2 PCR**, and **VZV PCR** (obtain **CT before LP ONLY** if mass effect/papilledema, focal deficit, markedly reduced consciousness, immunocompromise, or recent seizure — **NEVER delay Acyclovir IV or antibiotics for CT/LP!**) · **CRITICAL PCR TRAP:** **Early CSF HSV PCR (< 72 hours) can be FALSE NEGATIVE!** NEVER stop Acyclovir IV after a single early negative PCR if clinical suspicion persists → **repeat LP + HSV PCR in 3–7 days** (Acyclovir IV does NOT immediately invalidate CSF PCR!) · **Brain MRI (DWI/T2/FLAIR)** strongly preferred over CT: classic asymmetric **mesial temporal & inferior frontal lobe** involvement (normal early MRI does NOT exclude HSV!) + **continuous EEG** if nonconvulsive seizures or unexplained encephalopathy suspected!",
        "duration": "Diagnostic workup & inpatient monitoring"
      },
      {
        "drug": "4) Seizure Control (rx-46) & Neurocritical Support — NO Routine Steroids (EAN/ESCMID 2026)!",
        "dose": "For temporal lobe seizures or status epilepticus: benzodiazepine + **Tiratam (Levetiracetam IV 500mg/5mL)** per **rx-46** · **Corticosteroids (EAN/ESCMID 2026):** **NOT recommended routinely** in viral/HSV encephalitis! Consider **ONLY** with neurocritical input for **severe cerebral edema, mass effect, or impending herniation** alongside osmotherapy (**3% NaCl / Mannitol — rx-155**).",
        "duration": "As clinically indicated in Neuro-ICU"
      }
    ],
    "alternatives": [
      "Key distinction — **Encephalitis vs Meningitis:** Encephalitis presents with **cortical parenchymal dysfunction** (personality/behavioral change, acute psychosis easily misdiagnosed as psychiatric in ER — see **rx-149**!, speech/memory disturbance, altered consciousness, focal deficits, or seizures), whereas isolated meningitis preserves baseline cognition.",
      "If repeat HSV/VZV PCR and infectious studies remain negative with ongoing behavioral/seizure syndrome: engage Neurology early for **autoimmune encephalitis** testing (anti-NMDAR, LGI1) and VZV vasculopathy (VZV also requires IV Acyclovir).",
      "Severe beta-lactam anaphylaxis (for concurrent bacterial coverage): **Meropenem 2g IV q8h** (also covers *Listeria* — matches **rx-87**)."
    ],
    "neverDo": [
      "NEVER delay **Acyclovir IV** waiting for LP, CT, MRI, or PCR (target **< 6 hours** — every hour increases mortality & permanent brain injury!), and NEVER stop Acyclovir IV after a **single early negative CSF HSV PCR (< 72h)** when suspicion persists (repeat LP in 3–7d!).",
      "NEVER substitute **oral Acyclovir or Valacyclovir** initially for suspected HSV encephalitis!",
      "NEVER dose **Acyclovir IV** on total actual body weight in severe obesity (use **Ideal/Adjusted Body Weight**!), NEVER infuse rapidly (< 1h) or without **IV hydration & CrCl renal adjustment** (crystal nephropathy AKI!), and NEVER omit **Ampicillin IV** in *Listeria* risk or assume lymphocytic CSF excludes bacterial meningitis!",
      "NEVER give **routine corticosteroids** in HSV encephalitis without mass effect/impending herniation (EAN/ESCMID 2026), and NEVER inject **Cefaxone IM** IV or mix **Cefaxone 2g IV** with **Ringer Lactate** in the same line (**rx-87**)!"
    ],
    "disposition": "Immediate **Neuro-ICU / ICU** or high-dependency neurology/infectious admission with daily Cr/BUN and urine output monitoring, **Brain MRI**, **EEG**, and completion of full **14–21d IV** therapy.",
    "patientAdvice": [
      "Complete the full 14–21 day inpatient IV Acyclovir course without interruption; switching early to oral tablets risks life-threatening relapse.",
      "Monitor urine output daily and report any new confusion, behavioral or speech changes, or seizure-like episodes immediately during treatment or recovery."
    ],
    "redFlags": [
      "Rapidly worsening coma or pupillary dilation (temporal lobe edema / uncal herniation — STAT osmotherapy and Neuro-ICU!)",
      "Recurrent seizures or persistent unexplained unresponsiveness (nonconvulsive status epilepticus — continuous EEG and rx-46!)",
      "Rising serum creatinine or oliguria during IV Acyclovir (crystal nephropathy — hydrate and re-adjust renal dosing STAT!)"
    ]
  },

  'rx-158': {
    "title": "Febrile Neutropenia — Oncology ER (ASCO/IDSA / NCCN / ECIL-10)",
    "complaint": "Oncology/post-chemotherapy patient with fever (single oral temp >= 38.3°C OR >= 38.0°C sustained >= 1 hour) + ANC < 500/uL (or expected to fall < 500/uL within 48h) — DOOR-TO-ANTIBIOTIC < 60 MINUTES!",
    "prescription": [
      {
        "drug": "1) Golden Hour (< 60 Min): 2 Sets Blood Cultures (Peripheral + Every Port/Line Lumen) → STAT IV Antipseudomonal Monotherapy!",
        "dose": "Draw **2 sets of blood cultures STAT** (peripheral vein + **every central line / Port-a-Cath lumen**) + CBC/diff, renal/hepatic panel, Lactate — **NEVER delay first IV antibiotic waiting for CBC/ANC, cultures, or imaging!** · **Select ONE renally-adjusted IV Antipseudomonal β-Lactam Monotherapy:** **(A) Cefepime 2g IV (Maxipime 2g IV / Cefepime 2g IV):** **2g IV q8h** *(CrCl 30–60: 2g q12h · 11–29: 2g q24h · < 11: 1g q24h — watch **Cefepime neurotoxicity/encephalopathy** if unadjusted!)* · **(B) OR Piperacillin-Tazobactam (Tazocin / Advoctam / Piprataz 4.5g — NOT plain Pipracil!):** **4.5g IV q6h** *(CrCl 20–40: 2.25g q6h · < 20: 2.25g q8h · HD: 2.25g q12h + 0.75g post-HD — **avoid pairing with Vancomycin** due to synergistic **AKI trap**, see **rx-78**!)* · **(C) OR Meropenem (Meronem / Meropenem 1g):** **1g IV q8h** *(preferred in **septic shock** or known/suspected **ESBL** colonization/infection! CrCl 26–50: 1g q12h · 10–25: 500mg q12h · < 10: 500mg q24h)*.",
        "duration": "First IV dose within < 60 min of arrival",
        "egpNote": "Egypt market traps: (1) Pipracil 2g/4g is plain Piperacillin WITHOUT Tazobactam — use Tazocin / Advoctam / Piprataz 4.5g ONLY! (2) Verify vial strengths: Cefepime 500mg/1g/2g & Meropenem 500mg/1g! (3) Avoid Tazocin + Vancomycin AKI trap (rx-78) — prefer Cefepime or Meropenem whenever Vancomycin is added!"
      },
      {
        "drug": "2) Targeted Escalation ONLY (NO Routine Vancomycin or Aminoglycoside!)",
        "dose": "**Add Vancomycin IV (Vancomix / Vancolon 1g: 25–30 mg/kg load over 1.5–2h then 15–20 mg/kg q8–12h) ONLY for:** hemodynamic instability / septic shock, suspected catheter-related BSI / tunnel infection, pneumonia, skin/soft-tissue infection (SSTI), known/suspected MRSA colonization, or Gram+ blood culture (**de-escalate/stop once ruled out!**) · **Anaerobic coverage (Pip-Tazo or Meropenem, OR Cefepime + Flagyl 500mg IV q8h):** intra-abdominal pain, **neutropenic enterocolitis (typhlitis)**, or perirectal/biliary infection · **Second antipseudomonal — Amikacin 500mg/2mL (Amikin 500mg/2mL — 15 mg/kg IV q24h, CrCl-adjusted):** **ONLY** in septic shock, hemodynamic instability, or suspected MDR Gram-negative (NOT routine — nephrotoxicity; 4 Egypt strengths: 100/250/500/1000mg!) · **Empiric antifungal** (e.g., Caspofungin / Micafungin / AmBisome / Voriconazole with Oncology/ID): persistent or recurrent fever after **4–7 days** of antibacterials in prolonged high-risk neutropenia.",
        "duration": "Targeted escalation with daily reassessment"
      },
      {
        "drug": "3) Low-Risk Outpatient Oral Pathway (MASCC ≥ 21 + CISNE 0 + ≥ 4h ED Observation): Cipro 500mg + Augmentin 1g PO",
        "dose": "**Strict eligibility criteria (ALL required):** **MASCC ≥ 21** (and **CISNE 0** in solid tumors), clinically stable, no focal high-risk infection or organ dysfunction, expected neutropenia **< 7 days**, tolerating PO, reliable transport/follow-up, **NO recent fluoroquinolone prophylaxis**, AND stable **≥ 4 hours** of ED observation · **Oral regimen:** **Ciprofloxacin (Ciprofar / Ciprocin) 500mg PO BID** + **Augmentin (Amoxicillin-Clavulanate) 875/125mg (1g) PO BID** *(penicillin allergy: Ciprofloxacin 500mg BID + Clindamycin 300–450mg PO q8h)*.",
        "duration": "Discharge after ≥ 4h obs & 24h follow-up"
      },
      {
        "drug": "4) G-CSF (Filgrastim 300mcg SC / 480mcg SC) — Non-Routine (High-Risk Complications ONLY!)",
        "dose": "**ASCO 2026:** NOT routine for established uncomplicated FN! Consider **Filgrastim 300mcg SC** (or **480mcg SC** if weight ≥ 60–75 kg; 5 mcg/kg/day) **ONLY in high-risk complications:** expected prolonged neutropenia **≥ 10 days**, profound **ANC ≤ 100**, **age ≥ 65**, pneumonia, hypotension/sepsis, multiorgan dysfunction, or invasive fungal infection *(primary prophylaxis applies if chemotherapy regimen FN risk ≥ 20%)*.",
        "duration": "Daily SC until ANC recovery (per Oncology)",
        "egpNote": "Egypt 1.6x unit conversion trap: 30 MIU = 300 mcg (Zarzio 30 MIU/0.5mL / Neupogen 30 MIU/0.5mL / Filgrastim Sedico 300mcg) vs 48 MIU = 480 mcg (Zarzio 48 MIU/0.5mL) — always verify exact mcg dose!"
      }
    ],
    "alternatives": [
      "In **Septic Shock / Hypotension:** Activate Sepsis Hour-1 Bundle (**rx-78**) immediately — balanced crystalloids (**Ringer Lactate**) + early **Noradrenaline (Levophrine 4mg/4mL vs Mylan 8mg/4mL 2x trap!)** for MAP ≥ 65 + **Meropenem 1g IV + Vancomycin IV ± Amikacin 500mg/2mL**!",
      "In **severe beta-lactam anaphylaxis:** **Aztreonam (Lactreonam 1–2g IV q8h) + Vancomycin IV** (Aztreonam has zero Gram-positive coverage!)."
    ],
    "neverDo": [
      "STRICT ABSOLUTE BAN: **NO rectal temperatures, NO digital rectal exam (PR), NO rectal suppositories, and NO enemas or rectal instrumentation!** (Breaches fragile neutropenic mucosa causing fatal polymicrobial bacteremia & septic shock!).",
      "NEVER delay the first IV antipseudomonal dose **> 60 minutes** waiting for CBC/ANC or imaging, and NEVER wait for hypotension before treating!",
      "NEVER add **Vancomycin or Amikacin routinely** without clear indication, NEVER prescribe plain **Pipracil** instead of **Tazocin**, NEVER pair **Tazocin + Vancomycin** when Cefepime or Meropenem is available (**rx-78**), and NEVER forget **CrCl adjustment for Cefepime** (causes neurotoxicity/encephalopathy)!"
    ],
    "disposition": "Immediate inpatient Oncology / Isolation / **ICU** admission for all high-risk FN (MASCC < 21, hematologic malignancy, expected neutropenia ≥ 7d, hemodynamic instability, focal infection, or unreliable follow-up); carefully selected low-risk patients (**MASCC ≥ 21 + CISNE 0**) may discharge on oral Cipro + Augmentin ONLY after **≥ 4h** ED observation with confirmed 24h oncology follow-up.",
    "patientAdvice": [
      "Any fever >= 38.0°C during chemotherapy is a medical emergency; go directly to the ER immediately and alert triage that you are on chemotherapy so IV antibiotics begin within 60 minutes.",
      "Measure temperature orally or under the arm only (never rectally), strictly avoid rectal suppositories or enemas, and do not take antipyretics to mask a fever without immediate ER evaluation."
    ],
    "redFlags": [
      "Hypotension (SBP < 90 or MAP < 65), tachypnea, rigors, or confusion (septic shock — ICU and rx-78 STAT!)",
      "Severe abdominal pain, diarrhea, or perianal pain (neutropenic enterocolitis / typhlitis or perirectal abscess — add anaerobic coverage and CT!)",
      "Port-a-Cath / central line erythema or pus, new hypoxia/pneumonia, or persistent fever > 4–7 days (antifungal evaluation!)"
    ]
  },

  'rx-159': {
    "title": "Necrotizing Fasciitis & Fournier Gangrene (NSTI — GAIS 2026 / WSES)",
    "complaint": "Severe pain out of proportion to skin exam with rapid spread of erythema/edema/induration, hemorrhagic bullae, ecchymosis/skin anesthesia/necrosis, crepitus, dishwater fluid, systemic toxicity, or perineal/scrotal necrosis (Fournier Gangrene)",
    "prescription": [
      {
        "drug": "1) Immediate Surgical Exploration & Debridement (< 6h) + Shock Resuscitation — LRINEC Pitfall (NEVER Rule Out!)",
        "dose": "**STAT Clinical Surgical Decision:** Mark erythema borders with a pen and call General Surgery / Plastics / Urology (for **Fournier Gangrene**) for urgent operative exploration and radical debridement **ideally < 6 hours** (a negative exploration is vastly preferable to a missed fatal NSTI!) with **planned re-exploration q12–24h** until no necrotic tissue remains, plus **deep OR tissue Gram stain & cultures** (NOT superficial swabs!) · **LRINEC Score Pitfall:** Adjunct ONLY — **NEVER use a low LRINEC score to rule out NSTI** (sensitivity only **68.2% at ≥ 6** and **40.8% at ≥ 8**, and especially poor in immunocompromised patients — Fernando 2018 / WSES!), and absence of fever, hypotension, crepitus, or necrosis **does NOT exclude NSTI!** · **Parallel Resuscitation (rx-78):** 2 large-bore IVs + 2 blood cultures + **Ringer Lactate** + **Noradrenaline (Levophrine 4mg/4mL)** targeting **MAP ≥ 65 mmHg** + IV analgesia and metabolic/glycemic control.",
        "duration": "Immediate STAT resuscitation & OR debridement < 6h",
        "egpNote": "2x Egypt trap (matches rx-78): Noradrenaline amps come in BOTH Levophrine / Mirola 4mg/4mL vs Mylan / Vitaris 8mg/4mL — check ampoule strength before mixing!"
      },
      {
        "drug": "2) Empiric Triple IV Antibiotics (Pillars 1 + 2 STAT): Broad Gram-Neg/Anaerobe + MRSA — Tazocin+Vancomycin AKI Trap!",
        "dose": "Start IMMEDIATELY in ER without waiting for OR or imaging:\n• **Pillar 1 (Gram-negative + Anaerobes):** **Piperacillin-Tazobactam 4.5g IV q6h** (**Tazocin / Advoctam / Piprataz 4.5g** — adjust per **CrCl — rx-148!**) **OR** **Meropenem 1g IV q8h** (**Meronem / Meropenem-Eva 1g** — renally adjusted; or **Imipenem-Cilastatin — Tienam / Supranem 500mg IV q6h**)\n• **Pillar 2 (MRSA / Strep):** **Vancomycin** loading dose **20–35 mg/kg IV once** in critically ill (max 3g over 1.5–2h to prevent Red Man Syndrome) → **15–20 mg/kg IV q8–12h** (target AUC/MIC 400–600) **OR** **Linezolid 600mg IV q12h** (**Averozolid IV 300mL / Zyvoxenam IV 300mL / Zyvox IV 300mL**)\n• **Synergistic AKI Trap (rx-78):** Combining **Tazocin + Vancomycin** markedly increases AKI risk → prefer **Meropenem + Vancomycin**, or **Tazocin + Linezolid** (**Linezolid 600mg IV q12h** provides both MRSA coverage AND protein-synthesis antitoxin activity, so it can substitute for Vancomycin + Clindamycin especially in renal impairment!).",
        "duration": "Immediate STAT until stabilization & deep OR culture de-escalation",
        "egpNote": "Egypt market traps: (1) Pipracil is PLAIN Piperacillin WITHOUT Tazobactam — use Tazocin / Advoctam / Piprataz 4.5g! (2) 3x volume trap in Linezolid IV (Averozolid / Zyvoxenam / Zyvox): 100mL bottle = ONLY 200mg, whereas adult 600mg dose = full 300mL bottle! (3) Verify Vancomycin (500mg vs 1g) and Meropenem (500mg vs 1g) vial strengths!"
      },
      {
        "drug": "3) Mandatory Pillar 3 (Antitoxin): Clindamycin IV (Dalacin C 600mg IV / Alfaclindamycin 600mg IV) — NEVER Monotherapy!",
        "dose": "**Clindamycin 600–900mg IV q8h** (or **600mg IV q6h**) slow IV infusion over **20–40 min** (**NEVER rapid IV push** — hypotension/cardiac arrest!) — suppresses GAS and S. aureus superantigen exotoxin synthesis even in stationary phase (mandatory alongside beta-lactam; **NEVER use as monotherapy!** If starting **Linezolid 600mg IV q12h**, it covers both MRSA and antitoxin inhibition).",
        "duration": "48–72h until shock resolution & clinical stability",
        "egpNote": "Egypt market trap: Clindam is ORAL CAPSULES ONLY in Egypt (0 injectables)! Registered IV/IM amps are Dalacin C 600mg IV (4mL) and Alfaclindamycin IV in 3 strengths (300mg/2mL, 600mg/4mL, 900mg/6mL) — verify strength before drawing!"
      },
      {
        "drug": "4) Aquatic Exposures (Seawater/Vibrio & Freshwater/Aeromonas) + Targeted GAS/STSS & Selective IVIG",
        "dose": "• **Seawater / raw seafood / Red Sea or Mediterranean wound (esp. cirrhosis — Vibrio vulnificus):** **Doxycycline 100mg q12h** + **Ceftriaxone 1–2g IV q24h** (**Cefaxone 2g IV** IV-vial ONLY; or Cefotaxime)\n• **Freshwater / soil / leeches (Aeromonas):** **Doxycycline 100mg q12h** + **Ciprofloxacin 400mg IV q8–12h** (or **Ceftriaxone** / **Cefepime — Maxipime 2g IV q8h**)\n• **Confirmed GAS / STSS:** Narrow to **Penicillin G IV + Clindamycin IV** (NEVER Clindamycin monotherapy!) · **IVIG:** **NOT routine** for all NSTI; consider with ID/ICU **ONLY for refractory Streptococcal Toxic Shock Syndrome (STSS)** shock/organ failure — and NEVER delay OR or antibiotics for it!",
        "duration": "Tailored to exposure, deep OR cultures, & ICU response",
        "egpNote": "Critical Egypt trap: Doxycycline IV = 0 (unregistered in Egypt)! Give enteral Vibramycin / Doxymycin 100mg PO/NG q12h (if gut usable) OR Egypt's actual IV regimen: Ciprofloxacin IV (Ciprocin 10mg/mL IV — 40mL = 400mg) + Cefaxone 2g IV (IV-vial ONLY, NEVER IM, NEVER mix with Ringer Lactate without line flush!) or Maxipime 2g IV!"
      }
    ],
    "alternatives": [
      "Renal-safer alternatives to **Tazocin + Vancomycin** to avoid synergistic AKI (**rx-78**): **Cefepime 2g IV q8h (Maxipime 2g) + Flagyl 500mg IV q8h + Vancomycin**, or **Meropenem 1g IV q8h + Vancomycin + Clindamycin**, or **Tazocin 4.5g IV q6h + Linezolid 600mg IV q12h**.",
      "For acute scrotal/perineal pain & swelling: immediately distinguish **Fournier Gangrene** (rapid spread, severe pain out of proportion, bullae/ecchymosis/crepitus, systemic toxicity = immediate OR!) from **Acute Testicular Torsion (rx-98)** or **Acute Prostatitis / Epididymo-orchitis (rx-130)**, and on limbs distinguish from **Non-Purulent Cellulitis (rx-69)**."
    ],
    "neverDo": [
      "NEVER use a **low LRINEC score** to rule out NSTI (sensitivity only 68.2% at ≥ 6 and 40.8% at ≥ 8!), and NEVER exclude NSTI because fever, crepitus, or skin necrosis is absent!",
      "NEVER delay **surgical exploration/debridement (< 6h)** waiting for CT, MRI, or labs, and NEVER let **Hyperbaric Oxygen (HBO)** or **IVIG** delay surgery or empiric IV antibiotics!",
      "NEVER treat **Fournier Gangrene** with antibiotics alone without emergent surgical debridement and planned re-exploration q12–24h, and NEVER use **Clindamycin monotherapy**!",
      "Egypt formulary traps: NEVER use plain **Pipracil** instead of **Tazocin / Advoctam / Piprataz 4.5g**; watch the **Linezolid IV** 3x trap (100mL = 200mg vs 300mL = 600mg); NEVER order **Doxycycline IV** (0 in Egypt) or **Clindam** as IV; NEVER mix **Cefaxone IV** with **Ringer Lactate** in the same line without flushing (**rx-78**); and NEVER omit **CrCl** renal adjustment for Tazocin/Meropenem/Vancomycin!"
    ],
    "disposition": "Emergent General Surgery consult (plus Urology/Plastics for **Fournier Gangrene**) for immediate OR debridement **< 6 hours**, **planned re-exploration q12–24h**, and immediate **ICU** admission.",
    "patientAdvice": [
      "This is a rapidly spreading, life- and limb-threatening deep tissue infection whose definitive treatment is immediate surgical removal of infected tissue alongside potent IV antibiotics.",
      "Patients routinely require more than one planned surgical cleaning procedure every 12–24 hours in the ICU until complete infection control is confirmed."
    ],
    "redFlags": [
      "Severe pain out of proportion to skin appearance or rapid margin spread over hours (see rx-69!)",
      "Hemorrhagic bullae, dusky ecchymosis/necrosis, skin anesthesia, crepitus, or gray dishwater fluid",
      "Hypotension, marked tachycardia, rising lactate, confusion, or rapidly progressing perineal/scrotal pain and swelling (Fournier Gangrene)"
    ]
  },

  'rx-160': {
    "title": "Acute Mesenteric Ischemia (AMI — ESVS 2025 / CIRSE 2025 / WSES)",
    "complaint": "Sudden severe abdominal pain out of proportion to a benign soft abdominal exam, especially in patients with atrial fibrillation (AF), atherosclerosis/recent MI, low-flow shock, or hypercoagulable states",
    "prescription": [
      {
        "drug": "1) Gold-Standard STAT Diagnosis: Multiphasic IV-Contrast CTA WITHOUT Oral Contrast + Parallel Stabilization!",
        "dose": "• **Immediate Definitive Imaging:** **Multiphasic IV-Contrast CTA** (arterial + portal-venous phases) **WITHOUT oral contrast** (oral contrast delays diagnosis and obscures bowel wall enhancement!) — **NEVER delay IV-contrast CTA for moderate creatinine elevation** when AMI is seriously suspected (missed AMI carries 60–80% mortality; survival benefit far outweighs contrast risk!)\n• **Parallel ER Stabilization (Do NOT wait for CTA!):** Strict **NPO** + **NGT decompression** if vomiting/ileus/distension + isotonic crystalloid resuscitation (**Ringer Lactate** or **Normal Saline 0.9%**), correct acidosis/electrolytes/hypoxemia + **IV opioid analgesia STAT** (**Fentanyl 25–50mcg IV** or **Morphine 2–4mg IV** — **do NOT withhold analgesia!**).",
        "duration": "Immediate STAT without delay",
        "egpNote": "Watch Egypt's 2x Morphine ampoule trap (10mg/mL vs 20mg/mL)! Remember that a normal lactate, plain abdominal X-ray, or ultrasound NEVER rules out early AMI!"
      },
      {
        "drug": "2) Immediate Full-Dose IV Anticoagulation: Unfractionated Heparin (UFH) Bolus + Infusion (Exclude Bleeding & Dissection!)",
        "dose": "**Heparin 80 IU/kg IV bolus** (~5,000 IU = **1 mL ONLY!**) followed by **18 IU/kg/hr IV infusion** (target aPTT 1.5–2.5x normal) — initiate immediately unless active/prohibitive bleeding or suspected **Aortic Dissection (rx-152)**! Central definitive therapy in **Mesenteric Venous Thrombosis (MVT)** and vital adjunct in **Arterial AMI (Embolism / Thrombosis) & NOMI** to prevent thrombus propagation (short half-life allows rapid reversal for OR!).",
        "duration": "Immediate STAT continuing through definitive management",
        "egpNote": "5x Egypt trap (matches rx-97 & rx-150): Heparin vial (Leo / Nile / CID / Allmed) is 5,000 IU/mL x 5mL = 25,000 IU/vial (5,000 IU = 1mL ONLY, NOT the whole vial!) — Cal-Heparine is SC ONLY, NEVER IV! Registered antidote: Protam 10mg/mL (1mg neutralizes ~100 IU slow IV, max 50mg)!"
      },
      {
        "drug": "3) Early Broad-Spectrum Enteric IV Antibiotics STAT (Gram-Negatives + Anaerobes for Bacterial Translocation!)",
        "dose": "Gut mucosal barrier breakdown drives rapid bacterial translocation → start immediately:\n• **Cefaxone 2g IV q24h** (IV-vial ONLY!) **+** **Flagyl 500mg IV q8h**\n• **OR** **Piperacillin-Tazobactam 4.5g IV q6h** (**Tazocin / Advoctam / Piprataz 4.5g** — adjust per **CrCl — rx-148!**)\n• **OR** **Meropenem 1g IV q8h** (**Meronem / Meropenem-Eva 1g** — renally adjusted in septic shock or ESBL risk!).",
        "duration": "Immediate STAT & continue per bowel viability/cultures",
        "egpNote": "Egypt traps (matches rx-91 & rx-148): (1) Use Cefaxone IV-vial ONLY (NEVER IM lidocaine vial!) and NEVER infuse in the same line with Ringer Lactate without 0.9% NaCl flush (Ca2+ precipitate!); (2) Pipracil is plain Piperacillin without Tazobactam — use Tazocin / Advoctam / Piprataz 4.5g!"
      },
      {
        "drug": "4) 4-Subtype Pathway + Minimize Splanchnic Vasopressors + Urgent Disposition (Laparotomy vs Endovascular — ESVS/CIRSE 2025)",
        "dose": "• **4 Subtypes:** **(1) Arterial Embolism (AF)** → embolectomy / aspiration; **(2) Arterial Thrombosis (atherosclerosis)** → stenting / surgical bypass; **(3) NOMI (shock/vasoconstrictors)** → restore perfusion, minimize vasoconstrictors, IR intra-arterial vasodilator; **(4) MVT (hypercoagulable/cirrhosis)** → immediate **UFH**!\n• **Vasopressor Discipline:** Correct hypovolemia first and **minimize splanchnic vasopressors** whenever avoidable; if shock persists, use lowest effective **Noradrenaline (Levophrine 4mg/4mL)** (or **Dobutamine** for low-output NOMI), and **AVOID Digoxin and potent alpha-agonists** in NOMI and AMI-AF!\n• **Definitive Action:** **Peritonitis, free air, clear bowel necrosis, or rapid organ failure (rx-91) → IMMEDIATE emergency laparotomy** (combine revascularization + resection of dead bowel + **planned second-look laparotomy!**) · **No peritonitis & no definite necrosis → urgent endovascular revascularization** (aspiration embolectomy / SMA stenting) or open/hybrid revascularization per anatomy & center expertise!",
        "duration": "Emergent Surgery / Vascular / IR decision STAT",
        "egpNote": "2x Egypt trap (rx-78): Noradrenaline amps come as Levophrine 4mg/4mL vs Mylan 8mg/4mL! Tertiary IR vasodilator option for NOMI: intra-arterial Papaverine (Vasorin 60mg/2mL via SMA catheter only)."
      }
    ],
    "alternatives": [
      "For **Mesenteric Venous Thrombosis (MVT)** without peritonitis or bowel necrosis: initial non-operative management with **IV UFH**, bowel rest (NPO/NGT), fluids, broad-spectrum IV antibiotics, and serial abdominal exams — proceeding immediately to laparotomy if peritoneal signs or deterioration develop.",
      "If bloody hematochezia develops as a late sign of colonic/mesenteric infarction: rapidly distinguish from non-ischemic lower GI bleeding (**rx-148**) via STAT multiphasic CTA!"
    ],
    "neverDo": [
      "NEVER rule out early AMI based on a **normal serum lactate** (late marker of established necrosis!) or a normal **plain abdominal X-ray or ultrasound**!",
      "NEVER delay **IV-contrast multiphasic CTA** for **moderate creatinine elevation** when AMI is seriously suspected, and NEVER give **oral contrast** before CTA (delays diagnosis & degrades image quality)!",
      "NEVER give **Digoxin** or **potent alpha-agonists** (or Vasopressin) in **NOMI** or **AMI with AF** (exacerbates severe splanchnic vasoconstriction and bowel infarction)!",
      "NEVER give **Heparin** before excluding **Aortic Dissection (rx-152)** or active major hemorrhage (**rx-97**); NEVER inject **Cal-Heparine** IV (SC ONLY!) or draw the entire 5mL Heparin vial (25,000 IU — 5x trap!); NEVER mix **Cefaxone 2g IV** with **Ringer Lactate** without flushing (**rx-91**); and NEVER withhold IV opioid analgesia!"
    ],
    "disposition": "Immediate multidisciplinary consult (**General Surgery + Vascular Surgery + Interventional Radiology**) and **ICU** admission: emergent **laparotomy (+ planned second-look)** for peritonitis/free air/necrosis, or urgent **endovascular/open revascularization** if no peritonitis.",
    "patientAdvice": [
      "Acute mesenteric ischemia is a high-mortality vascular and surgical emergency where every minute counts to salvage the bowel; fasting, IV fluids, and contrast CT angiography are urgently required.",
      "After stabilization and discharge (especially with AF or mesenteric venous thrombosis): strict adherence to long-term anticoagulation and vascular/cardiology follow-up is essential to prevent recurrence."
    ],
    "redFlags": [
      "Sudden severe abdominal pain out of proportion to a soft benign exam in a patient with AF, vascular disease, or low-flow shock",
      "Development of peritonitis/guarding, free intraperitoneal air, bloody diarrhea, or rapidly rising lactate/acidosis (transmural infarction — immediate laparotomy!)",
      "Refractory hypotension or rapidly progressing multi-organ failure despite fluid resuscitation"
    ]
  },

  'rx-161': {
    "title": "Acute Transfusion Reactions & Massive Transfusion Protocol (MTP — BSH 2023 / EU Trauma / Egypt ADAPTE)",
    "complaint": "Acute reaction during or after blood transfusion (fever, rigors, chest/back pain, hypotension, dyspnea, urticaria, dark urine, or DIC oozing) · or ongoing life-threatening hemorrhage requiring immediate MTP activation",
    "prescription": [
      {
        "drug": "1) Universal First 60 Seconds for ANY Suspected Reaction: STOP + NEW 0.9% NaCl Tubing + Clerical Check + Clean Peripheral Labs!",
        "dose": "• **1) STOP Transfusion IMMEDIATELY!** Disconnect the blood bag **and old tubing** — **NEVER flush the original blood tubing into the patient!**\n• **2) Keep IV line open with 0.9% Normal Saline via NEW IV tubing** (use a separate IV line for resuscitation/meds — **NEVER run Ringer Lactate or D5W in a blood line!**)\n• **3) Assess ABCs** + continuous SpO2/ECG + repeat BP/HR/RR/Temp immediately\n• **4) Bedside Clerical ID Check with a 2nd clinician:** patient wristband, compatibility label, ABO/Rh, unit number, and expiry!\n• **5) Notify Blood Bank & senior clinician immediately** and **quarantine** the implicated unit, tubing, and co-components\n• **6) Draw CLEAN peripheral post-reaction blood sample (NOT from the infusion line!):** repeat group & screen/crossmatch, **DAT (Coombs)**, CBC, bilirubin, LDH, haptoglobin, Cr, electrolytes (K+/Ca2+), PT/INR, aPTT, fibrinogen + **urine for hemoglobinuria** + return bag/tubing to blood bank (+ peripheral, line & bag cultures if sepsis suspected!).",
        "duration": "Mandatory first 60 seconds STAT"
      },
      {
        "drug": "2) Lethal Reactions: AHTR (ABO Hemolysis) + Anaphylaxis (Epinephrine 0.5mg IM) + Transfusion Sepsis (Immediate IV Abx!)",
        "dose": "• **AHTR (Acute Hemolytic — ABO mismatch):** Fever, rigors, chest/back/infusion-site pain, hypotension, dark urine, DIC oozing → **STOP permanently** + aggressive **0.9% NaCl** targeting **UO 1–2 mL/kg/h** (avoid pulmonary edema!) + **Noradrenaline (Levophrine 4mg/4mL)** if shock persists + monitor K+/Cr/Ca2+/coags (**rx-43**) + treat DIC with platelets/FFP/cryo/fibrinogen + **early nephrology consult** if AKI/hyper-K!\n• **Anaphylactic Reaction (often NO fever!):** Rapid hypotension, wheeze, stridor, angioedema, collapse → **STOP permanently** + **Epinephrine 0.5mg IM (1mg/mL = 1:1000) anterolateral thigh q5min PRN** 1st-line (**rx-35** — antihistamines and **Solu-Cortef 100–200mg IV** are ADJUNCTS ONLY, NEVER substitutes for Epinephrine!) + **check IgA level post-reaction (IgA deficiency!)**\n• **Transfusion Sepsis (highest risk with room-temp Platelets!):** High fever, rigors, severe shock/DIC; inspect bag for clots/discoloration → **STOP permanently** + draw **peripheral + line + bag cultures** + **immediate broad-spectrum IV antibiotics** (**Vancomycin + Cefepime 2g / Tazocin 4.5g / Meropenem 1g — do NOT wait for cultures! — rx-78**) + recall co-components.",
        "duration": "Immediate STAT resuscitation & ICU admission",
        "egpNote": "Egypt traps (matches rx-35 & rx-78): (1) 4x Epinephrine trap: verify 1mg/mL (1:1000), NOT Epinephrine-Misr 0.25mg/mL! (2) 5x Hydrocortisone trap: Solu-Cortef 100mg vs Sigmacortin 500mg! (3) 2x Noradrenaline trap: Levophrine 4mg/4mL vs Mylan 8mg/4mL!"
      },
      {
        "drug": "3) Critical Differentiation: TRALI (≤ 6h — NO Routine Diuretics!) vs TACO (≤ 12h — IV Lasix, Upright, & NIV!)",
        "dose": "• **TRALI (≤ 6h):** Acute hypoxemia + bilateral noncardiogenic pulmonary edema + hypotension/fever **WITHOUT fluid overload** → **STOP permanently** + high-flow O2 + **lung-protective ventilation / ICU** — **NEVER give routine diuretics (Lasix IV)** (permeability capillary leak → diuretics worsen hypovolemia, hypotension, and AKI!)\n• **TACO (≤ 12h):** Acute dyspnea/pulmonary edema + **HYPERTENSION** + **raised JVP** + positive fluid balance / cardiac or renal disease + elevated **BNP / NT-proBNP** → stop/slow transfusion + **upright positioning** + O2 / **NIV (rx-42)** + **Furosemide (Lasix IV) 20–40mg IV slow** when BP and renal perfusion permit.",
        "duration": "Immediate STAT respiratory/ICU care",
        "egpNote": "2x Egypt Furosemide IV trap: verify ampoule strength before drawing — 20mg/2mL (Lasix 20mg/2mL / Lasiphar 20) vs 40mg/4mL (Furosemide Sedico 40mg/4mL IV / Furosemide-Alex 40mg IV / Lasiphar 40mg/4mL)!"
      },
      {
        "drug": "4) Mild Reactions ONLY (FNHTR & Mild Allergic) & Strict Restart Rules — Diphenhydramine IV = 0 in Egypt!",
        "dose": "• **FNHTR (isolated temp rise ≥ 1°C, < 39°C, NO hypotension, hypoxemia, hemolysis, or sepsis):** Stop initially and exclude AHTR, sepsis, and TRALI first → **Cetal 500–1000mg PO** or **Perfalgan 1g IV**; isolated mild fever may ONLY be resumed under strict senior review and hospital policy.\n• **Mild Allergic / Urticarial (isolated pruritus/limited hives, NO fever, respiratory symptoms, angioedema, or hypotension):** Temporarily stop → antihistamine (**Chlorpheniramine 10mg slow IV: Chlorophenalex 10mg/2mL or Pirafene 5mg/mL**, or PO **Zyrtec 10mg / Telfast 180mg**; or **Avil 45.5mg/2mL** IM / cautious diluted adult IV only); if fully resolved and truly isolated, may restart slowly under direct observation.\n• **Hard Rule:** **NEVER restart transfusion** after moderate/severe reaction, AHTR, TRALI, sepsis, or anaphylaxis!",
        "duration": "Single dose with direct bedside monitoring",
        "egpNote": "Egypt market trap: Diphenhydramine IV = 0 (unregistered IV in Egypt)! Use IV-labeled Chlorophenalex 10mg/2mL or Pirafene 5mg/mL (Chlorpheniramine IV), IM-labeled Avil 45.5mg/2mL (avoid IV < 12y), or oral Zyrtec 10mg / Telfast 180mg!"
      },
      {
        "drug": "5) Adult Massive Transfusion Protocol (MTP — 1:1:1) & Lethal Diamond (Calcium + Warming + Fibrinogen + TXA ≤ 3h)",
        "dose": "• **Activation Triggers (NEVER wait for 10 units in 24h!):** Ongoing life-threatening hemorrhage, **ABC score ≥ 2** (penetrating, FAST+, SBP ≤ 90, HR ≥ 120), or **≥ 3 PRBC units in 1 hour** (**rx-88** & **rx-40**)!\n• **Balanced Ratio → Goal-Directed:** Start **1:1:1 (PRBC : FFP : Platelets)** immediately (PROPPR: superior hemostasis & fewer exsanguination deaths vs 1:1:2) → transition rapidly to **lab / TEG / ROTEM goal-directed therapy q30–60 min**!\n• **Fibrinogen Target > 1.5–2.0 g/L:** Early **Cryoprecipitate** (blood bank ONLY) or Fibrinogen concentrate in severe hemorrhage / PPH (**rx-40**)\n• **TXA (Kapron / Hemokapron 500mg/5mL):** **1g (= 2 amps) IV over 10 min → 1g over 8h within ≤ 3h** in **TRAUMA (rx-88) and PPH (rx-40) ONLY** — **NOT routinely in non-traumatic bleeds (e.g. GI hemorrhage)!**\n• **Lethal Diamond:** (1) **Ionized Calcium (iCa2+ > 1.0–1.2 mmol/L)** for citrate toxicity: monitor frequently and replace with **Calcium Chloride 10%** (**CENTRAL line ONLY!** 3x elemental Ca) or **Calcium Gluconate 10%** (**10–30mL slow peripheral IV** — safer peripherally; 1/3 elemental Ca); (2) **Active Warming** of patient, fluids, and blood targeting **core temp > 36°C**; (3) correct **acidosis & hyperkalemia (rx-43)** plus definitive surgical/IR/endoscopic hemorrhage control!",
        "duration": "Continuous with q30–60 min labs until hemorrhage controlled",
        "egpNote": "Egypt traps (matches rx-43, rx-88, rx-112): (1) Kapron / Hemokapron is 500mg/5mL (1g = 2 amps); (2) Calcium Chloride 10% is CENTRAL LINE ONLY (severe necrosis if extravasated!), Calcium Gluconate 10% for peripheral IV (NEVER Cal-D B12!), and NEVER infuse Calcium in the blood line (clots PRBCs!); (3) Cryoprecipitate is blood-bank supply only (0 retail SKUs)!"
      }
    ],
    "alternatives": [
      "For confirmed severe **IgA deficiency** after transfusion anaphylaxis: future transfusions require **washed cellular components (Washed PRBCs)** or IgA-deficient donor blood coordinated in advance with the blood bank.",
      "If **TEG/ROTEM** is unavailable during MTP: guide ongoing replacement with serial **CBC, INR/aPTT, Fibrinogen, and VBG (iCa2+, K+, pH, lactate) q30–60 min** alongside definitive surgical/IR hemostasis."
    ],
    "neverDo": [
      "NEVER continue a suspected severe transfusion reaction waiting for blood bank confirmation, NEVER **flush the original blood tubing** into the patient, and NEVER assume fever is **FNHTR** before ruling out **AHTR** and **Sepsis**!",
      "NEVER give **routine diuretics (Lasix IV)** for **TRALI** (worsens hypotension/AKI!), NEVER treat **Anaphylaxis** with antihistamines or steroids alone instead of immediate **Epinephrine 0.5mg IM** (**rx-35**), and NEVER delay broad-spectrum IV antibiotics in **Transfusion Sepsis** waiting for cultures!",
      "NEVER restart transfusion after a moderate/severe reaction, AHTR, TRALI, sepsis, or anaphylaxis, and NEVER draw post-reaction labs from the transfusion line (must be a clean peripheral venipuncture!)!",
      "In **MTP**: NEVER wait for **10 units in 24h** to activate MTP; NEVER run MTP without **ionized calcium replacement, active warming (> 36°C), fibrinogen targeting, and serial labs**; NEVER give **routine TXA** in non-traumatic bleeding (e.g. GI bleed); and NEVER inject **Calcium Chloride 10% peripherally**, use **Cal-D B12**, or run **Ringer Lactate / D5W / Calcium** through a blood line!"
    ],
    "disposition": "Immediate **ICU** admission for all AHTR, TRALI, severe TACO, Anaphylaxis, Transfusion Sepsis, and MTP cases, with mandatory formal Hemovigilance & Blood Bank reporting.",
    "patientAdvice": [
      "Alert the nurse or doctor immediately if you experience any chills, fever, shortness of breath, itching, dizziness, or back/chest pain during or in the hours following a blood transfusion.",
      "If a severe allergic reaction, IgA deficiency, or red cell alloantibody is confirmed, carry your medical alert card and notify every hospital prior to any future transfusion."
    ],
    "redFlags": [
      "Sudden fever with rigors, chest/back pain, hypotension, dark red/brown urine, or oozing from IV sites (AHTR or Transfusion Sepsis!)",
      "Acute dyspnea and hypoxemia within 6h without fluid overload (TRALI) or within 12h with hypertension and raised JVP (TACO)",
      "Massive hemorrhage with ABC score >= 2 or >= 3 PRBC units/hr, or ionized hypocalcemia (< 1.0 mmol/L) and hypothermia (< 36°C) during MTP"
    ]
  },

  // ============================================================================
  // PART 8: ER GROUP 2 TOXICOLOGY & ENVIRONMENTAL PROTOCOLS — VERA HEALTH VERIFIED (rx-162 .. rx-168)
  // ============================================================================

  'rx-162': {
    "title": "Tricyclic Antidepressant (TCA) Overdose (AHA 2025 / ERC 2025 / CTRC 2026)",
    "complaint": "Overdose of Tryptizol (Amitriptyline), Anafranil / Anafronil (Clomipramine), Tofranil (Imipramine), or Prothiaden with CNS depression/agitation, anticholinergic signs, seizures, hypotension, or critical ECG predictors: QRS > 100 ms (seizure risk), QRS > 160 ms (VT/VF risk), or terminal R wave in aVR > 3 mm and R/S > 0.7 — treat IMMEDIATELY and NEVER wait for serum TCA levels!",
    "prescription": [
      {
        "drug": "1) Principal First-Line Lifesaving Therapy: Sodium Bicarbonate 8.4% IV (NaHCO3 — Repeat Boluses then ICU Infusion)",
        "dose": "**Immediate indications:** **QRS > 100 ms**, hypotension/shock, ventricular dysrhythmia, TCA seizures, or cardiac arrest (**terminal R > 3 mm in aVR and R/S > 0.7 are supportive risk markers, NOT prerequisites when hypotension, seizures, QRS widening, or dysrhythmia are present!**) · **Initial bolus:** **Sodium Bicarbonate 8.4% IV (1 mEq/mL)** **1–2 mEq/kg IV** (typical adult **50–100 mEq = 50–100 mL** of 8.4%), repeat **q3–5min** while unstable or QRS markedly widened, reassessing 12-Lead ECG and perfusion after each bolus · **Targets & strict ceilings:** **QRS narrowing** & restored perfusion with **arterial pH 7.45–7.55** (**STRICT CEILING: arterial pH ≤ 7.55 and serum Na+ ≤ 155 mEq/L — do NOT chase a completely normal QRS with extra boluses once target pH is reached!**) · **ICU infusion for recurrent QRS widening/instability:** **150 mEq NaHCO3** (3x 50mL vials of 8.4%) in **1L D5W** at **150–250 mL/hr**, titrated to serial ECG, ABG, **Na+, K+, ionized Ca2+**, volume status, and extravasation monitoring · **If intubated:** controlled ventilation assists alkalinization (avoid excessive hyperventilation / severe alkalemia!).",
        "duration": "STAT boluses q3–5min then ICU infusion guided by ECG/ABG",
        "egpNote": "4-strength Egypt NaHCO3 trap: use 8.4% (1 mEq/mL: Sunny Pharma 50mL = 50 mEq, Otsuka 25mL = 25 mEq, or Otsuka 5mL = 5 mEq) — NOT 5% (Mottahedoon 10mL or 500mL bottle ≈ 298 mEq hypernatremia trap!), NOT 4.2% (Pharco B 50mL = 25 mEq half-strength!), and NOT 2.1% (Vacsera quarter-strength!)."
      },
      {
        "drug": "2) Seizure & Agitation Control (IV Benzodiazepines 1st-Line — NEVER Phenytoin!) + Activated Charcoal",
        "dose": "**TCA seizures/agitation (concurrent with NaHCO3 IV):** 1st-line **IV Benzodiazepines** — **Diazepam IV (Neuril / Epival 10mg/2mL: 5–10mg IV)** or **Midazolam IV (Dormicum / Midathetic: 5–10mg IV/IM)** · **Refractory seizures:** secure airway + **Propofol IV (Pofol / Diprivan)** or barbiturates in ICU — **NEVER Phenytoin (worsens Na+-channel blockade and precipitates arrest — matching rx-46!)** · **GI decontamination (CTRC 2026):** single-dose **Activated Charcoal 1 g/kg (max 50g) PO/NG** after early potentially toxic oral ingestion **ONLY if awake protecting airway OR post-intubation** (contraindicated in unprotected CNS depression, vomiting, or ileus/obstruction — NEVER delay resuscitation!).",
        "duration": "Immediate STAT and PRN recurrent seizures",
        "egpNote": "Egypt traps: (1) 50g poisoning-grade Activated Charcoal is hospital ER / Poison Center bulk stock ONLY — Eucarbon is NOT pure charcoal (contains Senna + Rhubarb + Sulfur, matching rx-81!), and retail Char 500mg/Carbonecol anti-gas capsules are unsuitable! (2) Midazolam 3x trap (5mg/mL vs 15mg/3mL), and Valium is PO-only in Egypt (IV = Neuril / Epival — rx-46)!"
      },
      {
        "drug": "3) Hypotension (Noradrenaline IV) + Bicarb-Refractory Ventricular Dysrhythmia (Plain Lidocaine IV ONLY!)",
        "dose": "**Hypotension/shock:** isotonic crystalloids (**Normal Saline 0.9%** or **Ringer Lactate**) + early **Noradrenaline IV** (preferred over Dopamine as TCAs deplete presynaptic norepinephrine stores!) + aggressive correction of acidosis and dysrhythmia · **Refractory ventricular dysrhythmia (VT/VF after NaHCO3 IV):** AHA 2025-recognized safe agent is **Plain Lidocaine IV (Class Ib):** **1–1.5 mg/kg IV** bolus, then **0.5–0.75 mg/kg PRN** (max **3 mg/kg**), maintenance **1–4 mg/min** · **Associated polymorphic VT/TdP:** **Magnesium Sulfate 10% IV (2g = 20 mL)** (see **rx-153**).",
        "duration": "Continuous ICU infusion until rhythm & perfusion stabilize",
        "egpNote": "Fatal Egypt traps: (1) Plain Lidocaine IV ONLY (Pharco B / Otsuka / Kahicaine / Debocaine) — NEVER Lidocaine + Epinephrine (rx-77 & rx-153)! (2) Noradrenaline 2x trap: Levophrine / Mirola / Norepisunny 4mg/4mL vs Mylan 8mg/4mL (rx-78)! (3) Egypt MgSO4 is 10% ONLY (0 of 50% — 4 strengths: EIPICO 1g/10mL, Otsuka 2.5g/25mL, Magnisol 0.5g/5mL, Diasporal 640mg)!"
      },
      {
        "drug": "4) Refractory Shock / Arrest Rescue ONLY: 20% IV Lipid Emulsion (Lipid Emulsion 20% IV) + Early VA-ECMO",
        "dose": "**Lipid Emulsion 20% IV (Intralipid 20% / Smoflipid 20% / Lipofundin 20%):** **Rescue ONLY** after failure of NaHCO3 IV, vasopressors, and standard resuscitation (especially if mechanical support is unavailable; toxicologist-directed): **1.5 mL/kg IV** bolus over 2–3 min (or **100 mL** if > 70 kg), then **0.25 mL/kg/min IV** (watch hypertriglyceridemia, pancreatitis, and lab/ECMO interference!) · **Early VA-ECMO evaluation:** activate **VA-ECMO** early for refractory cardiogenic shock or arrest prior to prolonged low-flow!",
        "duration": "ICU / arrest rescue only",
        "egpNote": "2x Egypt Lipid & TPN trap: registered 20% IV emulsions are Intralipid 20% (500mL) / Smoflipid 20% (100, 250, 500mL) / Lipofundin MCT/LCT 20% — NEVER use 10% (Intralipid 10% / Lipofundin 10% / Lipovenous 10% half-strength!) and NEVER grab 3-chamber TPN bags (Kabiven / SmofKabiven)!"
      }
    ],
    "alternatives": [
      "**Serial ECG Surveillance:** Perform serial **12-Lead ECGs** (q15–30min early, then q1–2h) with continuous telemetry; completely asymptomatic patients with **QRS < 100 ms**, normal vitals, and normal mentation for **≥ 6 hr** rarely develop delayed cardiotoxicity — **EXCEPT sustained-release formulations (e.g., Anafranil / Anafronil SR 75mg, Amitriptine SR 75mg)** or co-ingestions requiring prolonged monitoring!",
      "**Electrolytes During Alkalinization:** Alkalemia shifts **K+** intracellularly and lowers **ionized Ca2+** → monitor closely and replete KCl (**rx-112**) carefully to prevent arrhythmias and seizures!"
    ],
    "neverDo": [
      "NEVER administer **Flumazenil** (precipitates intractable seizures and cardiac arrest in mixed or TCA overdose!), and NEVER give **Physostigmine** (precipitates severe bradyarrhythmia, AV block, and asystole in TCA / wide QRS!).",
      "NEVER administer **Phenytoin** for TCA seizures or arrhythmias (worsens cardiac sodium-channel blockade and triggers arrest — see **rx-46**!), and strictly AVOID **Class Ia/Ic antiarrhythmics** (Procainamide, Flecainide, Quinidine) and **routine Class III (Amiodarone)** in TCA sodium-channel toxicity!",
      "NEVER push **arterial pH > 7.55** or **serum Na+ > 155 mEq/L** chasing a completely normal QRS after target alkalinization is reached, and NEVER wait for **serum TCA levels** before starting NaHCO3 IV!",
      "NEVER give **Activated Charcoal** with an unprotected airway, vomiting, or ileus (and NEVER use **Eucarbon**!), and NEVER infuse **10% Lipid Emulsion**, **TPN bags (Kabiven)**, or **Lidocaine + Epinephrine**!"
    ],
    "disposition": "Any QRS > 100 ms, hypotension, seizures, altered mentation, or SR formulation (Anafronil SR / Amitriptine SR): immediate ICU admission with continuous telemetry and Poison Center consult; asymptomatic immediate-release ingestion with normal ECG (QRS < 100 ms) for ≥ 6 hr: psychiatric evaluation prior to discharge.",
    "patientAdvice": [
      "All intentional ingestions require urgent psychiatric evaluation; keep all antidepressants and enuresis medications (Tryptizol, Anafranil, Tofranil) locked completely out of children's reach."
    ],
    "redFlags": [
      "QRS widening > 100 ms (seizure risk) or > 160 ms (imminent VT/VF risk) or terminal R > 3 mm in aVR",
      "Recurrent seizures, rapid CNS deterioration, or loss of airway protection",
      "Fluid-refractory hypotension or ventricular dysrhythmia despite NaHCO3 IV boluses",
      "Arterial pH > 7.55, Na+ > 155 mEq/L, or hypokalemia / hypocalcemia during NaHCO3 infusion"
    ]
  },

  'rx-163': {
    "title": "Beta-Blocker & Calcium Channel Blocker Overdose + HIET Protocol (AHA 2025 / EXTRIP)",
    "complaint": "Overdose of CCBs (DHP e.g. Amlodipine / Epilat Retard: severe vasoplegia +/- reflex tachycardia; Non-DHP e.g. Verapamil / Isoptin Retard / Diltiazem SR: bradycardia, AV block, myocardial depression + HYPERGLYCEMIA!) or Beta-Blockers (bradycardia, cardiogenic shock + HYPOGLYCEMIA esp. nonselective agents & pediatrics; Propranolol = wide QRS & seizures; Sotalol = QTc prolongation & TdP) — mixed ingestions and sustained-release (SR) formulations are common in Egypt!",
    "prescription": [
      {
        "drug": "1) EARLY High-Dose Insulin Euglycemia Therapy (HIET) in Shock/Myocardial Depression: Regular Insulin IV (1 U/kg Bolus -> 1–10 U/kg/hr) + Dextrose IV + K+ Monitoring",
        "dose": "**Start HIET EARLY** alongside vasopressors (peak inotropy takes 30–60 min — **NEVER wait for Calcium, Atropine, or Glucagon to fail!**) · **Regular Insulin IV (Actrapid / Humulin R / Insulinagypt R / Insuman Rapid):** **1 U/kg IV bolus**, then **1 U/kg/hr IV infusion** (concentrated e.g. 10 U/mL to prevent fluid overload!), **titrated up to 10 U/kg/hr** for perfusion/cardiac output (**AHA 2025!**) · **Concurrent Dextrose IV:** start concurrently if RBS normal/low with **0.5–1 g/kg IV bolus** (**D25%**, **D10%**, or **D50%**), then titrated dextrose infusion (central line for continuous D25%/D50%; target RBS **100–200 mg/dL**; glucose demand is substantial and **persists for hours AFTER stopping HIET!**) · **Strict monitoring:** bedside **RBS q15–30min** during initiation/titration then **q1h** + serial **K+, Mg2+, PO4, lactate, ABG, ECG** (**caution:** HIET shifts K+ intracellularly; replete cautiously in pure HIET when K+ < 2.8–3.0, **BUT in Sotalol toxicity keep K+ > 4.0 because hypokalemia precipitates TdP!**).",
        "duration": "Continuous ICU infusion titrated to perfusion",
        "egpNote": "Egypt market: Actrapid HM 100 IU/mL, Insulinagypt R, Insuman Rapid, and Humulin R (NEVER Mixtard 70/30 or NPH!) + plain Dextrose 10%/25%/50% (rx-26 — NEVER D10% + NaCl 0.9%!) + 4 Egypt KCl strengths (15% 5mL/10mL, 1.5%/3% 25mL; peripheral ≤ 10 mEq/hr, NEVER IV push — rx-44 & rx-112!)."
      },
      {
        "drug": "2) Early Vasopressors (Noradrenaline / Epinephrine IV) + Agent-Directed Adjuncts (Calcium IV / GlucaGen IV / Atropine IV)",
        "dose": "**Early vasopressors (concurrent with HIET!):** **Noradrenaline IV** (**0.05–0.1 mcg/kg/min** titrated — preferred in predominant vasoplegia e.g. Amlodipine/DHP) or **Epinephrine IV** (**0.02–0.05 mcg/kg/min** — adds chronotropy/inotropy in BB and Non-DHP CCB!) · **IV Calcium (CCB adjunct ONLY!):** **(A) Calcium Chloride 10% IV (CENTRAL line preferred — 3x elemental Ca!):** **1–2g (10–20mL) IV** over several min **q10–20min PRN**, or infusion **0.2–0.4 mL/kg/hr** · **(B) Calcium Gluconate 10% IV (peripheral-safe!):** **3–6g (30–60mL) IV q10–20min**, or infusion **0.6–1.2 mL/kg/hr** · **IV Glucagon (BB adjunct ONLY — NEVER delay HIET!):** **GlucaGen 1mg/mL** **3–5mg IV** over 1–2 min (AHA range **2–10mg**), repeat PRN, then infusion **1–15 mg/hr** (or 3–5 mg/hr) + **antiemetic (Ondansetron / Danset 4mg/2mL IV if QTc normal!)** due to high vomiting/aspiration risk and rapid tachyphylaxis! · **Atropine IV (adjunct ONLY — rx-111):** **0.5–1mg IV q3–5min (max 3mg)** for symptomatic bradycardia (often incomplete response!).",
        "duration": "Emergent STAT then ICU titration",
        "egpNote": "Critical Egypt cost & safety traps: (1) GlucaGen 1mg/mL is Egypt's SOLE SKU (~323 EGP/vial -> 3–5 vials/bolus & 15–40+ vials/day = 5,000–13,000+ EGP — NEVER delay HIET waiting for Glucagon!). (2) NEVER inject Calcium Chloride 10% peripherally (severe necrosis!) and NEVER use Cal-D B12 (rx-43)! (3) All Egypt Atropine amps are 1mg/mL (0.1% Memphis = 1mg/mL); watch Noradrenaline 4 vs 8mg (rx-78) and Epinephrine 1 vs 0.25mg/mL (rx-111)!"
      },
      {
        "drug": "3) GI Decontamination (Activated Charcoal + WBI via Fortrans / Macrogol for Stable Patients ONLY!) + Propranolol & Sotalol Specifics",
        "dose": "**Activated Charcoal (CTRC 2026):** **1 g/kg (max 50g) PO/NG** ONLY if airway intact/protected; **additional dose specifically supported for Verapamil (Isoptin Retard)!** · **Whole-Bowel Irrigation (WBI via Fortrans / Macrogol 1.5–2 L/hr PO/NG):** for substantial **SR CCB/BB ingestions (Epilat Retard 20mg / Isoptin Retard 240mg / Diltiazem SR / Telzim)** **ONLY if hemodynamically stable with protected airway** (**STRICTLY CONTRAINDICATED in shock, vomiting, ileus, obstruction, or unprotected airway — cardiac arrest reported after vomiting during WBI!**) · **Propranolol (Inderal) wide QRS/seizures:** **NaHCO3 8.4% IV** (**1–2 mEq/kg** as in **rx-162**) + IV Benzodiazepines! · **Sotalol (Betacor / Betasotal) TdP (rx-153):** immediate unsynchronized defib if unstable + **MgSO4 10% IV (2g)** + **K+ > 4.0** + Overdrive Pacing / **Isoproterenol IV** + **EXTRIP Hemodialysis!**",
        "duration": "Guided by agent and hemodynamic stability",
        "egpNote": "Egypt market: Fortrans 4 sachets (Macrogol 4000, ~66 EGP = 4L) is the most practical/affordable WBI agent vs Prepawest/Moviprep/Movicol; 50g poisoning-grade charcoal is hospital ER stock ONLY (NOT Eucarbon — rx-81!); Egypt MgSO4 is 10% ONLY (0 of 50% — rx-153)!"
      },
      {
        "drug": "4) Rescue Therapies for Refractory Shock/Arrest: Lipid Emulsion 20% IV + Methylene Blue IV (Vasoplegia) + VA-ECMO + EXTRIP HD",
        "dose": "**Lipid Emulsion 20% IV (Intralipid 20% / Smoflipid 20% / Lipofundin 20%):** **Rescue ONLY** after HIET + vasopressors + Calcium fail (lipophilic agents: **Propranolol, Verapamil, Diltiazem**): **1.5 mL/kg IV** bolus over 2–3 min (< 70 kg) or **100 mL** (> 70 kg), then **0.25 mL/kg/min IV** up to 30 min (or 200–250 mL over 15–20 min; watch hypertriglyceridemia, pancreatitis, lab/ECMO interference!) · **Methylene Blue IV (refractory vasoplegic shock e.g. Amlodipine ONLY — NOT primary cardiogenic shock!):** **1–2 mg/kg IV** (repeat hourly PRN or 1 mg/kg/hr, **max cumulative 7 mg/kg** — **CONTRAINDICATED in G6PD deficiency** [severe hemolysis!] & **serotonergic toxicity** [SSRI/TCA/Tramadol]; interferes with SpO2!) · **Early VA-ECMO:** consult early before prolonged low-flow! · **EXTRIP HD (2021):** effective for hydrophilic dialyzable BBs (**Sotalol, Atenolol, Nadolol**) — **NOT Verapamil!**",
        "duration": "ICU / tertiary rescue only",
        "egpNote": "Critical Egypt reality: (1) Methylene Blue IV has 0 retail SKUs in Egypt (only Prisoline Blue eye drops!) — tertiary hospital/compounding stock ONLY! (2) Use 20% Lipid Emulsion ONLY (NEVER 10% or 3-chamber TPN bags like Kabiven!)."
      }
    ],
    "alternatives": [
      "**Bedside Discriminators & Mandatory Observation:** **Hyperglycemia** strongly points to **CCB** toxicity (especially Verapamil), whereas **hypoglycemia** points to **BB** (treat STAT — **rx-26**)! **Sustained-release formulations (Epilat Retard, Isoptin Retard, Diltiazem SR)** can cause delayed shock **12–24 hr** post-ingestion → **mandatory ≥ 24 hr monitored ICU/HDU observation** even if initially asymptomatic!",
      "**Fluid Caution & Pacing:** Avoid aggressive fluid flooding in myocardial depression (precipitates acute pulmonary edema!); **TCP / Transvenous Pacing (rx-111)** may be attempted for severe AV block, though electrical capture frequently fails in severe CCB/BB poisoning!"
    ],
    "neverDo": [
      "NEVER delay **HIET** waiting for Calcium, Atropine, or Glucagon to fail in shock, NEVER rely on **Calcium IV or Atropine alone**, and NEVER stop **Dextrose IV** immediately upon stopping HIET (delayed severe hypoglycemia!).",
      "NEVER perform **WBI (Fortrans)** or give **Activated Charcoal** in shock, vomiting, ileus, or an unprotected airway (fatal aspiration and cardiac arrest reported during WBI!).",
      "NEVER flood fluids in myocardial depression (precipitates pulmonary edema!), and NEVER miss **Propranolol wide QRS (NaHCO3 IV)** or **Sotalol HIET-induced hypokalemia triggering Torsades (rx-153!)**.",
      "NEVER use **Hemodialysis for Verapamil** (non-dialyzable!), NEVER use **20% Lipid Emulsion** routinely first-line (or 10%/TPN!), NEVER inject **Calcium Chloride 10%** peripherally or use **Cal-D B12**, and NEVER give **Methylene Blue** in **G6PD deficiency**, **serotonergic co-ingestion**, or primary cardiogenic shock!"
    ],
    "disposition": "Immediate ICU admission for any shock, symptomatic bradycardia, ECG abnormalities, or SR ingestions (mandatory ≥ 24 hr continuous monitoring even if initially asymptomatic!), with early Toxicology and VA-ECMO consultation (plus Nephrology for Sotalol/Atenolol/Nadolol).",
    "patientAdvice": [
      "Never double up blood pressure or heart medication doses after a missed dose, and store Epilat Retard, Isoptin, Inderal, and Betacor securely away from children and elderly relatives with memory impairment."
    ],
    "redFlags": [
      "Hypotension (SBP < 90), symptomatic bradycardia, or high-grade AV block",
      "Unexplained hyperglycemia with bradycardia (severe Verapamil/CCB toxicity) or hypoglycemia with bradycardia (BB toxicity)",
      "QRS widening > 100 ms or seizures (Propranolol) or QTc prolongation / Torsades de Pointes (Sotalol)",
      "Dyspnea and crackles (Amlodipine non-cardiogenic pulmonary edema or heart failure) or hypoglycemia/hypokalemia during HIET"
    ]
  },

  'rx-164': {
    "title": "Acute & Chronic Salicylate / Aspirin Toxicity (EXTRIP / CTRC 2026)",
    "complaint": "Overdose of Aspirin (Aspocid / Rivo / Ecoprin 325mg EC / Aspirin Protect 100mg EC), pediatric ingestion of topical Methyl Salicylate oils/creams (Moov / Deep Heat / Rubalgine / Algason), or chronic toxicity in elderly/CKD at modest levels — tinnitus, hearing loss, hyperpnea (mixed primary respiratory alkalosis + HAGMA via uncoupling of oxidative phosphorylation), nausea/vomiting, diaphoresis, hyperthermia, delirium/coma, or non-cardiogenic pulmonary edema",
    "prescription": [
      {
        "drug": "1) IV Sodium Bicarbonate Urinary Alkalinization (Sodium Bicarbonate 8.4% IV) + Mandatory Aggressive KCl (K+ > 4.0!)",
        "dose": "**Initial bolus:** **Sodium Bicarbonate 8.4% IV** **1–2 mEq/kg IV** (1–2 mL/kg of 8.4%) · **Urinary alkalinization infusion:** **150 mEq NaHCO3 in 1L D5W** at **1.5–2x maintenance** (~**150–250 mL/hr** in adults) — **exact Egypt mix:** withdraw 150 mL from 1L **D5W** + add **3 vials of 8.4% 50mL (Sunny Pharma)** OR **6 amps of 8.4% 25mL (Otsuka)** + **40 mEq KCl**! · **Strict targets:** **Urine pH 7.5–8.0** + **arterial pH ≤ 7.55** (pause/adjust for severe alkalemia, pulmonary edema, Na+ overload, or uncorrectable hypokalemia — **AVOID forced alkaline diuresis fluid overload!**) · **Mandatory K+ replacement (goal K+ > 4.0 mEq/L, ideally 4.0–4.5):** **hypokalemia makes urinary alkalinization IMPOSSIBLE** (kidneys retain K+ in exchange for H+ -> **paradoxical aciduria**!) — monitor K+, ABG, and urine pH q2h!",
        "duration": "Continuous until levels < 30–40 and clinical recovery",
        "egpNote": "Egypt concentration traps: (1) 4 Egypt NaHCO3 strengths: confirm 8.4% (1 mEq/mL: Sunny Pharma 50mL or Otsuka 25mL/5mL) — NOT 4.2% (Pharco B 50mL half-strength!), 5% (Mottahedoon), or 2.1%! (2) 4 Egypt KCl strengths (15% 5mL = 10 mEq, 15% 10mL = 20 mEq, 1.5% 25mL = 5 mEq, 3% 25mL = 10 mEq; peripheral ≤ 10 mEq/hr, NEVER IV push — rx-44 & rx-112!)."
      },
      {
        "drug": "2) IV Dextrose for CNS Neuroglycopenia (Dextrose 25% / 10% IV Even If RBS Normal!) + Activated Charcoal (SDAC / MDAC)",
        "dose": "**CNS Neuroglycopenia rule (rx-26):** salicylates deplete brain glucose even with normal peripheral blood glucose -> administer **IV Dextrose** (**D25% 100mL = 25g** or **D10% 250mL IV** bolus + D5W base) for **ANY altered mental status, delirium, seizure, or coma EVEN IF RBS is normal!** · **GI decontamination (CTRC 2026):** single-dose **Activated Charcoal 1 g/kg (max 50g) PO/NG** ONLY with protected airway; **Multiple-Dose Activated Charcoal (MDAC, e.g. 25–50g q4h)** is supported by **CTRC 2026** for enteric-coated/extended-release aspirin (**Ecoprin 325mg, Aspirin Protect 100mg, Rivo 100mg EC**), large ingestions, **pharmacobezoars**, or rising serial levels — **NEVER intubate solely to give charcoal!**",
        "duration": "Immediate STAT and MDAC guided by serial levels",
        "egpNote": "Egypt traps: 50g poisoning-grade Activated Charcoal is hospital ER / Poison Center stock ONLY (Eucarbon is NOT pure charcoal — rx-81!); use plain Dextrose 10% or 25% (NEVER D10% + NaCl 0.9%!)."
      },
      {
        "drug": "3) Early EXTRIP Intermittent Hemodialysis (Strictly Preferred Over CRRT!)",
        "dose": "**Activate Nephrology / Dialysis EARLY — Intermittent Hemodialysis (IHD) is strictly preferred over CRRT** for rapid salicylate and acid-base clearance! **EXTRIP HD indications:** (1) acute salicylate **> 100 mg/dL** (regardless of symptoms!) OR **> 90 mg/dL** with impaired renal function (AKI/CKD); (2) **altered mental status, delirium, coma, or seizures**; (3) **new hypoxemia, acute lung injury, or non-cardiogenic pulmonary edema**; (4) **refractory acidemia (arterial pH ≤ 7.20)** or clinical progression despite NaHCO3; (5) **chronic toxicity** with significant symptoms or renal impairment (**clinical status > single lab value!**) · **Post-HD rebound:** continue serial salicylate levels and ABGs post-HD due to delayed enteric-coated/bezoar absorption!",
        "duration": "Emergent IHD with post-dialysis rebound surveillance"
      },
      {
        "drug": "4) THE FATAL INTUBATION TRAP — Avoid Intubation If Breathing; Arrange HD Beforehand If Unavoidable!",
        "dose": "**Why intubation kills salicylate patients:** compensatory hyperventilation keeps arterial pH safe and keeps ionized salicylate out of the brain; sedation, paralysis, apnea, or low ventilator minute ventilation abruptly raises **PaCO2** -> drops **arterial pH** -> shifts salicylate to lipid-soluble non-ionized form -> **catastrophic CNS trapping, refractory seizures, and cardiac arrest!** · **Strict guardrails:** **avoid intubation** for isolated AMS if airway reflexes and ventilation are intact · **If strictly unavoidable** (respiratory exhaustion, hypoxemia, unprotected airway): (1) **notify Toxicology/Nephrology & arrange Hemodialysis BEFORE induction!** (2) give pre-induction **NaHCO3 8.4% IV** bolus; (3) **avoid prolonged apnea & NEVER allow permissive hypercapnia!** (4) immediately **match or exceed pre-intubation minute ventilation & PaCO2** with serial ABGs + **emergent HD!**",
        "duration": "Critical ER/ICU airway guardrail"
      }
    ],
    "alternatives": [
      "**Lab Traps & Chronic Toxicity:** A single early salicylate level is **NEVER safe** (enteric-coated **Ecoprin 325mg / Aspirin Protect 100mg / Rivo 100mg EC** and bezoars delay peaks 12–24 hr -> **repeat serial levels q2h** until two consecutive falling levels!); salicylate interference can also cause **spurious hyperchloremia / falsely normal Anion Gap** on certain analyzers! In **elderly/CKD patients**, lethal chronic toxicity occurs at modest levels (**30–40 mg/dL**)!",
      "**Lethal Egypt Pediatric Trap — Topical Methyl Salicylate Oils/Creams:** **5 mL (1 tsp) of 98% Oil of Wintergreen ≈ 7,000 mg Aspirin** — fatal to a toddler! Ingestion (or heavy occluded application on broken skin) of concentrated topical rubefacients (**Moov cream, Deep Heat, Rubalgine 15%, Radian, Algason**) causes severe systemic toxicity requiring serial levels, alkalinization, and early HD readiness!"
    ],
    "neverDo": [
      "STRICTLY CONTRAINDICATED: **Acetazolamide (Cidamex / Diamox)** in salicylate toxicity (worsens systemic metabolic acidosis while alkalinizing urine -> drives non-ionized salicylic acid into the brain -> **cerebral edema, seizures, and death!**).",
      "NEVER casually intubate or allow **apnea, permissive hypercapnia**, or standard low minute ventilation (precipitates abrupt acidemia -> fatal CNS trapping and arrest!), and NEVER intubate solely to administer charcoal!",
      "NEVER attempt urinary alkalinization without correcting **K+ > 4.0 mEq/L** (causes paradoxical aciduria!), and NEVER cause **forced alkaline diuresis** fluid overload (worsens pulmonary edema!) or push **arterial pH > 7.55**!",
      "NEVER exclude toxicity from a single early salicylate level (enteric-coated Ecoprin/Aspirin Protect & bezoar trap!) or a **falsely normal Anion Gap** (spurious chloride analyzer trap!), and NEVER withhold **IV Dextrose** for AMS because peripheral RBS is normal!"
    ],
    "disposition": "Immediate ICU / Poison Center admission for all symptomatic or significant acute/chronic salicylate ingestions, with early Intermittent Hemodialysis mobilization and q2h serial salicylate levels, ABG, K+, and urine pH monitoring.",
    "patientAdvice": [
      "Store all aspirin tablets and topical rubefacient creams/oils (Moov, Deep Heat, Rubalgine, Algason) locked high out of children's reach — a single teaspoon of methyl salicylate oil can be lethal to a child.",
      "Older adults and CKD patients should review all analgesics and aspirin products with their clinician to prevent occult chronic toxicity, and seek urgent ER care for persistent tinnitus or unexplained rapid breathing."
    ],
    "redFlags": [
      "Any altered mental status, delirium, seizures, or coma (CNS neuroglycopenia + immediate HD indication!)",
      "Severe tachypnea progressing to slowing respiration/exhaustion, hypoxemia, or pulmonary edema (imminent arrest risk!)",
      "Arterial pH ≤ 7.20, acute level > 100 mg/dL (or > 90 with renal impairment), or rising levels despite therapy",
      "Hyperthermia > 39–40°C or any pediatric ingestion of topical Methyl Salicylate oil/cream (Moov / Deep Heat / Algason)"
    ]
  },

  'rx-165': {
    "title": "Methanol & Ethylene Glycol Poisoning — Toxic Alcohols (EXTRIP 2014 & 2023)",
    "complaint": "Ingestion of bootleg/adulterated alcohol (Methanol) or antifreeze/solvents (Ethylene Glycol) presenting with early High Osmolar Gap transitioning to severe HAGMA — Methanol: blurred/snowstorm vision, scotomata, optic disc hyperemia, blindness, and putaminal necrosis; Ethylene Glycol: flank pain, AKI, calcium oxalate crystals, and POC Lactate Gap trap — start ADH blockade STAT and NEVER wait for toxic alcohol levels!",
    "prescription": [
      {
        "drug": "1) IMMEDIATE ADH Blockade Without Waiting for Levels: Practical Egypt Ethanol Protocol (Fomepizole = 0 SKUs in Egypt!)",
        "dose": "**Start STAT on clinical/lab suspicion — NEVER wait for Methanol/EG levels!** · **(A) Practical Egypt Protocol — Compounded Medical Ethanol (when Fomepizole unavailable):** **Load:** **0.6 g/kg ethanol** (pharmacy-compounded **10% Ethanol in D5W IV** via central line over 1 hr, or diluted **~20% oral/NG** pharmaceutical/food-grade ethanol if IV unavailable — higher aspiration/absorption risk!) · **Maintenance:** **~66 mg/kg/hr** (non-drinker) or **100–154 mg/kg/hr** (chronic drinker), titrated to **serum ethanol 100–150 mg/dL** (check q1–2h initially, then q2–4h) · **DURING HEMODIALYSIS (HD):** **DOUBLE maintenance infusion rate** (or add ~7.2 g/hr) + hourly ethanol checks! · **Strict safety monitoring:** frequent **RBS** + dextrose (severe hypoglycemia risk, esp. children — **rx-26**!), airway protection, and respiratory monitoring · **(B) Global Preferred — Fomepizole (only if stocked in tertiary poison centers; 0 retail SKUs in Egypt!):** **15 mg/kg IV** load over 30 min -> **10 mg/kg IV q12h x 4 doses** -> **15 mg/kg IV q12h** thereafter (autoinduction); **during intermittent HD: redose q4h!**",
        "duration": "Continuous until acidosis resolves & level < 20 mg/dL",
        "egpNote": "Lethal Egypt traps: (1) Fomepizole has 0 retail SKUs in Egypt — LETHAL LOOK-ALIKE TRAP: US brand Antizol vs Egypt's registered Antizole (Albendazole dewormer — NEVER confuse them!). (2) 0 retail medical IV Ethanol SKUs — NEVER ingest or inject retail 70% topical rubbing alcohol/sanitizer/cologne (toxic denaturants/methanol/isopropanol!)."
      },
      {
        "drug": "2) Specific Metabolic Cofactors: Methanol (Leucovorin / Calcium Folinate IV) · Ethylene Glycol (Thiamine + Pyridoxine IV)",
        "dose": "**Methanol (enhances toxic Formate clearance & protects optic nerve):** **Leucovorin (Calcium Folinate / Folinic Acid) 1 mg/kg (max 50mg) IV q4–6h** (widely registered in Egypt — 18 IV SKUs!); if unavailable only: **Folic Acid 50mg PO/NG q6h** (= 10x 5mg tabs; 0 pure IV Folic Acid in Egypt!) · **Ethylene Glycol (diverts Glyoxylate away from nephrotoxic Oxalate):** **Thiamine (Vit B1) 100mg IV q6h** + **Pyridoxine (Vit B6) 50mg IV q6h** (from hospital/poison-center sterile single-agent stock!).",
        "duration": "q4–6h until toxin completely cleared",
        "egpNote": "Egypt formulary traps: (1) 33x vial trap in Leucovorin / Calcium Folinate IV (30mg up to 1,000mg / 1g vials: Folinobiogen 50/100/300mg, Calcifolinon 50/100mg, Bendafolin 50mg, Calcium Folinate Stada 100–1000mg, Nyrin 50mg) — verify total vial mg carefully before drawing 50mg! (2) 0 pure retail IV Thiamine or Pyridoxine SKUs in Egypt (matching rx-26): IV-labeled B-complex amps (Becozyme / Becorenz / B-Com IM/IV, Soluvit N IV) have low B1/B6 (~3–10mg/amp) — NEVER inject IM-only Neurobion / Tri-B / Neurovit / Neurorubine IV, and Betolvex is pure B12 (ZERO B1/B6)!"
      },
      {
        "drug": "3) Emergent Intermittent Hemodialysis (IHD Preferred!) — Exact EXTRIP 2014 Methanol & EXTRIP 2023 Ethylene Glycol Criteria",
        "dose": "**Mobilize Nephrology / Dialysis STAT (Intermittent HD is far faster & preferred over CRRT!):** · **(A) EXTRIP 2014 Methanol criteria:** coma, seizures, **new visual deficit**, **arterial pH ≤ 7.15**, persistent acidosis, **Anion Gap > 24 mmol/L**, impaired renal function (**rx-58**), OR methanol **> 70 mg/dL (w/ Fomepizole)** / **> 60 mg/dL (w/ Ethanol)** / **> 50 mg/dL (no ADH blocker)** · **(B) EXTRIP 2023 UPDATED Ethylene Glycol criteria:** coma, seizures, **KDIGO Stage 2–3 AKI**, **Glycolate > 12 mmol/L** (suggest 8–12), **Anion Gap > 27 mmol/L** (suggest 23–27), **Osmolar Gap > 50** (recommend w/ Ethanol; suggest w/ Fomepizole), **EG > 310 mg/dL (> 50 mmol/L)** (recommend w/ Ethanol; suggest w/ Fomepizole), OR **> 62 mg/dL (> 10 mmol/L) with NO antidote**! *(CRITICAL UPDATE: the old EG > 50 mg/dL cutoff is OUTDATED when Fomepizole is given!)* · **Stop HD when:** **AG < 18 mmol/L** (or EG < 4 mmol/L) with clinical & acid-base recovery!",
        "duration": "Emergent IHD sessions until stop criteria met"
      },
      {
        "drug": "4) Sodium Bicarbonate 8.4% IV for Acidemia (pH < 7.30) + Strict Selective Calcium Gluconate 10% Rule in EG!",
        "dose": "**Sodium Bicarbonate 8.4% IV:** for significant metabolic acidemia (**pH < 7.30** — **1–2 mEq/kg IV** bolus +/- infusion) — especially critical in **Methanol** (ionizes formate, limiting optic nerve/CNS penetration!), **NEVER delaying Hemodialysis!** · **Calcium in Ethylene Glycol (Calcium Gluconate 10% IV):** **do NOT replace asymptomatic hypocalcemia** (accelerates calcium oxalate precipitation in kidneys & brain!) — give **10–20 mL (1–2g) IV slow** **ONLY** for **symptomatic hypocalcemia, tetany, seizures, or QTc/ECG changes (rx-112)!**",
        "duration": "Guided by arterial pH & symptomatic hypocalcemia",
        "egpNote": "Egypt traps: confirm NaHCO3 8.4% (1 mEq/mL — NOT 4.2%, 5%, or 2.1%!), and use Calcium Gluconate 10% (Misr / Calcionate — NEVER Cal-D B12 — rx-43 & rx-112!)."
      }
    ],
    "alternatives": [
      "**Diagnostic Lab Traps (rx-84):** Assess **Osmolar Gap (OG)** and **Anion Gap (AG)** together: early presentation = high OG with normal AG; late presentation = severe HAGMA with falling/normal OG (**normal early AG OR falling OG does NOT exclude poisoning!**) · **Ethylene Glycol Lactate Gap Trap:** Glycolate causes a **falsely elevated POC blood-gas lactate** vs normal/much lower central-lab lactate — a golden bedside clue! And **absent urinary calcium oxalate crystals do NOT exclude EG!**",
      "**Isopropanol Differentiator:** Causes high Osmolar Gap + ketonemia/ketonuria + CNS depression **WITHOUT HAGMA** -> supportive care only (no ADH blocker required!)."
    ],
    "neverDo": [
      "NEVER wait for **serum Methanol or Ethylene Glycol levels** (or positive urinary oxalate crystals) before starting ADH blockade (**Ethanol / Fomepizole**) and mobilizing Hemodialysis!",
      "NEVER administer **Activated Charcoal** for pure toxic alcohol ingestions (poorly adsorbed; unnecessary aspiration risk!).",
      "NEVER confuse US **Antizol (Fomepizole, 0 SKUs in Egypt)** with Egyptian **Antizole (Albendazole dewormer!)**, and NEVER give retail **70% rubbing alcohol/hand sanitizer/cologne** as an ethanol substitute!",
      "NEVER inject IM-only **Neurobion / Tri-B / Neurovit** IV or use **Betolvex** (pure B12!) as Thiamine/Pyridoxine, and NEVER forget to **DOUBLE the Ethanol infusion rate (or redose Fomepizole q4h) during Hemodialysis!**",
      "NEVER administer **IV Calcium** for asymptomatic hypocalcemia in Ethylene Glycol (worsens renal/CNS calcium oxalate precipitation!), and NEVER exclude toxic alcohols based on an early normal AG or late falling OG!"
    ],
    "disposition": "Immediate ICU admission at a facility with emergent Intermittent Hemodialysis (IHD) capability, serial ABG/AG/RBS/renal function monitoring, ophthalmology evaluation (Methanol), and Poison Center consultation.",
    "patientAdvice": [
      "Unregulated/bootleg alcohol and automotive antifreeze can cause permanent blindness, kidney failure, or death; seek emergency care immediately for any visual blurring or suspected exposure and inform the clinician honestly — every minute protects vision and kidneys."
    ],
    "redFlags": [
      "Blurred vision, snowstorm/snowfield vision, scotomata, or optic disc hyperemia (Methanol optic neuropathy!)",
      "Severe metabolic acidosis (pH ≤ 7.15 or AG > 24–27) or marked discrepancy between POC and lab lactate (Lactate Gap)",
      "Flank pain, oliguria, rapidly rising creatinine (KDIGO Stage 2–3 AKI), or tetany/seizures/QTc prolongation",
      "Coma, seizures, or sudden hypoglycemia/respiratory depression during therapeutic Ethanol infusion"
    ]
  },

  'rx-166': {
    "title": "Benzodiazepine & Anticholinergic Overdose (AHA 2025 / ToxIC 2026)",
    "complaint": "Sedative-hypnotic toxidrome (drowsiness or coma, ataxia, slurred speech, respiratory depression especially with opioids/alcohol) · or Anticholinergic toxidrome (tachycardia, mydriasis, hyperthermia, flushed dry skin with anhidrosis and dry axillae, agitated delirium/hallucinations/picking Carphologia, ileus, and urinary retention)",
    "prescription": [
      {
        "drug": "1) Initial Stabilization, Mandatory 12-Lead ECG & Opioid Co-Ingestion Rule (Naloxone IV/IM FIRST Before Flumazenil!)",
        "dose": "• **Immediate Assessment & Monitoring:** Continuous cardiac monitor, SpO2, capnography (ETCO2), **STAT fingerstick RBS (rx-26)**, core temp, and **mandatory 12-lead ECG** for any unknown, mixed, antimuscarinic, or cardiotoxic ingestion (evaluate QRS > 100 ms, R in aVR, and QTc — **routine urine drug screens do NOT exclude intoxication!**)\n• **Benzodiazepine Overdose 1st-Line:** **Supportive airway & ventilatory care** — supplemental O2, airway positioning, assisted bag-mask ventilation, or **endotracheal intubation** if airway reflexes are lost or hypoventilation/hypercapnia persists.\n• **Opioid Co-Ingestion Rule (rx-110):** Whenever respiratory depression, pinpoint pupils (miosis), or suspected opioid/Tramadol co-ingestion is present → administer **Naloxone (Rescuerix / Xeropium 0.4mg/mL IV/IM) FIRST before considering Flumazenil!** Dose: **0.2–2mg IV/IO/IM** (or 2–4mg IN where available) **q2–3min PRN** titrated to adequate breathing and airway reflexes (NOT abrupt full arousal to avoid severe withdrawal!).",
        "duration": "Immediate STAT resuscitation & monitoring",
        "egpNote": "Egypt market traps (matches rx-110): Narcan nasal spray is unregistered (0 SKUs) — use injectable Naloxone (Rescuerix / Xeropium 0.4mg/mL IV/IM)! Remember common Egyptian oral benzos (Rivotril / Amotril, Xanax, Calmepam, Lexotanil, Valinil / Neuril) rarely cause fatal apnea alone unless mixed with opioids, Tramadol PO, or alcohol!"
      },
      {
        "drug": "2) Flumazenil 0.5mg/5mL IV (Benzovieri / Anexnil / Rotamazenil / Anexate IV) — Strict Narrow Guardrails (Penninga RR 3.81)!",
        "dose": "• **Strictly Restricted Indication ONLY:** Confirmed, **clearly isolated benzodiazepine overdose** (e.g., iatrogenic procedural oversedation or confirmed naive accidental/pediatric ingestion) **ONLY AFTER excluding ALL high-risk features:** **NO** chronic benzodiazepine dependence/tolerance, **NO** seizure disorder or recent seizure, **NO** mixed or proconvulsant co-ingestion (**TCA such as Tryptizol/Anafranil, Tramadol, Bupropion, Diphenhydramine, cocaine, or unknown polysubstance ingestion!**), **NO** wide QRS (> 100 ms) or conduction disease on ECG, and immediate airway, seizure, and cardiac resuscitation equipment at bedside!\n• **Dose (AHA 2025):** **Flumazenil 0.2mg (= 2mL) IV over 30 sec**, cautiously titrated (0.3mg then 0.5mg q1min) **up to 1mg total** (rarely up to 3mg in procedural reversal)\n• **Evidence & Resedation Trap:** **Penninga 2015 meta-analysis** (13 RCTs, 994 pts) showed increased adverse events (**RR 2.85**) and **serious adverse events (RR 3.81)** including refractory **Precipitated Seizure** / status epilepticus and fatal arrhythmias! Because Flumazenil has a shorter half-life (~50 min) than most benzos → **monitor closely ≥ 2–4h for resedation!**",
        "duration": "Cautious titrated bolus + ≥ 2–4h resedation monitoring",
        "egpNote": "Egypt market reality: ALL 5 registered Flumazenil IV SKUs share one concentration 0.5mg/5mL (= 0.1mg/mL, so 0.2mg = 2mL of ANY brand!) with a 24x price spread: Benzovieri (~85 EGP/amp), Anexnil (~60 EGP/amp), Rotamazenil vs Anexate (~409 EGP/amp)!"
      },
      {
        "drug": "3) Antimuscarinic Toxidrome: ECG-Directed NaHCO3 8.4% IV + Egypt 1st-Line IV Benzodiazepines + Active Cooling + Foley!",
        "dose": "• **First — ECG-Directed Na-Channel Blockade Care (rx-162):** If 12-lead ECG shows **wide QRS > 100 ms** (e.g., **Diphenhydramine** or **TCA** blockade) → **Sodium Bicarbonate 8.4% IV (NaHCO3 8.4% = 1 mEq/mL) 50–150 mEq IV** (1–2 mEq/kg bolus repeated q3–5min until QRS narrows; strict ceiling **arterial pH ≤ 7.55** and **Na+ ≤ 155 mEq/L** — AHA 2025!), correct K+/Mg2+/Ca2+/acidosis, and avoid all QT-prolonging drugs!\n• **Second — 1st-Line Therapy for Antimuscarinic Delirium:**\n  - **Titrated IV Benzodiazepines:** **Diazepam IV (Neuril / Epival 10mg/2mL IV): 5–10mg IV q10–15min PRN** OR **Midazolam IV (Dormicum / Midathetic 5mg vs 15mg/3mL IV): 2–5mg IV q10–15min PRN** — safe even in TCA or mixed overdose; controls agitation, seizures, and hyperthermic muscle activity!\n  - **Active Cooling & Hydration (rx-146):** Evaporative cooling and ice packs for hyperthermia (**NO antipyretics Cetal/Brufen!**) + IV **Normal Saline 0.9%** or **Ringer Lactate** + screen for **Rhabdomyolysis** (CK, K+, Cr, urinalysis)\n  - **Mandatory Bladder Scan + Foley Catheter:** **Urinary Retention** is a classic hidden driver of severe refractory agitation — bladder decompression frequently calms the patient rapidly!",
        "duration": "Titrated IV therapy & close monitoring until delirium resolves",
        "egpNote": "Egypt market traps: (1) Verify Sodium Bicarbonate 8.4% IV (Sunny Pharma 50mL = 50 mEq / Otsuka 25mL = 25 mEq) vs half-strength 4.2% or 5%! (2) 3x Midazolam trap (Dormicum / Midathetic 5mg vs 15mg/3mL IV)! (3) Common Egyptian anticholinergic culprits: Parkinol / Trixy (Trihexyphenidyl); Akineton / Kinoprid (Biperiden); Cogentin 2mg (Benztropine); Sultan 50mg / Nerhacomine (Diphenhydramine — 0 IV SKUs in Egypt!); Allergyl (= Chlorpheniramine, NOT Diphenhydramine!); Buscopan (Hyoscine); Atropine (rx-79); Datura plant; Tryptizol (Amitriptyline); Seroquel (Quetiapine); Zyprexa (Olanzapine)!"
      },
      {
        "drug": "4) Physostigmine (= 0 SKUs in Egypt!), Rivastigmine (Exelon PO/Patch — ToxIC 2026 Caution) & Neostigmine Ban!",
        "dose": "• **Physostigmine (0.5–1mg slow IV, wait ≥ 10–15min, max 0.5–2mg):** Internationally reserved **ONLY** for severe pure antimuscarinic delirium with **narrow QRS (< 100 ms)**, NO TCA/Na-channel blocker, NO bradycardia/AV block, NO asthma/bronchospasm, and NO mixed/proconvulsant ingestion, with bedside Atropine IV and cardiac monitor. **CRITICAL EGYPT REALITY:** **Physostigmine = 0 SKUs in Egypt!** Therefore **titrated IV Benzodiazepines + active cooling + Foley + supportive ICU care** are Egypt's 1st-line standard!\n• **FATAL SUBSTITUTION BAN:** **NEVER substitute Neostigmine (Epistigmin / Amostigmine) or Pyridostigmine (Mestinon)** for Physostigmine — quaternary amines **do NOT cross the blood-brain barrier (BBB)** and cause severe peripheral cholinergic crisis (bradycardia, bronchorrhea, bronchospasm) without reversing central delirium!\n• **Rivastigmine (Exelon PO/Patch — Specialist-Only):** Used abroad during Physostigmine shortages (e.g., 3–6mg PO or patch for pure narrow-QRS < 100 ms only), **HOWEVER the ToxIC Core Registry 2026 study showed NO reduction in intubation or rhabdomyolysis!** Slow onset (1–2h PO, 8–16h patch) → **toxicologist/ICU specialist-only** consideration, NOT an equivalent first-line substitute!",
        "duration": "Specialist Toxicology / ICU consultation only",
        "egpNote": "Physostigmine = 0 SKUs in Egypt! Rivastigmine (Exelon PO/Patch) is registered locally only as a slow-onset specialist backup in pure narrow-QRS cases (not ER 1st-line), and NEVER substitute Neostigmine (Epistigmin)!"
      }
    ],
    "alternatives": [
      "Bedside toxidrome discrimination: **Anticholinergic Toxidrome** features **dry skin/axillae (anhidrosis)**, hypoactive bowel sounds (**ileus**), urinary retention, and picking behavior (**Carphologia**) — unlike **Sympathomimetic Toxidrome** (**diaphoresis**, hyperactive bowel sounds), **Serotonin Syndrome** (lower-limb **clonus**, diaphoresis), and **Neuroleptic Malignant Syndrome** (lead-pipe rigidity); remember excessive **Atropine** in organophosphate poisoning (**rx-79**) also causes anticholinergic delirium!",
      "For large early oral ingestions (< 1–2h) with an **intact or protected airway**: consider hospital/poison-center 50g **Activated Charcoal** slurry (**NOT** retail **Eucarbon** containing Senna/Rhubarb/Sulfur — matches **rx-81** & **rx-162**!), and always exclude hypoglycemia (**rx-26**), hypoxia, and CNS infection in acute delirium (**rx-149**)."
    ],
    "neverDo": [
      "NEVER administer **Flumazenil** in chronic benzodiazepine users, unknown/mixed polysubstance overdose, **TCA / Tramadol / Bupropion / Diphenhydramine / cocaine** co-ingestion, seizure history, or wide **QRS > 100 ms** (**Penninga RR 3.81** serious AE — refractory **Precipitated Seizure** & fatal arrhythmias!), and NEVER give Flumazenil before ruling out opioid co-ingestion (**Naloxone FIRST — rx-110**)!",
      "NEVER discharge immediately after **Flumazenil** without **≥ 2–4h monitoring for resedation**, and NEVER rely on routine urine drug screens (UDS) to exclude toxicity!",
      "NEVER substitute **Neostigmine (Epistigmin)** or **Pyridostigmine** for **Physostigmine** (0 SKUs in Egypt — quaternary amines do NOT cross the BBB!), and NEVER give Physostigmine or **Rivastigmine** with **QRS > 100 ms**, **TCA co-ingestion**, bradycardia/AV block, or asthma/bronchospasm!",
      "NEVER use **unmedicated physical restraint** (especially **Prone Restraint — rx-149**) in agitated antimuscarinic delirium (worsens hyperthermia, rhabdomyolysis, and acidosis!), NEVER give routine **Haloperidol** or antipsychotics (worsens anticholinergic burden & QTc!), and NEVER rely on antipyretics (**Cetal/Brufen**) instead of active cooling (**rx-146**) or overlook **Foley catheterization** for urinary retention!"
    ],
    "disposition": "Admit to **ICU / Toxicology Step-Down** for respiratory depression/intubation, persistent delirium or hyperthermia, wide **QRS > 100 ms** or arrhythmias, **Rhabdomyolysis**, or mixed co-ingestion (**rx-162** / **rx-110**); mild isolated sedative ingestions require observation until full return to baseline (and ≥ 2–4h post-Flumazenil for resedation) plus mandatory psychiatric evaluation for intentional self-harm.",
    "patientAdvice": [
      "Keep all sedatives, sleeping pills, allergy/cold syrups, eye drops, and antiparkinsonian drugs locked away from children, and never combine tranquilizers with opioids, Tramadol, or alcohol.",
      "Intentional overdose or misuse of sedatives or anticholinergics (such as Trihexyphenidyl/Parkinol) requires confidential psychiatric and addiction follow-up after emergency stabilization."
    ],
    "redFlags": [
      "Wide QRS (> 100 ms), terminal R wave in aVR, prolonged QTc, or ventricular arrhythmia on 12-lead ECG (Sodium Bicarbonate 8.4% IV and rx-162 STAT!)",
      "Core temp ≥ 39–40°C, severe persistent agitation, or rising CK/dark urine (active cooling, titrated IV Benzodiazepines, and rhabdomyolysis care!)",
      "Hypoventilation, rising ETCO2, loss of airway reflexes, or resedation after Flumazenil or Naloxone (intubation and ICU admission!)"
    ]
  },

  'rx-167': {
    "title": "Acute Alcohol, Opioid/Tramadol & Sedative Withdrawal + Delirium Tremens (ASAM / BAP 2026 / ACEP)",
    "complaint": "Alcohol/sedative withdrawal: 6–24h (tremor, anxiety, diaphoresis, tachycardia, HTN) -> 12–48h (withdrawal seizures & alcoholic hallucinosis with relatively preserved sensorium) -> 48–96h Delirium Tremens (delirium + severe autonomic hyperactivity + hallucinations + hyperthermia — ICU emergency!) · or Opioid/Tramadol withdrawal (COWS: mydriasis, piloerection, rhinorrhea/yawning, vomiting/diarrhea, myalgias, and tachycardia)",
    "prescription": [
      {
        "drug": "1) 1st-Line for Alcohol Withdrawal & Delirium Tremens (DTs): Diazepam IV/PO (Target RASS 0 to -1) + Egypt Liver Reality!",
        "dose": "• **Exclude Lethal Mimics FIRST:** Check **RBS (rx-26)**, SpO2, temp, electrolytes/Mg2+/PO4, LFTs, ECG, and exclude sepsis, meningitis, ICH, hepatic encephalopathy, and toxins (**rx-149**)!\n• **Monitoring Scale:** Use **CIWA-Ar** (treat if **≥ 8–10**) ONLY in communicative, cooperative patients — **CIWA-Ar is unreliable in non-communicative/delirious patients!** In **Delirium Tremens**, titrate to **RASS 0 to -1** (calm, lightly drowsy, easily arousable — check respiratory drive before every dose!)\n• **Diazepam (Egypt 1st-Line IV & PO):**\n  - **Symptom-Triggered (CIWA-Ar ≥ 8–10):** **Diazepam 5–20mg PO/IV** (**Valinil / Farcozepam / Neuril PO** or **Neuril / Epival 10mg/2mL IV**) q1–2h PRN\n  - **Front-Loading (history of DTs/seizures or rapid/severe progression):** **Diazepam 10–20mg PO/IV q1–4h**, and in severe **Delirium Tremens** titrate **5–10–20mg IV q5–10min** to **RASS 0 to -1**\n• **Severe Hepatic Dysfunction / Elderly (ACG 2023 + Egypt Market!):** Internationally **Lorazepam 2–4mg PO/IV** is preferred (conjugates to inactive metabolites), **HOWEVER in Egypt Lorazepam IV = 0 (and Ativan = 0)!** Only oral **Apo-Lorazepam 2mg PO** is registered (use **2–4mg PO** for mild-moderate cirrhotic withdrawal); when IV is required in advanced cirrhosis, use cautious reduced-dose **Diazepam IV** or titrated **Midazolam IV (Dormicum / Midathetic 5mg vs 15mg/3mL)** under close airway monitoring!",
        "duration": "Close titration until symptom control (RASS 0 to -1)",
        "egpNote": "Critical Egypt traps: (1) Lorazepam IV = 0 (Apo-Lorazepam 2mg PO ONLY); (2) Pure Chlordiazepoxide (Librium) = 0 SKUs in Egypt! Librax / Cloxide / Epirax are GI combos with Clidinium (anticholinergic!) — NEVER give high-dose Librax for withdrawal (causes Clidinium delirium & urinary retention!); (3) 3x Midazolam trap (5mg vs 15mg/3mL)!"
      },
      {
        "drug": "2) Benzo-Refractory Delirium Tremens (> 40mg Diazepam/hr — BAP 2026): Phenobarbital IV / Propofol / Dexmedetomidine ICU!",
        "dose": "• **Immediate ICU Escalation Trigger:** Persistent severe agitation/autonomic storm despite **> 40mg/hr diazepam equivalents** (**BAP 2026**):\n• **Phenobarbital IV (Hospital ICU/NICU Tender Stock ONLY!):** **10–15 mg/kg IV load** OR **130mg IV q15–30min (x2 PRN) / 260mg IV bolus** in airway-ready ICU (avoid severe liver impairment; beware additive respiratory depression with benzos!)\n• **Propofol IV (Pofol / Diprivan):** **ONLY for mechanically ventilated ICU patients** (direct GABA-A & NMDA activity)\n• **Dexmedetomidine IV (Precedex 200mcg/2mL / Medrelaxmidine 200mcg/50mL):** **ICU autonomic adjunct ONLY** to blunt sympathetic storm/tachycardia and spare benzo doses — **does NOT treat GABA deficit or prevent Withdrawal Seizures!** (Monitor bradycardia & hypotension!).",
        "duration": "ICU escalation under continuous airway monitoring",
        "egpNote": "Fatal Egypt market trap: Phenobarbital IV = 0 in retail pharmacies (select tertiary ICU/NICU tender stock ONLY) — the sole retail injectable is Sominaletta 40mg/mL IM which is IM-ONLY and NEVER IV! Precedex and Medrelaxmidine ARE registered IV ICU options."
      },
      {
        "drug": "3) Mandatory Parenteral Thiamine (Before/With Glucose!) + MgSO4 10% + KCl + Folic Acid + Na+ ODS Cap (rx-84)!",
        "dose": "• **Thiamine IV/IM (CMAJ 2023):** Administer **BEFORE or CONCURRENTLY with glucose** (**NEVER delay lifesaving Dextrose in acute hypoglycemia — rx-26!**):\n  - **Prophylaxis (at-risk inpatients / withdrawal):** **200–300mg/day IV/IM** (x 3–5d then PO)\n  - **Suspected Wernicke's Encephalopathy** (confusion, ataxia, ophthalmoplegia/nystagmus — classic triad often incomplete!): **500mg IV TID (q8h) x 2–3 days** then 250mg IV/IM daily x 3–5d!\n• **Electrolytes & Fluids:** Balanced crystalloids + **Magnesium Sulfate 10% IV (MgSO4 10% 2g = 20mL EIPICO/Otsuka — NEVER 50%! — rx-112)** + **KCl IV** (4 Egypt strengths; peripheral ≤ 10 mEq/hr, NEVER IV push!) + PO4 + **Folic Acid 5mg PO OD** (0 pure IV folic acid in Egypt)\n• **Hyponatremia ODS Ceiling (rx-84):** Chronic alcohol/malnutrition carries extreme **ODS** risk → strictly cap Na+ rise at **≤ 6–8 mEq/L per 24h**!",
        "duration": "Prophylaxis 3–5d (or 500mg TID x 2–3d for Wernicke)",
        "egpNote": "Egypt Thiamine trap (matches rx-26): Pure Thiamine IV = 0 in retail pharmacies (use hospital/ICU tender pure 100mg/mL Thiamine stock for 200–500mg IV dosing!). Retail IV-labeled B-complex amps (Becozyme / Becorenz / B-Com IM/IV, Soluvit N IV) hold only ~3–10mg B1/amp (inadequate for Wernicke/DT!). NEVER inject IM-only Neurobion / Tri-B / Neurovit IV, and Betolvex is pure B12 (ZERO Thiamine)!"
      },
      {
        "drug": "4) Acute Opioid & Tramadol Withdrawal (COWS 0–48): Egypt Lofexidine PO (Detoxydine / Hopdetox) + Symptomatic Care!",
        "dose": "• **Score Severity via COWS (0–48):** 0–4 minimal, 5–12 mild, 13–24 moderate, 25–36 moderately severe, > 36 severe (verify **objective signs:** mydriasis, **piloerection**, rhinorrhea/yawning, vomiting/diarrhea, tachycardia)\n• **Alpha-2 Agonist for Autonomic Storm (Egypt Registered Option!):** **Lofexidine (Detoxydine 0.2mg PO / Hopdetox 0.2mg PO): 0.4–0.6mg PO q6h** (max 2.4mg/d; less hypotension than Clonidine!) OR Clonidine 0.1–0.2mg PO q4–8h PRN where available (**HOLD if SBP < 90 or HR < 55; check BP/HR before EVERY dose + QTc!**)\n• **Targeted Symptomatic Relief & Hydration:**\n  - **Nausea/Vomiting:** **Ondansetron (Danset 4mg/2mL IV or 4–8mg PO q8h PRN)** (watch 4 vs 8mg trap & QTc!)\n  - **Diarrhea:** **Loperamide (Imodium Instant 2mg PO / Loperasin 2mg PO / Lopodium 2mg PO):** 4mg then 2mg after each loose stool (**max 16mg/d** — warn **megadose QTc/TdP cardiotoxicity!**)\n  - **Myalgia/Cramps:** **Brufen 400mg PO q8h PRN** (avoid in cirrhosis/PUD/AKI) or **Cetal 500–1000mg PO q6–8h** (**cap ≤ 2g/d in cirrhosis!**) + **Buscopan (10mg PO or 20mg/mL IV/IM — NOT Compositum!** Watch anticholinergic/ileus!) + oral/IV fluids & electrolytes.",
        "duration": "Supportive symptomatic course until withdrawal subsides (3–7d)",
        "egpNote": "Major Egypt update: Clonidine (Catapres) is 0-EGP imported/unregistered locally, whereas Lofexidine 0.2mg IS locally manufactured & affordable: Detoxydine 0.2mg PO (60 EGP) & Hopdetox 0.2mg PO (85 EGP)! Also Vacontil = 0 in Egypt (use Imodium Instant / Loperasin / Lopodium)!"
      },
      {
        "drug": "5) ED Buprenorphine Guardrails (ACEP 2020 — Egypt GSMHAT/MOHP) & Tramadol Atypical Withdrawal / Seizures!",
        "dose": "• **ED Buprenorphine Initiation (ACEP 2020 — Accredited GSMHAT/MOHP Centers in Egypt ONLY!):** Initiate **ONLY after confirmed objective moderate withdrawal (COWS ≥ 8–12, and often ≥ 13 after chronic fentanyl or methadone!)** to avoid severe **Precipitated Withdrawal!** Protocol: **2–4mg SL** (or 4–8mg SL), reassess at **30–60min (or 1–2h)**, titrate to **8–16mg/day** + link to OUD clinic and **Naloxone (rx-110)**\n• **Tramadol Nuances (Tamol / Contramal / Amadol):** Dual opioid + SNRI activity produces **classic opioid withdrawal + atypical neuro symptoms** (intense anxiety/panic, electric-shock paresthesias, agitation, hallucinations) PLUS **seizures** and **Serotonin Syndrome** with SSRI/SNRI/TCA/MAOI/Linezolid (**rx-110**)\n• **Alcohol & Tramadol Withdrawal Seizures:** **IV Benzodiazepines 1st-line (Neuril / Epival 10mg/2mL IV or Dormicum IV — rx-46)** — **NEVER Phenytoin!**",
        "duration": "Immediate linkage to GSMHAT / MOHP addiction services",
        "egpNote": "Egypt reality: Buprenorphine and Methadone = 0 retail pharmacy SKUs (strictly dispensed via accredited MOHP / GSMHAT addiction centers; Egypt hotline 16023!). Fatal trap: Naltrexone (Deltrexone / Revia / Morfblock 50mg PO) IS sold in retail pharmacies and STRICTLY BANNED in active withdrawal (causes explosive Precipitated Withdrawal — requires 7–10d opioid-free)!"
      }
    ],
    "alternatives": [
      "**Haloperidol (Halonace 5mg/mL IM/IV) as ADJUNCT ONLY in Delirium Tremens:** Only if severe refractory hallucinations/agitation persist **AFTER adequate Benzodiazepines** with normal QTc (**rx-149**: 2.5–5mg IM/IV) — **NEVER monotherapy** and **NEVER long-acting depot forms** (**Haloprol Decanoas 100mg/mL**, **Haloperidol Retard 50/100mg**, or **Haldol Decanoas**)!",
      "**Chronic Sedative-Hypnotic Withdrawal (Xanax / Rivotril / Calmepam / Lexotanil):** Mimics severe alcohol withdrawal with prolonged seizure and delirium risk → stabilize with long-acting **Diazepam (Neuril / Valinil)** and structured medical taper; remember the **Kindling Phenomenon** (untreated withdrawals progressively worsen future seizures and DTs)!"
    ],
    "neverDo": [
      "NEVER use **Haloperidol** or any antipsychotic as **monotherapy** in **Delirium Tremens** (lowers seizure threshold, fails to treat GABA deficit, masks autonomic storm, prolongs QTc, and increases mortality — **rx-149**!), and NEVER inject **depot Haloperidol (Decanoas / Retard / Peridol 100mg)** acutely!",
      "NEVER prescribe **Phenytoin (Phenytin — rx-46)** for **alcohol withdrawal seizures or Tramadol withdrawal seizures** (ineffective — Benzodiazepines are 1st-line!).",
      "Fatal Egypt market traps: NEVER give high-dose **Librax (Chlordiazepoxide + Clidinium)** for alcohol withdrawal (0 pure Chlordiazepoxide in Egypt → Clidinium anticholinergic delirium!), NEVER inject **IM-only Sominaletta 40mg/mL** IV (0 retail Phenobarbital IV in Egypt!), and NEVER order **Lorazepam IV** (0 IV SKUs in Egypt — only Apo-Lorazepam 2mg PO!)!",
      "NEVER give glucose in alcohol withdrawal without prompt parenteral **Thiamine** (**yet NEVER delay lifesaving Dextrose in hypoglycemia — rx-26!**), NEVER inject **IM-only Neurobion / Tri-B** IV or rely on **Betolvex** (B12-only!), NEVER correct alcoholic hyponatremia **> 6–8 mEq/L/24h (rx-84)**, and NEVER start **Buprenorphine** before **COWS ≥ 8–12** (≥ 13 post-fentanyl/methadone) or give **Naltrexone (Deltrexone / Revia)** or **Naloxone** during active opioid withdrawal (explosive **Precipitated Withdrawal**)!"
    ],
    "disposition": "Immediate **ICU** admission for **Delirium Tremens**, benzo-refractory withdrawal (> 40mg diazepam/hr), recurrent seizures, suspected **Wernicke's Encephalopathy**, or unstable vitals; inpatient medical ward for moderate alcohol withdrawal (CIWA-Ar ≥ 8–10) or severe dehydration/electrolyte disturbance; link stable opioid/tramadol withdrawal directly to accredited **MOHP / GSMHAT** addiction services (Egypt hotline 16023).",
    "patientAdvice": [
      "Stopping heavy alcohol, benzodiazepines, or high-dose Tramadol abruptly at home can trigger life-threatening seizures or delirium tremens; detoxification must be medically supervised.",
      "Never take Naltrexone (Deltrexone / Revia) during active opioid or Tramadol withdrawal, and connect with MOHP / GSMHAT addiction treatment centers (hotline 16023) for confidential recovery support and relapse prevention."
    ],
    "redFlags": [
      "Confusion, visual/tactile hallucinations, fever, severe tachycardia, or hypertension 48–96h after last drink (Delirium Tremens — ICU STAT!)",
      "Withdrawal seizures, ataxia, ophthalmoplegia/nystagmus (Wernicke's Encephalopathy — Thiamine 500mg IV TID STAT!), or suspected post-fall ICH",
      "Clonus, hyperreflexia, fever, and severe agitation in Tramadol users (Serotonin Syndrome — rx-110!) or severe hypotension/bradycardia after Lofexidine"
    ]
  },

  'rx-168': {
    "title": "Electrical Injury, Lightning Strike & Accidental Hypothermia (AHA/ERC 2025 / EAST)",
    "complaint": "Electrical injury (low voltage < 1,000 V vs high voltage ≥ 1,000 V) or lightning strike (sudden respiratory/cardiac arrest, Lichtenberg figures, tympanic membrane rupture, or transient keraunoparalysis) · or accidental hypothermia (core temp < 35°C, especially < 32°C or hypothermic cardiac arrest < 28°C)",
    "prescription": [
      {
        "drug": "1) Electrical Injury (< 1,000V vs ≥ 1,000V): Power Isolation + Rhabdomyolysis Fluids (UO 1–1.5 mL/kg/hr) + Urgent Fasciotomy!",
        "dose": "• **Scene Safety & Resuscitation:** **Isolate power source FIRST** before touching the victim! For electrical cardiac arrest: standard high-quality CPR + rapid defibrillation (**rx-77** — prolonged CPR can yield full neurologic recovery!) + C-spine/trauma exam for fractures/dislocations from **Tetanic Contraction (rx-88)**!\n• **Iceberg Effect / Surface TBSA Trap (rx-83):** Current follows low-resistance nerves & muscle → **tiny skin entry/exit burns conceal massive deep myonecrosis, vascular injury, and Compartment Syndrome!** **NEVER rely solely on the Parkland TBSA formula!**\n• **Rhabdomyolysis & Renal Protection (EAST 2021):** Aggressive isotonic crystalloid (**Normal Saline 0.9%** or **Ringer Lactate IV**) titrated to **urine output (UO) 1–1.5 mL/kg/hr (~100–200 mL/hr adult; up to 2 mL/kg/hr in dark Myoglobinuria)** + **serial CK** (may peak late!), K+, Ca2+, PO4, Cr, VBG/lactate, urine dipstick (heme-positive without RBCs), and **12-lead ECG (rx-43 / rx-58)** · **EAST 2021 recommends AGAINST routine Sodium Bicarbonate (NaHCO3) or Mannitol for rhabdomyolysis!** Use **NaHCO3 8.4% IV** **ONLY** for severe metabolic acidosis (pH < 7.1–7.2) or hyperkalemia (**rx-43**), and avoid **Mannitol** (10% vs 20% 2x trap) in oliguria/AKI/overload; RRT for standard AKI/hyper-K/acidosis/overload indications only (NOT prophylactic myoglobin alone!)\n• **Compartment Syndrome & Tetanus (rx-97 / rx-159 / rx-37):** Severe progressive pain, pain on passive stretch, tense compartment, neuro deficit, or poor perfusion → **URGENT Fasciotomy** (NOT prophylactic for all high voltage; non-compartmentalized deep tissue debridement waits **24–48h** for demarcation!) + sterile dry gauze/Cling Film ONLY (**NO Dermazin / Mebo ointment pre-transfer — rx-83!**) + **Tetanus (rx-37): MOHP Td/Tdap + Tetagam P 250 IU IM** if < 3 doses/unknown!",
        "duration": "Immediate STAT resuscitation & q4–6h labs/UO checks",
        "egpNote": "Egypt traps (matches rx-37, rx-83, rx-155): (1) Tetavax = 0 in Egypt — use MOHP hospital Td/Tdap + human Tetagam P 250 IU IM (NEVER equine ATS 1500 IU when Tetagam P is available!); (2) 2x Mannitol trap (10% vs 20% — and NOT routine in rhabdomyolysis!); (3) NO pre-transfer Dermazin (also banned < 2m / G6PD / late pregnancy / sulfa allergy)!"
      },
      {
        "drug": "2) Lightning Strike (Reverse Triage!) & Electrical Admission vs Selective Low-Voltage Discharge",
        "dose": "• **Lightning Strike — Reverse Triage:** In mass-casualty lightning strikes, **resuscitate apparently dead / apneic / pulseless victims FIRST!** Cardiac automaticity often resumes spontaneously while central **respiratory arrest persists**, causing secondary hypoxic arrest without immediate ventilation!\n• **Targeted Lightning Exam:** **Lichtenberg Figures** (fern-like branching skin marks) = transient diagnostic clue **NOT a deep burn requiring excision!** Always perform **otoscopy** (tympanic membrane rupture!), **lung exam** (blast injury/pulmonary contusion), **neuro exam** (transient **Keraunoparalysis** limb paralysis/pulselessness), **eye exam**, and **12-lead ECG**!\n• **Admission (≥ 24h Telemetry) vs Selective Safe Discharge:**\n  - **Admit & Monitor:** High voltage (**≥ 1,000V** or uncertain), LOC or cardiac arrest, chest pain/palpitations, abnormal ECG, cardiac history, transthoracic pathway, significant burns/rhabdomyolysis/trauma, or pediatric **Oral Commissure Burn** (delayed labial artery bleeding days 5–14!)\n  - **Safe Selective Discharge:** Asymptomatic **low-voltage (< 1,000V)** adults with **normal 12-lead ECG**, no LOC, no cardiac history, and no significant tissue injury may be safely discharged after brief ED observation!",
        "duration": "STAT triage & risk-stratified observation/admission",
        "egpNote": "In Egyptian ERs, even household 220V shocks warrant a 12-lead ECG and limb neurovascular check prior to discharge; any child biting an electrical cord (Oral Commissure Burn) needs plastic surgery follow-up and strict bleeding precautions for days 5–14!"
      },
      {
        "drug": "3) Accidental Hypothermia: Core Temp Probe, 1-Min Vital Check (ERC 2025), Revised Swiss Staging & Trunk-First Rewarming!",
        "dose": "• **Core Temp & Vital Signs (ERC 2025):** Use a **low-reading core probe** (esophageal preferred if intubated; rectal or bladder — bladder lags during rapid shifts). Check pulse & breathing for **up to 1 FULL MINUTE** in unconscious hypothermic patients (profound bradycardia mimics arrest!) + **STAT RBS (D25% / D10% IV — rx-26)**!\n• **Gentle Horizontal Handling:** Move strictly **horizontally and gently** — avoid upright positioning, rough transfers, or limb massage (**irritable cold myocardium → triggers VF / Rescue Collapse!**)\n• **Revised Swiss Staging & Rewarming:**\n  - **Stage I (35–32°C — conscious, shivering):** **Passive External Rewarming** (remove wet clothes, dry insulation, warm blankets, warm sweet oral carbs if alert)\n  - **Stage II (< 32–28°C — impaired consciousness, usually no shivering):** **Active External Rewarming to TRUNK FIRST** (forced-air warmer / heated blankets on thorax & abdomen — **NEVER aggressively warm extremities first** → vasodilation/cold venous return triggers **Afterdrop** & **Rewarming Shock!**)\n  - **Stage III (< 28°C — unconscious WITH vitals; Osborn / J Wave may occur — NOT prognostic!):** Gentle horizontal handling + active external + **Active Internal Rewarming**: **warmed 40–42°C IV crystalloids (Normal Saline 0.9% / Ringer Lactate)** + **warmed 40–42°C humidified O2** + **early VA-ECMO / ECLS center referral!**\n  - **Stage IV (< 24°C / absent vitals — Hypothermic Cardiac Arrest):** Uninterrupted CPR + **VA-ECMO / ECLS** (gold standard if reachable **< 6h**; otherwise warm pleural/peritoneal lavage + warmed 40–42°C IV fluids & O2!).",
        "duration": "Controlled continuous rewarming until ≥ 35°C",
        "egpNote": "Cold IV fluids rapidly worsen hypothermia — warm Normal Saline 0.9% / Ringer Lactate bags to 40–42°C! Check STAT RBS and keep Dextrose 25% / Dextrose 10% IV ready (rx-26)!"
      },
      {
        "drug": "4) Temperature-Modified ALS (< 30°C vs 30–35°C) & \"Not Dead Until Warm and Dead\" (HOPE Score)!",
        "dose": "• **Core Temp < 30°C (Cold Refractory Myocardium & Drug Pooling!):**\n  - **Defibrillation:** **ERC 2025** allows up to **3 shocks** (**AHA 2025 / WMS** support **1 early shock**), then **defer further shocks until ≥ 30°C** if VF persists!\n  - **Medications:** **AHA 2025 / WMS** generally **withhold Epinephrine < 30°C** (**ERC 2025** allows **1 IV Epinephrine 1mg dose** unless imminent ECPR); **DEFER Amiodarone IV (Cardiomep / Amiron / Cardionorm 150mg/3mL IV) until ≥ 30°C** (drugs pool peripherally and cause toxic surge on rewarming!)\n• **Core Temp 30–35°C:** Resume standard shocks + **DOUBLE Epinephrine 1mg IV intervals to q6–10min** (slower clearance!)\n• **Core Temp > 35°C:** Standard **AHA/ERC 2025 ALS (rx-77)**!\n• **\"Not Dead Until Warm and Dead\" & HOPE Score:** **NEVER terminate resuscitation** solely for prolonged downtime, very low temperature, absent pulse, or **Osborn Wave**! Use the **HOPE Score** for ECLS prognostication (**serum K+ > 10–12 mmol/L** interpreted ONLY with non-survivable context such as asphyxia/lethal trauma/frozen chest — **NOT old isolated K+ > 7 cutoffs!**).",
        "duration": "Continuous CPR until rewarmed or HOPE criteria met",
        "egpNote": "Egypt ALS traps (matches rx-77 & rx-153): (1) 4x Epinephrine trap: verify 1mg/mL IV, NOT Epinephrine-Misr 0.25mg/mL! (2) Cordarone is ORAL ONLY in Egypt — use IV Amiodarone (Cardiomep / Amiron / Cardionorm / Ronecard 150mg/3mL IV or Farcodarone 50mg/mL IV) ONLY once ≥ 30°C!"
      },
      {
        "drug": "5) Refractory Hypothermia: Exclude Myxedema Coma & Adrenal Crisis (Hydrocortisone IV BEFORE Crushed NG Levothyroxine!)",
        "dose": "• **NO Routine Steroids or Thyroid Hormone** in uncomplicated accidental hypothermia!\n• **ONLY if refractory to rewarming or Myxedema Coma / Adrenal Crisis (rx-86) is suspected** (profound bradycardia, hypoventilation, hyponatremia, thyroidectomy scar, known hypothyroidism/steroid use):\n  - Draw cortisol, TSH, and free T4 (do NOT wait for results!) → give **Hydrocortisone 100mg IV (Solu-Cortef 100mg IV q8h) FIRST** (prevents precipitating fatal adrenal crisis!), **THEN** administer **Levothyroxine 200–400mcg crushed via NG tube** (**Eltroxin / Euthyrox PO/NG**)!",
        "duration": "Only when specifically suspected with ICU care",
        "egpNote": "Critical Egypt traps (matches rx-85 & rx-86): (1) Levothyroxine IV = 0 SKUs in Egypt! Crush oral Eltroxin / Euthyrox 200–400mcg via NG tube AFTER Hydrocortisone 100mg IV! (2) 5x Hydrocortisone trap: Solu-Cortef 100mg IV vs Sigmacortin 500mg IV!"
      }
    ],
    "alternatives": [
      "If **VA-ECMO / ECLS** is unreachable within 6h for Stage IV hypothermic cardiac arrest: maintain uninterrupted CPR while combining **Active External + Active Internal Rewarming** (40–42°C IV fluids, 40–42°C humidified O2 via ETT, warm pleural chest-tube or peritoneal lavage, or hemodialysis circuit rewarming where available).",
      "Concurrently treat severe electrical **Hyperkalemia (rx-43)** (**Calcium Gluconate 10% 30mL IV** + **Actrapid IV** + **Dextrose IV** + **NaHCO3 8.4% IV** ONLY if acidotic/hyperkalemic), concomitant **Thermal/Flash Burns (rx-83)**, and associated **Trauma (rx-88)**."
    ],
    "neverDo": [
      "In **Electrical Injury**: NEVER touch the victim before isolating power; **NEVER rely solely on Parkland TBSA (rx-83)** since tiny skin burns conceal massive deep myonecrosis; **NEVER give routine NaHCO3 or Mannitol for rhabdomyolysis (EAST 2021)** (reserve NaHCO3 strictly for severe acidosis/hyperkalemia!); NEVER delay **urgent Fasciotomy** for clinical Compartment Syndrome or apply **Dermazin / Mebo ointment** before burn-center evaluation (**rx-83**)!",
      "In **Lightning Strikes**: NEVER pass over apneic/pulseless victims first (**Reverse Triage** — resuscitate them FIRST!), and NEVER excise **Lichtenberg Figures** as deep burns!",
      "In **Accidental Hypothermia**: NEVER handle a severely hypothermic patient roughly or upright (**gentle horizontal handling ONLY** to avoid **VF / Rescue Collapse**!); **NEVER aggressively rewarm extremities before the trunk** (triggers **Afterdrop** & **Rewarming Shock**!); NEVER infuse cold IV fluids or check pulse for < **1 full minute (ERC 2025)**!",
      "In **Hypothermic Arrest & Endocrine Traps**: NEVER deliver repeated shocks or **Amiodarone IV** at **< 30°C** or standard q3–5min Epinephrine at **30–35°C** (**double intervals to 6–10 min!**); NEVER declare death before rewarming (use **HOPE Score**, NOT isolated **K+ > 7** or **Osborn Wave**!); and NEVER give **routine steroids or Levothyroxine** — when Myxedema Coma is suspected, **NEVER give Levothyroxine BEFORE Hydrocortisone 100mg IV** (and remember **Levothyroxine IV = 0** in Egypt)!"
    ],
    "disposition": "Immediate **ICU / Burn Center / Trauma Surgery** admission for all high-voltage (≥ 1,000V) injuries, lightning strikes, rhabdomyolysis/myoglobinuria, Compartment Syndrome, abnormal ECG/LOC, or Stage II–IV hypothermia (early **VA-ECMO / ECLS < 6h** for Stage III/IV instability or arrest); selected asymptomatic low-voltage (< 1,000V) adults with normal ECG may safely discharge after ED observation.",
    "patientAdvice": [
      "Even tiny electrical entry or exit burns can hide serious deep muscle or heart rhythm injury; return immediately to the ER for palpitations, chest pain, dark tea-colored urine, tight painful swelling, or numbness.",
      "For children with electrical oral commissure burns from biting cords, monitor closely for delayed lip bleeding 5 to 14 days later and apply firm direct pinching pressure while going straight to the ER."
    ],
    "redFlags": [
      "Dark tea-colored urine (Myoglobinuria), rising CK, hyperkalemia, or oliguria (Rhabdomyolysis — target UO 1–1.5 mL/kg/hr and rx-43!)",
      "Severe progressive limb pain, pain on passive stretch, tense compartment, or sensory/vascular loss (Compartment Syndrome — emergent Fasciotomy STAT!)",
      "Core temp < 28–30°C, impaired consciousness, bradycardia/Osborn Wave, or hypothermic arrest (gentle horizontal handling, trunk-first rewarming, temp-modified ALS, and VA-ECMO/ECLS!)"
    ]
  },
};
