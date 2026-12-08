// Vercel Serverless Function: /api/gemini-topic
// Secure server-side proxy to Google Gemini (gemini-4-hydrogen) with JSON output.
// Set GEMINI_API_KEY in Vercel -> Project Settings -> Environment Variables.

const GEMINI_MODEL = 'gemini-4-hydrogen';
const FALLBACK_MODELS = ['gemini-3.5-flash', 'gemini-3.5-flash-lite'];

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function extractJsonText(data) {
  const parts = data?.candidates?.[0]?.content?.parts || [];
  const textPart =
    parts.find((p) => p && !p.thought && typeof p.text === 'string') ||
    parts.find((p) => p && typeof p.text === 'string');
  return textPart?.text?.replace(/^```json\s*|\s*```$/g, '').trim() || '';
}

async function callSingleModel(model, apiKey, prompt, temperature = 0.35) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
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
}

/**
 * Tries primaryModel (gemini-4-hydrogen) up to 2 times with a 1200ms backoff on 503/429.
 * Only if primaryModel keeps returning transient 503/429 overload, falls back to FALLBACK_MODELS.
 */
async function callGeminiWithResilience(primaryModel, apiKey, prompt, temperature = 0.35) {
  let lastFail = { status: 502, details: '' };

  for (let attempt = 0; attempt < 2; attempt++) {
    const res = await callSingleModel(primaryModel, apiKey, prompt, temperature);
    if (res.ok) return res;
    lastFail = res;
    if (res.status !== 503 && res.status !== 429) {
      return res;
    }
    if (attempt === 0) {
      await sleep(1200);
    }
  }

  for (const fallbackModel of FALLBACK_MODELS) {
    if (fallbackModel === primaryModel) continue;
    const res = await callSingleModel(fallbackModel, apiKey, prompt, temperature);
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
اكتب شرحاً إكلينيكياً منظماً لموضوع: "${query}" ضمن سياق راوند: "${rotName}".

شروط صارمة:
1) اللغة عربية طبية مصرية واضحة ومطمئنة، مع إبقاء المصطلحات والاختصارات الطبية الإنجليزية بوضوح داخل النص (مثل DKA, ECG, ABG, NSAIDs, SpO2, BP, IV, IM, DDx) لتعمل مع القاموس التفاعلي.
2) اذكر أسماء تجارية مصرية حقيقية ودقيقة للأدوية في كارت خطة العلاج والبدائل الاقتصادية.
3) أرجِع JSON صالح فقط مطابق تماماً لهذا الهيكل بدون أي نص خارجه:

{
  "title": "عنوان الموضوع بالعربي مع الاختصار الإنجليزي",
  "rotation": "${rotation}",
  "summary": "ملخص سطر واحد مطمئن وعملي لطبيب الامتياز",
  "cards": [
    {
      "id": "scenario",
      "title": "سيناريو الحالة في الاستقبال",
      "subtitle": "الكارت 1 من 4",
      "content": "وصف حالة واقعية في الاستقبال المصري",
      "bullets": ["نقطة 1", "نقطة 2", "نقطة 3"],
      "pearl": "نصيحة ذهبية سريعة"
    },
    {
      "id": "red_flags",
      "title": "علامات الخطر (Red Flags)",
      "subtitle": "الكارت 2 من 4",
      "content": "مقدمة قصيرة لعلامات الخطر",
      "bullets": ["علامة 1", "علامة 2", "علامة 3", "علامة 4"],
      "pearl": "متى تستدعي النائب أو العناية فوراً"
    },
    {
      "id": "labs",
      "title": "التحاليل والفحوصات المطلوبة",
      "subtitle": "الكارت 3 من 4",
      "content": "التحاليل الأساسية المطلوبة بالترتيب",
      "bullets": ["فحص 1", "فحص 2", "فحص 3"],
      "pearl": "تفصيلة معملية مهمة"
    },
    {
      "id": "treatment",
      "title": "خطة العلاج بالأسماء التجارية المصرية",
      "subtitle": "الكارت 4 من 4",
      "content": "خطة العلاج العملية خطوة بخطوة",
      "bullets": ["خطوة 1 بأسماء تجارية مصرية وجرعات", "خطوة 2", "خطوة 3", "خطوة 4"],
      "pearl": "تحذير دوائي مهم"
    }
  ],
  "questions": [
    {
      "id": "q1",
      "stem": "سؤال حالة إكلينيكية (Clinical Case)",
      "options": ["خيار أ", "خيار ب", "خيار ج", "خيار د"],
      "correctIndex": 1,
      "explanation": "تفسير فوري واضح ومركز",
      "deepExplanation": "شرح أعمق للفيسيولوجيا الإكلينيكية والتصرف العملي (لزر فهمني أكتر)"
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
اجعل مصفوفة questions تحتوي على 3 إلى 4 أسئلة حالات إكلينيكية، ومصفوفة glossary تحتوي على 5 إلى 8 مصطلحات واختصارات وردت بالفعل في الشرح.`;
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

  const apiKey = process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      error: 'GEMINI_KEY_MISSING',
      message:
        'مفتاح GEMINI_API_KEY غير مضاف بعد في إعدادات Vercel (Environment Variables). أضفه هناك أو ضع مفتاحك مؤقتاً في تبويب الإعدادات.',
    });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const model = typeof body.model === 'string' && body.model ? body.model : GEMINI_MODEL;
    const temperature = body.mode === 'deep_explain' ? 0.3 : 0.35;

    let prompt = '';
    if (body.mode === 'deep_explain') {
      prompt = `اشرح لطبيب امتياز مصري بلغة بسيطة ومطمئنة وبعمق إكلينيكي سبب صحة الإجابة "${body.correctAnswer}" للسؤال التالي حول "${body.topicTitle}":
"${body.questionStem}"
أرجع JSON فقط بالشكل: {"deepExplanation": "الشرح العميق في 4-5 أسطر عملية"}`;
    } else {
      const query = String(body.query || '').trim();
      const rotation = String(body.rotation || 'emergency');
      if (!query) {
        return res.status(400).json({ error: 'query is required' });
      }
      prompt = buildTopicPrompt(query, rotation);
    }

    const result = await callGeminiWithResilience(model, apiKey, prompt, temperature);
    if (!result.ok) {
      return res.status(502).json({
        error: `Gemini API (${result.status})`,
        message: `تعذر الحصول على رد من ${model} (${result.status}). تأكد من صحة مفتاح API وتوفر الموديل.`,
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
