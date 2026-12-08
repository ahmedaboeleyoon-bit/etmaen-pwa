import { Capacitor } from '@capacitor/core';
import type {
  ClinicalQuestion,
  LabEcgAnalysis,
  OsceEvaluation,
  OsceMessage,
  RotationId,
  Topic,
} from '../types';
import { findCachedTopicByQuery, normalizeQuery } from './storage';
import {
  findRemoteTopicByQuery,
  isSupabaseConfigured,
  supabase,
  upsertRemoteTopic,
} from './supabase';

export const GEMINI_MODEL = 'gemini-4-hydrogen';
const FALLBACK_MODELS = ['gemini-3.5-flash', 'gemini-3.5-flash-lite'];
const USER_GEMINI_KEY_STORAGE = 'etmaen_user_gemini_key_v1';
const PRODUCTION_VERCEL_API = 'https://etmaen-pwa.vercel.app/api/gemini-topic';

type GeminiPart =
  | { text: string }
  | { inlineData: { mimeType: string; data: string } };

async function callDirectGeminiWithResilience(
  clientKey: string,
  promptOrParts: string | GeminiPart[],
  temperature = 0.35
): Promise<Record<string, unknown>> {
  const reqParts: GeminiPart[] = Array.isArray(promptOrParts)
    ? promptOrParts
    : [{ text: promptOrParts }];

  const tryModel = async (model: string) => {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      model
    )}:generateContent?key=${encodeURIComponent(clientKey)}`;

    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: reqParts }],
        generationConfig: {
          temperature,
          responseMimeType: 'application/json',
        },
      }),
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      return { ok: false as const, status: res.status, errText };
    }

    const data = (await res.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string; thought?: boolean }> } }>;
    };
    const parts = data.candidates?.[0]?.content?.parts || [];
    const textPart =
      parts.find((p) => p && !p.thought && typeof p.text === 'string') ||
      parts.find((p) => p && typeof p.text === 'string');
    const rawText = textPart?.text?.replace(/^```json\s*|\s*```$/g, '').trim();
    if (!rawText) {
      return { ok: false as const, status: 502, errText: 'Empty Gemini response' };
    }
    return { ok: true as const, parsed: JSON.parse(rawText) as Record<string, unknown> };
  };

  let lastErr: { status: number; errText: string } = { status: 502, errText: '' };

  for (let attempt = 0; attempt < 2; attempt++) {
    const res = await tryModel(GEMINI_MODEL);
    if (res.ok) return res.parsed;
    lastErr = { status: res.status, errText: res.errText };
    if (res.status !== 503 && res.status !== 429) {
      throw new Error(
        `تعذر الاتصال بـ ${GEMINI_MODEL} (${res.status}). ${res.errText.slice(0, 140)}`
      );
    }
    if (attempt === 0) {
      await new Promise((r) => setTimeout(r, 1200));
    }
  }

  for (const fb of FALLBACK_MODELS) {
    const res = await tryModel(fb);
    if (res.ok) return res.parsed;
    lastErr = { status: res.status, errText: res.errText };
  }

  throw new Error(
    `تعذر الاتصال بـ ${GEMINI_MODEL} (${lastErr.status}). ${lastErr.errText.slice(0, 140)}`
  );
}

const VITE_GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY as string | undefined;

export function getUserGeminiKey(): string {
  try {
    return (localStorage.getItem(USER_GEMINI_KEY_STORAGE) || '').trim();
  } catch {
    return '';
  }
}

export function saveUserGeminiKey(key: string) {
  try {
    const clean = key.trim();
    if (!clean) {
      localStorage.removeItem(USER_GEMINI_KEY_STORAGE);
    } else {
      localStorage.setItem(USER_GEMINI_KEY_STORAGE, clean);
    }
  } catch {
    // Ignore storage errors
  }
}

function getEffectiveClientKey(): string | null {
  const userKey = getUserGeminiKey();
  if (userKey) return userKey;
  if (VITE_GEMINI_API_KEY && !VITE_GEMINI_API_KEY.includes('your_gemini_api_key')) {
    return VITE_GEMINI_API_KEY.trim();
  }
  return null;
}

export function hasLocalGeminiKey(): boolean {
  return Boolean(getEffectiveClientKey());
}

function getServerProxyUrl(): string {
  if (Capacitor.isNativePlatform()) {
    return PRODUCTION_VERCEL_API;
  }
  return '/api/gemini-topic';
}

function buildTopicPrompt(query: string, rotation: RotationId): string {
  const rotationNames: Record<RotationId, string> = {
    emergency: 'الطوارئ والاستقبال',
    internal: 'الباطنة العامة',
    pediatrics: 'الأطفال',
    surgery: 'الجراحة العامة',
    obgyn: 'النساء والتوليد',
  };

  return `أنت استشاري مصري خبير ورفيق دافئ لأطباء الامتياز في المستشفيات المصرية.
اكتب شرحاً إكلينيكياً منظماً لموضوع: "${query}" ضمن سياق راوند: "${rotationNames[rotation]}".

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

function slugifyTopic(title: string): string {
  const norm = normalizeQuery(title)
    .replace(/\s+/g, '-')
    .slice(0, 64);
  return norm || `topic-${Date.now()}`;
}

function sanitizeGeneratedTopic(raw: Record<string, unknown>, fallbackQuery: string, rotation: RotationId): Topic {
  const title = typeof raw.title === 'string' && raw.title.trim() ? raw.title.trim() : fallbackQuery;
  const slug = slugifyTopic(title);
  const id = `gem-${slug}-${Date.now().toString(36)}`;

  const rawCards = Array.isArray(raw.cards) ? raw.cards : [];
  const cardIds: Array<'scenario' | 'red_flags' | 'labs' | 'treatment'> = [
    'scenario',
    'red_flags',
    'labs',
    'treatment',
  ];
  const fallbackTitles = [
    'سيناريو الحالة في الاستقبال',
    'علامات الخطر (Red Flags)',
    'التحاليل والفحوصات المطلوبة',
    'خطة العلاج بالأسماء التجارية المصرية',
  ];

  const cards = cardIds.map((cid, idx) => {
    const c = (rawCards[idx] as Record<string, unknown>) || {};
    return {
      id: cid,
      title: typeof c.title === 'string' && c.title ? c.title : fallbackTitles[idx],
      subtitle: `الكارت ${idx + 1} من 4`,
      content: typeof c.content === 'string' ? c.content : '',
      bullets: Array.isArray(c.bullets) ? c.bullets.map(String) : [],
      pearl: typeof c.pearl === 'string' ? c.pearl : undefined,
    };
  }) as Topic['cards'];

  const sanitizeQuestion = (q: Record<string, unknown>, idx: number, prefix: string): ClinicalQuestion => {
    const options = Array.isArray(q?.options) && q.options.length >= 2
      ? q.options.map(String)
      : ['تقييم ABCDE أولاً', 'الانتظار بدون فحص', 'إخراج المريض فوراً', 'إعطاء مسكن عشوائي'];
    const rawIdx = typeof q?.correctIndex === 'number' ? q.correctIndex : 0;
    const correctIndex = Math.max(0, Math.min(options.length - 1, rawIdx));
    return {
      id: `${id}-${prefix}-${idx}`,
      stem: typeof q?.stem === 'string' ? q.stem : 'ما التصرف الإكلينيكي الأنسب؟',
      options,
      correctIndex,
      explanation: typeof q?.explanation === 'string' ? q.explanation : '',
      deepExplanation:
        typeof q?.deepExplanation === 'string' && q.deepExplanation
          ? q.deepExplanation
          : typeof q?.explanation === 'string'
            ? q.explanation
            : '',
    };
  };

  const rawQuestions = Array.isArray(raw.questions) ? raw.questions : [];
  const questions =
    rawQuestions.length > 0
      ? rawQuestions.map((q, idx) => sanitizeQuestion(q as Record<string, unknown>, idx, 'q'))
      : [sanitizeQuestion({}, 0, 'q')];

  const rawStages = (raw.stages as Record<string, Record<string, unknown>>) || {};
  const makeStage = (stageNum: 2 | 3 | 4, fallbackTitle: string, dayLabel: string) => {
    const s = rawStages[`stage${stageNum}`] || {};
    return {
      stage: stageNum,
      title: typeof s.title === 'string' && s.title ? s.title : fallbackTitle,
      subtitle: typeof s.subtitle === 'string' && s.subtitle ? s.subtitle : `المرحلة ${stageNum} — ${dayLabel}`,
      dayLabel,
      highlights: Array.isArray(s.highlights) ? s.highlights.map(String) : [],
      clinicalBody: typeof s.clinicalBody === 'string' ? s.clinicalBody : '',
      question: sanitizeQuestion((s.question as Record<string, unknown>) || {}, stageNum, `s${stageNum}`),
    };
  };

  const glossary = Array.isArray(raw.glossary)
    ? raw.glossary
        .filter((g): g is Record<string, unknown> => Boolean(g && typeof g === 'object'))
        .map((g) => ({
          term: String(g.term || '').trim(),
          fullExpansion: g.fullExpansion ? String(g.fullExpansion) : undefined,
          arabicMeaning: String(g.arabicMeaning || ''),
          clinicalNote: String(g.clinicalNote || ''),
        }))
        .filter((g) => g.term.length >= 2)
    : [];

  return {
    id,
    slug,
    title,
    rotation: (raw.rotation as RotationId) || rotation,
    summary: typeof raw.summary === 'string' ? raw.summary : `دليل إكلينيكي عملي حول ${title}`,
    cards,
    questions,
    stages: {
      stage2: makeStage(2, 'أشهر الأخطاء الشائعة في الاستقبال', 'يوم 1'),
      stage3: makeStage(3, 'التشخيص التفريقي (DDx) وحالة فيها لفة', 'يوم 3'),
      stage4: makeStage(4, 'البدائل الاقتصادية والمضاعفات', 'يوم 7'),
    },
    glossary,
    source: 'gemini',
    createdAt: new Date().toISOString(),
  };
}

/**
 * Generates or retrieves a structured clinical Topic using:
 * 1. Local cache (localStorage) -> instant offline
 * 2. Supabase `topics` table cache -> avoids regenerating twice
 * 3. Supabase Edge Function (`gemini-topic`) -> protects GEMINI_API_KEY in production
 * 4. Direct local `.env` (`VITE_GEMINI_API_KEY`) fallback -> for local testing
 */
export async function generateOrFetchTopic(params: {
  query: string;
  rotation: RotationId;
  existingLocalTopics: Topic[];
  userId?: string;
}): Promise<{ topic: Topic; fromCache: 'local' | 'supabase' | false }> {
  const { query, rotation, existingLocalTopics, userId } = params;
  const trimmed = query.trim();
  if (!trimmed) {
    throw new Error('اكتب اسم الحالة أو السؤال الطبي أولاً.');
  }

  // 1) Local offline cache check
  const localHit = findCachedTopicByQuery(existingLocalTopics, trimmed);
  if (localHit) {
    return { topic: localHit, fromCache: 'local' };
  }

  // 2) Supabase remote cache check (if online)
  if (isSupabaseConfigured && navigator.onLine) {
    const remoteHit = await findRemoteTopicByQuery(trimmed);
    if (remoteHit) {
      return { topic: remoteHit, fromCache: 'supabase' };
    }
  }

  if (!navigator.onLine) {
    throw new Error(
      'أنت حالياً أوفلاين وهذا الموضوع غير محفوظ بعد على جهازك. جرب البحث عن أحد المواضيع المحفوظة أو اتصل بالإنترنت لتوليده مرة واحدة وحفظه للأوفلاين.'
    );
  }

  let parsedJson: Record<string, unknown> | null = null;
  let proxyErrorMsg: string | null = null;

  // 3) Preferred production path A: Supabase Edge Function (if Supabase configured)
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase.functions.invoke('gemini-topic', {
        body: { query: trimmed, rotation, model: GEMINI_MODEL },
      });
      if (!error && data && typeof data === 'object' && 'cards' in data) {
        parsedJson = data as Record<string, unknown>;
      }
    } catch {
      // Fall through to Vercel serverless proxy / client key
    }
  }

  // 4) Preferred production path B: Vercel Serverless Proxy (/api/gemini-topic — works for Web AND Android APK!)
  const clientKey = getEffectiveClientKey();
  if (!parsedJson && !clientKey) {
    try {
      const proxyRes = await fetch(getServerProxyUrl(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: trimmed, rotation, model: GEMINI_MODEL }),
      });
      const contentType = proxyRes.headers.get('content-type') || '';
      if (proxyRes.ok && contentType.includes('application/json')) {
        const data = (await proxyRes.json()) as Record<string, unknown>;
        if (data && 'cards' in data) {
          parsedJson = data;
        }
      } else if (contentType.includes('application/json')) {
        const errJson = (await proxyRes.json().catch(() => ({}))) as { message?: string };
        if (errJson.message) proxyErrorMsg = errJson.message;
      }
    } catch {
      // Network/local dev fallback below
    }
  }

  // 5) Direct gemini-4-hydrogen call (with 503 retry + fallback) using user key OR local .env
  if (!parsedJson) {
    if (!clientKey) {
      throw new Error(
        proxyErrorMsg ||
          'أضف مفتاح GEMINI_API_KEY في إعدادات Vercel (Environment Variables) أو الصق مفتاح Google AI Studio مؤقتاً في تبويب «الإعدادات» لتشغيل gemini-4-hydrogen فوراً.'
      );
    }

    parsedJson = await callDirectGeminiWithResilience(
      clientKey,
      buildTopicPrompt(trimmed, rotation),
      0.35
    );
  }

  const topic = sanitizeGeneratedTopic(parsedJson, trimmed, rotation);

  // Persist to Supabase so it is never generated twice across sessions/devices
  if (isSupabaseConfigured) {
    upsertRemoteTopic(topic, userId).catch(() => {
      // Local save still succeeds immediately
    });
  }

  return { topic, fromCache: false };
}

/**
 * Optional live deeper breakdown for the "فهمني أكتر" button using gemini-4-hydrogen (JSON).
 */
export async function fetchDeepExplanationLive(
  topicTitle: string,
  question: ClinicalQuestion
): Promise<string | null> {
  if (!navigator.onLine) return null;

  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase.functions.invoke('gemini-topic', {
        body: {
          mode: 'deep_explain',
          topicTitle,
          questionStem: question.stem,
          correctAnswer: question.options[question.correctIndex],
          model: GEMINI_MODEL,
        },
      });
      if (!error && data && typeof (data as { deepExplanation?: string }).deepExplanation === 'string') {
        return (data as { deepExplanation: string }).deepExplanation;
      }
    } catch {
      // Fallback below
    }
  }

  const clientKey = getEffectiveClientKey();

  if (!clientKey) {
    try {
      const proxyRes = await fetch(getServerProxyUrl(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'deep_explain',
          topicTitle,
          questionStem: question.stem,
          correctAnswer: question.options[question.correctIndex],
          model: GEMINI_MODEL,
        }),
      });
      if (proxyRes.ok) {
        const data = (await proxyRes.json()) as { deepExplanation?: string };
        if (data.deepExplanation) return data.deepExplanation;
      }
    } catch {
      // Ignore
    }
    return null;
  }

  try {
    const prompt = `اشرح لطبيب امتياز مصري بلغة بسيطة ومطمئنة وبعمق إكلينيكي سبب صحة الإجابة "${question.options[question.correctIndex]}" للسؤال التالي حول "${topicTitle}":\n"${question.stem}"\nأرجع JSON فقط بالشكل: {"deepExplanation": "الشرح العميق في 4-5 أسطر عملية"}`;
    const json = (await callDirectGeminiWithResilience(clientKey, prompt, 0.3)) as {
      deepExplanation?: string;
    };
    return json.deepExplanation || null;
  } catch {
    return null;
  }
}

async function invokeGeminiMode(
  payload: Record<string, unknown>,
  directPartsBuilder: () => string | GeminiPart[],
  temperature = 0.35
): Promise<Record<string, unknown>> {
  if (!navigator.onLine) {
    throw new Error('تحتاج هذه الميزة إلى اتصال بالإنترنت لتحليل الحالة.');
  }

  const clientKey = getEffectiveClientKey();
  if (!clientKey) {
    const proxyRes = await fetch(getServerProxyUrl(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...payload, model: GEMINI_MODEL }),
    });
    const contentType = proxyRes.headers.get('content-type') || '';
    if (proxyRes.ok && contentType.includes('application/json')) {
      return (await proxyRes.json()) as Record<string, unknown>;
    }
    const errJson = contentType.includes('application/json')
      ? ((await proxyRes.json().catch(() => ({}))) as { message?: string })
      : {};
    throw new Error(
      errJson.message || `تعذر الاتصال بخادم التحليل (${proxyRes.status}). حاول مجدداً.`
    );
  }

  return callDirectGeminiWithResilience(clientKey, directPartsBuilder(), temperature);
}

/**
 * #1 Camera Lab & ECG Reader using Gemini Multimodal JSON
 */
export async function analyzeLabOrEcgImage(params: {
  imageBase64: string;
  mimeType: string;
  scanType: 'lab' | 'ecg';
  clinicalContext?: string;
}): Promise<LabEcgAnalysis> {
  const { imageBase64, mimeType, scanType, clinicalContext = '' } = params;
  const raw = await invokeGeminiMode(
    {
      mode: 'lab_ecg_reader',
      imageBase64,
      mimeType,
      scanType,
      clinicalContext,
    },
    () => [
      { inlineData: { mimeType, data: imageBase64 } },
      {
        text: `أنت استشاري مصري خبير في الطوارئ والباطنة تساعد طبيب امتياز في قراءة صورة ${
          scanType === 'ecg' ? 'رسم قلب (ECG)' : 'تحاليل معملية (Labs / ABG / CBC)'
        }. ${clinicalContext ? `السياق: "${clinicalContext}"` : ''}
أرجع JSON فقط:
{
  "title": "عنوان القراءة",
  "summary": "ملخص واضح في سطرين",
  "abnormalValues": [{"parameter": "...", "value": "...", "status": "critical|high|low|normal", "note": "..."}],
  "likelyCauses": ["سبب 1", "سبب 2"],
  "nextErSteps": ["خطوة 1 في الاستقبال", "خطوة 2"],
  "redFlags": ["علامة خطر 1"]
}`,
      },
    ],
    0.3
  );

  return {
    title: String(raw.title || 'تحليل الصورة الطبية'),
    summary: String(raw.summary || ''),
    abnormalValues: Array.isArray(raw.abnormalValues)
      ? (raw.abnormalValues as LabEcgAnalysis['abnormalValues'])
      : [],
    likelyCauses: Array.isArray(raw.likelyCauses) ? raw.likelyCauses.map(String) : [],
    nextErSteps: Array.isArray(raw.nextErSteps) ? raw.nextErSteps.map(String) : [],
    redFlags: Array.isArray(raw.redFlags) ? raw.redFlags.map(String) : [],
  };
}

/**
 * #3 Virtual Egyptian Colloquial OSCE Patient Turn
 */
export async function sendOsceMessage(params: {
  caseTitle: string;
  patientPersona: string;
  history: OsceMessage[];
  doctorMessage: string;
}): Promise<{ patientReply: string; labOrExamUpdate?: string }> {
  const { caseTitle, patientPersona, history, doctorMessage } = params;
  const historyText = history
    .slice(-12)
    .map((m) => `${m.role === 'doctor' ? 'الطبيب' : m.role === 'nurse' ? 'التمريض' : 'المريض'}: ${m.text}`)
    .join('\n');

  const raw = await invokeGeminiMode(
    {
      mode: 'osce_chat',
      caseTitle,
      patientPersona,
      history,
      doctorMessage,
    },
    () =>
      `أنت تمثل دور مريض مصري في محاكاة OSCE لحالة "${caseTitle}" (${patientPersona}). الحوار:\n${historyText}\nطلب الطبيب الآن: "${doctorMessage}".\nأرجع JSON فقط: {"patientReply": "رد المريض بالعامية المصرية", "labOrExamUpdate": "نتيجة الفحص أو ECG أو العلامات الحيوية لو طلبها الطبيب وإلا فارغ"}`,
    0.45
  );

  return {
    patientReply: String(raw.patientReply || 'آه يا دكتور، تعبان أوي...'),
    labOrExamUpdate:
      typeof raw.labOrExamUpdate === 'string' && raw.labOrExamUpdate.trim()
        ? raw.labOrExamUpdate.trim()
        : undefined,
  };
}

/**
 * #3 Virtual OSCE Session Evaluation
 */
export async function evaluateOsceSession(params: {
  caseTitle: string;
  patientPersona: string;
  expectedRedFlags: string[];
  history: OsceMessage[];
}): Promise<OsceEvaluation> {
  const { caseTitle, patientPersona, expectedRedFlags, history } = params;
  const historyText = history
    .map((m) => `${m.role === 'doctor' ? 'الطبيب' : m.role === 'nurse' ? 'التمريض' : 'المريض'}: ${m.text}`)
    .join('\n');

  const raw = await invokeGeminiMode(
    {
      mode: 'osce_evaluate',
      caseTitle,
      patientPersona,
      expectedRedFlags,
      history,
    },
    () =>
      `قيّم أداء طبيب الامتياز كـ OSCE Examiner في حالة "${caseTitle}" (${patientPersona}). المطلوب: ${expectedRedFlags.join(' | ')}.\nالحوار:\n${historyText}\nأرجع JSON فقط: {"score": 80, "gradeLabel": "...", "summary": "...", "goodPoints": ["..."], "missedRedFlags": ["..."], "idealManagement": ["..."]}`,
    0.3
  );

  return {
    score: Math.max(0, Math.min(100, Number(raw.score ?? 75))),
    gradeLabel: String(raw.gradeLabel || 'تقييم جيد'),
    summary: String(raw.summary || ''),
    goodPoints: Array.isArray(raw.goodPoints) ? raw.goodPoints.map(String) : [],
    missedRedFlags: Array.isArray(raw.missedRedFlags) ? raw.missedRedFlags.map(String) : [],
    idealManagement: Array.isArray(raw.idealManagement) ? raw.idealManagement.map(String) : [],
  };
}
