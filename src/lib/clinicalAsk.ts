import { Capacitor } from '@capacitor/core';
import { getStoredLanguage, type AppLanguage } from '../i18n';
import type {
  ChatMessageRecord,
  ChatUserContent,
  ClarificationAnswerSelection,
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
  response_type?: 'conversational' | 'clinical_case';
  router_mode?: 'CONVERSATIONAL' | 'NEW_CLINICAL_CASE' | 'FOLLOW_UP_SAME_CASE';
}

export interface ClinicalImagePayload {
  data: string;
  mimeType: 'image/jpeg' | 'image/png' | 'image/webp';
  previewUrl: string;
  name: string;
}

export interface AskClinicalQuestionParams {
  question: string;
  originalQuestion?: string;
  rotation: RotationId;
  language?: AppLanguage;
  sessionId?: string;
  history?: ChatHistoryTurn[];
  patientContext?: ClinicalPatientContext;
  image?: Pick<ClinicalImagePayload, 'data' | 'mimeType'> | null;
  skipClarification?: boolean;
  clarificationAnswers?: ClarificationAnswerSelection[];
  signal?: AbortSignal;
}

/**
 * Extracts the last 8–10 conversation turns as concise clinical context
 * so multi-turn follow-ups and missing-info chips keep full case continuity.
 */
export function buildHistoryPayload(
  messages: ChatMessageRecord[],
  maxTurns = 10,
  language?: AppLanguage
): ChatHistoryTurn[] {
  const isEn = (language ?? getStoredLanguage()) === 'en';
  const out: ChatHistoryTurn[] = [];
  for (const m of messages.slice(-maxTurns)) {
    if (m.role === 'user') {
      const u = m.content_json as ChatUserContent;
      out.push({ role: 'user', text: String(u?.text || '').slice(0, 600) });
      continue;
    }
    const a = m.content_json as GeneralMedicalAnswer;
    const isClarification =
      m.response_type === 'clarification_card' || a.response_type === 'clarification_card';
    if (isClarification) {
      if (a.clarification_status === 'submitted' && a.clarification_summary && a.clarification_summary.length > 0) {
        const prefix = isEn ? 'Selected details: ' : 'البيانات المحددة: ';
        out.push({
          role: 'user',
          text: `${prefix}${a.clarification_summary.join(' • ')}`.slice(0, 400),
        });
      }
      continue;
    }
    const isConv =
      a.response_type === 'conversational' ||
      a.responseMode === 'chat' ||
      a.router_mode === 'CONVERSATIONAL';
    if (isConv) {
      out.push({
        role: 'assistant',
        text: String(a.text || a.directAnswer || '').slice(0, 300),
        response_type: 'conversational',
        router_mode: 'CONVERSATIONAL',
      });
      continue;
    }
    const pts = (a.summary_points || [])
      .slice(0, 4)
      .map((p) => `${p.heading ? `${p.heading}: ` : ''}${p.text}`)
      .join(' | ');
    const compact = `${a.title || ''}. ${a.directAnswer || ''} ${pts}`.trim();
    out.push({
      role: 'assistant',
      text: compact.slice(0, 700),
      response_type: 'clinical_case',
      router_mode: a.router_mode,
    });
  }
  return out;
}

/**
 * Compresses an uploaded Lab or ECG image cleanly on the client before sending
 * so mobile uploads stay fast and lightweight.
 */
export async function compressClinicalImageFile(
  file: File,
  language?: AppLanguage
): Promise<ClinicalImagePayload> {
  const isEn = (language ?? getStoredLanguage()) === 'en';
  if (!file.type.startsWith('image/')) {
    throw new Error(
      isEn
        ? 'Please select a valid image (JPG / PNG / WebP) of the lab report or ECG.'
        : 'اختر صورة صالحة (JPG / PNG / WebP) لورقة التحليل أو رسم القلب.'
    );
  }
  if (file.size > 15 * 1024 * 1024) {
    throw new Error(
      isEn
        ? 'Image file is too large (maximum 15 MB).'
        : 'حجم الصورة كبير جداً (الحد الأقصى 15 ميجابايت).'
    );
  }

  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () =>
      reject(new Error(isEn ? 'Failed to read image.' : 'تعذر قراءة الصورة.'));
    reader.readAsDataURL(file);
  });

  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = () =>
      reject(new Error(isEn ? 'Failed to process image.' : 'تعذر معالجة الصورة.'));
    el.src = dataUrl;
  });

  const maxSide = 1280;
  let { width, height } = img;
  if (width > maxSide || height > maxSide) {
    const ratio = Math.min(maxSide / width, maxSide / height);
    width = Math.max(1, Math.round(width * ratio));
    height = Math.max(1, Math.round(height * ratio));
  }

  const defaultImageName = isEn ? 'Clinical image' : 'صورة طبية';
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    const safeMime: ClinicalImagePayload['mimeType'] =
      file.type === 'image/png' || file.type === 'image/webp' ? file.type : 'image/jpeg';
    const base64 = dataUrl.replace(/^data:image\/[^;]+;base64,/i, '');
    if (base64.length > 3_400_000) {
      throw new Error(
        isEn
          ? 'Image exceeds the maximum allowed size. Try a smaller or lower-resolution photo.'
          : 'حجم الصورة أكبر من الحد المسموح. التقط صورة أصغر أو أقل دقة.'
      );
    }
    return {
      data: base64,
      mimeType: safeMime,
      previewUrl: dataUrl,
      name: file.name || defaultImageName,
    };
  }
  // Fill solid white background so transparent PNG lab/ECG captures don't turn black in JPEG
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, width, height);
  ctx.drawImage(img, 0, 0, width, height);
  let compressedDataUrl = canvas.toDataURL('image/jpeg', 0.82);
  let base64 = compressedDataUrl.replace(/^data:image\/[^;]+;base64,/i, '');
  if (base64.length > 3_000_000) {
    compressedDataUrl = canvas.toDataURL('image/jpeg', 0.62);
    base64 = compressedDataUrl.replace(/^data:image\/[^;]+;base64,/i, '');
  }
  if (base64.length > 3_400_000) {
    throw new Error(
      isEn
        ? 'Compressed image is still too large. Try cropping closer to the lab values.'
        : 'حجم الصورة بعد الضغط ما زال كبيراً جداً. جرّب قص الصورة على الأرقام فقط.'
    );
  }

  return {
    data: base64,
    mimeType: 'image/jpeg',
    previewUrl: compressedDataUrl,
    name: file.name || defaultImageName,
  };
}

class HttpApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.name = 'HttpApiError';
    this.status = status;
  }
}

export function formatHttpErrorMessage(
  status: number,
  serverMessage?: string,
  language?: AppLanguage
): string {
  const isEn = (language ?? getStoredLanguage()) === 'en';
  const cleanServerMsg = typeof serverMessage === 'string' ? serverMessage.trim() : '';
  if (cleanServerMsg) return cleanServerMsg;
  if (status === 401 || status === 403) {
    return isEn
      ? `Server authorization error (${status}). Please check service configuration.`
      : `خطأ في صلاحية الاتصال بالخادم (${status}). يرجى مراجعة إعدادات الخدمة.`;
  }
  if (status === 429) {
    return isEn
      ? 'Rate limit temporarily reached (429). Wait a moment and try again.'
      : 'تم الوصول مؤقتاً للحد الأقصى للطلبات (429). انتظر لحظات وأعد المحاولة.';
  }
  if (status >= 500) {
    return isEn
      ? `Could not get a response from the server right now (${status}). Please try again shortly.`
      : `تعذر الحصول على رد من الخادم حالياً (${status}). أعد المحاولة بعد لحظات.`;
  }
  return isEn
    ? `Request failed (${status}). Please try again shortly.`
    : `تعذر إتمام الطلب (${status}). أعد المحاولة بعد لحظات.`;
}

/**
 * Calls the server-side Evidence-First Multi-Turn Clinical RAG API (/api/ask).
 * Zero client-side API key usage.
 */
export async function askClinicalQuestion({
  question,
  originalQuestion,
  rotation,
  language,
  sessionId,
  history,
  patientContext,
  image,
  skipClarification,
  clarificationAnswers,
  signal,
}: AskClinicalQuestionParams): Promise<GeneralMedicalAnswer> {
  const resolvedLang: AppLanguage = language ?? getStoredLanguage();
  const isEn = resolvedLang === 'en';
  const clean = question.trim();
  if (clean.length < 1 && !image?.data) {
    throw new Error(
      isEn
        ? 'Enter a clear clinical question or attach a lab/ECG image first.'
        : 'اكتب سؤالاً طبياً واضحاً أو أرفق صورة تحليل/رسم قلب أولاً.'
    );
  }

  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    throw new Error(
      isEn
        ? 'You appear to be offline. Reconnect or use the offline Rx Templates and Shift Calculators.'
        : 'يبدو أنك غير متصل بالإنترنت حالياً. أعد الاتصال أو استخدم أرشيف الروشتات وحاسبات الشفت الأوفلاين.'
    );
  }

  const controller = new AbortController();
  let timedOut = false;
  const onExternalAbort = () => controller.abort();
  if (signal) {
    if (signal.aborted) {
      controller.abort();
    } else {
      signal.addEventListener('abort', onExternalAbort, { once: true });
    }
  }
  const timeoutId = window.setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, 58_000);

  try {
    const res = await fetch(getClinicalAskEndpoint(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        question: clean,
        original_question: originalQuestion?.trim() || undefined,
        rotation,
        language: resolvedLang,
        session_id: sessionId,
        history: history?.slice(-10),
        patientContext,
        image: image ? { data: image.data, mimeType: image.mimeType } : undefined,
        skip_clarification: skipClarification === true ? true : undefined,
        clarification_answers:
          clarificationAnswers && clarificationAnswers.length > 0 ? clarificationAnswers : undefined,
      }),
    });

    const data = (await res.json().catch(() => null)) as
      | (GeneralMedicalAnswer & { error?: string; message?: string })
      | null;

    if (!res.ok) {
      throw new HttpApiError(
        res.status,
        formatHttpErrorMessage(res.status, data?.message, resolvedLang)
      );
    }

    const isClarificationCard = Boolean(
      data &&
        data.response_type === 'clarification_card' &&
        Array.isArray(data.questions) &&
        data.questions.length > 0
    );
    const hasValidContent = Boolean(
      isClarificationCard ||
        (data &&
          (data.text ||
            data.directAnswer ||
            (data.summary_points && data.summary_points.length > 0)))
    );
    if (!hasValidContent || !data) {
      throw new HttpApiError(
        502,
        isEn
          ? 'Received an incomplete response from the server (502). Please try again shortly.'
          : 'وصلت استجابة غير مكتملة من الخادم (502). أعد المحاولة بعد لحظات.'
      );
    }

    return data;
  } catch (err) {
    if (err instanceof HttpApiError) {
      throw err;
    }
    if ((err as { name?: string } | null)?.name === 'AbortError') {
      if (!timedOut && signal?.aborted) {
        const cancelErr = new Error('REQUEST_CANCELLED');
        cancelErr.name = 'AbortError';
        throw cancelErr;
      }
      throw new Error(
        isEn
          ? 'The response took longer than usual. Please try again.'
          : 'استغرق الرد وقتاً أطول من المعتاد. جرّب إعادة المحاولة.'
      );
    }
    // Only show offline message when browser reports offline or a true network fetch failure occurs
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      throw new Error(
        isEn
          ? 'You appear to be offline. Reconnect or use the offline Rx Templates and Shift Calculators.'
          : 'يبدو أنك غير متصل بالإنترنت حالياً. أعد الاتصال أو استخدم أرشيف الروشتات وحاسبات الشفت الأوفلاين.'
      );
    }
    if (err instanceof TypeError) {
      throw new Error(
        isEn
          ? 'Could not reach the server due to a network issue. Check your connection and try again.'
          : 'تعذر الوصول إلى الخادم بسبب مشكلة في الشبكة. تحقق من اتصال الإنترنت وأعد المحاولة.'
      );
    }
    if (err instanceof Error) throw err;
    throw new Error(
      isEn
        ? 'An unexpected error occurred while contacting the clinical search engine.'
        : 'حدث خطأ غير متوقع أثناء الاتصال بمحرك البحث الطبي.'
    );
  } finally {
    window.clearTimeout(timeoutId);
    if (signal) {
      signal.removeEventListener('abort', onExternalAbort);
    }
  }
}
