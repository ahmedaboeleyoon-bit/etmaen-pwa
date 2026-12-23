import type { RotationId, RotationMeta } from '../types';
import type { AppLanguage } from './index';

export const ROTATION_LABELS_EN: Record<RotationId, { label: string; shortLabel: string }> = {
  emergency: { label: 'Emergency (ER)', shortLabel: 'ER' },
  internal: { label: 'Internal Medicine', shortLabel: 'IM' },
  pediatrics: { label: 'Pediatrics', shortLabel: 'Peds' },
  surgery: { label: 'General Surgery', shortLabel: 'Surgery' },
  obgyn: { label: 'OB/GYN', shortLabel: 'OB/GYN' },
};

export function getRotationDisplay(
  rot: RotationMeta,
  lang: AppLanguage
): { label: string; shortLabel: string } {
  if (lang === 'en') {
    return ROTATION_LABELS_EN[rot.id] || { label: rot.englishName, shortLabel: rot.englishName };
  }
  return { label: rot.label, shortLabel: rot.shortLabel };
}

/**
 * English counterparts matching MOTIVATIONAL_MESSAGES (16 entries, 1-to-1 by index)
 * for WelcomeReassuranceSplash.
 */
export const MOTIVATIONAL_MESSAGES_EN: string[] = [
  'Take a deep breath, Doctor… every senior consultant today once stood in your exact shoes in the ER with a racing heart on their first shift. You grow stronger every single day.',
  'Never underestimate 10 minutes of focused study in the middle of a busy day — the pearl you lock in today could save a patient on tomorrow’s shift.',
  'Internship year isn’t a memorization exam — it’s where you build clinical judgment and a steady heart that knows how to act safely under pressure.',
  'Feeling tired or overwhelmed at the start of a rotation is completely normal. Ask questions, take notes, review calmly… and trust that you are on the right track.',
  'Your patient doesn’t need you to recite Harrison’s cover to cover — they need you to spot Red Flags, act safely, and call for senior help at the right time.',
  'Every question you miss here is a mistake you prevented on a real patient in the ER. Celebrate your study misses!',
  'Take a steady breath, Doctor… a sip of water, one clear step at a time, and always remember: whoever saves a single life, it is as if they saved all of humanity.',
  'No doctor knows everything — a great doctor knows how to prioritize with ABCDE and stay calm amidst the noise.',
  'You are not behind and you are not falling short — every case you see and reinforce with spaced repetition becomes clinical instinct you will never lose.',
  'Remember that you practice the noblest profession in the world — even your calm smile to a frightened patient in the ER is a real part of healing.',
  'Night shifts can feel long, but they always pass — and each one leaves behind a calmer, sharper, more confident physician.',
  'Be as kind to yourself as you are to your patients. Small, consistent daily progress beats a burst of burnout every single time.',
  'When a tricky case stalls you, return to the fundamentals: vitals, blood glucose, ECG, and ruling out the worst first — clarity always follows.',
  'Your small daily steps in Etmaen are building a real clinical safety net before primary care service and residency.',
  'May your time, knowledge, and hands be blessed — bringing comfort and healing to every patient who walks through your door.',
  'Calmness is contagious! When you walk up to an anxious patient calm and prepared, half their fear eases before you even write the prescription.',
];

const KNOWN_TOAST_EN: Record<string, string> = {
  'أتممت جرعة اليوم بنجاح': 'Today’s dose completed!',
  'تم حفظ المراجعة المتباعدة': 'Spaced review saved',
  'تم تجاوز النقطة بنجاح': 'Mistake marked as resolved',
  'تمت الإزالة من شنطة الشفت': 'Removed from Shift Bag',
  'أُضيف إلى شنطة الشفت': 'Added to Shift Bag',
};

export function translateKnownToast(message: string, lang: AppLanguage): string {
  if (lang !== 'en') return message;
  return KNOWN_TOAST_EN[message] ?? message;
}

export function translateKnownAlarmStatus(
  message: string | null,
  lang: AppLanguage
): string | null {
  if (!message || lang !== 'en') return message;
  if (message.includes('تم إيقاف المنبه')) return 'Daily study alarm turned off.';
  if (message.includes('غفوة لمدة 5 دقائق')) return 'Snoozed for 5 minutes.';
  if (message.includes('تم ضبط المنبه')) {
    const timeMatch = message.match(/\d{1,2}:\d{2}/);
    return timeMatch
      ? `Daily study alarm scheduled for ${timeMatch[0]}.`
      : 'Daily study alarm scheduled.';
  }
  if (message.includes('إشعارات') || message.includes('الإذن')) {
    return 'In-app study alarm enabled. Keep notifications allowed for background alerts.';
  }
  return message;
}

export function translateKnownRedeemMessage(message: string, lang: AppLanguage): string {
  if (lang !== 'en') return message;
  if (message.includes('أدخل كود التفعيل')) return 'Please enter an activation code first.';
  if (message.includes('الوضع التجريبي المحلي')) {
    return 'Subscription activated in local demo mode! Welcome to Etmaen ✨';
  }
  if (message.includes('ETMAEN-DEMO-2026')) {
    return 'Invalid code (for local preview without Supabase, use ETMAEN-DEMO-2026).';
  }
  if (message.includes('تعذر التحقق من الكود')) {
    return 'Could not verify the code. Check your internet connection and try again.';
  }
  if (message.includes('تم تفعيل اشتراكك بنجاح')) {
    return 'Subscription activated! Wishing you a great clinical internship ✨';
  }
  if (message.includes('غير صحيح أو تم استخدامه')) {
    return 'Invalid activation code or already redeemed.';
  }
  return message;
}
