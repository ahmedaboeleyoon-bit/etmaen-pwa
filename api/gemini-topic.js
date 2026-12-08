// Vercel Serverless Function: /api/gemini-topic
// Secure server-side proxy to Google Gemini (gemini-4-hydrogen) with JSON output.
// Set GEMINI_API_KEY in Vercel -> Project Settings -> Environment Variables.

const GEMINI_MODEL = 'gemini-4-hydrogen';
const FALLBACK_MODELS = ['gemini-3.5-flash', 'gemini-3.5-flash-lite'];
const ATTEMPT_TIMEOUT_MS = 22000;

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
async function callGeminiWithResilience(primaryModel, apiKey, promptOrParts, temperature = 0.35) {
  const parts = Array.isArray(promptOrParts) ? promptOrParts : [{ text: promptOrParts }];
  let lastFail = { status: 502, details: '' };

  for (let attempt = 0; attempt < 2; attempt++) {
    const res = await callSingleModel(primaryModel, apiKey, parts, temperature);
    if (res.ok) return res;
    lastFail = res;
    if (res.status !== 503 && res.status !== 429 && res.status !== 504) {
      return res;
    }
    if (res.status === 504) {
      // Timed out after 22s; go straight to fallback so total latency stays well below 60s
      break;
    }
    if (attempt === 0) {
      await sleep(1200);
    }
  }

  for (const fallbackModel of FALLBACK_MODELS) {
    if (fallbackModel === primaryModel) continue;
    const res = await callSingleModel(fallbackModel, apiKey, parts, temperature);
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
    } else {
      const query = String(body.query || '').trim();
      const rotation = String(body.rotation || 'emergency');
      if (!query) {
        return res.status(400).json({ error: 'query is required' });
      }
      promptOrParts = buildTopicPrompt(query, rotation);
    }

    const result = await callGeminiWithResilience(model, apiKey, promptOrParts, temperature);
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
