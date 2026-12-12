import { Capacitor } from '@capacitor/core';
import type {
  ClinicalQuestion,
  GeneralMedicalAnswer,
  LabEcgAnalysis,
  OsceEvaluation,
  OsceMessage,
  RotationId,
  Topic,
  TopicStations,
} from '../types';
import { findCachedTopicByQuery, normalizeQuery } from './storage';
import { resolveTopicStations } from './stationsBuilder';
import {
  findRemoteTopicByQuery,
  isSupabaseConfigured,
  supabase,
  upsertRemoteTopic,
} from './supabase';

export const GEMINI_MODEL = 'gemini-4-hydrogen';
const FALLBACK_MODELS = ['gemini-3.6-flash', 'gemini-3.5-flash', 'gemini-3.5-flash-lite'];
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
اكتب شرحاً إكلينيكياً تفاعلياً منظماً بنظام 5 محطات مريح للعين لموضوع: "${query}" ضمن سياق راوند: "${rotationNames[rotation]}".

شروط صارمة:
1) اللغة عربية طبية مصرية واضحة ومطمئنة ومختصرة، مع إبقاء المصطلحات والاختصارات الطبية الإنجليزية بوضوح داخل النص (مثل DKA, ECG, ABG, NSAIDs, SpO2, BP, IV, IM, DDx) لتعمل مع القاموس التفاعلي.
2) في المحطة 3 (labs): اذكر القيمة النورمال "normalRange" والمتوقعة "expectedHere"، وضع "isCritical": true لصف واحد فقط هو الأخطر مع "redFlagReveal" و "whyNote".
3) في المحطة 4: اذكر أسماء تجارية مصرية حقيقية في روشتة الاستقبال وروشتة البيت مع السعر التقريبي في مصر ("egpPrice": "~XX–YY ج.م").
4) أرجِع JSON صالح فقط مطابق تماماً لهذا الهيكل بدون أي نص خارجه:

{
  "title": "عنوان الموضوع بالعربي مع الاختصار الإنجليزي",
  "rotation": "${rotation}",
  "summary": "ملخص سطر واحد مطمئن وعملي لطبيب الامتياز",
  "cards": [
    {"id": "scenario", "title": "سيناريو الحالة", "subtitle": "الكارت 1 من 4", "content": "...", "bullets": ["..."], "pearl": "..."},
    {"id": "red_flags", "title": "علامات الخطر (Red Flags)", "subtitle": "الكارت 2 من 4", "content": "...", "bullets": ["..."], "pearl": "..."},
    {"id": "labs", "title": "التحاليل والفحوصات", "subtitle": "الكارت 3 من 4", "content": "...", "bullets": ["..."], "pearl": "..."},
    {"id": "treatment", "title": "خطة العلاج", "subtitle": "الكارت 4 من 4", "content": "...", "bullets": ["..."], "pearl": "..."}
  ],
  "stations": {
    "station1": {
      "vitals": [
        {"label": "BP", "value": "90/60", "unit": "mmHg", "status": "critical"},
        {"label": "HR", "value": "120", "unit": "bpm", "status": "warning"},
        {"label": "SpO2", "value": "97", "unit": "%", "status": "normal"},
        {"label": "Temp", "value": "37.5", "unit": "°C", "status": "normal"}
      ],
      "patientQuote": "جملة قصيرة واقعية بالعامية المصرية على لسان المريض أو أهله",
      "decisionQuestion": "أول حركة تعملها حالاً في أول دقيقة؟",
      "options": ["التصرف الأول الصحيح فوراً", "تصرف آخر خاطئ"],
      "correctIndex": 0,
      "instantFeedback": "تغذية راجعة فورية مطمئنة",
      "whyPhysiology": "السبب العلمي المختصر في سطرين لزر ليه؟"
    },
    "station2": {
      "whatHappens": "إيه اللي بيحصل في الجسم في سطرين لـ 3 أسطر",
      "commonCauses": ["سبب شائع 1", "سبب شائع 2", "سبب شائع 3"],
      "redFlags": [
        {"text": "علامة خطر 1", "whyNote": "السبب الطبي المختصر"},
        {"text": "علامة خطر 2", "whyNote": "السبب الطبي المختصر"}
      ]
    },
    "station3": {
      "subtitle": "اضغط على القيمة الحرجة المميزة بالأحمر لاكتشاف خطورتها",
      "labs": [
        {"id": "lab-1", "name": "تحليل 1", "normalRange": "الطبيعي", "expectedHere": "المتوقع", "whyNote": "ملاحظة مختصرة"},
        {"id": "lab-2", "name": "التحليل الحرج", "normalRange": "الطبيعي", "expectedHere": "القيمة الحرجة", "isCritical": true, "redFlagReveal": "تحذير Red Flag واضح", "whyNote": "ليه ده أخطر رقم"},
        {"id": "lab-3", "name": "فحص 3", "normalRange": "الطبيعي", "expectedHere": "المتوقع"}
      ]
    },
    "station4": {
      "erRx": [{"drug": "دواء الاستقبال التجاري المصري", "dose": "الجرعة الدقيقة", "egpPrice": "~XX–YY ج.م", "whyNote": "السبب المختصر"}],
      "homeRx": [{"drug": "دواء البيت المصري", "dose": "الجرعة والمدة", "egpPrice": "~XX–YY ج.م"}],
      "neverDo": [{"text": "إوعى تعمل كده — ممنوع قاتل", "whyNote": "السبب"}]
    },
    "goldenRule": "القاعدة الذهبية في سطر واحد يلزق في المخ للأبد"
  },
  "questions": [
    {"id": "q1", "stem": "حالة إكلينيكية 1", "options": ["أ", "ب", "ج", "د"], "correctIndex": 1, "explanation": "...", "deepExplanation": "..."}
  ],
  "stages": {
    "stage2": {"stage": 2, "title": "أشهر الأخطاء الشائعة في الاستقبال", "subtitle": "المرحلة 2 — مراجعة اليوم الأول", "dayLabel": "يوم 1", "highlights": ["..."], "clinicalBody": "...", "question": {"id": "s2-q", "stem": "...", "options": ["1", "2", "3", "4"], "correctIndex": 1, "explanation": "...", "deepExplanation": "..."}},
    "stage3": {"stage": 3, "title": "التشخيص التفريقي (DDx) وحالة فيها لفة", "subtitle": "المرحلة 3 — مراجعة اليوم الثالث", "dayLabel": "يوم 3", "highlights": ["..."], "clinicalBody": "...", "question": {"id": "s3-q", "stem": "...", "options": ["1", "2", "3", "4"], "correctIndex": 1, "explanation": "...", "deepExplanation": "..."}},
    "stage4": {"stage": 4, "title": "البدائل الاقتصادية والمضاعفات", "subtitle": "المرحلة 4 — مراجعة اليوم السابع", "dayLabel": "يوم 7", "highlights": ["..."], "clinicalBody": "...", "question": {"id": "s4-q", "stem": "...", "options": ["1", "2", "3", "4"], "correctIndex": 1, "explanation": "...", "deepExplanation": "..."}}
  },
  "glossary": [
    {"term": "...", "fullExpansion": "...", "arabicMeaning": "...", "clinicalNote": "..."}
  ]
}
مهم جداً: اجعل مصفوفة questions تحتوي على 4 أسئلة حالات إكلينيكية، وضع صفاً واحداً فقط isCritical = true، ومصفوفة glossary تحتوي على 5 إلى 8 مصطلحات.`;
}

function buildGeneralQaPrompt(question: string, rotation: RotationId): string {
  const rotationNames: Record<RotationId, string> = {
    emergency: 'الطوارئ والاستقبال',
    internal: 'الباطنة العامة',
    pediatrics: 'الأطفال',
    surgery: 'الجراحة العامة',
    obgyn: 'النساء والتوليد',
  };
  return `أنت استشاري مصري خبير ومعلم ذكي لطبيب امتياز يسألك أي سؤال طبي عام أو دوائي أو فسيولوجي أو في التحاليل أو أساسيات الطب.
السؤال: "${question}" (سياق الراوند: ${rotationNames[rotation]}).
أرجع JSON صالح فقط:
{
  "title": "عنوان واضح للسؤال",
  "directAnswer": "إجابة مباشرة واضحة في 2-4 أسطر بالعامية الطبية المصرية مع الإنجليزية",
  "keyPoints": [{"heading": "نقطة مهمة", "detail": "شرح مختصر في سطرين", "whyNote": "تفسير علمي لزر ليه؟"}],
  "egyptianExamples": ["مثال مصري عملي أو اسم تجاري بالاستخدام"],
  "clinicalPearl": "القاعدة الذهبية في سطر واحد",
  "relatedQuestions": ["سؤال متابعة 1", "سؤال متابعة 2", "سؤال متابعة 3"],
  "glossary": [{"term": "...", "fullExpansion": "...", "arabicMeaning": "...", "clinicalNote": "..."}],
  "canConvertToStudyDeck": true
}`;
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

  const draftTopic: Topic = {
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

  draftTopic.stations = sanitizeGeneratedStations(raw.stations, draftTopic);
  return draftTopic;
}

function sanitizeGeneratedStations(rawStations: unknown, fallbackTopic: Topic): TopicStations {
  const fb = resolveTopicStations(fallbackTopic);
  if (!rawStations || typeof rawStations !== 'object') {
    return fb;
  }
  const rs = rawStations as Record<string, Record<string, unknown>>;

  const s1Raw = rs.station1 || {};
  const rawVitals = Array.isArray(s1Raw.vitals) ? s1Raw.vitals : [];
  const vitals =
    rawVitals.length > 0
      ? rawVitals.slice(0, 4).map((v) => {
          const item = (v as Record<string, unknown>) || {};
          const st = item.status === 'critical' || item.status === 'warning' ? item.status : 'normal';
          return {
            label: String(item.label || 'Vital'),
            value: String(item.value || '--'),
            unit: item.unit ? String(item.unit) : undefined,
            status: st as 'critical' | 'warning' | 'normal',
          };
        })
      : fb.station1.vitals;

  const optsRaw = Array.isArray(s1Raw.options) ? s1Raw.options.map(String) : [];
  const options: [string, string] =
    optsRaw.length >= 2 ? [optsRaw[0], optsRaw[1]] : fb.station1.options;
  const s1Idx: 0 | 1 = s1Raw.correctIndex === 1 ? 1 : 0;

  const s2Raw = rs.station2 || {};
  const s3Raw = rs.station3 || {};
  const rawLabs = Array.isArray(s3Raw.labs) ? s3Raw.labs : [];
  let labs =
    rawLabs.length > 0
      ? rawLabs.map((l, idx) => {
          const item = (l as Record<string, unknown>) || {};
          return {
            id: String(item.id || `gem-lab-${idx}`),
            name: String(item.name || `تحليل ${idx + 1}`),
            normalRange: String(item.normalRange || 'ضمن المعدل الطبيعي'),
            expectedHere: String(item.expectedHere || 'تغيّر متوافق مع الحالة'),
            isCritical: Boolean(item.isCritical),
            redFlagReveal: item.redFlagReveal ? String(item.redFlagReveal) : undefined,
            whyNote: item.whyNote ? String(item.whyNote) : undefined,
          };
        })
      : fb.station3.labs;

  if (labs.length > 0 && !labs.some((l) => l.isCritical)) {
    labs = labs.map((l, idx) =>
      idx === 0
        ? {
            ...l,
            isCritical: true,
            redFlagReveal: l.redFlagReveal || l.whyNote || 'راجع هذه القيمة بدقة مع حالة المريض.',
          }
        : l
    );
  }

  const s4Raw = rs.station4 || {};
  const mapRx = (arr: unknown, fallback: TopicStations['station4']['erRx']) => {
    if (!Array.isArray(arr) || arr.length === 0) return fallback;
    return arr.map((r) => {
      const item = (r as Record<string, unknown>) || {};
      return {
        drug: String(item.drug || 'دواء علاجي'),
        dose: String(item.dose || 'حسب البروتوكول'),
        egpPrice: String(item.egpPrice || 'تقديري بالصيدلية'),
        whyNote: item.whyNote ? String(item.whyNote) : undefined,
      };
    });
  };

  return {
    station1: {
      vitals,
      patientQuote:
        typeof s1Raw.patientQuote === 'string' && s1Raw.patientQuote.trim()
          ? s1Raw.patientQuote
          : fb.station1.patientQuote,
      decisionQuestion:
        typeof s1Raw.decisionQuestion === 'string' && s1Raw.decisionQuestion.trim()
          ? s1Raw.decisionQuestion
          : fb.station1.decisionQuestion,
      options,
      correctIndex: s1Idx,
      instantFeedback:
        typeof s1Raw.instantFeedback === 'string' && s1Raw.instantFeedback.trim()
          ? s1Raw.instantFeedback
          : fb.station1.instantFeedback,
      whyPhysiology:
        typeof s1Raw.whyPhysiology === 'string' && s1Raw.whyPhysiology.trim()
          ? s1Raw.whyPhysiology
          : fb.station1.whyPhysiology,
    },
    station2: {
      whatHappens:
        typeof s2Raw.whatHappens === 'string' && s2Raw.whatHappens.trim()
          ? s2Raw.whatHappens
          : fb.station2.whatHappens,
      commonCauses:
        Array.isArray(s2Raw.commonCauses) && s2Raw.commonCauses.length > 0
          ? s2Raw.commonCauses.map(String)
          : fb.station2.commonCauses,
      redFlags:
        Array.isArray(s2Raw.redFlags) && s2Raw.redFlags.length > 0
          ? s2Raw.redFlags.map((rf) => {
              if (typeof rf === 'string') return { text: rf };
              const obj = (rf as Record<string, unknown>) || {};
              return {
                text: String(obj.text || ''),
                whyNote: obj.whyNote ? String(obj.whyNote) : undefined,
              };
            })
          : fb.station2.redFlags,
    },
    station3: {
      subtitle:
        typeof s3Raw.subtitle === 'string' && s3Raw.subtitle.trim()
          ? s3Raw.subtitle
          : fb.station3.subtitle,
      labs,
    },
    station4: {
      erRx: mapRx(s4Raw.erRx, fb.station4.erRx),
      homeRx: mapRx(s4Raw.homeRx, fb.station4.homeRx),
      neverDo:
        Array.isArray(s4Raw.neverDo) && s4Raw.neverDo.length > 0
          ? s4Raw.neverDo.map((n) => {
              if (typeof n === 'string') return { text: n };
              const obj = (n as Record<string, unknown>) || {};
              return {
                text: String(obj.text || ''),
                whyNote: obj.whyNote ? String(obj.whyNote) : undefined,
              };
            })
          : fb.station4.neverDo,
    },
    goldenRule:
      typeof rs.goldenRule === 'string' && String(rs.goldenRule).trim()
        ? String(rs.goldenRule)
        : fb.goldenRule,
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

/**
 * General Medical Q&A mode: answers ANY medical, pharmacological, lab, or clinical question cleanly.
 */
export async function askGeneralMedicalQuestion(params: {
  question: string;
  rotation: RotationId;
}): Promise<GeneralMedicalAnswer> {
  const { question, rotation } = params;
  const trimmed = question.trim();
  if (!trimmed) {
    throw new Error('اكتب سؤالك الطبي أولاً.');
  }

  const raw = await invokeGeminiMode(
    {
      mode: 'general_qa',
      question: trimmed,
      rotation,
    },
    () => buildGeneralQaPrompt(trimmed, rotation),
    0.35
  );

  const keyPoints = Array.isArray(raw.keyPoints)
    ? raw.keyPoints
        .filter((k): k is Record<string, unknown> => Boolean(k && typeof k === 'object'))
        .map((k) => ({
          heading: String(k.heading || 'نقطة مهمة'),
          detail: String(k.detail || ''),
          whyNote: k.whyNote ? String(k.whyNote) : undefined,
        }))
        .filter((k) => k.detail.trim().length > 0)
    : [];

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
    id: `qa-${Date.now().toString(36)}`,
    question: trimmed,
    title: String(raw.title || trimmed),
    directAnswer: String(raw.directAnswer || ''),
    keyPoints,
    egyptianExamples: Array.isArray(raw.egyptianExamples)
      ? raw.egyptianExamples.map(String)
      : [],
    clinicalPearl: String(raw.clinicalPearl || ''),
    relatedQuestions: Array.isArray(raw.relatedQuestions)
      ? raw.relatedQuestions.map(String).slice(0, 4)
      : [],
    glossary,
    canConvertToStudyDeck: Boolean(raw.canConvertToStudyDeck ?? true),
    createdAt: new Date().toISOString(),
  };
}
