import React, { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Coffee,
  Heart,
  Layers,
  Lightbulb,
  Lock,
  RefreshCw,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MOTIVATIONAL_MESSAGES } from '../data/motivationalMessages';
import { NON_MEDICAL_BREAKS } from '../data/nonMedicalBreaks';
import { ROTATIONS, type SrsProgress, type Topic } from '../types';
import { SnowDrift } from './SnowDrift';
import { FrostSparkles } from './FrostSparkles';
import { MedicalText } from './MedicalText';
import { TopicStudyModal } from './TopicStudyModal';
import { ReviewSessionModal } from './ReviewSessionModal';
import { getStageMeta } from '../lib/srs';

export const TodayTab: React.FC = () => {
  const {
    prefs,
    dueReviews,
    todayDoseTopic,
    didYouKnowList,
    openGlossaryTerm,
    isPremiumUnlocked,
    setActiveTab,
    completedDoseTopicIds,
  } = useApp();

  const [motivationIdx, setMotivationIdx] = useState(
    () => Math.floor(Date.now() / (24 * 60 * 60 * 1000)) % MOTIVATIONAL_MESSAGES.length
  );
  const [dykIdx, setDykIdx] = useState(
    () => Math.floor(Date.now() / (24 * 60 * 60 * 1000)) % Math.max(1, didYouKnowList.length)
  );
  const [breakIdx, setBreakIdx] = useState(
    () => Math.floor(Date.now() / (24 * 60 * 60 * 1000)) % NON_MEDICAL_BREAKS.length
  );

  const [studyingTopic, setStudyingTopic] = useState<Topic | null>(null);
  const [activeReview, setActiveReview] = useState<{
    progress: SrsProgress;
    topic: Topic;
  } | null>(null);

  const currentDyk = didYouKnowList[dykIdx % didYouKnowList.length];
  const currentBreak = NON_MEDICAL_BREAKS[breakIdx % NON_MEDICAL_BREAKS.length];
  const currentRotationMeta =
    ROTATIONS.find((r) => r.id === prefs.currentRotation) || ROTATIONS[0];

  const reviewGateActive = isPremiumUnlocked && dueReviews.length > 0;
  const isDoseDone = completedDoseTopicIds.includes(todayDoseTopic.id);

  // Trigger Unlock Shimmer + Calm Frost Sparkles when Review-First Gate unlocks Today's Dose
  const prevGateRef = useRef(reviewGateActive);
  const [justUnlocked, setJustUnlocked] = useState(false);

  useEffect(() => {
    if (prevGateRef.current && !reviewGateActive && isPremiumUnlocked) {
      setJustUnlocked(true);
      const t = window.setTimeout(() => setJustUnlocked(false), 3200);
      prevGateRef.current = reviewGateActive;
      return () => window.clearTimeout(t);
    }
    prevGateRef.current = reviewGateActive;
  }, [reviewGateActive, isPremiumUnlocked]);

  return (
    <div className="space-y-5 animate-fade-in">
      {/* 1. Slim, Calm Motivational Whisper Strip (Low visual weight, no heavy card box) */}
      <section className="rounded-2xl bg-rose-500/[0.06] dark:bg-rose-400/[0.08] border border-rose-300/30 dark:border-rose-400/15 backdrop-blur-md px-3.5 py-2.5 flex items-start gap-2.5">
        <Heart className="w-4 h-4 text-rose-500 dark:text-rose-300 shrink-0 mt-1" />
        <p className="flex-1 text-xs text-slate-700 dark:text-slate-200 leading-6">
          <MedicalText
            text={MOTIVATIONAL_MESSAGES[motivationIdx]}
            onSelectTerm={openGlossaryTerm}
          />
        </p>
        <button
          type="button"
          data-sound="soft-tap"
          onClick={() => setMotivationIdx((i) => (i + 1) % MOTIVATIONAL_MESSAGES.length)}
          aria-label="تبديل الرسالة التحفيزية"
          title="رسالة تانية"
          className="w-7 h-7 rounded-full flex items-center justify-center text-slate-400 hover:text-rose-600 dark:hover:text-rose-300 hover:bg-white/60 dark:hover:bg-slate-800/60 shrink-0 active:scale-90 transition"
        >
          <RefreshCw className="w-3.5 h-3.5" />
        </button>
      </section>

      {/* 2. Review-First Gate (Takes Hero Spot with Snowdrift whenever reviews are due today) */}
      {reviewGateActive && (
        <section className="ios-card ios-card-amber p-5 overflow-visible border-amber-400/45 dark:border-amber-400/30">
          <SnowDrift enabled={prefs.snowEnabled} seed={1} />

          <div className="flex items-center gap-2 text-[11px] font-bold text-amber-700 dark:text-amber-300 mb-1.5">
            <Layers className="w-3.5 h-3.5" />
            <span>بوابة المراجعة أولاً · مستحق اليوم ({dueReviews.length})</span>
          </div>

          <h2 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
            {dueReviews[0].topic.title}
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-6">
            {getStageMeta(dueReviews[0].progress.stage).dayBadge} —{' '}
            {getStageMeta(dueReviews[0].progress.stage).title}. خلّصها الأول لتتفتح جرعة النهاردة تلقائياً.
          </p>

          <button
            type="button"
            data-sound="card-nav"
            onClick={() => setActiveReview(dueReviews[0])}
            className="mt-4 w-full py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm shadow-sm active:scale-[0.98] transition"
          >
            ابدأ المراجعة المستحقة
          </button>
        </section>
      )}

      {/* 3. HERO CARD — Today's Dose (Primary Focal Point of the screen) */}
      <section
        className={`ios-card ios-card-cyan p-5 overflow-visible ${
          justUnlocked ? 'unlock-shimmer ring-2 ring-cyan-400/60' : ''
        }`}
      >
        <SnowDrift enabled={prefs.snowEnabled && !reviewGateActive} seed={2} />
        <FrostSparkles active={justUnlocked} />

        {justUnlocked && (
          <div className="mb-3 rounded-xl bg-cyan-500/15 border border-cyan-400/30 px-3 py-2 text-xs font-bold text-cyan-800 dark:text-cyan-200 flex items-center gap-2 animate-fade-in">
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>عاش يا دكتور! اتفتحت جرعة النهاردة تلقائياً ✨</span>
          </div>
        )}

        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-xs font-bold text-cyan-700 dark:text-cyan-300">
            جرعة النهاردة · {currentRotationMeta.shortLabel}
          </span>
          {isDoseDone && !reviewGateActive && (
            <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
              مكتملة ✓
            </span>
          )}
        </div>

        <h2 className="text-lg font-bold text-slate-900 dark:text-white leading-snug">
          {todayDoseTopic.title}
        </h2>

        <p className="text-xs text-slate-600 dark:text-slate-300 leading-6 mt-2">
          <MedicalText
            text={todayDoseTopic.summary}
            extraGlossary={todayDoseTopic.glossary}
            onSelectTerm={openGlossaryTerm}
          />
        </p>

        {/* Subtle single-line metadata (no noisy chip boxes) */}
        <div className="mt-3 mb-4 text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-2">
          <span>4 كروت تفاعلية</span>
          <span>·</span>
          <span>{todayDoseTopic.questions.length} حالات إكلينيكية</span>
          <span>·</span>
          <span>أسماء مصرية</span>
        </div>

        {reviewGateActive ? (
          <div className="rounded-2xl bg-slate-100/80 dark:bg-slate-800/60 border border-dashed border-slate-300/80 dark:border-slate-700 p-3 flex items-center gap-2.5 text-xs text-slate-600 dark:text-slate-300">
            <Lock className="w-4 h-4 text-amber-500 shrink-0" />
            <span>مقفولة مؤقتاً لحين إتمام المراجعة المستحقة بالأعلى.</span>
          </div>
        ) : !isPremiumUnlocked ? (
          <button
            type="button"
            data-sound="soft-tap"
            onClick={() => setActiveTab('settings')}
            className="w-full py-3 rounded-2xl bg-amber-500/15 text-amber-800 dark:text-amber-200 border border-amber-400/30 text-xs font-bold flex items-center justify-center gap-2 active:scale-[0.98] transition"
          >
            <Lock className="w-4 h-4" />
            <span>فعّل اشتراكك لفتح جرعة النهاردة</span>
          </button>
        ) : (
          <button
            type="button"
            data-sound="card-nav"
            onClick={() => setStudyingTopic(todayDoseTopic)}
            className="ios-btn-primary w-full py-3.5 text-sm"
          >
            <BookOpen className="w-4 h-4" />
            <span>{isDoseDone ? 'تصفح الجرعة مجدداً' : 'ابدأ جرعة النهاردة'}</span>
          </button>
        )}
      </section>

      {/* Quiet Secondary Reading Section: Did You Know + Non-Medical Break */}
      <div className="space-y-3 pt-1">
        {/* 4. Did You Know? (Medical — Always Free) */}
        {currentDyk && (
          <section className="ios-card-quiet ios-card-emerald p-4">
            <div className="flex items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                <Lightbulb className="w-4 h-4 shrink-0" />
                <span>هل تعلم؟ (طبية)</span>
                {!isPremiumUnlocked && (
                  <span className="text-[10px] font-medium opacity-75">· مجانية دائماً</span>
                )}
              </div>
              <button
                type="button"
                data-sound="soft-tap"
                onClick={() => setDykIdx((i) => (i + 1) % didYouKnowList.length)}
                aria-label="تبديل معلومة هل تعلم"
                className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-300 px-2 py-1 rounded-full hover:bg-slate-100/70 dark:hover:bg-slate-800/60 active:scale-95 transition"
              >
                <RefreshCw className="w-3 h-3" />
                <span>تبديل</span>
              </button>
            </div>

            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1">
              {currentDyk.title}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-7">
              <MedicalText
                text={currentDyk.content}
                extraGlossary={currentDyk.glossary}
                onSelectTerm={openGlossaryTerm}
              />
            </p>
          </section>
        )}

        {/* 5. Non-Medical Cultural Break ("فاصل خارج الطب") */}
        <section className="ios-card-quiet ios-card-violet p-4">
          <div className="flex items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-2 text-xs font-bold text-violet-700 dark:text-violet-300">
              <Coffee className="w-4 h-4 shrink-0" />
              <span>فاصل خارج الطب</span>
              <span className="text-[10px] font-normal text-slate-400">· {currentBreak.category}</span>
            </div>
            <button
              type="button"
              data-sound="soft-tap"
              onClick={() => setBreakIdx((i) => (i + 1) % NON_MEDICAL_BREAKS.length)}
              aria-label="فاصل آخر"
              className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-400 hover:text-violet-600 dark:hover:text-violet-300 px-2 py-1 rounded-full hover:bg-slate-100/70 dark:hover:bg-slate-800/60 active:scale-95 transition"
            >
              <RefreshCw className="w-3 h-3" />
              <span>تبديل</span>
            </button>
          </div>

          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1">
            {currentBreak.title}
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-7">
            {currentBreak.content}
          </p>
        </section>
      </div>

      {/* Modals */}
      <TopicStudyModal topic={studyingTopic} onClose={() => setStudyingTopic(null)} />
      <ReviewSessionModal session={activeReview} onClose={() => setActiveReview(null)} />
    </div>
  );
};
