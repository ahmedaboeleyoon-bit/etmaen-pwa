// Vercel Serverless Function: /api/ask
// Gemini-style Multi-Turn Evidence-First Clinical RAG + Anti-Hallucination API.
// Pipeline:
//   Stage 0: PHI Scrubber (stripPHI) + multi-turn clinical context & patient parameter extraction
//   Stage 1: Fast Clinical Query Planner (gemini-3.5-flash-lite, temp 0.0, regex fallback) with history context
//   Stage 2: Parallel Multi-Source Retrieval (Etmaen KB + 27,617 Egyptian DB + Europe PMC + PubMed + OpenFDA)
//            + Deterministic JS Clinical Calculators (mg/kg, ml volumes, Holliday-Segar, CrCl, Corrected Na)
//   Stage 3: Concise-First Anti-Hallucination Clinical Synthesis (multimodal Lab/ECG image support,
//            strict responseSchema, 3-model fallback chain, deterministic evidence fallback)
//   Stage 4: Citation Sanitizer + 15-Rule Fatal Clinical Trap Guardrails + Missing-Info Chip Enrichment

import { extractPatientParamsFromText, runDeterministicCalculations } from './_lib/clinicalCalculators.js';
import { runClinicalSafetyGuardrails, stripPHI } from './_lib/clinicalSafety.js';
import { retrieveAllEvidence } from './_lib/evidenceRetriever.js';

const PLANNER_MODEL = 'gemini-3.5-flash-lite';
const SYNTH_CHAIN = [
  { model: 'gemini-4-hydrogen', timeoutMs: 16000 },
  { model: 'gemini-3-flash-preview', timeoutMs: 13000 },
  { model: 'gemini-3.5-flash-lite', timeoutMs: 11000 },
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
        required: ['text'],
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
  [/جلطة|صدر|قلب|acs|stemi|ecg|رسم\s*قلب/i, 'acute coronary syndrome STEMI ECG management', ['aspirin', 'clopidogrel', 'nitroglycerin']],
  [/فشل\s*كلوي|قصور\s*كلوي|كلى/i, 'chronic kidney disease drug dosing safety', []],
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

async function callGeminiJson(
  model,
  apiKey,
  promptText,
  temperature,
  timeoutMs,
  responseSchema = null,
  imagePart = null
) {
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
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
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

function normalizeHistory(rawHistory) {
  if (!Array.isArray(rawHistory)) return [];
  const cleaned = [];
  for (const item of rawHistory.slice(-10)) {
    if (!item || (item.role !== 'user' && item.role !== 'assistant')) continue;
    const rawText = String(item.text || item.content || '').trim();
    if (!rawText) continue;
    const { cleanText } = stripPHI(rawText);
    cleaned.push({
      role: item.role,
      text: cleanText.slice(0, 750),
    });
  }
  return cleaned;
}

async function runQueryPlanner(apiKey, cleanQuestion, history, rotation) {
  const historyUserText = history
    .filter((h) => h.role === 'user')
    .map((h) => h.text)
    .join(' ');
  const combinedForFallback = `${historyUserText} ${cleanQuestion}`.trim();
  const fallback = regexFallbackPlan(combinedForFallback);

  const historySnippet =
    history.length > 0
      ? `\nRecent conversation context (last ${history.length} turns):\n${history
          .slice(-6)
          .map((h) => `- ${h.role === 'user' ? 'Doctor' : 'Assistant'}: ${h.text.slice(0, 220)}`)
          .join('\n')}`
      : '';

  const prompt = `Extract clinical search intent from this medical question (${ROTATION_NAMES[rotation] || rotation}).${historySnippet}
Latest doctor message: "${cleanQuestion}"

Combine the ongoing case context with the latest message so follow-ups (like providing a child's weight or pregnancy status) preserve the primary clinical condition!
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
  const eng =
    typeof p.englishQuery === 'string' && p.englishQuery.trim().length >= 3
      ? p.englishQuery.trim()
      : fallback.englishQuery;
  const gens = Array.isArray(p.drugGenerics)
    ? Array.from(
        new Set([
          ...p.drugGenerics.map((g) => String(g).toLowerCase().trim()).filter(Boolean),
          ...fallback.drugGenerics,
        ])
      ).slice(0, 5)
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
  history,
  hasImage,
  rotation,
  plan,
  params,
  sources,
  verifiedCalculations,
  egyptianMarketMatches,
}) {
  const sourceBlock = sources.length
    ? sources
        .map(
          (s) =>
            `[${s.id}] (${s.tier.toUpperCase()} · ${s.journalOrSource}${s.year ? ` ${s.year}` : ''}${s.pmid ? ` · PMID:${s.pmid}` : ''}) ${s.title}\nExcerpt: ${s.excerpt}`
        )
        .join('\n\n')
    : 'لم تُسترجع مصادر نصية مباشرة لهذا الاستعلام.';

  const calcBlock = verifiedCalculations.length
    ? verifiedCalculations
        .map(
          (c) =>
            `- ${c.title}: ${c.result} | عملياً في مصر: ${c.egyptianPractical} | المعادلة: ${c.formula} (${c.maxCap})${c.warning ? ` | تحذير: ${c.warning}` : ''}`
        )
        .join('\n')
    : 'لا توجد حسابات حتمية مفعّلة (تأكد من الوزن أو العمر أولاً عند الحاجة).';

  const marketBlock = egyptianMarketMatches.length
    ? egyptianMarketMatches
        .map(
          (m) =>
            `- ${m.name} (${m.arabic || m.active}) | ${m.formLabel} | السعر: ${m.price > 0 ? `${m.price} ج.م` : 'غير مسعّر'} | بدائل بنفس المادة: ${m.alternativesCount}`
        )
        .join('\n')
    : 'لا توجد نتائج أدوية مصرية مطابقة مباشرة.';

  const knownPatientTags = [];
  if (params.weightKg) knownPatientTags.push(`الوزن: ${params.weightKg} كجم`);
  if (params.ageMonths !== null) {
    knownPatientTags.push(
      params.ageMonths < 1
        ? `حديث ولادة (${Math.round(params.ageMonths * 30)} يوم)`
        : params.ageMonths < 24
          ? `العمر: ${params.ageMonths} شهر`
          : `العمر: ${(params.ageMonths / 12).toFixed(1).replace(/\.0$/, '')} سنة`
    );
  }
  if (params.isPregnant) knownPatientTags.push('حامل');
  if (params.isLactating) knownPatientTags.push('مرضعة');
  if (params.hasRenalImpairment) knownPatientTags.push('قصور كلوي');

  const historyBlock =
    history.length > 0
      ? `\n===== سجل المحادثة السابقة (آخر ${history.length} رسائل للحفاظ على السياق) =====\n${history
          .map((h) => `${h.role === 'user' ? 'الطبيب' : 'المساعد'}: ${h.text}`)
          .join('\n')}\n`
      : '';

  const imageInstruction = hasImage
    ? '\n- أرفق الطبيب صورة تحليل (Lab) أو رسم قلب (ECG): اقرأ فقط القيم الواضحة بصرياً، اذكر القيم غير الطبيعية وأهم الأسباب والخطوة التالية في الاستقبال، وإذا كانت الصورة غير واضحة فلا تخمّن أرقاماً إطلاقاً.'
    : '';

  return `# Role & Persona
أنت مساعد سريري ذكي (Clinical Decision Support) مخصص للأطباء وأطباء الامتياز في مصر (الراوند الحالي: ${ROTATION_NAMES[rotation] || rotation}).
أسلوبك: مباشر، عملي، وسريع القراءة (Action-First)، كأنك نائب أول (Senior Resident) بتدي تعليمات واضحة ومختصرة لزميلك في الاستقبال.

# Core Rules (قواعد صارمة لمنع الحشو والتكرار)
1. **صفر حشو وإنشاء:** ممنوع تماماً الجمل التمهيدية أو الإنشائية (مثل: "التقييم السريري السريع هو الأساس"، "يجب الانتباه جيداً"، "العلاج الأهم هو..."). ادخل في الأمر الطبي والجرعة فوراً.
2. **منع التكرار المطلق بين الأقسام:** ممنوع نهائياً تكرار نفس الدواء أو الجرعة أو التحذير في قسمين مختلفين (مثلاً: لا تكرر تحذير عدم حقن أدرينالين الاستنشاق داخل "الملاحظة الذهبية" ولا تكرر علامة خطرة داخل خطوات العلاج).
3. **إيجاز فائق (أقل من 15 كلمة لكل خطوة):** اجعل كل خطوة في summary_points أمراً تنفيذياً مباشراً في **أقل من 15 كلمة** (المادة الفعالة + الجرعة + المسار فقط، وبدون ترقيم يدوي داخل heading أو text). ضع كل الشرح العلمي والآلية ومبررات الجايدلاين داخل حقل \`why_detail\` (الخاص بزر "ليه؟").
4. **فصل الأسماء التجارية والأسعار:** اكتب المادة الفعالة والجرعة فقط داخل خطوات العلاج. الأسماء التجارية والأسعار المصرية تُوضع حصراً في القسم المخصص لها بالأسفل (egyptianExamples).
5. **تنبيهات دوائية خاصة بالحالة فقط:** عند ذكر تحذير دوائي (مثل تركيزات الأدرينالين في مصر)، اذكر فقط التركيز والجرعة وطريقة الإعطاء الخاصة **بالحالة الحالية**، وممنوع ذكر جرعات حالات أخرى (لا تذكر جرعة الحساسية المفرطة داخل حالة Croup).
6. **التركيز البصري على الجرعة:** استخدم التغليظ (**Bold**) للجرعات والأرقام والقرارات الحاسمة فقط، وليس للمصطلحات الإنجليزية العادية.
7. **عدم تكرار المصادر:** اذكر كل مصدر فريد مرة واحدة فقط في الاستشهادات [1]..[${sources.length || 1}]، وممنوع استخدام رقم أكبر من ${sources.length} أو اختراع PMID.
8. **منع التخمين (Anti-Hallucination):** ممنوع افتراض بيانات ناقصة للمريض (الوزن، العمر، الحمل/الرضاعة، الكلى، الحساسية). إذا وُجدت بيانات ناقصة حاسمة، قدّم الإطار الآمن للخط الأول وضع الأسئلة الناقصة في missing_info_chips (2 إلى 3 أسئلة قصيرة جداً من 3-4 كلمات، mode: "prefill" للأرقام مثل الوزن/العمر، و mode: "send" للخيارات الجاهزة).

# Response Structure (الهيكل الإلزامي للإجابة داخل JSON)
التزم بأقل عدد ممكن من الكلمات:
1. **title & directAnswer:** عنوان مباشر + حكم/ملخص سريري في سطر واحد قصير فقط (بدون تكرار تفاصيل الخطوات).
2. **red_flags:** بحد أقصى 3 عبارات قصيرة جداً (3–6 كلمات لكل نقطة) — تُذكر فقط لو الحالة طارئة، وإلا أرجِع [].
3. **summary_points (الأوامر التنفيذية الموحدة):**
   - 3 إلى 4 خطوات كحد أقصى، كل خطوة **أقل من 15 كلمة**: **المادة الفعالة/الإجراء + الجرعة الجاهزة للتنفيذ + المسار** (لا تكتب أرقاماً مثل "1." داخل heading أو text).
   - ضع كل التفسير العلمي والسبب الفسيولوجي داخل حقل \`why_detail\` لزر "ليه؟".
4. **clinicalPearl (ملاحظة ذهبية — اختياري جداً):** تُحجز حصراً لملاحظة سريرية غير بديهية (non-obvious bedside pearl) لم تُذكر إطلاقاً في red_flags أو summary_points أو تحذيرات الأدوية؛ وإذا لم توجد معلومة جديدة تماماً اتركها نصاً فارغاً "".
5. **egyptianExamples (الأسماء التجارية وأسعار مصر):** قائمة منظمة بالتركيزات الدقيقة والأسعار من قاعدة البيانات المرفقة.
6. **missing_info_chips (أسئلة تدقيق):** 2 إلى 3 أسئلة قصيرة جداً (3-4 كلمات) للبيانات الناقصة فقط (لا تسأل عن معلومة ذكرها الطبيب بالفعل).
7. **thinking_steps:** 3 إلى 4 خطوات تفكير سريري مختصرة جداً لشريط التفكير القابل للطي.

# Clinical Accuracy (الدقة السريرية للسوق المصري)
- تأكد من مطابقة التركيزات للمتوفر فعلياً في الصيدليات والمستشفيات المصرية (مثلاً: Dexamethasone أمبول 8mg/2ml وليس 5mg/1ml، Adrenaline أمبول 1mg/1ml).
- راجع الإملاء الطبي بدقة (مثلاً: Dexamethasone / ديكساميثازون، بدون أخطاء مطبعية).
- استخدم لغة عربية طبية سهلة ومفهومة مع الحفاظ على أسماء الأدوية والمصطلحات السريرية بالإنجليزية بدون أقواس زائدة.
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

أرجِع JSON صالحاً 100% مطابقاً للـ Schema المطلوب فقط.`;
}

function sanitizeInlineCitations(text, maxSourceId) {
  if (!text) return '';
  if (maxSourceId <= 0) return String(text).replace(/\[\d+\]/g, '');
  return String(text).replace(/\[(\d+)\]/g, (_full, numStr) => {
    const n = parseInt(numStr, 10);
    return n >= 1 && n <= maxSourceId ? `[${n}]` : '';
  });
}

function enrichMissingInfoChips({ chips, params, clinicalText, clinicalIntent }) {
  const out = [];
  const seen = new Set();
  const pushUnique = (item) => {
    if (!item || !item.label || !item.promptText) return;
    const key = item.label.trim().toLowerCase();
    if (seen.has(key) || out.length >= 3) return;
    seen.add(key);
    out.push({
      label: String(item.label).trim().slice(0, 42),
      mode: item.mode === 'prefill' ? 'prefill' : 'send',
      promptText: String(item.promptText).trim().slice(0, 90),
    });
  };

  for (const c of Array.isArray(chips) ? chips : []) {
    // Filter out chips asking for data we already clearly know
    const lbl = String(c?.label || '');
    if (params.weightKg && /وزن|weight/i.test(lbl)) continue;
    if (params.ageMonths !== null && /عمر|سن|age/i.test(lbl)) continue;
    if ((params.isPregnant || params.isLactating) && /حامل|حمل|مرضع|رضاع/i.test(lbl)) continue;
    if (params.hasRenalImpairment && /كل[ىي]|renal/i.test(lbl)) continue;
    pushUnique(c);
  }

  // Deterministic anti-hallucination safety net for missing critical pediatric/dosing parameters
  const needsDosingOrTherapy =
    clinicalIntent === 'dosing' ||
    clinicalIntent === 'therapy' ||
    /جرع|علاج|روشت|مضاد|أعمل إيه|اعمل ايه|أدي|ادي|شراب|أمبول|امبول/i.test(clinicalText);

  if (needsDosingOrTherapy) {
    if (params.isPediatric && !params.weightKg && !out.some((x) => /وزن/.test(x.label))) {
      pushUnique({
        label: 'الطفل وزنه كام؟',
        mode: 'prefill',
        promptText: 'وزن الطفل: ',
      });
    }
    if (params.isPediatric && params.ageMonths === null && !out.some((x) => /عمر|سن/.test(x.label))) {
      pushUnique({
        label: 'عمر الطفل كام؟',
        mode: 'prefill',
        promptText: 'عمر الطفل: ',
      });
    }
    if (
      !params.isPediatric &&
      !params.isPregnant &&
      !params.isLactating &&
      /حمل|سيدة|بنت|مريضة|مسالك|ضغط|uti|مضاد/i.test(clinicalText) &&
      !out.some((x) => /حامل|رضاع/.test(x.label))
    ) {
      pushUnique({
        label: 'حامل / مرضعة؟',
        mode: 'send',
        promptText: 'المريضة حامل — ما البديل الآمن؟',
      });
    }
    if (
      !params.hasRenalImpairment &&
      /مضاد|مسكن|ضغط|كلى|كبير|مسن|سكري|سكر|dka/i.test(clinicalText) &&
      !out.some((x) => /كل[ىي]/.test(x.label))
    ) {
      pushUnique({
        label: 'وظائف الكلى طبيعية؟',
        mode: 'send',
        promptText: 'وظائف الكلى طبيعية بدون قصور كلوي',
      });
    }
    if (!/حساسي[ةه]\s*(?:أدوي|بنسلين|دواء)/i.test(clinicalText) && /مضاد|أوجمنتين|اوجمنتين|بنسلين|سيف/i.test(clinicalText)) {
      pushUnique({
        label: 'في حساسية أدوية؟',
        mode: 'send',
        promptText: 'يوجد حساسية من البنسلين — ما البديل؟',
      });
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
}) {
  const topSources = sources.slice(0, 3);
  const calcLines = verifiedCalculations.slice(0, 3).map((c) => `${c.title}: ${c.result}`);
  const sourceSummaries = topSources.map((s) => `${s.excerpt} [${s.id}]`).filter(Boolean);

  const directAnswerParts = [];
  if (calcLines.length > 0) {
    directAnswerParts.push(`نتائج الحساب الدوائي المُتحقّق بالكود: ${calcLines.join(' · ')}.`);
  }
  if (sourceSummaries.length > 0) {
    directAnswerParts.push(sourceSummaries[0]);
  }
  if (directAnswerParts.length === 0) {
    directAnswerParts.push(
      'تم تجميع المصادر السريرية المسترجعة أدناه — راجع الإرشادات المرفقة واستشر النائب.'
    );
  }

  const summary_points = [
    ...verifiedCalculations.slice(0, 2).map((c) => ({
      heading: c.title,
      text: `${c.result} — ${c.egyptianPractical}`,
      why_detail: c.formula ? `${c.formula} (${c.maxCap})` : undefined,
      citations: topSources[0] ? [topSources[0].id] : [],
    })),
    ...topSources.map((s) => ({
      heading: s.title,
      text: `${s.excerpt} [${s.id}]`,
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
    thinking_steps: [
      'استخراج المعطيات الإكلينيكية من الرسالة وسياق المحادثة',
      `استرجاع ${sources.length} مراجع موثّقة وفحص قاعدة الأدوية المصرية`,
      verifiedCalculations.length
        ? 'تشغيل الحاسبات الدوائية الحتمية بالكود للتحقق من الجرعات والسقف الأقصى'
        : 'مراجعة قواعد الأمان السريري وموانع الاستعمال',
    ],
    red_flags: ['أي تدهور في العلامات الحيوية أو عدم استجابة أولية يستدعي استدعاء النائب فوراً.'],
    directAnswer: directAnswerParts.join(' '),
    dosingSummary: verifiedCalculations.map((c) => `${c.title}: ${c.result}`).join(' | '),
    summary_points,
    missing_info_chips: [],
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
    const rawImage = body.image && typeof body.image === 'object' ? body.image : null;
    const validImage =
      rawImage &&
      typeof rawImage.data === 'string' &&
      rawImage.data.length > 50 &&
      rawImage.data.length <= 4_800_000 &&
      /^image\/(jpeg|jpg|png|webp)$/i.test(String(rawImage.mimeType || ''))
        ? {
            data: rawImage.data.replace(/^data:image\/[a-z]+;base64,/i, ''),
            mimeType: String(rawImage.mimeType).toLowerCase() === 'image/jpg' ? 'image/jpeg' : String(rawImage.mimeType).toLowerCase(),
          }
        : null;

    let rawQuestion = String(body.question || body.query || body.message || '').trim();
    if (!rawQuestion && validImage) {
      rawQuestion =
        'اقرأ وفَسّر صورة التحليل أو رسم القلب المرفقة، وحدد القيم غير الطبيعية وعلامات الخطر والخطوة العملية التالية في الاستقبال.';
    }

    const rotation =
      typeof body.rotation === 'string' && ROTATION_NAMES[body.rotation] ? body.rotation : 'emergency';
    const patientContext =
      body.patientContext && typeof body.patientContext === 'object' ? body.patientContext : {};
    const history = normalizeHistory(body.history);

    if (rawQuestion.length < 2) {
      return res.status(400).json({ error: 'QUESTION_REQUIRED', message: 'اكتب سؤالاً طبياً واضحاً أو أرفق صورة تحليل/رسم قلب.' });
    }
    if (rawQuestion.length > 1500) {
      return res.status(400).json({ error: 'QUESTION_TOO_LONG', message: 'الرسالة طويلة جداً (الحد الأقصى 1500 حرف).' });
    }

    // Stage 0: Strip PHI + fuse multi-turn patient context
    const { cleanText: cleanQuestion, phiStripped } = stripPHI(rawQuestion);
    const historyUserTexts = history
      .filter((h) => h.role === 'user')
      .map((h) => h.text)
      .join(' ');
    const combinedClinicalText = `${historyUserTexts} ${cleanQuestion}`.trim();
    const regexParams = extractPatientParamsFromText(combinedClinicalText, patientContext);

    // Stage 1: Fast Clinical Query Planner with multi-turn context
    const plan = await runQueryPlanner(apiKey, cleanQuestion, history, rotation);

    const ov = plan.patientOverrides || {};
    const params = {
      ...regexParams,
      weightKg:
        regexParams.weightKg ??
        (typeof ov.weightKg === 'number' && ov.weightKg > 0 && ov.weightKg <= 250 ? ov.weightKg : null),
      ageMonths:
        regexParams.ageMonths ??
        (typeof ov.ageMonths === 'number' && ov.ageMonths >= 0 ? ov.ageMonths : null),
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
        question: combinedClinicalText,
        englishQuery: plan.englishQuery,
        conditionKeywords: plan.conditionKeywords,
        drugGenerics: plan.drugGenerics,
        rotation,
        params,
      }),
      Promise.resolve(
        runDeterministicCalculations({
          question: combinedClinicalText,
          drugGenerics: plan.drugGenerics,
          params,
        })
      ),
    ]);

    const { sources, egyptianMarketMatches, retrievalMs } = evidence;
    const hasLocalRagMatch = sources.some((s) => s.tier === 'etmaen_kb');
    const generalKnowledgeWarning = hasLocalRagMatch
      ? undefined
      : sources.length > 0
        ? 'مستند على مراجع عالمية محكّمة (بدون بروتوكول محلي مطابق في قاعدة اطمئن) — يُنصح بمراجعة النايب.'
        : 'معلومة طبية عامة بدون مرجع محلي مطابق — تأكد مع النايب أو الجايدلاين الرسمي قبل التطبيق.';

    // Stage 3: Evidence-Bounded Concise-First Clinical Synthesis
    const synthPrompt = buildSynthesisPrompt({
      cleanQuestion,
      history,
      hasImage: Boolean(validImage),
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
        CLINICAL_SYNTHESIS_SCHEMA,
        validImage
      );
      if (!attempt.ok && attempt.status === 400) {
        attempt = await callGeminiJson(
          candidate.model,
          apiKey,
          synthPrompt,
          0.1,
          candidate.timeoutMs,
          null,
          validImage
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
        ? String(pt.heading).replace(/^\s*\d+\s*[.)\-–:]\s*/, '').trim()
        : undefined;
      const textVal = sanitizeInlineCitations(
        String(pt?.text || pt?.detail || '').replace(/^\s*\d+\s*[.)\-–:]\s*/, ''),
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
      heading: sp.heading || 'نقطة عملية',
      detail: sp.text,
      whyNote: sp.why_detail,
      citations: sp.citations,
    }));

    const rawRedFlags = Array.isArray(parsed.red_flags)
      ? parsed.red_flags
      : Array.isArray(parsed.redFlags)
        ? parsed.redFlags
        : [];
    const red_flags = rawRedFlags
      .map((r) => sanitizeInlineCitations(String(r || '').trim(), maxSrc))
      .filter(Boolean)
      .slice(0, 3);

    const thinking_steps =
      Array.isArray(parsed.thinking_steps) && parsed.thinking_steps.length > 0
        ? parsed.thinking_steps.map((s) => String(s || '').trim()).filter(Boolean).slice(0, 6)
        : [
            'تحليل السؤال واستخراج معطيات المريض وسياق المحادثة',
            `مراجعة ${sources.length} مراجع موثّقة (بروتوكول اطمئن وPubMed وFDA)`,
            verifiedCalculations.length > 0
              ? 'حساب الجرعات الدوائية رياضياً بالكود ومطابقتها بقاعدة أدوية مصر'
              : 'فحص موانع الاستعمال والبدائل المتاحة في السوق المصري',
          ];

    const missing_info_chips = enrichMissingInfoChips({
      chips: parsed.missing_info_chips,
      params,
      clinicalText: combinedClinicalText,
      clinicalIntent: parsed.clinicalIntent || plan.clinicalIntent,
    });

    const combinedAnswerText = [
      directAnswer,
      parsed.dosingSummary || '',
      ...summary_points.map((k) => `${k.heading || ''} ${k.text}`),
    ].join(' ');

    const safetyAlerts = runClinicalSafetyGuardrails({
      question: combinedClinicalText,
      params,
      drugGenerics: plan.drugGenerics,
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
            ? `موثّق بـ ${sources.length} مراجع طبية`
            : 'إجابة عامة — يُرجى مراجعة النايب أو المصادر الرسمية')
      ),
      thinking_steps,
      red_flags,
      redFlags: red_flags,
      directAnswer,
      dosingSummary:
        typeof parsed.dosingSummary === 'string' && parsed.dosingSummary.trim()
          ? sanitizeInlineCitations(parsed.dosingSummary, maxSrc)
          : undefined,
      summary_points,
      keyPoints,
      missing_info_chips,
      has_local_rag_match: hasLocalRagMatch,
      general_knowledge_warning: generalKnowledgeWarning,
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
