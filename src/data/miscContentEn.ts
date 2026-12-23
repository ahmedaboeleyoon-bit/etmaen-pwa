import type { DidYouKnowItem, NonMedicalBreakItem } from '../types';

export const SEED_DID_YOU_KNOW_EN: DidYouKnowItem[] = [
  {
    id: 'dyk-1',
    title: 'Check Fingerstick Glucose Before Any Neurologic Diagnosis!',
    content:
      'The very first step for any ER patient presenting with altered mental status, seizures, or sudden hemiparesis is an immediate bedside RBS; severe hypoglycemia can completely mimic an acute CVA, and treating it within minutes saves the brain!',
    category: 'Emergency',
    rotation: 'emergency',
  },
  {
    id: 'dyk-2',
    title: 'Never Start Insulin in DKA Before Checking Potassium!',
    content:
      'In DKA, insulin rapidly shifts potassium into cells. If serum K+ is < 3.3 mEq/L and you start insulin before replacing potassium, the patient can develop fatal hypokalemia and lethal cardiac arrhythmias!',
    category: 'ER & Internal Medicine',
    rotation: 'emergency',
  },
  {
    id: 'dyk-3',
    title: 'Respiratory Rate Is the Forgotten Vital Sign',
    content:
      'An elevated RR > 22 breaths/min is often the earliest warning sign of clinical deterioration, early sepsis, or PE — well before BP drops or even before SpO2 starts to fall!',
    category: 'ER Fundamentals',
    rotation: 'internal',
  },
  {
    id: 'dyk-4',
    title: 'Epigastric Pain Is Not Always the Stomach!',
    content:
      'Inferior STEMI — especially in diabetic and elderly patients — frequently presents only as epigastric pain with nausea. Always obtain an immediate ECG for any patient over 40 with unexplained upper abdominal pain.',
    category: 'Cardiology & ER',
    rotation: 'emergency',
  },
  {
    id: 'dyk-5',
    title: 'Oxygen in COPD Has a Ceiling!',
    content:
      'The target SpO2 in COPD patients is 88%–92% only. Giving unnecessary high-flow oxygen can worsen hypercapnia and precipitate respiratory coma (CO2 narcosis).',
    category: 'Internal Medicine & Pulmonology',
    rotation: 'internal',
  },
  {
    id: 'dyk-6',
    title: 'The First-Shot Rule in Anaphylaxis',
    content:
      'In anaphylactic shock, antihistamines and corticosteroids do NOT save lives in the critical first minutes! The only immediate lifesaving treatment is IM Adrenaline 0.5 mg (adults) injected into the mid-anterolateral thigh.',
    category: 'Emergency',
    rotation: 'emergency',
  },
  {
    id: 'dyk-7',
    title: 'Give ORS by the Spoonful, Not by the Cup!',
    content:
      'When a child with gastroenteritis is vomiting, drinking a full cup of ORS at once triggers more vomiting. The clinical secret: one small teaspoon every 2–3 minutes stays down and prevents dehydration!',
    category: 'Pediatrics',
    rotation: 'pediatrics',
  },
  {
    id: 'dyk-8',
    title: 'Always Keep the MgSO4 Antidote at the Bedside!',
    content:
      'While infusing MgSO4 for pre-eclampsia or eclampsia, check 3 things before every dose: respiratory rate (> 16/min), patellar reflexes, and urine output. The immediate antidote for toxicity is 10 mL Calcium Gluconate 10% IV slowly.',
    category: 'OB/GYN',
    rotation: 'obgyn',
  },
  {
    id: 'dyk-9',
    title: 'Beware NSAIDs in Hypertension & Kidney Disease',
    content:
      'A single analgesic injection like Voltaren or Ketolac in a patient with CKD, dehydration, or taking an ACEi plus a diuretic (the "Triple Whammy") can trigger AKI within 48 hours! Switch safely to IV or PO Paracetamol.',
    category: 'Internal Medicine',
    rotation: 'internal',
  },
  {
    id: 'dyk-10',
    title: 'Confirm True Melena Before Calling UGIB',
    content:
      'Before diagnosing UGIB in a patient reporting black stools, ask two quick questions: Are you taking oral iron tablets? And is the stool sticky, tarry, and foul-smelling? Oral iron turns stools greenish-black without the classic odor of melena.',
    category: 'Surgery & Internal Medicine',
    rotation: 'surgery',
  },
  {
    id: 'dyk-11',
    title: 'Calcium Does Not Lower Serum Potassium!',
    content:
      'In severe hyperkalemia with ECG changes, IV Calcium Gluconate does not reduce the serum potassium level — instead, it immediately protects the myocardium (membrane stabilization) for 30–60 minutes while insulin/dextrose and SABA shift K+ intracellularly.',
    category: 'Emergency',
    rotation: 'emergency',
  },
  {
    id: 'dyk-12',
    title: 'First Step Before Aspirin in Acute Stroke',
    content:
      'NEVER give aspirin to a patient with acute CVA symptoms before obtaining a non-contrast CT Brain! Ischemic stroke and intracranial hemorrhage are clinically indistinguishable, and aspirin in hemorrhage is catastrophic.',
    category: 'ER & Neurology',
    rotation: 'emergency',
  },
];

export const DID_YOU_KNOW_EN_BY_ID: Record<string, DidYouKnowItem> = Object.fromEntries(
  SEED_DID_YOU_KNOW_EN.map((item) => [item.id, item])
);

export const MOTIVATIONAL_MESSAGES_EN: string[] = [
  'Take heart, doctor... every senior consultant today once stood in your exact shoes in the ER with a racing heart on their first on-call shift. You grow one step stronger every day.',
  'Never underestimate 10 minutes of focused study between busy shifts; the pearl you lock in today may save a patient on tomorrow’s call.',
  'Internship year isn’t a rote memorization exam — it’s the year you build clinical eyes and a calm mind that acts safely under pressure.',
  'Feeling tired or overwhelmed early in a rotation is completely normal. Ask questions, take notes, review calmly... and trust that you are on the right track.',
  'Patients don’t need you to memorize all of Harrison’s; they need you to recognize Red Flags, act safely, and call for help on time.',
  'Every question you miss here is a mistake spared for a real patient in the ER. Welcome your study mistakes!',
  'Deep breath, hero... take a sip of water, focus on one clear next step, and remember: "Whoever saves a single life, it is as if they have saved all of humanity."',
  'No doctor knows everything; a great clinician knows how to prioritize with ABCDE and stay calm amid the noise.',
  'You are not behind and you are not falling short — every case you see and reinforce with spaced repetition becomes lifelong clinical instinct.',
  'Remember you practice the noblest profession in the world; even a calm, reassuring smile to a frightened ER patient is real medicine.',
  'On-call nights can feel long, yet dawn always comes — leaving behind a calmer, stronger, and more confident physician.',
  'Be as kind to yourself as you are to your patients. Small, consistent daily progress beats one-day burnout every single time.',
  'When faced with a puzzling case, return to the basics: vitals, bedside glucose, ECG, and ruling out the worst first — the picture will come into focus.',
  'Your small daily steps in Etmaen are building a real safety net inside you ahead of your primary care service and residency.',
  'May your time, knowledge, and hands be blessed — and may every patient who crosses your path find healing and comfort.',
  'Calm is contagious! When you walk up to an anxious patient calm and composed, half their distress fades before you even write the order.',
];

export const NON_MEDICAL_BREAKS_EN: NonMedicalBreakItem[] = [
  {
    id: 'nmb-1',
    category: 'History & Culture',
    title: 'The Ancient Library of Alexandria & the "Ship Tax"',
    content:
      'At the height of the Library of Alexandria, every ship docking in the harbor was searched for scrolls; manuscripts were borrowed and meticulously copied onto papyrus — the Library kept the original and returned the fresh copy to the owner with a reward!',
  },
  {
    id: 'nmb-2',
    category: 'Astronomy & Cosmos',
    title: 'Why Is the Sky Blue and Sunsets Orange?',
    content:
      'Sunlight is white and contains all colors, but Earth’s atmosphere scatters shorter blue wavelengths in every direction during the day (Rayleigh scattering). At sunset, light travels through much more atmosphere, scattering away the blue and leaving warm reds and oranges.',
  },
  {
    id: 'nmb-3',
    category: 'Language & Literature',
    title: 'The Quiet Beauty of the Word "Sakinah" (Serenity)',
    content:
      'In classical Arabic, the word "Sakinah" comes from stillness following turbulence; it does not mean the absence of storms around you, but a heart anchored in peace amid the storm like a ship resting safely in a calm harbor.',
  },
  {
    id: 'nmb-4',
    category: 'Nature',
    title: 'Why Every Snowflake Has Six Sides',
    content:
      'The bond angle between hydrogen and oxygen atoms in a water molecule (~104.5 degrees) causes freezing water molecules to arrange into hexagonal lattices. As humidity and temperature shift during its fall, every crystal grows into a one-of-a-kind geometric design!',
  },
  {
    id: 'nmb-5',
    category: 'Ancient Egypt',
    title: 'The World’s Oldest Paved Road — in Fayoum!',
    content:
      'Discovered in the Fayoum desert, the Widan el-Faras road is paved with basalt and limestone slabs stretching 12 km and dating back over 4,600 years — built to haul basalt blocks toward the Nile for ancient temples and pyramids.',
  },
  {
    id: 'nmb-6',
    category: 'Everyday Science',
    title: 'The Secret Behind the Scent of Rain (Petrichor)',
    content:
      'That warm, comforting aroma when the first raindrops hit dry earth comes from a compound called geosmin produced by beneficial soil bacteria. The human nose is remarkably sensitive to it — even more sensitive than a shark is to blood in water!',
  },
  {
    id: 'nmb-7',
    category: 'Music & Mind',
    title: 'Why the Pentatonic Scale Calms the Nerves',
    content:
      'The five-note pentatonic scale omits dissonant semitone tensions, so the human brain naturally hears almost any sequence of its notes as harmonious and soothing — across cultures from East Asia to traditional Arabic melodies.',
  },
  {
    id: 'nmb-8',
    category: 'Wildlife',
    title: 'Dolphins Sleep with Only Half Their Brain!',
    content:
      'Because dolphins must consciously rise to the surface to breathe, they rest one cerebral hemisphere at a time and close the opposite eye while the other half stays alert to swim and breathe — swapping sides roughly every two hours.',
  },
  {
    id: 'nmb-9',
    category: 'Geography',
    title: 'The Nile Flows from South to North!',
    content:
      'Unlike most major rivers, the Nile flows northward into the Mediterranean Sea because the East African lake plateau sits far higher in elevation than Egypt’s delta — water simply follows gravity, not a compass.',
  },
  {
    id: 'nmb-10',
    category: 'Quiet Wisdom',
    title: 'The 5-Year Rule for Managing Worry',
    content:
      'Whenever a stressful moment weighs on you today, pause and ask calmly: Will this matter 5 years from now? If the answer is no, don’t give it more than 5 minutes of your worry.',
  },
];

export const NON_MEDICAL_BREAKS_EN_BY_ID: Record<string, NonMedicalBreakItem> = Object.fromEntries(
  NON_MEDICAL_BREAKS_EN.map((item) => [item.id, item])
);
