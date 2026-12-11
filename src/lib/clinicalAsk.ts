import { Capacitor } from '@capacitor/core';
import type {
  ClinicalPatientContext,
  GeneralMedicalAnswer,
  RotationId,
} from '../types';

const PRODUCTION_CLINICAL_ASK_URL = 'https://etmaen-pwa.vercel.app/api/clinical-ask';

function getClinicalAskEndpoint(): string {
  if (Capacitor.isNativePlatform()) {
    return PRODUCTION_CLINICAL_ASK_URL;
  }
  return '/api/clinical-ask';
}

export interface AskClinicalQuestionParams {
  question: string;
  rotation: RotationId;
  patientContext?: ClinicalPatientContext;
}

/**
 * Calls the server-side Evidence-First Clinical RAG + Deterministic Verification API.
 * Never touches client-side API keys (0% key leakage in web bundle or APK).
 */
export async function askClinicalQuestion({
  question,
  rotation,
  patientContext,
}: AskClinicalQuestionParams): Promise<GeneralMedicalAnswer> {
  const clean = question.trim();
  if (clean.length < 2) {
    throw new Error('اكتب سؤالاً طبياً واضحاً أو وصفاً للحالة أولاً.');
  }

  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    throw new Error(
      'يبدو أنك غير متصل بالإنترنت حالياً. أعد الاتصال أو استخدم أرشيف الروشتات وحاسبات الشفت الأوفلاين.'
    );
  }

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 55_000);

  try {
    const res = await fetch(getClinicalAskEndpoint(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        question: clean,
        rotation,
        patientContext,
      }),
    });

    const data = (await res.json().catch(() => null)) as
      | (GeneralMedicalAnswer & { error?: string; message?: string })
      | null;

    if (!res.ok || !data || !data.directAnswer) {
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
