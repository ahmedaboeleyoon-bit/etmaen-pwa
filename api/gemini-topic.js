// Vercel Serverless Function: /api/gemini-topic
// Secure server-side proxy: Meta Muse Ember (muse-ember-1.1) PRIMARY with Gemini fallback.
// Set MUSE_EMBER_API_KEY (and optional GEMINI_API_KEY) in Vercel -> Project Settings -> Environment Variables.

import { callMuseEmberJson, PRIMARY_MUSE_MODEL } from './_lib/museEmberClient.js';

const GEMINI_MODEL = 'gemini-4-hydrogen';
const FALLBACK_MODELS = ['gemini-3.6-flash', 'gemini-3.5-flash', 'gemini-3.5-flash-lite'];
const ATTEMPT_TIMEOUT_MS = 22000;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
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

async function callSingleModel(model, apiKey, parts, temperature = 0.35) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), ATTEMPT_TIMEOUT_MS);

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        contents: [{ role: 'user', parts }],
        generationConfig: {
          temperature,
          responseMimeType: 'application/json',
        },
      }),
    });

    if (!res.ok) {
      const errBody = await res.text().catch(() => '');
      return { ok: false, status: res.status, details: errBody };
    }

    const data = await res.json();
    const rawText = extractJsonText(data);
    if (!rawText) {
      return { ok: false, status: 502, details: 'Empty Gemini text part' };
    }

    const parsed = JSON.parse(rawText);
    return { ok: true, modelUsed: model, parsed };
  } catch (err) {
    if (err && err.name === 'AbortError') {
      return { ok: false, status: 504, details: `Timed out after ${ATTEMPT_TIMEOUT_MS}ms` };
    }
    return {
      ok: false,
      status: 502,
      details: err instanceof Error ? err.message : 'Fetch error',
    };
  } finally {
    clearTimeout(timeoutId);
  }
}

/**
 * Tries primaryModel (gemini-4-hydrogen) with 22s per-attempt timeout and 1 retry on 503/429.
 * If primaryModel times out (504) or keeps returning 503/429, seamlessly falls back to FALLBACK_MODELS.
 */
async function callPrimaryWithResilience(primaryModel, museApiKey, geminiApiKey, promptOrParts, temperature = 0.35) {
  const parts = Array.isArray(promptOrParts) ? promptOrParts : [{ text: promptOrParts }];
  let lastFail = { status: 502, details: '' };

  // 1) Primary Engine: Meta Muse Ember (muse-ember-1.1)
  if (museApiKey) {
    const textPart = parts
      .filter((p) => p && typeof p.text === 'string')
      .map((p) => p.text)
      .join('\n');
    const inlineImg = parts.find((p) => p && p.inlineData?.data && p.inlineData?.mimeType)?.inlineData || null;
    const museRes = await callMuseEmberJson({
      apiKey: museApiKey,
      model: PRIMARY_MUSE_MODEL,
      userPrompt: textPart,
      temperature,
      maxTokens: 6000,
      reasoningEffort: 'low',
      timeoutMs: 26000,
      imagePart: inlineImg,
    });
    if (museRes.ok) return museRes;
    lastFail = museRes;
  }

  // 2) Fallback: Gemini chain (only if Muse Ember is unavailable)
  if (!geminiApiKey) return lastFail;

  for (let attempt = 0; attempt < 2; attempt++) {
    const res = await callSingleModel(primaryModel, geminiApiKey, parts, temperature);
    if (res.ok) return res;
    lastFail = res;
    if (res.status !== 503 && res.status !== 429 && res.status !== 504) {
      break;
    }
    if (res.status === 504) break;
    if (attempt === 0) await sleep(1200);
  }

  for (const fallbackModel of FALLBACK_MODELS) {
    if (fallbackModel === primaryModel) continue;
    const res = await callSingleModel(fallbackModel, geminiApiKey, parts, temperature);
    if (res.ok) return res;
    lastFail = res;
  }

  return lastFail;
}

const ROTATION_NAMES = {
  emergency: 'الطوارئ والاستقبال',
  internal: 'الباطنة العامة',
  pediatrics: 'الأطفال',
  surgery: 'الجراحة العامة',
  obgyn: 'النساء والتوليد',
};

function buildTopicPrompt(query, rotation) {
  const rotName = ROTATION_NAMES[rotation] || ROTATION_NAMES.emergency;
  return `أنت استشاري مصري خبير ورفيق دافئ لأطباء الامتياز في المستشفيات المصرية.
اكتب شرحاً إكلينيكياً تفاعلياً منظماً بنظام 5 محطات مريح للعين لموضوع: "${query}" ضمن سياق راوند: "${rotName}".

شروط صارمة:
1) اللغة عربية طبية مصرية واضحة ومطمئنة ومختصرة (بلا إطالة)، مع إبقاء المصطلحات والاختصارات الطبية الإنجليزية بوضوح داخل النص (مثل DKA, ECG, ABG, NSAIDs, SpO2, BP, IV, IM, DDx) لتعمل مع القاموس التفاعلي. اكتب المقارنات الرقمية بوضوح مثل < 7.3 أو > 250 أو بالعربي (أقل من / أكبر من).
2) في المحطة 3 (labs): اذكر القيم الطبيعية المرجعية "normalRange" والقيمة المتوقعة "expectedHere"، وضع "isCritical": true لصف واحد فقط هو الأخطر مع "redFlagReveal" و "whyNote".
3) في المحطة 4: اذكر أسماء تجارية مصرية حقيقية في روشتة الاستقبال وروشتة البيت مع السعر التقريبي الحقيقي بالصيدليات المصرية في "egpPrice" (مثلاً "~35–55 ج.م").
4) أرجِع JSON صالح فقط مطابق تماماً لهذا الهيكل بدون أي نص خارجه:

{
  "title": "عنوان الموضوع بالعربي مع الاختصار الإنجليزي",
  "rotation": "${rotation}",
  "summary": "ملخص سطر واحد مطمئن وعملي لطبيب الامتياز",
  "cards": [
    {
      "id": "scenario",
      "title": "سيناريو الحالة في الاستقبال",
      "subtitle": "الكارت 1 من 4",
      "content": "وصف مختصر للحالة",
      "bullets": ["نقطة 1", "نقطة 2"],
      "pearl": "نصيحة سريعة"
    },
    {
      "id": "red_flags",
      "title": "علامات الخطر (Red Flags)",
      "subtitle": "الكارت 2 من 4",
      "content": "مقدمة قصيرة",
      "bullets": ["علامة 1", "علامة 2"],
      "pearl": "تحذير فوري"
    },
    {
      "id": "labs",
      "title": "التحاليل والفحوصات المطلوبة",
      "subtitle": "الكارت 3 من 4",
      "content": "التحاليل الأساسية",
      "bullets": ["فحص 1", "فحص 2"],
      "pearl": "ملاحظة معملية"
    },
    {
      "id": "treatment",
      "title": "خطة العلاج بالأسماء التجارية المصرية",
      "subtitle": "الكارت 4 من 4",
      "content": "خطة العلاج العملية",
      "bullets": ["خطوة 1", "خطوة 2"],
      "pearl": "تحذير دوائي"
    }
  ],
  "stations": {
    "station1": {
      "vitals": [
        {"label": "BP", "value": "90/60", "unit": "mmHg", "status": "critical"},
        {"label": "HR", "value": "120", "unit": "bpm", "status": "warning"},
        {"label": "SpO2", "value": "97", "unit": "%", "status": "normal"},
        {"label": "Temp", "value": "37.5", "unit": "°C", "status": "normal"}
      ],
      "patientQuote": "جملة قصيرة واقعية على لسان المريض أو أهله بالعامية المصرية",
      "decisionQuestion": "أول حركة تعملها حالاً في أول دقيقة؟",
      "options": ["التصرف الأول الصحيح فوراً", "تصرف آخر خاطئ أو متسرع"],
      "correctIndex": 0,
      "instantFeedback": "تغذية راجعة فورية واضحة ومطمئنة",
      "whyPhysiology": "السبب العلمي والفسيولوجي المختصر في سطرين لزر ليه؟"
    },
    "station2": {
      "whatHappens": "شرح مبسط للمرض في سطرين لـ 3 أسطر فقط",
      "commonCauses": ["سبب شائع 1", "سبب شائع 2", "سبب شائع 3"],
      "redFlags": [
        {"text": "علامة خطر 1", "whyNote": "السبب الطبي في سطرين لزر ليه؟"},
        {"text": "علامة خطر 2", "whyNote": "السبب الطبي المختصر"},
        {"text": "علامة خطر 3"}
      ]
    },
    "station3": {
      "subtitle": "اضغط على القيمة الحرجة المميزة بالأحمر لاكتشاف خطورتها",
      "labs": [
        {
          "id": "lab-1",
          "name": "اسم التحليل أو الفحص 1",
          "normalRange": "المعدل الطبيعي المرجعي",
          "expectedHere": "القيمة المتوقعة هنا",
          "whyNote": "ملاحظة فسيولوجية قصيرة"
        },
        {
          "id": "lab-2",
          "name": "التحليل الحرج (الأخطر في الحالة)",
          "normalRange": "المعدل الطبيعي",
          "expectedHere": "القيمة الحرجة المتوقعة",
          "isCritical": true,
          "redFlagReveal": "تحذير Red Flag واضح يكشف خطورة القيمة فور الضغط عليها",
          "whyNote": "تفصيل علمي مختصر"
        },
        {
          "id": "lab-3",
          "name": "فحص 3",
          "normalRange": "المعدل الطبيعي",
          "expectedHere": "المتوقع"
        },
        {
          "id": "lab-4",
          "name": "فحص 4",
          "normalRange": "المعدل الطبيعي",
          "expectedHere": "المتوقع"
        }
      ]
    },
    "station4": {
      "erRx": [
        {
          "drug": "اسم دواء الاستقبال التجاري المصري + المادة الفعالة",
          "dose": "الجرعة الدقيقة وطريقة الإعطاء",
          "egpPrice": "~XX–YY ج.م",
          "whyNote": "السبب المختصر"
        }
      ],
      "homeRx": [
        {
          "drug": "اسم دواء البيت / الخروج المصري",
          "dose": "الجرعة والمدة وتعليمات المريض",
          "egpPrice": "~XX–YY ج.م"
        }
      ],
      "neverDo": [
        {"text": "ممنوع قاتل 1 — إوعى تعمل كده", "whyNote": "السبب المختصر"},
        {"text": "ممنوع قاتل 2"}
      ]
    },
    "goldenRule": "القاعدة الذهبية في سطر واحد يلزق في المخ للأبد"
  },
  "questions": [
    {
      "id": "q1",
      "stem": "سؤال حالة إكلينيكية 1 (Clinical Case)",
      "options": ["خيار أ", "خيار ب", "خيار ج", "خيار د"],
      "correctIndex": 1,
      "explanation": "تفسير فوري واضح ومركز",
      "deepExplanation": "شرح أعمق لزر فهمني أكتر"
    }
  ],
  "stages": {
    "stage2": {
      "stage": 2,
      "title": "أشهر الأخطاء الشائعة في الاستقبال",
      "subtitle": "المرحلة 2 — مراجعة اليوم الأول",
      "dayLabel": "يوم 1",
      "highlights": ["خطأ شائع 1 وتصحيحه", "خطأ شائع 2 وتصحيحه", "خطأ شائع 3 وتصحيحه"],
      "clinicalBody": "خلاصة عملية لتفادي أخطاء النبطشية",
      "question": {
        "id": "s2-q",
        "stem": "سؤال متقدم حول خطأ شائع في الاستقبال",
        "options": ["خيار 1", "خيار 2", "خيار 3", "خيار 4"],
        "correctIndex": 1,
        "explanation": "تفسير الإجابة",
        "deepExplanation": "شرح إضافي أعمق"
      }
    },
    "stage3": {
      "stage": 3,
      "title": "التشخيص التفريقي (DDx) وحالة فيها لفة",
      "subtitle": "المرحلة 3 — مراجعة اليوم الثالث",
      "dayLabel": "يوم 3",
      "highlights": ["تشخيص تفريقي 1", "تشخيص تفريقي 2", "تشخيص تفريقي 3"],
      "clinicalBody": "كيف تفرّق إكلينيكياً ولا تقع في الفخ",
      "question": {
        "id": "s3-q",
        "stem": "حالة إكلينيكية فيها لفة (Twist Case)",
        "options": ["خيار 1", "خيار 2", "خيار 3", "خيار 4"],
        "correctIndex": 1,
        "explanation": "تفسير الإجابة",
        "deepExplanation": "شرح إضافي أعمق"
      }
    },
    "stage4": {
      "stage": 4,
      "title": "البدائل الاقتصادية والمضاعفات",
      "subtitle": "المرحلة 4 — مراجعة اليوم السابع",
      "dayLabel": "يوم 7",
      "highlights": ["بديل مصري اقتصادي 1", "مضاعفة خطيرة وكيفية رصدها", "متابعة ما بعد الخروج"],
      "clinicalBody": "إرشادات واقعية لظروف المستشفيات والعيادات المصرية",
      "question": {
        "id": "s4-q",
        "stem": "سؤال بمستوى أعلى حول مضاعفة أو بديل اقتصادي",
        "options": ["خيار 1", "خيار 2", "خيار 3", "خيار 4"],
        "correctIndex": 1,
        "explanation": "تفسير الإجابة",
        "deepExplanation": "شرح إضافي أعمق"
      }
    }
  },
  "glossary": [
    {
      "term": "مصطلح أو اختصار إنجليزي ورد في النص",
      "fullExpansion": "الاسم الكامل بالإنجليزية إن كان اختصاراً",
      "arabicMeaning": "المعنى بالعربية",
      "clinicalNote": "شرح إكلينيكي سريع ومفيد في الاستقبال"
    }
  ]
}
مهم جداً: اجعل مصفوفة questions تحتوي على 4 أسئلة حالات إكلينيكية متنوعة بالضبط، واجعل في station3 صفاً واحداً فقط isCritical = true، ومصفوفة glossary تحتوي على 5 إلى 8 مصطلحات واختصارات وردت بالفعل في الشرح.`;
}

function buildGeneralQaPrompt(question, rotation) {
  const rotName = ROTATION_NAMES[rotation] || ROTATION_NAMES.emergency;
  return `أنت استشاري مصري خبير ومعلم ذكي لطبيب امتياز يسألك أي سؤال طبي عام أو دوائي أو فسيولوجي أو في التحاليل أو أساسيات الطب.
السؤال: "${question}"
(السياق الحالي للطبيب: راوند ${rotName} — أجب على السؤال الطبي مباشرةً أياً كان تخصصه).

شروط:
1) أجب إجابة مباشرة وواضحة ومطمئنة من أول سطر بلغة طبية عربية مصرية سهلة، مع إبقاء المصطلحات الإنجليزية واضحة للقاموس.
2) إذا تعلق السؤال بأدوية أو مضادات حيوية، اذكر أمثلة حقيقية متداولة في الصيدلية والمستشفيات المصرية.
3) أرجِع JSON صالح فقط مطابق تماماً لهذا الهيكل بدون أي نص خارجه:
{
  "title": "عنوان واضح ومختصر للسؤال",
  "directAnswer": "إجابة مباشرة ومركزة في 2 إلى 4 أسطر تشرح الفكرة بوضوح تام",
  "keyPoints": [
    {
      "heading": "نقطة أو تقسيمة مهمة 1",
      "detail": "شرح عملي مختصر في سطرين",
      "whyNote": "تفصيل علمي أعمق لزر ليه؟ في سطرين"
    }
  ],
  "egyptianExamples": [
    "مثال عملي أو اسم تجاري مصري مع استخدامه الشائع (2 إلى 4 أمثلة)"
  ],
  "clinicalPearl": "القاعدة الذهبية في سطر واحد يلزق في المخ",
  "relatedQuestions": [
    "سؤال متابعة ذكي 1",
    "سؤال متابعة ذكي 2",
    "سؤال متابعة ذكي 3"
  ],
  "glossary": [
    {
      "term": "مصطلح إنجليزي ورد في الإجابة",
      "fullExpansion": "الاسم الكامل",
      "arabicMeaning": "المعنى بالعربي",
      "clinicalNote": "ملاحظة عملية"
    }
  ],
  "canConvertToStudyDeck": true
}`;
}

export default async function handler(req, res) {
  // CORS headers so both https://etmaen-pwa.vercel.app and Capacitor Android APK work seamlessly
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader('Access-Control-Expose-Headers', 'X-Gemini-Model-Used');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const museApiKey = process.env.MUSE_EMBER_API_KEY;
  const geminiApiKey = process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY;
  if (!museApiKey && !geminiApiKey) {
    return res.status(503).json({
      error: 'AI_KEY_MISSING',
      message: 'مفتاح النموذج غير مضاف بعد في إعدادات الخادم (Vercel Environment Variables).',
    });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const model = typeof body.model === 'string' && body.model ? body.model : GEMINI_MODEL;
    const temperature = body.mode === 'deep_explain' ? 0.3 : 0.35;

    let promptOrParts = '';
    if (body.mode === 'deep_explain') {
      promptOrParts = `اشرح لطبيب امتياز مصري بلغة بسيطة ومطمئنة وبعمق إكلينيكي سبب صحة الإجابة "${body.correctAnswer}" للسؤال التالي حول "${body.topicTitle}":
"${body.questionStem}"
أرجع JSON فقط بالشكل: {"deepExplanation": "الشرح العميق في 4-5 أسطر عملية"}`;
    } else if (body.mode === 'lab_ecg_reader') {
      const imageBase64 = String(body.imageBase64 || '').trim();
      const mimeType = String(body.mimeType || 'image/jpeg');
      const scanType = body.scanType === 'ecg' ? 'ecg' : 'lab';
      const clinicalContext = String(body.clinicalContext || '').trim();
      if (!imageBase64) {
        return res.status(400).json({ error: 'imageBase64 is required' });
      }
      const scanPrompt = `أنت استشاري مصري خبير في الطوارئ والباطنة تساعد طبيب امتياز في قراءة صورة ${
        scanType === 'ecg' ? 'رسم قلب (ECG)' : 'ورقة تحاليل معملية (Labs / ABG / CBC / KFT / LFT)'
      }.
${clinicalContext ? `السياق الإكلينيكي الذي ذكره الطبيب: "${clinicalContext}"` : ''}
شروط صارمة:
1) لا تذكر أي بيانات شخصية قد تظهر بالصورة.
2) حلّل القيم أو الموجات الظاهرة بدقة وأمان، واذكر الأسماء التجارية المصرية أو المصطلحات الإنجليزية بوضوح (مثل STEMI, AF, Hyperkalemia, ABG, CBC, DKA, IV, Calcium Gluconate) لتعمل مع القاموس.
3) أرجع JSON صالح فقط بهذا الهيكل:
{
  "title": "عنوان القراءة والتشخيص المبدئي بالعربي والإنجليزي",
  "summary": "ملخص واضح ومطمئن في سطرين لما يظهر بالصورة",
  "abnormalValues": [
    {
      "parameter": "اسم التحليل أو الموجة (مثلاً K+, WBCs, ST Segment, pH)",
      "value": "القيمة أو الوصف الملاحظ في الصورة",
      "status": "critical أو high أو low أو normal",
      "note": "دلالة إكلينيكية سريعة"
    }
  ],
  "likelyCauses": ["سبب محتمل 1", "سبب محتمل 2", "سبب محتمل 3"],
  "nextErSteps": ["خطوة 1 في الاستقبال", "خطوة 2", "خطوة 3"],
  "redFlags": ["علامة خطر تستدعي استدعاء النائب أو العناية فوراً"]
}`;
      promptOrParts = [
        { inlineData: { mimeType, data: imageBase64 } },
        { text: scanPrompt },
      ];
    } else if (body.mode === 'osce_chat') {
      const caseTitle = String(body.caseTitle || '');
      const patientPersona = String(body.patientPersona || '');
      const doctorMessage = String(body.doctorMessage || '').trim();
      const history = Array.isArray(body.history) ? body.history : [];
      if (!doctorMessage) {
        return res.status(400).json({ error: 'doctorMessage is required' });
      }
      const historyText = history
        .slice(-12)
        .map((m) => `${m.role === 'doctor' ? 'الطبيب' : m.role === 'nurse' ? 'التمريض' : 'المريض'}: ${m.text}`)
        .join('\n');

      promptOrParts = `أنت تمثل دور مريض مصري (أو ممرضة الاستقبال إذا طلب الطبيب قياس علامات حيوية أو رسم قلب ECG أو تحاليل) في محاكاة OSCE لطبيب امتياز.
الحالة: ${caseTitle}
الشخصية والسيناريو: ${patientPersona}

الحوار السابق:
${historyText || '(بداية الكشف)'}

كلام أو طلب طبيب الامتياز الآن: "${doctorMessage}"

قواعد:
- رد على لسان المريض بالعامية المصرية الواقعية المتألمة أو القلقة بدون كشف التشخيص الطبي مباشرة.
- إذا طلب الطبيب فحصاً سريرياً أو علامات حيوية (BP, HR, RR, SpO2, RBS) أو ECG أو تحاليل، ضع النتيجة الإكلينيكية الواقعية للحالة في حقل "labOrExamUpdate" كأن التمريض يبلغها له!
أرجع JSON فقط:
{
  "patientReply": "رد المريض بالعامية المصرية",
  "labOrExamUpdate": "نتيجة الفحص أو العلامات الحيوية أو ECG إن طُلبت، أو نص فارغ إذا لم يطلب"
}`;
    } else if (body.mode === 'osce_evaluate') {
      const caseTitle = String(body.caseTitle || '');
      const patientPersona = String(body.patientPersona || '');
      const expectedRedFlags = Array.isArray(body.expectedRedFlags) ? body.expectedRedFlags : [];
      const history = Array.isArray(body.history) ? body.history : [];
      const historyText = history
        .map((m) => `${m.role === 'doctor' ? 'الطبيب' : m.role === 'nurse' ? 'التمريض' : 'المريض'}: ${m.text}`)
        .join('\n');

      promptOrParts = `أنت أستاذ ممتحن (OSCE Examiner) لطيف وموضوعي في كلية طب مصرية. قيّم أداء طبيب الامتياز في حالة: "${caseTitle}".
تفاصيل الحالة الحقيقية: ${patientPersona}
علامات الخطر والنقاط الحاسمة المطلوبة: ${expectedRedFlags.join(' | ')}

سجل الحوار الكامل للطبيب:
${historyText || '(لم يرسل الطبيب أي أسئلة بعد)'}

أرجع JSON فقط بهذا الهيكل الدقيق:
{
  "score": 82,
  "gradeLabel": "تقدير مختصر (مثلاً: ممتاز ومطمئن / جيد جداً / يحتاج تركيز على Red Flags)",
  "summary": "تقييم عام ودود ومشجع لأداء الطبيب في سطرين",
  "goodPoints": ["نقطة إيجابية فعلها الطبيب 1", "نقطة 2"],
  "missedRedFlags": ["سؤال أو Red Flag مهم نسي الطبيب السؤال عنه أو طلبه"],
  "idealManagement": ["الخطوة المثالية 1 بأسماء أدوية مصرية", "الخطوة 2", "الخطوة 3"]
}`;
    } else if (body.mode === 'general_qa') {
      const question = String(body.question || body.query || '').trim();
      const rotation = String(body.rotation || 'emergency');
      if (!question) {
        return res.status(400).json({ error: 'question is required' });
      }
      promptOrParts = buildGeneralQaPrompt(question, rotation);
    } else {
      const query = String(body.query || '').trim();
      const rotation = String(body.rotation || 'emergency');
      if (!query) {
        return res.status(400).json({ error: 'query is required' });
      }
      promptOrParts = buildTopicPrompt(query, rotation);
    }

    const result = await callPrimaryWithResilience(model, museApiKey, geminiApiKey, promptOrParts, temperature);
    if (!result.ok) {
      return res.status(502).json({
        error: `AI API (${result.status})`,
        message: `تعذر الحصول على رد من الخادم (${result.status}). حاول مرة أخرى بعد لحظات.`,
        details: String(result.details || '').slice(0, 300),
      });
    }

    res.setHeader('X-Gemini-Model-Used', result.modelUsed);
    return res.status(200).json(result.parsed);
  } catch (err) {
    return res.status(500).json({
      error: err instanceof Error ? err.message : 'Unexpected server error',
      message: 'حدث خطأ أثناء معالجة رد Gemini، حاول مرة أخرى.',
    });
  }
}
