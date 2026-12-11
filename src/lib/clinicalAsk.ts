import { Capacitor } from '@capacitor/core';
import type {
  ChatMessageRecord,
  ChatUserContent,
  ClinicalPatientContext,
  GeneralMedicalAnswer,
  RotationId,
} from '../types';

const PRODUCTION_ASK_URL = 'https://etmaen-pwa.vercel.app/api/ask';

function getClinicalAskEndpoint(): string {
  if (Capacitor.isNativePlatform()) {
    return PRODUCTION_ASK_URL;
  }
  return '/api/ask';
}

export interface ChatHistoryTurn {
  role: 'user' | 'assistant';
  text: string;
}

export interface ClinicalImagePayload {
  data: string;
  mimeType: 'image/jpeg' | 'image/png' | 'image/webp';
  previewUrl: string;
  name: string;
}

export interface AskClinicalQuestionParams {
  question: string;
  rotation: RotationId;
  sessionId?: string;
  history?: ChatHistoryTurn[];
  patientContext?: ClinicalPatientContext;
  image?: Pick<ClinicalImagePayload, 'data' | 'mimeType'> | null;
}

/**
 * Extracts the last 8–10 conversation turns as concise clinical context
 * so multi-turn follow-ups and missing-info chips keep full case continuity.
 */
export function buildHistoryPayload(messages: ChatMessageRecord[], maxTurns = 10): ChatHistoryTurn[] {
  return messages.slice(-maxTurns).map((m) => {
    if (m.role === 'user') {
      const u = m.content_json as ChatUserContent;
      return { role: 'user', text: String(u?.text || '').slice(0, 600) };
    }
    const a = m.content_json as GeneralMedicalAnswer;
    const pts = (a.summary_points || [])
      .slice(0, 4)
      .map((p) => `${p.heading ? `${p.heading}: ` : ''}${p.text}`)
      .join(' | ');
    const compact = `${a.title || ''}. ${a.directAnswer || ''} ${pts}`.trim();
    return { role: 'assistant', text: compact.slice(0, 700) };
  });
}

/**
 * Compresses an uploaded Lab or ECG image cleanly on the client before sending
 * so mobile uploads stay fast and lightweight.
 */
export async function compressClinicalImageFile(file: File): Promise<ClinicalImagePayload> {
  if (!file.type.startsWith('image/')) {
    throw new Error('اختر صورة صالحة (JPG / PNG / WebP) لورقة التحليل أو رسم القلب.');
  }
  if (file.size > 15 * 1024 * 1024) {
    throw new Error('حجم الصورة كبير جداً (الحد الأقصى 15 ميجابايت).');
  }

  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('تعذر قراءة الصورة.'));
    reader.readAsDataURL(file);
  });

  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error('تعذر معالجة الصورة.'));
    el.src = dataUrl;
  });

  const maxSide = 1280;
  let { width, height } = img;
  if (width > maxSide || height > maxSide) {
    const ratio = Math.min(maxSide / width, maxSide / height);
    width = Math.max(1, Math.round(width * ratio));
    height = Math.max(1, Math.round(height * ratio));
  }

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    const base64 = dataUrl.replace(/^data:image\/[a-zA-Z+]+;base64,/, '');
    return {
      data: base64,
      mimeType: 'image/jpeg',
      previewUrl: dataUrl,
      name: file.name || 'صورة طبية',
    };
  }
  ctx.drawImage(img, 0, 0, width, height);
  const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.82);
  const base64 = compressedDataUrl.replace(/^data:image\/jpeg;base64,/, '');

  return {
    data: base64,
    mimeType: 'image/jpeg',
    previewUrl: compressedDataUrl,
    name: file.name || 'صورة طبية',
  };
}

/**
 * Calls the server-side Evidence-First Multi-Turn Clinical RAG API (/api/ask).
 * Zero client-side API key usage.
 */
export async function askClinicalQuestion({
  question,
  rotation,
  sessionId,
  history,
  patientContext,
  image,
}: AskClinicalQuestionParams): Promise<GeneralMedicalAnswer> {
  const clean = question.trim();
  if (clean.length < 2 && !image?.data) {
    throw new Error('اكتب سؤالاً طبياً واضحاً أو أرفق صورة تحليل/رسم قلب أولاً.');
  }

  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    throw new Error(
      'يبدو أنك غير متصل بالإنترنت حالياً. أعد الاتصال أو استخدم أرشيف الروشتات وحاسبات الشفت الأوفلاين.'
    );
  }

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 58_000);

  try {
    const res = await fetch(getClinicalAskEndpoint(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        question: clean,
        rotation,
        session_id: sessionId,
        history: history?.slice(-10),
        patientContext,
        image: image ? { data: image.data, mimeType: image.mimeType } : undefined,
      }),
    });

    const data = (await res.json().catch(() => null)) as
      | (GeneralMedicalAnswer & { error?: string; message?: string })
      | null;

    if (!res.ok || !data || (!data.directAnswer && !(data.summary_points && data.summary_points.length))) {
      throw new Error(
        data?.message ||
          `تعذر إتمام البحث الطبي الموثّق (${res.status}). حاول مرة أخرى بعد لحظات.`
      );
    }

    return data;
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw new Error('استغرق البحث وقتاً أطول من المعتاد. جرّب تقصير السؤال وأعد المحاولة.');
    }
    if (err instanceof Error) throw err;
    throw new Error('حدث خطأ أثناء الاتصال بمحرك البحث الطبي.');
  } finally {
    window.clearTimeout(timeoutId);
  }
}
