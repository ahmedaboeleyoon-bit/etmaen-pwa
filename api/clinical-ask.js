// Vercel Serverless Function: /api/clinical-ask
// Vera-Health-inspired Evidence-First Clinical RAG + Deterministic Verification API.
// Uses:
//   Stage 0: PHI Scrubber (stripPHI) + regex patient param extractor
//   Stage 1: Fast Clinical Query Planner (gemini-3.5-flash-lite, temp 0.0, regex fallback)
//   Stage 2: Parallel Multi-Source Retrieval (Etmaen KB + 27,617 Egyptian DB + Europe PMC + PubMed + OpenFDA)
//            + Deterministic Code Calculations (mg/kg, ml volumes, Holliday-Segar, CrCl, Corrected Na)
//   Stage 3: Evidence-Bounded Clinical Synthesis (gemini-4-hydrogen, temp 0.1, fallback flash-lite)
//   Stage 4: Citation Sanitizer + 15-Rule Fatal Clinical Trap Guardrails

import { extractPatientParamsFromText, runDeterministicCalculations } from './_lib/clinicalCalculators.js';
import { runClinicalSafetyGuardrails, stripPHI } from './_lib/clinicalSafety.js';
import { retrieveAllEvidence } from './_lib/evidenceRetriever.js';

const PLANNER_MODEL = 'gemini-3.5-flash-lite';
const SYNTH_CHAIN = [
  { model: 'gemini-4-hydrogen', timeoutMs: 15000 },
  { model: 'gemini-3-flash-preview', timeoutMs: 13000 },
  { model: 'gemini-3.5-flash-lite', timeoutMs: 10000 },
];

const CLINICAL_SYNTHESIS_SCHEMA = {
  type: 'OBJECT',
  properties: {
    title: { type: 'STRING' },
    clinicalIntent: { type: 'STRING' },
    evidenceConfidence: { type: 'STRING', enum: ['high', 'moderate', 'limited'] },
    confidenceNote: { type: 'STRING' },
    directAnswer: { type: 'STRING' },
    dosingSummary: { type: 'STRING' },
    keyPoints: {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        properties: {
          heading: { type: 'STRING' },
          detail: { type: 'STRING' },
          whyNote: { type: 'STRING' },
          citations: { type: 'ARRAY', items: { type: 'INTEGER' } },
        },
        required: ['heading', 'detail'],
      },
    },
    redFlags: { type: 'ARRAY', items: { type: 'STRING' } },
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
  required: ['title', 'evidenceConfidence', 'directAnswer', 'keyPoints', 'redFlags', 'clinicalPearl'],
};

const ROTATION_NAMES = {
  emergency: 'الطوارئ والاستقبال',
  internal: 'الباطنة العامة',
  pediatrics: 'الأطفال',
  surgery: 'الجراحة العامة',
  obgyn: 'النساء والتوليد',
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
  [/التهاب\s*رئوي|سعال|نيمونيا/i, 'community acquired pneumonia antibiotic', ['amoxicillin', 'azithromycin']],
  [/أذن\s*وسطى|أذن/i, 'acute otitis media amoxicillin pediatric', ['amoxicillin']],
  [/لوز|حلق/i, 'acute streptococcal pharyngitis tonsillitis', ['amoxicillin', 'azithromycin']],
  [/مسالك\s*بولية|التهاب\s*بول|uti/i, 'urinary tract infection pregnancy pediatric antibiotic', ['nitrofurantoin', 'cefixime', 'cephalexin']],
  [/سيتال|باراسيتامول|بيرفالجان|خافض/i, 'paracetamol acetaminophen pediatric dosing', ['paracetamol']],
  [/بروفين|ايبوبروفين|إيبوبروفين/i, 'ibuprofen pediatric safety dosing', ['ibuprofen']],
  [/أوجمنتين|اوجمنتين|هايبيوتك/i, 'amoxicillin clavulanate pediatric dosing', ['amoxicillin', 'clavulanate']],
  [/سيفاكسون|سيفترياكسون|زوراكسون/i, 'ceftriaxone neonate contraindication dosing', ['ceftriaxone', 'cefotaxime']],
  [/أزيثرومايسين|زيثروماكس|زيسروسين/i, 'azithromycin pediatric dosing', ['azithromycin']],
  [/الضغط|تسمم\s*حمل|حمل/i, 'pregnancy hypertension preeclampsia management', ['methyldopa', 'labetalol', 'nifedipine']],
  [/جلطة|صدر|قلب|acs|stemi/i, 'acute coronary syndrome STEMI management', ['aspirin', 'clopidogrel', 'nitroglycerin']],
  [/فشل\s*كلوي|قصور\s*كلوي|كلى/i, 'chronic kidney disease drug dosing safety', []],
];

function regexFallbackPlan(question) {
  let englishParts = [];
  const generics = new Set();

  for (const [re, eng, gens] of ARABIC_TO_ENG_MAP) {
    if (re.test(question)) {
      englishParts.push(eng);
      for (const g of gens) generics.add(g);
    }
  }

  // Also grab any explicit English medical tokens directly from question
  const explicitEng = (question.match(/[A-Za-z][A-Za-z0-9-]{2,}/g) || []).filter(
    (w) => !/^(mg|kg|ml|iv|im|sc|po|the|and|for|with|in|to|of)$/i.test(w)
  );

  const englishQuery =
    englishParts.length > 0
      ? Array.from(new Set(`${englishParts.slice(0, 2).join(' ')} ${explicitEng.slice(0, 3).join(' ')}`.split(/\s+/))).slice(0, 6).join(' ')
      : explicitEng.length > 0
        ? explicitEng.slice(0, 5).join(' ')
        : 'pediatric emergency clinical practice guideline';

  return {
    englishQuery,
    drugGenerics: Array.from(generics).slice(0, 4),
    conditionKeywords: englishParts.slice(0, 3),
    clinicalIntent: 'general_qa',
  };
}

function extractJsonText(data) {
  const parts = data?.candidates?.[0]?.content?.parts || [];
  const textPart =
    parts.find((p) => p && !p.thought && typeof p.text === 'string') ||
    parts.find((p) => p && typeof p.text === 'string');
  return textPart?.text?.replace(/^```json\s*|\s*```$/g, '').trim() || '';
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

async function callGeminiJson(model, apiKey, promptText, temperature, timeoutMs, responseSchema = null) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  const generationConfig = {
    temperature,
    maxOutputTokens: 4096,
    responseMimeType: 'application/json',
  };
  if (responseSchema) {
    generationConfig.responseSchema = responseSchema;
  }

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: promptText }] }],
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
    if (!parsed || typeof parsed !== 'object') {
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

async function runQueryPlanner(apiKey, cleanQuestion, rotation) {
  const fallback = regexFallbackPlan(cleanQuestion);
  const prompt = `Extract clinical search intent from this medical question (${ROTATION_NAMES[rotation] || rotation}).
Question: "${cleanQuestion}"

Return ONLY valid JSON:
{
  "englishQuery": "3 to 6 concise high-signal English medical keywords for PubMed search (no booleans, no patient names)",
  "drugGenerics": ["english INN generic drug names mentioned or strongly implied, lowercase, e.g. dexamethasone, ceftriaxone, amoxicillin"],
  "conditionKeywords": ["1 to 4 English condition terms"],
  "clinicalIntent": "one of: dosing, therapy, diagnosis, lab_interpretation, safety_contraindication, general_qa",
  "patientOverrides": {
    "weightKg": null,
    "ageMonths": null,
    "isNeonate": false,
    "isPregnant": false,
    "isLactating": false,
    "hasRenalImpairment": false
  }
}`;

  const res = await callGeminiJson(PLANNER_MODEL, apiKey, prompt, 0.0, 8500);
  if (!res.ok || !res.parsed) return fallback;

  const p = res.parsed;
  const eng = typeof p.englishQuery === 'string' && p.englishQuery.trim().length >= 3
    ? p.englishQuery.trim()
    : fallback.englishQuery;
  const gens = Array.isArray(p.drugGenerics)
    ? Array.from(new Set([...p.drugGenerics.map((g) => String(g).toLowerCase().trim()), ...fallback.drugGenerics])).slice(0, 5)
    : fallback.drugGenerics;

  return {
    englishQuery: eng,
    drugGenerics: gens,
    conditionKeywords: Array.isArray(p.conditionKeywords) ? p.conditionKeywords : fallback.conditionKeywords,
    clinicalIntent: typeof p.clinicalIntent === 'string' ? p.clinicalIntent : fallback.clinicalIntent,
    patientOverrides: p.patientOverrides || {},
  };
}

function buildSynthesisPrompt({
  cleanQuestion,
  rotation,
  plan,
  params,
  sources,
  verifiedCalculations,
  egyptianMarketMatches,
}) {
  const sourcesBlock = sources
    .map(
      (s) =>
        `[${s.id}] (${s.tier}) Title: ${s.title}\nSource: ${s.journalOrSource} | Year: ${s.year}${s.pmid ? ` | PMID: ${s.pmid}` : ''}\nExcerpt: ${String(s.excerpt || '').slice(0, 520)}`
    )
    .join('\n\n');

  const calcBlock = verifiedCalculations.length
    ? verifiedCalculations
        .map(
          (c) =>
            `- ${c.title}: ${c.result} | عملياً في مصر: ${c.egyptianPractical} | السقف: ${c.maxCap}${c.warning ? ` | تحذير: ${c.warning}` : ''}`
        )
        .join('\n')
    : 'لا توجد معادلات محسوبة تلقائياً لهذا السؤال.';

  const marketBlock = egyptianMarketMatches.length
    ? egyptianMarketMatches
        .map(
          (m) =>
            `- ${m.name} (${m.arabic}) | المادة الفعالة: ${m.active} | السعر الرسمي: ${m.price > 0 ? `${m.price} ج.م` : 'غير مسعّر'} | الشكل: ${m.formLabel}`
        )
        .join('\n')
    : 'لا توجد مطابقة مباشرة في قائمة الأدوية المرفقة.';

  const patientProfileBits = [];
  if (params.weightKg) patientProfileBits.push(`الوزن: ${params.weightKg} كجم`);
  if (params.ageDays !== null) patientProfileBits.push(`العمر: ${params.ageDays} يوم${params.isNeonate ? ' (حديث ولادة ≤ 28 يوماً)' : ''}`);
  else if (params.ageMonths !== null) patientProfileBits.push(`العمر: ${params.ageMonths >= 12 ? `${(params.ageMonths / 12).toFixed(1).replace(/\.0$/, '')} سنة` : `${params.ageMonths} شهر`}`);
  if (params.isPregnant) patientProfileBits.push('حالة خاصة: حمل');
  if (params.isLactating) patientProfileBits.push('حالة خاصة: رضاعة طبيعية');
  if (params.hasRenalImpairment) patientProfileBits.push('حالة خاصة: قصور كلوي');

  return `أنت محرك القرار الإكلينيكي الموثّق لتطبيق «اطمئن» لأطباء الامتياز في مصر (بأسلوب Vera Health: إجابة مقيّدة بالمصادر المرفقة، بدقة إكلينيكية صارمة، بدون أي هلوسة).

السؤال: "${cleanQuestion}"
التخصص الحالي: ${ROTATION_NAMES[rotation] || rotation} | نوع السؤال: ${plan.clinicalIntent}
بيانات المريض المستخلصة: ${patientProfileBits.length ? patientProfileBits.join(' | ') : 'لم تُحدد بيانات وزن/عمر'}

===== المصادر الطبية المسترجعة (ممنوع اختراع أي مصدر أو PMID خارجها) =====
${sourcesBlock || '(لم تتوفر مصادر خارجية أو داخلية — التزم بقواعد الامتناع الآمن)'}

===== الحسابات الدوائية المُتحقَّق منها بالكود (استخدم أرقامها حرفياً ولا تعد حسابها!) =====
${calcBlock}

===== الأدوية المصرية المتوفرة وأسعارها الرسمية من قاعدة بيانات مصر =====
${marketBlock}

قواعد صارمة لا يجوز مخالفتها:
1) التوثيق بالاستشهادات [1]..[${sources.length || 1}]: أرفق أرقام المصادر داخل directAnswer و keyPoints[].detail بصيغة [1] أو [1][2] اعتماداً فقط على المصادر المسترجعة أعلاه. ممنوع استخدام أي رقم أكبر من ${sources.length} أو اختراع PMID أو رابط.
2) التطابق الحسابي والدوائي: إذا وُجدت نتائج في «الحسابات الدوائية المُتحقَّق منها»، انقل أرقامها (mg و ml والسقف الأقصى) بدقة، واذكر فقط الأسماء التجارية والأسعار الواردة في المصادر أو قاعدة بيانات مصر أعلاه.
3) تقييم قوة الدليل (evidenceConfidence): إذا غطّت المصادر المسترجعة السؤال بوضوح (خاصة وجود إرشادات guideline أو مراجعات systematic_review أو FDA أو بروتوكولات اطمئن)، اجعل evidenceConfidence: "high" أو "moderate"؛ واستخدم "limited" فقط إذا كانت المصادر فعلاً لا تجيب على السؤال مع توضيح ما يحتاج مراجعة النايب في limitations.
4) إذا توفرت مصادر ذات صلة، أشر إليها بأرقامها [1]..[${sources.length || 1}] داخل directAnswer و keyPoints[].detail.
5) اللغة: عربية طبية مصرية واضحة ومباشرة ومطمئنة، مع إبقاء المصطلحات الإنجليزية واضحة للقاموس.

أرجِع JSON صالحاً 100% بهذا الهيكل فقط:
{
  "title": "عنوان طبي دقيق ومختصر",
  "clinicalIntent": "${plan.clinicalIntent}",
  "evidenceConfidence": "high أو moderate أو limited",
  "confidenceNote": "جملة قصيرة توضح مستوى وقوة الأدلة المرجعية المسترجعة",
  "directAnswer": "إجابة مباشرة ومركزة في 2–4 أسطر موثّقة بأرقام المصادر [1][2]",
  "dosingSummary": "ملخص سريع للجرعة بالوزن والـ مل في مصر إن وُجد، أو نص فارغ",
  "keyPoints": [
    {
      "heading": "عنوان النقطة",
      "detail": "الشرح العملي الموثّق [1]",
      "whyNote": "السبب العلمي/الفسيولوجي المختصر لزر ليه؟",
      "citations": [1]
    }
  ],
  "redFlags": ["علامة خطر تستدعي التدخل الفوري أو استدعاء النائب"],
  "egyptianExamples": ["اسم تجاري مصري من السياق المرفق مع التركيز والسعر"],
  "clinicalPearl": "القاعدة الذهبية في سطر واحد",
  "limitations": "أي قيود في الأدلة أو تنبيه بضرورة التقييم السريري للنايب/الاستشاري",
  "relatedQuestions": ["سؤال متابعة سريري مهم 1", "سؤال متابعة 2", "سؤال متابعة 3"],
  "glossary": [
    {
      "term": "مصطلح إنجليزي ورد في النص",
      "fullExpansion": "الاسم الكامل",
      "arabicMeaning": "المعنى بالعربية",
      "clinicalNote": "ملاحظة سريرية سريعة"
    }
  ],
  "canConvertToStudyDeck": true
}`;
}

function sanitizeInlineCitations(text, maxSourceId) {
  if (!text) return '';
  if (maxSourceId <= 0) return String(text).replace(/\[\d+\]/g, '');
  return String(text).replace(/\[(\d+)\]/g, (full, numStr) => {
    const n = parseInt(numStr, 10);
    return n >= 1 && n <= maxSourceId ? `[${n}]` : '';
  });
}

function buildDeterministicFallbackSynthesis({
  cleanQuestion,
  plan,
  sources = [],
  verifiedCalculations = [],
  egyptianMarketMatches = [],
}) {
  const topSources = sources.slice(0, 3);
  const calcLines = verifiedCalculations
    .slice(0, 3)
    .map((c) => `${c.title}: ${c.result}`);

  const sourceSummaries = topSources
    .map((s) => `${s.excerpt} [${s.id}]`)
    .filter(Boolean);

  const directAnswerParts = [];
  if (calcLines.length > 0) {
    directAnswerParts.push(`نتائج الحساب الدوائي المُتحقّق بالكود: ${calcLines.join(' · ')}.`);
  }
  if (sourceSummaries.length > 0) {
    directAnswerParts.push(sourceSummaries[0]);
  }
  if (directAnswerParts.length === 0) {
    directAnswerParts.push('تم تجميع المصادر السريرية المسترجعة أدناه — راجع الإرشادات المرفقة واستشر النائب.');
  }

  const keyPoints = [
    ...verifiedCalculations.slice(0, 2).map((c) => ({
      heading: c.title,
      detail: `${c.result} — ${c.egyptianPractical}`,
      whyNote: c.formula ? `${c.formula} (${c.maxCap})` : undefined,
      citations: topSources[0] ? [topSources[0].id] : [],
    })),
    ...topSources.map((s) => ({
      heading: s.title,
      detail: `${s.excerpt} [${s.id}]`,
      citations: [s.id],
    })),
  ].slice(0, 5);

  const egyptianExamples = egyptianMarketMatches
    .slice(0, 4)
    .map((m) => `${m.name}${m.price > 0 ? ` (${m.price} ج.م)` : ''}`);

  const hasCalcOrStrongEvidence = verifiedCalculations.length > 0 || sources.length >= 2;

  return {
    title: cleanQuestion.slice(0, 90),
    clinicalIntent: plan?.clinicalIntent || 'general_qa',
    evidenceConfidence: hasCalcOrStrongEvidence ? 'moderate' : 'limited',
    confidenceNote: sources.length
      ? `تم عرض الملخص المباشر من ${sources.length} مراجع موثّقة والحساب الرياضي`
      : 'ملخص حسابي مباشر — يُنصح بمراجعة النائب',
    directAnswer: directAnswerParts.join(' '),
    dosingSummary: verifiedCalculations.map((c) => `${c.title}: ${c.result}`).join(' | '),
    keyPoints,
    redFlags: ['أي تدهور في العلامات الحيوية أو علامات عدم استجابة يستدعي استدعاء النائب فوراً.'],
    egyptianExamples,
    clinicalPearl: calcLines[0] || 'التحقق من الجرعة بالوزن والمراجع الرسمية قبل الإعطاء يحمي المريض.',
    limitations:
      'ملخص مباشر من الحاسبة الرياضية والمراجع المسترجعة بسبب ضغط مؤقت على محرك الصياغة — راجع المصادر المرفقة أدناه.',
    relatedQuestions: [],
    glossary: [],
    canConvertToStudyDeck: false,
  };
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader('Access-Control-Expose-Headers', 'X-Clinical-Model-Used');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const apiKey = process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      error: 'SERVICE_UNAVAILABLE',
      message: 'خدمة البحث الطبي الموثّق غير مهيّأة حالياً على الخادم.',
    });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const rawQuestion = String(body.question || body.query || '').trim();
    const rotation = typeof body.rotation === 'string' && ROTATION_NAMES[body.rotation] ? body.rotation : 'emergency';
    const patientContext = body.patientContext && typeof body.patientContext === 'object' ? body.patientContext : {};

    if (rawQuestion.length < 2) {
      return res.status(400).json({ error: 'QUESTION_REQUIRED', message: 'اكتب سؤالاً طبياً واضحاً.' });
    }
    if (rawQuestion.length > 1200) {
      return res.status(400).json({ error: 'QUESTION_TOO_LONG', message: 'السؤال طويل جداً (الحد الأقصى 1200 حرف).' });
    }

    // Stage 0: Strip PHI + extract patient parameters from text & explicit bar
    const { cleanText: cleanQuestion, phiStripped } = stripPHI(rawQuestion);
    const regexParams = extractPatientParamsFromText(cleanQuestion, patientContext);

    // Stage 1: Fast Clinical Query Planner (gemini-3.5-flash-lite, temp 0.0, fallback regex)
    const plan = await runQueryPlanner(apiKey, cleanQuestion, rotation);

    // Merge planner patient overrides safely (only fill missing fields)
    const ov = plan.patientOverrides || {};
    const params = {
      ...regexParams,
      weightKg: regexParams.weightKg ?? (typeof ov.weightKg === 'number' && ov.weightKg > 0 && ov.weightKg <= 250 ? ov.weightKg : null),
      ageMonths: regexParams.ageMonths ?? (typeof ov.ageMonths === 'number' && ov.ageMonths >= 0 ? ov.ageMonths : null),
      isNeonate: regexParams.isNeonate || Boolean(ov.isNeonate),
      isPregnant: regexParams.isPregnant || Boolean(ov.isPregnant),
      isLactating: regexParams.isLactating || Boolean(ov.isLactating),
      hasRenalImpairment: regexParams.hasRenalImpairment || Boolean(ov.hasRenalImpairment),
    };
    if (params.ageMonths !== null && params.ageMonths < 6) {
      params.isInfantUnder6m = true;
    }

    // Stage 2: Parallel Multi-Source Evidence Retrieval + Deterministic Math
    const [evidence, verifiedCalculations] = await Promise.all([
      retrieveAllEvidence({
        question: cleanQuestion,
        englishQuery: plan.englishQuery,
        conditionKeywords: plan.conditionKeywords,
        drugGenerics: plan.drugGenerics,
        rotation,
        params,
      }),
      Promise.resolve(
        runDeterministicCalculations({
          question: cleanQuestion,
          drugGenerics: plan.drugGenerics,
          params,
        })
      ),
    ]);

    const { sources, egyptianMarketMatches, retrievalMs } = evidence;

    // Stage 3: Evidence-Bounded Clinical Synthesis (temp 0.1)
    const synthPrompt = buildSynthesisPrompt({
      cleanQuestion,
      rotation,
      plan,
      params,
      sources,
      verifiedCalculations,
      egyptianMarketMatches,
    });

    let synthRes = { ok: false, status: 502, details: '' };
    for (const candidate of SYNTH_CHAIN) {
      let attempt = await callGeminiJson(
        candidate.model,
        apiKey,
        synthPrompt,
        0.1,
        candidate.timeoutMs,
        CLINICAL_SYNTHESIS_SCHEMA
      );
      if (!attempt.ok && attempt.status === 400) {
        attempt = await callGeminiJson(
          candidate.model,
          apiKey,
          synthPrompt,
          0.1,
          candidate.timeoutMs,
          null
        );
      }
      if (attempt.ok && attempt.parsed) {
        synthRes = attempt;
        break;
      }
      synthRes = attempt;
      if (attempt.status === 401 || attempt.status === 403) {
        break;
      }
    }

    if ((!synthRes.ok || !synthRes.parsed) && (sources.length > 0 || verifiedCalculations.length > 0)) {
      synthRes = {
        ok: true,
        modelUsed: 'deterministic-evidence-fallback',
        parsed: buildDeterministicFallbackSynthesis({
          cleanQuestion,
          plan,
          sources,
          verifiedCalculations,
          egyptianMarketMatches,
        }),
      };
    }

    if (!synthRes.ok || !synthRes.parsed) {
      return res.status(502).json({
        error: 'CLINICAL_SYNTHESIS_FAILED',
        message: 'تعذر إتمام صياغة الإجابة الطبية الآن، حاول مرة أخرى بعد لحظات.',
        details: String(synthRes.details || '').slice(0, 220),
      });
    }

    const parsed = synthRes.parsed;
    const maxSrc = sources.length;

    // Stage 4: Sanitize citations (zero phantom citations!) & run 15-rule safety guardrails
    const directAnswer = sanitizeInlineCitations(parsed.directAnswer || '', maxSrc);
    const keyPoints = Array.isArray(parsed.keyPoints)
      ? parsed.keyPoints.slice(0, 6).map((kp) => {
          const validCits = Array.isArray(kp?.citations)
            ? Array.from(
                new Set(
                  kp.citations
                    .map((n) => parseInt(n, 10))
                    .filter((n) => Number.isFinite(n) && n >= 1 && n <= maxSrc)
                )
              )
            : [];
          return {
            heading: String(kp?.heading || 'نقطة إكلينيكية'),
            detail: sanitizeInlineCitations(kp?.detail || '', maxSrc),
            whyNote: kp?.whyNote ? sanitizeInlineCitations(kp.whyNote, maxSrc) : undefined,
            citations: validCits,
          };
        })
      : [];

    const combinedAnswerText = [
      directAnswer,
      parsed.dosingSummary || '',
      ...keyPoints.map((k) => `${k.heading} ${k.detail}`),
    ].join(' ');

    const safetyAlerts = runClinicalSafetyGuardrails({
      question: cleanQuestion,
      params,
      drugGenerics: plan.drugGenerics,
      answerText: combinedAnswerText,
    });

    const hasGuidelineOrFda = sources.some((s) => s.tier === 'guideline' || s.tier === 'fda_label' || s.tier === 'systematic_review');
    let evidenceConfidence = parsed.evidenceConfidence;
    if (evidenceConfidence !== 'high' && evidenceConfidence !== 'moderate' && evidenceConfidence !== 'limited') {
      evidenceConfidence = sources.length >= 3 && hasGuidelineOrFda ? 'high' : sources.length >= 1 ? 'moderate' : 'limited';
    }
    if (sources.length === 0) {
      evidenceConfidence = 'limited';
    }

    res.setHeader('X-Clinical-Model-Used', synthRes.modelUsed || SYNTH_CHAIN[0].model);
    return res.status(200).json({
      id: `qa-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      question: cleanQuestion,
      title: String(parsed.title || cleanQuestion).slice(0, 140),
      clinicalIntent: String(parsed.clinicalIntent || plan.clinicalIntent),
      evidenceConfidence,
      confidenceNote: String(
        parsed.confidenceNote ||
          (sources.length
            ? `مدعوم بـ ${sources.length} مراجع طبية مُتحقّق منها`
            : 'إجابة عامة — يُرجى مراجعة النائب أو المصادر الرسمية')
      ),
      directAnswer,
      dosingSummary: typeof parsed.dosingSummary === 'string' && parsed.dosingSummary.trim()
        ? sanitizeInlineCitations(parsed.dosingSummary, maxSrc)
        : undefined,
      keyPoints,
      redFlags: Array.isArray(parsed.redFlags) ? parsed.redFlags.map(String).slice(0, 5) : [],
      egyptianExamples: Array.isArray(parsed.egyptianExamples)
        ? parsed.egyptianExamples.map(String).slice(0, 5)
        : [],
      clinicalPearl: sanitizeInlineCitations(parsed.clinicalPearl || '', maxSrc),
      limitations: parsed.limitations ? String(parsed.limitations) : undefined,
      relatedQuestions: Array.isArray(parsed.relatedQuestions)
        ? parsed.relatedQuestions.map(String).slice(0, 3)
        : [],
      glossary: Array.isArray(parsed.glossary) ? parsed.glossary.slice(0, 8) : [],
      canConvertToStudyDeck: parsed.canConvertToStudyDeck !== false,
      sources,
      verifiedCalculations,
      egyptianMarketMatches,
      safetyAlerts,
      phiStripped,
      retrievalMs,
      createdAt: new Date().toISOString(),
    });
  } catch (err) {
    return res.status(500).json({
      error: err instanceof Error ? err.message : 'Unexpected error',
      message: 'حدث خطأ غير متوقع أثناء البحث الطبي، حاول مرة أخرى.',
    });
  }
}
