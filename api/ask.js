// Vercel Serverless Function: /api/ask
// 6-Source Verified Medical RAG Pipeline (Muse Ember / muse-ember-1.1).
// Active RAG Sources:
//   - Egyptian Market Drug Database (`public/data/egyptian-drugs-index-v1.json` -> `<doc id="EGY-*" tier="1">`)
//   - Deterministic Code Calculators (`api/_lib/clinicalCalculators.js` -> `<doc id="CALC-*" tier="1">`)
//   - Egyptian Clinical Safety Guardrails (`api/_lib/clinicalSafety.js` -> `<doc id="SAFETY-*" tier="1">`)
//   - PubMed (NCBI E-utilities, 5-year human guidelines/SR/MA/RCT) -> `<doc id="1..N" tier="1|2|3">`
//   - Europe PMC (5-year human guidelines/SR/MA/RCT + full abstracts) -> `<doc id="1..N" tier="1|2|3">`
//   - OpenFDA (Official FDA Drug Labels) -> `<doc id="1..N" tier="1">`
//
// Local KB / Rx templates / ER playbooks (`etmaen-kb.json`, `egyptian-er-playbooks.json`) remain 100% disconnected.
//
// Pipeline:
//   Stage 0: PHI Scrubber (stripPHI) + CONVERSATIONAL Early-Return + Case-Boundary + Clarification Card
//   Stage 1: Clinical Query Rewriter (muse-ember-1.1, reasoning_effort="medium", temp=1.0, top_p=1.0)
//            -> 2-3 targeted search queries -> parallel PubMed/Europe PMC/OpenFDA + Egyptian Drugs DB
//            + Deterministic JS Clinical Calculators (`CALC-*`) + Egyptian Safety Guardrails (`SAFETY-*`)
//   Stage 1.5: Corrective RAG (CRAG) Grader (muse-ember-1.1, reasoning_effort="low", maxTokens=400)
//   Stage 2: Dual-Draft Parallelism (ER Clinician + Clinical Pharmacist, reasoning_effort="high")
//   Stage 3: Independent Adversarial Auditor (muse-ember-1.1, reasoning_effort="xhigh")
//   Stage 4: Conditional Unified Refiner (muse-ember-1.1, reasoning_effort="high", max 2 loops, 50s Vercel budget guard)

import { extractPatientParamsFromText, runDeterministicCalculations } from './_lib/clinicalCalculators.js';
import {
  evaluateClinicalCompleteness,
  formatClarificationAnswersForClinicalText,
} from './_lib/clinicalClarification.js';
import { runClinicalSafetyGuardrails, stripPHI } from './_lib/clinicalSafety.js';
import { searchEgyptianMarket } from './_lib/evidenceRetriever.js';
import {
  DEFAULT_BUDGET_MS,
  DEFAULT_MAX_REFINEMENT_LOOPS,
  retrieveAndMergeMultiQueryEvidence,
  rewriteClinicalQueries,
  runCragRetrievalGraderAndFallback,
  runVerifiedGenerationAuditRefine,
} from './_lib/medicalRagPipeline.js';
import { callMuseEmberJson, callMuseEmberText, PRIMARY_MUSE_MODEL } from './_lib/museEmberClient.js';
import { runMuseEmberPeerReview } from './_lib/museReviewer.js';

// Fallback engine chain (used ONLY if Meta Muse Ember 4-stage pipeline is unavailable)
const PRIMARY_HYDROGEN_MODEL = 'gemini-4-hydrogen';
const PLANNER_MODEL = 'gemini-3.6-flash';
const GEMINI_FALLBACK_CHAIN = [
  { provider: 'gemini', model: PRIMARY_HYDROGEN_MODEL, timeoutMs: 18000, thinkingConfig: { thinkingLevel: 'low' } },
  { provider: 'gemini', model: 'gemini-3.6-flash', timeoutMs: 12000, thinkingConfig: { thinkingBudget: 0 } },
  { provider: 'gemini', model: 'gemini-3.5-flash', timeoutMs: 12000, thinkingConfig: { thinkingBudget: 0 } },
];

const CLINICAL_SYNTHESIS_SCHEMA = {
  type: 'OBJECT',
  properties: {
    title: { type: 'STRING' },
    clinicalIntent: { type: 'STRING' },
    evidenceConfidence: { type: 'STRING', enum: ['high', 'moderate', 'limited'] },
    confidenceNote: { type: 'STRING' },
    thinking_steps: { type: 'ARRAY', items: { type: 'STRING' } },
    red_flags: { type: 'ARRAY', items: { type: 'STRING' } },
    directAnswer: { type: 'STRING' },
    dosingSummary: { type: 'STRING' },
    summary_points: {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        properties: {
          heading: { type: 'STRING' },
          text: { type: 'STRING' },
          why_detail: { type: 'STRING' },
          citations: { type: 'ARRAY', items: { type: 'INTEGER' } },
        },
        required: ['heading', 'text', 'why_detail'],
      },
    },
    missing_info_chips: {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        properties: {
          label: { type: 'STRING' },
          mode: { type: 'STRING', enum: ['send', 'prefill'] },
          promptText: { type: 'STRING' },
        },
        required: ['label', 'mode', 'promptText'],
      },
    },
    egyptianExamples: { type: 'ARRAY', items: { type: 'STRING' } },
    clinicalPearl: { type: 'STRING' },
    limitations: { type: 'STRING' },
    relatedQuestions: { type: 'ARRAY', items: { type: 'STRING' } },
    glossary: {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        properties: {
          term: { type: 'STRING' },
          fullExpansion: { type: 'STRING' },
          arabicMeaning: { type: 'STRING' },
          clinicalNote: { type: 'STRING' },
        },
        required: ['term', 'arabicMeaning'],
      },
    },
    canConvertToStudyDeck: { type: 'BOOLEAN' },
  },
  required: [
    'title',
    'evidenceConfidence',
    'thinking_steps',
    'directAnswer',
    'summary_points',
    'red_flags',
    'missing_info_chips',
  ],
};

const ROTATION_NAMES = {
  emergency: 'الطوارئ والاستقبال',
  internal: 'الباطنة العامة',
  pediatrics: 'الأطفال',
  surgery: 'الجراحة العامة',
  obgyn: 'النساء والتوليد',
};

const ROTATION_NAMES_EN = {
  emergency: 'Emergency (ER)',
  internal: 'Internal Medicine',
  pediatrics: 'Pediatrics',
  surgery: 'General Surgery',
  obgyn: 'OB/GYN',
};

const ARABIC_TO_ENG_MAP = [
  [/كروب|خناق\s*حنجري/i, 'pediatric croup dexamethasone', ['dexamethasone', 'epinephrine']],
  [/لسان\s*المزمار|epiglottitis/i, 'acute epiglottitis pediatric airway', ['ceftriaxone', 'vancomycin']],
  [/ربو|أزمة\s*صدر|حساسية\s*صدر|فاركولين/i, 'acute pediatric asthma exacerbation salbutamol', ['salbutamol', 'ipratropium', 'prednisolone', 'magnesium sulfate']],
  [/حساسية\s*مفرطة|صدمة\s*تحسسية|تأق/i, 'pediatric anaphylaxis epinephrine', ['epinephrine']],
  [/صرع|تشنج\s*مستمر|حالة\s*صرعية/i, 'pediatric status epilepticus guideline', ['midazolam', 'levetiracetam', 'phenytoin']],
  [/تشنج\s*حراري|تشنجات\s*حرارية/i, 'febrile seizures pediatric AAP', ['paracetamol', 'midazolam']],
  [/حماض\s*كيتوني|dka|كيتوني/i, 'pediatric diabetic ketoacidosis ISPAD', ['insulin', 'potassium chloride']],
  [/صدمة\s*إنتانية|تسمم\s*دم|محاليل\s*صيانة|جفاف|نزلة\s*معوية/i, 'pediatric sepsis fluid resuscitation maintenance', ['ceftriaxone', 'ringer']],
  [/تسمم\s*وليد|حديث\s*الولادة|حضانة/i, 'neonatal sepsis antibiotic cefotaxime', ['cefotaxime', 'ampicillin', 'gentamicin']],
  [/التهاب\s*رئوي|نيمونيا|pneumonia/i, 'community acquired pneumonia antibiotic', ['amoxicillin', 'azithromycin']],
  [/(?:كح[ةه]|سعال|cough|antitussive|dextromethorphan|codiphan|tussilar|tussivan|كوديفان|توسيلار)/i, 'pediatric acute dry cough guideline AAP NICE OTC antitussive safety', []],
  [/أذن\s*وسطى|أذن/i, 'acute otitis media amoxicillin pediatric', ['amoxicillin']],
  [/لوز|حلق/i, 'acute streptococcal pharyngitis tonsillitis', ['amoxicillin', 'azithromycin']],
  [/مسالك\s*بولية|التهاب\s*بول|uti/i, 'urinary tract infection pregnancy pediatric antibiotic', ['nitrofurantoin', 'cefixime', 'cephalexin']],
  [/سيتال|باراسيتامول|بيرفالجان|خافض/i, 'paracetamol acetaminophen pediatric dosing', ['paracetamol']],
  [/بروفين|ايبوبروفين|إيبوبروفين/i, 'ibuprofen pediatric safety dosing', ['ibuprofen']],
  [/أوجمنتين|اوجمنتين|هايبيوتك/i, 'amoxicillin clavulanate pediatric dosing', ['amoxicillin', 'clavulanate']],
  [/سيفاكسون|سيفترياكسون|زوراكسون/i, 'ceftriaxone neonate contraindication dosing', ['ceftriaxone', 'cefotaxime']],
  [/أزيثرومايسين|زيثروماكس|زيسروسين/i, 'azithromycin pediatric dosing', ['azithromycin']],
  [/الضغط|تسمم\s*حمل|حمل/i, 'pregnancy hypertension preeclampsia management', ['methyldopa', 'labetalol', 'nifedipine']],
  [/جلطة|صدر|قلب|acs|stemi|ecg|رسم\s*قلب/i, 'acute coronary syndrome STEMI ECG management', ['aspirin', 'clopidogrel', 'nitroglycerin']],
  [/فشل\s*كلوي|قصور\s*كلوي|كلى/i, 'chronic kidney disease drug dosing safety', []],
  [/جنب[هها]?\s*اليمين|الجانب\s*الأيمن|أسفل\s*البطن|اسفل\s*البطن|الخاصرة|ماكبرني|mcburney/i, 'acute right lower quadrant abdominal pain appendicitis renal colic evaluation', []],
  [/زائدة|زايدة|appendic/i, 'acute uncomplicated appendicitis laparoscopic surgery antibiotic prophylaxis WSES', ['ceftriaxone', 'metronidazole', 'paracetamol']],
  [/مغص\s*كلوي|حصوة|حصوات|renal\s*colic|urolithiasis|flank\s*pain/i, 'acute renal colic ureteral stone emergency management', ['diclofenac', 'ketorolac', 'tamsulosin']],
  [/ألم\s*بطن|مغص\s*شديد|بطن\s*حادة|acute\s*abdomen|مرارة|cholecystitis|بنكرياس|pancreatitis/i, 'acute abdominal pain emergency evaluation differential diagnosis', []],
  [/نزيف\s*هضمي|قيء\s*دموي|براز\s*أسود|melena|hematemesis|قرحة\s*معدة/i, 'acute upper gastrointestinal bleeding peptic ulcer emergency management', ['omeprazole', 'pantoprazole']],
  [/حمل\s*خارج\s*الرحم|ectopic|نزيف\s*مهبلي|التواء\s*مبيض|ovarian\s*torsion/i, 'ectopic pregnancy ovarian torsion acute pelvic pain emergency', []],
  [/سكتة\s*دماغية|جلطة\s*مخ|شلل\s*نصفي|stroke|تلعثم/i, 'acute ischemic stroke emergency evaluation CT head', []],
  [/هبوط\s*سكر|نقص\s*سكر|hypoglycemia/i, 'acute hypoglycemia emergency dextrose management', ['dextrose']],
  [/جلطة\s*ساق|تورم\s*ساق|dvt|جلطة\s*رئة|pulmonary\s*embolism/i, 'deep vein thrombosis pulmonary embolism Wells score anticoagulation', ['enoxaparin']],
  [/التهاب\s*سحائي|سحايا|meningitis/i, 'acute bacterial meningitis pediatric adult empiric antibiotic dexamethasone', ['ceftriaxone', 'vancomycin', 'dexamethasone']],
  [/شعيبات|bronchiolitis|rsv/i, 'acute bronchiolitis pediatric supportive care oxygen guideline', []],
  [/صفراء|يرقان|jaundice|hyperbilirubinemia/i, 'neonatal jaundice phototherapy hyperbilirubinemia AAP guideline', []],
  [/أنيميا|فقر\s*دم|anemia|فول|g6pd/i, 'iron deficiency anemia G6PD pediatric adult management', []],
  [/تسمم|سموم|كيروسين|كلور|بطارية|مبيد/i, 'acute pediatric poisoning kerosene corrosive button battery emergency', []],
  [/حرق|حروق|burn/i, 'acute burn emergency parkland formula fluid resuscitation', ['ringer']],
  [/فرط\s*بوتاسيوم|ارتفاع\s*بوتاسيوم|بوتاسيوم\s*عالي|hyperkalemia/i, 'acute hyperkalemia emergency calcium gluconate insulin salbutamol', ['calcium gluconate', 'insulin', 'salbutamol', 'furosemide']],
  [/هبوط\s*صوديوم|نقص\s*صوديوم|hyponatremia/i, 'severe hyponatremia hypertonic saline osmotic demyelination guideline', []],
  [/ارتشاح\s*رئو|وذمة\s*رئو|pulmonary\s*edema|فشل\s*قلب\s*حاد|decompensated\s*hf/i, 'acute cardiogenic pulmonary edema furosemide nitroglycerin NIV', ['furosemide', 'nitroglycerin']],
  [/سدة\s*رئوية|سده\s*رئويه|copd\b/i, 'acute COPD exacerbation oxygen target salbutamol ipratropium prednisolone', ['salbutamol', 'ipratropium', 'prednisolone', 'azithromycin']],
  [/تسرع\s*فوق\s*بطيني|svt\b|رفرفة\s*أذينية|رجفان\s*أذيني|atrial\s*fibrillation|\baf\b.*rvr/i, 'supraventricular tachycardia adenosine atrial fibrillation emergency rate control', ['adenosine', 'amiodarone', 'bisoprolol']],
  [/دوالي\s*مريء|variceal|غيبوبة\s*كبد|hepatic\s*encephalopathy|استسقاء|\bsbp\b/i, 'cirrhosis variceal upper GI bleeding hepatic encephalopathy SBP lactulose octreotide', ['omeprazole', 'ceftriaxone', 'lactulose', 'octreotide']],
  [/حبة\s*الغلة|قرص\s*الغلة|aluminum\s*phosphide|مبيد|organophosphate/i, 'organophosphate poisoning atropine pralidoxime aluminum phosphide emergency', ['atropine']],
  [/عقرب|ثعبان|لدغة\s*عقرب|لدغة\s*ثعبان|scorpion|snake/i, 'scorpion sting prazosin snake bite antivenom emergency management', []],
  [/التواء\s*خصية|testicular\s*torsion/i, 'acute testicular torsion emergency surgical exploration urology', []],
  [/نزيف\s*(?:ما\s*)?بعد\s*الولادة|pph\b|postpartum\s*hemorrhage/i, 'postpartum hemorrhage oxytocin misoprostol tranexamic acid WHO', ['oxytocin', 'misoprostol', 'tranexamic acid']],
  [/قيء\s*حمل|hyperemesis/i, 'hyperemesis gravidarum thiamine ondansetron metoclopramide management', ['ondansetron', 'metoclopramide', 'pyridoxine']],
  [/نزول\s*ماء\s*الجنين|pprom|prom\b|ولادة\s*مبكرة/i, 'preterm premature rupture of membranes PPROM corticosteroids antibiotics', ['dexamethasone', 'erythromycin', 'nifedipine']],
  [/نقرس|gout/i, 'acute gout flare colchicine NSAIDs prednisolone allopurinol', ['colchicine', 'prednisolone']],
  [/تيفود|typhoid|فيدال|widal|بروسيلا|brucell/i, 'enteric fever typhoid azithromycin ceftriaxone brucellosis doxycycline', ['azithromycin', 'ceftriaxone', 'doxycycline']],
  [/التهاب\s*جلد|خلوي|cellulitis|خراج|abscess|قدم\s*سكري|diabetic\s*foot/i, 'cellulitis skin abscess incision drainage diabetic foot infection IDSA', ['cephalexin', 'amoxicillin', 'clindamycin', 'ampicillin']],
  [/التهاب\s*كبد|نفروز|nephrotic|psgn|التهاب\s*كلى/i, 'pediatric nephrotic syndrome prednisolone post streptococcal glomerulonephritis', ['prednisolone']],
  [/انغلاف\s*أمعاء|intussusception|تضيق\s*بواب|pyloric\s*stenosis/i, 'pediatric intussusception air enema reduction pyloric stenosis', []],
  [/كاواساكي|kawasaki|حمى\s*روماتيزمية|rheumatic\s*fever/i, 'Kawasaki disease IVIG aspirin acute rheumatic fever Jones criteria benzathine penicillin', ['aspirin', 'penicillin']],
  [/جديري|varicella|حصبة|measles|قرمزية|scarlet\s*fever/i, 'varicella chickenpox measles vitamin A scarlet fever amoxicillin pediatric', ['paracetamol', 'amoxicillin', 'acyclovir']],
  [/ديدان|طفيليات|جيارديا|أميبا|enterobius|giardia|entamoeba|جرب|scabies/i, 'enterobius flubendazole giardia entamoeba metronidazole scabies permethrin', ['flubendazole', 'metronidazole', 'permethrin']],
  [/دوار|دوخة|vertigo|bppv|hints/i, 'acute vertigo BPPV HINTS exam posterior circulation stroke', ['betahistine', 'ondansetron']],
  [/شقيقة|صداع\s*نصفي|migraine|نزيف\s*تحت\s*العنكبوت|sah\b/i, 'acute migraine emergency treatment subarachnoid hemorrhage thunderclap headache', ['sumatriptan', 'metoclopramide', 'paracetamol']],
  [/عاصفة\s*درقية|thyroid\s*storm/i, 'thyroid storm propylthiouracil propranolol iodine hydrocortisone emergency', ['propranolol', 'hydrocortisone']],
  [/التهاب\s*مهبل|فطريات\s*مهبل|candidiasis|bv\b|pid\b|التهاب\s*حوض/i, 'vulvovaginal candidiasis bacterial vaginosis PID pregnancy treatment', ['clotrimazole', 'metronidazole', 'ceftriaxone']],
];

function regexFallbackPlan(combinedText) {
  const englishParts = [];
  const generics = new Set();

  for (const [re, eng, gens] of ARABIC_TO_ENG_MAP) {
    if (re.test(combinedText)) {
      englishParts.push(eng);
      for (const g of gens) generics.add(g);
    }
  }

  const explicitEng = (combinedText.match(/[A-Za-z][A-Za-z0-9-]{2,}/g) || []).filter(
    (w) => !/^(mg|kg|ml|iv|im|sc|po|the|and|for|with|in|to|of)$/i.test(w)
  );

  const matched = englishParts.length > 0 || explicitEng.length >= 2;
  const englishQuery =
    englishParts.length > 0
      ? Array.from(
          new Set(`${englishParts.slice(0, 2).join(' ')} ${explicitEng.slice(0, 3).join(' ')}`.split(/\s+/))
        )
          .slice(0, 6)
          .join(' ')
      : explicitEng.length > 0
        ? explicitEng.slice(0, 5).join(' ')
        : 'emergency clinical practice guideline';

  return {
    matched,
    englishQuery,
    drugGenerics: Array.from(generics).slice(0, 4),
    conditionKeywords: englishParts.slice(0, 3),
    clinicalIntent: 'general_qa',
  };
}

function extractJsonText(data) {
  const parts = data?.candidates?.[0]?.content?.parts || [];
  const nonThought = parts
    .filter((p) => p && !p.thought && typeof p.text === 'string')
    .map((p) => p.text)
    .join('');
  const raw =
    nonThought ||
    parts
      .filter((p) => p && typeof p.text === 'string')
      .map((p) => p.text)
      .join('');
  return raw.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
}

function escapeControlCharsInJsonStrings(input) {
  let out = '';
  let inString = false;
  let escaped = false;
  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    if (inString) {
      if (escaped) {
        out += ch;
        escaped = false;
        continue;
      }
      if (ch === '\\') {
        out += ch;
        escaped = true;
        continue;
      }
      if (ch === '"') {
        inString = false;
        out += ch;
        continue;
      }
      if (ch === '\n') {
        out += '\\n';
        continue;
      }
      if (ch === '\r') {
        out += '\\r';
        continue;
      }
      if (ch === '\t') {
        out += '\\t';
        continue;
      }
      out += ch;
    } else {
      if (ch === '"') inString = true;
      out += ch;
    }
  }
  return out;
}

function safeParseModelJson(rawText) {
  if (!rawText || typeof rawText !== 'string') return null;
  let cleaned = rawText
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();

  const firstBrace = cleaned.indexOf('{');
  const lastBrace = cleaned.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    cleaned = cleaned.slice(firstBrace, lastBrace + 1);
  }

  try {
    return JSON.parse(cleaned);
  } catch {
    let repaired = cleaned
      .replace(/,\s*([}\]])/g, '$1')
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '');
    try {
      return JSON.parse(repaired);
    } catch {
      repaired = escapeControlCharsInJsonStrings(repaired);
      try {
        return JSON.parse(repaired);
      } catch {
        return null;
      }
    }
  }
}

const ALLOWED_CORS_ORIGINS = new Set([
  'https://etmaen-pwa.vercel.app',
  'capacitor://localhost',
  'https://localhost',
  'http://localhost',
]);

function applyCorsHeaders(req, res, exposeHeaders) {
  const origin = typeof req.headers?.origin === 'string' ? req.headers.origin.trim() : '';
  const isAllowedOrigin =
    Boolean(origin) &&
    (ALLOWED_CORS_ORIGINS.has(origin) ||
      /^https:\/\/etmaen(?:-[a-z0-9-]+)?\.vercel\.app$/i.test(origin) ||
      /^https?:\/\/(?:localhost|127\.0\.0\.1)(?::\d+)?$/i.test(origin));

  if (isAllowedOrigin) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (exposeHeaders) {
    res.setHeader('Access-Control-Expose-Headers', exposeHeaders);
  }
  return !origin || isAllowedOrigin;
}

function remainingBudgetMs(deadlineMs, desiredMs) {
  if (!Number.isFinite(deadlineMs)) return desiredMs;
  const left = deadlineMs - Date.now();
  return left <= 0 ? 0 : Math.min(desiredMs, left);
}

async function callGeminiJson(
  model,
  apiKey,
  promptText,
  temperature,
  timeoutMs,
  responseSchema = null,
  imagePart = null,
  thinkingConfig = null
) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent`;

  const controller = new AbortController();
  let timeoutId;

  const generationConfig = {
    temperature,
    maxOutputTokens: 4096,
    responseMimeType: 'application/json',
  };
  if (responseSchema) {
    generationConfig.responseSchema = responseSchema;
  }
  if (thinkingConfig && typeof thinkingConfig === 'object') {
    generationConfig.thinkingConfig = thinkingConfig;
  }

  const parts = [{ text: promptText }];
  if (imagePart?.data && imagePart?.mimeType) {
    parts.push({
      inlineData: {
        mimeType: imagePart.mimeType,
        data: imagePart.data,
      },
    });
  }

  try {
    timeoutId = setTimeout(() => controller.abort(), timeoutMs);
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      signal: controller.signal,
      body: JSON.stringify({
        contents: [{ role: 'user', parts }],
        generationConfig,
      }),
    });

    if (!res.ok) {
      const errBody = await res.text().catch(() => '');
      return { ok: false, status: res.status, details: errBody };
    }

    const data = await res.json();
    const rawText = extractJsonText(data);
    if (!rawText) {
      return { ok: false, status: 502, details: 'Empty response text' };
    }

    const parsed = safeParseModelJson(rawText);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { ok: false, status: 502, details: 'Malformed JSON from model' };
    }

    return { ok: true, modelUsed: model, parsed };
  } catch (err) {
    if (err && err.name === 'AbortError') {
      return { ok: false, status: 504, details: `Timed out after ${timeoutMs}ms` };
    }
    return { ok: false, status: 502, details: err instanceof Error ? err.message : 'Fetch error' };
  } finally {
    clearTimeout(timeoutId);
  }
}

async function callGeminiText(model, apiKey, promptText, temperature = 0.6, timeoutMs = 8000) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent`;

  const controller = new AbortController();
  let timeoutId;

  try {
    timeoutId = setTimeout(() => controller.abort(), timeoutMs);
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      signal: controller.signal,
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: promptText }] }],
        generationConfig: {
          temperature,
          maxOutputTokens: 220,
          thinkingConfig: { thinkingBudget: 0 },
        },
      }),
    });

    if (!res.ok) {
      const errBody = await res.text().catch(() => '');
      return { ok: false, status: res.status, details: errBody };
    }

    const data = await res.json();
    const rawText = extractJsonText(data).replace(/^["'«»\s]+|["'«»\s]+$/g, '').trim();
    if (!rawText) {
      return { ok: false, status: 502, details: 'Empty Gemini text response' };
    }
    return { ok: true, modelUsed: model, text: rawText };
  } catch (err) {
    if (err && err.name === 'AbortError') {
      return { ok: false, status: 504, details: `Timed out after ${timeoutMs}ms` };
    }
    return { ok: false, status: 502, details: err instanceof Error ? err.message : 'Fetch error' };
  } finally {
    clearTimeout(timeoutId);
  }
}

function normalizeHistory(rawHistory) {
  if (!Array.isArray(rawHistory)) return [];
  const cleaned = [];
  for (const item of rawHistory.slice(-10)) {
    if (!item || (item.role !== 'user' && item.role !== 'assistant')) continue;
    if (item.role === 'assistant' && item.response_type === 'clarification_card') continue;
    const rawText = String(item.text || item.content || '').trim().slice(0, 1200);
    if (!rawText) continue;
    const { cleanText } = stripPHI(rawText);
    cleaned.push({
      role: item.role,
      text: cleanText.slice(0, 750),
      response_type:
        item.response_type === 'conversational' || item.response_type === 'clinical_case'
          ? item.response_type
          : undefined,
      router_mode:
        item.router_mode === 'CONVERSATIONAL' ||
        item.router_mode === 'NEW_CLINICAL_CASE' ||
        item.router_mode === 'FOLLOW_UP_SAME_CASE'
          ? item.router_mode
          : undefined,
    });
  }
  return cleaned;
}

const CLINICAL_DOMAIN_PATTERNS = [
  ['airway_resp', /كروب|خناق|croup|stridor|صرير|ربو|asthma|فاركولين|سعال|كحة|كحه|التهاب\s*رئوي|pneumonia|شعيبات|bronchiolitis|لسان\s*المزمار|epiglottitis|لوز|حلق|أذن\s*وسطى|اذن\s*وسطي|ضيق\s*نفس|نهجان/i],
  ['abdomen_flank', /جنب[هها]?|الجانب\s*الأيمن|الجانب\s*الأيسر|خاصرة|خاصره|بطن|زائدة|زايدة|زايده|appendic|مغص|حصوة|حصوه|حصوات|renal\s*colic|مرارة|مراره|بنكرياس|قرحة|قرحه|نزيف\s*هضمي|قيء\s*دموي|إسهال|اسهال|نزلة\s*معوية|نزله\s*معويه|إمساك|امساك|مسالك|تحليل\s*بول|uti\b|حرقان\s*بول/i],
  ['cardiac_chest', /ألم\s*صدر|الم\s*صدر|وجع\s*صدر|جلطة\s*قلب|فشل\s*قلب|القلب|acs\b|stemi|nstemi|ecg|ekg|رسم\s*قلب|خفقان|ذبحة|ذبحه|ضغط\s*(?:الدم|دم|عالي|مرتفع|منخفض|\d)|hypertens/i],
  ['neuro_seizure', /تشنج|صرع|seizure|epilep|سحايا|سحائي|meningit|صداع|شلل|سكتة|سكته|stroke|تلعثم|إغماء|اغماء|غيبوبة|غيبوبه/i],
  ['endocrine_dka', /dka\b|حماض\s*كيتوني|كيتوني|أسيتون|اسيتون|سكر\s*(?:عالي|واطي|منخفض|صائم|فاطر|عشوائي|\d)|هبوط\s*سكر|hypoglyc|غدة\s*درقية|غده\s*درقيه/i],
  ['allergy_anaph', /حساسية\s*مفرطة|صدمة\s*تحسسية|تأق|anaphylax|أرتيكاريا|ارتيكاريا|تورم\s*شفاه/i],
  ['obgyn_preg', /حمل\s*خارج\s*الرحم|ectopic|تسمم\s*حمل|preeclamps|eclamps|نزيف\s*مهبلي|ولادة|ولاده|مخاض|التواء\s*مبيض|إجهاض|اجهاض|حامل/i],
  ['poisoning', /تسمم|سموم|كيروسين|جاز|كلور|بطاس|بطارية|بطاريه|مبيد|غسيل\s*معدة/i],
  ['derm_skin', /طفح\s*جلدي|جديري|حصبة|حصبه|اكزيما|إكزيما|جرب|scabies|cellulitis|التهاب\s*جلد|خلو[يی]|دمل|خراج|حرق|حروق|burn/i],
  ['ortho_trauma', /كسر|كسور|خلع|التواء|جرح|غرز|خياطة|خياطه|مفصل|ركبة|ركبه|كتف|حادث|سقوط/i],
  ['heme_blood', /أنيميا|انيميا|فقر\s*دم|ثلاسيميا|فول|g6pd|صفائح|صفيحات|هيموجلوبين|نزيف|itp\b|dvt\b|جلطة\s*ساق/i],
  ['eye_ent', /العين|عين[هها]|رمد|احمرار\s*العين|جفن|أذن|اذن|أنف|انف|رعاف|نزيف\s*أنف|جيوب\s*أنفية/i],
];

function classifyClinicalDomains(text) {
  const s = String(text || '');
  const found = new Set();
  for (const [domain, re] of CLINICAL_DOMAIN_PATTERNS) {
    if (re.test(s)) found.add(domain);
  }
  return found;
}

function isExplicitFollowUpPhrase(text) {
  const q = String(text || '').trim();
  if (!q) return false;
  // Explicit chip replies or short clinical refinements for the SAME patient
  if (
    /^(?:وزن\s*(?:الطفل|المريض)|عمر\s*(?:الطفل|المريض)|السن|المريضة\s*حامل|المريضة\s*مرضعة|وظائف\s*الكلى|يوجد\s*حساسية|في\s*حساسية|لا\s*يوجد\s*حساسية|مدة\s*|قياس\s*|نسبة\s*الأكسجين|الحرارة|الضغط|السكر|الجرعة|كام\s*سم|كم\s*سم|البديل|إيه\s*البديل|ايه\s*البديل|طب\s*لو|طيب\s*لو|لو\s*عنده|لو\s*عندها|لو\s*حامل|لو\s*مرضع|لو\s*في\s*قيء|لو\s*بيرجع|وماذا\s*عن|وإيه\s*عن|بدون\s*حرارة|مفيش\s*حرارة|معندوش\s*حساسية)/i.test(
      q
    )
  ) {
    return true;
  }
  // Very short replies (< 45 chars) that do NOT introduce a new patient
  if (
    q.length <= 45 &&
    !/(?:عيان|مريض|مريضة|حالة|شاب|شابة|راجل|واحد|واحدة|ست|سيدة)\s+(?:جي|جاي|جالي|جايلي|بيشتكي|بتشتكي|عنده|عندها|داخل|داخلة)/i.test(
      q
    ) &&
    /^(?:\d+|حامل|مرضع|نعم|لا|أيوة|ايوه|لأ|طبيعي|طبيعية|مرتفع|منخفض|عنده\s*\d+|عندها\s*\d+|وزنه|وزنها|عمره|عمرها|سنه|سنها|أقل\s*من|أكتر\s*من|أكثر\s*من)/i.test(
      q
    )
  ) {
    return true;
  }
  return false;
}

function filterClinicalHistoryOnly(history) {
  if (!Array.isArray(history) || history.length === 0) return [];
  const out = [];
  for (let i = 0; i < history.length; i++) {
    const item = history[i];
    if (item.role === 'assistant') {
      if (item.response_type === 'conversational' || item.router_mode === 'CONVERSATIONAL') {
        // Also drop the immediately preceding conversational user turn if present
        if (out.length > 0 && out[out.length - 1].role === 'user') {
          out.pop();
        }
        continue;
      }
      out.push(item);
      continue;
    }
    // User turn: skip if it is clearly a greeting/casual message without clinical content
    if (isConversationalChitchat(item.text, false).isConversational) {
      continue;
    }
    out.push(item);
  }
  return out;
}

function detectNewCaseDeterministic(cleanQuestion, history) {
  const clinicalHistory = filterClinicalHistoryOnly(history);
  if (clinicalHistory.length === 0) return true;
  const q = String(cleanQuestion || '').trim();
  if (!q) return false;

  // Never misclassify clear parameter/chip follow-ups as a new case
  if (isExplicitFollowUpPhrase(q)) return false;

  // Explicit same-patient continuation cues
  if (/نفس\s*(?:المريض|الطفل|الحالة|العيان)|وكمان\s*(?:عنده|عندها|بيشتكي)|معاه\s*كمان|معاها\s*كمان|بالنسبة\s*للحالة/i.test(q)) {
    return false;
  }

  // 1) Explicit new patient presentation in Arabic ER phrasing ("عيان جي بيشتكي...", "مريض جاي...", "حالة جديدة...")
  const introducesNewPatient =
    /(?:^|\s)(?:عيان|مريض|مريضة|حالة|شاب|شابة|راجل|رجل|واحد|واحدة|ست|سيدة|مسن|مُسن|طفل\s*تاني|حالة\s*تانية|مريض\s*تاني|مريض\s*جديد|حالة\s*جديدة)\s*(?:جي|جاي|جالي|جايلي|بيشتكي|بتشتكي|عنده|عندها|داخل|داخلة|في\s*الاستقبال|بـ|بي)/i.test(
      q
    );
  if (introducesNewPatient) {
    return true;
  }

  const lastUserTurn = [...clinicalHistory].reverse().find((h) => h.role === 'user');
  if (lastUserTurn) {
    const currDomains = classifyClinicalDomains(q);
    const prevDomains = classifyClinicalDomains(lastUserTurn.text);

    // 2) Different patient age or weight paired with a full clinical case presentation (e.g. new child 6yo 20kg vs old 2yo 12kg)
    const currParams = extractPatientParamsFromText(q, {});
    const prevParams = extractPatientParamsFromText(lastUserTurn.text, {});
    const mentionsPatientWord = /(?:^|\s)(?:طفل|طفلة|رضيع|وليد|مريض|مريضة|عيان|سيدة|شاب|حالة)(?=\s|$|[!؟?.,،])/i.test(q);
    const ageChangedSignificantly =
      currParams.ageMonths !== null &&
      prevParams.ageMonths !== null &&
      Math.abs(currParams.ageMonths - prevParams.ageMonths) >= 6;
    const weightChangedWithCase =
      currParams.weightKg !== null &&
      prevParams.weightKg !== null &&
      Math.abs(currParams.weightKg - prevParams.weightKg) >= 2 &&
      mentionsPatientWord &&
      currDomains.size > 0;
    if ((ageChangedSignificantly && (mentionsPatientWord || currDomains.size > 0)) || weightChangedWithCase) {
      return true;
    }

    // 3) Disjoint clinical organ-system domain compared to the most recent clinical user message
    if (currDomains.size > 0 && prevDomains.size > 0) {
      const hasOverlap = Array.from(currDomains).some((d) => prevDomains.has(d));
      if (!hasOverlap) {
        return true;
      }
    }
  }

  return false;
}

/**
 * Slices session history to ONLY the messages belonging to the current active clinical case
 * (starting strictly from the most recent NEW_CLINICAL_CASE boundary onward, skipping all CONVERSATIONAL turns).
 */
export function extractActiveCaseMessages(history) {
  const clinicalHistory = filterClinicalHistoryOnly(history);
  if (clinicalHistory.length === 0) return [];

  let startIdx = 0;
  for (let i = clinicalHistory.length - 1; i >= 0; i--) {
    const item = clinicalHistory[i];
    // Stored explicit router_mode on assistant reply marks the exact preceding user turn(s) as the NEW_CLINICAL_CASE start
    if (item.role === 'assistant' && item.router_mode === 'NEW_CLINICAL_CASE') {
      startIdx = i;
      while (startIdx > 0 && clinicalHistory[startIdx - 1].role === 'user') {
        startIdx--;
      }
      break;
    }
    if (item.role === 'user' && i >= 1) {
      const prior = clinicalHistory.slice(0, i);
      if (detectNewCaseDeterministic(item.text, prior)) {
        startIdx = i;
        break;
      }
    }
  }
  return clinicalHistory.slice(startIdx).slice(-6);
}

function mergeEpisodePatientParams(currentParams, episodeBackfillParams, plannerOverrides = {}, currentText = '') {
  const ov = plannerOverrides || {};
  const currNorm = normalizeArabicLite(currentText);
  const explicitlyNotPregnant = /(?:غير\s*حامل|مش\s*حامل|ليست\s*حامل|لا\s*يوجد\s*حمل|مفيش\s*حمل|not\s*pregnant|non-?pregnant)/i.test(currNorm);
  const explicitlyNotLactating = /(?:غير\s*مرضع|مش\s*مرضع|مش\s*بترضع|لا\s*ترضع|not\s*(?:lactating|breastfeeding))/i.test(currNorm);
  const explicitlyNormalRenal = /(?:الكلي\s*طبيعي|وظائف\s*الكلي\s*طبيعي|بدون\s*قصور\s*كلوي|لا\s*يوجد\s*قصور\s*كلوي|مفيش\s*فشل\s*كلوي|normal\s*(?:renal|kidney))/i.test(currNorm);

  const weightKg =
    currentParams.weightKg ??
    (typeof ov.weightKg === 'number' && ov.weightKg > 0 && ov.weightKg <= 250 ? ov.weightKg : null) ??
    episodeBackfillParams?.weightKg ??
    null;

  const ageMonths =
    currentParams.ageMonths ??
    (typeof ov.ageMonths === 'number' && ov.ageMonths >= 0 && ov.ageMonths <= 1440 ? ov.ageMonths : null) ??
    episodeBackfillParams?.ageMonths ??
    null;

  const isNeonate =
    currentParams.isNeonate ||
    Boolean(ov.isNeonate) ||
    (ageMonths !== null && ageMonths < 1) ||
    (currentParams.ageMonths === null && Boolean(episodeBackfillParams?.isNeonate));

  const isInfantUnder6m = ageMonths !== null ? ageMonths < 6 : Boolean(currentParams.isInfantUnder6m || episodeBackfillParams?.isInfantUnder6m);

  const isPediatric =
    ageMonths !== null
      ? ageMonths < 216
      : Boolean(currentParams.isPediatric || isNeonate || episodeBackfillParams?.isPediatric);

  return {
    weightKg,
    ageMonths,
    ageDays: currentParams.ageDays ?? episodeBackfillParams?.ageDays ?? null,
    isNeonate,
    isInfantUnder6m,
    isPediatric,
    isPregnant: explicitlyNotPregnant
      ? false
      : currentParams.isPregnant || Boolean(ov.isPregnant) || Boolean(episodeBackfillParams?.isPregnant),
    isLactating: explicitlyNotLactating
      ? false
      : currentParams.isLactating || Boolean(ov.isLactating) || Boolean(episodeBackfillParams?.isLactating),
    hasRenalImpairment: explicitlyNormalRenal
      ? false
      : currentParams.hasRenalImpairment ||
        Boolean(ov.hasRenalImpairment) ||
        Boolean(episodeBackfillParams?.hasRenalImpairment),
    sex: currentParams.sex === 'female' ? 'female' : episodeBackfillParams?.sex || currentParams.sex,
    serumNa: currentParams.serumNa ?? episodeBackfillParams?.serumNa ?? null,
    serumK: currentParams.serumK ?? episodeBackfillParams?.serumK ?? null,
    serumCl: currentParams.serumCl ?? episodeBackfillParams?.serumCl ?? null,
    serumHco3: currentParams.serumHco3 ?? episodeBackfillParams?.serumHco3 ?? null,
    rbs: currentParams.rbs ?? episodeBackfillParams?.rbs ?? null,
    serumCr: currentParams.serumCr ?? episodeBackfillParams?.serumCr ?? null,
    serumCa: currentParams.serumCa ?? episodeBackfillParams?.serumCa ?? null,
    serumAlbumin: currentParams.serumAlbumin ?? episodeBackfillParams?.serumAlbumin ?? null,
    burnTbsa: currentParams.burnTbsa ?? episodeBackfillParams?.burnTbsa ?? null,
    explicitMgPerKg: currentParams.explicitMgPerKg ?? episodeBackfillParams?.explicitMgPerKg ?? null,
    explicitConcMgPerMl: currentParams.explicitConcMgPerMl ?? episodeBackfillParams?.explicitConcMgPerMl ?? null,
  };
}

function hasGarbledArabicLatinGlue(parsed) {
  if (!parsed || typeof parsed !== 'object') return false;
  const texts = [
    parsed.title,
    parsed.directAnswer,
    parsed.clinicalPearl,
    ...(Array.isArray(parsed.red_flags) ? parsed.red_flags : []),
    ...(Array.isArray(parsed.summary_points)
      ? parsed.summary_points.flatMap((p) => [p?.heading, p?.text, p?.why_detail])
      : []),
  ]
    .filter((t) => typeof t === 'string' && t.length > 0)
    .join(' ');
  // Detects corrupted Arabic-prefix + lowercase English verb glue such as "تresping" or "بrespond"
  return /(?:^|\s)[\u0600-\u06FF]{1,3}[a-z]{3,}/.test(texts);
}

function normalizeArabicLite(text) {
  return String(text || '')
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/\s+/g, ' ')
    .trim();
}

const MEDICAL_SIGNAL_RE =
  /جرع|دواء|ادوي|علاج|روشت|مضاد|مسكن|تحليل|تحاليل|سونار|اشع|رسم\s*قلب|ضغط\s*(?:الدم|دم|عالي|مرتفع|منخفض|واطي|\d)|ضغط[هها](?:\s|$)|سكر[هها](?:\s|$)|سكر\s*(?:عالي|واطي|منخفض|صائم|فاطر|عشوائي|دم|\d)|السكري|حراره|سخوني|سخن\s*(?:\d|جدا|اوي)|(?:^|\s)(?:الم|الام|وجع|مغص)(?:\s|$)|قيء|ترجيع|بيرجع|بترجع|اسهال|امساك|كحه|سعال|ضيق\s*نفس|نهجان|صفير|صرير|حامل|تسمم\s*حمل|حمل\s*(?:خارج|في\s*الشهر|بالشهر|اسبوع)|رضاع|مرضع|رضيع|وليد|حديث\s*الولاده|(?:^|\s)(?:طفل|طفله|اطفال)(?:\s|$)|\d+\s*(?:كيلو|كجم|مجم|مل|سم|سنه|سنوات|شهور|اشهر|ايام|يوم)(?:\s|$)|زائده|زايده|كروب|خناق|ربو|تشنج|صرع|حساسيه|تاق|التهاب|عدوي|صديد|تورم|نزيف|طفح|دوخه|اغماء|غيبوبه|(?:^|\s)(?:مريض|مريضه|عيان|عيانه|حاله)(?:\s|$)|تشخيص|تقييم|اعراض|علامات|عمليات|استئصال|جراحه|نبض|اكسجين|بوتاسيوم|صوديوم|كرياتينين|هيموجلوبين|صفيحات|صفائح|تحليل\s*بول|مسالك|لوز|حلق|اذن|رئه|(?:الم|وجع)\s*صدر|القلب|فشل\s*قلب|جلطه|ذبحه|خفقان|كلي|كلوي|كبد|بطن|جنب[هها]|خاصره|تسمم|حروق|كسر|جرح|غرز|خياطه|قسطره|انيميا|فقر\s*دم|صفراء|يرقان|سحايا|سحائي|شعيبات|مراره|بنكرياس|قرحه|براز|ورم|شراب|امبول|فيال|اقراص|كبسول|لبوس|محلول|محاليل|كانيولا|نيبولايزر|فاركولين|سيتال|بروفين|اوجمنتين|سيفترياكسون|ديكساميثازون|ادرينالين|انسولين|تطعيم|لقاح|\b(?:mg|ml|mcg|kg|iv|im|sc|po|ecg|ekg|cbc|abg|rbs|dka|uti|croup|asthma|appendic|sepsis|antibiotic|dose|dosing|drug|pain|fever|bp|hr|rr|spo2|ct|us|mri|rx|stridor|wheeze|cellulitis|pneumonia|meningitis|anaphylaxis|preeclampsia|eclampsia|ectopic|jaundice|anemia|g6pd|insulin|epinephrine|adrenaline|dexamethasone|ceftriaxone|metronidazole|amoxicillin|paracetamol|ibuprofen|salbutamol|labetalol|methyldopa)\b/i;

const CONVERSATIONAL_FAST_RE =
  /(?:^|\s)(?:ازيك|ازيّك|اخبارك|ايه\s*الاخبار|اي\s*الاخبار|عامل\s*ايه|عامل\s*اي|عامله\s*ايه|عامله\s*اي|كيف\s*حالك|شو\s*اخبارك|انا\s*بحبك|بحبك|احبك|بعشقك|بموت\s*فيك|وحشتني|يا\s*قلبي|حبيب\s*قلبي|قلبي|يا\s*روحي|حبيبي|حبيبتي|يا\s*غالي|يا\s*عمده|يا\s*ريس|يا\s*بطل|يا\s*كبير|يا\s*صاحبي|يا\s*زميلي|يا\s*باشا|يا\s*برنس|يا\s*نجم|يا\s*معلم|يا\s*هندسه|يا\s*وحش|يا\s*سيدي|يا\s*عم|انت\s*جامد|انت\s*عسل|انت\s*حلو|انت\s*رائع|انت\s*شاطر|انت\s*احلي|انت\s*عظيم|انت\s*قمر|انت\s*اسطوره|ربنا\s*يخليك|الله\s*يخليك|الله\s*يكرمك|الله\s*يباركلك|تسلم\s*ايدك|كفو|شطور|السلام\s*عليكم|وعليكم\s*السلام|اهلا|اهلاً|مرحبا|مرحباً|صباح\s*(?:الخير|الفل|النور|العسل|الورد)|مساء\s*(?:الخير|الفل|النور|العسل|الورد)|تصبح\s*علي\s*خير|صباحو|مسائو|هاي|هلو|الو|باي|مع\s*السلامه|سلام|شكرا|شكراً|متشكر|تسلم|يعطيك\s*العافيه|جزاك\s*الله|العفو|تمام|ماشي|فل|اشطه|قشطه|حلو\s*اوي|ممتاز|جامد|عاش|برافو|انت\s*مين|مين\s*انت|عرفني\s*بنفسك|اسمك\s*ايه|اسمك\s*اي|بتعمل\s*ايه|تقدر\s*تعمل\s*ايه|تساعدني\s*في\s*ايه|قولي\s*نكته|احكيلي\s*نكته|نكته|زهقان|مخنوق|تعبان|مبسوط|فرحان|شيفت\s*تقيل|بهزر|هزار|دردشه|اتكلم\s*معايا|hello|hi|hey|thanks|thank\s*you|how\s*are\s*you|good\s*morning|good\s*afternoon|good\s*evening|good\s*night|who\s*are\s*you|what\s*can\s*you\s*do|love\s*you|i\s*love\s*you|miss\s*you|bye|awesome|great|amazing|appreciate\s*it|cheers|ok|okay)(?:\s|[!؟?.,،❤️♥️😍🥰😘👍🔥]|$)/i;

// Casual non-case medical/internship chat (study advice, shift stress, career/rotation tips without a patient case)
const CASUAL_INTERN_CHAT_RE =
  /(?:نظم|تنظيم|اذاكر|مذاكره|نصيحه|نصايح|نصائح|ازاي\s*اتعامل\s*مع\s*(?:الضغط|التوتر|الشيفت|النبطشيه|النايب)|اصعب\s*راوند|احسن\s*مصدر|اول\s*اسبوع\s*في\s*راوند|اول\s*شيفت|اتكلم\s*معايا|دردشه|امتياز\s*مصر|سنه\s*الامتياز|نبطشيه)/i;

const PATIENT_CASE_CUE_RE =
  /(?:عيان|مريض|مريضه|طفل|طفله|رضيع|وليد|حامل|جرعه|جرعات|كيلو|كجم|مجم|(?:مل|سم)(?=\s|$|[!؟?.,،])|اعراض|علامات|تشخيص|مضاد|مسكن|تحليل|رسم\s*قلب|سونار|ضغط[هها]?\s*\d|سكر[هها]?\s*\d|حراره\s*\d)/i;

function isConversationalChitchat(cleanQuestion, hasImage) {
  if (hasImage) return { isConversational: false, kind: null };
  const raw = String(cleanQuestion || '').trim();
  if (!raw || raw.length > 240) return { isConversational: false, kind: null };
  const norm = normalizeArabicLite(raw);

  // 1) Pure greeting / affection / playful banter / thanks / identity (zero medical/clinical signals)
  if (!MEDICAL_SIGNAL_RE.test(norm) && classifyClinicalDomains(raw).size === 0 && CONVERSATIONAL_FAST_RE.test(norm)) {
    return { isConversational: true, kind: 'conversational' };
  }

  // 2) Casual internship / study / shift-life chat that does NOT describe a patient case or request drug dosing
  if (CASUAL_INTERN_CHAT_RE.test(norm) && !PATIENT_CASE_CUE_RE.test(norm) && classifyClinicalDomains(raw).size === 0) {
    return { isConversational: true, kind: 'casual_medical_chat' };
  }

  return { isConversational: false, kind: null };
}

/**
 * Strict Top-Level CONVERSATIONAL vs CLINICAL Classifier run at the VERY TOP of /api/ask
 * BEFORE RAG, BEFORE Egyptian drug/price lookup, BEFORE dose calculator, and BEFORE clinical history injection.
 * Uses 0ms deterministic fast-paths for clear conversational or clear clinical messages,
 * and an ultra-fast binary LLM gate for any unrecognized message without medical signals so
 * NO casual remark ("انا بحبك", "الجو عامل ايه", "احكيلي نكتة") can EVER leak into clinical RAG.
 */
export async function classifyTopLevelIntent({
  cleanQuestion,
  hasImage = false,
  hasClinicalHistory = false,
  museApiKey = '',
  geminiApiKey = '',
}) {
  if (hasImage) return { intent: 'CLINICAL', reason: 'image_attached' };
  const raw = String(cleanQuestion || '').trim();
  const norm = normalizeArabicLite(raw);

  // 1) 0ms Deterministic CONVERSATIONAL fast-path (zero medical signals)
  const fastConv = isConversationalChitchat(raw, false);
  if (fastConv.isConversational) {
    return { intent: 'CONVERSATIONAL', reason: `fast_${fastConv.kind}` };
  }

  // 2) 0ms Deterministic CLINICAL fast-path (explicit medical signal, clinical domain, or known drug/condition)
  if (
    MEDICAL_SIGNAL_RE.test(norm) ||
    classifyClinicalDomains(raw).size > 0 ||
    regexFallbackPlan(raw).matched
  ) {
    return { intent: 'CLINICAL', reason: 'medical_signal' };
  }

  // 3) Explicit short clinical follow-up parameter (e.g., "وزنه 14", "أيوة", "أقل من 48 ساعة") ONLY when clinical history exists
  if (hasClinicalHistory && isExplicitFollowUpPhrase(raw)) {
    return { intent: 'CLINICAL', reason: 'explicit_clinical_followup' };
  }

  // 4) Ambiguous message with ZERO medical signals -> Fast binary LLM gate (looks ONLY at latest message, zero prior case bleed!)
  const gatePrompt = `Classify this user message into ONLY one category:
- "CONVERSATIONAL": greetings, affection/compliments (e.g. "انا بحبك", "يا قلبي"), jokes, small talk, personal remarks, thanks, venting, identity questions, or non-medical chat.
- "CLINICAL": a medical question, patient symptoms/case, drug/dose/lab/ECG question, disease/procedure question, or clinical patient data (weight, age, vitals, pregnancy, allergies, symptom duration).

Message: "${raw}"
Return ONLY valid JSON: {"intent":"CONVERSATIONAL"} or {"intent":"CLINICAL"}`;

  let gateRes = { ok: false, parsed: null };
  if (museApiKey) {
    gateRes = await callMuseEmberJson({
      apiKey: museApiKey,
      model: PRIMARY_MUSE_MODEL,
      userPrompt: gatePrompt,
      temperature: 0.0,
      maxTokens: 80,
      reasoningEffort: 'minimal',
      timeoutMs: 5500,
    });
  }
  if ((!gateRes.ok || !gateRes.parsed) && geminiApiKey) {
    gateRes = await callGeminiJson(PLANNER_MODEL, geminiApiKey, gatePrompt, 0.0, 5500, null, null, {
      thinkingBudget: 0,
    });
  }

  const label = String(gateRes.parsed?.intent || '').trim().toUpperCase();
  if (label === 'CLINICAL') {
    return { intent: 'CLINICAL', reason: 'llm_gate_clinical' };
  }
  // Safe default for zero-medical-signal text: CONVERSATIONAL (never leak clinical RAG / OB-GYN drugs onto small talk!)
  return { intent: 'CONVERSATIONAL', reason: label === 'CONVERSATIONAL' ? 'llm_gate_conversational' : 'zero_signal_default_conversational' };
}

/**
 * Deterministic 3-way intent & case-boundary router (used for unit tests and clinical case-boundary isolation).
 * Returns one of: 'CONVERSATIONAL' | 'NEW_CLINICAL_CASE' | 'FOLLOW_UP_SAME_CASE' + strictly isolated active_case_messages.
 */
export function routeIntentAndCaseBoundary({ cleanQuestion, history = [], hasImage = false }) {
  const chitchat = isConversationalChitchat(cleanQuestion, hasImage);
  if (chitchat.isConversational) {
    return {
      mode: 'CONVERSATIONAL',
      conversationalKind: chitchat.kind,
      active_case_messages: [],
    };
  }

  const clinicalHistory = filterClinicalHistoryOnly(history);
  if (clinicalHistory.length === 0 || detectNewCaseDeterministic(cleanQuestion, clinicalHistory)) {
    return {
      mode: 'NEW_CLINICAL_CASE',
      conversationalKind: null,
      active_case_messages: [{ role: 'user', text: cleanQuestion }],
    };
  }

  const priorActiveEpisode = extractActiveCaseMessages(clinicalHistory);
  return {
    mode: 'FOLLOW_UP_SAME_CASE',
    conversationalKind: null,
    active_case_messages: [...priorActiveEpisode, { role: 'user', text: cleanQuestion }],
  };
}

function getFallbackConversationalText(cleanQuestion, language = 'ar') {
  const norm = normalizeArabicLite(cleanQuestion);
  if (language === 'en') {
    if (/love\s*you|miss\s*you|awesome|great|amazing|بحبك|احبك|انت\s*جامد|انت\s*رائع/i.test(norm)) {
      return 'Thank you so much, Doctor! I always have your back on every shift and clinical question.';
    }
    if (/thank|thanks|appreciate|cheers|شكرا|متشكر|تسلم|جزاك/i.test(norm)) {
      return 'You’re very welcome, Doctor! Let me know whenever you want to walk through another case or dose.';
    }
    if (/who\s*are\s*you|what\s*can\s*you\s*do|your\s*name|انت\s*مين|عرفني|اسمك/i.test(norm)) {
      return 'I’m your clinical AI companion in Etmaen — ready to help with ER cases, dosing calculations, and lab/ECG interpretation. What’s on your shift today?';
    }
    if (/good\s*morning|morning|صباح/i.test(norm)) {
      return 'Good morning, Doctor! Wishing you a calm, smooth shift today.';
    }
    if (/good\s*evening|good\s*afternoon|evening|مساء/i.test(norm)) {
      return 'Good evening, Doctor! Wishing you a steady shift — let me know how I can help.';
    }
    if (/tired|exhausted|stressed|rough\s*shift|زهقان|مخنوق|تعبان|شيفت\s*تقيل/i.test(norm)) {
      return 'Hang in there, Doctor — take a slow breath, grab a sip of water, and lean on me whenever you need a quick hand.';
    }
    if (/^(?:ok|okay|got\s*it|cool|nice|تمام|ماشي)(?=\s|$|[!؟?.,،])/i.test(norm)) {
      return 'Sounds good, Doctor — I’m right here whenever you need me.';
    }
    return 'Hey Doctor! Doing great and ready to help — let me know if you have a case, dose, or question to review.';
  }
  if (/بحبك|احبك|بعشقك|بموت\s*فيك|وحشتني|يا\s*قلبي|حبيب\s*قلبي|حبيبي|انت\s*عسل|انت\s*جامد|انت\s*احلي|انت\s*رائع/i.test(norm)) {
    return 'ربنا يخليك يا دكتور، كلامك الجميل ده يفرّح بجد! أنا دايماً في ضهرك في أي شيفت أو سؤال طبي تحتاجه.';
  }
  if (/شكرا|متشكر|تسلم|جزاك|يعطيك|عاش|برافو|ممتاز/i.test(norm)) {
    return 'العفو يا دكتور، تحت أمرك في أي وقت! قولي لو في أي حالة أو سؤال تاني تحب نراجعه سوا.';
  }
  if (/انت\s*مين|مين\s*انت|عرفني|اسمك|تقدر\s*تعمل|بتعمل\s*ايه|تساعدني/i.test(norm)) {
    return 'أنا مساعدك الذكي في تطبيق «اطمئن» — موجود أساعدك في حالات الاستقبال والجرعات وقراءة التحاليل بسرعة ووضوح. معاك إيه النهاردة؟';
  }
  if (/صباح/i.test(norm)) {
    return 'صباح الفل والنشاط يا دكتور! ربنا يجعل يومك وشيفتك خفاف النهاردة.';
  }
  if (/مساء/i.test(norm)) {
    return 'مساء النور يا دكتور! منوّر، ربنا يعينك على الشيفت وقولي لو محتاج أي مساعدة.';
  }
  if (/السلام\s*عليكم/i.test(norm)) {
    return 'وعليكم السلام ورحمة الله يا دكتور! أهلاً بيك، قولي أقدر أساعدك في إيه النهاردة؟';
  }
  if (/زهقان|مخنوق|تعبان|شيفت\s*تقيل/i.test(norm)) {
    return 'ربنا يقوّيك يا دكتور ويعينك على تعب الشيفت، خد نفس عميق وربنا يعدّيها على خير وأنا معاك في أي حاجة تحتاجها.';
  }
  if (/^(?:تمام|ماشي|فل|اشطه|قشطه|اوكي|ok|okay)(?=\s|$|[!؟?.,،])/i.test(norm)) {
    return 'تمام يا دكتور، أنا جاهز معاك في أي وقت تحتاجني فيه.';
  }
  return 'أهلاً يا دكتور! الحمد لله بخير وزي الفل، ربنا يعينك على يومك وقولي لو في أي سؤال أو حالة حابب نراجعها سوا.';
}

async function buildConversationalChatResponse({
  museApiKey,
  geminiApiKey,
  cleanQuestion,
  language = 'ar',
}) {
  const isEn = language === 'en';
  const systemPrompt = isEn
    ? 'You are a warm, witty, concise AI companion in the "Etmaen" app for medical interns and doctors in Egypt. Reply naturally in friendly, clear English (1 to 2 short sentences of plain text only). NEVER mention any clinical specialty, drugs, dosages, numbered lists, red flags, or JSON.'
    : 'أنت مساعد ذكي وودود وخفيف الظل في تطبيق «اطمئن» للأطباء في مصر. رد برد طبيعي، دافئ، ومختصر جداً بالعامية المصرية المهذبة (جملة إلى جملتين فقط كنص عادي مباشر). ممنوع تماماً ذكر أي تخصص طبي (لا نساء وتوليد ولا أطفال ولا جراحة)، وممنوع ذكر أي أدوية أو جرعات أو قوائم مرقمة أو علامات خطرة أو JSON.';
  const userPrompt = isEn
    ? `User message: "${cleanQuestion}"\nWrite ONLY the natural direct reply in English (1 to 2 short sentences):`
    : `رسالة المستخدم: "${cleanQuestion}"\nاكتب الرد الطبيعي المباشر فقط (جملة أو جملتين):`;

  let res = { ok: false, text: '', modelUsed: '' };
  if (museApiKey) {
    res = await callMuseEmberText({
      apiKey: museApiKey,
      model: PRIMARY_MUSE_MODEL,
      systemPrompt,
      userPrompt,
      temperature: 0.6,
      maxTokens: 200,
      reasoningEffort: 'minimal',
      timeoutMs: 8000,
    });
  }
  if (!res.ok && geminiApiKey) {
    res = await callGeminiText(
      'gemini-3.6-flash',
      geminiApiKey,
      `${systemPrompt}\n\n${userPrompt}`,
      0.6,
      7000
    );
  }
  if (!res.ok && geminiApiKey) {
    res = await callGeminiText(
      'gemini-3.5-flash',
      geminiApiKey,
      `${systemPrompt}\n\n${userPrompt}`,
      0.6,
      7000
    );
  }

  const rawReply =
    res.ok && typeof res.text === 'string' && res.text.trim().length >= 4
      ? res.text
          .replace(/^```[\s\S]*?\n|```$/g, '')
          .replace(/^[#*\-•]+\s+/gm, '')
          .trim()
      : '';

  // Extra guard: if LLM ever returns malformed JSON-like output, fall back cleanly
  const replyText =
    rawReply && !rawReply.startsWith('{') && !rawReply.startsWith('[')
      ? rawReply
      : getFallbackConversationalText(cleanQuestion, language);

  const modelUsed =
    rawReply && !rawReply.startsWith('{')
      ? `${res.modelUsed || PRIMARY_MUSE_MODEL}:conversational`
      : 'conversational-fallback';

  return {
    modelUsed,
    payload: {
      id: `qa-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      response_type: 'conversational',
      router_mode: 'CONVERSATIONAL',
      text: replyText,
      question: cleanQuestion,
      createdAt: new Date().toISOString(),
    },
  };
}

function countArabicCharsInObj(obj) {
  const str = typeof obj === 'string' ? obj : JSON.stringify(obj || '');
  const matches = str.match(/[\u0600-\u06FF]/g);
  return matches ? matches.length : 0;
}

async function translateClarificationCardToEn({
  intro,
  questions,
  museApiKey,
  geminiApiKey,
  remainingMs = 5000,
}) {
  if (countArabicCharsInObj({ intro, questions }) === 0) {
    return { intro, questions };
  }
  const budget = Math.min(remainingMs, 5500);
  if (budget < 2000) return { intro, questions };

  const prompt = `Translate this medical triage clarification card from Arabic into crisp hospital-grade English.
STRICT RULES:
- Keep EVERY question "id" and "type" IDENTICAL.
- Translate ONLY "intro", each question's "label", "input_placeholder" (if present), and "options" strings into concise medical English.
- Keep all numeric units (kg, years, months, %, mmHg, SpO2) exact.
- Return ONLY valid JSON with the exact same structure: {"intro":"...","questions":[...]}.

Input JSON:
${JSON.stringify({ intro, questions })}`;

  let res = { ok: false, parsed: null };
  if (museApiKey) {
    res = await callMuseEmberJson({
      apiKey: museApiKey,
      model: PRIMARY_MUSE_MODEL,
      userPrompt: prompt,
      temperature: 0.1,
      maxTokens: 700,
      reasoningEffort: 'minimal',
      timeoutMs: budget,
    });
  }
  if ((!res.ok || !res.parsed) && geminiApiKey) {
    res = await callGeminiJson(PLANNER_MODEL, geminiApiKey, prompt, 0.1, budget, null, null, {
      thinkingBudget: 0,
    });
  }

  if (
    res.ok &&
    res.parsed &&
    Array.isArray(res.parsed.questions) &&
    res.parsed.questions.length === questions.length
  ) {
    const mergedQuestions = questions.map((orig, idx) => {
      const tr = res.parsed.questions[idx] || {};
      return {
        ...orig,
        label: typeof tr.label === 'string' && tr.label.trim() ? tr.label.trim() : orig.label,
        input_placeholder:
          orig.input_placeholder && typeof tr.input_placeholder === 'string' && tr.input_placeholder.trim()
            ? tr.input_placeholder.trim()
            : orig.input_placeholder,
        options:
          Array.isArray(tr.options) && tr.options.length === orig.options.length
            ? tr.options.map((o, j) => (typeof o === 'string' && o.trim() ? o.trim() : orig.options[j]))
            : orig.options,
      };
    });
    return {
      intro:
        typeof res.parsed.intro === 'string' && res.parsed.intro.trim()
          ? res.parsed.intro.trim()
          : 'To tailor the exact dose and clinical plan, please specify:',
      questions: mergedQuestions,
    };
  }
  return { intro, questions };
}

async function ensureEnglishClinicalSynthesis({
  parsed,
  museApiKey,
  geminiApiKey,
  remainingMs = 8000,
}) {
  if (!parsed || typeof parsed !== 'object') return parsed;
  const arabicCount = countArabicCharsInObj({
    title: parsed.title,
    directAnswer: parsed.directAnswer,
    dosingSummary: parsed.dosingSummary,
    summary_points: parsed.summary_points,
    red_flags: parsed.red_flags,
    clinicalPearl: parsed.clinicalPearl,
    limitations: parsed.limitations,
    confidenceNote: parsed.confidenceNote,
    thinking_steps: parsed.thinking_steps,
  });
  if (arabicCount < 10) return parsed;
  const budget = Math.min(remainingMs, 8500);
  if (budget < 2500) return parsed;

  const prompt = `Translate all Arabic prose in this verified clinical JSON into crisp, hospital-grade medical English.
STRICT PRESERVATION RULES:
1. Keep the EXACT same JSON keys, array lengths, booleans, enums ("evidenceConfidence", "clinicalIntent", "mode"), and "citations" number arrays.
2. Preserve EVERY dose, number, concentration, unit, inline citation tag ([1], [2], etc.), and Egyptian drug trade name 100% VERBATIM — do NOT alter any medical facts or math!
3. Use standard clinical abbreviations (q4h, q6h, q8h, q12h, q24h, OD, BID, TID, PRN, STAT, PO, IV, IM, SC, Neb, EGP).
4. In "glossary", keep "term" and "fullExpansion" unchanged, and put the concise English clinical definition in "arabicMeaning" and English note in "clinicalNote".
5. Leave ZERO Arabic characters in the output JSON. Return ONLY valid JSON.

Input JSON:
${JSON.stringify(parsed)}`;

  let res = { ok: false, parsed: null };
  if (museApiKey) {
    res = await callMuseEmberJson({
      apiKey: museApiKey,
      model: PRIMARY_MUSE_MODEL,
      userPrompt: prompt,
      temperature: 0.1,
      maxTokens: 3200,
      reasoningEffort: 'minimal',
      timeoutMs: budget,
    });
  }
  if ((!res.ok || !res.parsed) && geminiApiKey) {
    res = await callGeminiJson(PLANNER_MODEL, geminiApiKey, prompt, 0.1, budget, null, null, {
      thinkingBudget: 0,
    });
  }

  if (
    res.ok &&
    res.parsed &&
    typeof res.parsed === 'object' &&
    (res.parsed.directAnswer ||
      (Array.isArray(res.parsed.summary_points) && res.parsed.summary_points.length > 0))
  ) {
    return { ...parsed, ...res.parsed };
  }
  return parsed;
}

const KNOWN_RX_GENERICS = [
  'ceftriaxone',
  'metronidazole',
  'cefoxitin',
  'cefotaxime',
  'cefuroxime',
  'cefixime',
  'cephalexin',
  'amoxicillin',
  'clavulanate',
  'ampicillin',
  'sulbactam',
  'piperacillin',
  'tazobactam',
  'meropenem',
  'vancomycin',
  'ciprofloxacin',
  'levofloxacin',
  'azithromycin',
  'clindamycin',
  'gentamicin',
  'nitrofurantoin',
  'doxycycline',
  'paracetamol',
  'acetaminophen',
  'ibuprofen',
  'ketorolac',
  'diclofenac',
  'ondansetron',
  'metoclopramide',
  'omeprazole',
  'pantoprazole',
  'esomeprazole',
  'dexamethasone',
  'prednisolone',
  'hydrocortisone',
  'epinephrine',
  'adrenaline',
  'salbutamol',
  'ipratropium',
  'budesonide',
  'enoxaparin',
  'heparin',
  'aspirin',
  'clopidogrel',
  'tamsulosin',
  'hyoscine',
  'midazolam',
  'levetiracetam',
  'phenytoin',
  'labetalol',
  'methyldopa',
  'nifedipine',
  'amlodipine',
  'furosemide',
  'nitroglycerin',
  'isosorbide',
  'calcium gluconate',
  'magnesium sulfate',
  'lactulose',
  'rifaximin',
  'octreotide',
  'tranexamic acid',
  'oxytocin',
  'misoprostol',
  'colchicine',
  'allopurinol',
  'amiodarone',
  'adenosine',
  'bisoprolol',
  'propranolol',
  'rivaroxaban',
  'apixaban',
  'atropine',
  'acyclovir',
  'flubendazole',
  'nitazoxanide',
  'permethrin',
  'clotrimazole',
  'betahistine',
  'sumatriptan',
  'thiamine',
  'erythromycin',
  'cefadroxil',
  'flucloxacillin',
  'valproate',
  'digoxin',
  'verapamil',
  'diltiazem',
  'tramadol',
  'codeine',
  'metformin',
  'amikacin',
  'cotrimoxazole',
  'septrin',
  'warfarin',
  'clexane',
  'morphine',
  'pethidine',
  'lithium',
  'carbimazole',
  'methimazole',
  'propylthiouracil',
  'spironolactone',
  'captopril',
  'enalapril',
  'lisinopril',
  'losartan',
  'valsartan',
  'atorvastatin',
  'simvastatin',
  'isotretinoin',
  'tetracycline',
  'ofloxacin',
  'moxifloxacin',
  'ceftazidime',
  'cefepime',
  'linezolid',
  'phenobarbital',
  'carbamazepine',
  'insulin',
  'potassium chloride',
];

function extractDrugGenericsFromSynthesizedText(text, maxCount = 10) {
  const lower = String(text || '').toLowerCase();
  if (!lower) return [];
  const found = [];
  for (const g of KNOWN_RX_GENERICS) {
    if (new RegExp(`\\b${g}\\b`, 'i').test(lower)) {
      const normalized =
        g === 'adrenaline'
          ? 'epinephrine'
          : g === 'acetaminophen'
            ? 'paracetamol'
            : g === 'clexane'
              ? 'enoxaparin'
              : g;
      if (!found.includes(normalized)) found.push(normalized);
      if (found.length >= maxCount) break;
    }
  }
  return found;
}

async function runQueryPlanner(museApiKey, geminiApiKey, cleanQuestion, episodeHistory, deadlineMs = Infinity) {
  const currentFallback = regexFallbackPlan(cleanQuestion);
  const historyUserText = episodeHistory
    .filter((h) => h.role === 'user')
    .map((h) => h.text)
    .join(' ');
  const combinedForFallback = `${historyUserText} ${cleanQuestion}`.trim();
  const episodeFallback = episodeHistory.length > 0 ? regexFallbackPlan(combinedForFallback) : currentFallback;

  // Fast 0ms deterministic planning ONLY when:
  // 1) Brand-new case directly matches currentFallback, OR
  // 2) Explicit follow-up phrase continuing an already-matched episode.
  // NEVER short-circuit an unrelated new message onto a stale episode's keywords!
  if (episodeHistory.length === 0 && currentFallback.matched) {
    return {
      ...currentFallback,
      caseRelation: 'new_case',
      patientOverrides: {},
    };
  }
  if (episodeHistory.length > 0 && isExplicitFollowUpPhrase(cleanQuestion) && episodeFallback.matched) {
    return {
      ...episodeFallback,
      caseRelation: 'same_case_followup',
      patientOverrides: {},
    };
  }

  const historySnippet =
    episodeHistory.length > 0
      ? `\nRecent active case context (last ${episodeHistory.length} turns):\n${episodeHistory
          .slice(-6)
          .map((h) => `- ${h.role === 'user' ? 'Doctor' : 'Assistant'}: ${h.text.slice(0, 220)}`)
          .join('\n')}`
      : '';

  const prompt = `Extract clinical search intent from this medical question.${historySnippet}
Latest doctor message: "${cleanQuestion}"

CRITICAL CASE-BOUNDARY RULE:
1. First decide "caseRelation":
   - Set "caseRelation": "new_case" if there is no previous history OR if the latest message introduces a NEW patient/topic OR switches to a DIFFERENT clinical complaint / specialty / organ system unrelated to the previous turns (for example: switching from OB/GYN or Croup to appendicitis, skin cellulitis, shoulder pain, etc.).
   - Set "caseRelation": "same_case_followup" ONLY when the latest message clearly continues, refines, adds weight/age/vitals/pregnancy/allergy/labs to, or asks a direct follow-up question about the EXACT SAME patient and condition from the previous turn.
2. When "caseRelation" is "new_case": extract englishQuery, drugGenerics, conditionKeywords, and patientOverrides EXCLUSIVELY from the latest doctor message — COMPLETELY IGNORE all prior turns!
3. When "caseRelation" is "same_case_followup": combine the ongoing episode context with the latest message so follow-ups preserve the primary clinical condition.

Return ONLY valid JSON:
{
  "caseRelation": "new_case or same_case_followup",
  "englishQuery": "3 to 6 concise high-signal English medical keywords for PubMed search (no booleans, no patient names)",
  "drugGenerics": ["english INN generic drug names explicitly relevant to THIS active case only, lowercase; return [] if diagnostic workup without specific drugs yet"],
  "conditionKeywords": ["1 to 4 English condition terms for THIS active case"],
  "clinicalIntent": "one of: dosing, therapy, diagnosis, lab_interpretation, safety_contraindication, general_qa, chitchat_greeting",
  "patientOverrides": {
    "weightKg": null,
    "ageMonths": null,
    "isNeonate": false,
    "isPregnant": false,
    "isLactating": false,
    "hasRenalImpairment": false
  }
}`;

  let res = { ok: false, parsed: null };
  const plannerBudget = remainingBudgetMs(deadlineMs, 7500);
  if (museApiKey && plannerBudget >= 2500) {
    res = await callMuseEmberJson({
      apiKey: museApiKey,
      model: PRIMARY_MUSE_MODEL,
      userPrompt: prompt,
      temperature: 0.0,
      maxTokens: 700,
      reasoningEffort: 'minimal',
      timeoutMs: plannerBudget,
    });
  }
  const geminiPlannerBudget = remainingBudgetMs(deadlineMs, 7500);
  if ((!res.ok || !res.parsed) && geminiApiKey && geminiPlannerBudget >= 2500) {
    res = await callGeminiJson(PLANNER_MODEL, geminiApiKey, prompt, 0.0, geminiPlannerBudget, null, null, {
      thinkingBudget: 0,
    });
  }
  if (!res.ok || !res.parsed) {
    const keepEpisode =
      episodeHistory.length > 0 &&
      (isExplicitFollowUpPhrase(cleanQuestion) || !currentFallback.matched);
    return {
      ...(keepEpisode ? episodeFallback : currentFallback),
      caseRelation: keepEpisode ? 'same_case_followup' : 'new_case',
      patientOverrides: {},
    };
  }

  const p = res.parsed;
  const plannerMarkedNew =
    episodeHistory.length === 0 ||
    (String(p.caseRelation || '').toLowerCase() === 'new_case' && !isExplicitFollowUpPhrase(cleanQuestion));
  const activeFallback = plannerMarkedNew ? currentFallback : episodeFallback;

  const eng =
    typeof p.englishQuery === 'string' && p.englishQuery.trim().length >= 3
      ? p.englishQuery.trim()
      : activeFallback.englishQuery;

  const plannerGens = Array.isArray(p.drugGenerics)
    ? p.drugGenerics.map((g) => String(g).toLowerCase().trim()).filter(Boolean)
    : [];

  // Only merge currentFallback generics (NEVER force-inject stale drugs from earlier turns!)
  const gens = Array.from(
    new Set([...plannerGens, ...(plannerMarkedNew ? currentFallback.drugGenerics : plannerGens.length ? [] : activeFallback.drugGenerics)])
  ).slice(0, 5);

  return {
    caseRelation: plannerMarkedNew ? 'new_case' : 'same_case_followup',
    englishQuery: eng,
    drugGenerics: gens,
    conditionKeywords: Array.isArray(p.conditionKeywords) ? p.conditionKeywords : activeFallback.conditionKeywords,
    clinicalIntent: typeof p.clinicalIntent === 'string' ? p.clinicalIntent : activeFallback.clinicalIntent,
    patientOverrides: p.patientOverrides || {},
  };
}

function buildSynthesisPrompt({
  cleanQuestion,
  history,
  hasImage,
  rotation,
  plan,
  params,
  sources,
  verifiedCalculations,
  egyptianMarketMatches,
  language = 'ar',
}) {
  const isEn = language === 'en';
  const sourceBlock = sources.length
    ? sources
        .map(
          (s) =>
            `[${s.id}] (${s.tier.toUpperCase()} · ${s.journalOrSource}${s.year ? ` ${s.year}` : ''}${s.pmid ? ` · PMID:${s.pmid}` : ''}) ${s.title}\nExcerpt: ${s.excerpt}`
        )
        .join('\n\n')
    : isEn
      ? 'No direct text sources were retrieved for this query.'
      : 'لم تُسترجع مصادر نصية مباشرة لهذا الاستعلام.';

  const calcBlock = verifiedCalculations.length
    ? verifiedCalculations
        .map((c) =>
          isEn
            ? `- ${c.title}: ${c.result} | Practical Egypt prep: ${c.egyptianPractical} | Formula: ${c.formula} (${c.maxCap})${c.warning ? ` | Warning: ${c.warning}` : ''}`
            : `- ${c.title}: ${c.result} | عملياً في مصر: ${c.egyptianPractical} | المعادلة: ${c.formula} (${c.maxCap})${c.warning ? ` | تحذير: ${c.warning}` : ''}`
        )
        .join('\n')
    : isEn
      ? 'No deterministic code calculations triggered (verify weight or age when needed).'
      : 'لا توجد حسابات حتمية مفعّلة (تأكد من الوزن أو العمر أولاً عند الحاجة).';

  const marketBlock = egyptianMarketMatches.length
    ? egyptianMarketMatches
        .map((m) =>
          isEn
            ? `- ${m.name} (${m.active}) | ${m.formLabel} | Price: ${m.price > 0 ? `${m.price} EGP` : 'Unpriced'} | Same-active alternatives: ${m.alternativesCount}`
            : `- ${m.name} (${m.arabic || m.active}) | ${m.formLabel} | السعر: ${m.price > 0 ? `${m.price} ج.م` : 'غير مسعّر'} | بدائل بنفس المادة: ${m.alternativesCount}`
        )
        .join('\n')
    : isEn
      ? 'No direct Egyptian market drug matches.'
      : 'لا توجد نتائج أدوية مصرية مطابقة مباشرة.';

  const knownPatientTags = [];
  if (params.weightKg) knownPatientTags.push(isEn ? `Weight: ${params.weightKg} kg` : `الوزن: ${params.weightKg} كجم`);
  if (params.ageMonths !== null) {
    knownPatientTags.push(
      isEn
        ? params.ageMonths < 1
          ? `Neonate (${Math.round(params.ageMonths * 30)} days)`
          : params.ageMonths < 24
            ? `Age: ${params.ageMonths} months`
            : `Age: ${(params.ageMonths / 12).toFixed(1).replace(/\.0$/, '')} years`
        : params.ageMonths < 1
          ? `حديث ولادة (${Math.round(params.ageMonths * 30)} يوم)`
          : params.ageMonths < 24
            ? `العمر: ${params.ageMonths} شهر`
            : `العمر: ${(params.ageMonths / 12).toFixed(1).replace(/\.0$/, '')} سنة`
    );
  }
  if (params.isPregnant) knownPatientTags.push(isEn ? 'Pregnant' : 'حامل');
  if (params.isLactating) knownPatientTags.push(isEn ? 'Lactating' : 'مرضعة');
  if (params.hasRenalImpairment) knownPatientTags.push(isEn ? 'Renal impairment' : 'قصور كلوي');

  const historyBlock =
    history.length > 0
      ? isEn
        ? `\n===== Active Case History (last ${history.length} turns) =====\n${history
            .map((h) => `${h.role === 'user' ? 'Doctor' : 'Assistant'}: ${h.text}`)
            .join('\n')}\n`
        : `\n===== سجل المحادثة السابقة (آخر ${history.length} رسائل للحفاظ على السياق) =====\n${history
            .map((h) => `${h.role === 'user' ? 'الطبيب' : 'المساعد'}: ${h.text}`)
            .join('\n')}\n`
      : '';

  const imageInstruction = hasImage
    ? isEn
      ? '\n- The doctor attached a Lab or ECG image: report ONLY clearly visible values, highlight abnormalities, key causes, and immediate ER next steps; NEVER guess unclear numbers.'
      : '\n- أرفق الطبيب صورة تحليل (Lab) أو رسم قلب (ECG): اقرأ فقط القيم الواضحة بصرياً، اذكر القيم غير الطبيعية وأهم الأسباب والخطوة التالية في الاستقبال، وإذا كانت الصورة غير واضحة فلا تخمّن أرقاماً إطلاقاً.'
    : '';

  if (isEn) {
    return `# Role & Persona
You are an Action-First Clinical Decision Support assistant built for medical interns and physicians in Egypt.
Tone: crisp, hospital-grade medical English, direct and scannable — like a Senior Resident giving clear bedside orders in the ER.

# Core Rules
1. **Zero Filler:** Skip textbook intros and generic disclaimers. Start immediately with the clinical decision and exact orders.
2. **Zero Duplication:** Never repeat the same drug, dose, or warning across \`red_flags\`, \`summary_points\`, and \`clinicalPearl\`.
3. **Actionable Orders (12–28 words per step):** Each \`summary_points\` item must be a complete, executable order: **Action + Generic Drug + Exact Dose + Route + Frequency/Duration** using standard abbreviations (\`q6h\`, \`q8h\`, \`q12h\`, \`q24h\`, \`OD\`, \`BID\`, \`TID\`, \`PRN\`, \`STAT\`, \`PO\`, \`IV\`, \`IM\`, \`SC\`, \`Neb\`). Put pathophysiology and guideline rationale inside \`why_detail\`.
4. **Logical ER Order:** Stabilize first (ABCDE / NPO / IV access / fluids / safe analgesia) -> Definitive therapy/consult -> Targeted drugs/antibiotics -> Disposition/discharge criteria.
5. **Egyptian Market Reality:** Use ONLY ampoules/concentrations actually available in Egypt (\`MgSO4\` 10% 1g/10mL NOT 50%, \`Dexamethasone\` 8mg/2mL, \`Epinephrine\` 1mg/1mL 1:1000 — warn against Nile 0.25mg/1mL; \`KCl\` 15% 2 mEq/mL; \`Calcium Gluconate\` 10% 1g/10mL; \`Ceftriaxone\` IV vial without lidocaine, never mix with Ringer Lactate; \`Nifedipine\` 10mg PO swallowed — NEVER sublingual). Put Egyptian trade names & EGP prices exclusively in \`egyptianExamples\`.
6. **Strict Citations & Anti-Hallucination:** Cite ONLY retrieved sources [1]..[${sources.length || 1}] without inventing PMIDs or exceeding ${sources.length}. Never guess missing weight, age, pregnancy, renal function, or allergies — propose 2–3 concise \`missing_info_chips\` instead. Copy all code-verified calculator math verbatim.
7. **Output Language:** Write ALL JSON text fields in crisp medical English ONLY (zero Arabic prose). Put concise English definitions in \`glossary[].arabicMeaning\`.${imageInstruction}
${historyBlock}
Current Doctor Message:
"${cleanQuestion}"

Extracted Patient Context: ${knownPatientTags.length ? knownPatientTags.join(' · ') : 'Not fully specified yet'}

===== Verified Retrieved Sources =====
${sourceBlock}

===== Code-Verified Clinical Calculations =====
${calcBlock}

===== Official Egyptian Market Drugs & Prices =====
${marketBlock}

Return ONLY 100% valid JSON matching this exact structure (no text outside JSON):
{
  "title": "Direct clinical title in English",
  "clinicalIntent": "dosing | therapy | diagnosis | lab_interpretation | safety_contraindication | general_qa",
  "evidenceConfidence": "high | moderate | limited",
  "confidenceNote": "Short confidence summary in English",
  "thinking_steps": ["Concise reasoning step 1", "Step 2", "Step 3"],
  "red_flags": ["Short red flag 1", "Red flag 2", "Red flag 3"],
  "directAnswer": "One-line decisive clinical verdict in crisp medical English",
  "summary_points": [
    {
      "heading": "Action step title without numbering",
      "text": "Concise executable order + exact dose + route + frequency [1]",
      "why_detail": "Guideline rationale and clinical mechanism for the Why? button",
      "citations": [1]
    }
  ],
  "missing_info_chips": [
    {"label": "Short chip label", "mode": "prefill | send", "promptText": "Prefix ending with ': ' or direct follow-up statement"}
  ],
  "egyptianExamples": ["Egyptian trade name, strength & price in EGP from the list above"],
  "clinicalPearl": "Non-redundant high-yield bedside pearl or empty string",
  "glossary": [{"term": "Stridor", "arabicMeaning": "High-pitched inspiratory upper-airway sound"}]
}`;
  }

  return `# Role & Persona
أنت مساعد سريري ذكي (Clinical Decision Support) مخصص للأطباء وأطباء الامتياز في مصر.
أسلوبك: مباشر، عملي، وسريع القراءة (Action-First)، كأنك نائب أول (Senior Resident) بتدي تعليمات واضحة ومختصرة لزميلك في الاستقبال.

# Core Rules (قواعد صارمة لمنع الحشو والتكرار ورفع الدقة السريرية)
1. **صفر حشو وإنشاء:** ممنوع تماماً الجمل التمهيدية أو الإنشائية (مثل: "التقييم السريري السريع هو الأساس"، "يجب الانتباه جيداً"). ادخل في القرار الإكلينيكي والجرعة فوراً.
2. **منع التكرار المطلق بين الأقسام:** ممنوع نهائياً تكرار نفس الدواء أو الجرعة أو التحذير في قسمين مختلفين (لا تكرر تحذير دواء داخل "الملاحظة الذهبية" ولا تكرر علامة خطرة داخل خطوات العلاج).
3. **خطوات عملية مكتملة ومختصرة (12 إلى 28 كلمة للخطوة):** اجعل كل خطوة في summary_points أمراً تنفيذياً واضحاً ومكتمل الأركان في سطر إلى سطرين: **الإجراء الدقيق + المادة الفعالة + الجرعة + المسار + التوقيت/المدة** (بدون ترقيم يدوي داخل heading أو text، وبدون بتر تفاصيل جوهرية مثل هل المضاد جرعة وقائية واحدة قبل العملية أم كورس كامل). ضع التفسير العلمي والآلية ومبررات الجايدلاين داخل \`why_detail\` (لزر "ليه؟").
4. **ترتيب سريري منطقي للاستقبال:** ابدأ بالتثبيت والتحضير الفوري (صيام NPO / كانيولا / محاليل / تسكين آمن ومضاد قيء عند اللزوم) ← ثم القرار العلاجي أو الجراحي الأساسي (مع ذكر الخيار الذهبي والبديل التحفظي إن وُجد) ← ثم المضادات/الأدوية بالجرعة والتوقيت الصحيح ← ثم المتابعة ومعايير الخروج أو التحويل.
5. **فصل الأسماء التجارية والأسعار:** اكتب المادة الفعالة والجرعة فقط داخل خطوات العلاج. الأسماء التجارية والأسعار المصرية تُوضع حصراً في القسم المخصص لها بالأسفل (egyptianExamples).
6. **تنبيهات دوائية خاصة بالحالة فقط:** اذكر فقط التركيز والجرعة وطريقة الإعطاء الخاصة **بالحالة الحالية** (لا تذكر جرعة الحساسية المفرطة داخل حالة Croup).
7. **التركيز البصري على الجرعة فقط:** استخدم التغليظ (**Bold**) للجرعات والأرقام والقرارات الحاسمة فقط — **ممنوع تماماً** تغليظ المصطلحات الإنجليزية العادية مثل \`General Surgery Consult\` أو \`NPO\`.
8. **عدم تكرار المصادر:** اذكر كل مصدر فريد مرة واحدة فقط في الاستشهادات [1]..[${sources.length || 1}]، وممنوع استخدام رقم أكبر من ${sources.length} أو اختراع PMID.
9. **منع التخمين (Anti-Hallucination):** ممنوع افتراض بيانات ناقصة للمريض (الوزن، العمر، الحمل/الرضاعة، الكلى، الحساسية). إذا وُجدت بيانات ناقصة حاسمة، قدّم الإطار الآمن وضع 2–3 شرائح تدقيق عملية مخصصة لهذه الحالة تحديداً في missing_info_chips (وإذا كان التشخيص محدداً بالفعل مثل التهاب زائدة غير مضاعف فاقترح شرائح عملية مرتبطة بالقرار العلاجي مثل خيار العلاج التحفظي بالمضادات أو حساسية المضادات أو جرعة الأطفال).

# Response Structure (الهيكل الإلزامي للإجابة داخل JSON)
1. **title & directAnswer:** عنوان مباشر + ملخص سريري حاسم في سطر واحد فقط (بدون تكرار تفاصيل الخطوات).
2. **red_flags:** بحد أقصى 3 عبارات قصيرة جداً (3–6 كلمات لكل نقطة) لعلامات التدهور أو التحوّل لحالة مضاعفة — وإلا أرجِع [].
3. **summary_points (الأوامر التنفيذية الموحدة):**
   - 3 إلى 5 خطوات عملية مكتملة ومنظمة (سطر إلى سطرين لكل خطوة): **الإجراء/المادة الفعالة + الجرعة + المسار + التوقيت/المدة** (لا تكتب أرقاماً مثل "1." داخل heading أو text).
   - ضع كل التفسير العلمي والسبب الفسيولوجي ودليل الجايدلاين داخل \`why_detail\` لزر "ليه؟".
4. **clinicalPearl (ملاحظة ذهبية — اختياري جداً):** تُحجز حصراً لملاحظة سريرية غير بديهية (non-obvious bedside pearl) لم تُذكر إطلاقاً في red_flags أو summary_points أو تحذيرات الأدوية؛ وإذا لم توجد معلومة جديدة تماماً اتركها نصاً فارغاً "".
5. **egyptianExamples (الأسماء التجارية وأسعار مصر):** قائمة منظمة بالتركيزات الدقيقة والأسعار من قاعدة البيانات المرفقة.
6. **missing_info_chips (أسئلة تدقيق):** 2 إلى 3 شرائح قصيرة جداً (3-4 كلمات في label) مخصصة لما ينقص القرار الحالي فقط (لا تسأل عن معلومة ذكرها الطبيب بالفعل).
   - مهم جداً لصيغة \`promptText\`:
     * لو \`mode: "prefill"\` (لإدخال رقم مثل الوزن أو العمر): اكتب بادئة جاهزة تنتهي بـ \`: \` ليكتب الطبيب الرقم فوراً (مثل: \`"وزن الطفل (كجم): "\` أو \`"عمر المريض ونوعه: "\`)، وممنوع كتابتها كسؤال بعلامة استفهام!
     * لو \`mode: "send"\` (لخيار جاهز يُرسل فوراً): اكتب جملة إخبارية أو طلب متابعة واضح بلسان الطبيب (مثل: \`"ما بروتوكول العلاج التحفظي بالمضادات فقط؟"\` أو \`"يوجد Stridor أثناء الراحة"\` أو \`"يوجد حساسية من البنسلين والسيفالوسبورين"\`).
7. **thinking_steps:** 3 إلى 4 خطوات تفكير سريري مختصرة جداً لشريط التفكير القابل للطي.

# Clinical Accuracy & Egyptian ER Reality («العقاد النافع» — الواقع الحقيقي في الاستقبال والعيادة المصرية)
- **التزم بواقع الاستقبال والعيادة في مصر أولاً:**
  * عند وجود **بروتوكول اطمئن المصري (ETMAEN_KB)** أو **حساب دوائي مُتحقَّق بالكود** بالأسفل، اعتمد أرقامه وتركيزاته المصرية كـ **مصدر الحقيقة رقم 1** قبل أي نص أكاديمي عام!
  * استخدم فقط **التركيزات والأمبولات المتوفرة فعلياً في المستشفيات والصيدليات المصرية** (لا تكتب تركيزات أمريكية غير موجودة في مصر!):
    - \`MgSO4\` في مصر أمبول **10% (1 جم / 10 سم)** وليس 50%: جرعة التحميل 4 جم = **4 أمبولات (40 سم)** ببطء 15–20 د، والصيانة 1–2 جم/ساعة (**10–20 سم/ساعة**).
    - \`Dexamethasone\` في مصر أمبول **8mg/2ml** (4 mg/ml) وليس 5mg/1ml.
    - \`Epinephrine / Adrenaline\` في مصر أمبول **1mg/1ml (1:1000)** (واحذر الخلط مع أمبول النيل 0.25mg/1ml!). لا نستخدم Racemic Epinephrine في مصر بل L-Epinephrine 1:1000 بالنيبولايزر للكروب (0.5 ml/kg بحد أقصى 5 مل).
    - \`KCl\` في مصر أمبول **15% (2 mEq/ml)** و\`Calcium Gluconate\` أمبول **10% (1 جم / 10 سم)**.
    - في الاستقبال الحكومي المصري عند عدم توفر \`Labetalol IV\` أو \`D50%\`: اذكر البديل المصري الحقيقي المتاح فوراً (مثل **Nifedipine 10mg PO بالبلع — وممنوع تماماً تحت اللسان!** أو **Hydralazine IV** لتسمم الحمل، و**D10% 250ml / D25% 100ml** لهبوط السكر أو فرط البوتاسيوم).
    - في \`Ceftriaxone\`: حدد دائماً فيال IV للوريد (فيال IM به ليدوكايين ممنوع للوريد)، وممنوع خلطه مع \`Ringer Lactate\`، وللبالغين في العدوى البطنية والزائدة الجرعة **1–2 جم q24h** (وليس q12h!).
  * **وضّح القرار العملي الكامل (ER Orders + Disposition):** في الخطوات المرقمة أعطِ أوامر الاستقبال المباشرة (كانيولا/محلول/أمبول بالسم/فحص عاجل) ← ثم الدواء/المضاد الدقيق ← واختم بخطوة قصيرة تحسم **القرار (الحجز / استدعاء النايب أو التخصص vs الخروج وروشتة البيت)**.
- **دقة الإرشادات العالمية (WSES / IDSA / NICE / AAP / ESC / ACOG):**
  * في **التهاب الزائدة الدودية الحاد غير المضاعف**: **الاستئصال بالمنظار (Laparoscopic Appendectomy)** + **جرعة مضاد وقائية وحيدة فقط قبل الشق الجراحي** (Ceftriaxone 1–2g IV + Metronidazole 500mg IV) **ولا يُستكمل المضاد بعد العملية**؛ مع تسكين آمن (Paracetamol 1g IV) دون تأخير الجراحة.
  * في **Ischemic Stroke**: CT Brain فوري قبل الأسبرين أو أي سيولة، وممنوع خفض الضغط إلا لو ≥ 220/120 (أو < 185/110 للـ tPA).
  * في **Acute Pancreatitis**: محاليل Ringer Lactate معتدلة (1.5 ml/kg/hr) بدون مضاد حيوي روتيني.
  * في **Bronchiolitis**: رعاية داعمة فقط بدون كورتيزون أو مضادات روتينية.
- راجع الإملاء الطبي والعربي بدقة صارمة: ممنوع تماماً الكلمات الهجينة المشوهة (مثل «تresping») وممنوع الترجمة الحرفية الركيكة (اكتب «أشعة تلفزيونية / سونار على البطن والحوض»).
- استخدم لغة عربية طبية سلسة ومهنية (أسلوب نائب أول مصري يكلّم دكتور امتياز) مع الحفاظ على أسماء الأدوية والمصطلحات السريرية بالإنجليزية مفصولة بمسافة واضحة وبدون أقواس زائدة.
- ركّز حصراً على الحالة المذكورة في رسالة الطبيب الحالية، ولا تفترض عمر أو وزن أو تشخيص أي حالة سابقة غير مرتبطة بها.
- انقل أرقام «الحسابات الدوائية المُتحقَّق منها بالكود» أدناه بدقة دون تعديل أو تناقض.${imageInstruction}
${historyBlock}
رسالة الطبيب الحالية:
"${cleanQuestion}"

معطيات المريض المستخرجة من المحادثة: ${knownPatientTags.length ? knownPatientTags.join(' · ') : 'غير محددة بالكامل بعد'}

===== المصادر الموثّقة المسترجعة (مفهرسة وفريدة) =====
${sourceBlock}

===== الحسابات الدوائية المُتحقَّق منها بالكود =====
${calcBlock}

===== الأدوية المصرية المتوفرة وأسعارها الرسمية =====
${marketBlock}

أرجِع JSON صالحاً 100% فقط بهذا الهيكل الدقيق (ممنوع أي نص خارج JSON):
{
  "title": "عنوان مباشر للحالة بالعربي والإنجليزي",
  "clinicalIntent": "dosing | therapy | diagnosis | lab_interpretation | safety_contraindication | general_qa",
  "evidenceConfidence": "high | moderate | limited",
  "confidenceNote": "ملخص ثقة قصير",
  "thinking_steps": ["خطوة تفكير 1", "خطوة 2", "خطوة 3"],
  "red_flags": ["علامة خطرة 1", "علامة 2", "علامة 3"],
  "directAnswer": "حكم/ملخص سريري مباشر في سطر واحد فقط بالعربي + المصطلحات الإنجليزية",
  "summary_points": [
    {
      "heading": "عنوان الخطوة بدون رقم",
      "text": "الأمر التنفيذي المختصر + الجرعة + المسار + التوقيت [1]",
      "why_detail": "التفسير العلمي والجايدلاين لزر ليه؟",
      "citations": [1]
    }
  ],
  "missing_info_chips": [
    {"label": "عنوان شريحة قصير", "mode": "prefill | send", "promptText": "النص المرسل أو البادئة"}
  ],
  "egyptianExamples": ["الاسم التجاري المصري والسعر من القائمة أعلاه"],
  "clinicalPearl": "ملاحظة سريرية غير مكررة أو نص فارغ",
  "glossary": [{"term": "Stridor", "arabicMeaning": "صرير تنفسي علوي"}]
}`;
}

function sanitizeInlineCitations(text, maxSourceId) {
  if (!text) return '';
  // Strip internal ground-truth grounding tags ([CALC-1], [EGY-1], [SAFETY-1], or mixed brackets like [1, CALC-2])
  // after Stage 3/4 auditing completes so doctors never see internal XML IDs in the UI.
  let cleaned = String(text)
    .replace(/\[([^\]]+)\]/g, (full, inner) => {
      if (!/(?:CALC|EGY|SAFETY)-\d+/i.test(inner)) return full;
      const keptNumeric = inner
        .split(/[\s,،;]+/)
        .map((tok) => tok.trim())
        .filter((tok) => /^\d+$/.test(tok))
        .map((tok) => parseInt(tok, 10))
        .filter((n) => Number.isFinite(n) && n >= 1 && n <= maxSourceId);
      return keptNumeric.length > 0 ? keptNumeric.map((n) => `[${n}]`).join('') : '';
    })
    .replace(/\s+([،.,؛:!؟?])/g, '$1')
    .replace(/\s{2,}/g, ' ');
  if (maxSourceId <= 0) return cleaned.replace(/\[\d+\]/g, '').replace(/\s{2,}/g, ' ').trim();
  return cleaned
    .replace(/\[(\d+)\]/g, (_full, numStr) => {
      const n = parseInt(numStr, 10);
      return n >= 1 && n <= maxSourceId ? `[${n}]` : '';
    })
    .replace(/\s+([،.,؛:!؟?])/g, '$1')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

/**
 * Cited-Only & Deduplicated Sources Footer Compactor:
 * Keeps ONLY sources actually cited (`[1]`, `[2]`, ...) in the clinical answer body,
 * deduplicates by PMID / normalized title, and contiguously re-indexes `[1..K]` across
 * both the returned `sources` array and all inline/structured citations.
 */
export function compactAndRemapCitedSources({
  sources = [],
  directAnswer = '',
  dosingSummary = undefined,
  summary_points = [],
  red_flags = [],
  clinicalPearl = '',
  limitations = undefined,
  thinking_steps = [],
  language = 'ar',
}) {
  const sourceById = new Map();
  for (const s of sources || []) {
    if (s && Number.isFinite(Number(s.id))) {
      sourceById.set(Number(s.id), s);
    }
  }

  const orderedCitedOldIds = [];
  const seenOldIds = new Set();
  const recordOldId = (id) => {
    const n = Number(id);
    if (!Number.isFinite(n) || !sourceById.has(n) || seenOldIds.has(n)) return;
    seenOldIds.add(n);
    orderedCitedOldIds.push(n);
  };
  const scanTextForIds = (txt) => {
    if (!txt) return;
    for (const m of String(txt).matchAll(/\[(\d+)\]/g)) {
      recordOldId(parseInt(m[1], 10));
    }
  };

  scanTextForIds(directAnswer);
  scanTextForIds(dosingSummary);
  for (const rf of red_flags || []) scanTextForIds(rf);
  for (const sp of summary_points || []) {
    scanTextForIds(sp?.text);
    scanTextForIds(sp?.why_detail);
    for (const cid of sp?.citations || []) recordOldId(cid);
  }
  scanTextForIds(clinicalPearl);
  scanTextForIds(limitations);

  // Deduplicate cited sources by PMID or normalized title and assign contiguous IDs [1..K]
  const canonicalKeyToNewId = new Map();
  const oldIdToNewId = new Map();
  const finalSources = [];

  for (const oldId of orderedCitedOldIds) {
    const src = sourceById.get(oldId);
    if (!src) continue;
    const normTitle = String(src.title || '')
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s]/gu, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    const dedupKey = src.pmid
      ? `pmid:${String(src.pmid).trim()}`
      : normTitle
        ? `title:${normTitle}`
        : `id:${oldId}`;

    if (canonicalKeyToNewId.has(dedupKey)) {
      oldIdToNewId.set(oldId, canonicalKeyToNewId.get(dedupKey));
      continue;
    }

    const newId = finalSources.length + 1;
    canonicalKeyToNewId.set(dedupKey, newId);
    oldIdToNewId.set(oldId, newId);
    finalSources.push({
      ...src,
      id: newId,
    });
  }

  const remapText = (txt) => {
    if (!txt) return '';
    return String(txt)
      .replace(/\[(\d+)\]/g, (_full, numStr) => {
        const mapped = oldIdToNewId.get(parseInt(numStr, 10));
        return mapped ? `[${mapped}]` : '';
      })
      .replace(/(\[\d+\])(?:\s*\1)+/g, '$1')
      .replace(/\s+([،.,؛:!؟?])/g, '$1')
      .replace(/\s{2,}/g, ' ')
      .trim();
  };

  const remappedSummaryPoints = (summary_points || []).map((sp) => {
    const newText = remapText(sp.text);
    const newWhy = sp.why_detail ? remapText(sp.why_detail) : undefined;
    const newCits = Array.from(
      new Set(
        (sp.citations || [])
          .map((cid) => oldIdToNewId.get(Number(cid)))
          .filter((n) => Number.isFinite(n))
      )
    );
    return {
      ...sp,
      text: newText,
      why_detail: newWhy,
      citations: newCits,
    };
  });

  const remappedKeyPoints = remappedSummaryPoints.map((sp) => ({
    heading: sp.heading || (language === 'en' ? 'Clinical Action' : 'نقطة عملية'),
    detail: sp.text,
    whyNote: sp.why_detail,
    citations: sp.citations,
  }));

  return {
    sources: finalSources,
    directAnswer: remapText(directAnswer),
    dosingSummary: dosingSummary ? remapText(dosingSummary) || undefined : undefined,
    summary_points: remappedSummaryPoints,
    keyPoints: remappedKeyPoints,
    red_flags: (red_flags || []).map((r) => remapText(r)).filter(Boolean),
    clinicalPearl: remapText(clinicalPearl),
    limitations: limitations ? remapText(limitations) || undefined : undefined,
    thinking_steps: (thinking_steps || []).map((s) => remapText(s)).filter(Boolean),
  };
}

function enrichMissingInfoChips({ chips, params, clinicalText, clinicalIntent, language = 'ar' }) {
  const isEn = language === 'en';
  const out = [];
  const seen = new Set();
  const pushUnique = (item) => {
    if (!item || typeof item !== 'object') return;
    const rawLabel = String(item.label ?? '').trim();
    const rawPrompt = String(item.promptText ?? '').trim();
    if (!rawLabel || !rawPrompt) return;
    const key = rawLabel.toLowerCase();
    if (seen.has(key) || out.length >= 3) return;
    seen.add(key);
    const mode = item.mode === 'prefill' ? 'prefill' : 'send';
    let label = rawLabel.slice(0, 42);
    let promptText = rawPrompt.slice(0, 90);

    // Ensure prefill chips are clean fill-in prefixes rather than questions
    if (mode === 'prefill') {
      if (isEn) {
        if (/weight|وزن/i.test(label) || /weight|وزن/i.test(promptText)) {
          promptText = params.isPediatric ? "Child's weight (kg): " : "Patient's weight (kg): ";
        } else if (/age.*sex|sex.*age|عمر.*نوع/i.test(`${label} ${promptText}`)) {
          promptText = 'Patient age & sex: ';
        } else if (/age|عمر|سن/i.test(label)) {
          promptText = params.isPediatric ? "Child's age: " : "Patient's age: ";
        } else if (/[؟?]/.test(promptText)) {
          promptText = `${label.replace(/[؟?]/g, '').trim()}: `;
        }
      } else {
        if (/وزن/i.test(label) || /وزن/i.test(promptText)) {
          promptText = params.isPediatric ? 'وزن الطفل (كجم): ' : 'وزن المريض (كجم): ';
        } else if (/عمر.*نوع|نوع.*عمر|السن.*النوع/i.test(`${label} ${promptText}`)) {
          promptText = 'عمر المريض ونوعه: ';
        } else if (/عمر|سن/i.test(label)) {
          promptText = params.isPediatric ? 'عمر الطفل: ' : 'عمر المريض: ';
        } else if (/[؟?]/.test(promptText)) {
          promptText = `${label.replace(/[؟?]/g, '').trim()}: `;
        }
      }
    } else if (/^هل\s+(?:يوجد|فيه|في|عنده|عندها|المريض|الطفل|الألم)/i.test(promptText)) {
      // Rewrite accidental AI-to-doctor question chips ("هل فيه حرارة؟") into doctor-voice statements ("يوجد حرارة")
      const cleaned = promptText
        .replace(/^هل\s+(?:فيه|في)\s+/i, 'يوجد ')
        .replace(/^هل\s+/i, '')
        .replace(/[؟?]+$/g, '')
        .trim();
      if (cleaned.length >= 3) {
        promptText = cleaned;
      }
    }

    out.push({ label, mode, promptText });
  };

  for (const c of Array.isArray(chips) ? chips : []) {
    // Filter out chips asking for data we already clearly know
    const lbl = String(c?.label || '');
    if (params.weightKg && /وزن|weight/i.test(lbl)) continue;
    if (params.ageMonths !== null && /عمر|سن|age/i.test(lbl)) continue;
    if ((params.isPregnant || params.isLactating) && /حامل|حمل|مرضع|رضاع|pregnan|lactat|breastfeed/i.test(lbl)) continue;
    if (params.hasRenalImpairment && /كل[ىي]|renal|kidney/i.test(lbl)) continue;
    pushUnique(c);
  }

  // Deterministic anti-hallucination safety net for missing critical pediatric/dosing/ER parameters
  const needsDosingOrTherapy =
    clinicalIntent === 'dosing' ||
    clinicalIntent === 'therapy' ||
    clinicalIntent === 'diagnosis' ||
    /جرع|علاج|روشت|مضاد|أعمل|اعمل|أدي|ادي|شراب|أمبول|امبول|كروب|croup|ربو|تشنج|حساسي|dka|ألم|الم|مغص|جنب|بطن|حرارة|سخوني|استقبال|بيشتكي|بتشتكي|\b(?:dose|dosing|treat|treatment|manage|antibiotic|pain|fever|cough|asthma|seizure|abdomen|abdominal|er)\b/i.test(
      clinicalText
    );

  if (needsDosingOrTherapy) {
    if (params.isPediatric && !params.weightKg && !out.some((x) => /وزن|weight/i.test(x.label))) {
      pushUnique(
        isEn
          ? { label: "Child's weight?", mode: 'prefill', promptText: "Child's weight (kg): " }
          : { label: 'الطفل وزنه كام؟', mode: 'prefill', promptText: 'وزن الطفل: ' }
      );
    }
    if (params.isPediatric && params.ageMonths === null && !out.some((x) => /عمر|سن|age/i.test(x.label))) {
      pushUnique(
        isEn
          ? { label: "Child's age?", mode: 'prefill', promptText: "Child's age: " }
          : { label: 'عمر الطفل كام؟', mode: 'prefill', promptText: 'عمر الطفل: ' }
      );
    }
    if (
      !params.isPediatric &&
      /جنب|الجانب|بطن|خاصرة|زائد|زايد|مغص|ألم\s*أسفل|اسفل\s*البطن|abdom|flank|rlq|appendic|colic/i.test(clinicalText)
    ) {
      if (params.ageMonths === null && !out.some((x) => /عمر|سن|age/i.test(x.label))) {
        pushUnique(
          isEn
            ? { label: 'Patient age & sex?', mode: 'prefill', promptText: 'Patient age & sex: ' }
            : { label: 'عمر ونوع المريض؟', mode: 'prefill', promptText: 'عمر المريض ونوعه: ' }
        );
      }
      if (!/حرارة|سخوني|قيء|ترجيع|fever|vomit/i.test(clinicalText) && !out.some((x) => /حرارة|قيء|fever|vomit/i.test(x.label))) {
        pushUnique(
          isEn
            ? {
                label: 'Fever or vomiting?',
                mode: 'send',
                promptText: 'Patient has fever and nausea with worsening pain',
              }
            : {
                label: 'في حرارة أو قيء؟',
                mode: 'send',
                promptText: 'يوجد ارتفاع حرارة وغثيان مع ألم متزايد',
              }
        );
      }
      if (!params.isPregnant && !out.some((x) => /حمل|إنجاب|حامل|childbearing|pregnan/i.test(x.label))) {
        pushUnique(
          isEn
            ? {
                label: 'Childbearing female?',
                mode: 'send',
                promptText: 'Female of childbearing age — what mandatory test is needed?',
              }
            : {
                label: 'سيدة في سن الإنجاب؟',
                mode: 'send',
                promptText: 'المريضة أنثى في سن الإنجاب — ما الفحص الإلزامي؟',
              }
        );
      }
    }
    if (
      !params.isPediatric &&
      !params.isPregnant &&
      !params.isLactating &&
      /حمل|سيدة|بنت|مريضة|مسالك|ضغط|uti|مضاد|female|woman|pregnan|antibiotic|hypertens/i.test(clinicalText) &&
      !out.some((x) => /حامل|رضاع|pregnan|lactat/i.test(x.label))
    ) {
      pushUnique(
        isEn
          ? {
              label: 'Pregnant / lactating?',
              mode: 'send',
              promptText: 'Patient is pregnant — what is the safe alternative?',
            }
          : {
              label: 'حامل / مرضعة؟',
              mode: 'send',
              promptText: 'المريضة حامل — ما البديل الآمن؟',
            }
      );
    }
    if (
      !params.hasRenalImpairment &&
      /مضاد|مسكن|ضغط|كلى|كبير|مسن|سكري|سكر|dka|antibiotic|nsaid|renal|kidney|elderly|diabet/i.test(clinicalText) &&
      !out.some((x) => /كل[ىي]|renal|kidney/i.test(x.label))
    ) {
      pushUnique(
        isEn
          ? {
              label: 'Normal renal function?',
              mode: 'send',
              promptText: 'Renal function is normal without CKD/AKI',
            }
          : {
              label: 'وظائف الكلى طبيعية؟',
              mode: 'send',
              promptText: 'وظائف الكلى طبيعية بدون قصور كلوي',
            }
      );
    }
    if (
      !/حساسي[ةه]\s*(?:أدوي|بنسلين|دواء)|allerg/i.test(clinicalText) &&
      /مضاد|أوجمنتين|اوجمنتين|بنسلين|سيف|antibiotic|augmentin|penicillin|amoxicillin|cef/i.test(clinicalText)
    ) {
      pushUnique(
        isEn
          ? {
              label: 'Any drug allergies?',
              mode: 'send',
              promptText: 'Patient has a penicillin allergy — what is the alternative?',
            }
          : {
              label: 'في حساسية أدوية؟',
              mode: 'send',
              promptText: 'يوجد حساسية من البنسلين — ما البديل؟',
            }
      );
    }
  }

  return out.slice(0, 3);
}

function buildDeterministicFallbackSynthesis({
  cleanQuestion,
  plan,
  sources = [],
  verifiedCalculations = [],
  egyptianMarketMatches = [],
  language = 'ar',
}) {
  const isEn = language === 'en';
  // NEVER dump raw English PubMed/Europe PMC abstracts onto the doctor's screen!
  // Only build a concise resident card from code-verified calculations and local Etmaen KB protocols.
  const arabicKbSources = sources.filter(
    (s) => s.tier === 'etmaen_kb' && /[\u0600-\u06FF]/.test(String(s.excerpt || ''))
  );
  if (verifiedCalculations.length === 0 && arabicKbSources.length === 0) {
    return null;
  }

  const primaryKb = arabicKbSources[0];
  const kbText = String(primaryKb?.excerpt || '');

  // Extract concise Red Flags from Arabic Etmaen KB if present
  const redFlagsMatch = kbText.match(/Red Flags\s*:\s*([^•]+)/i);
  const extractedRedFlags = redFlagsMatch
    ? redFlagsMatch[1]
        .split(/[|؛\n]/)
        .map((r) => r.trim())
        .filter((r) => r.length >= 4)
        .slice(0, 3)
    : [];

  // Extract concise Arabic advice/pearl from Etmaen KB if present
  const tipMatch = kbText.match(/(?:نصائح|تنبيه|قاعدة|القاعدة الذهبية)\s*:\s*([^•]+)/i);
  const clinicalPearl = !isEn && tipMatch ? tipMatch[1].trim().slice(0, 180) : '';

  const shortCalcLine = verifiedCalculations
    .slice(0, 2)
    .map((c) => `${c.title.split('لوزن')[0].trim()}: ${c.result.split('(')[0].trim()}`)
    .join(' · ');

  const directAnswer = shortCalcLine
    ? `${shortCalcLine}.`
    : primaryKb
      ? isEn
        ? `${primaryKb.title} — concise summary from verified clinical protocol.`
        : `${primaryKb.title} — ملخص مختصر من بروتوكول اطمئن المعتمد.`
      : isEn
        ? 'Summary of code-verified calculations below.'
        : 'ملخص الجرعات المُتحقّق منها بالكود أدناه.';

  const summary_points = verifiedCalculations.slice(0, 3).map((c) => ({
    heading: c.title.split('لوزن')[0].trim(),
    text: `${c.result} — ${c.egyptianPractical}`,
    why_detail: c.formula ? `${c.formula} (${c.maxCap})` : undefined,
    citations: primaryKb ? [primaryKb.id] : sources[0] ? [sources[0].id] : [],
  }));

  // If no deterministic calculators fired, parse concise steps from Etmaen KB only
  if (summary_points.length === 0 && primaryKb) {
    const rxMatch = kbText.match(/(?:الروشتة|العلاج|الخطوات|خطة التعامل)\s*:\s*([^•]+)/i);
    const segments = (rxMatch ? rxMatch[1] : kbText)
      .split(/[|؛\n]/)
      .map((s) => s.trim())
      .filter((s) => s.length >= 8 && /[\u0600-\u06FF]/.test(s))
      .slice(0, 4);
    for (const seg of segments) {
      summary_points.push({
        heading: undefined,
        text: seg.slice(0, 170),
        why_detail: undefined,
        citations: [primaryKb.id],
      });
    }
  }

  const egyptianExamples = egyptianMarketMatches
    .slice(0, 4)
    .map((m) => `${m.name}${m.price > 0 ? ` (${m.price} ${isEn ? 'EGP' : 'ج.م'})` : ''}`);

  return {
    title: primaryKb?.title || cleanQuestion.slice(0, 90),
    clinicalIntent: plan?.clinicalIntent || 'general_qa',
    evidenceConfidence: verifiedCalculations.length > 0 || arabicKbSources.length > 0 ? 'high' : 'moderate',
    confidenceNote: isEn
      ? 'Concise summary from verified clinical calculator & protocol'
      : 'ملخص مختصر من بروتوكول اطمئن والحاسبة الرياضية',
    thinking_steps: isEn
      ? [
          'Extracted patient parameters from the active clinical case only',
          verifiedCalculations.length
            ? 'Computed exact dosages deterministically in code'
            : 'Reviewed verified protocol and attached references',
        ]
      : [
          'استخراج بيانات المريض من الحالة النشطة فقط',
          verifiedCalculations.length
            ? 'حساب الجرعات بدقة بالكود وفق البروتوكول المعتمد'
            : 'مراجعة بروتوكول اطمئن المحلي والمراجع المرفقة',
        ],
    red_flags: extractedRedFlags,
    directAnswer,
    dosingSummary: verifiedCalculations.map((c) => `${c.title}: ${c.result}`).join(' | '),
    summary_points,
    missing_info_chips: [],
    egyptianExamples,
    clinicalPearl,
    limitations: isEn
      ? 'Displayed verified calculator/protocol summary because the AI synthesis engine was temporarily unreachable.'
      : 'تم عرض المختصر الموثّق من بروتوكول اطمئن والحاسبة بسبب تعذر الوصول المؤقت لمحرك الصياغة الذكي.',
    relatedQuestions: [],
    glossary: [],
    canConvertToStudyDeck: false,
  };
}

export default async function handler(req, res) {
  const corsAllowed = applyCorsHeaders(
    req,
    res,
    'X-Clinical-Model-Used, X-Clinical-Reviewer, X-Clinical-Router-Mode, X-Clinical-Audit-Status, X-Clinical-Refine-Loops, X-Clinical-Budget-Guard, X-Clinical-Crag, X-Clinical-Dual-Draft'
  );

  if (req.method === 'OPTIONS') return res.status(corsAllowed ? 204 : 403).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const requestStartedAt = Date.now();
  const requestDeadline = requestStartedAt + DEFAULT_BUDGET_MS;
  const museApiKey = process.env.MUSE_EMBER_API_KEY;
  const geminiApiKey = process.env.GEMINI_API_KEY;
  if (!museApiKey && !geminiApiKey) {
    return res.status(503).json({
      error: 'SERVICE_UNAVAILABLE',
      message: 'خدمة البحث الطبي الموثّق غير مهيّأة حالياً على الخادم.',
    });
  }

  let requestLanguage = 'ar';
  try {
    let body;
    try {
      body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    } catch {
      return res.status(400).json({ error: 'INVALID_JSON', message: 'صيغة الطلب غير صالحة.' });
    }
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return res.status(400).json({ error: 'INVALID_BODY', message: 'بيانات الطلب غير صالحة.' });
    }

    const language = body.language === 'en' ? 'en' : 'ar';
    requestLanguage = language;
    const isEn = language === 'en';

    let validImage = null;
    if (body.image != null) {
      const rawImage = typeof body.image === 'object' && !Array.isArray(body.image) ? body.image : null;
      const mimeRaw = String(rawImage?.mimeType || '').trim().toLowerCase();
      const mimeOk = /^image\/(jpeg|jpg|png|webp)$/.test(mimeRaw);
      const strippedBase64 =
        typeof rawImage?.data === 'string'
          ? rawImage.data.replace(/^data:image\/[a-z0-9.+-]+;base64,/i, '').replace(/\s+/g, '')
          : '';
      const base64Ok =
        strippedBase64.length > 50 &&
        strippedBase64.length <= 3_600_000 &&
        /^[A-Za-z0-9+/=]+$/.test(strippedBase64);

      if (!rawImage || !mimeOk || !base64Ok) {
        return res.status(400).json({
          error: 'INVALID_IMAGE',
          message: isEn
            ? 'Invalid or oversized image (JPG/PNG/WebP only).'
            : 'الصورة المرفقة غير صالحة أو حجمها أكبر من المسموح (صيغ JPG/PNG/WebP فقط).',
        });
      }
      validImage = {
        data: strippedBase64,
        mimeType: mimeRaw === 'image/jpg' ? 'image/jpeg' : mimeRaw,
      };
    }

    let rawQuestion = String(body.question || body.query || body.message || '').trim();
    if (!rawQuestion && validImage) {
      rawQuestion = isEn
        ? 'Read and interpret the attached lab report or ECG image, highlight abnormal values, red flags, and immediate ER next steps.'
        : 'اقرأ وفَسّر صورة التحليل أو رسم القلب المرفقة، وحدد القيم غير الطبيعية وعلامات الخطر والخطوة العملية التالية في الاستقبال.';
    }

    const rotation =
      typeof body.rotation === 'string' && ROTATION_NAMES[body.rotation] ? body.rotation : 'emergency';
    const patientContext =
      body.patientContext && typeof body.patientContext === 'object' && !Array.isArray(body.patientContext)
        ? body.patientContext
        : {};
    const history = normalizeHistory(body.history);
    const skipClarification = body.skip_clarification === true || body.skipClarification === true;
    const clarificationText = formatClarificationAnswersForClinicalText(body.clarification_answers);
    const originalQuestionRaw =
      typeof body.original_question === 'string' && body.original_question.trim().length >= 2
        ? body.original_question.trim()
        : rawQuestion;

    const minQuestionLen = history.length > 0 ? 1 : 2;
    if (originalQuestionRaw.length < minQuestionLen && rawQuestion.length < minQuestionLen) {
      return res.status(400).json({
        error: 'QUESTION_REQUIRED',
        message: isEn
          ? 'Enter a clear clinical question or attach a lab/ECG image.'
          : 'اكتب سؤالاً طبياً واضحاً أو أرفق صورة تحليل/رسم قلب.',
      });
    }
    if (originalQuestionRaw.length > 1500 || rawQuestion.length > 1500) {
      return res.status(400).json({
        error: 'QUESTION_TOO_LONG',
        message: isEn
          ? 'Message is too long (maximum 1500 characters).'
          : 'الرسالة طويلة جداً (الحد الأقصى 1500 حرف).',
      });
    }

    if (clarificationText && !rawQuestion.includes(clarificationText)) {
      rawQuestion = isEn
        ? `${originalQuestionRaw}\nDoctor-specified details: ${clarificationText}`
        : `${originalQuestionRaw}\nالبيانات المحددة من الطبيب: ${clarificationText}`;
    }
    if (rawQuestion.length > 2400) {
      rawQuestion = rawQuestion.slice(0, 2400);
    }

    // Stage 0: Strip PHI
    const { cleanText: cleanQuestion, phiStripped } = stripPHI(rawQuestion);

    // Stage 0A: STRICT TOP-LEVEL CONVERSATIONAL vs CLINICAL GATE
    // Executes BEFORE RAG, BEFORE Egyptian drug/price lookup, BEFORE dose calculator,
    // and BEFORE loading or injecting ANY previous clinical history (zero OB/GYN/Peds bleed!).
    const topIntent = await classifyTopLevelIntent({
      cleanQuestion,
      hasImage: Boolean(validImage),
      hasClinicalHistory: filterClinicalHistoryOnly(history).length > 0,
      museApiKey,
      geminiApiKey,
    });

    // STRICT CODE-LEVEL EARLY RETURN FOR CONVERSATIONAL MESSAGES:
    if (topIntent.intent === 'CONVERSATIONAL') {
      const chatResult = await buildConversationalChatResponse({
        museApiKey,
        geminiApiKey,
        cleanQuestion,
        language,
      });
      res.setHeader('X-Clinical-Model-Used', chatResult.modelUsed);
      res.setHeader('X-Clinical-Router-Mode', 'CONVERSATIONAL');
      res.setHeader('X-Clinical-Reviewer', `skipped:${topIntent.reason}`);
      return res.status(200).json(chatResult.payload);
    }

    // Stage 0B (CLINICAL ONLY): Determine NEW_CLINICAL_CASE vs FOLLOW_UP_SAME_CASE boundary
    const routeDecision = routeIntentAndCaseBoundary({
      cleanQuestion,
      history,
      hasImage: Boolean(validImage),
    });

    // Stage 0C: Clinical Completeness Gate (Vera-Health-style pre-answer triage)
    // Runs ONLY for NEW clinical questions without image and when skip_clarification !== true.
    // Returns early in <1.5s WITHOUT running heavy RAG or drug lookup when critical decision-changing data is missing.
    if (!skipClarification && !validImage && routeDecision.mode === 'NEW_CLINICAL_CASE') {
      const prelimParams = extractPatientParamsFromText(
        cleanQuestion,
        history.length > 0 ? {} : patientContext
      );
      const completeness = await evaluateClinicalCompleteness({
        cleanQuestion,
        params: prelimParams,
        hasImage: false,
        skipClarification: false,
        isFollowUp: false,
        museApiKey,
      });

      if (completeness.needsClarification && completeness.questions?.length > 0) {
        const cardData = isEn
          ? await translateClarificationCardToEn({
              intro: completeness.intro || 'To tailor the exact dose and clinical plan, please specify:',
              questions: completeness.questions,
              museApiKey,
              geminiApiKey,
              remainingMs: remainingBudgetMs(requestDeadline, 5500),
            })
          : {
              intro: completeness.intro || 'لتدقيق الجرعة والخطة بأعلى دقة، حدد التالي:',
              questions: completeness.questions,
            };
        res.setHeader('X-Clinical-Model-Used', completeness.source || 'curated_triage');
        res.setHeader('X-Clinical-Router-Mode', 'CLARIFICATION_CARD');
        res.setHeader('X-Clinical-Reviewer', 'skipped:clarification_card');
        return res.status(200).json({
          id: `qa-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          response_type: 'clarification_card',
          router_mode: 'NEW_CLINICAL_CASE',
          question: cleanQuestion,
          intro: cardData.intro,
          questions: cardData.questions,
          phiStripped,
          createdAt: new Date().toISOString(),
        });
      }
    }

    // Prior messages belonging STRICTLY to the current active case (empty for NEW_CLINICAL_CASE!)
    const priorActiveCaseMessages =
      routeDecision.mode === 'NEW_CLINICAL_CASE'
        ? []
        : routeDecision.active_case_messages.slice(0, -1);

    // Stage 1: Clinical Query Rewriter (Muse Ember reasoning_effort="medium", temp=1.0, top_p=1.0)
    // Generates 2-3 precision search queries (generic drug names, English clinical terms, synonyms)
    // while strictly honoring active_case_messages isolation.
    const currentFallbackPlan = regexFallbackPlan(cleanQuestion);
    const episodeUserTextsPrelim = priorActiveCaseMessages
      .filter((h) => h.role === 'user')
      .map((h) => h.text)
      .join(' ');
    const episodeFallbackPlan =
      priorActiveCaseMessages.length > 0
        ? regexFallbackPlan(`${episodeUserTextsPrelim} ${cleanQuestion}`.trim())
        : currentFallbackPlan;

    let stage1Telemetry = null;
    let plan;
    if (museApiKey) {
      const rewritten = await rewriteClinicalQueries({
        apiKey: museApiKey,
        model: PRIMARY_MUSE_MODEL,
        cleanQuestion,
        episodeHistory: priorActiveCaseMessages,
        fallbackPlan:
          priorActiveCaseMessages.length > 0 && isExplicitFollowUpPhrase(cleanQuestion)
            ? episodeFallbackPlan
            : currentFallbackPlan,
        remainingMs: remainingBudgetMs(requestDeadline, 12_000),
      });
      stage1Telemetry = { usage: rewritten.usage, latencyMs: rewritten.latencyMs };

      const rewriterMarkedNew =
        priorActiveCaseMessages.length === 0 ||
        (rewritten.caseRelation === 'new_case' && !isExplicitFollowUpPhrase(cleanQuestion));
      const activeFb = rewriterMarkedNew ? currentFallbackPlan : episodeFallbackPlan;
      const mergedGenerics = Array.from(
        new Set([
          ...(rewritten.drugGenerics || []),
          ...(rewriterMarkedNew
            ? currentFallbackPlan.drugGenerics
            : rewritten.drugGenerics?.length
              ? []
              : activeFb.drugGenerics),
        ])
      ).slice(0, 6);
      const mergedQueries = Array.from(
        new Set([
          ...(rewritten.searchQueries || []),
          ...(activeFb.matched && activeFb.englishQuery ? [activeFb.englishQuery] : []),
        ])
      ).slice(0, 3);

      plan = {
        caseRelation: rewriterMarkedNew ? 'new_case' : 'same_case_followup',
        searchQueries: mergedQueries.length ? mergedQueries : [activeFb.englishQuery],
        englishQuery: mergedQueries[0] || activeFb.englishQuery,
        drugGenerics: mergedGenerics,
        conditionKeywords:
          rewritten.conditionKeywords?.length > 0 ? rewritten.conditionKeywords : activeFb.conditionKeywords,
        clinicalIntent: rewritten.clinicalIntent || activeFb.clinicalIntent,
        patientOverrides: rewritten.patientOverrides || {},
      };
    } else {
      const legacyPlan = await runQueryPlanner(
        '',
        geminiApiKey,
        cleanQuestion,
        priorActiveCaseMessages,
        requestDeadline
      );
      plan = {
        ...legacyPlan,
        searchQueries: [legacyPlan.englishQuery].filter(Boolean),
      };
    }

    if (
      !validImage &&
      String(plan.clinicalIntent || '').toLowerCase() === 'chitchat_greeting' &&
      !MEDICAL_SIGNAL_RE.test(normalizeArabicLite(cleanQuestion))
    ) {
      const chatResult = await buildConversationalChatResponse({
        museApiKey,
        geminiApiKey,
        cleanQuestion,
        language,
      });
      res.setHeader('X-Clinical-Model-Used', chatResult.modelUsed);
      res.setHeader('X-Clinical-Router-Mode', 'CONVERSATIONAL');
      res.setHeader('X-Clinical-Reviewer', 'skipped:planner_chitchat');
      return res.status(200).json(chatResult.payload);
    }

    const finalRouterMode =
      routeDecision.mode === 'NEW_CLINICAL_CASE' || plan.caseRelation === 'new_case'
        ? 'NEW_CLINICAL_CASE'
        : 'FOLLOW_UP_SAME_CASE';
    const isNewCase = finalRouterMode === 'NEW_CLINICAL_CASE';

    // STRICT ISOLATION: active_case_messages contains ONLY [latest_message] on NEW_CLINICAL_CASE,
    // or ONLY turns from the most recent NEW_CLINICAL_CASE onward on FOLLOW_UP_SAME_CASE.
    const activeHistory = isNewCase ? [] : priorActiveCaseMessages;
    const episodeUserTexts = activeHistory
      .filter((h) => h.role === 'user')
      .map((h) => h.text)
      .join(' ');
    const activeClinicalText = isNewCase
      ? cleanQuestion
      : `${episodeUserTexts} ${cleanQuestion}`.trim();

    // Protect deterministic dose calculator & RAG against stale weights/ages from older cases
    const effectivePatientContext = isNewCase && history.length > 0 ? {} : patientContext;
    const currentRegexParams = extractPatientParamsFromText(
      cleanQuestion,
      effectivePatientContext
    );
    const episodeBackfillParams = isNewCase
      ? null
      : extractPatientParamsFromText(episodeUserTexts, {});
    const params = mergeEpisodePatientParams(
      currentRegexParams,
      episodeBackfillParams,
      plan.patientOverrides,
      cleanQuestion
    );

    // Parallel Multi-Query Retrieval (Egyptian Drugs #6 + PubMed #9 + Europe PMC #10 + OpenFDA #11)
    // + Deterministic JS Clinical Calculators (#7 -> CALC-*) + Pre-Synthesis Egyptian Safety Guardrails (#8 -> SAFETY-*)
    const [initialEvidence, verifiedCalculations, prelimSafetyAlerts] = await Promise.all([
      retrieveAndMergeMultiQueryEvidence({
        question: activeClinicalText,
        searchQueries: plan.searchQueries || [plan.englishQuery],
        conditionKeywords: plan.conditionKeywords,
        drugGenerics: plan.drugGenerics,
        rotation,
        params,
      }),
      Promise.resolve(
        runDeterministicCalculations({
          question: activeClinicalText,
          drugGenerics: plan.drugGenerics,
          params,
        })
      ),
      Promise.resolve(
        runClinicalSafetyGuardrails({
          question: activeClinicalText,
          params,
          drugGenerics: plan.drugGenerics,
          answerText: '',
        })
      ),
    ]);

    // Stage 1.5 — Corrective RAG (CRAG) Retrieval Grader (Muse Ember reasoning_effort="low", maxTokens=400)
    // Runs whenever elapsed < 15s and query is not a fabricated-drug trap.
    const cragOutcome = await runCragRetrievalGraderAndFallback({
      apiKey: museApiKey,
      model: PRIMARY_MUSE_MODEL,
      cleanQuestion: activeClinicalText,
      sources: initialEvidence.sources,
      egyptianMarketMatches: initialEvidence.egyptianMarketMatches,
      conditionKeywords: plan.conditionKeywords,
      drugGenerics: plan.drugGenerics,
      rotation,
      params,
      unmatchedRareEntityTrap: initialEvidence.unmatchedRareEntityTrap,
      startTimeMs: requestStartedAt,
    });

    const sources = cragOutcome.sources;
    const egyptianMarketMatches = cragOutcome.egyptianMarketMatches;
    const retrievalMs = initialEvidence.retrievalMs + (cragOutcome.crag?.latencyMs || 0);
    const cragTelemetry = cragOutcome.crag;

    // Build known patient tags & active history summary for shared cacheable prefix
    const knownPatientTags = [];
    if (params.weightKg) knownPatientTags.push(isEn ? `Weight: ${params.weightKg} kg` : `الوزن: ${params.weightKg} كجم`);
    if (params.ageMonths !== null) {
      knownPatientTags.push(
        isEn
          ? params.ageMonths < 1
            ? `Neonate (${Math.round(params.ageMonths * 30)} days)`
            : params.ageMonths < 24
              ? `Age: ${params.ageMonths} months`
              : `Age: ${(params.ageMonths / 12).toFixed(1).replace(/\.0$/, '')} years`
          : params.ageMonths < 1
            ? `حديث ولادة (${Math.round(params.ageMonths * 30)} يوم)`
            : params.ageMonths < 24
              ? `العمر: ${params.ageMonths} شهر`
              : `العمر: ${(params.ageMonths / 12).toFixed(1).replace(/\.0$/, '')} سنة`
      );
    }
    if (params.isPregnant) knownPatientTags.push(isEn ? 'Pregnant' : 'حامل');
    if (params.isLactating) knownPatientTags.push(isEn ? 'Lactating' : 'مرضعة');
    if (params.hasRenalImpairment) knownPatientTags.push(isEn ? 'Renal impairment' : 'قصور كلوي');
    if (isEn) {
      knownPatientTags.push(
        'MANDATORY OUTPUT LANGUAGE: Write ALL JSON prose fields (title, directAnswer, dosingSummary, summary_points, red_flags, missing_info_chips, egyptianExamples, clinicalPearl, limitations, thinking_steps, confidenceNote, glossary definitions) strictly in crisp hospital-grade medical English using standard abbreviations (q6h/q8h/q12h/q24h/OD/BID/TID/PRN/STAT/PO/IV/IM/SC/Neb). ZERO Arabic prose; keep Egyptian drug brands & EGP prices.'
      );
    }

    const activeHistoryBlock = activeHistory.length
      ? `- Active Case History:\n${activeHistory
          .slice(-6)
          .map((h) => `  - ${h.role === 'user' ? (isEn ? 'Doctor' : 'الطبيب') : (isEn ? 'Etmaen' : 'اطمئن')}: ${h.text.slice(0, 220)}`)
          .join('\n')}`
      : '';

    const pipelineQuestion = isEn
      ? `${cleanQuestion}\n[OUTPUT LANGUAGE REQUIREMENT: Respond strictly in crisp hospital-grade medical English across every JSON text field with zero Arabic prose; preserve Egyptian drug trade names & EGP prices.]`
      : cleanQuestion;

    // ==================== STAGES 2, 3, & 4: VERIFIED 4-STAGE MUSE EMBER RAG ====================
    let synthRes = { ok: false, status: 502, details: '' };
    let fourStageResult = null;
    let museFailedInPrimary = false;

    if (museApiKey) {
      fourStageResult = await runVerifiedGenerationAuditRefine({
        apiKey: museApiKey,
        model: PRIMARY_MUSE_MODEL,
        cleanQuestion: pipelineQuestion,
        hasImage: Boolean(validImage),
        validImage,
        rotationLabel: (isEn ? ROTATION_NAMES_EN[rotation] : ROTATION_NAMES[rotation]) || (isEn ? ROTATION_NAMES_EN.emergency : ROTATION_NAMES.emergency),
        knownPatientTags,
        activeHistoryBlock,
        sources,
        verifiedCalculations,
        egyptianMarketMatches,
        safetyAlerts: prelimSafetyAlerts,
        clinicalIntent: plan.clinicalIntent,
        stage1Telemetry,
        cragTelemetry,
        retrievalMs,
        rewrittenQueries: initialEvidence.queriesExecuted || plan.searchQueries || [],
        startTimeMs: requestStartedAt,
        budgetMs: DEFAULT_BUDGET_MS,
        maxRefinementLoops: DEFAULT_MAX_REFINEMENT_LOOPS,
      });

      if (fourStageResult.ok && fourStageResult.parsed) {
        synthRes = {
          ok: true,
          modelUsed: fourStageResult.modelUsed || PRIMARY_MUSE_MODEL,
          parsed: fourStageResult.parsed,
        };
      } else {
        museFailedInPrimary = true;
        synthRes = {
          ok: false,
          status: fourStageResult.status || 502,
          details: fourStageResult.details || '4-stage Muse Ember pipeline failed',
        };
      }
    }

    // Fallback to Gemini chain ONLY when Muse Ember is unconfigured or unavailable
    if ((!synthRes.ok || !synthRes.parsed) && geminiApiKey) {
      const synthPrompt = buildSynthesisPrompt({
        cleanQuestion,
        history: activeHistory,
        hasImage: Boolean(validImage),
        rotation,
        plan,
        params,
        sources,
        verifiedCalculations,
        egyptianMarketMatches,
        language,
      });

      let fallbackQualityRes = null;
      let geminiAuthFailed = false;
      for (const candidate of GEMINI_FALLBACK_CHAIN) {
        const budgetMs = remainingBudgetMs(requestDeadline, candidate.timeoutMs);
        if (budgetMs < 4000 || geminiAuthFailed) break;

        let attempt = await callGeminiJson(
          candidate.model,
          geminiApiKey,
          synthPrompt,
          0.1,
          budgetMs,
          CLINICAL_SYNTHESIS_SCHEMA,
          validImage,
          candidate.thinkingConfig
        );
        if (!attempt.ok && (attempt.status === 401 || attempt.status === 403)) {
          geminiAuthFailed = true;
          synthRes = attempt;
          break;
        }
        if (!attempt.ok && attempt.status === 400 && candidate.thinkingConfig) {
          const retryBudget = remainingBudgetMs(requestDeadline, candidate.timeoutMs);
          if (retryBudget >= 4000) {
            attempt = await callGeminiJson(
              candidate.model,
              geminiApiKey,
              synthPrompt,
              0.1,
              retryBudget,
              CLINICAL_SYNTHESIS_SCHEMA,
              validImage,
              null
            );
          }
        }
        if (!attempt.ok && attempt.status === 400) {
          const retryBudget = remainingBudgetMs(requestDeadline, candidate.timeoutMs);
          if (retryBudget >= 4000) {
            attempt = await callGeminiJson(
              candidate.model,
              geminiApiKey,
              synthPrompt,
              0.1,
              retryBudget,
              null,
              validImage,
              null
            );
          }
        }
        if (attempt.ok && attempt.parsed) {
          const hasValidPoints =
            Array.isArray(attempt.parsed.summary_points) &&
            attempt.parsed.summary_points.some(
              (pt) => pt && typeof (pt.text || pt.detail) === 'string' && String(pt.text || pt.detail).trim().length > 0
            );
          if (!hasValidPoints || hasGarbledArabicLatinGlue(attempt.parsed)) {
            if (!fallbackQualityRes) fallbackQualityRes = attempt;
            continue;
          }
          synthRes = attempt;
          break;
        }
        synthRes = attempt;
      }
      if ((!synthRes.ok || !synthRes.parsed) && fallbackQualityRes) {
        synthRes = fallbackQualityRes;
      }
    }

    if ((!synthRes.ok || !synthRes.parsed) && (sources.length > 0 || verifiedCalculations.length > 0)) {
      const conciseFallback = buildDeterministicFallbackSynthesis({
        cleanQuestion,
        plan,
        sources,
        verifiedCalculations,
        egyptianMarketMatches,
        language,
      });
      if (conciseFallback) {
        synthRes = {
          ok: true,
          modelUsed: 'deterministic-evidence-fallback',
          parsed: conciseFallback,
        };
      }
    }

    if (!synthRes.ok || !synthRes.parsed) {
      console.error('[api/ask] synthesis failed:', synthRes.status, String(synthRes.details || '').slice(0, 220));
      if (synthRes.status === 429) {
        return res.status(429).json({
          error: 'RATE_LIMIT_EXCEEDED',
          message: isEn
            ? 'Clinical engine rate limit reached temporarily. Wait a moment and try again.'
            : 'تم الوصول مؤقتاً للحد الأقصى لطلبات المحرك الطبي. انتظر لحظات وحاول مجدداً.',
        });
      }
      return res.status(502).json({
        error: 'CLINICAL_SYNTHESIS_FAILED',
        message: isEn
          ? 'Unable to synthesize the clinical answer right now. Please try again shortly.'
          : 'تعذر إتمام صياغة الإجابة الطبية الآن، حاول مرة أخرى بعد لحظات.',
      });
    }

    // Belt-and-suspenders guard: if English was requested and any Arabic prose leaked from prompt templates,
    // translate prose fields cleanly while keeping all doses, citations, and Egyptian trade names 100% verbatim.
    const parsed = isEn
      ? await ensureEnglishClinicalSynthesis({
          parsed: synthRes.parsed,
          museApiKey,
          geminiApiKey,
          remainingMs: remainingBudgetMs(requestDeadline, 8500),
        })
      : synthRes.parsed;
    const maxSrc = sources.length;

    // Stage 4: Sanitize citations (zero phantom citations!) + sync concise summary_points <-> keyPoints
    const directAnswer = sanitizeInlineCitations(parsed.directAnswer || '', maxSrc);
    const rawPoints = Array.isArray(parsed.summary_points) && parsed.summary_points.length > 0
      ? parsed.summary_points
      : Array.isArray(parsed.keyPoints)
        ? parsed.keyPoints
        : [];

    const summary_points = rawPoints.slice(0, 5).map((pt) => {
      const validCits = Array.isArray(pt?.citations)
        ? Array.from(
            new Set(
              pt.citations
                .map((n) => parseInt(n, 10))
                .filter((n) => Number.isFinite(n) && n >= 1 && n <= maxSrc)
            )
          )
        : [];
      const cleanHeading = pt?.heading
        ? sanitizeInlineCitations(
            String(pt.heading).replace(/^\s*\d+\s*[.)\-–:]\s+/, '').trim(),
            0
          )
        : undefined;
      const textVal = sanitizeInlineCitations(
        String(pt?.text || pt?.detail || '').replace(/^\s*\d+\s*[.)\-–:]\s+/, ''),
        maxSrc
      );
      const rawWhy = pt?.why_detail || pt?.why || pt?.whyNote;
      const whyVal = rawWhy ? sanitizeInlineCitations(rawWhy, maxSrc) : undefined;
      return {
        heading: cleanHeading || undefined,
        text: textVal,
        why_detail: whyVal,
        citations: validCits,
      };
    }).filter((pt) => pt.text.trim().length > 0);

    // Backward-compatible alias for existing consumers & evals
    const keyPoints = summary_points.map((sp) => ({
      heading: sp.heading || (isEn ? 'Clinical Action' : 'نقطة عملية'),
      detail: sp.text,
      whyNote: sp.why_detail,
      citations: sp.citations,
    }));

    const rawRedFlags = Array.isArray(parsed.red_flags)
      ? parsed.red_flags
      : Array.isArray(parsed.redFlags)
        ? parsed.redFlags
        : [];
    let red_flags = rawRedFlags
      .map((r) => sanitizeInlineCitations(String(r || '').trim(), maxSrc))
      .filter(Boolean)
      .slice(0, 3);

    // Stage 3.5: Zero-latency deterministic fatal-contradiction check BEFORE returning to doctor.
    // Checks each step individually so a disclaimer in one step never masks a dangerous order in another.
    const draftSteps = [
      directAnswer,
      ...summary_points.map((p) => `${p.heading || ''} ${p.text}`),
    ];
    const detectedFatalContradiction = draftSteps.some((step) => {
      const hasNegation = /ممنوع|تجنب|لا\s*تعط|وليس|ليس|خطر\s*إعطاء|\b(?:avoid|contraindicated|do\s+not|never|not\s+50%)\b/i.test(step);
      if (
        params.isNeonate &&
        /(?:أعطِ|اعط|ابدأ|جرعة|وريدي|عضلي|give|start|administer)[^.\n]{0,40}(?:ceftriaxone|سيفترياكسون|سيفاكسون)/i.test(step) &&
        !hasNegation
      ) {
        return true;
      }
      if (
        /(?:تحت\s*اللسان|sublingual)[^.\n]{0,35}(?:nifedipine|epilat|نيفيديبين|إيبيلات|ايبيلات)/i.test(step) &&
        !hasNegation
      ) {
        return true;
      }
      if (
        /uncomplicated|غير\s*مضاعف/i.test(activeClinicalText) &&
        /appendic|زائدة|زايدة|زايده/i.test(activeClinicalText) &&
        /(?:ceftriaxone|سيفترياكسون)[^.\n]{0,35}(?:كل\s*12\s*ساع|q12h)/i.test(step)
      ) {
        return true;
      }
      if (/mgso4\s*50%|كبريتات\s*الماغنيسيوم\s*50%/i.test(step) && !/ليس\s*50%|وليس\s*50%|تخفيف|not\s*50%|avoid\s*50%/i.test(step)) {
        return true;
      }
      return false;
    });

    const usedFourStageMuse = Boolean(fourStageResult?.ok && fourStageResult?.parsed);
    const reviewBudgetMs = remainingBudgetMs(requestDeadline, 10_000);
    let museReview;
    if (usedFourStageMuse) {
      const obs = fourStageResult.observability;
      museReview = {
        status:
          obs.auditorStatus === 'PASS'
            ? obs.refinementLoops > 0
              ? 'refined_verified'
              : 'audited_pass'
            : obs.auditorStatus.toLowerCase(),
        model: PRIMARY_MUSE_MODEL,
        reason: obs.budgetGuardNote || `loops_${obs.refinementLoops}`,
      };
    } else if (museFailedInPrimary || reviewBudgetMs < 4000) {
      museReview = {
        status: 'skipped',
        model: PRIMARY_MUSE_MODEL,
        reason: museFailedInPrimary ? 'primary_muse_unavailable' : 'deadline_budget',
      };
    } else if (detectedFatalContradiction || synthRes.modelUsed !== PRIMARY_MUSE_MODEL) {
      museReview = await runMuseEmberPeerReview({
        apiKey: museApiKey,
        cleanQuestion,
        params,
        verifiedCalculations,
        draft: {
          title: String(parsed.title || cleanQuestion).slice(0, 140),
          directAnswer,
          red_flags,
          summary_points,
        },
        timeoutMs: reviewBudgetMs,
      });
    } else {
      museReview = { status: 'primary', model: PRIMARY_MUSE_MODEL };
    }

    if (museReview.status === 'refined') {
      for (const fix of museReview.pointFixes || []) {
        if (summary_points[fix.index]) {
          summary_points[fix.index].text = sanitizeInlineCitations(fix.correctedText, maxSrc);
          if (keyPoints[fix.index]) {
            keyPoints[fix.index].detail = summary_points[fix.index].text;
          }
        }
      }
      if (museReview.addedRedFlag && red_flags.length < 3) {
        const cleanFlag = sanitizeInlineCitations(museReview.addedRedFlag, maxSrc);
        if (cleanFlag && !red_flags.includes(cleanFlag)) {
          red_flags = [...red_flags, cleanFlag].slice(0, 3);
        }
      }
    }

    const baseThinkingSteps =
      Array.isArray(parsed.thinking_steps) && parsed.thinking_steps.length > 0
        ? parsed.thinking_steps
            .map((s) => sanitizeInlineCitations(String(s || '').trim(), maxSrc))
            .filter(Boolean)
            .slice(0, 5)
        : isEn
          ? [
              'Analyzed clinical query and generated targeted biomedical searches',
              `Reviewed ${sources.length} verified references (PubMed, Europe PMC & OpenFDA)`,
              verifiedCalculations.length > 0
                ? 'Computed deterministic drug dosages, checked Egyptian safety guardrails, and matched Egyptian market brands'
                : 'Checked Egyptian clinical safety guardrails and matched local market brands & prices',
            ]
          : [
              'تحليل السؤال وإعادة صياغة استعلامات البحث الطبي',
              `مراجعة ${sources.length} مراجع عالمية موثّقة (PubMed وEurope PMC وOpenFDA)`,
              verifiedCalculations.length > 0
                ? 'حساب الجرعات الدوائية رياضياً بالكود وفحص الأمان المصري ومطابقة أدوية مصر'
                : 'فحص حواجز الأمان المصرية ومطابقة الأسماء التجارية والأسعار في أدوية مصر',
            ];

    const thinking_steps =
      usedFourStageMuse && fourStageResult?.observability?.auditorStatus === 'PASS'
        ? [
            ...baseThinkingSteps,
            fourStageResult.observability.refinementLoops > 0
              ? isEn
                ? `Independent adversarial clinical audit & verified refinement (${fourStageResult.observability.refinementLoops} pass) — Approved`
                : `تدقيق سريري مستقل (xhigh) وتنقيح موثّق (${fourStageResult.observability.refinementLoops} جولة) — معتمد`
              : isEn
                ? 'Independent adversarial audit against sources, calculations & safety rules — Approved'
                : 'تدقيق سريري مستقل ضد المراجع والحسابات وحواجز الأمان — معتمد',
          ].slice(0, 6)
        : museReview.status === 'approved' || museReview.status === 'refined'
          ? [
              ...baseThinkingSteps,
              museReview.status === 'refined'
                ? isEn
                  ? `Clinical peer review refinement: ${museReview.reviewSummary}`
                  : `مراجعة سريرية ثانية (Peer Review): ${museReview.reviewSummary}`
                : isEn
                  ? 'Second-pass clinical & dosing safety review — Approved'
                  : 'مراجعة سريرية ثانية للجرعات والأمان الدوائي — معتمد',
            ].slice(0, 6)
          : baseThinkingSteps;

    const missing_info_chips = enrichMissingInfoChips({
      chips: parsed.missing_info_chips,
      params,
      clinicalText: activeClinicalText,
      clinicalIntent: parsed.clinicalIntent || plan.clinicalIntent,
      language,
    });

    const combinedAnswerText = [
      directAnswer,
      parsed.dosingSummary || '',
      ...summary_points.map((k) => `${k.heading || ''} ${k.text}`),
    ].join(' ');

    // Post-synthesis Egyptian Market enrichment: if diagnosis-only question had no drugGenerics in Stage 2,
    // match the actual drugs prescribed in summary_points in <5ms so Egyptian brands & prices always appear!
    const allPrescribedGenerics = extractDrugGenericsFromSynthesizedText(combinedAnswerText, 10);
    let finalEgyptianMarketMatches = egyptianMarketMatches;
    if (finalEgyptianMarketMatches.length === 0 && allPrescribedGenerics.length > 0) {
      finalEgyptianMarketMatches = searchEgyptianMarket({
        question: /\bIV\b|وريدي|حقن|أمبول|امبول|فيال/i.test(combinedAnswerText) ? 'حقن فيال' : '',
        drugGenerics: allPrescribedGenerics.slice(0, 4),
        params,
      });
    }

    const safetyAlerts = runClinicalSafetyGuardrails({
      question: activeClinicalText,
      params,
      drugGenerics: Array.from(new Set([...plan.drugGenerics, ...allPrescribedGenerics])),
      answerText: combinedAnswerText,
    });

    const hasGuidelineOrFda = sources.some(
      (s) => s.tier === 'guideline' || s.tier === 'fda_label' || s.tier === 'systematic_review'
    );
    let evidenceConfidence = parsed.evidenceConfidence;
    if (evidenceConfidence !== 'high' && evidenceConfidence !== 'moderate' && evidenceConfidence !== 'limited') {
      evidenceConfidence =
        sources.length >= 3 && hasGuidelineOrFda ? 'high' : sources.length >= 1 ? 'moderate' : 'limited';
    }
    if (sources.length === 0 && verifiedCalculations.length === 0 && safetyAlerts.length === 0) {
      evidenceConfidence = 'limited';
    }

    res.setHeader('X-Clinical-Model-Used', synthRes.modelUsed || PRIMARY_MUSE_MODEL);
    res.setHeader('X-Clinical-Router-Mode', finalRouterMode);
    res.setHeader(
      'X-Clinical-Reviewer',
      `${museReview.model}:${museReview.status}${museReview.reason ? `:${museReview.reason}` : ''}`
    );
    // Cited-Only & Deduplicated Sources Footer: keep ONLY sources actually cited in the final answer,
    // deduplicate titles/PMIDs, and contiguously re-index [1..K] across text and sources array.
    const compacted = compactAndRemapCitedSources({
      sources,
      directAnswer,
      dosingSummary:
        typeof parsed.dosingSummary === 'string' && parsed.dosingSummary.trim()
          ? sanitizeInlineCitations(parsed.dosingSummary, maxSrc)
          : undefined,
      summary_points,
      red_flags,
      clinicalPearl: sanitizeInlineCitations(parsed.clinicalPearl || '', maxSrc),
      limitations: parsed.limitations
        ? sanitizeInlineCitations(String(parsed.limitations), maxSrc) || undefined
        : undefined,
      thinking_steps,
      language,
    });

    const finalSources = compacted.sources;
    const hasVerifiedEvidence =
      finalSources.length > 0 || verifiedCalculations.length > 0 || safetyAlerts.length > 0;
    const finalHasLocalRagMatch = hasVerifiedEvidence;
    const finalGeneralKnowledgeWarning = hasVerifiedEvidence
      ? undefined
      : isEn
        ? 'No matching verified references were found in PubMed, Europe PMC, or OpenFDA — please verify with official guidelines or a senior physician.'
        : 'لم يُعثر على مراجع طبية موثّقة مطابقة في PubMed أو Europe PMC أو OpenFDA — يُرجى مراجعة الجايدلاين الرسمي أو النايب.';

    if (fourStageResult?.observability) {
      res.setHeader('X-Clinical-Audit-Status', String(fourStageResult.observability.auditorStatus || 'UNKNOWN'));
      res.setHeader('X-Clinical-Refine-Loops', String(fourStageResult.observability.refinementLoops ?? 0));
      res.setHeader(
        'X-Clinical-Budget-Guard',
        String(fourStageResult.observability.budgetGuardNote || 'ok')
      );
      res.setHeader(
        'X-Clinical-Dual-Draft',
        fourStageResult.observability.dualDraft?.enabled
          ? fourStageResult.observability.dualDraft.draftBSucceeded
            ? 'dual:ab'
            : 'dual:a_only'
          : 'single:empty_ctx'
      );
      if (fourStageResult.observability.crag) {
        const c = fourStageResult.observability.crag;
        res.setHeader(
          'X-Clinical-Crag',
          c.ran ? (c.fallbackTriggered ? 'ran:fallback' : 'ran:sufficient') : `skipped:${c.skippedReason || 'gate'}`
        );
      }
    }
    const totalElapsedMs = Math.max(retrievalMs, Date.now() - requestStartedAt);
    return res.status(200).json({
      id: `qa-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      response_type: 'clinical_case',
      router_mode: finalRouterMode,
      responseMode: 'clinical',
      question: cleanQuestion,
      title: sanitizeInlineCitations(String(parsed.title || cleanQuestion), 0).slice(0, 140),
      clinicalIntent: String(parsed.clinicalIntent || plan.clinicalIntent),
      evidenceConfidence,
      confidenceNote: sanitizeInlineCitations(
        String(
          parsed.confidenceNote ||
            (finalSources.length
              ? isEn
                ? `Backed by ${finalSources.length} verified medical references`
                : `موثّق بـ ${finalSources.length} مراجع طبية`
              : isEn
                ? 'General clinical answer — verify with guidelines or your senior'
                : 'إجابة عامة — يُرجى مراجعة النايب أو المصادر الرسمية')
        ),
        0
      ),
      thinking_steps: compacted.thinking_steps,
      red_flags: compacted.red_flags,
      redFlags: compacted.red_flags,
      directAnswer: compacted.directAnswer,
      dosingSummary: compacted.dosingSummary,
      summary_points: compacted.summary_points,
      keyPoints: compacted.keyPoints,
      missing_info_chips,
      has_local_rag_match: finalHasLocalRagMatch,
      general_knowledge_warning: finalGeneralKnowledgeWarning,
      egyptianExamples: Array.isArray(parsed.egyptianExamples)
        ? parsed.egyptianExamples
            .map((x) => sanitizeInlineCitations(String(x || ''), 0))
            .filter(Boolean)
            .slice(0, 5)
        : [],
      clinicalPearl: compacted.clinicalPearl,
      limitations: compacted.limitations,
      relatedQuestions: Array.isArray(parsed.relatedQuestions)
        ? parsed.relatedQuestions.map(String).slice(0, 3)
        : [],
      glossary: Array.isArray(parsed.glossary)
        ? parsed.glossary
            .filter(
              (g) =>
                g &&
                typeof g === 'object' &&
                typeof g.term === 'string' &&
                g.term.trim().length > 0 &&
                typeof g.arabicMeaning === 'string' &&
                g.arabicMeaning.trim().length > 0
            )
            .slice(0, 8)
            .map((g) => ({
              term: g.term.trim().slice(0, 80),
              fullExpansion: typeof g.fullExpansion === 'string' ? g.fullExpansion.trim().slice(0, 140) : undefined,
              arabicMeaning: g.arabicMeaning.trim().slice(0, 140),
              clinicalNote: typeof g.clinicalNote === 'string' ? g.clinicalNote.trim().slice(0, 260) : '',
            }))
        : [],
      canConvertToStudyDeck: parsed.canConvertToStudyDeck !== false,
      sources: finalSources,
      verifiedCalculations,
      egyptianMarketMatches: finalEgyptianMarketMatches,
      safetyAlerts,
      phiStripped,
      retrievalMs: totalElapsedMs,
      createdAt: new Date().toISOString(),
    });
  } catch (err) {
    console.error('[api/ask] unexpected error:', err);
    return res.status(500).json({
      error: 'INTERNAL_SERVER_ERROR',
      message:
        requestLanguage === 'en'
          ? 'An unexpected error occurred during clinical search. Please try again.'
          : 'حدث خطأ غير متوقع أثناء البحث الطبي، حاول مرة أخرى.',
    });
  }
}
