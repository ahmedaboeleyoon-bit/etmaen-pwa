export interface RxTemplateTranslation {
  title: string;
  complaint: string;
  prescription: Array<{
    drug: string;
    dose: string;
    duration: string;
    egpNote?: string;
  }>;
  alternatives?: string[];
  neverDo: string[];
  disposition: string;
  patientAdvice: string[];
  redFlags: string[];
}

export const RX_TEMPLATES_EN_PART1: Record<string, RxTemplateTranslation> = {
  // =========================================================================
  // PART 1: AUDITED & UPGRADED CORE 40 RX TEMPLATES (rx-01 .. rx-40)
  // =========================================================================

  // --- Pulmonology & ENT (rx-01 .. rx-08) ---
  'rx-01': {
    title: 'Acute GAS Tonsillopharyngitis (Adults)',
    complaint: 'Fever >= 38°C + tonsillar exudates + tender anterior cervical lymphadenopathy + absence of cough (Centor >= 3; confirm with RADT or throat culture when available, or follow local protocol after excluding viral features)',
    prescription: [
      {
        drug: 'E-Mox 500mg or Biomox 500mg (Amoxicillin — when GAS confirmed or per clear local protocol)',
        dose: '500mg PO q12h — or 1g PO OD (global 1st-line for GAS; **caution:** exclude EBV infectious mononucleosis as Amoxicillin triggers a widespread maculopapular rash!)',
        duration: 'x 10d (full course)',
        egpNote: 'Single-dose IM alternative if poor adherence: Retarpen / Pencitard 1.2M IU IM STAT',
      },
      {
        drug: 'Cetal 500mg or Panadol (Paracetamol)',
        dose: '500–1000mg PO q6–8h PRN fever/pain (max 4g/d in healthy adults; reduce to <= 2–3g/d in liver disease, malnutrition, alcohol use, or combination products)',
        duration: 'x 3–5d PRN',
      },
      {
        drug: 'Brufen 400mg or Cataflam 50mg (only if no renal/ulcer/bleeding/asthma/pregnancy/anticoagulant contraindications)',
        dose: '1 tab PO q8–12h PC for throat swelling and odynophagia',
        duration: 'x 3d',
      },
    ],
    alternatives: [
      'Non-severe penicillin allergy (rash only): Cephalexin (Ceporex 500mg PO q12h x 10d).',
      'Severe penicillin allergy (anaphylaxis): Azithromycin (Zithromax 500mg PO day 1, then 250mg OD x 4d) or Clindamycin 300mg PO q8h x 10d (mind C. difficile risk and local macrolide resistance).',
      'No improvement on Amoxicillin: do NOT automatically switch to Augmentin — re-evaluate diagnosis (viral/EBV/chronic carrier), adherence, and complications (Quinsy) first; if beta-lactamase coverage is clinically needed, consider Augmentin 875/125mg (1g) PO q12h x 10d.',
    ],
    neverDo: [
      'Centor >= 3 alone is NOT sufficient to auto-prescribe antibiotics when RADT or throat culture is available; NEVER prescribe antibiotics for sore throat with cough and rhinorrhea (Centor 0–1, viral) or suspected EBV mononucleosis (Amoxicillin rash!).',
      'When GAS is confirmed, NEVER shorten Amoxicillin to 5 or 7d — completing the full 10d is essential to prevent Acute Rheumatic Fever.',
    ],
    disposition: 'Outpatient management with 48–72h follow-up; urgent ENT admission if peritonsillar abscess (Quinsy) is suspected.',
    patientAdvice: [
      'When bacterial infection is confirmed, complete the full 10 days of antibiotics even if fever resolves after 48 hours to prevent acute rheumatic fever.',
      'Gargle with warm salt water, drink warm fluids, and replace your toothbrush 48 hours after starting antibiotics.',
    ],
    redFlags: [
      'Difficulty opening the mouth (trismus) or uvular deviation (peritonsillar abscess)',
      'Muffled "hot potato" voice, drooling, or respiratory distress',
      'Posterior cervical lymphadenopathy, splenomegaly, and severe fatigue (suspected EBV mononucleosis) or persistent fever after 48–72h',
    ],
  },
  'rx-02': {
    title: 'Common Cold / Acute Viral URTI',
    complaint: 'Watery rhinorrhea, sneezing, mild nasal and throat congestion, and mild body aches without dyspnea or signs of pneumonia',
    prescription: [
      {
        drug: 'Cetal 500mg or Abimol (Paracetamol)',
        dose: '500–1000mg PO q6–8h PRN fever/headache (individualized max: up to 4g/d in healthy adults; reduce to <= 2–3g/d in liver disease, alcohol use, malnutrition, or concurrent Paracetamol combination products)',
        duration: 'x 3–5d PRN',
      },
      {
        drug: 'Normal Saline Nasal Drops/Spray (e.g., Physiomer or Otrivin Baby "saline only — NOT Xylometazoline")',
        dose: 'Nasal irrigation/rinse TID–QID',
        duration: 'x 7d',
      },
      {
        drug: 'Otrivin 0.1% Nasal Spray (Xylometazoline) — optional for adults (>= 12 yr) with severe congestion only',
        dose: '1 spray per nostril q8–12h for the shortest possible duration (caution/contraindicated in uncontrolled HTN and cardiovascular disease)',
        duration: 'max 3–5d',
      },
      {
        drug: 'Telfast 120mg or Zyrtec 10mg — optional (limited benefit in viral common cold)',
        dose: '1 tab PO OD only for severe sneezing/watery rhinorrhea (note: Zyrtec/Cetirizine may cause mild drowsiness in some patients)',
        duration: 'x 3–5d PRN',
      },
    ],
    alternatives: [
      'Pregnancy, lactation, HTN, or cardiac disease: Paracetamol (individualized safe max) + Normal Saline nasal rinse + warm fluids with honey and lemon.',
    ],
    neverDo: [
      'NEVER prescribe antibiotics (no Augmentin, no Azithromycin) for viral common cold — drives antimicrobial resistance and does not speed recovery!',
      'Avoid oral decongestants (Congestal / Comtrex / Pseudoephedrine), especially in uncontrolled HTN, cardiac disease, and pregnancy, and warn against drug interactions and duplicate Paracetamol; NEVER use Otrivin > 3–5d (rhinitis medicamentosa).',
      'NEVER give the popular "cold injection cocktail" (antibiotic + Dexamethasone + NSAID)!',
    ],
    disposition: 'Supportive home care; symptoms self-resolve within 7–10d.',
    patientAdvice: [
      'Rest, warm fluids, and honey (for adults and children > 1 year) are the mainstay of treatment.',
      'Mucus turning yellow or green after a few days does not by itself mean you need an antibiotic.',
    ],
    redFlags: [
      'Fever > 39°C persisting > 3d or recurring fever after initial improvement',
      'Shortness of breath or SpO2 < 94%',
      'Pleuritic chest pain or hemoptysis',
    ],
  },
  'rx-03': {
    title: 'Acute Bronchitis',
    complaint: 'Acute cough lasting 1–3 wk (dry then productive) with normal lung exam and no signs of pneumonia (afebrile, HR < 100, RR < 24)',
    prescription: [
      {
        drug: 'Primary Supportive Care: Warm fluids + honey (adults & children > 1 yr) + rest & humidified air',
        dose: 'Supportive care is the mainstay — herbal syrups, expectorants, and antitussives are **NOT routinely recommended** due to weak evidence (CHEST)',
        duration: 'Duration of symptoms',
      },
      {
        drug: 'Cetal 500mg (Paracetamol) — PRN only',
        dose: '500–1000mg PO q6–8h PRN headache or chest wall myalgia (individualized max: up to 4g/d in healthy adults; reduce in liver disease/malnutrition)',
        duration: 'x 3–5d PRN',
      },
      {
        drug: 'Farcolin / Ventolin Inhaler (NOT routine — trial only if clear wheezing / bronchospasm)',
        dose: '2 puffs inh PRN wheezing/bronchospasm; re-evaluate response and discontinue if no clear benefit',
        duration: 'Short PRN trial',
      },
    ],
    alternatives: [
      'If the patient has chronic COPD with increased purulent sputum: follow COPD Exacerbation Rx (rx-48).',
      'If cough occurs in severe paroxysms, inspiratory whoop, or post-tussive vomiting: suspect **Pertussis** and treat early with a macrolide!',
    ],
    neverDo: [
      'Do NOT routinely prescribe antibiotics for acute bronchitis (mostly viral) when vital signs are normal and there is no pneumonia or suspected pertussis.',
      'Do NOT routinely prescribe bronchodilators, expectorants, or antitussives; if considering a cough suppressant for severe exhausting cough, individualize based on cough severity, sedation risk, and ability to clear secretions.',
    ],
    disposition: 'Outpatient supportive care; order CXR only if HR > 100, RR > 24, temp > 38°C, focal crackles, or age > 75 yr.',
    patientAdvice: [
      'Cough normally persists 2–3 weeks after viral clearance; drink warm water with honey and strictly avoid smoking.',
    ],
    redFlags: [
      'Hypoxemia SpO2 < 94% or dyspnea',
      'Hemoptysis or severe paroxysmal cough with vomiting (suspected pertussis)',
      'Cough persisting > 3 wk or persistent fever',
    ],
  },
  'rx-04': {
    title: 'Adult Community-Acquired Pneumonia — Outpatient (CAP)',
    complaint: 'Fever + productive purulent cough + focal crackles/positive CXR in a clinically stable adult (combine CURB-65 / PSI with clinical judgment: oxygenation, RR, BP, mental status, and oral intake tolerance)',
    prescription: [
      {
        drug: 'Healthy without comorbidities: E-Mox 1g (Amoxicillin) or Doxycycline 100mg',
        dose: 'Amoxicillin 1g PO q8h — or Doxycycline 100mg PO q12h (check renal function, allergies, and drug interactions)',
        duration: 'x 5d (ATS 2025 allows 3–5d if rapid stability & no risk factors/pregnancy; IDSA recommends >= 5d)',
      },
      {
        drug: 'With comorbidities (DM/CHF/CKD/COPD): Augmentin / Hibiotic 875/125mg (1g) + Azithromycin or Doxycycline',
        dose: 'Amoxicillin-Clavulanate 875/125mg (1g tab) PO q12h + Azithromycin 500mg PO day 1 then 250mg OD x 4d (**check QT & interactions!**) or Doxycycline 100mg PO q12h',
        duration: 'x 5d (or 5–7d per clinical stability)',
        egpNote: 'Monotherapy alternative ONLY if beta-lactam unsuitable: Tavanic / Levofloxacin 750mg PO OD x 5d (**FDA boxed warnings:** tendinopathy, neuropathy, dysglycemia, aortic aneurysm, QT prolongation, renal adjustment, and contraindicated in pregnancy!)',
      },
      {
        drug: 'Cetal 500mg (Paracetamol)',
        dose: '500–1000mg PO q6–8h PRN fever and pleuritic pain (individualized max: up to 4g/d in healthy adults; reduce in liver disease)',
        duration: 'x 5d PRN',
      },
    ],
    alternatives: [
      'Pregnancy: assess need for inpatient admission first (**CURB-65 is NOT validated in pregnancy!**) — for stable outpatient care: Augmentin 875/125mg (1g) PO q12h + Azithromycin 500mg PO day 1 then 250mg OD x 4d (**avoid Doxycycline and Levofloxacin!**).',
      'Ward admission (based on CURB-65 / PSI + holistic clinical assessment): typically Ceftriaxone 1–2g IV q24h + Azithromycin 500mg IV/PO (or Doxycycline), adjusted for renal function, allergies, QT, and MRSA/Pseudomonas risk.',
    ],
    neverDo: [
      'NEVER rely on CURB-65, SpO2, or BP alone to discharge — integrate PSI, oxygen need, RR, BP, mental status, comorbidities, sepsis, pregnancy, oral tolerance, and reliable follow-up.',
      'Avoid Levofloxacin if TB is suspected until ruled out (masks symptoms and delays diagnosis), and check QT, tendon risk, blood glucose, aortic risk, and CrCl before prescribing (and check QT/interactions for Azithromycin).',
    ],
    disposition: 'Outpatient care ONLY if clinically stable with mandatory 48h review; low threshold for admission in pregnancy, hypoxemia, hemodynamic instability, sepsis, or inability to tolerate PO.',
    patientAdvice: [
      'Mandatory follow-up in 48 hours; fever should begin subsiding within 48–72 hours.',
      'Increase oral fluids, get full rest, and avoid routine cough suppressants.',
    ],
    redFlags: [
      'Confusion, tachypnea RR >= 30, or signs of sepsis',
      'Hypotension, dizziness, or inability to tolerate oral fluids/tablets',
      'Cyanosis, oxygen requirement (SpO2 < 92%), or lack of improvement after 48h',
    ],
  },
  'rx-05': {
    title: 'Acute Bacterial Rhinosinusitis (ABRS)',
    complaint: 'Facial pain/pressure worsening on bending forward + purulent nasal discharge >= 10d without improvement, double sickening after initial improvement, or fever >= 39°C with severe facial pain >= 3d',
    prescription: [
      {
        drug: '1st-Line Supportive Care + Watchful Waiting Option (3–5d in uncomplicated ABRS with assured follow-up — AAO-HNS 2025)',
        dose: 'Normal Saline nasal irrigation TID + Nasonex / Flixonase 2 sprays/nostril OD AM (**start antibiotics promptly** if worsening or no improvement)',
        duration: 'x 10–14d',
      },
      {
        drug: 'When Antibiotics Indicated: Amoxicillin +/- Clavulanate (E-Mox 500mg or Augmentin / Hibiotic 875/125mg)',
        dose: 'Amoxicillin 500mg PO q8h — or Amoxicillin-Clavulanate 875/125mg (1g tab) PO q12h (verify product strength & renal function)',
        duration: 'x 5–7d (adults)',
      },
      {
        drug: 'Cetal 500mg or Brufen 400mg (only if no NSAID contraindications)',
        dose: 'PO PRN facial headache and fever (check liver status for Paracetamol; renal/ulcer/pregnancy contraindications for Brufen)',
        duration: 'x 3–5d PRN',
      },
    ],
    alternatives: [
      'Penicillin allergy (non-pregnant adults): Doxycycline 100mg PO q12h x 5–7d.',
      'Levofloxacin 500mg PO OD x 5–7d: reserve ONLY when no other option is suitable (**FDA warnings:** contraindicated in pregnancy; check QT, tendon rupture, neuropathy, dysglycemia, aortic aneurysm, and CrCl).',
    ],
    neverDo: [
      'Do NOT prescribe antibiotics in the first 10d of simple nasal congestion without high fever >= 39°C for >= 3d or double sickening.',
      'NEVER use topical Otrivin nasal spray > 3–5d (rhinitis medicamentosa).',
    ],
    disposition: 'Outpatient care (watchful waiting with assured follow-up or antibiotics based on severity); urgent ENT/ER referral for any orbital or neurological sign.',
    patientAdvice: [
      'Warm saline nasal rinses open sinus drainage and relieve facial pressure quickly.',
    ],
    redFlags: [
      'Periorbital edema/erythema or pain with extraocular movement (orbital cellulitis)',
      'Severe headache and neck stiffness',
      'Diplopia or frontal forehead swelling',
    ],
  },
  'rx-06': {
    title: 'Adult Acute Otitis Media (AOM)',
    complaint: 'Acute otalgia + temporary hearing reduction + moderate-to-severe bulging tympanic membrane (TM) or new purulent otorrhea — TM erythema alone is NOT sufficient (for pediatrics see rx-61)',
    prescription: [
      {
        drug: 'E-Mox 500mg (Amoxicillin) — or Augmentin 875/125mg (1g) if antibiotic exposure in past 30d',
        dose: 'Amoxicillin 500mg PO q8h (or 1g q12h) — or Augmentin 875/125mg PO q12h (note: 48–72h observation with analgesia is acceptable in selected mild cases with close follow-up)',
        duration: 'x 5–7d',
      },
      {
        drug: 'Brufen 400mg (if no renal/ulcer/bleeding/pregnancy/anticoagulant contraindications) or Cetal 500–1000mg',
        dose: 'PO q6–8h for acute otalgia (**analgesia is top priority in first 24h**; individualize Paracetamol daily cap)',
        duration: 'x 3–5d',
      },
    ],
    alternatives: [
      'Non-severe penicillin allergy: Cefuroxime (Zinnat 500mg PO q12h x 5–7d).',
      'Severe penicillin allergy: do NOT assume Azithromycin equivalence due to high S. pneumoniae macrolide resistance — choose based on allergy severity and local resistance (e.g., Doxycycline 100mg PO q12h in non-pregnant adults, or ENT consult).',
    ],
    neverDo: [
      'NEVER diagnose AOM or prescribe antibiotics based on mild TM erythema alone without bulging TM or new otorrhea.',
      'No proven routine benefit for decongestants or nasal sprays (Otrivin / Saline) in resolving AOM.',
      'NEVER instill anesthetic, alcohol-based, or ototoxic ear drops (e.g., Gentamicin) if the TM is perforated or draining pus (use Ciprofloxacin ear drops ONLY when perforated!).',
    ],
    disposition: 'Outpatient care with ENT follow-up if no improvement within 48–72h or persistent otorrhea.',
    patientAdvice: [
      'Keep water out of the ear during showering and never use cotton swabs or home oils.',
    ],
    redFlags: [
      'Post-auricular swelling, erythema, or tenderness (mastoiditis)',
      'Facial nerve palsy or severe vertigo',
      'Severe headache and neck stiffness',
    ],
  },
  'rx-07': {
    title: 'Allergic Rhinitis (Seasonal & Perennial)',
    complaint: 'Recurrent morning sneezing + nasal/ocular pruritus + chronic watery rhinorrhea and nasal obstruction without fever',
    prescription: [
      {
        drug: 'Nasonex / Flixonase / Avamys (Intranasal Corticosteroid — Mometasone / Fluticasone)',
        dose: '2 sprays per nostril OD AM (**1st-line and most effective** for congestion and global symptoms)',
        duration: '1–3 mo',
        egpNote: 'Proper technique: aim the nozzle **outward toward the outer canthus of the eye**, away from the nasal septum, to minimize epistaxis and septal irritation!',
      },
      {
        drug: 'Oral Antihistamine (add per symptom pattern e.g. sneezing/itching; not mandatory for all): Telfast 180mg, Claritine 10mg, or Zyrtec 10mg',
        dose: '1 tab PO OD (note: Zyrtec/Cetirizine may cause mild drowsiness in some patients compared with Telfast)',
        duration: 'x 14–30d',
      },
      {
        drug: 'Normal Saline Nasal Rinse',
        dose: 'Irrigate nostrils daily prior to intranasal steroid spray',
        duration: 'Daily',
      },
    ],
    alternatives: [
      'Pregnancy: Rhinocort (Budesonide nasal spray) + Loratadine (Claritine) or Cetirizine (Zyrtec) when clinically needed.',
      'Coexisting severe allergic conjunctivitis: Olopatadine eye drops (Patanol / Conjyclear) 1 drop q12h.',
    ],
    neverDo: [
      'NEVER use Pulmicort (pulmonary nebulizer) as a nasal spray, and NEVER give indiscriminate Diprofos (Betamethasone depot) IM injections for allergic rhinitis!',
      'NEVER use Otrivin daily for prolonged periods.',
    ],
    disposition: 'Outpatient follow-up; refer to ENT if obstruction persists despite 1 mo of adherence (evaluate for nasal polyps or septal deviation).',
    patientAdvice: [
      'Systemic absorption of intranasal steroids is very low at standard doses; full effect takes 7–14 days. Aim away from the nasal septum to reduce nosebleeds, and monitor eye health with long-term use (rare risk of elevated IOP/cataracts).',
    ],
    redFlags: [
      'Recurrent unilateral epistaxis',
      'Unilateral nasal obstruction with facial swelling',
    ],
  },
  'rx-08': {
    title: 'Adult Asthma Step-Up Home Discharge Rx (Post-Exacerbation)',
    complaint: 'Post-ER discharge of stabilized asthma patient (sustained clinical improvement, SpO2 >= 94%, speaking full sentences and ambulating comfortably, PEF > 60–80%, with written action plan and verified inhaler technique)',
    prescription: [
      {
        drug: 'Solupred 20mg or Prednisolone (Hostacortin 5mg)',
        dose: '40–50mg PO OD AM after breakfast (**no taper needed for a 5d course!**)',
        duration: 'x 5d only',
      },
      {
        drug: 'Symbicort Turbuhaler 160/4.5 (Budesonide + Formoterol — preferred GINA Track 1 MART)',
        dose: '1–2 puffs inh BID + 1 puff PRN (**seek same-day medical review if > 12 total puffs/d**; in MART it acts as both controller and reliever — do **NOT** co-prescribe Ventolin!)',
        duration: 'Ongoing (Pulmonology review)',
        egpNote: 'Budget alternative (Track 2): regular daily Pulmicort / Flixotide ICS + Farcolin / Ventolin PRN only',
      },
      {
        drug: 'Ventolin / Farcolin MDI (ONLY under Track 2 for patients NOT on MART)',
        dose: '2 puffs inh PRN dyspnea (max q4h — do **NOT** combine alongside Symbicort MART)',
        duration: 'PRN',
      },
    ],
    alternatives: [
      'Pregnancy: continue Budesonide (Pulmicort / Symbicort) and Salbutamol when clinically indicated after risk-benefit balance (benefits far outweigh risks; uncontrolled asthma is far more dangerous to mother and fetus!).',
    ],
    neverDo: [
      'NEVER prescribe SABA monotherapy (Farcolin/Ventolin alone) without an inhaled corticosteroid (ICS) per GINA 2025–2026!',
      'NEVER prescribe Inderal (Propranolol), and avoid NSAIDs (Voltaren/Brufen) if aspirin-exacerbated respiratory disease (AERD) is present.',
    ],
    disposition: 'Discharge requires sustained clinical improvement + stable oxygenation + full-sentence speech/ambulation + written action plan + verified inhaler technique (not PEFR alone); Pulmonology review in 2–7d to assess triggers, adherence, and technique.',
    patientAdvice: [
      'Rinse your mouth with water and spit out after every ICS inhaler use to prevent oral thrush and hoarseness.',
      'Verify proper inhalation technique with your doctor or pharmacist, and use a spacer with pressurized MDIs.',
    ],
    redFlags: [
      'Requiring > 12 puffs/d of Symbicort (or SABA more often than q4h)',
      'Inability to complete a sentence in one breath',
      'Cyanosis or silent chest on auscultation',
    ],
  },

  // --- GI & Hepatology (rx-09 .. rx-16) ---
  'rx-09': {
    title: 'Gastroesophageal Reflux Disease (GERD)',
    complaint: 'Heartburn and acid regurgitation worsening postprandially and when supine (only after urgent cardiac assessment & ECG if atypical pain, diaphoresis, dyspnea, or cardiac risk factors are present)',
    prescription: [
      {
        drug: 'Controloc / Zurcal (Pantoprazole 20–40mg) or Nexium (Esomeprazole 20–40mg)',
        dose: '1 tab PO 30–60 min pre-breakfast (**20mg** for non-erosive symptoms; **40mg** for erosive esophagitis or inadequate response) — reassess at 4–8 wk and step down to lowest effective or PRN dose',
        duration: 'x 4–8 wk then reassess',
        egpNote: 'With **Plavix (Clopidogrel):** avoid Omeprazole & Esomeprazole (CYP2C19 inhibition — MHRA) and prefer **Pantoprazole** after confirming both indications; in **Child-Pugh C**, do NOT exceed Esomeprazole 20mg/d!',
      },
      {
        drug: 'Gaviscon Advance Suspension / Sachets (Sodium Alginate + Potassium Bicarbonate)',
        dose: '10ml PO PC & QHS PRN (acceptable in pregnancy PRN after reviewing **sodium & potassium load**, especially in HTN/preeclampsia, CHF, or CKD!)',
        duration: 'PRN',
      },
    ],
    alternatives: [
      'Pregnancy: lifestyle/dietary modification + Gaviscon PRN (check Na+/K+ load) -> then Omeprazole / Pantoprazole if refractory.',
      'Persistent nocturnal reflux: may temporarily add Famotidine (Antodine 20–40mg PO QHS — renal dose adjustment needed; tachyphylaxis develops so NOT for continuous chronic therapy!).',
      'With long-term PPI therapy: monitor for hypomagnesemia, vitamin B12 deficiency, and acute interstitial nephritis (AIN).',
    ],
    neverDo: [
      'NEVER diagnose epigastric pain as GERD in patients with atypical pain, diaphoresis, dyspnea, jaw/arm radiation, or cardiac risk factors before an urgent cardiac evaluation and ECG to rule out Inferior MI!',
      'Motilium (Domperidone): max dose 10mg PO TID (30mg/d) for <= 7d (MHRA); contraindicated in cardiac disease, QT prolongation, electrolyte abnormalities, or strong CYP3A4 inhibitors.',
    ],
    disposition: 'Outpatient trial 4–8 wk then step down to lowest effective or PRN dose; refer for upper endoscopy (EGD) for any alarm feature, persistent vomiting, or refractory/recurrent symptoms.',
    patientAdvice: [
      'Avoid lying flat for 3 hours after dinner and elevate the head of the bed by 15 cm.',
      'Reduce coffee, fried/spicy foods, carbonated drinks, and excess body weight.',
    ],
    redFlags: [
      'Dysphagia, odynophagia, or persistent vomiting',
      'Hematemesis or black tarry stools (melena)',
      'Anemia, unexplained weight loss, or new onset at age > 55 yr',
    ],
  },
  'rx-10': {
    title: 'Helicobacter pylori Eradication (14-Day Optimized Regimens)',
    complaint: 'Confirmed H. pylori infection (Stool Ag, Urea Breath Test, or endoscopic biopsy) with peptic ulcer, gastritis, or dyspepsia',
    prescription: [
      {
        drug: '1st-Line (Optimized Bismuth Quadruple Therapy — BQT): PPI + Bismuth + Tetracycline + Metronidazole',
        dose: '**Individualized Egypt Regimen (14d):** standard PPI PO q12h + **Ulcebismo / Bismuth Oxide 120mg** (1 tab PO QID AC; or subcitrate/subsalicylate at labeled strength) + **Tetracid / Tetracycline 250mg** (**2 caps = 500mg PO q6h**) + **Flagyl 500mg** PO q8h (or q6–8h per protocol). *(Single-capsule combo in Egypt: **Trigastcare / Bispyller** 3 caps QID + PPI — note 120-cap pack covers 10d while ACG 2024 prefers 14d)*',
        duration: 'x 14d (full course)',
        egpNote: '**NEVER auto-substitute Doxycycline for Tetracycline** (reduces eradication by 10–17% per ACG 2024). If Tetracycline/Bismuth unavailable, use a validated or susceptibility-guided alternative.',
      },
      {
        drug: 'Approved 1st-Line Alternative (Vonoprazan Dual — non-penicillin-allergic): Vonaspire / Vonseca 20mg + Amoxil 1g',
        dose: '**Vonoprazan 20mg** PO q12h + **Amoxicillin 1g** PO q8h (TID) — ACG 2024 Clarithromycin-free & Bismuth-free option',
        duration: 'x 14d (full course)',
        egpNote: 'Available at 20mg in Egypt (**Vonaspire / Vonseca**). Clarithromycin resistance is high and variable across Egyptian centers — avoid empiric Clarithromycin or Concomitant therapy when susceptibility is unknown!',
      },
    ],
    alternatives: [
      'True penicillin allergy: Optimized BQT (with **Tetracycline**, NOT auto-substituted Doxycycline) is 1st-line.',
      'Use Clarithromycin ONLY with proven laboratory susceptibility or documented high local cure rates, and NEVER with prior macrolide exposure.',
      'Pregnancy & lactation: H. pylori eradication is usually deferred during pregnancy (unless bleeding/severe ulcer under specialist care); verify lactation safety and **strictly avoid Tetracycline/Doxycycline**.',
    ],
    neverDo: [
      'NEVER auto-substitute Doxycycline for Tetracycline in BQT, and NEVER use empiric Clarithromycin triple therapy when local resistance is high or susceptibility is unknown!',
      'NEVER mix dosing schedules across different regimens; avoid alcohol during Metronidazole and for >= 3d after (check Warfarin interaction & severe hepatic impairment), and separate Tetracycline from iron, calcium, and antacids.',
      'NEVER use H. pylori blood serology (antibodies) for Test of Cure — remains positive for months to years!',
    ],
    disposition: 'Outpatient 14d therapy; confirm eradication (Test of Cure) with Stool Antigen or Urea Breath Test (or biopsy) >= 4 wk after stopping antibiotics/Bismuth and >= 2 wk after stopping PPI.',
    patientAdvice: [
      'Strict adherence for the full 14 days is essential for cure; take Tetracycline with a full glass of water and stay upright for 1 hour.',
      'Bismuth temporarily darkens stool and tongue (harmless); avoid alcohol during Metronidazole and for 3 days afterward.',
    ],
    redFlags: [
      'Black tarry stools (melena) or coffee-ground hematemesis',
      'Sudden sharp stabbing abdominal pain (perforated ulcer)',
    ],
  },
  'rx-11': {
    title: 'Acute Gastritis & Uncomplicated Vomiting (ER to Home)',
    complaint: 'Burning epigastric pain with acute nausea or vomiting — diagnose ONLY after excluding pregnancy, pancreatitis, biliary disease, bowel obstruction, DKA, drug toxicity, and myocardial ischemia (ECG)',
    prescription: [
      {
        drug: 'In ER (only for severe vomiting or PO intolerance): Danset 4mg IV (Ondansetron) +/- Controloc 40mg IV',
        dose: '**Danset 4mg slow IV** (after checking **ECG/QT**, K+/Mg2+, and bradycardia; max **8mg/d in Child-Pugh C**). **Controloc 40mg IV** is NOT routine for every vomiting patient — reserve for PO intolerance or suspected ulcer/GI bleed (PO suffices in most cases!)',
        duration: 'ER STAT dose if indicated',
      },
      {
        drug: 'Home Rx: Controloc / Zurcal 20–40mg or Nexium 20–40mg (PO)',
        dose: '1 tab PO 30–60 min pre-breakfast (order **H. pylori testing** if symptoms persist or ulcer suspected!)',
        duration: 'x 14–28d (4–8 wk for ulcer)',
      },
      {
        drug: 'Visceralgine (Tiemonium) or Buscopan (Hyoscine) — only for clear colic after abdominal exam',
        dose: '1 tab PO q8h PRN (**contraindicated in glaucoma, urinary retention/BPH, ileus, and tachycardia**; verify formulation)',
        duration: 'x 2–3d PRN',
      },
    ],
    alternatives: [
      'NSAID-induced ulcer: stop all NSAIDs immediately, use Paracetamol with individualized daily cap (reduced in liver disease/alcohol/malnutrition/combo products) + PPI x 4–8 wk + H. pylori testing (and EGD if bleeding or confirmed ulcer).',
    ],
    neverDo: [
      'NEVER give IV PPI routinely for undiagnosed vomiting, and NEVER mask a surgical abdomen (appendicitis / obstruction / perforation) with antispasmodics before proper abdominal exam!',
      'NEVER prescribe Ketolac or Voltaren for epigastric pain; NEVER omit ECG/cardiac evaluation with risk factors or atypical pain, or skip QT/electrolyte review before Ondansetron.',
    ],
    disposition: 'Discharge once vomiting settles and PO fluids are tolerated; admit for intractable vomiting or suspected GI bleed, biliary disease, pancreatitis, or obstruction.',
    patientAdvice: [
      'Stop Voltaren, Cataflam, Brufen, coffee, and smoking immediately, and eat light bland meals for 48 hours.',
    ],
    redFlags: [
      'Hematemesis or melena',
      'Jaundice',
      'Band-like epigastric pain radiating to the back with severe vomiting (acute pancreatitis) or abdominal rigidity',
    ],
  },
  'rx-12': {
    title: 'Adult Acute Watery Gastroenteritis',
    complaint: 'Acute watery diarrhea + mild abdominal cramps without bloody stools, systemic toxicity, high fever, or severe dehydration',
    prescription: [
      {
        drug: 'Lohydran / Rehydran-N / Hydro-Safe (ORS Oral Rehydration Solution)',
        dose: 'Dissolve 1 sachet in the **exact water volume printed on that specific Egyptian pack** (200ml or 1L — never guess!) after each loose stool. **IV fluids (Ringer Lactate / NS)** are NOT routine — reserve for moderate/severe dehydration or PO failure, weight- and deficit-guided with Na+/K+/Cr monitoring!',
        duration: 'Until diarrhea resolves',
      },
      {
        drug: 'Danset 4mg (Ondansetron) — for vomiting only',
        dose: '4mg PO or IV q8h PRN (after ruling out **bowel obstruction / ileus** and checking **QT** & electrolytes!)',
        duration: 'x 1–2d PRN',
      },
      {
        drug: 'Buscopan 10mg or Visceralgine — NOT routine (only for severe cramps after abdominal exam & excluding red flags)',
        dose: '1 tab PO q8h PRN (avoid in glaucoma/urinary retention; must never mask a surgical abdomen)',
        duration: 'x 2–3d PRN',
      },
    ],
    alternatives: [
      'Antibiotics are NOT automatic just for blood or fever: assess disease severity/dysentery, travel, immunocompromise, age, sepsis, and stool microscopy/culture. **Bloody diarrhea WITHOUT fever: rule out STEC and AVOID antibiotics (increases HUS risk)!**',
      'When empiric antibiotic criteria are met (after excluding STEC): **Azithromycin 500mg PO OD x 3d** is generally preferred; **Ciprofloxacin** is 2nd-line only per local resistance and FDA safety warnings.',
    ],
    neverDo: [
      'NEVER routinely prescribe Antinal (Nifuroxazide), Flagyl, or Ciprofloxacin for uncomplicated viral watery diarrhea — rehydration alone suffices!',
      'STRICTLY AVOID Loperamide (Imodium) in bloody diarrhea, fever, invasive/C. difficile infection, or abdominal distension/ileus; when used in simple watery diarrhea, max 8mg/d OTC (16mg/d medical supervision) and stop if no improvement at 48h.',
    ],
    disposition: 'Discharge after confirming stable vitals and oral fluid tolerance; admit for IV fluids if moderate/severe dehydration, hypotension, or AKI.',
    patientAdvice: [
      'Oral rehydration solution and continuing light food intake are the cornerstone of recovery; avoid sugary juices and greasy meals.',
    ],
    redFlags: [
      'Blood or mucus in stool with fever > 38.5°C, or bloody diarrhea without fever (suspected STEC)',
      'Orthostatic dizziness, oliguria, or severe dehydration',
      'Diarrhea persisting > 72h or localized right-sided abdominal pain',
    ],
  },
  'rx-13': {
    title: 'Amoebic Dysentery & Giardiasis',
    complaint: 'Strict separation of both diagnoses: Invasive amoebiasis (bloody/mucoid diarrhea + tenesmus with E. histolytica confirmed by Stool Antigen/PCR — microscopy alone cannot distinguish non-pathogenic species) vs Giardiasis (foul greasy diarrhea and bloating)',
    prescription: [
      {
        drug: '1) Confirmed Invasive Amoebiasis (E. histolytica): Flagyl / Amrizole 500mg followed by a PURE luminal amoebicide!',
        dose: '**Phase 1 (Tissue):** Metronidazole **500–750mg PO q8h x 5–10d** (typically 750mg TID x 7–10d). **Phase 2 (Mandatory afterward to prevent relapse):** pure luminal cysticide **Furamebe 500mg** or **Amoebyl 500mg** (**pure Diloxanide Furoate 500mg** registered in Egypt — 1 tab PO q8h x 10d; verify pack strength)',
        duration: 'x 7–10d + x 10d luminal agent',
        egpNote: 'Verified Egyptian market: **Amoebyl 500mg** and **Furamebe 500mg** are pure Diloxanide Furoate, whereas **Furazole** is a combo containing Metronidazole! In pregnancy: Paromomycin is the global luminal alternative (unregistered in Egypt — consult specialist).',
      },
      {
        drug: '2) Confirmed Giardiasis (NO luminal amoebicide needed!): Metronidazole, Tinidazole, or Nitazoxanide',
        dose: '**Metronidazole 250mg PO q8h x 5d** — or **Tinidazole 2g PO single dose** (4 tabs Fasigyn / Protozole 500mg) — or **Nanazoxid (Nitazoxanide) 500mg PO q12h with food x 3d** (targeted to Giardia/Cryptosporidium, NOT generic diarrhea)',
        duration: 'STAT single dose or x 3–5d',
      },
      {
        drug: '3) Supportive Care: ORS (per pack volume) +/- Buscopan 10mg PRN cramps after abdominal exam',
        dose: 'Consistent fluid replacement; antispasmodic PRN only after excluding red flags and contraindications',
        duration: 'x 3–5d',
      },
    ],
    alternatives: [
      'NEVER prescribe a luminal agent (Diloxanide) after Giardiasis — luminal cysticides apply ONLY to confirmed tissue E. histolytica.',
      'With Metronidazole / Tinidazole: avoid alcohol during therapy and for >= 3d afterward, review Warfarin interaction, and reduce dose in severe hepatic impairment.',
    ],
    neverDo: [
      'STRICTLY AVOID Loperamide (Imodium) in dysentery, bloody diarrhea, or febrile diarrhea (risk of toxic megacolon)!',
      'NEVER give Furazole right after a Flagyl course (Furazole already contains Metronidazole — doubles exposure to 20d and increases neurotoxicity!), and NEVER treat invasive amoebiasis with Flagyl alone without a luminal cysticide.',
      'Do NOT diagnose invasive amoebiasis based solely on asymptomatic cysts on microscopy without symptoms or Stool Antigen / PCR.',
    ],
    disposition: 'Outpatient care; immediate admission for severe dehydration or RUQ pain with fever (order CBC, LFTs, Ultrasound/CT, and blood cultures to differentiate amoebic vs pyogenic liver abscess!).',
    patientAdvice: [
      'Complete the full course and take Metronidazole after meals to reduce metallic taste and nausea; avoid alcohol and wash vegetables thoroughly.',
    ],
    redFlags: [
      'Right upper quadrant abdominal pain with high fever (suspected amoebic or pyogenic liver abscess)',
      'Severe dehydration or profuse rectal bleeding',
    ],
  },
  'rx-14': {
    title: 'Irritable Bowel Syndrome (IBS — Subtype-Guided IBS-C / IBS-D)',
    complaint: 'Recurrent abdominal pain linked to defecation, stress, and altered stool form (> 3 mo) with zero alarm features (Rome IV)',
    prescription: [
      {
        drug: 'Symptomatic Antispasmodic (evaluated short trial): Spasmomen 40mg (Otilonium) or Coloverin / Duspatalin (Mebeverine)',
        dose: '1 tab PO 20 min AC BID–TID (subtype-guided symptomatic relief, NOT fixed universal 1st-line for all IBS — **discontinue if no clear benefit!**)',
        duration: '2–4 wk trial then reassess',
      },
      {
        drug: 'Constipation-Predominant (IBS-C): Pure Soluble Fiber Psyllium (Colomucil / Regumucil) or PEG (Macrogol)',
        dose: '1 sachet pure Psyllium PO OD with a large glass of water (or PEG per product strength) — **avoid Lactulose in IBS-C** (worsens gas/bloating; NICE advises against it!) and beware **Agiolax in Egypt contains stimulant Senna!**',
        duration: 'x 2–4 wk with reassessment',
      },
    ],
    alternatives: [
      'Diarrhea-predominant (IBS-D): order **Celiac serology (tTG-IgA + Total IgA)** and **Fecal Calprotectin / CRP**; for symptoms: **Loperamide 2mg PO PRN** (reduces stool frequency, not pain) or **Rifaximin 550mg PO TID (q8h) x 14d** under Internal Medicine supervision (ACG 2021).',
      'Refractory chronic pain / IBS-D: **Amitriptyline (Tryptizol) 10mg PO QHS** x 4–8 wk (check ECG/QT, cardiac contraindications, urinary retention, constipation, and sedation!).',
    ],
    neverDo: [
      'NEVER diagnose IBS in the presence of rectal bleeding, iron-deficiency anemia, weight loss, nocturnal pain, or family history of colon cancer/IBD before appropriate workup and colonoscopy!',
      'Avoid Lactulose as routine therapy in IBS-C, and NEVER dose Rifaximin BID for IBS-D (approved regimen is **550mg TID x 14d**!).',
    ],
    disposition: 'Outpatient follow-up; tailor workup to subtype (in IBS-D: Celiac serology + CRP/Calprotectin; colonoscopy decision follows local screening age, risk factors, and alarm features — not age 50 alone).',
    patientAdvice: [
      'Keep regular meal times, limit legumes, garlic, onion, and carbonated beverages (low-FODMAP), and walk daily.',
    ],
    redFlags: [
      'Symptom onset at screening age / > 50 yr or family history of colon cancer or IBD',
      'Blood in stool or iron-deficiency anemia',
      'Unexplained weight loss or pain awakening patient from sleep',
    ],
  },
  'rx-15': {
    title: 'Functional Constipation (Chronic & Pregnancy)',
    complaint: 'Difficult or infrequent bowel movements (< 3/wk) with hard stools without intestinal obstruction or acute abdomen',
    prescription: [
      {
        drug: 'Strongest 1st-Line (Osmotic): PEG / Macrogol (Movicol or registered equivalents)',
        dose: '**PEG (Macrogol 3350):** strongest 1st-line recommendation (AGA-ACG 2023) — specify dose in **grams or sachets per exact Egyptian product** (e.g., Movicol 1–3 sachets/d dissolved in water, titrated to response); use caution in CKD/CHF per fluid & electrolyte content!',
        duration: 'x 2–4 wk with titration',
      },
      {
        drug: 'Osmotic Alternative: Lactulose Syrup (Sedalac / Duphalac)',
        dose: 'Start **15–30ml PO OD** and titrate to response (may cause bloating, diarrhea, dehydration, or hypokalemia — **contraindicated in galactosemia**; use caution in DM!)',
        duration: 'x 2–4 wk with titration',
        egpNote: 'Pregnancy & lactation: pure Psyllium, PEG, and Glycerin are generally acceptable options after ruling out obstruction and alarm signs.',
      },
      {
        drug: 'Glycerin Rectal Suppository (short-term severe constipation only)',
        dose: '1 supp PR PRN to aid rectal evacuation after ruling out obstruction',
        duration: 'Short-term PRN',
      },
    ],
    alternatives: [
      'Soluble fiber **pure Psyllium (Colomucil / Regumucil)** with 2L water/d (beware: **Agiolax** in Egypt contains stimulant Senna, NOT pure Psyllium; NEVER give bulk fiber without adequate water — worsens impaction!).',
    ],
    neverDo: [
      'NEVER prescribe any laxative before ruling out bowel obstruction or acute abdomen (SBO: vomiting, severe distension, obstipation)!',
      'NEVER give Lactulose in galactosemia; in pregnancy avoid routine Castor Oil and prefer fiber/PEG/Glycerin before stimulant laxatives.',
    ],
    disposition: 'Outpatient care with secondary-cause workup (hypothyroidism, iron supplements, culprit meds, low fluids); colonoscopy decision depends on local screening age, alarm features, anemia, and family history.',
    patientAdvice: [
      'Drink 2–2.5L of water daily with vegetables, fruit, and 20 minutes of walking; osmotic laxatives take 24–48 hours to work.',
    ],
    redFlags: [
      'Obstipation (no stool or flatus) with vomiting and abdominal distension (intestinal obstruction)',
      'Blood in stool, anemia, or unexplained weight loss',
    ],
  },
  'rx-16': {
    title: 'Acute Hepatic Encephalopathy & Secondary Prophylaxis (Grade 1–4)',
    complaint: 'Cirrhotic patient with sleep/concentration disturbance, asterixis, or somnolence/coma — hunt for and treat precipitants immediately (GI bleed, SBP/infection, constipation, hypokalemia/hyponatremia, AKI, dehydration, sedatives/opioids, or large portosystemic shunt)',
    prescription: [
      {
        drug: '1) ER / ICU: Airway Protection Assessment + Aggressive Precipitant Hunt & Treatment!',
        dose: 'ICU/intubation decision depends on **airway protection, aspiration risk, vomiting, secretions, respiratory pattern, and mental status** (NOT GCS <= 8 alone automatically!); **secure airway BEFORE inserting NGT** in deep coma! Perform PR exam (melena), diagnostic paracentesis (SBP), correct K+/Na+/dehydration/AKI, and hold diuretics/sedatives',
        duration: 'Immediate STAT',
      },
      {
        drug: '2) Lactulose Syrup (Sedalac / Duphalac) — Dynamic Titration (NOT a fixed dose!)',
        dose: '**ER Rescue:** 30–45ml PO/NGT q1–2h until first 2 soft stools **then STOP frequent dosing immediately!** -> **Individualized maintenance** (typically 15–30ml PO BID–QID) targeting **2–3 soft stools/d**. *(If PO unavailable / Grade 3–4: **300ml Lactulose + 700ml water/NS retention enema** with airway protection)*',
        duration: 'Continuous titration (plus prophylaxis after 1st episode)',
      },
      {
        drug: '3) Rifaximin 550mg — Add-on to Lactulose for Recurrent Overt HE',
        dose: '**550mg PO q12h** added to Lactulose for secondary prophylaxis after **recurrent overt HE episodes** (NOT a replacement for Lactulose and NOT automatic for every Grade 1!); use caution in **Child-Pugh C** and review P-gp inhibitors',
        duration: 'Long-term when indicated',
        egpNote: 'Egyptian market now stocks the approved **550mg** strength for HE: **Gastrobiotic 550mg**, **Traviguard 550mg**, and **Idibact 550mg** — ensure 200mg tabs are NOT dispensed by mistake!',
      },
    ],
    alternatives: [
      'Blood ammonia does NOT diagnose HE (diagnosis is clinical), but a **normal ammonia level** makes HE unlikely and mandates an immediate search for an alternative cause of altered mental status!',
    ],
    neverDo: [
      'NEVER overdose Lactulose or continue hourly dosing after bowel movement (causes profuse diarrhea, dehydration, hypernatremia, hypokalemia, and aspiration — worsening HE!).',
      'NEVER give sedatives, hypnotics, or opioids (Dormicum / Valium / Neuril — precipitate coma and respiratory depression); avoid NSAIDs in cirrhosis (AKI, Na+ retention, GI bleed).',
      'NEVER restrict dietary protein in cirrhosis (causes sarcopenia and raises ammonia!) — target 1.2–1.5 g/kg/d across meals + late-evening snack (prefer vegetable/dairy protein as tolerated with renal review).',
    ],
    disposition: 'Immediate admission for Grade >= 2 or first overt HE episode; ICU for Grade 3–4 or any airway/aspiration risk.',
    patientAdvice: [
      'Aim for 2–3 soft bowel movements daily (neither constipation nor severe diarrhea) — constipation and dehydration are the fastest triggers for recurrent hepatic encephalopathy.',
    ],
    redFlags: [
      'Melena or hematemesis',
      'Fever and abdominal pain (spontaneous bacterial peritonitis — SBP)',
      'Worsening sensorium, vomiting, aspiration risk, or loss of airway protection',
    ],
  },

  // --- Urology & Nephrology (rx-17 .. rx-20) ---
  'rx-17': {
    title: 'Acute Uncomplicated Cystitis (Non-Pregnant Women)',
    complaint: 'Dysuria, frequency, and suprapubic pain in a non-pregnant woman without fever or flank pain (verify age, pregnancy status, allergies, and renal function eGFR)',
    prescription: [
      {
        drug: 'Uvamine Retard 100mg (extended-release) or Macrofuran 50–100mg (immediate-release) — Nitrofurantoin (1st-line)',
        dose: '**Uvamine Retard 100mg:** 1 cap PO **q12h x 5d** · **Macrofuran (regular macrocrystals):** **50–100mg PO q6h x 5–7d** (with food!). **Renal threshold:** safest if **eGFR >= 45** (MHRA); 30–44 only cautiously/short-course if no alternative; **contraindicated if eGFR < 30**!',
        duration: 'x 5d (Retard) / x 5–7d (regular)',
        egpNote: 'Key Egypt market trap: **Uvamine Retard** is BID, while regular **Macrofuran** is QID! Avoid urinary alkalinizers (**Epimag**) with Nitrofurantoin — alkaline urine impairs its efficacy!',
      },
      {
        drug: '1st-Line Alternative (Single Dose): Monuril / Fosforon 3g Sachet (Fosfomycin)',
        dose: '3g PO single sachet dissolved in half a glass of water QHS after emptying bladder',
        duration: 'Single STAT dose',
      },
      {
        drug: 'Analgesic PRN Pain Only: Cetal (Paracetamol) 500mg–1g',
        dose: '**500mg–1g PO q6h PRN pain** (total daily cap **<= 4g/d** in healthy adults; reduce in liver disease or weight < 50kg — relieves pain, not specific for dysuria; no routine need for Phenazopyridine or alkalinizing sachets!)',
        duration: 'x 2–3d PRN',
      },
    ],
    alternatives: [
      'If Nitrofurantoin/Fosfomycin contraindicated: **Cephalexin (Ceporex 500mg PO q12h x 5–7d)** (culture-guided), **Cefadroxil (Biodroxil/Duricef 500mg PO q12h x 3d — EAU 2026 if E. coli resistance < 20%)**, or **Septrin DS (TMP-SMX 800/160mg PO q12h x 3d)** ONLY with proven local susceptibility and no recent exposure. (Avoid Cefixime due to resistance and weak evidence).',
      'If pregnant: immediately follow UTI in Pregnancy Rx (rx-18).',
    ],
    neverDo: [
      'NEVER prescribe Urivin or Urosolvine as "urinary salt sachets" (contain Colchicine + Piperazine +/- Atropine/Khellin!), and NEVER co-prescribe Epimag (alkalinizer) with Nitrofurantoin (reduces efficacy)!',
      'NEVER use Ciprofloxacin / Levofloxacin as 1st-line for uncomplicated cystitis (FDA warnings: tendinopathy and antimicrobial resistance).',
      'Nitrofurantoin contraindications & warnings: eGFR < 30, term pregnancy (>= 38 wk / labor), infants < 1 mo, pyelonephritis, porphyria, or prior pulmonary/hepatic reaction; **high hemolysis risk in G6PD deficiency!**',
    ],
    disposition: 'Outpatient care; urine culture is NOT routine for a first uncomplicated episode, but IS required for recurrence, atypical symptoms, treatment failure, pregnancy, suspected resistance, or systemic signs.',
    patientAdvice: [
      'Drink fluids according to thirst and medical status (heart/kidney health) and avoid holding urine; symptoms usually improve within 24–48 hours.',
    ],
    redFlags: [
      'Fever, rigors, and flank pain (pyelonephritis)',
      'Persistent vomiting',
      'Missed period or possible pregnancy',
    ],
  },
  'rx-18': {
    title: 'UTI & Asymptomatic Bacteriuria in Pregnancy',
    complaint: 'Dysuria and frequency in a pregnant patient without fever or flank pain — or asymptomatic bacteriuria (ASB diagnosed ONLY by positive urine culture >= 10^5 CFU/mL, never by pyuria on routine urinalysis alone)',
    prescription: [
      {
        drug: 'Ceporex 500mg (Cephalexin) — or Augmentin 625mg / 1g (culture & susceptibility-guided)',
        dose: '**Cephalexin 500mg PO q6–8h** — or **Augmentin 625mg PO q8h** or **Augmentin 1g (875/125mg) PO q12h** (acceptable pregnancy options per culture)',
        duration: 'x 5–7d',
      },
      {
        drug: 'Alternative: Uvamine Retard 100mg (Nitrofurantoin) — or Cefixime 400mg per susceptibility',
        dose: '**Uvamine Retard 100mg PO q12h x 5d** (or Macrofuran q6h; **screen G6PD** for hemolysis risk, use in 1st trimester only if no better option, and **AVOID near term / >= 38 wk!**) · or **Suprax 400mg PO OD x 5–7d**',
        duration: 'x 5–7d',
      },
      {
        drug: 'Analgesic PRN Pain: Cetal (Paracetamol) 500mg–1g',
        dose: '**500mg–1g PO q6h PRN** (total daily cap **<= 4g/d**; reduce in liver disease or weight < 50kg!)',
        duration: 'PRN',
      },
    ],
    alternatives: [
      'Critical ACOG Rule: **ANY Group B Streptococcus (GBS) growth in pregnancy urine culture** (at any colony count) mandates **Intrapartum IV GBS Antibiotic Prophylaxis** during labor!',
      'Pyelonephritis in pregnancy (fever + flank pain): **mandatory immediate hospital admission + blood & urine cultures + IV antibiotics** (**Ceftriaxone 1–2g IV q24h**, or in severe cases **Ampicillin 2g IV q6h + Gentamicin 5mg/kg IV q24h** — Gentamicin is NOT absolutely contraindicated when severely indicated!) with inpatient monitoring until clinical improvement.',
    ],
    neverDo: [
      'STRICTLY AVOID Ciprofloxacin / Levofloxacin and Doxycycline throughout pregnancy; avoid Septrin (TMP-SMX) in 1st trimester (if alternative exists) and near term (ensure folate if unavoidable).',
      'AVOID Nitrofurantoin near term / >= 38 wk (neonatal hemolytic anemia risk) and warn strongly about G6PD hemolysis; NEVER treat ASB based on pus cells without a urine culture!',
    ],
    disposition: 'Outpatient care with pre-treatment urine culture and recommended repeat culture in 1–2 wk (test of cure); immediate admission if fever or flank pain.',
    patientAdvice: [
      'Treating UTI in pregnancy protects your baby from preterm labor; follow up your urine culture and inform your obstetrician immediately if GBS is isolated.',
    ],
    redFlags: [
      'Fever, rigors, and flank pain (pyelonephritis — immediate admission, blood cultures, and IV antibiotics)',
      'Uterine contractions or vaginal fluid leakage',
      'GBS detected in urine culture (document for intrapartum prophylaxis)',
    ],
  },
  'rx-19': {
    title: 'Acute Uncomplicated Pyelonephritis (Non-Pregnant Women Only)',
    complaint: 'Stable non-pregnant woman (for men see rx-140) with high fever + rigors + acute flank pain (CVA tenderness) — mandatory urinalysis and urine culture BEFORE antibiotics (+ blood cultures and IV antibiotic within 1h if sepsis)',
    prescription: [
      {
        drug: '1) ER Initiation (after urine culture): Cefaxone / Xoraxon (Ceftriaxone) 1–2g IV/IM (EAU: 2g)',
        dose: '**Ceftriaxone 1–2g IV q24h** (use IV-labeled vial only for IV route). **In Egypt where fluoroquinolone resistance > 10%:** continue daily Ceftriaxone pending culture — do **NOT** blindly step down to Ciprofloxacin/Levofloxacin! *(With **cephalosporin anaphylaxis**: avoid Ceftriaxone -> use **Gentamicin 5mg/kg IV** or **Amikacin 15mg/kg IV** renally adjusted; Ceftriaxone is usually safe in penicillin allergy due to dissimilar R1 side chain — AAAAI 2022)*',
        duration: 'Until culture results (or admit)',
      },
      {
        drug: '2) Oral Step-Down (ONLY once culture confirms susceptibility or local resistance < 10% — avoid FQ if used in past 12 mo):',
        dose: '**If FQ-susceptible (non-pregnant):** **Ciprofloxacin 500mg PO q12h x 5–7d** or **Levofloxacin 750mg PO OD x 5d** (renally adjusted per CrCl!). **If non-FQ & culture-susceptible (IDSA 2025):** **Cefpodoxime (Cefoprox/Cefporesp) 200mg PO q12h x 7–10d** or **Septrin DS (800/160mg PO q12h x 7d if rapid improvement)** — do **NOT** use empiric Augmentin!',
        duration: 'x 5–7d (FQ) / x 7–10d (non-FQ)',
      },
      {
        drug: '3) Antipyretic / Analgesic: Perfalgan (Paracetamol) 1g IV or Cetal 500mg–1g PO',
        dose: '**q6–8h PRN** — **sum ALL sources (IV + PO)** so total daily intake NEVER exceeds **4g/d** in healthy adults (**15mg/kg** if weight < 50kg; reduce in liver disease, alcohol use, malnutrition, or frailty!)',
        duration: 'x 3–5d PRN',
      },
    ],
    alternatives: [
      'Imaging (US/CT) is not mandatory in every young uncomplicated responding patient, but IS **immediately mandatory** for suspected obstruction/stone, severe illness, CKD, history of stones, or **CT if no improvement within 48–72h**!',
      'Inpatient admission (pregnancy, persistent vomiting, uncontrolled DM, elderly, CKD, or sepsis): **Ceftriaxone 2g IV q24h** (+ 2 sets blood cultures and antibiotic within 1h for sepsis!).',
    ],
    neverDo: [
      'NEVER blindly prescribe empiric Ciprofloxacin/Levofloxacin when local resistance > 10% or FQ used in past 12 mo; FQs are contraindicated in pregnancy, lactation, age < 18 yr, and myasthenia gravis (plus boxed warnings: tendinopathy especially age > 60 yr / steroids, aortic aneurysm, QT, neuropathy, dysglycemia)!',
      'NEVER prescribe Nitrofurantoin (Uvamine) or Fosfomycin for pyelonephritis, and NEVER combine Perfalgan IV and Cetal PO without tracking cumulative daily Paracetamol cap!',
      'NEVER apply a 5d course to men (for men see rx-140!).',
    ],
    disposition: 'Outpatient ONLY for stable non-pregnant patients tolerating PO without obstruction, with daily Ceftriaxone plan and mandatory 48h culture review (order CT if unimproved at 48–72h); admit for pregnancy, vomiting, sepsis, or obstruction.',
    patientAdvice: [
      'Follow up your urine culture at 48 hours to tailor your antibiotic; return to the ER immediately if fever persists after 48 hours or if vomiting or dizziness develops.',
    ],
    redFlags: [
      'Hypotension or tachycardia (urosepsis — blood cultures and IV antibiotic within 1h)',
      'Obstructing ureteric stone with fever (emergent DJ stent / PCN decompression immediately)',
      'Persistent vomiting or failure to improve after 48–72h (order CT)',
    ],
  },
  'rx-20': {
    title: 'Acute Renal Colic & Ureteric Stones',
    complaint: 'Sudden severe flank pain radiating to the groin with nausea and hematuria — check serum creatinine, temperature, and mandatory beta-hCG in every woman of childbearing age before analgesics or imaging (+ rule out AAA if age > 50 yr and ectopic pregnancy)',
    prescription: [
      {
        drug: '1) ER 1st-Line (ONLY with normal renal function & zero NSAID contraindications!): Voltaren (Diclofenac) 75mg IM or Ketolac (Ketorolac) IV/IM',
        dose: '**Diclofenac 75mg IM STAT** or **Ketorolac 30mg IM/IV** (**age >= 65 yr or weight < 50kg: 15mg IV, max 60mg/d!** Total Ketorolac duration <= 5d). **Contraindications:** CKD/AKI, dehydration, peptic ulcer/bleeding, anticoagulants, CHF/IHD/stroke, aspirin-sensitive asthma, pregnancy, NSAID allergy. **NEVER combine Diclofenac and Ketorolac!**',
        duration: 'ER STAT dose',
      },
      {
        drug: '2) 2nd-Line (if NSAID contraindicated or adjunct): Perfalgan (Paracetamol) 1g IV — 3rd-Line (refractory pain): IV Opioid',
        dose: '**Paracetamol 1g IV** over 15 min q6–8h (**15mg/kg** if < 50kg; cumulative cap **<= 4g/d**, reduced in liver disease/alcohol/malnutrition). **3rd-line (NICE NG118):** **Morphine 0.05–0.1 mg/kg IV** or **Fentanyl 0.5–1 mcg/kg IV** slowly with respiratory monitoring!',
        duration: 'PRN in ER',
      },
      {
        drug: '3) Home Rx (ONLY for distal ureteric stone > 5mm up to 10mm — Off-label MET): Tamsulin (Tamsulosin) 0.4mg + Danset PRN vomiting',
        dose: '**Tamsulosin 0.4mg** 1 cap PO QHS after dinner (contraindicated in pregnancy; counsel on orthostatic hypotension & cataract surgery IFIS; max conservative trial **4–6 wk** with imaging follow-up!). **For vomiting:** **Danset (Ondansetron) 4mg PO q8h PRN** (check QT!).',
        duration: 'x 14–28d (max 4–6 wk)',
      },
    ],
    alternatives: [
      'Diagnostic imaging (NICE/EAU): **Low-dose CT KUB within 24h** for adults; **renal ultrasound** for pregnancy (after beta-hCG!). Stones **> 10mm -> Urology referral for intervention**.',
      'Home analgesia (NEVER stack NSAIDs!): **Cataflam (Diclofenac K) 50mg** PO PC PRN (max **150mg/d**, ONLY if zero contraindications and no Ketorolac received!) or **Cetal 500mg–1g PO q6h** (max 4g/d total). *(Urosolvine permanently removed due to Colchicine & Atropine content!)*',
    ],
    neverDo: [
      'NEVER prescribe Urosolvine (contains Colchicine — dangerous in renal impairment — and Atropine — causes urinary retention!), and NEVER combine Ketorolac with Voltaren/Cataflam simultaneously!',
      'NEVER give NSAIDs or perform CT in a woman of childbearing age before checking beta-hCG! Do NOT infuse liters of IV fluids without dehydration.',
      'NEVER discharge renal colic with fever, rigors, solitary kidney, anuria, elevated creatinine, or refractory pain (Obstructed Infected Kidney = emergent decompression immediately!).',
    ],
    disposition: 'Discharge ONLY uncomplicated stones (< 10mm) once pain is controlled, afebrile, and renal function normal, with imaging follow-up (max 4–6 wk conservative trial; > 10mm Urology referral); admit & decompress urgently for fever, solitary kidney, AKI, or refractory pain.',
    patientAdvice: [
      'Drink moderate amounts of water, strain your urine to watch for stone passage, and follow up with Urology and repeat imaging in 2–4 weeks.',
    ],
    redFlags: [
      'Fever or rigors with flank pain (urosepsis — emergent stent/decompression immediately)',
      'Anuria, elevated serum creatinine, or solitary kidney',
      'Intractable pain or vomiting, or suspected AAA in age > 50 yr / ectopic pregnancy',
    ],
  },

  // --- Internal Med, Cardio & Endo (rx-21 .. rx-27) ---
  'rx-21': {
    title: 'Acute Gout Flare (ACR 2020)',
    complaint: 'Sudden severe swelling, erythema, warmth, and excruciating pain in the 1st MTP joint or knee — rule out septic arthritis immediately with arthrocentesis and synovial fluid analysis if febrile or any clinical doubt',
    prescription: [
      {
        drug: 'Option 1 (within 36h): Colchicine — verify exact tablet strength in Egypt (0.5mg vs 0.6mg vs 1mg!)',
        dose: 'Using **0.5mg tabs:** **1mg (2 tabs) PO STAT**, then **0.5mg (1 tab) 1h later** (max 1.5mg day 1, then 0.5mg q12h until flare resolves; **adjust in CKD/hepatic impairment and AVOID with strong CYP3A4/P-gp inhibitors!**)',
        duration: 'x 3–5d',
        egpNote: 'Egypt market alert: **Colchicine 0.5mg**, **Colchiopo 0.6mg**, and **1mg** strengths all exist (plus **Inflacolch** combo with Dicycloverine) — verify tablet strength carefully to avoid toxicity!',
      },
      {
        drug: 'Option 2 (normal renal/GI/cardiac status): Naproxen 500mg or Cataflam 50mg (check NSAID contraindications!)',
        dose: '**Naproxen 500mg PO q12h** (max 1000–1250mg/d) or **Cataflam 50mg PO q8–12h** (max 150mg/d) PC with PPI — **contraindicated in CKD, CHF, peptic ulcer/bleeding, or anticoagulation!**',
        duration: 'x 5–7d',
      },
      {
        drug: 'Option 3 (best for CKD, peptic ulcer, or anticoagulation): Solupred / Prednisolone 30–40mg',
        dose: '**30–35mg (or 30–40mg) PO OD AM** PC (**monitor blood glucose closely in diabetics!**)',
        duration: 'x 3–5d',
      },
    ],
    alternatives: [
      'Select ONE option tailored to renal, GI, and cardiovascular status; combine cautiously only in severe refractory flares with gastroprotection and bleeding monitoring.',
      '**ACR 2020 Update:** **Allopurinol (ULT) MAY be initiated during an acute flare** when indicated alongside anti-inflammatory prophylaxis (waiting 2–4 wk is no longer mandatory, and NEVER stop existing Allopurinol!).',
    ],
    neverDo: [
      'STRICTLY AVOID Colchicine with **Clarithromycin, Cyclosporine, or strong CYP3A4/P-gp inhibitors**, especially in CKD or hepatic disease (fatal toxicity and marrow suppression!), and avoid generally.',
      'NEVER stop established Zyloric (Allopurinol) during an acute flare, and NEVER omit diagnostic joint aspiration when fever or suspected septic arthritis is present!',
    ],
    disposition: 'Outpatient care with ice packs and joint rest; urgent arthrocentesis for cell count, Gram stain, crystals, and culture if febrile or suspected septic arthritis.',
    patientAdvice: [
      'Elevate the foot, apply ice packs, and hydrate well; never stop your urate-lowering medication if already taking it.',
    ],
    redFlags: [
      'High fever, rigors, and complete inability to move the joint (septic arthritis — urgent arthrocentesis)',
      'Severe diarrhea or vomiting on Colchicine (early toxicity — stop immediately)',
    ],
  },
  'rx-22': {
    title: 'Chronic Gout & Urate-Lowering Therapy (ULT — ACR 2020)',
    complaint: 'Recurrent gout flares (>= 2/yr), urate nephrolithiasis, tophi, or radiographic joint damage — do NOT treat asymptomatic hyperuricemia (ACR 2020); ULT may be started during a flare with prophylaxis',
    prescription: [
      {
        drug: 'Zyloric / Uric Pure / No-Uric (Allopurinol) — 1st-Line even in CKD Stage >= 3!',
        dose: 'Start **100mg PO OD** (or **<= 50mg/d in CKD Stage >= 4** per eGFR) and titrate upward q2–4 wk (max **800mg/d**) targeting **Serum Uric Acid < 6 mg/dL** (screen **HLA-B*58:01** in high-risk ancestry groups)',
        duration: 'Lifelong therapy',
      },
      {
        drug: 'Anti-Inflammatory Prophylaxis when Starting ULT (tailored to renal status & interactions): Colchicine 0.5mg or low-dose NSAID/Steroid',
        dose: '**Colchicine 0.5mg PO OD** (reduce or substitute in CKD and with CYP3A4/P-gp inhibitors!) for **3–6 mo** and extend if flares continue',
        duration: 'x 3–6 mo (or longer if flares persist)',
      },
    ],
    alternatives: [
      'ONLY if Allopurinol is not tolerated (NOT automatic in CKD!): **Febuxostat (Xanthistop 40mg / Feburic 80mg)** starting **40mg PO OD** — **Cardiovascular Warning (ACR/FDA): restrict in CVD patients due to higher cardiovascular mortality vs Allopurinol!**',
    ],
    neverDo: [
      'Fatal interaction: **NEVER combine Allopurinol or Febuxostat with Azathioprine or Mercaptopurine** (causes fatal bone marrow aplasia!).',
      'NEVER initiate Allopurinol at 300mg straight away (start low & titrate slowly to reduce DRESS/SJS risk), and NEVER treat asymptomatic hyperuricemia!',
    ],
    disposition: 'Internal Medicine / Rheumatology follow-up with Serum Uric Acid and renal panel q4 wk during titration until at target (< 6 mg/dL).',
    patientAdvice: [
      'Do NOT stop Zyloric if a gout flare occurs later! Limit red meat, organ meats/liver, and high-fructose beverages.',
    ],
    redFlags: [
      'Any skin rash, mucosal ulcers, or fever after starting Allopurinol — stop immediately and go to the ER (DRESS / SJS)',
    ],
  },
  'rx-23': {
    title: 'Severe Hypertension Without Target Organ Damage (AHA/ACC 2025)',
    complaint: 'BP > 180/120 (AHA/ACC 2025; or >= 180/110 per ESC 2024) with mild or no symptoms after ruling out acute target organ damage (no chest pain, no dyspnea, no focal neuro deficit, not pregnant)',
    prescription: [
      {
        drug: '1) Mandatory First Step: Quiet Rest 30 min + Treat Pain/Anxiety/Urinary Retention + Resume Chronic Meds',
        dose: 'Over 30% of patients drop BP simply with rest, addressing the trigger, and resuming missed maintenance doses — **do NOT give fast-acting ER drugs purely to chase a BP number!**',
        duration: 'Immediate (30 min)',
      },
      {
        drug: '2) If Severe Elevation Persists Without Organ Damage: Start/Adjust Long-Acting Oral Agent — Amlodipine 5–10mg',
        dose: '**Norvasc / Alkapress 5–10mg** (plain ONLY!) PO OD for gentle gradual reduction over **24–72h**; avoid routine **Captopril (Capoten)** in ER for stable asymptomatic hypertension',
        duration: 'Gradual reduction over 24–72h',
        egpNote: 'Egypt market trap: prescribe plain **Norvasc** or **Alkapress** — NOT **Norvasc Val**, **Alkapress Plus**, or **Alkapress Trio** (contain Valsartan, teratogenic in pregnancy!).',
      },
    ],
    alternatives: [
      'If Captopril (Capoten 25mg PO swallowed ONLY) is used due to lack of alternatives: strictly **contraindicated in pregnancy, AKI, hyperkalemia, history of angioedema, or bilateral renal artery stenosis**!',
      'If pregnant >= 20 wk with BP >= 160/110: follow Severe Preeclampsia protocol (rx-73) immediately — where oral swallowed Epilat IR is an approved exception exclusively for preeclampsia!',
      'If acute target organ damage is present (Hypertensive Emergency): ICU admission with titrated IV antihypertensives (see rx-89).',
    ],
    neverDo: [
      'NEVER give sublingual Epilat (Nifedipine) capsules or immediate-release Nifedipine for non-pregnant asymptomatic severe HTN (precipitates stroke/MI from precipitous BP drop — oral swallowed Epilat exception is strictly for preeclampsia in rx-73!).',
      'NEVER attempt to drop BP to 120/80 in the ER or give routine Captopril/Lasix to a stable patient — target gentle reduction over 24–72h!',
    ],
    disposition: 'Discharge once BP stabilizes without organ symptoms with adjusted chronic antihypertensive regimen and 48–72h clinic follow-up.',
    patientAdvice: [
      'Take your blood pressure medication consistently every day and never stop when readings improve; reduce dietary salt/pickles and avoid NSAIDs that elevate BP.',
    ],
    redFlags: [
      'Chest pain or shortness of breath (ACS / acute pulmonary edema)',
      'Severe headache, visual blurring, or hemiparesis (stroke)',
      'Pregnancy >= 20 wk (preeclampsia — rx-73)',
    ],
  },
  'rx-24': {
    title: 'Post-ACS / Coronary Stent (PCI) Discharge Rx (ACC/AHA 2025)',
    complaint: 'Post-CCU discharge after ACS with drug-eluting stent (DES) — do NOT prescribe verbatim for patients requiring chronic anticoagulation (e.g., AF); see anticoagulation modification below',
    prescription: [
      {
        drug: '1) DAPT (for patients WITHOUT chronic anticoagulation & without high bleeding risk): Aspirin + Ticagrelor or Clopidogrel',
        dose: '**Aspocid 75–81mg PO OD** + **Brilique (Ticagrelor) 90mg PO q12h** (preferred post-ACS PCI if no contraindications) or **Plavix (Clopidogrel) 75mg PO OD** for default **12 mo** *(High bleeding risk: may de-escalate to **Ticagrelor monotherapy after >= 1 mo** per Cardiology decision — ACC/AHA 2025!)*',
        duration: 'Default 12 mo (or shortened if high bleeding risk)',
        egpNote: 'Patients on chronic oral anticoagulation (**AF** etc. — ACC/AHA 2025): **stop Aspirin 1–4 wk post-PCI** and continue OAC + single P2Y12 inhibitor (**Clopidogrel 75mg PO OD** preferred)!',
      },
      {
        drug: '2) High-Intensity Statin for All + Beta-Blocker & ACEi/MRA/SGLT2i as Indicated (LVEF / MI / HTN / DM / HF)!',
        dose: '**Ator / Lipitor 40–80mg** (or Rosuvastatin 20–40mg) PO QHS + **Concor (Bisoprolol) 1.25–10mg PO OD** & **Ramipril (Tritace) 2.5–10mg PO OD** (or Perindopril) when indicated (MI, reduced EF, HTN, DM); add **MRA & SGLT2i** for reduced LVEF!',
        duration: 'Lifelong therapy',
      },
      {
        drug: '3) Controloc 40mg (Pantoprazole) — for GI bleed risk on DAPT / OAC (NOT automatic for every patient!)',
        dose: '1 tab PO 30 min pre-breakfast (**Pantoprazole** is the practical preferred PPI with Clopidogrel — avoid Omeprazole/Esomeprazole)',
        duration: 'Duration of DAPT when indicated',
      },
    ],
    alternatives: [
      'Dinitra 5mg SL PRN acute chest pain (**call EMS immediately if pain persists > 5 min after nitrate!** Strictly contraindicated with Viagra/Cialis!).',
    ],
    neverDo: [
      'NEVER continue full 12-month DAPT (prolonged triple therapy) in a patient on chronic anticoagulation for AF (fatal hemorrhage — stop Aspirin at 1–4 wk per Cardiology!).',
      'NEVER discontinue stent antiplatelets without Cardiology approval (fatal stent thrombosis!), and NEVER prescribe NSAIDs post-MI.',
    ],
    disposition: 'Cardiology follow-up + repeat Lipid Profile at **4–12 wk** to optimize LDL per risk category (Very High Risk: LDL < 55 mg/dL and >= 50% reduction).',
    patientAdvice: [
      'Quit smoking completely, always carry your stent card, and call emergency services immediately if chest pain lasts more than 5 minutes after a sublingual nitrate tablet.',
    ],
    redFlags: [
      'Recurrent chest pain lasting > 5 min after SL nitrate or > 15 min total',
      'GI bleeding or black tarry stools (melena)',
      'Severe dyspnea and bilateral leg edema',
    ],
  },
  'rx-25': {
    title: 'Iron Deficiency Anemia — Adults & Pregnancy (AGA 2024 / FDA 2026)',
    complaint: 'Fatigue and pallor with microcytic anemia and Ferritin < 30 ng/mL (or < 45 per AGA, or < 100 with inflammation) — mandatory workup for underlying etiology (Celiac & H. pylori testing and bidirectional GI endoscopy when indicated)',
    prescription: [
      {
        drug: '1) Oral Iron (60–100mg elemental iron — verify elemental iron content per product!): Ferose / Haemojet / Ferrous Sulfate',
        dose: '1 tab PO OD or **every other day (alternate-day dosing)** (improves absorption & reduces constipation); recheck **CBC & Reticulocytes at 3–4 wk**, assess adherence/etiology, and continue **3 mo after Hb normalizes** to replenish Ferritin',
        duration: '3 mo after Hb normalization',
      },
      {
        drug: '2) IV Iron Alternative (oral intolerance/failure, malabsorption, or 2nd/3rd trimester pregnancy): Sacrofer or Ferinject',
        dose: 'Calculate total iron deficit and infuse in-hospital under hypersensitivity monitoring. **IV iron is CONTRAINDICATED in 1st trimester pregnancy (MHRA)!** **FDA 2026 Boxed Warning for Ferinject (Ferric Carboxymaltose):** risk of **severe symptomatic hypophosphatemia** (myopathy, bone pain, fractures) -> check serum phosphate in at-risk patients and before any repeat dose within 3 mo, and correct prior to dosing!',
        duration: 'Per calculated iron deficit',
      },
    ],
    alternatives: [
      'PRBC transfusion: clinical decision driven by symptoms, hemodynamic stability, active bleeding, and cardiac disease (NOT an isolated Hb number — generally considered at Hb < 7 g/dL, or < 8 g/dL with ACS/cardiac disease/symptoms).',
    ],
    neverDo: [
      'NEVER give IV iron in 1st trimester pregnancy, and NEVER repeat Ferinject without checking serum phosphate (FDA 2026 Boxed Warning)!',
      'Do NOT dose oral iron TID (spikes hepcidin and impairs absorption), and NEVER treat IDA in an adult male or postmenopausal woman with iron alone without investigating the cause (bidirectional GI endoscopy + Celiac/H. pylori testing)!',
    ],
    disposition: 'Follow up CBC and reticulocytes in 3–4 wk to confirm response and complete etiology workup; admit if hemodynamically unstable or transfusion required.',
    patientAdvice: [
      'Take oral iron at least 2 hours apart from tea, coffee, dairy, calcium, and antacids/PPIs; dark stools are expected and harmless. After Ferinject, report any muscle weakness or bone pain promptly.',
    ],
    redFlags: [
      'Black tarry stools (melena) or heavy rectal/uterine bleeding',
      'Dyspnea on minimal exertion or chest pain',
      'Failure of Hb to rise after 4 wk, or muscle weakness/bone pain post-Ferinject (check serum phosphate)',
    ],
  },
  'rx-26': {
    title: 'Acute Hypoglycemia Emergency (Adults & Pediatrics)',
    complaint: 'Cold diaphoresis, tremor, palpitations, confusion, or coma with RBS < 70 mg/dL (or < 54 mg/dL life-threatening)',
    prescription: [
      {
        drug: '1) Conscious Patient Able to Swallow: 15–15 Rule (Acarbose patients require PURE glucose only!)',
        dose: '15–20g fast-acting carbohydrate (half glass sweet juice or 3 tsp sugar) -> recheck RBS in 15 min, then follow with complex carb meal. **Acarbose (Glucobay) alert:** give **pure glucose/dextrose ONLY** — NOT table sugar (sucrose absorption is blocked by Acarbose!).',
        duration: 'Immediate STAT',
      },
      {
        drug: '2) Unconscious Adult: Dextrose 25% (100ml), Dextrose 10% (250ml), or D50% (50ml) IV',
        dose: '**25g IV dextrose STAT** (D10% and D25% are stocked in Egyptian government ERs!) + recheck RBS after 15 min',
        duration: 'ER STAT',
      },
      {
        drug: '3) Unconscious Child: Dextrose 10% ONLY (D10W) + Maintenance Infusion to Prevent Relapse!',
        dose: '**Neonates or APLS/NICE:** **D10W 2 ml/kg (0.2 g/kg) slow IV** (repeat if RBS stays low) · **Severe hypoglycemia/coma in children > 1 mo (AHA PALS):** **D10W 5 ml/kg (0.5 g/kg; max 25g) slow IV** -> then start **D10W maintenance infusion (GIR 4–8 mg/kg/min)** and recheck RBS in 15 min!',
        duration: 'ER STAT + maintenance infusion',
      },
      {
        drug: '4) Glucagon IM if No IV Access · Thiamine for Malnutrition/Alcohol (NEVER delay dextrose!)',
        dose: '**Glucagon (GlucaGen 1mg/ml) IM/SC:** **0.5mg if < 20–25 kg**; **1mg if >= 20–25 kg** (ineffective in hepatic glycogen depletion/starvation/liver failure!) · **Thiamine 100mg IV** immediately before or alongside dextrose in malnutrition/alcoholism to prevent Wernicke encephalopathy.',
        duration: 'STAT dose',
        egpNote: 'Egypt market note: pure single-agent Thiamine ampoules are not in retail pharmacies (**Becorenz IV/IM** is a B-complex; **NEVER give IM-only Neurobion or Tri-B as IV push!**).',
      },
    ],
    alternatives: [
      'Sulfonylurea-induced hypoglycemia (Amaryl / Diamicron / Daonil): 24h inpatient admission + D10% infusion + **Octreotide 50 mcg SC/IV q6h** for recurrent hypoglycemia — **4x concentration trap in Egypt:** **Octreostat 0.05mg/ml (= 1 ml)** vs **Sandostatin / Octreostat 0.1mg/ml (= 0.5 ml)** vs **Bendatreotid 0.2mg/ml (= 0.25 ml ONLY!)**.',
    ],
    neverDo: [
      'NEVER delay IV dextrose while waiting for Thiamine (give Thiamine immediately before or with dextrose without 1 second delay!), and NEVER inject IM Neurobion/Tri-B IV push!',
      'NEVER push Dextrose 50% directly into young children (causes venous necrosis & hyperosmolar injury — use D10W ONLY!).',
      'NEVER discharge sulfonylurea (Amaryl / Diamicron / Daonil) or long-acting insulin overdose simply because the patient woke up (severe delayed relapse occurs hours later at home!).',
    ],
    disposition: 'Admit 24h for sulfonylurea exposure, CKD, or recurrent hypoglycemia; discharge once RBS stabilizes and a meal is eaten if caused by short-acting insulin.',
    patientAdvice: [
      'Always carry fast-acting sugar or juice (or pure glucose tablets/gel if taking Glucobay) and see your physician to lower the offending diabetes dose.',
    ],
    redFlags: [
      'Persistent altered mental status despite RBS > 100 mg/dL (rule out stroke / toxic ingestion)',
      'Recurrent hypoglycemia within hours (sulfonylurea / renal impairment)',
    ],
  },
  'rx-27': {
    title: 'Primary Hypothyroidism (ATA)',
    complaint: 'Fatigue, weight gain, cold intolerance, constipation, and dry skin with elevated TSH and low Free T4 (assess etiology/Anti-TPO as needed, and rule out adrenal insufficiency if clinically suspected)',
    prescription: [
      {
        drug: 'Eltroxin / Euthyrox (Levothyroxine) — for Overt Hypothyroidism (NOT subclinical without indication!)',
        dose: '**Healthy young adult without cardiac disease:** **1.6 mcg/kg/d PO OD AM** · **Elderly or cardiac disease:** start low (**12.5–25 mcg PO OD**) and titrate slowly! *(**Fatal Rule — FDA:** treat **adrenal insufficiency with Hydrocortisone BEFORE starting Levothyroxine** whenever suspected — especially in Myxedema Coma — to prevent fatal adrenal crisis!)*',
        duration: 'Lifelong therapy',
        egpNote: 'Take 1 tab PO OD AM on an empty stomach with plain water 30–60 min before breakfast',
      },
    ],
    alternatives: [
      'Pregnant hypothyroid patients: increase dose by ~**20–30%** upon positive pregnancy test, check TSH/FT4 promptly then q4 wk in 1st half (trimester/lab-specific target, typically < 2.5 in 1st trimester), and **revert to pre-pregnancy dose immediately postpartum** with repeat TSH at 6 wk!',
    ],
    neverDo: [
      'NEVER initiate Levothyroxine before excluding/treating adrenal insufficiency with steroids when clinically suspected or in Myxedema Coma (precipitates fatal adrenal crisis!).',
      'NEVER start a full replacement dose in cardiac patients or elderly > 60 yr, and NEVER discontinue Levothyroxine during pregnancy!',
    ],
    disposition: 'Clinic follow-up with repeat TSH 6–8 wk after every dose change; ICU admission + IV Hydrocortisone BEFORE Levothyroxine if Myxedema Coma suspected.',
    patientAdvice: [
      'Separate Eltroxin from iron and calcium by at least 4 hours; with PPIs, spacing alone does not eliminate absorption effects — repeat TSH monitoring is required to adjust dose.',
    ],
    redFlags: [
      'Chest pain or palpitations after starting Levothyroxine',
      'Severe hypothermia and altered sensorium (myxedema coma — give IV Hydrocortisone before Levothyroxine)',
      'Hypotension, severe dizziness, and nausea after starting therapy (suspected adrenal insufficiency)',
    ],
  },

  // --- OB/GYN (rx-28) ---
  'rx-28': {
    title: 'Stable Chronic & Gestational Hypertension in Pregnancy',
    complaint: 'Persistent BP 140/90–159/109 in pregnancy without severe features, proteinuria, or HELLP abnormalities (BP target: 135/85 per NICE, < 140/90 per ACOG)',
    prescription: [
      {
        drug: '1) 1st-Line (NICE NG133): Labipress 100mg / Trandate 200mg (Labetalol — contraindicated in asthma!) or Nifedipine ER',
        dose: '**Labetalol PO:** start **100mg q12h**, titrate to 200–400mg q8–12h (max 2400mg/d — **STRICTLY AVOID in asthma!**). **1st-line alternative (extended-release):** **Epilat Retard 20mg SR** or **Adalat LA 30mg** (start 30–60mg/d divided/ER, max **120mg/d** — swallow whole, NEVER crush!)',
        duration: 'Throughout pregnancy',
      },
      {
        drug: '2) 3rd-Line (if Labetalol & Nifedipine unsuitable): Aldomet 250mg (Methyldopa)',
        dose: '**250mg PO q8–12h**, titrate gradually up to 2–3g/d divided (monitor **LFTs**, sedation, and fluid retention; **stop within 2d postpartum due to postpartum depression risk — NICE!**)',
        duration: 'During pregnancy (stop within 2d postpartum)',
      },
      {
        drug: '3) Aspocid 75–150mg (ONLY for pregnancies with preeclampsia risk factors — NOT universal!)',
        dose: '1 tab PO QHS started between **12 and 28 wk** (ideally **before 16 wk**) until 36 wk–delivery',
        duration: 'Wk 12–16 until delivery',
      },
    ],
    alternatives: [
      'If BP reaches **>= 160/110**: **IMMEDIATE OB EMERGENCY** requiring urgent antihypertensive therapy within minutes and admission under Severe Preeclampsia protocol (rx-73) — NOT a routine clinic visit!',
    ],
    neverDo: [
      'STRICTLY CONTRAINDICATED in pregnancy: ACE inhibitors (Capoten / Tritace / Ezapril), ARBs (Tareg / Atacand), and Atenolol (fetal renal failure, teratogenicity, IUGR)!',
      'NEVER give Labetalol in asthma, NEVER crush Nifedipine ER tablets, and NEVER continue Methyldopa > 2d postpartum (postpartum depression risk)!',
    ],
    disposition: 'Weekly BP, symptom, and fetal growth monitoring with quantitative urine protein (**PCR / ACR** — NOT dipstick alone!) plus CBC/platelets, renal panel, and LFTs.',
    patientAdvice: [
      'Check blood pressure regularly and go to the ER immediately if BP reaches 160/110 or if severe headache, visual changes, epigastric pain, or reduced fetal movement occur.',
    ],
    redFlags: [
      'BP >= 160/110 (immediate OB emergency — rx-73)',
      'Severe headache refractory to Paracetamol or visual flashes/scotomata',
      'Epigastric/RUQ pain, reduced fetal movement, or platelet/hepatic/renal lab abnormalities',
    ],
  },

  // --- Pediatrics & NICU (rx-29 .. rx-34) ---
  'rx-29': {
    title: 'Pediatric Acute Gastroenteritis & Rehydration (WHO Plans A/B/C)',
    complaint: 'Child with acute watery diarrhea (example 10 kg) with no dehydration or mild-to-moderate dehydration without shock (plus Plan C for severe dehydration)',
    prescription: [
      {
        drug: 'Rehydran-N / Lohydran / Hydro-Safe (Low-Osmolarity ORS — verify dilution volume on packet!)',
        dose: '**Plan A (No dehydration):** 50–100ml PO after each loose stool (< 2 yr) or 100–200ml (>= 2 yr) · **Plan B (Mild–moderate dehydration):** **75 ml/kg PO over 4h** (= 750ml for 10 kg) in frequent small sips, then reassess',
        duration: 'Until diarrhea resolves',
        egpNote: 'Egypt dilution trap: retail pharmacy sachets (**Rehydran-N / Lohydran / Hydro-Safe**) dissolve in **200ml**, while government hospital packets may be for **1L** — always read the printed volume on the exact packet!',
      },
      {
        drug: 'Sulfozinc Syrup (20mg/5ml or 10mg/5ml) or Zinc Origin (Syrup 0.2g/100ml = 10mg/5ml; or 20mg dispersible tabs)',
        dose: '**Age < 6 mo: 10mg elemental zinc PO OD** · **Age >= 6 mo: 20mg elemental zinc PO OD** — **from 20mg/5ml (Sulfozinc 20):** 2.5ml (< 6 mo) or 5ml (>= 6 mo) · **from 10mg/5ml (Sulfozinc 10 or Zinc Origin syrup 0.2g/100ml):** **5ml (< 6 mo) or 10ml (>= 6 mo)** (or 1/2 or 1 tab **Zinc Origin 20mg dispersible** dissolved in water)',
        duration: 'x 10–14d (full course)',
        egpNote: '2x Egypt concentration trap: **Zinc Origin syrup (0.2g/100ml)** provides only **10mg elemental zinc/5ml** (NOT 20mg/5ml!), while **Sulfozinc** comes in both 20mg/5ml and 10mg/5ml — check elemental zinc concentration before calculating!',
      },
      {
        drug: 'Jonda / Nausicease Syrup 4mg/5ml or Emerest 4mg ODT (or ER Danset amp — ONLY for vomiting blocking ORS, age >= 6 mo)',
        dose: '**0.15 mg/kg PO/IV single dose** (cap **4mg if <= 30 kg**, max **8mg if > 30 kg**; weight bands: 8–15 kg = 2mg, 15–30 kg = 4mg, > 30 kg = 8mg — 10 kg = 1.5–2mg = ~2–2.5ml syrup), wait 20 min before restarting ORS **after excluding bowel obstruction/bilious vomiting and checking QT/electrolytes (rx-12)**',
        duration: 'Single dose PRN',
      },
    ],
    alternatives: [
      '**Severe dehydration / Shock (WHO Plan C — 100 ml/kg Ringer Lactate or 0.9% NaCl IV):** **< 12 mo:** **30 ml/kg over 1h** (with rapid 20 ml/kg bolus if in shock) then **70 ml/kg over 5h** · **>= 12 mo:** **30 ml/kg over 30 min** then **70 ml/kg over 2.5h**; reassess frequently, check RBS/electrolytes, and start ORS as soon as able to drink.',
      'Bloody diarrhea with high fever/systemic toxicity (suspected Shigella): consider stool culture & **Azithromycin 10 mg/kg/d PO OD x 3d** — **Bloody diarrhea WITHOUT high fever (suspected STEC / E. coli O157:H7):** **STRICTLY AVOID antibiotics and antimotility agents** due to **Hemolytic Uremic Syndrome (HUS — see rx-12)**!',
    ],
    neverDo: [
      'STRICTLY AVOID **Primperan (Metoclopramide)** (acute dystonia!), **Motilium (Domperidone)** (QT prolongation/cardiac arrest!), and **Imodium (Loperamide)** in children!',
      'NEVER routinely prescribe **Antinal (Nifuroxazide)**, **Flagyl**, or antibiotics for viral watery diarrhea; strictly avoid **Kapect Compound** (contains Co-trimoxazole/sulfa!) and **Smecta (Diosmectite) in age < 2 yr** (ANSM trace lead warning)!',
      'NEVER give **Ibuprofen (Brufen)** or **Voltaren** to a dehydrated or vomiting child (acute kidney injury risk!), and NEVER give antibiotics for afebrile bloody diarrhea (**STEC / HUS** risk!).',
    ],
    disposition: 'Discharge for Plan A or successful Plan B; immediate admission for severe dehydration (Plan C), failed oral rehydration, bilious vomiting, or age < 3 mo.',
    patientAdvice: [
      'Continue breastfeeding and usual feeding; administer ORS in frequent tiny sips via syringe or spoon, and double-check the water volume printed on the ORS sachet.',
    ],
    redFlags: [
      'Severe lethargy, difficult arousal, absent tears, or sunken eyes',
      'Blood in stool (especially afebrile with pallor/oliguria: suspected STEC/HUS) or persistent high fever',
      'No wet diaper/urine for > 6–8h or green bilious vomiting',
    ],
  },
  'rx-30': {
    title: 'Safe Pediatric Antipyretic Dosing by Weight',
    complaint: 'Fever >= 38°C causing distress or discomfort (treat the child comfort, NOT the thermometer number alone — NICE NG143)',
    prescription: [
      {
        drug: 'Cetal Syrup 250mg/5ml (or Cetal Drops 100mg/ml for infants; or Paramol 120mg/5ml)',
        dose: '**15 mg/kg/dose PO q6h** (min interval 4–6h, **max 4–5 doses/24h!**) — **Mandatory daily cap: 60–75 mg/kg/d** (**<= 60 mg/kg/d** in infants < 3 mo or malnutrition; adult max **1g/dose & 4g/d**). Example 10 kg = 150mg = **3ml of Cetal 250mg/5ml**, **1.5ml drops**, or **6.25ml of 120mg/5ml**',
        duration: 'PRN discomfort only',
        egpNote: 'Egypt traps: **Cetal syrup 250mg/5ml** is DOUBLE the concentration of **Paramol 120mg/5ml**! Giving 15 mg/kg q4h (6 doses) = 90 mg/kg/d (hepatotoxicity!). Suppositories (**Cetal 120/300mg, Paramol 125mg**) have erratic absorption and MUST count toward the daily cap!',
      },
      {
        drug: 'Brufen Syrup 100mg/5ml (ONLY age >= 6 mo & NO dehydration, varicella, or severe asthma!)',
        dose: '**10 mg/kg/dose PO q6–8h** PC (**max 3–4 doses/24h**; **single-dose cap 400mg**; **daily cap 30–40 mg/kg/d, max 1200mg/d OTC**). Example 10 kg = 100mg = **5ml**',
        duration: 'PRN discomfort only',
        egpNote: 'Egypt trap: dispense plain **Brufen syrup** ONLY — NOT **Brufen Flu** (contains Pseudoephedrine, contraindicated < 6 yr) and NOT combo cold products (**Cetal Cold/Sinus**) to avoid accidental Paracetamol doubling!',
      },
    ],
    alternatives: [
      'Infants < 6 mo, dehydration/vomiting, varicella (chickenpox), or suspected renal impairment: **Paracetamol ONLY** (strictly avoid Brufen!).',
      '**Febrile Infant < 60d Evaluation (AAP 2021 — see rx-95):** Age **<= 21d** (temp >= 38°C) = **mandatory full admission + blood/urine cultures + LP + IV antibiotics!** · Age **22–60d** = **immediate ER evaluation** with inflammatory markers (ANC/CRP/PCT), UA/urine culture, and blood culture to guide admission and LP!',
    ],
    neverDo: [
      'NEVER routinely alternate or combine Paracetamol and Ibuprofen (NICE NG143 / AAP — increases dosing errors and hepatic/renal toxicity; switch ONLY if distress persists before the next scheduled dose!).',
      'STRICTLY AVOID **Diclofenac suppositories/injections (Voltaren / Declophen)** for pediatric fever (< 1 yr lethal, rejected routinely), **Aspirin** (< 16 yr: Reye syndrome), and **Brufen** under 6 mo or with dehydration/varicella!',
      'NEVER use **ice packs or alcohol rubs**, and **NICE NG143 advises against even routine tepid sponging** (causes shivering and discomfort without real benefit — lighten clothing and encourage fluids only!); NEVER use combo cold meds (**Brufen Flu / Cetal Cold**) under 6 yr!',
    ],
    disposition: 'Any infant <= 21d with fever >= 38°C = mandatory admission, LP, and IV antibiotics (rx-95); age 22–60d (or < 3 mo) = urgent ER sepsis workup!',
    patientAdvice: [
      'Always dose by weight using a graduated oral syringe rather than household spoons; do not automatically alternate or combine Paracetamol and Ibuprofen, and count any suppositories toward the daily maximum.',
      'Dress the child lightly in a comfortable room and encourage fluids; avoid ice, alcohol rubs, or cold sponging that causes shivering. The goal is child comfort, not forcing temperature to 37°C.',
    ],
    redFlags: [
      'Infant <= 21d (admit + LP + IV antibiotics immediately) or 22–90d with fever >= 38°C (ER immediately)',
      'Non-blanching petechial/purpuric rash',
      'Lethargy, seizures, neck stiffness, respiratory distress, or dehydration/refusing fluids',
    ],
  },
  'rx-31': {
    title: 'Pediatric Viral Croup (Laryngotracheobronchitis)',
    complaint: 'Child 6 mo–5 yr with barking cough, hoarseness, and stridor (example weight 12 kg)',
    prescription: [
      {
        drug: 'Epidron / Dexamethasone Ampoule 8mg/2ml (= 4 mg/ml — verify strength!)',
        dose: '**0.6 mg/kg PO single dose** for moderate-to-severe croup (max **10–16mg**; for **mild croup**, **0.15 mg/kg PO** is validated & effective per NICE/AAP/CPS) — example 12 kg at 0.6 mg/kg = **7.2mg = 1.8 ml** of **8mg/2ml** ampoule given PO with juice (or IM if intractable vomiting)',
        duration: 'Single STAT dose',
        egpNote: 'Two Egypt Dexamethasone traps: standard ampoules (**Epidron / Amriya / Sigma / EIPICO / MUP**) are **8mg/2ml (4mg/ml)**, whereas **Dexamethasone-SEDICO** is **5mg/1ml** (calculate carefully!); **Dexamethasone syrup (0.5mg/5ml = 0.1mg/ml)** is 40x weaker and inadequate for croup!',
      },
      {
        drug: 'ONLY for Stridor at Rest or Marked Retractions: L-Epinephrine 1:1000 (1mg/ml) Nebulized with O2',
        dose: '**0.5 ml/kg (max 5 ml) Neb** (example 12 kg = **5 ml** capped) + **mandatory 2–4h ER observation** to watch for rebound stridor',
        duration: 'ER STAT nebulization',
        egpNote: '4x Egypt trap (aligned with rx-35): use **1mg/ml** ampoule (**Epinephrine-Misr / Epinephrine-Memphis / Adrenaline-CID 1mg/ml**), NEVER **Epinephrine-Misr 0.25mg/ml**!',
      },
    ],
    alternatives: [
      'Alternative to Dexamethasone if severe vomiting without IM injection: **Pulmicort (Budesonide) 2mg Neb** single dose = **2 nebules of 0.5mg/ml (1mg/2ml = 4ml total)**; Egyptian equivalents at **1mg/2ml**: **Lungocort / Sonidair / Pulmiside**.',
      'Always rule out **Acute Epiglottitis (see rx-147)** if high fever, drooling, muffled voice without barking cough, and tripod posture!',
    ],
    neverDo: [
      'NEVER substitute **Solu-Cortef (Hydrocortisone)** at 0.6 mg/kg for Dexamethasone (25x weaker potency!).',
      'NEVER inject the nebulizer Epinephrine dose (5 ml) IM or IV!',
      'NEVER forcibly inspect the throat with a tongue depressor or separate the child from the parent (crying worsens airway obstruction!), and NEVER use **sedatives** or **routine hot steam tents** (no proven benefit and scald risk!).',
    ],
    disposition: 'Discharge mild croup after Dexamethasone; mandatory 2–4h ER observation after Epinephrine Neb; **mandatory admission if >= 2 Epinephrine doses needed**, persistent stridor at rest, or hypoxemia.',
    patientAdvice: [
      'Keep the child calm in your arms — crying narrows the airway; avoid hot steam (burn hazard); return immediately if stridor occurs while resting or chest retractions appear.',
    ],
    redFlags: [
      'Audible stridor at rest, severe chest retractions, or repeated need for Epinephrine nebulizations',
      'Cyanosis, SpO2 < 92%, or exhaustion/lethargy',
      'Drooling, dysphagia, high fever, and tripod posture (suspected epiglottitis — see rx-147)',
    ],
  },
  'rx-32': {
    title: 'Infant Acute Viral Bronchiolitis (RSV)',
    complaint: 'Infant < 2 yr with first episode of rhinorrhea progressing to tachypnea, wheezing, and fine crackles (usually winter RSV — beware apnea risk in infants < 6 wk even without wheezing)',
    prescription: [
      {
        drug: 'Normal Saline Nasal Drops & Gentle Superficial Suctioning',
        dose: 'Prior to every feed and sleep (**most impactful intervention** to improve breathing and feeding — avoid aggressive deep suctioning!)',
        duration: 'Daily until improved',
      },
      {
        drug: 'ER / Ward: Humidified O2 (NICE NG9 Thresholds) + NG Feeding First, Then Isotonic IV Fluids Only',
        dose: '**Oxygen (NICE NG9):** start ONLY if **SpO2 < 90%** in healthy infants **>= 6 wk**, or **< 92%** if **< 6 wk** or underlying cardiac/pulmonary/immune disease · **Fluids/Feeding:** small frequent feeds -> **NG feeding tube FIRST** if intake < 50–75%; if IV fluids required, use **isotonic (D5% in 0.9% NaCl)** (+ KCl) cautiously (**60–80% maintenance** due to **SIADH** risk per AAP/NICE NG29)!',
        duration: 'During admission',
        egpNote: 'Egypt IV fluid trap: **STRICTLY AVOID hypotonic fluids** (**0.18% NaCl / D4.3%**, **0.3% NaCl / D3.3%**, or **Neomaint**) due to severe hyponatremia and cerebral edema (SIADH)!',
      },
    ],
    alternatives: [
      'For worsening respiratory distress or fatigue in-hospital: **HFNC (High-Flow Nasal Cannula)** or **CPAP** in PICU.',
      '**Modern RSV Prevention (2024–2026):** single-dose **Nirsevimab** for infants before/during RSV season, or maternal **RSVpreF** vaccination at **32–36 wk gestation** (see rx-126) + strict smoke-free home.',
    ],
    neverDo: [
      'NEVER routinely prescribe **Farcolin (Salbutamol)**, steroids (**Dexamethasone/Predsol**), **Montelukast**, cough syrups, or antibiotics in viral bronchiolitis — ineffective and harmful!',
      'NEVER use **routine ER 3% hypertonic saline nebs**, **chest physiotherapy**, or **routine CXR** in typical bronchiolitis (leads to unnecessary antibiotics!).',
      'NEVER infuse hypotonic IV fluids **(0.18% NaCl / D4.3%)**, **(0.3% NaCl / D3.3%)**, or **Neomaint** in bronchiolitis (hyponatremia/SIADH)!',
    ],
    disposition: 'Immediate admission for age < 3 mo (especially < 6 wk or preterm — apnea risk!), SpO2 < 90% (>= 6 wk) or < 92% (< 6 wk / chronic illness), RR > 60, marked retractions/apnea, or feeding < 50%.',
    patientAdvice: [
      'Symptoms typically peak on days 3–5 and improve gradually over 2 weeks; clear the nose with saline, offer small frequent feeds, and strictly ban indoor smoking.',
    ],
    redFlags: [
      'Apnea pauses (especially in infants < 6 wk and preterms even without wheezing) or cyanosis',
      'Severe tachypnea RR > 60, marked chest retractions, or SpO2 < 90–92%',
      'Poor feeding (< 50% normal), dry diapers > 6h, or lethargy',
    ],
  },
  'rx-33': {
    title: 'Pinworms — Pediatric & Household Eradication (Enterobius vermicularis)',
    complaint: 'Intense nocturnal perianal pruritus and insomnia with visible fine white thread-like worms around the anus (confirm via morning Scotch Tape Test prior to bathing)',
    prescription: [
      {
        drug: 'Fluvermal Syrup or Tabs 100mg (Flubendazole) — or Antiver / Vermin (Mebendazole 100mg tab or 5ml of 100mg/5ml syrup)',
        dose: '**100mg (1 tab or 5ml syrup) PO single flat dose** for children (>= 1–2 yr) and adults — **treat ALL household members on the same day AND repeat at Day 14 precisely!**',
        duration: 'Day 1 STAT + repeat Day 14',
        egpNote: 'Both **Fluvermal (Flubendazole)** and **Antiver / Vermin (Mebendazole 100mg)** are available in Egypt with simple uniform dosing for the whole family.',
      },
      {
        drug: 'Approved Alternative: Alzental / Antizole / Vermizole (Albendazole — check concentration & bottle volume!)',
        dose: '**Age >= 2 yr & adults: 400mg PO single dose Day 1 + repeat Day 14** · **Age 1–2 yr: 200mg ONLY** (half dose!). In Egypt: **Alzental tabs = 200mg** (400mg = **2 tabs**), **Alzental syrup 100mg/5ml 20ml bottle (= 400mg total)**, whereas **Antizole 100mg/5ml 30ml bottle (= 600mg!)** and **Vermizole = 200mg/5ml (2x strength: 400mg = 10ml, 200mg = 5ml ONLY!)**',
        duration: 'Day 1 STAT + repeat Day 14',
        egpNote: '2x Egypt trap: **Vermizole syrup** is **200mg/5ml** (double Alzental/Antizole 100mg/5ml), and **Antizole** is a **30ml bottle (600mg)** — never give the entire bottle blindly!',
      },
    ],
    alternatives: [
      '**Pregnancy (especially 1st trimester) & infants < 1 yr:** **AVOID all benzimidazoles** and rely on **strict 6-week hygiene measures** (daily morning showers, hot-water laundering of underwear/linens, trimmed nails, hand hygiene) — **Egypt market note: Pyrantel Pamoate is unregistered in Egypt (0 products)!**',
      'Gold-standard confirmatory test when uncertain: **morning Scotch Tape Test** around the anus upon waking before washing or defecating (3 consecutive mornings) — NOT routine stool microscopy.',
    ],
    neverDo: [
      'STRICTLY AVOID **benzimidazoles (Fluvermal / Alzental / Antiver / Vermin)** in **pregnancy (especially 1st trimester — teratogenicity!)** and avoid in **infants < 1 yr**!',
      'Treating only the child without household contacts, or forgetting the Day 14 repeat dose, virtually guarantees reinfection!',
      'NEVER give a full Antizole (30ml = 600mg) or Vermizole (200mg/5ml) bottle without checking strength and age (age 1–2 yr takes **200mg Albendazole**, NOT 400mg!).',
    ],
    disposition: 'Outpatient household treatment with hygiene protocol; routine stool exams are unnecessary (eggs are laid perianally and detected by morning Scotch Tape Test!).',
    patientAdvice: [
      'Take daily morning showers (better than baths) to wash away eggs, trim nails short, wash underwear and bed linens in hot water on treatment day without shaking sheets in the air, and repeat the dose strictly on Day 14.',
    ],
    redFlags: [
      'Severe acute abdominal pain, persistent vomiting, weight loss, or anemia (investigate alternative cause)',
      '1st-trimester pregnancy or infant < 1 yr (avoid benzimidazoles — follow hygiene measures & consult specialist)',
    ],
  },
  'rx-34': {
    title: 'Infant Oral Thrush (Oral Candidiasis)',
    complaint: 'Adherent white plaques on tongue and buccal mucosa that do not wipe off easily with a damp swab (leaving an erythematous base when scraped)',
    prescription: [
      {
        drug: 'Mycostatin / Fungistatin Drops (Nystatin 100,000 IU/ml) — 1st-Line & Safe from Birth!',
        dose: '**Shake bottle well before every dose!** -> **1ml PO QID** (0.5ml to each side of mouth directly over plaques) after feeds (avoid feeding for 20–30 min afterward if possible)',
        duration: 'x 7–14d (continue 2d past resolution)',
      },
      {
        drug: 'Alternative ONLY for Term Infants >= 4 mo (>= 5–6 mo if preterm): Plain Daktarin 2% or Miconaz 2% Oral Gel',
        dose: 'Quarter teaspoon (**1.25ml**) QID after feeds — **MHRA Safe Technique:** smear **tiny amounts with a clean finger on the front of the mouth and tongue ONLY** in small portions (**NEVER squirt into the back of the throat!**)',
        duration: 'x 7d (continue 2d past resolution)',
        egpNote: 'FATAL Egypt trap: **Daktarin 2%** and **Miconaz 2% Oral Gel** are plain Miconazole, whereas **Micoban Oral Gel** contains **Lidocaine + Miconazole** (**FDA boxed warning: infant seizures & cardiac arrest — STRICTLY FORBIDDEN!**).',
      },
    ],
    alternatives: [
      '**Breastfeeding mother (aligned with rx-144):** rule out poor latch first before diagnosing nipple thrush; if confirmed, treat nipples simultaneously with **Miconaz / Daktarin 2% cream** or **Nocandida cream** (Egypt only pure Nystatin cream) after every feed, **wiping off visible residue before the next feed** to stop ping-pong reinfection!',
      '**Refractory or immunocompromised cases (specialist supervision):** **oral Fluconazole** (3–6 mg/kg/d PO OD x 7–14d; check drug interactions and LFTs).',
    ],
    neverDo: [
      '**FATAL Egypt trap:** NEVER prescribe **Micoban Oral Gel** to infants or children (contains topical **Lidocaine** — FDA boxed warning for seizures, cardiac arrest, and death!) — use plain Daktarin 2% or Miconaz 2% ONLY!',
      'STRICTLY AVOID **Miconazole Oral Gel** under **4 mo** and under **5–6 mo in preterm or dysphagic infants** (MHRA choking alert!), NEVER apply to the back of the throat, and watch for **CYP3A4/2C9 interactions** (e.g., Warfarin) even via oral gel absorption!',
    ],
    disposition: 'Outpatient care with breastfeeding latch & nipple assessment; evaluate immunity (CBC/HIV/immunodeficiency) if severe/recurrent thrush occurs past 6 mo without antibiotics or steroids.',
    patientAdvice: [
      'Shake Mycostatin thoroughly before each dose, boil bottle nipples and pacifiers daily, and treat maternal nipples concurrently while wiping off excess cream before feeds.',
      'If using Miconaz or Daktarin gel in infants >= 4 months, dab tiny portions with a clean finger onto the front of the mouth only — never squirt toward the throat.',
    ],
    redFlags: [
      'Complete feeding refusal, dehydration, or markedly reduced wet diapers',
      'No improvement within 7d or frequent recurrence past 6 mo without antibiotic exposure (immunologic workup)',
      'Choking, dysphagia, lethargy, or seizures after wrong oral gel use',
    ],
  },

  // --- Emergency, Surgery & OB/GYN (rx-35 .. rx-40) ---
  'rx-35': {
    title: 'Anaphylaxis vs Acute Urticaria',
    complaint: 'Sudden pruritic wheals/rash; with dyspnea, wheezing, lip/tongue angioedema, hypotension, or severe GI vomiting = life-threatening Anaphylaxis',
    prescription: [
      {
        drug: '1) Anaphylaxis IMMEDIATELY (RCUK 2021–2025): Adrenaline (Epinephrine) 1:1000 (1mg/ml) IM Anterolateral Thigh',
        dose: '**> 12 yr & adult: 0.5mg (0.5ml) IM** · **6–12 yr: 0.3mg (0.3ml) IM** · **6 mo–6 yr: 0.15mg (0.15ml) IM** · **< 6 mo: 0.1–0.15mg** (or 0.01 mg/kg) — **repeat q5 min PRN!** + O2 + supine with legs elevated (**pregnancy: left lateral tilt!**) + 0.9% NaCl bolus (500–1000ml adult / 10–20 ml/kg child)',
        duration: 'Immediate ER STAT',
        egpNote: '4x Egypt trap: verify ampoule label (**Epinephrine 1mg/ml** — NOT **Epinephrine-Misr 0.25mg/ml**!).',
      },
      {
        drug: '2) Refractory Anaphylaxis (no response after 2 IM doses): Call ICU + Diluted IV Adrenaline Infusion + Glucagon',
        dose: 'Start **diluted IV Adrenaline infusion** under ICU monitoring + repeat crystalloid boluses · For patients on **beta-blockers**: give **Glucagon (GlucaGen) 1–2mg IV/IM q5 min PRN**!',
        duration: 'ICU emergency',
      },
      {
        drug: '3) Uncomplicated Cutaneous Urticaria ONLY (no airway/BP involvement): Telfast 180mg or Zyrtec 10mg (syrup in kids)',
        dose: '**Adults:** plain **Telfast 180mg** or **Zyrtec 10mg PO OD** (2nd-gen antihistamines may be updosed up to **4x/d** in refractory urticaria per EAACI; for severe flares only: **Solupred Oro 20mg x 2 tabs = 40mg PO OD x 3d**) · **Pediatrics:** **Telfast 30mg/5ml** (>= 2 yr) or **Zyrtec** syrup/drops.',
        duration: 'x 5–7d',
        egpNote: 'Egypt market note: no single 40mg Prednisolone tab exists (use 2 tabs **Solupred Oro 20mg**), and avoid **Telfast Decongestant** (contains Pseudoephedrine!).',
      },
    ],
    alternatives: [
      '2nd-line adjuncts AFTER IM Adrenaline in Anaphylaxis: Farcolin Neb for persistent bronchospasm, and non-sedating antihistamine for cutaneous itching once airway and BP stabilize.',
    ],
    neverDo: [
      'NEVER give IV Avil or steroids BEFORE IM Adrenaline; **routine steroids in Anaphylaxis are NO LONGER recommended** (RCUK / AAAAI 2023 — neither open airways nor prevent biphasic reactions!).',
      'NEVER give Epinephrine 1:1000 IV push directly, and NEVER abruptly sit/stand the patient upright (Empty Ventricle Syndrome)!',
    ],
    disposition: 'Anaphylaxis: observe 4–8h in ER (admit 12–24h if >= 2 Adrenaline doses required, asthma, or severe presentation due to biphasic reaction risk).',
    patientAdvice: [
      'Record the offending drug or food on a medical alert card carried at all times and avoid it lifelong.',
    ],
    redFlags: [
      'Hoarseness, stridor, or tongue/uvular swelling',
      'Chest wheezing, hypotension, or syncope/dizziness',
      'Symptom recurrence at 4–12h (biphasic reaction)',
    ],
  },
  'rx-36': {
    title: 'Cutaneous Abscess & Purulent Boil',
    complaint: 'Painful, warm, tender, fluctuant subcutaneous collection filled with pus',
    prescription: [
      {
        drug: '1) Primary Definitive Treatment: Surgical Incision & Drainage (I&D)',
        dose: 'Under local anesthesia: incise, break up internal loculations, irrigate with Normal Saline, and leave open to drain (**routine gauze packing NOT required for small abscesses < 5 cm**; send **pus culture** for recurrent, severe, or failed cases!)',
        duration: 'Primary ER procedure',
      },
      {
        drug: '2) Anti-MRSA Antibiotic (ONLY with surrounding cellulitis, fever, DM/immunocompromise, or > 5 cm): Septrin DS, Doxycycline, or Clindamycin',
        dose: '**Septrin DS / Sutrim Forte (800/160mg):** 1–2 tabs PO q12h (avoid in 1st/3rd trimester pregnancy, age < 2 mo, G6PD rx-56, CKD/hyperkalemia) · or **Doxycycline (Vibramycin / Doxymycin) 100mg PO q12h** (avoid in pregnancy & < 8 yr; avoid Ambrodoxy/Doxy Plus/Mucocycline!) · or **Clindamycin (Dalacin C / Clindam) 300–450mg PO q8h** (mind MRSA resistance & C. difficile risk!)',
        duration: 'x 5–7d',
        egpNote: 'Egypt pack-count trap: **Septrin DS / Sutrim Forte / Vibramycin / Dalacin C 300mg** contain only **10 tabs/caps per box** (need 2 boxes to complete 5–7d; whereas **Clindam 300mg** has 16 caps)! Add a beta-lactam for Streptococcus if extensive non-purulent cellulitis surrounds the abscess alongside TMP-SMX/Doxy.',
      },
      {
        drug: '3) Safe Analgesia, Daily Dressing & RBS Check: Cetal 500–1000mg or Brufen 400mg + RBS',
        dose: '**Cetal 500–1000mg PO q6–8h** (max 4g/d; <= 2–3g/d in liver disease) or **Brufen 400mg PO q8h PC** (only if normal renal/GI status and no pregnancy >= 20 wk or anticoagulation — rx-20) + **check random RBS** in every patient with recurrent abscesses!',
        duration: 'x 3–5d',
      },
    ],
    alternatives: [
      'Pediatric MRSA abscess (**0 Clindamycin syrups in Egypt!**): **Septrin / Sutrim syrup (200/40mg/5ml)** at 8–12 mg/kg/d (TMP component) PO divided q12h x 5–7d after excluding G6PD and age < 2 mo (or Doxycycline for age >= 8 yr).',
    ],
    neverDo: [
      'NEVER rely on antibiotics alone without draining the abscess, and NEVER prescribe Augmentin monotherapy for a purulent abscess (beta-lactams do NOT cover MRSA!).',
      'NEVER squeeze abscesses in the central danger triangle of the face (cavernous sinus thrombosis risk!), and NEVER perform casual ER I&D for perianal, deep-space, or hand flexor tenosynovitis abscesses (urgent surgical consult!).',
    ],
    disposition: 'Discharge post-I&D with daily dressing and 48h wound review; admit for high fever, uncontrolled DM, or facial/hand/perianal/deep abscesses.',
    patientAdvice: [
      'Maintain daily sterile dressing changes, check random blood glucose and HbA1c if abscesses recur, and purchase the second antibiotic pack if prescribed.',
    ],
    redFlags: [
      'Rapidly spreading erythema or pain out of proportion (necrotizing fasciitis)',
      'High fever, rigors, or hypotension',
      'Abscess in the facial danger triangle, hand tendon sheath, or perianal area',
    ],
  },
  'rx-37': {
    title: 'Lacerated Wounds & ER Tetanus Prophylaxis Protocol',
    complaint: 'Laceration of hand, face, or extremity requiring neurovascular/tendon exam, copious irrigation, closure decision, and tetanus prophylaxis',
    prescription: [
      {
        drug: '1) Copious Normal Saline Irrigation + Pre-Anesthesia Sensory, Motor & Pulse Exam!',
        dose: 'Single most important step to prevent wound infection (Betadine on intact surrounding skin ONLY — never inside raw tissue!) · **Local Lidocaine max:** **4.5 mg/kg** plain or **7 mg/kg** with epinephrine (LAST risk! Epinephrine 1:100,000 is safe in healthy digits; avoid in PVD/Raynaud) + **X-ray** if glass/metal foreign body suspected',
        duration: 'Immediate procedure',
        egpNote: '2x Egypt trap: check **Lidocaine + Epinephrine** vial strength (**1% = 10mg/ml** vs **2% = 20mg/ml** — doubling concentration drastically increases LAST toxicity risk!).',
      },
      {
        drug: '2) Tetanus Vaccine (DTaP < 7 yr; Tdap/Td >= 7 yr) + Human Tetanus Immunoglobulin (Tetagam P 250 IU IM)',
        dose: '**Clean minor wound:** vaccine if < 3 doses/unknown or > 10 yr (NO TIG) · **Dirty/soil/nail wound:** vaccine if < 3 doses/unknown or > 5 yr **+ TIG 250 IU IM (separate syringe & limb!) if < 3 doses/unknown — AND MANDATORY for any HIV / severe immunocompromise regardless of vaccine history!**',
        duration: 'Single STAT dose',
        egpNote: 'Egypt traps: **Tetagam P 250 IU** is the correct human TIG (**beware equine ATS 1500 IU** — high anaphylaxis risk, and **Beriglobin P** is NOT specific TIG!); plain Tdap/TT vaccines are supplied via government/MOH health units.',
      },
      {
        drug: '3) Prophylactic Antibiotic (ONLY for bites, heavy contamination, hand/foot, or DM): Augmentin 1g + Rabies Protocol (rx-90)',
        dose: '**Augmentin 1g PO q12h x 5d** (animal & human bites — with **mandatory link to Rabies PEP protocol rx-90**: 15 min soap-and-water wash + Verorab + HRIG/ERIG!)',
        duration: 'x 5d',
      },
    ],
    alternatives: [
      'Penicillin allergy in bites (aligned with rx-90): **Doxycycline 100mg PO q12h + Flagyl 500mg PO q8h** in non-pregnant adults (for pregnancy / child < 8 yr: Cefuroxime or Ceftriaxone + Flagyl, or TMP-SMX + Clindamycin). Suture removal: face 4–5d, scalp 7–10d, trunk/limbs 10–12d, joints/back 14d.',
    ],
    neverDo: [
      'NEVER tightly suture contaminated bite wounds, knuckle punch lacerations (Fight Bite = human bite into MCP joint -> urgent hand surgery!), or heavily contaminated delayed wounds (> 12–24h)!',
      'NEVER use equine ATS as 1st-line when human Tetagam P is available, NEVER exceed Lidocaine max dose, and NEVER omit pre-anesthesia tendon/nerve exam.',
    ],
    disposition: 'Discharge with dry-wound care and suture-removal timing; refer to Hand/Plastic Surgery for tendon/nerve injury, fight bite, or complex facial laceration.',
    patientAdvice: [
      'Keep the wound clean and dry for the first 48 hours, and return immediately if pus, fever, or worsening throbbing pain develops.',
    ],
    redFlags: [
      'Loss of sensation or finger movement (nerve/tendon laceration) or wound over MCP knuckle (fight bite)',
      'Throbbing pain, spreading redness, or purulent discharge at 48–72h',
      'Perioral numbness, dizziness, or seizure after local anesthetic (LAST)',
    ],
  },
  'rx-38': {
    title: 'Acute Low Back Pain & Uncomplicated Ankle Sprain',
    complaint: 'Acute mechanical lumbar strain or uncomplicated ankle sprain without saddle anesthesia or fracture (apply Ottawa Ankle & Foot Rules)',
    prescription: [
      {
        drug: '1) 1st-Line (after excluding NSAID contraindications): Naproxen (Naprofen / Naprosyn) 500mg, Brufen 400mg, or Cataflam 50mg',
        dose: '**Naproxen 500mg PO q12h** or **Brufen 400mg PO q8h PC** with Controloc if GI risk factors (**STRICTLY AVOID in pregnancy >= 20 wk, CKD/AKI, peptic ulcer/bleed, anticoagulation, CHF/IHD, and aspirin asthma!**)',
        duration: 'x 5d only',
        egpNote: 'Egypt trap: avoid **Maxipan** (contains Diflunisal + Naproxen — duplicate NSAIDs!), and never stack **Declophen Plus / Myofen / Mark Fast** on top of another NSAID.',
      },
      {
        drug: '2) ONLY if NSAIDs Contraindicated (CKD/pregnancy/ulcer): Cetal 1g + Topical Compresses',
        dose: '**Cetal 1g PO q6–8h** (**max 4g/d; <= 2–3g/d in liver disease/elderly**) — Note (NICE NG59 / WHO 2023): **Paracetamol monotherapy has weak efficacy for low back pain** and is reserved for NSAID contraindications only! + warm compresses for back or ice for ankle',
        duration: 'x 5d',
      },
      {
        drug: '3) Short Muscle Relaxant for Severe Spasm ONLY (non-elderly): Multi-Relax (Cyclobenzaprine) 5mg or Myolgin with Extreme Caution!',
        dose: '**Multi-Relax 5mg PO QHS** (start 5mg; TCA-like -> **AVOID in elderly >= 65 yr [Beers]** and **Serotonin Syndrome** risk with SSRIs/SNRIs/Tramadol/MAOIs!) — if **Myolgin** is prescribed (contains **Paracetamol 300mg**!), count it toward total daily Paracetamol cap!',
        duration: 'x 3–5d only',
        egpNote: 'FATAL duplicate Paracetamol trap in Egypt: **Myolgin / Parafon / Relax / Relaxon / Myolax** ALL contain **Paracetamol 300mg** — NEVER combine with full-dose Cetal 1g q6h!',
      },
    ],
    alternatives: [
      'Ankle sprain (BJSM PEACE & LOVE): protect 24–48h, elevate, compression wrap, then early protected mobilization & gradual loading + immediate **X-ray if Ottawa Ankle & Foot Rules positive** (inability to bear weight 4 steps, or bony tenderness over malleoli, navicular, or 5th metatarsal base) and rule out Achilles rupture or high ankle sprain!',
    ],
    neverDo: [
      'NEVER combine Myolgin / Parafon with full-dose Cetal (hepatotoxicity!), and NEVER prescribe Multi-Relax to elderly >= 65 yr or serotonergic-drug users without checking interactions.',
      'NEVER order strict bed rest > 2d for acute low back pain, and NEVER discharge back pain with urinary retention or saddle anesthesia (Cauda Equina — emergent MRI & Neurosurgery immediately!).',
    ],
    disposition: 'Outpatient care and physiotherapy if persisting > 2 wk; urgent MRI for any Cauda Equina sign or progressive lower-limb weakness.',
    patientAdvice: [
      'Avoid heavy lifting and sudden bending, keep up gentle daily walking, and do not drive after taking muscle relaxants.',
    ],
    redFlags: [
      'Urinary retention/incontinence or saddle anesthesia (cauda equina syndrome)',
      'Sudden foot drop or audible pop at the Achilles tendon',
      'Fever, cancer history, major trauma, or pain waking patient from sleep',
    ],
  },
  'rx-39': {
    title: 'Vaginitis: Candidiasis, Bacterial Vaginosis (BV) & Trichomoniasis',
    complaint: 'Separate each diagnosis before treating: Candida (thick white curdy discharge & pruritus), BV (fishy odor & pH > 4.5), Trichomonas (frothy yellow-green discharge — STI)',
    prescription: [
      {
        drug: '1) Uncomplicated Candidiasis: Oral Diflucan 150mg (non-pregnant) or Topical Clotrimazole / Miconazole',
        dose: '**Non-pregnant uncomplicated:** **Fluconazole 150mg PO single cap** or topical Clotrimazole pessary (recurrent **>= 3 episodes/yr** or complicated Candida needs culture & longer regimen!). **Pregnancy:** **topical azole x 7d ONLY** (Canesten / Gyno-Daktarin — AVOID oral Fluconazole!).',
        duration: 'Single STAT dose / x 7d in pregnancy',
      },
      {
        drug: '2) Bacterial Vaginosis (BV — separate regimen): Flagyl / Amrizole 500mg (Metronidazole)',
        dose: '**Metronidazole 500mg PO q12h x 7d** (or intravaginal Metronidazole gel). **ACOG / NEJM 2025 Update for Recurrent BV:** consider concurrent male partner treatment with **oral Metronidazole (400–500mg q12h) + topical Clindamycin 2% cream x 7d**!',
        duration: 'x 7d',
      },
      {
        drug: '3) Trichomoniasis (separate STI protocol!): Flagyl / Amrizole 500mg + Partner Treatment & STI/HIV Screening',
        dose: '**Women:** **Metronidazole 500mg PO q12h x 7d** (NOT single dose!) + **treat all sexual partners** (single 2g may fail in some men — check protocol) + **STI/HIV screening** + **mandatory test-of-reinfection at 3 mo**!',
        duration: 'x 7d + retest at 3 mo',
      },
    ],
    alternatives: [
      'Pregnancy: topical Clotrimazole/Miconazole x 7d for Candida; oral Metronidazole for symptomatic BV/Trichomonas (avoid alcohol during Metronidazole and for 3d after!).',
    ],
    neverDo: [
      'NEVER lump BV and Trichomonas into one blind regimen without confirming diagnosis, and NEVER routinely give oral Fluconazole during pregnancy!',
      'NEVER recommend vaginal douching or perfumed soaps (destroys protective lactobacilli and causes recurrence!).',
    ],
    disposition: 'Outpatient care; evaluate for PID if fever, lower abdominal pain, or cervical motion tenderness (rx-76), and retest Trichomonas at 3 mo.',
    patientAdvice: [
      'Wear breathable cotton underwear and avoid vaginal douching; for Trichomoniasis, abstain completely from intercourse until both partners finish treatment and symptoms resolve.',
    ],
    redFlags: [
      'Fever, lower abdominal pain, or cervical motion tenderness (PID — rx-76)',
      'Abnormal vaginal bleeding',
      'Recurrent Candida >= 3 episodes/yr (order culture & HbA1c)',
    ],
  },
  'rx-40': {
    title: 'Acute Postpartum Hemorrhage — WHO 2025 MOTIVE Bundle (PPH)',
    complaint: 'Trigger immediate intervention at >= 300ml blood loss with abnormal vitals OR >= 500ml objective loss measured via calibrated drape (or any ongoing hemorrhage/shock — 4 Ts: Tone 70%)',
    prescription: [
      {
        drug: '1) Simultaneous MOTIVE Bundle IMMEDIATELY: Uterine Massage + Oxytocin + IV Fluids + Bladder Emptying!',
        dose: '**(M) Massage:** immediate uterine massage · **(O) Oxytocin (Syntocinon):** **10 IU IM** or controlled infusion **20–40 IU in 1L** at **125–250 ml/hr** (**NEVER rapid IV push!**) · **(IV) Fluids:** balanced crystalloids via two 16G cannulas · **(E) Exam:** check lacerations, retained placenta, and uterine inversion!',
        duration: 'Simultaneous STAT bundle',
      },
      {
        drug: '2) Kapron (Tranexamic Acid — TXA) 1g IV — Mandatory Part of MOTIVE Within First 3h!',
        dose: '**1g slow IV over 10–20 min** (repeat **1g IV** if bleeding continues after 30 min or restarts within 24h; mind renal status & thrombosis)',
        duration: 'STAT within first 3h',
      },
      {
        drug: '3) Uterotonic Escalation (stepwise if Oxytocin insufficient — never combine haphazardly!): Misotac / Methergin / Carboprost',
        dose: '**Misotac (Misoprostol) 800 mcg SL** (4 tabs of 200 mcg) · **or Methergin 0.2mg IM** (**STRICTLY CONTRAINDICATED in HTN / preeclampsia!**) · **or Carboprost 250 mcg IM** (if available — **CONTRAINDICATED in asthma!**). *(Egypt note: **Carbetocin 100 mcg** — Pabal/Splendotocin — is used for PPH prophylaxis, especially at C-section!)*',
        duration: 'Immediate escalation if bleeding persists',
      },
    ],
    alternatives: [
      'Refractory hemorrhage: intrauterine Bakri balloon tamponade / **Massive Transfusion Protocol MTP (1:1:1 — PRBCs : FFP : Platelets)** + **Fibrinogen / Cryoprecipitate** + **correct Ca2+ & warm patient** / emergent OR!',
    ],
    neverDo: [
      'NEVER rely on visual blood-loss estimation (misses ~50% — use a calibrated drape!), and NEVER wait for 500–1000ml if blood loss reaches 300ml with tachycardia or hypotension!',
      'NEVER give Oxytocin as rapid IV push, NEVER give Methergin in HTN/preeclampsia, and NEVER give Carboprost in asthma!',
      'NEVER delay Kapron (TXA) past 3h, and never overlook platelets and fibrinogen in massive hemorrhage.',
    ],
    disposition: 'Labor ward / OB-OR emergency with anesthesia team + two 16G IV lines + urgent crossmatch, coagulation profile, and fibrinogen.',
    patientAdvice: [
      'Close monitoring of vital signs, cumulative blood loss, uterine tone, and hemoglobin after hemorrhage control.',
    ],
    redFlags: [
      'Blood loss >= 300ml with Shock Index >= 0.9, HR > 100, or BP < 100/60',
      'Ongoing bleeding despite a firmly contracted uterus (cervical/vaginal tear, DIC, or uterine inversion)',
      'Oliguria or falling fibrinogen',
    ],
  },

  // =========================================================================
  // PART 2: ESSENTIAL EGYPTIAN ER & CLINIC RX TEMPLATES (rx-41 .. rx-75)
  // =========================================================================

  // --- Emergency & Resuscitation (rx-41 .. rx-47) ---
  'rx-41': {
    title: 'Acute Coronary Syndrome / STEMI (ACC/AHA 2025 & ESC 2023)',
    complaint: 'Crushing chest pain > 20 min or ST-elevation on 12-lead ECG (acquired & interpreted within 10 min of arrival)',
    prescription: [
      {
        drug: '1) Aspocid 75mg / Rivo 75mg x 4 tabs (300mg chewed) + Pathway-Specific P2Y12 Loading (PCI vs Lytic vs NSTEMI)',
        dose: '**Aspirin 300mg chewed STAT** (Aspocid 75mg / Aspocid Paed / Rivo 75mg; **NOT enteric-coated Jusprin 81mg!**) + **STEMI for Primary PCI:** **Brilique 180mg** or **Clopidogrel 600mg** · **STEMI with Fibrinolysis:** **Clopidogrel 300mg** (**75mg ONLY if age >= 75 yr!**) · **NSTEMI:** **do NOT routinely preload P2Y12** if invasive angiography is planned within < 24h!',
        duration: 'STAT loading',
        egpNote: 'FATAL warning: **Brilique (Ticagrelor) is CONTRAINDICATED with Streptokinase fibrinolysis!** Also watch Egypt strengths: **Brilique 60mg vs 90mg** and **Plavix 75mg vs 300mg**!',
      },
      {
        drug: '2) Ator 80mg + Pathway-Specific Anticoagulation (Primary PCI vs Lytic vs NSTEMI — NEVER crossover UFH & Clexane!)',
        dose: '**Ator 80mg PO STAT** + **Primary PCI:** **UFH (70–100 IU/kg IV)** or **Enoxaparin 0.5–0.75 mg/kg IV** (**Egypt trap: Heparin vial 5,000 IU/ml x 5ml = 25,000 IU!**) · **With Fibrinolytic (< 75 yr):** **Clexane 30mg IV bolus + 1 mg/kg SC q12h (max 100mg for first 2 doses)** · **>= 75 yr:** **0.75 mg/kg SC q12h WITHOUT IV bolus (max 75mg for first 2 doses)** · **NSTEMI:** **Clexane 1 mg/kg SC q12h** (or UFH) · If CrCl < 30: OD.',
        duration: 'During admission',
      },
      {
        drug: '3) STEMI Reperfusion: Primary PCI (<= 120 min) or Fibrin-Specific Lytic (Actilyse / Metalyse) + Angiography 2–24h',
        dose: 'If Primary PCI unavailable within 120 min and symptom onset < 12h: prefer fibrin-specific lytic (**Actilyse** / **Metalyse**) over **Streptokinase (Sedonase 1.5M IU** in 100ml Saline IV over 60 min — **Egypt trap: Sedonase comes in BOTH 750K IU and 1.5M IU vials!**) + transfer for angiography at **2–24h** (pharmacoinvasive; or **immediate Rescue PCI** if < 50% ST resolution at 60–90 min!).',
        duration: 'Emergent reperfusion',
      },
    ],
    alternatives: [
      'Supplemental O2 ONLY if SpO2 < 90%; small IV **Morphine** aliquots for severe refractory pain only (**note:** Morphine delays oral P2Y12 absorption; **2x Egypt trap: Morphine 10mg/ml vs 20mg/ml!**).',
    ],
    neverDo: [
      'NEVER crossover between UFH and Clexane (major fatal bleeding risk!), and NEVER give **Streptokinase** to anyone previously exposed (> 5d prior — fatal anaphylaxis & neutralizing antibodies!).',
      'STRICTLY AVOID Dinitra / Nitroglycerin in RV/Inferior MI, SBP < 90, or PDE5 inhibitor (Viagra/Cialis) use within 24–48h!',
      'NEVER administer fibrinolytics in NSTEMI (STEMI ONLY!), and do NOT routinely preload P2Y12 in NSTEMI headed for early angiography < 24h.',
    ],
    disposition: 'Immediate CCU admission or emergent transfer to a PCI center (Primary PCI / Pharmacoinvasive / Rescue PCI).',
    patientAdvice: [
      'Strict bed rest and continuous ECG monitoring are essential because lethal ventricular arrhythmias (VF) peak in the first hours.',
    ],
    redFlags: [
      'Hypotension BP < 90/60 (cardiogenic shock)',
      'Acute pulmonary edema or < 50% ST-segment resolution at 60–90 min post-lytic (Rescue PCI)',
      'Ventricular arrhythmia (VT/VF) or high-grade AV block',
    ],
  },
  'rx-42': {
    title: 'Acute Cardiogenic Pulmonary Edema & Acute Heart Failure',
    complaint: 'Sudden severe dyspnea with orthopnea, bilateral basal-to-apical crackles, and hypoxemia',
    prescription: [
      {
        drug: '1) Upright 90° Sitting + O2 ONLY if SpO2 < 90% + Early CPAP / BiPAP + STAT ECG',
        dose: 'Give O2 **ONLY if SpO2 < 90%** targeting **> 90%** (avoid hyperoxia!) · **Early NIV (CPAP/BiPAP)** significantly lowers intubation & mortality (**NIV contraindications:** coma/unprotected airway, active vomiting, shock/severe hypotension, pneumothorax!).',
        duration: 'Immediate STAT',
      },
      {
        drug: '2) Lasix (Furosemide) IV Accurately Dosed + Diuretic Response Check at 2–6h',
        dose: '**20–40mg IV** in diuretic-naive patients, or **1–2x usual home daily dose IV** in chronic users + Foley catheter and assess response at **2–6h** (target **UOP > 100–150 ml/hr** or **spot urine Na+ > 50–70 mEq/L**; double dose if inadequate!).',
        duration: 'STAT + response-guided',
        egpNote: '2x Egypt trap: **Lasix ampoule is 20mg/2ml** vs **Diusex / Furosemide 40mg/4ml**!',
      },
      {
        drug: '3) If SBP > 110 (and no contraindications): Nitroglycerin IV Infusion (Tridil / Nitroprinz)',
        dose: 'Start **10–20 mcg/min IV** and titrate to BP and dyspnea (or Dinitra 5mg SL bridge while setting up infusion) — **Nitrate contraindications:** Viagra/Cialis within 24–48h, severe aortic stenosis (Severe AS), and RV MI!',
        duration: 'Monitored IV infusion',
        egpNote: '5x Egypt trap: **Tridil 50mg/10ml (= 5mg/ml)** vs **Nitroprinz / Nitronal 50mg/50ml (= 1mg/ml)** — verify vial concentration before mixing!',
      },
    ],
    alternatives: [
      'If cardiogenic shock (SBP < 90): NO nitrates! Call CCU for **Dobutamine** (**4x Egypt trap: 250mg/5ml vs 250mg/20ml!**) and/or **Noradrenaline**.',
    ],
    neverDo: [
      'STRICTLY AVOID nitrates with PDE5 inhibitors (Viagra/Cialis) within 24–48h, severe AS, RV MI, or SBP < 90; NEVER apply NIV in coma, active vomiting, or pneumothorax!',
      'Avoid routine Morphine in acute pulmonary edema (increases respiratory depression and intubation rates!), and NEVER give IV beta-blockers or Verapamil in acute pulmonary edema.',
    ],
    disposition: 'CCU / ICU admission and treat precipitant (ACS, severe HTN, rapid AF, infection, or medication non-adherence).',
    patientAdvice: [
      'Once stabilized: restrict dietary sodium and fluid intake, adhere strictly to heart failure medications, and track daily weights.',
    ],
    redFlags: [
      'Altered mental status or respiratory exhaustion (immediate intubation)',
      'SBP < 90 with cold clammy extremities',
      'ST-elevation on ECG (STEMI)',
    ],
  },
  'rx-43': {
    title: 'Acute Hyperkalemia Emergency (UKKA / MHRA 2023)',
    complaint: 'Serum K+ >= 6.0 mEq/L or ECG changes (peaked T waves, prolonged PR, wide QRS — imminent cardiac arrest)',
    prescription: [
      {
        drug: '1) Cardiac Stabilization (UKKA/MHRA 2023): Calcium Gluconate 10% — 30 ml (= 3g = 3 x 10ml Ampoules)!',
        dose: '**30 ml (3g = 3 ampoules of 10ml = 6.8 mmol) Calcium Gluconate 10% slow IV over 10 min** under continuous ECG monitoring (repeat ECG at 5–10 min; **in Digoxin toxicity: extreme caution & slow over 20–30 min!**)',
        duration: 'Immediate STAT (onset within minutes)',
        egpNote: 'FATAL Egypt warning: strictly distinguish from **Calcium Chloride 10% 10ml** (central line ONLY!), and NEVER use **Cal-D B12** ampoules (contain Vit D2/B12!).',
      },
      {
        drug: '2) Intracellular K+ Shift: Actrapid 5–10U IV + 25g Dextrose + Farcolin 0.5% Neb (2–4 ml!)',
        dose: '**5–10 units Actrapid IV** (**prefer 5 units in CKD/ESRD**) + **25g Dextrose IV** (250ml D10%, 100ml D25%, or 50ml D50% over 15–30 min; **add preventive D10W infusion if baseline RBS < 126 mg/dL!**) + **Farcolin 0.5% (5mg/ml) 2–4 ml (= 10–20mg = 4–8x asthma dose!) Neb** (caution in ACS/tachycardia!).',
        duration: 'ER STAT + 6h RBS monitoring',
      },
      {
        drug: '3) K+ Removal: Lasix 40–80mg IV (if non-anuric) or Emergent Dialysis + Egypt-Available K+ Binder',
        dose: 'Hold all K+-raising drugs (ACEi / ARBs / Spironolactone / NSAIDs / KCl) · GI elimination in Egypt: **Lokelma** (preferred & safest) or **Sorbisterit / Renostrite** (calcium resonium); avoid SPS (**Resinokaten**) whenever possible due to colonic necrosis risk!',
        duration: 'Per urine output / dialysis',
        egpNote: 'Egypt market note: **Resonium** is NOT registered in Egyptian retail pharmacies (0 SKUs) — use **Lokelma** or **Sorbisterit / Renostrite**.',
      },
    ],
    alternatives: [
      'If severe metabolic acidosis (HCO3 < 18): NaHCO3 may be cautiously added under monitoring; emergent hemodialysis remains definitive therapy for anuria and ESRD.',
    ],
    neverDo: [
      'NEVER give Actrapid without dextrose unless RBS > 250 mg/dL — and **monitor RBS hourly for a FULL 6 hours** (NOT just 4h!) to catch fatal delayed hypoglycemia!',
      'NEVER wait for a repeat lab K+ before giving 30 ml Calcium Gluconate 10% if wide QRS or peaked T waves are on ECG, and NEVER push Calcium Chloride 10% peripherally or use Cal-D B12!',
    ],
    disposition: 'Admit with continuous ECG telemetry, repeat K+ in 1–2h, hourly RBS for 6h, and early Nephrology/dialysis coordination.',
    patientAdvice: [
      'Avoid high-potassium foods (bananas, dates, mangoes, orange juice, salt substitutes), attend all dialysis sessions, and review K+-raising drugs.',
    ],
    redFlags: [
      'QRS widening or sine-wave pattern (imminent cardiac arrest)',
      'Ascending muscle weakness',
      'Delayed hypoglycemia within 6h post-insulin',
    ],
  },
  'rx-44': {
    title: 'Adult Diabetic Ketoacidosis (DKA — ADA / EASD / JBDS 2024)',
    complaint: 'RBS >= 200 mg/dL or known DM (including Euglycemic DKA on SGLT2i) + ketonuria/ketonemia + metabolic acidosis (pH < 7.30 or HCO3 < 18) with dehydration, vomiting, and Kussmaul breathing',
    prescription: [
      {
        drug: '1) Fluids First: Balanced Crystalloid (Ringer Lactate) or 0.9% Normal Saline',
        dose: '**1L IV over 1st hour** (balanced Ringer Lactate is accepted and preferred alongside 0.9% NS!), then 250–500 ml/hr; once **RBS < 250 mg/dL**, add Dextrose (D5% or D10%) and continue until DKA resolves!',
        duration: 'Continuous IV',
      },
      {
        drug: '2) Potassium BEFORE Insulin (2024 Threshold = 3.5! Peripheral Max <= 10 mEq/hr!): Diluted IV KCl',
        dose: '**If K+ < 3.5 mEq/L** (raised from 3.3 in ADA/JBDS 2024!): **HOLD insulin** and replace KCl at **<= 10 mEq/hr peripherally** (e.g., **20–40 mEq in 1L over 2–4h — NEVER over 1h!**) · **If K+ 3.5–5.0:** add **20–30 mEq/L** once **urine output confirmed** · **If > 5.0–5.2:** hold K+.',
        duration: 'With IV fluids',
        egpNote: '4 Egypt KCl concentration traps: **15% 5ml (= 10 mEq)**, **15% 10ml (= 20 mEq)**, **1.5% Otsuka 25ml (= 5 mEq)**, **3% Otsuka 25ml (= 10 mEq)** — NEVER IV push!',
      },
      {
        drug: '3) Insulin: Actrapid 0.1 U/kg/hr -> Reduce to 0.05 U/kg/hr at < 250 + Continue Basal Insulin!',
        dose: 'Egypt mix: **50U Actrapid in 50ml NS (= 1 U/ml)** at **0.1 U/kg/hr** (70 kg = 7 ml/hr) -> when **RBS < 250**, add Dextrose **and reduce Actrapid to 0.05 U/kg/hr** (3.5 ml/hr) + **continue patient usual SC Basal Insulin (Lantus/Toujeo/Tresiba)** during infusion to prevent rebound!',
        duration: 'Until DKA resolution criteria met',
      },
    ],
    alternatives: [
      'DKA Resolution Criteria (ADA/JBDS 2024): **pH >= 7.3 + HCO3 >= 18 + beta-OHB < 0.6 mmol/L** (or AG <= 12) + RBS < 200; overlap SC insulin 1–2h before stopping IV drip (or 30–60 min after rapid mealtime bolus if basal was continued and patient is eating).',
    ],
    neverDo: [
      'NEVER start insulin before knowing K+ (K+ < 3.5 causes fatal cardiac arrest!), NEVER exceed **10 mEq/hr via peripheral IV**, and NEVER push KCl IV!',
      'NEVER exclude DKA because RBS < 250 in patients taking SGLT2i like Jardiance/Forxiga (Euglycemic DKA!), and NEVER give routine NaHCO3 unless pH < 6.9!',
    ],
    disposition: 'ICU / HDU admission with hourly RBS, q2–4h ABG/VBG & K+, and treatment of underlying precipitant.',
    patientAdvice: [
      'Never stop insulin during illness or vomiting (Sick Day Rules); temporarily hold SGLT2i tablets during acute illness or dehydration and monitor ketones.',
    ],
    redFlags: [
      'Severe altered mental status or sudden headache (cerebral edema)',
      'K+ < 3.5 mEq/L or anuria',
      'Concurrent septic shock, MI, or euglycemic DKA on SGLT2i',
    ],
  },
  'rx-45': {
    title: 'SVT & Rapid Atrial Fibrillation (AF with RVR — AHA 2025 / ESC 2024)',
    complaint: 'Sudden palpitations and HR > 150–180 bpm with ECG showing regular narrow-complex SVT or irregular rapid AF',
    prescription: [
      {
        drug: '1) Unstable Patient (BP < 90, chest pain, pulmonary edema, altered mental status): STAT Synchronized Cardioversion (AHA 2025)',
        dose: 'Synchronized Cardioversion (AHA 2025): initial energy **200 J for AF & Atrial Flutter** · **100 J for SVT & Monomorphic VT** after rapid analgosedation!',
        duration: 'ER STAT',
      },
      {
        drug: '2) Stable SVT: Modified Valsalva -> Adenosine IV (Adenocor / Caden 6mg/2ml ONLY!)',
        dose: 'Modified Valsalva first (~43% success); if failed: **Adenosine 6mg ultra-rapid IV push + immediate 20ml Saline flush** (then 12mg after 1–2 min; **reduce 1st dose to 3mg via central line or heart transplant!**)',
        duration: 'Continuous ECG monitoring',
        egpNote: 'FATAL Egypt trap: use **Adenocor / Caden 6mg/2ml** ONLY — NEVER inject **Adenosin Forte** or **Epinosine B Forte** (IM ATP, NOT for IV use!).',
      },
      {
        drug: '3) Stable AF with RVR: Treat Cause + Rate Control (Metoprolol IV / Verapamil / Digoxin) & CHA2DS2-VA Assessment!',
        dose: 'Treat triggers first (fever, dehydration, anemia, thyrotoxicosis), then rate control (target HR < 110) with Egypt IV options: **Metoprolol IV (Metopronad 5mg/5ml)**, **Isoptin / Izoptomil IV** (**ONLY if LVEF > 40%!**), or **Lanoxin / Cardixin 0.5mg/2ml IV** · Assess anticoagulation via ESC 2024 **CHA2DS2-VA**!',
        duration: 'Per rate response',
        egpNote: 'Egypt market note: **Diltiazem IV is unregistered (0)**, and **Cordarone / Concor** are oral only — for IV Amiodarone use **Cardiomep / Amiron / Cardionorm / Ronecard / Sunnydarone 150mg/3ml** or **Farcodarone 50mg/ml** slowly over 10 min!',
      },
    ],
    alternatives: [
      'In HFrEF with rapid AF: **Digoxin IV (Lanoxin / Cardixin)** or **Amiodarone IV** (150mg slowly over **10 min** — strictly respecting anticoagulation cardioversion window!) and NEVER Verapamil!',
    ],
    neverDo: [
      'NEVER pharmacologically (Amiodarone) or electrically cardiovert stable AF of **> 24h** or unknown duration without 3 wk therapeutic anticoagulation or TEE — and maintain **>= 4 wk anticoagulation post-cardioversion**!',
      'STRICTLY AVOID **Adenosine, Verapamil, Digoxin, Amiodarone, or Beta-blockers** in irregular wide-complex tachycardia (suspected **AF + WPW** — precipitates fatal VF! Treatment: synchronized cardioversion!).',
      'Avoid Adenosine in severe acute asthma exacerbation, and NEVER give IM Adenosin Forte IV!',
    ],
    disposition: 'Discharge stable SVT after sinus conversion with Cardiology referral; admit any instability, uncontrolled new-onset AF, or anticoagulation setup.',
    patientAdvice: [
      'Limit caffeine and stimulants, learn the Valsalva maneuver, and follow up with Electrophysiology for ablation of recurrent SVT or anticoagulation optimization in AF.',
    ],
    redFlags: [
      'Syncope, chest pain, or hypotension',
      'Irregular wide-complex QRS tachycardia (AF with WPW)',
      'Hemiparesis (cardioembolic stroke from AF)',
    ],
  },
  'rx-46': {
    title: 'Status Epilepticus in the ER (First 5, 10 & 20 Minutes)',
    complaint: 'Continuous seizure >= 5 min or >= 2 sequential seizures without recovery of consciousness (ABC + O2 + STAT RBS first)',
    prescription: [
      {
        drug: '1) 0–5 min (1st-Line — max 2 doses): Midazolam IM or Diazepam IV (Neuril / Epival / Valpam)',
        dose: '**No IV access:** **Midazolam IM (Dormicum / Midathetic):** **10mg if > 40 kg**, **5mg if 13–40 kg** (or 0.2 mg/kg; buccal 0.3–0.5 mg/kg) · **With IV access:** **Diazepam IV (Neuril / Epival / Valpam 10mg/2ml)** at **0.15–0.2 mg/kg (max 10mg/dose)** slowly **<= 2–5 mg/min**.',
        duration: 'Repeat ONCE after 5 min max',
        egpNote: 'Egypt traps: **Valium** is PO only and **Stesolid PR** does NOT exist (0)! Beware 3x **Dormicum / Midathetic** strength trap (**5mg vs 15mg/3ml** ampoules)!',
      },
      {
        drug: '2) 10–20 min (2nd-Line): Tiratam (Levetiracetam) 60 mg/kg IV (max 4500mg)',
        dose: 'Infuse IV over 10–15 min — safest profile for BP, liver, heart, and toxin-induced seizures (widely stocked in Egypt!)',
        duration: 'STAT loading dose',
      },
      {
        drug: '3) Egypt 2nd-Line Alternatives: Depalept IV (Valproate) or Phenytin IV (Phenytoin in NS ONLY!)',
        dose: '**Depalept 500mg/5ml vial IV:** **40 mg/kg (max 3000mg)** over 10 min (avoid in pregnancy, < 2 yr, or liver disease!) · or **Phenytin (Phenytoin) 20 mg/kg IV (max 1500mg)** in 0.9% NS ONLY at **<= 1 mg/kg/min (max 50 mg/min adult; <= 25 mg/min elderly/cardiac** under ECG & BP monitoring!).',
        duration: 'STAT loading dose',
        egpNote: 'Egypt traps: **Phenytin** comes in 2 strengths (**100mg/2ml vs 250mg/5ml**) — NEVER inject Phenytoin IM even if **Phentolept** ampoule lists IM!',
      },
    ],
    alternatives: [
      'Pregnant >= 20 wk with seizures: assume Eclampsia and give **4g MgSO4 10% (= 40ml) in 100ml NS IV over 15–20 min** immediately (see rx-73 — Egypt trap: **MgSO4 EIPICO 10ml = 1g** vs **Otsuka 25ml = 2.5g**!).',
      'Neonatal seizures: **Phenobarbital 20 mg/kg IV** after excluding hypoglycemia (D10W) and hypocalcemia (Egypt note: IV Phenobarbital is NICU/central-hospital stocked only; retail **Sominaletta** is IM only!).',
    ],
    neverDo: [
      'STRICTLY AVOID Phenytoin in **toxin-induced seizures (TCA / Tramadol / cocaine)** (ineffective & worsens cardiotoxicity!), NEVER dilute in D5W, NEVER inject IM (even if labeled on Phentolept!), and NEVER exceed 50 mg/min!',
      'NEVER exceed 2 benzodiazepine doses (respiratory arrest!), and NEVER force any object into a seizing patient mouth!',
      'AVOID Valproate (Depalept / Depakine) in pregnancy, women of childbearing potential without contraception, age < 2 yr, or suspected liver disease.',
    ],
    disposition: 'Immediate ICU / Neuro-ICU or PICU admission + electrolytes (Na+/Ca++/Mg++) and CT Brain.',
    patientAdvice: [
      'Place the seizing person in the recovery position without restraining them, maintain strict anti-epileptic adherence, and never stop seizure medications abruptly.',
    ],
    redFlags: [
      'Seizure persisting > 30 min (refractory SE -> anesthetic infusion & intubation)',
      'Hypoglycemia or fever with neck stiffness (meningitis)',
      'Head trauma or pregnancy (eclampsia — rx-73)',
    ],
  },
  'rx-47': {
    title: 'Acute Stroke — ER Code Stroke (AHA/ASA 2026)',
    complaint: 'Sudden unilateral weakness, facial droop, or slurred speech (FAST) — establish exact Last Known Well time immediately',
    prescription: [
      {
        drug: '1) STAT RBS + Non-Contrast CT Brain Within 25 min + CTA for Mechanical Thrombectomy (EVT)!',
        dose: 'Rule out hypoglycemia (stroke mimic) and intracranial hemorrhage (ICH) + **urgent CTA** to identify large-vessel occlusion (LVO) eligible for **EVT up to 24h**!',
        duration: 'Immediate STAT',
      },
      {
        drug: '2) Ischemic Stroke <= 4.5h (up to 9h / wake-up via advanced imaging): Alteplase or Tenecteplase (Co-Equal 1st-Line — AHA/ASA 2026!)',
        dose: '**Alteplase (Actilyse): 0.9 mg/kg IV (max 90mg — 10% bolus + 90% over 60 min)** · or **Tenecteplase (Metalyse 25mg): 0.25 mg/kg IV (max 25mg single rapid bolus!)**; lower BP **< 185/110 pre-lytic** and maintain **< 180/105 afterward**!',
        duration: 'Emergent thrombolysis window',
        egpNote: 'Egypt market: **Metalyse 25mg** is officially registered; hold ALL aspirin and anticoagulants for **24h post-thrombolysis** until repeat CT clears hemorrhage!',
      },
      {
        drug: '3) Post-CT Excluding ICH (non-lytic): Aspocid 150–300mg (or DAPT for Minor Stroke) + NPO for Dysphagia Screen',
        dose: '**Aspocid 150–300mg PO** (or **crushed via NGT** if dysphagic — NO plain aspirin suppository exists in Egypt!) · **Minor non-disabling stroke:** **DAPT (Aspirin + Clopidogrel x 21d)**! Strict NPO until formal bedside dysphagia screen passes.',
        duration: 'Start within 24–48h',
        egpNote: 'Egypt trap: **0 plain aspirin suppositories exist** — available **Vegaskine Compound** contains codeine + phenobarbital and is STRICTLY FORBIDDEN in stroke!',
      },
    ],
    alternatives: [
      'If **Acute Intracerebral Hemorrhage (ICH)** on CT: smoothly target **SBP 130–140 mmHg** + immediate anticoagulation reversal: for Warfarin give **Konakion MM / Phytovit MM 10mg slow IV** (**NEVER give IM Amri-K / Adcokion IV or IM!**) + **4F-PCC** (central hospital stocked only — not in retail pharmacies) or **FFP** (**Praxbind / Andexanet** are unregistered in retail pharmacies in Egypt!).',
    ],
    neverDo: [
      'NEVER give Aspirin, Plavix, or Clexane prior to CT Brain, and NEVER give them within **24h after Alteplase / Tenecteplase** until repeat CT rules out hemorrhage!',
      'NEVER aggressively drop SBP **< 140 mmHg** post-thrombolysis or EVT (**Class III: Harm — AHA/ASA 2026!**); in non-lytic ischemic stroke do NOT lower BP unless **>= 220/120 mmHg**!',
    ],
    disposition: 'Immediate Stroke Unit admission, urgent transfer to EVT thrombectomy center, or ICU.',
    patientAdvice: [
      'Every minute lost means millions of neurons destroyed; rapid arrival at a CT-capable stroke center saves mobility and speech.',
    ],
    redFlags: [
      'Worsening consciousness or pupillary dilation',
      'Sudden thunderclap headache (SAH)',
      'Respiratory distress, aspiration, or post-lytic bleeding',
    ],
  },

  // --- Pulmonology & ENT (+2) ---
  'rx-48': {
    title: 'Acute COPD Exacerbation',
    complaint: 'COPD patient (chronic smoker) with acute worsening of dyspnea, increased sputum volume, or sputum purulence',
    prescription: [
      {
        drug: '1) Controlled O2 (Venturi 24–28% or Nasal 1–2 L/min) — Target SpO2 88%–92% + Repeat ABG',
        dose: 'Start **NIV (BiPAP)** for acute hypercapnic respiratory failure (**pH <= 7.35 & PaCO2 >= 45 mmHg** and/or severe work of breathing without NIV contraindications) — if pH < 7.25 or declining consciousness, obtain immediate ICU/airway evaluation with close monitoring and intubation readiness',
        duration: 'During acute exacerbation',
      },
      {
        drug: '2) Nebulizers: Farcolin (2.5–5mg) + Atrovent (500 mcg) Driven by Compressed Air',
        dose: 'Neb q20–30 min for 1st hour, then q4–6h',
        duration: 'During exacerbation',
      },
      {
        drug: '3) Systemic Steroid x 5d ONLY: Solupred / Prednisolone 40mg PO (or Solu-Medrol 40mg IV)',
        dose: '**40mg PO/IV OD AM x 5d ONLY** (courses > 5d add no benefit and increase adverse effects!)',
        duration: 'x 5d',
      },
      {
        drug: '4) Antibiotic (ONLY if increased sputum purulence + 2nd cardinal symptom [dyspnea/volume], or requiring NIV/ventilation): Augmentin 875/125mg, Doxycycline, or Azithromycin',
        dose: '**Augmentin 875/125mg (1g) PO q12h x 5d** — or **Doxycycline 100mg PO q12h x 5d** — or **Azithromycin 500mg PO OD x 3d** (or 500mg day 1 then 250mg x 4d; check renal status & QT)',
        duration: 'x 5d (or x 3d Azithromycin)',
      },
      {
        drug: '5) Inpatients: VTE Prophylaxis (Clexane / Enoxaparin)',
        dose: '**40mg SC OD** (adjust in renal impairment or extreme body weight unless bleeding contraindication — GOLD)',
        duration: 'Duration of admission',
      },
    ],
    alternatives: [
      'Do NOT prescribe empiric Levofloxacin simply for frequent exacerbations; reserve ONLY for documented Pseudomonas risk factors (or prior isolation) with sputum culture, renal/QT/tendon review, and Pulmonology consult.',
    ],
    neverDo: [
      'Avoid uncontrolled high-flow O2 in COPD exacerbations — use titrated O2 (target 88–92%) with repeat ABG to avoid worsening hypercapnia and respiratory acidosis.',
      'STRICTLY AVOID sedatives and hypnotics (depress respiratory drive).',
    ],
    disposition: 'Admit if pH <= 7.35, SpO2 < 88%, respiratory fatigue, poor response to nebs, or unstable comorbidities; discharge stable cases with Pulmonology follow-up.',
    patientAdvice: [
      'Smoking cessation is the single intervention that halts lung decline; stay consistent with maintenance inhalers and get influenza and pneumococcal vaccines.',
    ],
    redFlags: [
      'Somnolence, confusion, or severe respiratory acidosis (immediate ICU/airway evaluation)',
      'Cyanosis, severe dyspnea, or respiratory exhaustion',
      'Leg edema and chest pain (suspected PE / heart failure)',
    ],
  },
  'rx-49': {
    title: 'Acute Otitis Externa (Swimmer Ear)',
    complaint: 'Severe otalgia markedly worsened by tragal tenderness or pinna traction + pruritus, otorrhea, and ear canal edema',
    prescription: [
      {
        drug: 'Ciprofloxacin 0.3% +/- Dexamethasone 0.1% Ear Drops (e.g., Ciprocin 0.3% / Ciloxan 0.3% / Ciprocort)',
        dose: 'Instill labeled drop count (typically **3–4 drops q12h**) after gentle **aural toilet** or **ear wick** insertion if canal is occluded — safe even with perforated TM',
        duration: 'x 7d',
      },
      {
        drug: 'Brufen 400mg (if no renal/ulcer/pregnancy/anticoagulant contraindications) or Cetal 500–1000mg',
        dose: 'PO q6–8h (**otitis externa pain is severe** and needs adequate analgesia in first 48h with individualized daily cap)',
        duration: 'x 3–5d',
      },
    ],
    alternatives: [
      'If canal is swollen shut with debris: ENT aural toilet and ear wick placement to deliver drops effectively.',
      'If black/white cottony debris with intense pruritus (Otomycosis): ENT dry suction + Clotrimazole (verify TM integrity first — Clotrimazole is non-ototoxic, but liquid vehicle burns middle ear if perforated; prefer cream or ENT-placed wick!).',
    ],
    neverDo: [
      'NEVER prescribe oral antibiotics (e.g., Augmentin) for uncomplicated otitis externa without DM, immunocompromise, or extra-canal spread (topical reaches higher levels, and Augmentin misses Pseudomonas!).',
      'STRICTLY AVOID Neomycin/Gentamicin ear drops if TM is perforated (ototoxic to inner ear!).',
    ],
    disposition: 'Outpatient care for uncomplicated cases; suspected **Malignant (Necrotizing) Otitis Externa** (diabetic/immunocompromised with severe nocturnal pain or canal granulation tissue) -> urgent admission, ENT consult, CT/MRI, deep cultures, prolonged systemic anti-pseudomonal therapy, strict glycemic control, and objective follow-up.',
    patientAdvice: [
      'Keep water completely out of the ear during showers (petroleum-jelly-coated cotton) and never insert cotton swabs.',
    ],
    redFlags: [
      'Diabetic or immunocompromised patient with severe nocturnal ear pain, canal granulation tissue, or facial nerve palsy (malignant otitis externa)',
      'Spreading erythema and swelling to face or neck',
    ],
  },

  // --- GI & Hepatology (+2) ---
  'rx-50': {
    title: 'Acute Upper GI Bleeding & Esophageal Varices (UGIB)',
    complaint: 'Bright-red or coffee-ground hematemesis or melena — assume varices in any cirrhotic patient while covering ulcer bleeding concurrently until EGD',
    prescription: [
      {
        drug: '1) Hemodynamic Resuscitation, Airway Assessment & Restrictive Transfusion',
        dose: 'Two 16–18G IV lines + NPO + **airway protection assessment** + stat CBC, crossmatch, INR, **Lactate, renal panel, platelets/fibrinogen**. **Transfusion:** threshold **Hb < 7 g/dL** (target 7–8 g/dL in varices to avoid raising portal pressure) — **individualize** in ischemic heart disease (< 8) or massive active hemorrhage!',
        duration: 'Immediate STAT',
      },
      {
        drug: '2) Splanchnic Vasoconstrictor (Suspected Varices — pick ONE, never combine!) + Prophylactic Antibiotic',
        dose: '**Octreotide (Sandostatin): 50 mcg IV bolus then 50 mcg/hr infusion x 2–5d** (monitor glucose, bradycardia, QT). **OR Terlipressin (Glypressin):** 2mg IV q4h, stepped down to **1mg q4h** once controlled or weight < 50kg *(**STRICTLY CONTRAINDICATED** in hypoxia, coronary/peripheral/mesenteric ischemia, or pregnancy — monitor **SpO2, ECG, Na+** before & during!)*. + **Ceftriaxone 1g IV q24h x 5–7d** (essential in Child-Pugh B/C and high-FQ-resistance settings like Egypt; assess local resistance & Child-Pugh A individually — NEVER mix with Ringer Lactate!).',
        duration: 'x 2–5d (vasoactive) / x 5–7d (antibiotic)',
      },
      {
        drug: '3) Controloc (Pantoprazole) IV — Continuation Strictly Guided by EGD Findings!',
        dose: '**Pre-EGD:** **80mg IV bolus**. **Post-EGD:** if **high-risk peptic ulcer** after hemostasis -> **high-dose protocol** (80mg bolus then 8mg/hr infusion x 72h, or intermittent high-dose per protocol). **If pure variceal bleed confirmed -> STOP PPI post-EGD** unless an independent indication exists (Baveno VII)!',
        duration: 'Per EGD (72h ulcer / stop if pure varices)',
      },
    ],
    alternatives: [
      'Pre-EGD prokinetic (if available — currently unregistered IV in Egypt): **Erythromycin 250mg IV** 30–120 min pre-EGD to clear gastric blood (Baveno VII).',
      'EGD timing: within **12h** post-resuscitation for suspected varices (**immediately once stabilized** in shock/active bleeding without waiting 12h!) and within 24h for ulcer bleeding.',
      'High-risk varices (Child-Pugh C < 14 or Child-Pugh B > 7 with active bleeding at EGD): consider **Pre-emptive (Early) TIPS** within 72h (Baveno VII).',
    ],
    neverDo: [
      'NEVER give Terlipressin with hypoxia, ischemic heart/peripheral/mesenteric disease, or pregnancy, and NEVER combine it with Octreotide!',
      'NEVER continue PPI indiscriminately after confirming pure variceal bleed; NEVER mix Ceftriaxone with Ringer Lactate or calcium-containing solutions in the same IV line.',
      'NEVER over-resuscitate with fluids or transfuse to Hb > 9 in varices (spikes portal pressure and precipitates immediate rebleeding!).',
    ],
    disposition: 'Immediate ICU / emergency endoscopy unit admission for resuscitation, urgent EGD, and Early TIPS evaluation in high-risk varices.',
    patientAdvice: [
      'After variceal control: adhere strictly to non-selective beta-blocker (Carvedilol / Propranolol) and scheduled endoscopic band ligation sessions.',
    ],
    redFlags: [
      'Hypotension BP < 90/60 or tachycardia HR > 110',
      'Ongoing profuse hematemesis or altered mental status (secure airway)',
    ],
  },
  'rx-51': {
    title: 'Spontaneous Bacterial Peritonitis (SBP)',
    complaint: 'Cirrhotic patient with ascites presenting with fever, abdominal pain, hepatic encephalopathy, or renal deterioration — confirmed by ascitic PMN >= 250 cells/mm3',
    prescription: [
      {
        drug: '1) STAT Diagnostic Paracentesis (BEFORE Antibiotics!) -> Diagnosis: PMN >= 250 cells/mm3',
        dose: 'Send fluid for cell count + **direct bedside inoculation into blood culture bottles** + peripheral blood cultures without delaying antibiotics. If **secondary peritonitis** suspected, add ascitic **Glucose, Total Protein, and LDH**!',
        duration: 'Immediate STAT procedure',
      },
      {
        drug: '2) IV Antibiotic (Separate Community-Acquired vs Nosocomial + Renal Adjustment!)',
        dose: '**Community-acquired:** **Cefotaxime 2g IV q8h x 5d** (or **Ceftriaxone 2g IV q24h** per protocol). **Nosocomial / Healthcare-associated or septic shock:** broaden per local **ESBL/MRSA/VRE** risk (e.g., **Meropenem** or **Tazocin**, **mandatorily renally adjusted in AKI/CKD!**).',
        duration: 'x 5d (renally adjusted)',
      },
      {
        drug: '3) Human Albumin 20% IV — Renal Protection & Mortality Reduction (Especially High-Risk)',
        dose: '**1.5 g/kg IV Day 1** (within 6h of diagnosis), then **1 g/kg IV Day 3** — **critical in high-risk SBP** (Cr > 1.0 mg/dL, BUN > 30, or Bilirubin > 4.0 mg/dL) and per protocol; verify exact concentration/volume and monitor for **pulmonary edema, volume overload, Na+, and Cr**!',
        duration: 'Day 1 and Day 3',
      },
    ],
    alternatives: [
      'Post-recovery secondary prophylaxis (with Hepatology): **Norfloxacin 400mg** or **Ciprofloxacin 500mg PO OD** (review local resistance, QT, renal function, aortic risk, interactions); **Rifaximin** is NOT universal standard SBP prophylaxis and depends on local protocol.',
    ],
    neverDo: [
      'NEVER delay paracentesis or antibiotics awaiting cultures or due to baseline cirrhotic INR elevation (routine FFP before paracentesis is NOT required!).',
      'STRICTLY AVOID NSAIDs and aminoglycosides in SBP; do NOT automatically stop beta-blockers solely for SBP, but hold temporarily if **hypotension (SBP < 90 / MAP < 65), AKI, or severe hyponatremia (Na < 130)**!',
    ],
    disposition: 'Full Hepatology/Internal Medicine admission; repeat paracentesis at 48h if clinical failure (PMN must drop >= 25%).',
    patientAdvice: [
      'Present to the ER immediately for any fever, abdominal pain, or confusion in a patient with cirrhotic ascites.',
    ],
    redFlags: [
      'Hypotension or rising creatinine (hepatorenal syndrome)',
      'Failure of ascitic PMN to drop at 48h (rule out secondary bacterial peritonitis)',
    ],
  },

  // --- Internal Med, Cardio & Endo (+6) ---
  'rx-52': {
    title: 'Acute Migraine Attack — ER & Home (AHS 2025 / MHRA)',
    complaint: 'Throbbing unilateral headache with nausea, photophobia, and phonophobia (ONLY after excluding SNOOP red flags such as thunderclap SAH and preeclampsia)',
    prescription: [
      {
        drug: 'In ER: Primperan (Metoclopramide) 10mg slow IV + Ketolac 30mg IV (avoid in pregnancy/CKD/ulcer!) or Perfalgan 1g IV',
        dose: '**Metoclopramide 10mg slow IV** (watch for dystonia & QT; IV Prochlorperazine / greater occipital nerve block are Level A in AHS 2025 where available!) + **IV fluids ONLY if dehydrated/severe vomiting** + **Ketorolac** (contraindicated in pregnancy/CKD/ulcer/bleeding!) or **Paracetamol 1g IV** (max 4g/d).',
        duration: 'ER STAT',
      },
      {
        drug: 'Clinic / Home (at attack onset): Imigran / Sumatriptan 50–100mg (or Zomig)',
        dose: '1 tab PO at headache onset (may repeat once after 2h; **max 200mg/d**; triptan medication-overuse headache occurs at **>= 10d/mo**!)',
        duration: 'PRN attack only',
      },
      {
        drug: 'Safe Alternative or Adjunct: Naproxen 500mg or Brufen 400–600mg (or Cetal 1g in pregnancy, max 4g/d!)',
        dose: '1 tab PO at attack onset (avoid NSAIDs in pregnancy/CKD/ulcer; avoid triptans in CAD, stroke, or uncontrolled HTN!)',
        duration: 'PRN attack only',
      },
    ],
    alternatives: [
      'Preventive therapy for frequent migraines (>= 4d/mo): **Propranolol (Inderal)** (**STRICTLY CONTRAINDICATED in asthma & heart block!**) or **Amitriptyline**; **Topiramate** is **CONTRAINDICATED for migraine prophylaxis in pregnancy, and requires a negative pregnancy test plus an effective pregnancy prevention program in women of childbearing potential (MHRA)!**',
    ],
    neverDo: [
      'STRICTLY AVOID Topiramate for migraine prophylaxis in pregnancy or without an active pregnancy prevention program (MHRA), and NEVER give Propranolol in asthma or heart block!',
      'NEVER use opioids (Tramadol / Pethidine) for migraine, and NEVER give Sumatriptan in CAD, prior stroke, or uncontrolled HTN.',
      'NEVER diagnose a sudden thunderclap headache as migraine before CT Brain (rule out SAH!), and NEVER give NSAIDs/Ketorolac to pregnant patients!',
    ],
    disposition: 'Discharge once pain settles in a dark quiet room; urgent CT Brain for any SNOOP red flag.',
    patientAdvice: [
      'Take acute therapy within the first 15 minutes of onset, and avoid using triptans >= 10 days/month or simple analgesics >= 15 days/month to prevent medication-overuse headache.',
    ],
    redFlags: [
      'Sudden thunderclap headache (SAH)',
      'Fever and neck stiffness',
      'Visual blurring, focal neuro deficit, or hypertension in pregnancy',
    ],
  },
  'rx-53': {
    title: 'Acute Vertigo (BPPV & Vestibular Neuritis — GRACE-3)',
    complaint: 'Sudden spinning vertigo with nausea — distinguish brief positional episodes (BPPV) from continuous acute vestibular syndrome (AVS); HINTS exam applies ONLY to continuous AVS with nystagmus performed by a trained clinician (never for BPPV, and never rely on CT to exclude cerebellar stroke)',
    prescription: [
      {
        drug: 'BPPV (seconds-long episodes with head turns): Dix-Hallpike Test -> In-Office Epley Maneuver!',
        dose: 'Confirm with **Dix-Hallpike** then perform **Epley Maneuver** (screen **cervical spine contraindications**: trauma/instability!) — BPPV does NOT require vestibular suppressants or routine neuroimaging!',
        duration: 'In-office maneuver',
      },
      {
        drug: 'Severe Acute Vertigo with Vomiting: Dramenex (Dimenhydrinate) 50mg +/- Danset 4mg for Vomiting Only',
        dose: '**Max 2–3d** during acute phase only (**prolonged use impairs central vestibular compensation!** Note: Ondansetron treats vomiting only, not vertigo itself)',
        duration: 'max 2–3d',
      },
      {
        drug: 'Optional (limited evidence in vestibular neuritis; primary role in Meniere): Betaserc 16mg',
        dose: '16mg PO q8h PC for a short course (avoid in peptic ulcer disease & severe asthma)',
        duration: 'x 7–14d',
      },
    ],
    alternatives: [
      'Acute Vestibular Neuritis (continuous vertigo without hearing loss): a tapered **Prednisolone 60mg** course within 72h may be discussed with shared decision-making given limited evidence (not a mandatory universal Rx).',
    ],
    neverDo: [
      'NEVER apply HINTS in BPPV, without nystagmus, or without proper training, and NEVER rely on non-contrast CT Brain to rule out posterior circulation/cerebellar stroke (requires MRI if central suspicion!).',
      'NEVER discharge a vertiginous patient unable to stand/walk unaided or with sudden unilateral hearing loss (immediate referral & rule out AICA stroke!); NEVER prescribe Dramenex/Stugeron for months!',
    ],
    disposition: 'Discharge ONLY if ambulating steadily without focal neuro signs or sudden hearing loss; admit + urgent **MRI** for any central sign.',
    patientAdvice: [
      'Rise slowly from bed, avoid driving during acute vertigo, and stop vestibular suppressants as soon as vomiting settles.',
    ],
    redFlags: [
      'Diplopia, dysarthria, dysphagia, ataxia, or inability to walk (5 Ds — urgent MRI)',
      'Severe occipital/neck headache',
      'Sudden unilateral hearing loss (urgent referral & rule out AICA stroke)',
    ],
  },
  'rx-54': {
    title: 'Deep Vein Thrombosis & Pulmonary Embolism (DVT & PE — ESC / CHEST)',
    complaint: 'Unilateral leg swelling, pain, and warmth (DVT on Duplex) or dyspnea, pleuritic pain, and tachycardia (PE on CTPA) — calculate actual body weight, CrCl, platelets, and bleeding risk',
    prescription: [
      {
        drug: 'Inpatient Initiation or Pregnancy: Clexane (Enoxaparin) 1 mg/kg SC q12h',
        dose: '**1 mg/kg SC q12h** (preferred especially in pregnancy and extensive VTE; 1.5 mg/kg OD is NOT suitable for all patients!) — **if CrCl < 30: reduce to 1 mg/kg SC OD!**',
        duration: 'STAT initiation / full pregnancy',
      },
      {
        drug: 'Outpatient / Discharge (non-pregnant, CrCl >= 30): Xarelto (Rivaroxaban) or Eliquis (Apixaban)',
        dose: '**Rivaroxaban:** **15mg PO q12h x 21d, then 20mg PO OD with food** · or **Apixaban:** **10mg PO q12h x 7d, then 5mg PO q12h**. *(Duration — 3 mo vs extended — depends on provoked/unprovoked/cancer/recurrence! In cancer-associated VTE, avoid DOACs with unresected GI/GU tumors due to bleeding risk!)*',
        duration: 'x 3 mo or extended per etiology',
      },
    ],
    alternatives: [
      '**High-Risk (Massive) PE** (shock / persistent hypotension): ICU + PERT team + **Alteplase 100mg IV over 2h** (**STRICTLY CONTRAINDICATED** with prior ICH, recent ischemic stroke, active bleeding, or recent major surgery/trauma!).',
      '**CrCl < 15** or **Triple-positive APS**: **UFH overlapped with Warfarin (Marevan) for >= 5d AND until INR >= 2.0 for 24 consecutive hours** (never stop UFH early!).',
      '**Lactation (NHS SPS):** **Warfarin** is preferred (and LMWH is safe), Rivaroxaban may be considered with assessment, while **Apixaban** is NOT recommended.',
    ],
    neverDo: [
      'STRICTLY AVOID DOACs and Warfarin in pregnancy (Clexane ONLY throughout pregnancy!), and NEVER stop UFH before >= 5d overlap with Warfarin and INR >= 2.0 for 24h!',
      'NEVER give Alteplase with absolute contraindications (prior/active ICH, recent stroke/surgery), and NEVER combine DOACs with strong inducers like **Rifampicin or Carbamazepine**!',
      'Do NOT order D-dimer when Wells score is high (proceed directly to Duplex/CTPA!).',
    ],
    disposition: 'Admit intermediate/high-risk PE and extensive DVT; **low-risk PE** (PESI/sPESI = 0 + safety criteria) and uncomplicated DVT may be treated outpatient with close follow-up.',
    patientAdvice: [
      'Take every anticoagulant dose strictly on schedule (take Rivaroxaban 15/20mg with meals) and go to the ER immediately for any bleeding or sudden shortness of breath.',
    ],
    redFlags: [
      'Sudden dyspnea with hypotension (high-risk massive PE)',
      'GI/urinary bleeding or severe headache while on anticoagulation',
    ],
  },
  'rx-55': {
    title: 'Outpatient Type 2 Diabetes Management (ADA/EASD 2026)',
    complaint: 'New diagnosis or clinic follow-up of T2DM (HbA1c >= 6.5%, FBG >= 126) without DKA — individualized HbA1c targets and early cardiorenal/weight protection',
    prescription: [
      {
        drug: '1) Cidophage / Glucophage XR (Metformin) — eGFR-Guided!',
        dose: 'Start **500mg PO QHS**, titrate gradually up to **max 2000mg/d** (**eGFR 30–45: do NOT initiate new; cap <= 1000mg/d for existing users; STRICTLY CONTRAINDICATED if eGFR < 30!**)',
        duration: 'Long-term',
      },
      {
        drug: '2) Early Cardiorenal & Weight Protection (ADA/EASD 2026): SGLT2i and/or GLP-1 RA!',
        dose: '**SGLT2i (HF/CKD/ASCVD):** **Jardiance / Empacoza 10mg** or **Forxiga 10mg PO OD AM** (per product eGFR cutoff — **contraindicated in pregnancy, lactation, & T1DM!**). **GLP-1 RA (ASCVD/obesity/weight loss):** **Ozempic (Semaglutide)**, **Victoza**, or **Mounjaro** weekly/daily (**NEVER combine with DPP-4i!**).',
        duration: 'Long-term',
      },
      {
        drug: '3) Add-on Options (Beware Duplicate Metformin!): Plain Januvia / Galvus (DPP-4i) or Diamicron MR',
        dose: '**Plain DPP-4i** added to Metformin: **Januvia 50–100mg** or **Galvus 50mg** (**Janumet / Galvus Met ALREADY contain Metformin -> REPLACE plain Metformin, NEVER add on top!**); or **Diamicron MR 30–60mg** (counsel on hypoglycemia & weight gain!).',
        duration: 'Long-term (review q3 mo)',
      },
    ],
    alternatives: [
      'If HbA1c > 10% or RBS >= 300 with catabolic symptoms (weight loss, severe polydipsia): initiate basal insulin (Lantus / Toujeo) directly!',
    ],
    neverDo: [
      'FATAL dispensing error: **NEVER add Janumet or Galvus Met on top of Cidophage/Metformin** (doubles Metformin dose & risks lactic acidosis!), and NEVER combine GLP-1 RA with DPP-4i!',
      'STRICTLY AVOID SGLT2i in **pregnancy, lactation, and T1DM**, and hold temporarily during acute illness/vomiting/surgery (prevent Euglycemic DKA!).',
      'AVOID Metformin in eGFR < 30, AKI, DKA, or hypoxia; holding pre-contrast depends on eGFR/AKI/contrast type (not an absolute universal hold!).',
    ],
    disposition: 'Individualized HbA1c check q3 mo + annual dilated retinal exam, UACR, foot exam, and lipid panel.',
    patientAdvice: [
      'Aim for 150 minutes/week of walking, cut refined sugars and white bread, lose excess weight, and inspect your feet daily.',
    ],
    redFlags: [
      'RBS > 300 with vomiting/ketones (or vomiting/acidosis on SGLT2i even with normal glucose = euglycemic DKA)',
      'Any foot ulcer or wound',
      'Recurrent hypoglycemia < 70 mg/dL',
    ],
  },
  'rx-56': {
    title: 'Acute G6PD Hemolytic Crisis (Favism in Egypt — CPIC)',
    complaint: 'Sudden pallor, jaundice, and dark tea-colored urine 24–72h after fava beans/falafel or an oxidative drug trigger',
    prescription: [
      {
        drug: '1) Stop Offending Trigger, Treat Underlying Cause & Monitor Closely (Aggressive IV Fluids NOT Routine in Stable Cases!)',
        dose: 'Draw **CBC, Retics, Bilirubin, LDH, Cr, & crossmatch** and monitor urine output (balanced fluids PRN for hydration/renal protection; **repeat G6PD enzyme assay AFTER the acute crisis resolves and RBCs stabilize** to avoid false-normal results!)',
        duration: 'ER STAT',
      },
      {
        drug: '2) PRBC Transfusion Guided by Clinical Status, Drop Rate & Hemodynamics (NOT an Isolated Rigid Hb Number!)',
        dose: 'For severe/rapid Hb drop or symptomatic hypoxia/tachycardia/lethargy (typically Hb < 7, or < 9 with ongoing active hemolysis): **pediatrics 10–15 ml/kg slow IV** · **adults 1–2 units** per response',
        duration: 'Inpatient',
      },
      {
        drug: '3) Folic Acid 1mg OD for Bone Marrow Support',
        dose: '**1mg PO OD** (generally sufficient; higher doses not automatically needed)',
        duration: 'x 2–4 wk',
      },
    ],
    alternatives: [
      'Generally safe drugs per CPIC: Paracetamol (standard doses), Amoxicillin / Augmentin / Cephalosporins / Azithromycin, as well as **low-dose Aspirin <= 1g/d** and **Ciprofloxacin** (low-risk in CPIC — contrary to outdated lists!).',
    ],
    neverDo: [
      'High-risk triggers to AVOID (CPIC + Egypt practice): **fava beans** (primary legume trigger), **Dapsone, Primaquine, Methylene Blue, Rasburicase**, as well as **Nitrofurantoin (Uvamine), Septrin (sulfa), Novalgin, high-dose Aspirin, and naphthalene mothballs!**',
      'NEVER rely on a normal G6PD enzyme level drawn during an acute hemolytic crisis (falsely normal due to high reticulocytes!).',
    ],
    disposition: 'Admit with q6–12h Hb, Cr, and urine color tracking until Hb stabilizes; hand family a written list of avoided foods/drugs.',
    patientAdvice: [
      'Carry a written list of avoided medications and fava beans at all times to show every future doctor or pharmacist.',
    ],
    redFlags: [
      'Rapidly dropping Hb or severe dyspnea/tachycardia',
      'Oliguria and rising serum creatinine (hemoglobinuria-induced AKI)',
      'Lethargy or hypotension',
    ],
  },
  'rx-57': {
    title: 'Enteric Fever (Typhoid) & Brucellosis in Egypt — Plus the Widal Trap (CDC / WHO)',
    complaint: 'Typhoid: stepwise fever > 5–7d + abdominal pain (blood culture BEFORE antibiotics — Widal does NOT confirm diagnosis) · Brucellosis: undulating fever, night sweats, arthralgias + unpasteurized dairy',
    prescription: [
      {
        drug: '1) Uncomplicated Typhoid (post-blood culture & per local susceptibility): Azithromycin (Zithromax / Zisrocin)',
        dose: '**Adults:** **1g PO Day 1, then 500mg PO OD x 6d** (**check QT & LFTs!**) · **Pediatrics:** **20 mg/kg/d PO OD x 7d** (max 1g/d)',
        duration: 'x 7d',
      },
      {
        drug: '2) Severe Typhoid (Inpatient): Cefaxone (Ceftriaxone) 2g IV q24h (per severity & culture)',
        dose: 'Adults **2g IV q24h** · Pediatrics **75–100 mg/kg/d IV** (max 2–4g). *(For culture-proven XDR typhoid ONLY: Meropenem IV or susceptibility-guided!)*',
        duration: 'x 10–14d',
      },
      {
        drug: '3) Uncomplicated Brucellosis (Adults): Doxycycline 100mg q12h + Rifampicin 600–900mg/d (or + Gentamicin 5mg/kg/d first 7–14d)',
        dose: '**Full 6 wk** (Children < 8 yr: **Septrin 8–10 mg/kg/d TMP PO divided q12h + Rifampicin 15–20 mg/kg/d PO OD x 6 wk**). **Complicated Brucellosis (spondylitis / endocarditis / neurobrucellosis — CDC):** add **Aminoglycoside** and extend therapy **4–6 mo**! **Pregnancy:** **specialist referral** (NEVER Rifampicin monotherapy; avoid Doxycycline, and avoid Septrin in 1st trimester & near term)!',
        duration: 'x 6 wk (uncomplicated) / 4–6 mo (complicated)',
      },
    ],
    alternatives: [
      'Critical **Rifampicin** warning: potent CYP inducer -> **renders hormonal contraceptives & Implanon ineffective, markedly weakens Warfarin & DOACs**, and harmlessly turns urine/tears orange-red!',
    ],
    neverDo: [
      'NEVER prescribe typhoid antibiotics solely for a positive Widal test without clinical picture and blood culture!',
      'NEVER treat Brucellosis with monotherapy (high relapse!), NEVER miss extending therapy to 4–6 mo in spondylitis/endocarditis/neurobrucellosis, and NEVER overlook Rifampicin interactions with contraception and anticoagulants!',
    ],
    disposition: 'Immediate admission in typhoid for delirium, GI hemorrhage, acute abdomen (intestinal perforation!), or PO intolerance; specialist referral for pregnant or complicated Brucellosis.',
    patientAdvice: [
      'Thoroughly boiling milk and avoiding unpasteurized farmhouse cheese prevent Brucellosis; use non-hormonal contraception while taking Rifampicin.',
    ],
    redFlags: [
      'Sudden severe abdominal pain and board-like rigidity (typhoid intestinal perforation)',
      'Rectal bleeding or delirium',
      'Severe back pain/spondylitis, endocarditis, or meningitis in Brucellosis (4–6 mo therapy + aminoglycoside)',
    ],
  },

  // --- Urology & Nephrology (+2) ---
  'rx-58': {
    title: 'Acute Kidney Injury ER Bundle & Hyperkalemia Protocol (AKI)',
    complaint: 'Acute rise in serum Cr (>= 0.3 mg/dL within 48h or >= 1.5x baseline within 7d) or oliguria < 0.5 ml/kg/hr for >= 6h',
    prescription: [
      {
        drug: '1) Etiology Workup, Medication Review & Mandatory Tests (Urine Dipstick / ECG / K+ / ABG / Renal US)',
        dose: 'Stop nephrotoxins (**NSAIDs, aminoglycosides**); temporarily hold **ACEi/ARBs, Metformin, SGLT2i, and diuretics** (unless volume-overloaded) per volume status, K+, eGFR, and acidosis risk; check **Lithium/Digoxin** and contrast risk-benefit. Perform **Urine Dipstick** on every AKI (**hematuria + proteinuria without clear cause -> urgent Nephrology consult to rule out GN!**), CBC, serial K+/Cr/ABG, renal US if obstruction suspected, and **treat Sepsis STAT!**',
        duration: 'Immediate STAT',
      },
      {
        drug: '2) Emergent Hyperkalemia Protocol (K+ >= 6.0 or ECG Changes): Stabilize Heart -> Shift -> Eliminate!',
        dose: '**(a) If ECG changes:** **Calcium Gluconate 10% — 30ml (3g) slow IV over 10 min** (UKKA/KDIGO standard; or 10ml over 2–5 min repeated to max 30ml until ECG resolves). **(b) Intracellular shift:** **Regular Insulin 10U IV + 25g Dextrose** (check RBS 4–6h!) + **Salbutamol 10–20mg Neb**. **(c) Elimination:** stop all K+ sources + **K+ binder** (e.g., **Lokelma 10g** where available or per protocol)!',
        duration: 'ER STAT with ECG & RBS monitoring',
      },
      {
        drug: '3) Guided Fluids, Obstruction Relief & Full Emergent Dialysis Criteria (AEIOU!)',
        dose: '**Pre-renal (true hypovolemia):** balanced crystalloid (Ringer Lactate is safe and NOT contraindicated in hyperkalemia!) in **250–500ml IV boluses** with dynamic reassessment of BP, lactate, UOP, and lungs! **Post-renal:** Foley catheter ONLY for confirmed retention or essential monitoring. **Emergent Dialysis (AEIOU):** **A**cidosis (severe refractory), **E**lectrolytes (refractory hyperkalemia), **I**ntoxications (methanol/ethylene glycol/lithium/salicylate), **O**verload (refractory pulmonary edema), **U**remia (uremic pericarditis/encephalopathy).',
        duration: 'Per clinical state & Nephrology consult',
      },
    ],
    alternatives: [
      'Renally adjust ALL antibiotics and anticoagulants per CrCl (e.g., **therapeutic Clexane at CrCl < 30: 1 mg/kg SC OD**!).',
    ],
    neverDo: [
      'NEVER give Lasix to "treat" intrinsic AKI or a hypovolemic AKI patient (use ONLY for managing volume overload / pulmonary edema!).',
      'NEVER flood anuric or pulmonary-edema patients with IV fluids, and NEVER skip Urine Dipstick or post-insulin hypoglycemia monitoring!',
    ],
    disposition: 'Admit Medicine/Nephrology for all AKI Stage 2–3, hyperkalemia, acidosis, suspected GN, obstruction, or sepsis with daily Cr/electrolytes and Nephrology consult.',
    patientAdvice: [
      'Strictly avoid NSAID painkillers (Voltaren, Cataflam, Ketolac, Brufen) if you have kidney injury; use Paracetamol only within safe limits.',
    ],
    redFlags: [
      'K+ >= 6.0 mEq/L or ECG changes (give Calcium Gluconate STAT)',
      'Unexplained blood + protein on urine dipstick (suspected RPGN / GN)',
      'Refractory pulmonary edema, pericardial friction rub, uremic encephalopathy, or sepsis',
    ],
  },
  'rx-59': {
    title: 'Acute Urinary Retention & Benign Prostatic Hyperplasia (AUR & BPH)',
    complaint: 'Acute suprapubic pain and inability to void with palpable distended bladder — before catheterizing, immediately screen for Cauda Equina symptoms, pelvic trauma/blood at meatus, and latex allergy',
    prescription: [
      {
        drug: '1) In ER (ONLY after excluding urethral injury!): Gentle Sterile Foley Catheter (16–18 Fr) Decompression',
        dose: 'Record residual volume and check serum Cr. **If clot retention:** insert **3-way Foley** for continuous bladder irrigation. **Post-obstructive diuresis:** if urine output stays **>= 200 ml/hr for 2 consecutive hours or > 3 L/24h** -> monitor **Na, K, Mg, Phosphate** and replace fluids carefully! (No antibiotics without infection!)',
        duration: 'Immediate STAT procedure',
      },
      {
        drug: '2) Tamsulin / Omnic OCAS 0.4mg (Tamsulosin — Alpha-1 Blocker)',
        dose: '**0.4mg PO QHS** after dinner (improves success of **TWOC** trial without catheter after an individualized period — typically several days, not rigidly Day 3! Counsel on **orthostatic hypotension** & cataract surgery IFIS)',
        duration: 'Ongoing (Urology follow-up)',
      },
      {
        drug: '3) Clinic Add-On ONLY for Confirmed Enlarged Prostate (> 40g — NOT acute!): Proscar (Finasteride 5mg) — or Switch to Duodart',
        dose: '**Finasteride 5mg (Proscar) PO OD** **added** to Tamsulosin (takes **3–6 mo** for effect; **EMA 2025 safety warning:** mood changes, depression, suicidal ideation; halves **PSA**; pregnant women must NEVER handle crushed/broken tablets!). **Duodart (Dutasteride 0.5mg + Tamsulosin 0.4mg) REPLACES Tamsulosin completely — NEVER combine them!**',
        duration: 'Long-term (effect over months)',
      },
    ],
    alternatives: [
      'If gentle catheterization fails OR pelvic/perineal trauma or blood at urethral meatus exists: **NO urethral catheterization** -> call Urology STAT for **Retrograde Urethrogram (RUG)** and specialist suprapubic catheterization!',
    ],
    neverDo: [
      'NEVER combine Duodart and Tamsulin (Duodart already contains Tamsulosin 0.4mg — doubles dose to 0.8mg!), and NEVER omit Finasteride safety warnings (depression/suicidal ideation/PSA halving/pregnancy handling)!',
      'NEVER attempt urethral catheterization with blood at the meatus or pelvic trauma before RUG & Urology consult; NEVER force a catheter!',
      'Identify & stop culprit triggers: Congestal, antihistamines, Buscopan/anticholinergics, **opioids, and severe constipation**.',
    ],
    disposition: 'Discharge with indwelling Foley & Tamsulosin ONLY if normal Cr, no infection/neuro signs, and scheduled Urology TWOC; admit immediately for AKI, post-obstructive diuresis, urosepsis, or suspected Cauda Equina.',
    patientAdvice: [
      'Avoid decongestant cold medications (Congestal), treat constipation promptly, and keep the drainage bag below bladder level at all times.',
    ],
    redFlags: [
      'New urinary retention with saddle anesthesia, leg weakness/pain, or fecal incontinence = Cauda Equina (emergent MRI & spine surgery)',
      'Fever/rigors (urosepsis), elevated creatinine, or UOP >= 200 ml/hr for 2h',
      'Blood at urethral meatus after pelvic trauma or heavy clot hematuria',
    ],
  },

  // --- Pediatrics & NICU (+6) ---
  'rx-60': {
    title: 'Pediatric GAS Tonsillitis (Weight-Based)',
    complaint: 'Child >= 3 yr with high fever + tonsillar exudates + tender anterior cervical lymphadenopathy without cough or rhinorrhea (confirm with RADT + backup throat culture if negative when available — aligned with rx-01; example weight 12 kg)',
    prescription: [
      {
        drug: 'E-Mox / Biomox Syrup 250mg/5ml (Amoxicillin — Global 1st-Line!)',
        dose: '**50 mg/kg PO OD** (max **1,000 mg/d** — AAP Red Book 2024/IDSA equivalent option with superior adherence!) **or 25 mg/kg PO q12h** (max **500mg/dose**) — example 12 kg = **600mg OD (12 ml)** or **300mg (= 6 ml) q12h**',
        duration: 'x 10d (mandatory full course)',
        egpNote: 'Egypt traps: check **E-Mox / Biomox** strength (**125 vs 250mg/5ml**); single-dose IM alternative if poor adherence: **Benzathine Penicillin (Retarpen / Durapen S / Penicid LA — ALL 10 Egyptian vials are 1.2M IU ONLY, 0 vials of 600,000 IU exist!** So **< 27 kg = HALF the reconstituted vial ONLY** deep IM with rx-35 readiness, and **>= 27 kg = full 1.2M IU**!).',
      },
      {
        drug: 'Cetal Syrup 250mg/5ml (or Brufen 100mg/5ml if >= 6 mo & no dehydration)',
        dose: '**Cetal 15 mg/kg/dose PO q6h** (max 4–5 doses/24h, cap **60–75 mg/kg/d**; example 12 kg = 180mg = **3.6 ml**)',
        duration: 'x 3–5d PRN',
      },
    ],
    alternatives: [
      'Non-severe penicillin allergy (rash only): **Cephalexin (Ceporex 125 vs 250mg/5ml — check strength!):** **40 mg/kg/d PO divided q12h** (**cap 500mg/dose**) x 10d.',
      'Severe penicillin allergy (anaphylaxis): **Azithromycin (Zithromax / Zithrokan 100 vs 200mg/5ml — check strength!):** **12 mg/kg/d PO OD x 5d** (**cap 500mg/d**; example 12 kg = 144mg = 3.6 ml of 200mg/5ml) — **alert:** rising GAS macrolide resistance mandates 48h follow-up! · **For children able to swallow capsules:** **Clindamycin (Dalacin C 150/300mg) 20 mg/kg/d PO divided q8h** (max **300mg/dose**) x 10d (**Egypt market note: 0 Clindamycin syrups exist in Egypt!**).',
    ],
    neverDo: [
      'NEVER shorten Amoxicillin to 5 or 7d in Egyptian children (Acute Rheumatic Fever risk remains very real!).',
      'Sore throat in children < 3 yr or accompanied by cough/rhinorrhea is usually viral and needs NO antibiotics; remember to **exclude EBV mononucleosis** (widespread Amoxicillin rash — aligned with rx-01!), and do NOT prescribe Augmentin as 1st-line for GAS.',
      'NEVER inject a full 1.2M IU Retarpen vial into a child < 27 kg (draw up HALF the reconstituted vial only, as 600,000 IU vials do not exist in Egypt!).',
    ],
    disposition: 'Outpatient care with expected improvement within 24–48h (especially check 48h on Azithromycin for resistance); urgent ENT referral if peritonsillar abscess (Quinsy) or inability to swallow saliva.',
    patientAdvice: [
      'Complete the full 10 days using a graduated oral syringe (whether once daily or q12h as prescribed) even after fever resolves in 2 days, and replace the toothbrush after 48 hours.',
    ],
    redFlags: [
      'Breathing difficulty, drooling, or inability to open the mouth (trismus / Quinsy)',
      'Dehydration, complete fluid refusal, or widespread rash with posterior cervical nodes and splenomegaly (EBV mononucleosis)',
      'Persistent fever or lack of improvement after 48h of antibiotics',
    ],
  },
  'rx-61': {
    title: 'Pediatric Acute Otitis Media (Weight-Based AOM)',
    complaint: 'Child with acute otalgia, crying, fever, and moderate-to-severe bulging tympanic membrane (TM erythema alone is NOT diagnostic; apply Watchful Waiting for non-severe cases; example weight 12 kg)',
    prescription: [
      {
        drug: 'When Immediate Antibiotic Indicated: E-Mox / Biomox 250mg/5ml or Ibiamox / Delpedox / Organomox 400mg/5ml (High-Dose Amoxicillin — 1st-Line!)',
        dose: '**80–90 mg/kg/d PO divided q12h** (**cap 1,000mg/dose = 2–3g/d**) — example 12 kg = ~500mg q12h (**10 ml of 250mg/5ml**, **6–6.5 ml of 400mg/5ml**, or half dissolved **Ospamox 1g DT** tab!)',
        duration: 'x 10d (< 2 yr / severe) · x 7d (2–5 yr) · x 5–7d (>= 6 yr)',
        egpNote: '4 Egypt Amoxicillin syrup strengths (**125 / 200 / 250 / 400 mg/5ml**) — verify bottle strength before calculating! **AAP immediate-antibiotic criteria:** age < 6 mo, severe (temp >= 39°C, moderate-severe otalgia or >= 48h, toxic), otorrhea, or bilateral AOM in 6–23 mo; for non-severe (unilateral 6–23 mo or >= 24 mo), **48–72h Watchful Waiting** with analgesia and assured follow-up is acceptable/preferred!',
      },
      {
        drug: 'If Amoxicillin Used in Past 30d, Purulent Conjunctivitis, or 48–72h Failure: Augmentin ES-600 (or 14:1 Egypt Equivalents)',
        dose: '**90 mg/kg/d PO divided q12h using 600mg/5ml (14:1 ratio)** — example 12 kg = **4.5 ml q12h** (Egypt 14:1 equivalents: **Curam 642.9mg/5ml**, **Megamox ES 642.9mg/5ml**, **Hibiotic N 600mg/5ml**)',
        duration: 'x 7–10d',
        egpNote: 'Critical warning: **457mg/5ml** MUST NOT be used for 90 mg/kg/d dosing (doubles clavulanate load and causes severe diarrhea) — use **ES-600 / 642.9 (14:1 ratio)** ONLY!',
      },
      {
        drug: 'Cetal 250mg/5ml or Brufen 100mg/5ml (>= 6 mo without dehydration/varicella)',
        dose: 'Scheduled weight-based analgesia within safe daily caps for first 48h (**most important comfort step whether on antibiotics or Watchful Waiting!**)',
        duration: 'x 3–5d',
      },
    ],
    alternatives: [
      'Non-severe penicillin allergy: **Cefuroxime** (**Ceroxim 250mg/5ml** or **Zimocefox 125 & 250mg/5ml** — **Egypt market note: Zinnat is 500mg tabs ONLY, NO Zinnat syrup exists!**): **30 mg/kg/d PO divided q12h** (max **500mg/dose**) · or **Cefdinir** (**Omnicef / Dinar / Cefdin 125mg/5ml** — **2x trap: Maxdinir / Rame-dinir / Torbener are 250mg/5ml**!): **14 mg/kg/d PO in 1–2 divided doses** (max **600mg/d**).',
      'Severe penicillin allergy / oral failure / vomiting (aligned with AAAAI 2022–2024 & rx-06): **Ceftriaxone 50 mg/kg IM/IV OD (max 1g/d) x 1–3d** (dissimilar R1 side chain — safe in most penicillin allergies except SJS/TEN/DRESS!), or **Clindamycin 30–40 mg/kg/d PO divided q8h** (**150/300mg caps ONLY if able to swallow** — 0 syrups in Egypt — covers S. pneumoniae but misses H. influenzae). **AAP rejects macrolides (Azithromycin) in AOM** due to high S. pneumoniae resistance and poor H. influenzae coverage!',
    ],
    neverDo: [
      'NEVER calculate 90 mg/kg/d from **Augmentin 457** (use ES-600 / Curam 642.9 / Megamox ES / Hibiotic N 600 ONLY for high-dose!).',
      'NEVER rely on **Azithromycin** for AOM (high resistance & treatment failure!), and NEVER diagnose AOM from mild TM redness without bulging TM!',
      'NEVER prescribe oral antihistamines or decongestants (no benefit in AOM and harmful in young children), and NEVER instill warm oils, herbal remedies, or ototoxic drops when TM perforation or otorrhea is present (aligned with rx-06!).',
    ],
    disposition: 'Outpatient care with 48–72h reassessment (whether Watchful Waiting or antibiotic); urgent ENT admission if mastoiditis, toxicity, or worsening.',
    patientAdvice: [
      'Ear pain begins easing within 24–48 hours; give scheduled pain relief for the first 2 days, and return promptly if on 48–72h Watchful Waiting and pain worsens or fever persists.',
    ],
    redFlags: [
      'Post-auricular swelling, erythema, tenderness, or protruding pinna (mastoiditis)',
      'Severe lethargy, neck stiffness, vertigo, or facial nerve weakness',
      'Repeated vomiting, refusal to drink, or no improvement after 48–72h',
    ],
  },
  'rx-62': {
    title: 'Pediatric Community-Acquired Pneumonia — Outpatient vs Inpatient (WHO / PIDS)',
    complaint: 'Fever + cough + age-specific tachypnea (< 2 mo >= 60, 2–12 mo >= 50, 1–5 yr >= 40, > 5 yr > 20–30 breaths/min) — example weight 12 kg',
    prescription: [
      {
        drug: 'Outpatient (alert, feeding, SpO2 >= 92%, no severe retractions): E-Mox / Biomox 250mg/5ml or Ibiamox / Delpedox 400mg/5ml (Amoxicillin)',
        dose: '**80–90 mg/kg/d PO divided q12h** (**cap 4g/d**) for **5d** (SAFER / CAP-IT / AAP 2024) — example 12 kg = ~500mg q12h (**10 ml of 250mg/5ml** or **6–6.5 ml of 400mg/5ml**)',
        duration: 'x 5d',
      },
      {
        drug: 'Children >= 5 yr (suspected Atypical / Mycoplasma) or Infants 1–3 mo with Afebrile Cough (Chlamydia / Pertussis): Zithromax / Zithrokan 200mg/5ml',
        dose: '**>= 5 yr (Mycoplasma):** **10 mg/kg PO Day 1** (max 500mg), then **5 mg/kg PO Days 2–5** (max 250mg) · **Infants 1–3 mo (Chlamydia trachomatis / Pertussis):** **10 mg/kg/d PO OD x 5d** (**monitor for pyloric stenosis IHPS in infants < 6 wk!**)',
        duration: 'x 5d',
        egpNote: '2x Egypt trap: **Zithrokan** comes in **100mg/5ml AND 200mg/5ml** — verify strength on bottle before calculating!',
      },
      {
        drug: 'Inpatient Admission (SpO2 < 90–92%, severe retractions, or age < 3–6 mo): O2 + Ampicillin IV (1st-Line if Fully Immunized!) or Ceftriaxone IV',
        dose: '**1st-line for fully immunized inpatient (PIDS/IDSA):** **Ampicillin (Epicocillin / Ampicillin-Nile) 150–200 mg/kg/d IV divided q6h** (max **2g/dose**) · **Unimmunized, severe, or PICU:** **Ceftriaxone 50–75 mg/kg/d IV** (max **2g/d**; up to **100 mg/kg/d** if severe/resistant) · **Neonates <= 28d:** **Ampicillin + Cefotaxime/Gentamicin (see rx-95 — AVOID Ceftriaxone!)**',
        duration: 'Inpatient IV then PO step-down',
        egpNote: 'FATAL Egypt trap (aligned with rx-87 & rx-147): **Cefaxone 250/500mg/1g IM vial** contains Lidocaine and is **FORBIDDEN IV** — use **IV vial ONLY**!',
      },
    ],
    alternatives: [
      'Suspected **Staph / MRSA, Empyema, or lung abscess** inpatient: add **Vancomycin 45–60 mg/kg/d IV q6–8h** (max **4g/d**) or **Clindamycin (Dalacin C / Alfaclindamycin) 30–40 mg/kg/d IV q6–8h** (max **600mg/dose**) (outpatient unimmunized for Hib: **Augmentin ES-600** at 90 mg/kg/d).',
      '**Imaging (PIDS/IDSA):** **do NOT order routine CXR** in stable outpatient CAP — reserve for admission, failure to improve at 48–72h, or suspected effusion/empyema or foreign body!',
    ],
    neverDo: [
      'STRICTLY AVOID **Ceftriaxone** in neonates **<= 28d** (use Ampicillin + Cefotaxime/Gentamicin — see rx-95!), and NEVER inject **Cefaxone IM vial (Lidocaine)** IV!',
      'NEVER delay admitting a child with grunting, severe retractions, SpO2 < 92%, age < 3 mo, or intractable vomiting.',
      'NEVER give **Azithromycin monotherapy** for typical bacterial CAP in children < 5 yr (high S. pneumoniae resistance!).',
    ],
    disposition: 'Mandatory 48h review for outpatients; immediate admission for hypoxemia (< 90–92%), age < 3–6 mo, severe retractions, or poor feeding.',
    patientAdvice: [
      'Count your child breathing rate while calm, give warm fluids and Paracetamol for fever, and return at 48 hours or sooner if breathing worsens (for infants < 6 weeks on Azithromycin, watch for projectile vomiting).',
    ],
    redFlags: [
      'SpO2 < 92% or perioral cyanosis',
      'Severe retractions, grunting, or lack of improvement after 48h (suspected empyema)',
      'Lethargy, inability to drink/feed, or age < 3 mo',
    ],
  },
  'rx-63': {
    title: 'Pediatric Acute Asthma Exacerbation (GINA 2025–2026)',
    complaint: 'Child with tachypnea, wheezing, and respiratory distress (rule out Anaphylaxis rx-35 and foreign body aspiration rx-147 first; example weight 15 kg)',
    prescription: [
      {
        drug: '1) O2 (Target SpO2 94–98%) + Farcolin (Salbutamol 5mg/ml) Neb or MDI + Spacer +/- Atrovent (Ipratropium — Moderate-Severe ONLY!)',
        dose: '**O2 Target (GINA 2025–2026):** titrate to **SpO2 94–98%** (6–11 yr) and **>= 94%** (<= 5 yr) · **Neb:** **Farcolin 0.15 mg/kg** (min **2.5mg = 0.5 ml**, max **5mg = 1 ml**) — **in mild-to-moderate flares, MDI + Spacer (4–10 puffs q20 min) is equally effective** · **Moderate-to-severe ONLY, add Atrovent:** **250 mcg (< 20 kg)** or **500 mcg (>= 20 kg)** q20 min x 3 doses in 1st hour (**Egypt trap: Atrovent comes in 250mcg/2ml AND 500mcg/2ml!**)',
        duration: 'First hour in ER',
      },
      {
        drug: '2) Early Oral Corticosteroid (Within 1st Hour!): Predsol Forte Syrup 15mg/5ml (Prednisolone) — or Dexamethasone Alternative',
        dose: '**Prednisolone 1–2 mg/kg/d PO OD AM** (**GINA age caps:** < 2 yr: max **20mg** · 2–5 yr: max **30mg** · 6–11 yr: max **40mg** · >= 12 yr: max **50mg/d**) — **example 15 kg (1–2 mg/kg) = 15–30mg = 5–10 ml of Predsol Forte 15mg/5ml!** · **Equivalent PO alternative if vomiting/adherence issues:** **Dexamethasone 0.3–0.6 mg/kg/d PO** (max **16mg**) x 1–2d',
        duration: 'x 3–5d only',
        egpNote: '3x Egypt trap: regular **Predsol** is **5mg/5ml**, while **Predsol Forte** is **15mg/5ml** (3x concentration — calculate off the exact bottle!); in life-threatening flares or severe vomiting: **Hydrocortisone 4 mg/kg IV q6h** or **Methylprednisolone 1–2 mg/kg IV**.',
      },
      {
        drug: '3) Severe Refractory Exacerbation: MgSO4 10% IV (Monitor K+!)',
        dose: '**50 mg/kg IV** (**= 0.5 ml/kg of 10%**, max **2g = 20 ml**) infused slowly over **20 min** under ECG & BP monitoring; **monitor serum K+** with repeated Salbutamol nebulizations!',
        duration: 'STAT rescue infusion',
        egpNote: '4 Egypt MgSO4 vial traps (aligned with rx-109 & rx-112): **EIPICO 1g/10ml** vs **Otsuka 2.5g/25ml** vs **Magnisol 0.5g/5ml** vs **Diasporal Forte 640mg**!',
      },
    ],
    alternatives: [
      '**Mandatory Discharge Plan (GINA 2025–2026 — aligned with rx-08 & rx-132 — NEVER discharge on SABA alone!):** reliever MDI via Spacer (**Ventolin Evohaler / Vental / Aerolin / Viasalmol 100 mcg** — **Egypt market note: NO MDI named Farcolin exists! 0 SKUs!**) + **ICS controller therapy:** age **6–11 yr:** daily ICS (**Flixotide 50/125** or **Pulmicort** via Spacer), ICS whenever SABA taken, or MART with **Symbicort 80/4.5** (available in Egypt!) · age **>= 12 yr:** Track 1 (**Symbicort 160/4.5** PRN/daily) · age **<= 5 yr:** evaluate daily ICS via Spacer + mask for recurrent wheeze.',
    ],
    neverDo: [
      'NEVER delay systemic steroids in moderate-to-severe exacerbations, NEVER discharge pediatric asthma on SABA monotherapy without an ICS plan (GINA 2025–2026), and NEVER prescribe **oral Farcolin/Ventolin syrup** for asthma (side effects & poor efficacy!).',
      'STRICTLY AVOID **sedatives**, **routine IV Aminophylline** (narrow therapeutic index & cardiac/neuro toxicity!), and routine antibiotics without bacterial pneumonia evidence.',
      'Rule out **Anaphylaxis (rx-35)** immediately if wheezing occurs with rash, angioedema, or hypotension (treat with IM Adrenaline FIRST, not Farcolin!).',
    ],
    disposition: 'Admit if SpO2 remains < 94%, persistent retractions, or bronchodilators required more often than q3–4h after 1st hour; PICU for silent chest, somnolence, or rising CO2.',
    patientAdvice: [
      'Always use a Spacer (AeroChamber) with Ventolin/Vental inhalers at home (matches nebulizer efficacy in mild flares), and never stop the daily preventive ICS inhaler without physician review.',
    ],
    redFlags: [
      'Silent chest or inability to speak or cry',
      'SpO2 < 92–94%, cyanosis, or poor response after 3 nebulizations',
      'Lethargy, respiratory muscle fatigue, or urticaria/lip swelling (suspected anaphylaxis — rx-35)',
    ],
  },
  'rx-64': {
    title: 'Pediatric Urinary Tract Infection (Weight-Based UTI)',
    complaint: 'Unexplained fever or dysuria and frequency — mandatory clean urine culture (clean catch / catheterization — NEVER urine bag) BEFORE the first antibiotic dose',
    prescription: [
      {
        drug: '1) Pre-Antibiotic Urine Culture -> Outpatient for Age >= 6 mo (stable, tolerating PO): Suprax / Ximacef Syrup 100mg/5ml (Cefixime)',
        dose: '**8 mg/kg/d PO OD** (**cap 400mg/d**; example 15 kg = 120mg = **6 ml OD** — tailor therapy to culture at 48h!)',
        duration: 'x 7–10d (febrile/pyelo) · x 3–5d (cystitis)',
        egpNote: '2x Egypt trap: **Biocefixim** exists at **200mg/5ml** (double Suprax/Ximacef 100mg/5ml) — check concentration before calculating!',
      },
      {
        drug: '2) Age 3–6 mo (or Budget Alternative >= 6 mo): Augmentin 457mg/5ml or Ceporex 250mg/5ml (verify 125 vs 250!)',
        dose: '**Augmentin 457:** **45 mg/kg/d PO divided q12h** (example 15 kg = ~4.2 ml q12h; cap 875mg/dose) · or **Ceporex (Cephalexin):** **50–100 mg/kg/d PO divided TID–QID** (higher dose for febrile/pyelonephritis; cap **2–4g/d**)',
        duration: 'x 7–10d (febrile) · x 3d (cystitis — NICE NG224)',
      },
      {
        drug: '3) Inpatient Admission (< 3 mo, persistent vomiting, or toxic): Ceftriaxone IV (Cefaxone IV vial ONLY!) or Cefotaxime',
        dose: '**Age 1–3 mo or inpatient > 3 mo:** **Ceftriaxone 50–75 mg/kg/d IV** (max **2g/d** — **IV vial ONLY!**) or **Cefotaxime 150 mg/kg/d IV divided q8h** (+/- **Ampicillin** if Enterococcus suspected in age 1–3 mo) · **Neonates <= 28d:** **Ampicillin + Cefotaxime/Gentamicin (see rx-95 — AVOID Ceftriaxone!)**',
        duration: 'Until afebrile 24–48h then culture-guided PO',
        egpNote: 'FATAL Egypt trap: NEVER inject **Cefaxone IM vial** (contains Lidocaine) IV — use **IV vial ONLY**!',
      },
    ],
    alternatives: [
      '**Afebrile lower UTI (3d per NICE NG224):** use **Ceporex** or **Augmentin**; **Nitrofurantoin** (**Macrofuran / Mepafuran / Macrodantin 50mg** caps or **Uvamine Retard 100mg** ONLY — **0 syrups in Egypt!**) is limited to older children able to swallow 50mg caps ONLY if afebrile AND **G6PD deficiency (rx-56)** is excluded!',
      '**Post-UTI Imaging:** Renal & bladder ultrasound (**RBUS**) after first febrile UTI in age **2–24 mo (AAP)**, or in **< 6 mo** or any atypical/recurrent UTI at any age (**NICE NG224**) — **do NOT routinely perform VCUG** after a first uncomplicated UTI with normal RBUS!',
    ],
    neverDo: [
      'NEVER start antibiotics without collecting a **clean urine culture**, and NEVER diagnose UTI or confirm culture from a **urine collection bag** (> 80% contamination rate!).',
      'NEVER give **Nitrofurantoin** for febrile pediatric UTI (inadequate renal parenchymal levels; no syrup in Egypt) or in **G6PD deficiency (rx-56)**.',
      'NEVER give **Ceftriaxone** to neonates **<= 28d** (rx-95), NEVER inject **Cefaxone IM** IV, and NEVER order **routine VCUG** after a first simple UTI with normal ultrasound!',
    ],
    disposition: 'Mandatory admission for age < 3 mo (especially <= 28d — rx-95), intractable vomiting, or toxic appearance; outpatient discharge with mandatory 48h culture review for others.',
    patientAdvice: [
      'Encourage generous fluids and treat any constipation promptly (constipation is the #1 hidden driver of recurrent pediatric UTIs), and return in 48 hours with the urine culture result.',
    ],
    redFlags: [
      'Age < 3 mo with fever >= 38°C (ER and admission immediately)',
      'Repeated vomiting, fluid refusal, or severe lethargy',
      'Persistent fever past 48h on antibiotics (evaluate for renal abscess or resistant organism)',
    ],
  },
  'rx-65': {
    title: 'Pediatric Varicella (Chickenpox), Impetigo & Scabies',
    complaint: 'Top 3 daily pediatric dermatology presentations in Egypt with weight-based dosing and topical formulation traps',
    prescription: [
      {
        drug: '1) Varicella (Chickenpox): Cetal (Paracetamol) ONLY + Plain Calamine 15% + Zyrtec/Claritine for Pruritus +/- Acyclovir if Indicated',
        dose: '**Cetal 15 mg/kg PO q6h** (cap 60–75 mg/kg/d) · **Pruritus:** **Zyrtec** (6 mo–2 yr: **2.5mg**, 2–5 yr: **2.5–5mg**, >= 6 yr: **5–10mg** — **10x trap: syrup 1mg/ml vs drops 10mg/ml!**) or **Claritine 1mg/ml** (**>= 2 yr ONLY**: 2–5 yr: **5ml**, >= 6 yr: **10ml**) · **Oral Acyclovir within 24h** (ONLY for > 12 yr, eczema, chronic lung disease, steroids, or secondary household case): **20 mg/kg/dose (max 800mg) PO QID x 5d** (**2x trap: Zovirax 200mg/5ml vs Zovirax D.S. 400mg/5ml!**)',
        duration: 'Until all vesicles crust (7–10d)',
        egpNote: 'Egypt Calamine traps: use **plain Calamine 15%** ONLY — AVOID **Calamidine** (topical Diphenhydramine: anticholinergic toxicity on widespread rash!), **Acnesone** (steroid!), and **Calamyl / Novex Calamine / Sanova** (contain **Camphor**, contraindicated < 2 yr & on open vesicles!).',
      },
      {
        drug: '2) Impetigo (Honey-Crusted Lesions): Bactroban / Mupirocin 2% (Preferred) or Fucidin (Fusidic Acid 2%) — or Oral for Extensive/Bullous',
        dose: '**Topical (localized):** **Mupirocin 2% (Bactroban)** or **Fucidin** TID x 5–7d (prefer Mupirocin given rising Fusidic Acid resistance) · **Oral (extensive or bullous x 7d):** **Ceporex 25–50 mg/kg/d PO divided TID–QID** (max **500mg/dose**) or **Augmentin 25–45 mg/kg/d PO divided q12h** (if **MRSA** suspected: **Co-trimoxazole** — avoid in **G6PD rx-56** & age **< 2 mo**! — or **Clindamycin** caps ONLY if able to swallow since 0 syrups exist!)',
        duration: 'x 5–7d',
        egpNote: 'Egypt trap: dispense plain **Bactroban / Mupirocin** ONLY — NEVER **Skinoprocin** (contains Mupirocin + Fluticasone steroid that worsens infection!).',
      },
      {
        drug: '3) Scabies (Nocturnal Family Pruritus): Ectomethrin / Permethrin 5% Cream (Age >= 2 mo ONLY!)',
        dose: '**Age >= 2 mo:** apply **Permethrin 5% cream** (specify **5%** — **Egypt trap: Ectomethrin 2.5% exists and is subtherapeutic!**) neck-to-toes (including scalp/face avoiding eyes/mouth in infants) for 8–12h overnight **for ALL household members simultaneously + repeat Day 7!** · **Infants < 2 mo:** **5–7% Precipitated Sulfur ointment in petrolatum (compounded — no commercial tube in Egypt!)** x 3 consecutive nights!',
        duration: 'Day 1 + repeat Day 7 (Permethrin) / 3 nights (Sulfur)',
      },
    ],
    alternatives: [
      '**Immunocompromised children & neonates with Varicella:** **oral Acyclovir is INADEQUATE — immediate hospital admission & IV Acyclovir STAT!**',
      'Diaper dermatitis: thick **Zinc Oxide** barrier (**Sudocrem / Zinc Olive**) + **Miconaz 2% cream** if fold candidiasis with satellite lesions (see rx-106). In Scabies: **post-scabetic pruritus** is normal for **2–4 wk** — treat with emollient & antihistamine without repeating Permethrin weekly!',
    ],
    neverDo: [
      '**FATAL Egypt trap:** STRICTLY FORBID **Scabine 0.3% (Lindane)** for pediatric/infant scabies (FDA boxed warning for neurotoxicity, seizures, and death!), and avoid undiluted **Benzyl Benzoate 25%** in infants (chemical burns!).',
      'STRICTLY AVOID **Brufen (Ibuprofen)** and **Aspirin** in varicella (necrotizing fasciitis & Reye syndrome!) — **Paracetamol ONLY!** Avoid **Calamidine** (topical Diphenhydramine) and **Calamyl / Novex Calamine / Sanova** (Camphor < 2 yr)!',
      'NEVER apply topical steroids (or **Skinoprocin** containing Fluticasone) onto impetigo, scabies, or varicella!',
    ],
    disposition: 'Outpatient care isolating varicella from pregnant women, neonates, and immunocompromised patients until all lesions crust; immediate admission + IV Acyclovir for immunocompromised or neonatal varicella.',
    patientAdvice: [
      'Keep fingernails trimmed short to prevent secondary bacterial infection of chickenpox lesions; for scabies, wash all bedding and clothes in hot water, and expect mild post-treatment itching for 2–4 weeks without treatment failure.',
    ],
    redFlags: [
      'Expanding redness/swelling around varicella lesions with new fever (secondary cellulitis)',
      'Tachypnea/pneumonia, ataxia (cerebellar ataxia), or lethargy',
      'Varicella exposure/infection in a neonate or immunocompromised child (immediate admission & IV Acyclovir)',
    ],
  },

  // --- Surgery, Ortho & Derm (+7) ---
  'rx-66': {
    title: 'Acute Appendicitis — ER Prep & Post-Op Discharge',
    complaint: 'Periumbilical pain migrating to RLQ (McBurney point) with nausea, anorexia, and low-grade fever (Alvarado/AIR score + US, then non-contrast MRI rather than CT in pregnancy & pediatrics)',
    prescription: [
      {
        drug: '1) Immediate ER Prep: NPO + IV Access + Ringer Lactate (100–150 ml/hr) + Perfalgan IV + Mandatory Beta-hCG!',
        dose: '**Paracetamol 1g IV** for adults > 50 kg (pediatrics or < 50 kg: **15 mg/kg IV q4–6h**, cap **60 mg/kg/d** — rx-98) or small-dose IV Fentanyl (does NOT mask surgical abdomen!) + **mandatory beta-hCG in every female of childbearing age!** + inpatient VTE prophylaxis',
        duration: 'Pre-op STAT',
      },
      {
        drug: '2) Uncomplicated Appendicitis: Single Pre-Incision Prophylactic Antibiotic Dose ONLY (30–60 min Pre-Op)',
        dose: '**Cefoxitin (Mefoxin / Plucefox) 2g IV** or **Cefazolin (Zinol 1g) 2g IV + Flagyl 500mg IV** (or **Cefaxone 1–2g IV + Flagyl 500mg IV**; verify **IV vial**, NOT IM!) — **ZERO post-op antibiotics!**',
        duration: 'Single pre-incision dose only',
      },
      {
        drug: '3) Complicated Appendicitis (Perforated / Gangrenous / Abscess): IV Antibiotics x 3–5d Post Source Control (STOP-IT)',
        dose: '**Ceftriaxone 1–2g IV q24h + Metronidazole 500mg IV q8h** — in shock or ESBL/nosocomial risk, escalate to **Tazocin 4.5g IV** or **Meropenem 1g IV** (**mandatory CrCl dose adjustment** — rx-91/rx-148)!',
        duration: 'x 3–5d post source control',
      },
      {
        drug: '4) Post-Op Discharge Rx: Analgesia + Dry Dressing + Suture Removal Day 7–10',
        dose: '**Cetal 1g PO q6–8h** (max 4g/d; <= 2–3g/d in liver disease) or **Brufen 400mg PO q8h PC** x 3–5d (only if normal renal/GI status and no pregnancy >= 20 wk or anticoagulation!) — **NO oral antibiotics for uncomplicated appendicitis!**',
        duration: 'x 3–5d analgesia',
      },
    ],
    alternatives: [
      'Severe beta-lactam allergy (non-pregnant adults ONLY!): **Ciprofloxacin 400mg IV q12h** (Egypt trap: most Cipro IV bottles are **200mg/100ml** -> need 2 bottles or **Hectronin 400mg/200ml**; QT/tendon warnings!) + **Metronidazole 500mg IV q8h**. Non-operative management (NOM) is selective ONLY in uncomplicated appendicitis without appendicolith under surgical oversight.',
    ],
    neverDo: [
      'NEVER skip pregnancy testing (beta-hCG) in any childbearing-age female (rule out ectopic — rx-99), and avoid routine CT in pregnant/pediatric patients before US/non-contrast MRI.',
      'NEVER prescribe a 1-week oral antibiotic course after uncomplicated appendectomy, NEVER dose Ceftriaxone q12h for appendicitis, and NEVER mix Ceftriaxone with Ringer Lactate in the same line without saline flush (calcium precipitation!).',
      'NEVER give laxatives or enemas pre-operatively (increases perforation risk!).',
    ],
    disposition: 'Immediate General Surgery admission for laparoscopic appendectomy within 24h; discharge at 24–48h for uncomplicated cases.',
    patientAdvice: [
      'Do not eat, drink, or take laxatives prior to surgical evaluation; post-operatively keep the incision clean and dry and return immediately for redness, pus, or fever.',
    ],
    redFlags: [
      'Generalized board-like abdominal rigidity',
      'Fever > 39°C, tachycardia, and hypotension (perforation / sepsis)',
      'Post-op fever, wound swelling/purulence, or repeated vomiting',
    ],
  },
  'rx-67': {
    title: 'Acute Cholecystitis & Biliary Colic (Tokyo Guidelines)',
    complaint: 'Simple biliary colic: pain < 6h without fever · Acute cholecystitis: persistent RUQ pain > 6h + Murphy sign + fever/leukocytosis + positive ultrasound',
    prescription: [
      {
        drug: '1) ER Acute Cholecystitis: NPO + IV Fluids + Ketolac (Renal/Age Limits!) or Perfalgan 1g IV + Danset 4mg + Beta-hCG',
        dose: '**Ketolac 30mg IV/IM** (**mandatorily reduced to 15mg — Adolor/Dolomine 15mg — max 60mg/d if age >= 65 yr, weight < 50 kg, or mild CKD**; max duration <= 5d; contraindicated in dehydration/AKI/ulcer/anticoagulation/pregnancy — rx-20!) + **Danset 4mg IV** (check QT) + **CBC, ALT/AST, Bilirubin, ALP, Lipase, beta-hCG** + urgent RUQ US',
        duration: 'ER STAT orders',
      },
      {
        drug: '2) IV Antibiotic (Tokyo 2018): Cefaxone 1–2g IV q24h (+/- Flagyl in Severe/Gangrenous/Grade II–III)',
        dose: '**Grade I–II:** **Cefaxone 1–2g IV q24h** (or Cefazolin for mild Grade I) + **Flagyl 500mg IV q8h** if severe, gangrenous, bilioenteric anastomosis, or elderly · **Grade III / shock / healthcare-associated:** **Tazocin 4.5g** or **Meropenem 1g IV** (**CrCl-adjusted** — rx-148)! — **Discontinue antibiotics within 24h post early cholecystectomy in uncomplicated Grade I–II!**',
        duration: 'Until cholecystectomy (<= 24h post-op for Grade I–II)',
        egpNote: 'FATAL Egypt trap: **Cefaxone 1g IM** contains Lidocaine (**FORBIDDEN IV!**) — use **Cefaxone 1g/2g IV** ONLY and NEVER mix with Ringer Lactate without a saline flush!',
      },
      {
        drug: '3) Simple Outpatient Biliary Colic (< 6h, Afebrile, Negative Inflammation on US): Analgesic + Low-Fat Diet + Elective Lap Chole',
        dose: '**Cataflam 50mg** or **Brufen 400mg** (if normal renal/GI status & no pregnancy/anticoagulation; avoid initial oral Ketolac 10mg tabs — FDA! Alternative: **Cetal 1g**, max <= 4g/d) + low-fat diet & referral for **Elective Laparoscopic Cholecystectomy** — **NO antibiotics!**',
        duration: 'PRN colic + surgical referral',
      },
    ],
    alternatives: [
      'Early laparoscopic cholecystectomy (within 72h) is gold standard for acute cholecystitis; for surgically unfit Grade III patients, perform Percutaneous Cholecystostomy.',
    ],
    neverDo: [
      'NEVER use Unasyn as empiric 1st-line for acute cholecystitis in Egypt (high E. coli resistance — violates Tokyo Guidelines 2018!), and NEVER inject Cefaxone IM IV or mix it with Ringer Lactate.',
      'NEVER stack Ketolac with another NSAID or skip the 15mg dose reduction in elderly/low-weight patients, and NEVER delay urgent ERCP with Charcot triad (Acute Cholangitis — rx-148!).',
    ],
    disposition: 'Acute cholecystitis: General Surgery admission for early lap chole within 72h; stable uncomplicated biliary colic: discharge with analgesia, diet, and Surgery clinic booking.',
    patientAdvice: [
      'Strictly avoid fatty/fried meals, eggs, and full-fat cheese until laparoscopic gallbladder removal.',
    ],
    redFlags: [
      'Jaundice with fever and rigors (acute cholangitis — rx-148)',
      'Hypotension and confusion (Reynolds pentad)',
      'Band-like epigastric pain to back with elevated lipase (acute pancreatitis — rx-68)',
    ],
  },
  'rx-68': {
    title: 'Acute Pancreatitis — ER Management (WATERFALL Protocol)',
    complaint: 'Severe epigastric pain radiating to the back with intractable vomiting and serum lipase >= 3x ULN — draw STAT Triglycerides, Calcium, ALT/AST/Bilirubin/ALP + RUQ US',
    prescription: [
      {
        drug: '1) Moderate Goal-Directed Fluids (WATERFALL): Ringer Lactate at 1.5 ml/kg/hr + Reassess at 3, 12, 24 & 48h!',
        dose: 'Give **10 ml/kg IV bolus** ONLY if overt hypovolemia (**cautious reduced rate in HF/CKD/cirrhosis**; **AVOID Ringer Lactate if hypercalcemia is the etiology — use 0.9% NS!**) + **treat underlying cause STAT** (Triglycerides > 1000 mg/dL -> IV insulin drip! Review alcohol & culprit drugs: Valproate/Azathioprine/GLP-1/thiazides)',
        duration: 'First 24–48h',
      },
      {
        drug: '2) Effective Analgesia + VTE Prophylaxis: Perfalgan IV + Safe Initial IV Opioid + Danset 4mg IV',
        dose: '**Perfalgan 1g IV** (cap **<= 2–3g/d** in liver disease/alcohol!) + **Fentanyl 25–50 mcg IV** or **Morphine 2–4mg slow IV** for severe pain (avoid Pethidine!) + **Danset 4mg IV** (check QT) + monitor RR, SpO2, UOP (>= 0.5 ml/kg/hr), BUN/Hct + VTE prophylaxis',
        duration: 'During admission',
      },
    ],
    alternatives: [
      'Early low-fat oral feeding within 24–48h as soon as pain/vomiting permit (in severe cases, **enteral tube feeding** is strongly preferred over TPN!); urgent ERCP (< 24h) ONLY for concurrent cholangitis or persistent biliary obstruction — NOT routinely!',
    ],
    neverDo: [
      'NEVER administer routine prophylactic antibiotics in acute pancreatitis (give ONLY for documented infected necrosis or concurrent cholangitis!).',
      'Avoid indiscriminate 5–6L fluid dumping (monitor for volume overload at 3, 12, 24, 48h!) and NEVER infuse Ringer Lactate in hypercalcemic pancreatitis.',
    ],
    disposition: 'Admit Surgery/Medicine for all cases; immediate ICU for organ failure (hypotension, hypoxemia, rising Cr) or BISAP >= 3.',
    patientAdvice: [
      'In gallstone pancreatitis, same-admission cholecystectomy once recovered prevents fatal recurrent attacks.',
    ],
    redFlags: [
      'Dyspnea and pulmonary crackles (ARDS or fluid overload) or hypotension',
      'Rising creatinine, oliguria, or triglycerides > 1000 mg/dL',
      'Late fever with clinical deterioration (infected necrosis) or jaundice with fever (cholangitis)',
    ],
  },
  'rx-69': {
    title: 'Non-Purulent Cellulitis',
    complaint: 'Warm, tender, erythematous swelling of leg or arm without pus or abscess in a hemodynamically stable patient without sepsis (note: bilateral leg redness is usually venous stasis dermatitis, NOT cellulitis)',
    prescription: [
      {
        drug: '1) Narrow-Spectrum 1st-Line for Typical Cellulitis (Streptococcus / MSSA): Ceporex 500mg (Cephalexin)',
        dose: '**Ceporex 500mg PO q6h x 5d** (extend ONLY if slow clinical response; renally adjust per CrCl) — outline erythema borders with a skin marker! (**Reserve Augmentin 1g q12h for bites, facial, diabetic foot, or water-contaminated wounds**)',
        duration: 'x 5d standard',
        egpNote: 'Egypt pack-count trap: **Ceporex 500mg** contains only **12 tabs** (= 3d at q6h) -> MUST dispense **2 boxes** to complete a 5d course!',
      },
      {
        drug: '2) Severe Penicillin Allergy or MRSA Risk Factors: Dalacin C / Clindam 300–450mg',
        dose: '**Clindamycin 300–450mg PO q8h** (mind MRSA resistance & C. difficile risk; if using TMP-SMX or Doxycycline for MRSA, add a beta-lactam since neither reliably covers Streptococcus alone!)',
        duration: 'x 5d',
      },
      {
        drug: '3) Limb Elevation + Cetal 1g + Treat Interdigital Tinea Pedis',
        dose: '**Cetal 1g PO q6–8h** (max 4g/d; <= 2–3g/d in liver disease) + treat toe-web fissures with **Terbinafine (Lamisil) cream** to prevent recurrent leg cellulitis!',
        duration: 'Daily',
      },
    ],
    alternatives: [
      'Inpatient IV antibiotics (high fever, rapid spread, uncontrolled DM): **Cefazolin (Zinol 1g) 1–2g IV q8h** (superior to Ceftriaxone against MSSA!) or **Unasyn 3g IV q6h** for mixed/bite/diabetic infections (+ Vancomycin if MRSA).',
    ],
    neverDo: [
      'NEVER confuse cellulitis with DVT (rx-54), venous stasis dermatitis (chronic bilateral afebrile erythema), deep diabetic foot infection (rx-70), or **Necrotizing Fasciitis** (pain out of proportion + hemorrhagic bullae/crepitus -> emergent surgery!).',
    ],
    disposition: 'Outpatient care with 48h reassessment checking regression inside the marked border; admit for high fever or progression.',
    patientAdvice: [
      'Elevate the affected leg on pillows as much as possible, monitor the drawn border line, and dry thoroughly between toes.',
    ],
    redFlags: [
      'Pain out of proportion to skin findings or dusky/hemorrhagic bullae (necrotizing fasciitis)',
      'High fever, rigors, and hypotension',
      'Rapid progression of erythema over hours',
    ],
  },
  'rx-70': {
    title: 'Diabetic Foot Infection — ER & Clinic (IWGDF / IDSA)',
    complaint: 'Clinically infected ulcer or wound on a diabetic foot — mandatory pedal pulse exam (DP/PT), probe-to-bone test, tetanus check (rx-37), and plain X-ray (MRI is gold standard for osteomyelitis)',
    prescription: [
      {
        drug: '1) Mild Superficial Infection ONLY (Intact Pulses, Erythema < 2 cm, Afebrile): Augmentin 1g / Hibiotic 1g',
        dose: '**Augmentin / Hibiotic 1g PO q12h x 7–14d** (Clindamycin 300–450mg PO q8h ONLY for mild antibiotic-naive cases — misses Gram-negatives + C. difficile risk!) + debridement & strict **offloading**!',
        duration: 'x 1–2 wk (mild superficial)',
        egpNote: 'Pack-count trap: **Augmentin 1g (14 tabs)** covers **7d ONLY** (need 2 boxes for 14d); **Hibiotic 1g** has 16 tabs.',
      },
      {
        drug: '2) Moderate/Severe Infection (Admit & Surgical Debridement): Cover Pseudomonas (Macerated Foot in Egypt!) & MRSA with CrCl Adjustment!',
        dose: '**Tazocin 4.5g IV** (or **Cefepime + Flagyl** or **Meropenem 1g IV**) + **Vancomycin** (or Linezolid) if severe or MRSA risk — **mandatory CrCl dose adjustment** + **deep tissue culture** (NOT superficial swab!) + insulin glycemic control',
        duration: 'x 10–14d post-debridement (see DFO durations)',
      },
    ],
    alternatives: [
      'Updated Osteomyelitis (DFO — IWGDF/IDSA 2023) durations: complete surgical resection with clean bone margin = **2–5d ONLY** · partial amputation with positive bone margin = **up to 3 wk** · conservative non-surgical DFO = **max 6 wk**! (Order MRI + ESR/CRP as X-ray lacks sensitivity in first 2 wk). Absent pulses / cold foot -> urgent Vascular Surgery!',
    ],
    neverDo: [
      'NEVER prescribe antibiotics for a clinically uninfected diabetic foot ulcer (strong IWGDF/IDSA recommendation!), and NEVER rely on Unasyn monotherapy in severe or macerated feet (misses Pseudomonas and MRSA!).',
      'NEVER omit pedal pulse exam, tetanus update, or differentiation from **Charcot Foot** (acute warm swollen foot without wound/fever -> immediate offloading & imaging — rx-116/rx-122), and NEVER send superficial cotton swabs for culture!',
    ],
    disposition: 'Immediate Surgery/Vascular admission for moderate/severe infection, gangrene, deep abscess, absent pulses, fever, or DKA.',
    patientAdvice: [
      'Never walk barefoot or bear weight on the affected foot, inspect your feet daily, and maintain tight blood glucose control.',
    ],
    redFlags: [
      'Foul odor, deep pus, or subcutaneous gas crepitus',
      'Blackened toes, cold foot, or absent pedal pulses',
      'Sudden warm swollen foot without a wound (Charcot foot) or fever with hyperglycemia',
    ],
  },
  'rx-71': {
    title: 'Acute Anal Fissure & Hemorrhoids',
    complaint: 'Fissure: sharp glass-like pain during defecation with bright-red streaks · Hemorrhoids: painless bright-red bleeding or painful thrombosed external pile (after ruling out perianal abscess)',
    prescription: [
      {
        drug: '1) Foundation for Both (Pregnancy-Safe!): Warm Sitz Baths 15 min BID–TID + Stool Softener (Lactulose / Movicol), Fiber & Water',
        dose: 'Preventing constipation and straining accounts for 70% of healing (Pregnancy: **Lactulose / Movicol** + sitz baths + **Lignocaine 2% gel** are safe — avoid **Agiolax** due to Senna rx-15!)',
        duration: 'x 4–6 wk',
      },
      {
        drug: '2) Anal Fissure (ASCRS 2023): Topical Diltiazem 2% (Diltiarect 2% Cream) 1st-Line — or GTN 0.25%–0.4%',
        dose: '**Diltiarect 2% rectal cream q12h** (far less headache than GTN!) — or **Glycerotone 0.4% / Sunnyrroids (GTN 0.4% + Lidocaine) / Fine Derm 0.25% q12h** (causes severe headache in 20–50%; **STRICTLY CONTRAINDICATED with PDE-5i!**) + Lignocaine Gel pre-defecation',
        duration: 'x 6 wk',
        egpNote: 'Egypt market: **Diltiarect 2%** is available, and topical GTN comes in **0.25%–0.4%** (NOT 0.2%; **Rectogesic** is unregistered!). Avoid topical Diltiazem/GTN in pregnancy due to limited safety data.',
      },
      {
        drug: '3) Acute Hemorrhoids: Daflon 500mg or 1000mg + Topical Cream (Procto-Glyvenol / Faktu / Sediproct)',
        dose: '**Daflon 500mg:** 6 tabs/d (x 4d) -> 4 tabs/d (x 3d) -> 2 tabs/d (**if Daflon 1000mg, HALVE tab count: 3 -> 2 -> 1 tab/d!** Avoid in 1st-trimester pregnancy) + topical cream (**Sediproct / Neo-Anoproct contain steroids: max <= 7d ONLY**, whereas **Procto-Glyvenol & Faktu are steroid-free!**)',
        duration: 'x 7–14d',
      },
    ],
    alternatives: [
      'Severely painful thrombosed external hemorrhoid presenting within first 72h: complete elliptical excision of the thrombosed pile under local anesthesia in clinic/surgery.',
    ],
    neverDo: [
      'FATAL interaction: STRICTLY FORBID topical GTN (**Glycerotone / Sunnyrroids / Fine Derm**) in any patient taking PDE-5 inhibitors (**Viagra / Sildenafil / Cialis / Tadalafil** — fatal hypotension!).',
      'NEVER treat a perianal abscess with ointments alone (requires urgent I&D!), NEVER continue steroid rectal creams (Sediproct / Neo-Anoproct) > 7d, and NEVER attribute new rectal bleeding at age >= 45 yr to hemorrhoids without colonoscopy!',
    ],
    disposition: 'Outpatient care; urgent surgical referral for perianal abscess, fissures unhealed at 6–8 wk, or off-midline/multiple fissures.',
    patientAdvice: [
      'Avoid prolonged toilet sitting and straining, eat high-fiber vegetables with generous water, and take daily warm sitz baths.',
    ],
    redFlags: [
      'Worsening throbbing pain preventing sitting with fever (perianal abscess)',
      'Off-midline or multiple anal fissures (Crohn disease, HIV, syphilis, malignancy)',
      'Heavy bleeding, dark blood, or new rectal bleeding at age >= 45 yr',
    ],
  },
  'rx-72': {
    title: 'Acute Conjunctivitis — Bacterial vs Allergic (AAO 2024)',
    complaint: 'Red eye with morning purulent lid-matting discharge (bacterial) or intense itching and tearing (allergic) — ONLY with normal visual acuity and a crystal-clear cornea',
    prescription: [
      {
        drug: '1) Uncomplicated Bacterial: Tobrex (Tobramycin >= 2 mo) or Fucithalmic — Contact Lens Wearers: Ciprofloxacin / Ofloxacin + Same-Day Ophthalmology!',
        dose: '**Non-contact-lens:** **Tobrex 0.3%** 1 drop q4–6h (beware: **Tobrex 2x 0.3%** is **BID ONLY!**) or Fucithalmic (save fluoroquinolones for contact lenses!) · **Contact lens wearers:** **same-day slit-lamp exam** + **Ciloxan / Ciprocin 0.3%** or **Ocuflox 0.3%** (strongest anti-Pseudomonas; **Vigamox** acceptable per rx-113!)',
        duration: 'x 5–7d',
      },
      {
        drug: '2) Allergic (Itching & Watery Tearing, No Pus): Conjyclear / Patanol (Olopatadine >= 2–3 yr) + BAK-Free SDU Artificial Tears',
        dose: '**Conjyclear 0.1%** 1 drop q12h (**Egypt strength trap: Conjyclear Forte 0.2% & 0.7% are OD ONLY!**) + **preservative-free SDU artificial tears** (**Refresh Plus / Systane / Optive / Polyfresh SDU**; multi-dose Tears Naturale contains BAK!) + cool compresses',
        duration: 'x 7–14d',
      },
    ],
    alternatives: [
      'Sight-threatening emergency — **Hyperacute Purulent Conjunctivitis (N. gonorrhoeae)** or **Ophthalmia Neonatorum**: can perforate cornea within 24–48h -> requires STAT systemic **Ceftriaxone 1g IM/IV** (neonate 25–50 mg/kg, max 125mg) + saline irrigation + emergent Ophthalmology (drops alone will NOT prevent blindness!). Chronic > 2–3 wk (Chlamydia): oral Azithromycin / Doxycycline. Viral: cool compresses & SDU tears ONLY!',
    ],
    neverDo: [
      'NEVER prescribe any topical steroid or hidden steroid-combo eye drop without a slit-lamp exam (**Tobradex / Maxitrol / Pred Forte / Dexatobrin / Co-Avazir / Dexaflox / Loxtra / Duoeffectum / Terracortril / Idroflog SDU** — aligned with rx-113; can perforate HSV keratitis and cause blindness!).',
      'NEVER wear contact lenses during any red eye or patch a contact-lens wearer eye, and NEVER rely on topical drops alone for hyperacute gonococcal/neonatal purulent conjunctivitis!',
    ],
    disposition: 'Outpatient care for mild uncomplicated cases; same-day emergent Ophthalmology referral for deep ocular pain, blurred vision, photophobia, contact lens use, rapidly re-accumulating pus, or neonates!',
    patientAdvice: [
      'Wash hands frequently, never share towels or pillows, wipe discharge gently from inner to outer corner with warm damp gauze, and discard contaminated contact lenses.',
    ],
    redFlags: [
      'Profuse pus re-accumulating within minutes or neonatal purulent eye discharge (N. gonorrhoeae — corneal perforation risk)',
      'Deep eye pain, visual blurring, or photophobia (glaucoma / keratitis / uveitis)',
      'White corneal opacity/infiltrate especially in a contact lens wearer',
    ],
  },

  // --- OB/GYN (+4) ---
  'rx-73': {
    title: 'Severe Preeclampsia & Eclampsia — Egypt MgSO4 10% Protocol',
    complaint: 'Pregnant >= 20 wk with BP >= 160/110 or severe features (severe headache, visual scotomata, epigastric pain, thrombocytopenia, liver/renal injury, pulmonary edema, or seizures)',
    prescription: [
      {
        drug: '1) Egypt MgSO4 10% Ampoule (1g / 10ml — Verify Strength!) + Strict Fluid Restriction <= 80 ml/hr!',
        dose: '**Loading:** 4 ampoules MgSO4 10% (**4g = 40ml**) in 100ml NS IV slowly over **15–20 min** -> **Maintenance:** **1–2 g/hr IV** until 24h post-delivery or last seizure (**in AKI / oliguria: reduce maintenance to 0.5 g/hr!**). **Recurrent seizure:** additional **2–4g IV over 5–15 min** (do **NOT** replace with Diazepam or Phenytoin!). **Fluid restriction (NICE):** total max **80 ml/hr** including MgSO4 volume!',
        duration: 'Until 24h postpartum / post-seizure',
        egpNote: 'Bedside antidote ready at all times: **1 ampoule Calcium Gluconate 10% (10ml = 1g) slow IV over 3–10 min** for MgSO4 toxicity!',
      },
      {
        drug: '2) Urgent BP Reduction for >= 160/110 (Target 140–150/90–100): Labetalol IV, Oral Swallowed Epilat IR, or Hydralazine IV',
        dose: '**Labetalol IV** (**STRICTLY CONTRAINDICATED in asthma!**): 20 -> 40 -> 80 -> 80 -> 80mg IV q10–20 min (max **300mg**) · **or Nifedipine IR (Epilat 10mg) PO swallowed** (safe with MgSO4; NEVER SL!): 10 -> 20 -> 20mg PO q20 min (max **50mg** in 1st hour) · **or Hydralazine IV:** 5 -> 5–10mg IV q20 min (max **20–30mg**).',
        duration: 'Emergent until BP stabilized',
      },
      {
        drug: '3) HELLP Labs + Dexamethasone for Fetal Lung Maturity ONLY (24+0 to 33+6 wk) + Balanced Delivery Decision!',
        dose: '**Dexamethasone 6mg IM (= 1.5 ml of 8mg/2ml ampoule) q12h x 4 doses** between **24+0 and 33+6 wk** for fetal lung maturation ONLY (NOT a treatment for HELLP!). **Delivery:** immediate after stabilization for eclampsia, refractory HTN, pulmonary edema, DIC, worsening HELLP, or fetal compromise; selected stable cases < 34 wk may undergo specialist inpatient expectant management.',
        duration: 'OB-ICU / HDU admission',
      },
    ],
    alternatives: [
      'Hourly MgSO4 toxicity checks: level of consciousness + **intact patellar reflexes + RR >= 12 (NOT 16!) + urine output >= 30 ml/hr** (plus serum Mg levels in AKI).',
    ],
    neverDo: [
      'NEVER exceed 80 ml/hr total fluids (fatal pulmonary edema!), NEVER give Labetalol in asthma, and NEVER substitute Diazepam/Phenytoin for an extra MgSO4 bolus in recurrent eclamptic seizures!',
      'NEVER administer Epilat capsules sublingually (swallow PO ONLY!), and NEVER confuse MgSO4 10% with 50% or push IV rapidly!',
      'NEVER give Methergin postpartum to a preeclamptic patient!',
    ],
    disposition: 'Immediate OB-ICU admission for stabilization, BP/MgSO4 titration, and delivery vs < 34 wk specialist expectant management.',
    patientAdvice: [
      'Risk of eclampsia and severe hypertension continues for the first 48–72 hours postpartum; close inpatient monitoring is mandatory.',
    ],
    redFlags: [
      'Seizures (eclampsia — give extra 2–4g MgSO4 IV if recurrent) or loss of consciousness',
      'Absent patellar reflexes or RR < 12 (MgSO4 toxicity — stop drip & give Calcium Gluconate 10ml IV)',
      'Pulmonary edema, platelets < 100,000, DIC, or severe RUQ/liver pain (HELLP)',
    ],
  },
  'rx-74': {
    title: 'Hyperemesis Gravidarum (RCOG 2024)',
    complaint: 'Intractable pregnancy vomiting — assess via PUQE score, weight loss, dehydration, electrolytes, and renal function (ketonuria is NOT a diagnostic, severity, or admission criterion per RCOG 2024; order US to rule out molar/multiple gestation)',
    prescription: [
      {
        drug: '1) In ER (MANDATORY BEFORE ANY DEXTROSE!): Thiamine 100mg IV + Normal Saline + KCl/Mg Replacement per Electrolytes',
        dose: '**Thiamine (Vit B1) 100mg IV q24h x 3d** BEFORE any Dextrose (prevents Wernicke encephalopathy!) + **0.9% Normal Saline** + **diluted slow IV KCl replacement guided by daily electrolytes** (NEVER rapid IV push!).',
        duration: 'During IV hydration',
      },
      {
        drug: '2) Outpatient 1st-Line (Egypt-Registered Brands): Vomibreak / Zetadidox (Doxylamine 10mg + B6 10mg) or Dizirest-B6',
        dose: '**Doxylamine/B6 (Vomibreak):** 2 tabs PO QHS, up to 4 tabs/d divided (or **Meclizine/B6: Dizirest-B6 / Ezadoxine** — instead of unregistered Navidoxine!) + PPI PRN reflux',
        duration: 'Per symptom duration',
      },
      {
        drug: '3) 2nd-Line: Primperan (Metoclopramide) or Danset (Ondansetron) 4mg — With Safety Limits & Counseling!',
        dose: '**Metoclopramide:** **10mg slow IV (>= 3 min) or PO q8h**, max **30mg/d for <= 5d** (watch for EPS/dystonia & renal impairment!). **Ondansetron:** **4mg PO/IV q8h** (counsel on very small absolute increase in orofacial clefts with 1st-trimester use; check **QT & constipation**!).',
        duration: 'Shortest needed (<= 5d Metoclopramide)',
      },
    ],
    alternatives: [
      'Refractory cases ONLY after standard antiemetic failure: **Hydrocortisone 100mg IV q12h** under OB consultant supervision (monitor BP & blood glucose!).',
      'Thromboprophylaxis (**Clexane / Enoxaparin 40mg SC**, weight-adjusted) is guided by **formal VTE risk scoring**, NOT automatic for every admission!',
    ],
    neverDo: [
      'NEVER infuse dextrose-containing IV fluids (D5%/D10%) before giving Thiamine 100mg IV (precipitates fatal Wernicke encephalopathy!).',
      'NEVER use ketonuria alone as a marker of severity or admission, and NEVER exceed 30mg/d or 5d for Metoclopramide or push it rapidly!',
    ],
    disposition: 'Admission is guided by **PUQE score**, failed oral hydration, clinical dehydration, electrolyte/renal derangement, and weight loss (NOT ketonuria alone!).',
    patientAdvice: [
      'Eat small frequent dry meals, separate liquids from solids, avoid strong odors, and return to the ER if unable to keep fluids down.',
    ],
    redFlags: [
      'Diplopia/blurred vision, gait ataxia, or confusion (Wernicke encephalopathy — STAT IV Thiamine)',
      'Jaundice, hematemesis, or severe hypokalemia/hypomagnesemia',
      'Oliguria, hypotension, or severe weight loss',
    ],
  },
  'rx-75': {
    title: 'Lactational Mastitis (ABM Protocol #36)',
    complaint: 'Localized warm, red, painful breast area in a breastfeeding mother +/- fever and malaise (inflammatory spectrum first — fever alone does not distinguish sterile inflammation from bacterial mastitis, and many resolve without antibiotics)',
    prescription: [
      {
        drug: '1) Initial Conservative Therapy (ABM #36): Feed on Demand WITHOUT Over-Emptying + Cold Compresses + NSAIDs!',
        dose: '**Breastfeed normally on demand WITHOUT excessive pumping or "complete breast emptying"** (over-emptying worsens hyperlactation & tissue edema!) + cold compresses after feeds + **Brufen (Ibuprofen) 400mg PO q8h** (max 1200–1600mg/d after checking NSAID contraindications) or **Cetal 500mg–1g PO q6h** (max 4g/d). Reassess at **24–48h**!',
        duration: 'Reassess at 24–48h',
      },
      {
        drug: '2) Antibiotic (If Worsening / No Improvement at 24–48h or Toxic): Ceporex / Flumox or Augmentin',
        dose: '**Cephalexin (Ceporex) 500mg PO q6h** or **Flucloxacillin (Flumox) 500mg PO q6h** — or **Augmentin 875/125mg (1g) PO q12h** (generally breastfeeding-compatible — monitor infant for diarrhea/oral thrush!). **If no response within 48h -> milk culture + breast ultrasound!**',
        duration: 'x 10–14d',
      },
    ],
    alternatives: [
      'Penicillin allergy or suspected MRSA: **Clindamycin 300mg PO q6h** (QID per ABM!) x 10d.',
      'If a discrete fluctuant mass appears or no improvement at 48h: **breast ultrasound to rule out Breast Abscess** — treat with ultrasound-guided needle aspiration rather than escalating antibiotics alone, while continuing breastfeeding!',
    ],
    neverDo: [
      'NEVER instruct the mother to **"completely empty the breast"**, aggressively pump, or perform deep painful massage (worsens edema & hyperlactation — ABM #36!).',
      'NEVER advise stopping breastfeeding during lactational mastitis.',
    ],
    disposition: 'Outpatient conservative care with 24–48h reassessment; milk culture, breast ultrasound, and surgical consult if no response within 48h of antibiotics or suspected abscess.',
    patientAdvice: [
      'Continue feeding your baby on demand without extra pumping or deep aggressive massage, and apply cool compresses between feeds to relieve swelling.',
    ],
    redFlags: [
      'Discrete fluctuant lump (breast abscess — ultrasound & needle aspiration)',
      'No improvement in fever/pain after 48h on antibiotics (milk culture + ultrasound)',
      'Rigors, hypotension, or toxic appearance (sepsis)',
    ],
  },
};
