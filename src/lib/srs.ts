import type { SrsProgress } from '../types';

/**
 * Progressive SM-2 Spaced Repetition Schedule for Etmaen:
 * - Day 0 (Stage 1 done): Foundation (4 core cards) -> schedules Stage 2 in +1 day (Day 1)
 * - Day 1 (Stage 2 done): Common ER pitfalls + advanced Q -> schedules Stage 3 in +2 days (Day 3 total)
 * - Day 3 (Stage 3 done): DDx + twist case -> schedules Stage 4 in +4 days (Day 7 total)
 * - Day 7 (Stage 4 done): Economic alternatives & complications -> schedules Stage 5 in +14 days (Day 21 total)
 * - Day 21 (Stage 5): Mastered!
 */

const DAY_MS = 24 * 60 * 60 * 1000;

export function addDaysIso(baseDate: Date, days: number): string {
  return new Date(baseDate.getTime() + days * DAY_MS).toISOString();
}

export function createInitialSrsProgress(topicId: string, now = new Date()): SrsProgress {
  return {
    topicId,
    stage: 1, // Day 0 Foundation completed; waiting for Stage 2 on Day 1
    easeFactor: 2.5,
    intervalDays: 1,
    repetitions: 1,
    lapses: 0,
    lastReviewedAt: now.toISOString(),
    nextReviewAt: addDaysIso(now, 1),
    mastered: false,
  };
}

/**
 * Next active review stage that the user is about to study when a card is due.
 * stage=1 -> studying Stage 2 (Day 1)
 * stage=2 -> studying Stage 3 (Day 3)
 * stage=3 -> studying Stage 4 (Day 7)
 * stage=4 -> final Day 21 mastery confirmation (or Stage 4 recap) -> Mastered (stage=5)
 */
export function getUpcomingStageNumber(progress: SrsProgress): 2 | 3 | 4 | 5 {
  if (progress.stage <= 1) return 2;
  if (progress.stage === 2) return 3;
  if (progress.stage === 3) return 4;
  return 5;
}

export function getStageMeta(stage: 1 | 2 | 3 | 4 | 5): {
  title: string;
  dayBadge: string;
  description: string;
} {
  switch (stage) {
    case 1:
      return {
        title: 'المرحلة 2: أخطاء الاستقبال الشائعة',
        dayBadge: 'يوم 1',
        description: 'أشهر الأخطاء الشائعة في الاستقبال + سؤال متقدم',
      };
    case 2:
      return {
        title: 'المرحلة 3: التشخيص التفريقي (DDx)',
        dayBadge: 'يوم 3',
        description: 'التشخيص التفريقي + حالة فيها لفة',
      };
    case 3:
      return {
        title: 'المرحلة 4: البدائل الاقتصادية والمضاعفات',
        dayBadge: 'يوم 7',
        description: 'البدائل الاقتصادية والمضاعفات + سؤال بمستوى أعلى',
      };
    case 4:
      return {
        title: 'مرحلة التثبيت النهائي (يوم 21)',
        dayBadge: 'يوم 21',
        description: 'مراجعة سريعة للتثبيت النهائي والترقية لـ Mastered',
      };
    case 5:
      return {
        title: 'تم التثبيت النهائي (Mastered)',
        dayBadge: 'Mastered',
        description: 'أتممت منحنى النسيان الكامل بنجاح',
      };
  }
}

export function isReviewDue(progress: SrsProgress, now = new Date()): boolean {
  if (progress.mastered || progress.stage >= 5) return false;
  const nextMs = new Date(progress.nextReviewAt).getTime();
  if (!Number.isFinite(nextMs)) return true;
  return nextMs <= now.getTime();
}

/**
 * Applies SM-2 rating after a review session:
 * - 'remembered' ("ثبتت — انقل للمرحلة الجاية")
 * - 'forgot'     ("نسيتها — عيدها بكرة")
 */
export function evaluateSrsReview(
  current: SrsProgress,
  outcome: 'remembered' | 'forgot',
  now = new Date()
): SrsProgress {
  if (outcome === 'forgot') {
    const newEase = Math.max(1.3, Number((current.easeFactor - 0.2).toFixed(2)));
    const nextStage = current.stage >= 5 ? 4 : current.stage;
    return {
      ...current,
      stage: nextStage,
      easeFactor: newEase,
      intervalDays: 1,
      lapses: current.lapses + 1,
      lastReviewedAt: now.toISOString(),
      nextReviewAt: addDaysIso(now, 1),
      mastered: false,
    };
  }

  // Remembered -> advance progressive stage following 0 -> 1 -> 3 -> 7 -> 21 curve
  const quality = 5;
  const sm2Delta = 0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02);
  const newEase = Math.max(1.3, Number((current.easeFactor + sm2Delta).toFixed(2)));

  if (current.stage === 1) {
    // Completed Stage 2 (Day 1) -> next is Day 3 (+2 days from Day 1)
    return {
      ...current,
      stage: 2,
      easeFactor: newEase,
      intervalDays: 2,
      repetitions: current.repetitions + 1,
      lastReviewedAt: now.toISOString(),
      nextReviewAt: addDaysIso(now, 2),
      mastered: false,
    };
  }

  if (current.stage === 2) {
    // Completed Stage 3 (Day 3) -> next is Day 7 (+4 days from Day 3)
    return {
      ...current,
      stage: 3,
      easeFactor: newEase,
      intervalDays: 4,
      repetitions: current.repetitions + 1,
      lastReviewedAt: now.toISOString(),
      nextReviewAt: addDaysIso(now, 4),
      mastered: false,
    };
  }

  if (current.stage === 3) {
    // Completed Stage 4 (Day 7) -> next is Day 21 (+14 days from Day 7)
    return {
      ...current,
      stage: 4,
      easeFactor: newEase,
      intervalDays: 14,
      repetitions: current.repetitions + 1,
      lastReviewedAt: now.toISOString(),
      nextReviewAt: addDaysIso(now, 14),
      mastered: false,
    };
  }

  // Stage 4 -> Stage 5 (Day 21 Mastered!)
  return {
    ...current,
    stage: 5,
    easeFactor: newEase,
    intervalDays: 21,
    repetitions: current.repetitions + 1,
    lastReviewedAt: now.toISOString(),
    nextReviewAt: addDaysIso(now, 21),
    mastered: true,
  };
}

export function formatArabicNextReview(isoDate: string, now = new Date()): string {
  const target = new Date(isoDate);
  if (!Number.isFinite(target.getTime())) return 'مستحقة الآن';
  const diffMs = target.getTime() - now.getTime();
  if (diffMs <= 0) return 'مستحقة الآن';

  const hours = Math.ceil(diffMs / (1000 * 60 * 60));
  const days = Math.ceil(diffMs / DAY_MS);

  const dateFormatted = target.toLocaleDateString('ar-EG', {
    day: 'numeric',
    month: 'short',
  });

  if (hours < 24) {
    return `تُفتح خلال ${hours} ساعة (${dateFormatted})`;
  }
  if (days === 1) {
    return `تُفتح غداً (${dateFormatted})`;
  }
  if (days === 2) {
    return `تُفتح بعد يومين (${dateFormatted})`;
  }
  return `تُفتح بعد ${days} أيام (${dateFormatted})`;
}
