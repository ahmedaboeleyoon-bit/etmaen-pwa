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
  Stethoscope,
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

  // Review-First Gate: If user has due reviews today (and trial/sub is active), lock Today's Dose until due reviews finish!
  const reviewGateActive = isPremiumUnlocked && dueReviews.length > 0;
  const isDoseDone = completedDoseTopicIds.includes(todayDoseTopic.id);

  // Trigger Unlock Shimmer + Calm Frost Sparkles the instant Review-First Gate unlocks Today's Dose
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
    <div className="space-y-4 animate-fade-in">
      {/* 1. Warm Motivational Message Strip */}
      <section className="ios-card ios-card-rose p-4 overflow-visible">
        <SnowDrift enabled={prefs.snowEnabled} seed={0} />
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-rose-400/20 to-amber-400/20 border border-rose-300/35 dark:border-rose-400/25 flex items-center justify-center text-rose-600 dark:text-rose-300 shrink-0 mt-0.5">
            <Heart className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="text-[11px] font-bold text-rose-700 dark:text-rose-300">
                رسالة تطمين لقلبك
              </span>
              <button
                type="button"
                data-sound="soft-tap"
                onClick={() => setMotivationIdx((i) => (i + 1) % MOTIVATIONAL_MESSAGES.length)}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400 hover:text-cyan-700 dark:hover:text-cyan-300 px-2 py-1 rounded-xl bg-slate-100/80 dark:bg-slate-800/70 active:scale-95 transition"
              >
                <RefreshCw className="w-3 h-3" />
                <span>رسالة تانية</span>
              </button>
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-200 leading-7">
              <MedicalText
                text={MOTIVATIONAL_MESSAGES[motivationIdx]}
                onSelectTerm={openGlossaryTerm}
              />
            </p>
          </div>
        </div>
      </section>

      {/* 2. Review-First Gate (Prominent card when due reviews exist today) */}
      {reviewGateActive && (
        <section className="ios-card ios-card-amber p-5 overflow-visible border-amber-400/50 dark:border-amber-400/35">
          <SnowDrift enabled={prefs.snowEnabled} seed={1} />
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-11 h-11 rounded-2xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-700 dark:text-amber-300 shrink-0">
                <Layers className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-bold text-amber-700 dark:text-amber-300">
                  بوابة المراجعة أولاً • مستحق اليوم
                </span>
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  عندك {dueReviews.length}{' '}
                  {dueReviews.length === 1 ? 'مراجعة متباعدة مستحقة' : 'مراجعات متباعدة مستحقة'}
                </h2>
              </div>
            </div>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-300 mt-2.5 leading-6">
            خلّص مراجعتك المستحقة الأول عشان تثبّت اللي ذاكرته، وبمجرد ما تخلصها هتتفتحلك{' '}
            <strong>«جرعة النهاردة»</strong> تلقائياً!
          </p>

          <div className="mt-3.5 rounded-2xl bg-white/80 dark:bg-slate-900/60 border border-amber-200/70 dark:border-amber-700/40 p-3 flex items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                {getStageMeta(dueReviews[0].progress.stage).dayBadge} •{' '}
                {getStageMeta(dueReviews[0].progress.stage).title}
              </div>
              <div className="text-sm font-bold text-slate-900 dark:text-white truncate">
                {dueReviews[0].topic.title}
              </div>
            </div>
            <button
              type="button"
              data-sound="card-nav"
              onClick={() => setActiveReview(dueReviews[0])}
              className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-sm active:scale-95 transition shrink-0"
            >
              ابدأ المراجعة
            </button>
          </div>
        </section>
      )}

      {/* 3. Today's Dose Card (Locks temporarily when Review-First Gate is active) */}
      <section
        className={`ios-card ios-card-cyan p-5 overflow-visible ${
          justUnlocked ? 'unlock-shimmer ring-2 ring-cyan-400/60' : ''
        }`}
      >
        <SnowDrift enabled={prefs.snowEnabled} seed={2} />
        <FrostSparkles active={justUnlocked} />

        {justUnlocked && (
          <div className="mb-3 rounded-2xl bg-cyan-500/15 border border-cyan-400/35 px-3 py-2 text-xs font-bold text-cyan-800 dark:text-cyan-200 flex items-center gap-2 animate-fade-in">
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>عاش يا دكتور! خلّصت مراجعتك واتفتحت جرعة النهاردة تلقائياً ✨</span>
          </div>
        )}

        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="inline-flex items-center gap-2">
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-sky-500/20 border border-cyan-400/30 flex items-center justify-center text-cyan-700 dark:text-cyan-300">
              <Stethoscope className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] font-bold text-cyan-700 dark:text-cyan-300">
                جرعة النهاردة • راوند {currentRotationMeta.shortLabel}
              </div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                {todayDoseTopic.title}
              </h2>
            </div>
          </div>

          {isDoseDone && !reviewGateActive && (
            <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-400/30">
              تمت ✓
            </span>
          )}
        </div>

        <p className="text-xs text-slate-600 dark:text-slate-300 leading-6 mb-4">
          <MedicalText
            text={todayDoseTopic.summary}
            extraGlossary={todayDoseTopic.glossary}
            onSelectTerm={openGlossaryTerm}
          />
        </p>

        {/* Preview Pills */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {['4 كروت تفاعلية', `${todayDoseTopic.questions.length} حالات إكلينيكية`, 'أسماء تجارية مصرية'].map(
            (chip) => (
              <span
                key={chip}
                className="text-[11px] font-medium px-2.5 py-1 rounded-xl bg-slate-100/90 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300"
              >
                {chip}
              </span>
            )
          )}
        </div>

        {reviewGateActive ? (
          <div className="rounded-2xl bg-slate-100/90 dark:bg-slate-800/75 border border-dashed border-slate-300 dark:border-slate-600 p-3.5 flex items-center gap-3 text-xs text-slate-600 dark:text-slate-300">
            <Lock className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
            <span>
              مقفولة مؤقتاً حتى تنتهي من المراجعة المستحقة بالأعلى — ستُفتح تلقائياً فور إتمامها.
            </span>
          </div>
        ) : !isPremiumUnlocked ? (
          <button
            type="button"
            data-sound="soft-tap"
            onClick={() => setActiveTab('settings')}
            className="w-full py-3 rounded-2xl bg-amber-500/15 text-amber-800 dark:text-amber-200 border border-amber-400/35 text-xs font-bold flex items-center justify-center gap-2 active:scale-[0.98] transition"
          >
            <Lock className="w-4 h-4" />
            <span>انتهت التجربة المجانية — فعّل اشتراكك لفتح جرعة اليوم</span>
          </button>
        ) : (
          <button
            type="button"
            data-sound="card-nav"
            onClick={() => setStudyingTopic(todayDoseTopic)}
            className="ios-btn-primary w-full py-3.5 text-sm"
          >
            <BookOpen className="w-4 h-4" />
            <span>{isDoseDone ? 'إعادة تصفح جرعة النهاردة' : 'ابدأ جرعة النهاردة'}</span>
          </button>
        )}
      </section>

      {/* 4. Did You Know? (Medical) — ALWAYS FREE even after trial ends */}
      {currentDyk && (
        <section className="ios-card ios-card-emerald p-5 overflow-visible">
          <SnowDrift enabled={prefs.snowEnabled} seed={0} />
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-2xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center text-emerald-700 dark:text-emerald-300">
                <Lightbulb className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                    هل تعلم؟ (طبية)
                  </span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-semibold">
                    مجانية دائماً
                  </span>
                </div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  {currentDyk.title}
                </h3>
              </div>
            </div>

            <button
              type="button"
              data-sound="soft-tap"
              onClick={() => setDykIdx((i) => (i + 1) % didYouKnowList.length)}
              className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1.5 rounded-xl bg-slate-100/90 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-300 active:scale-95 transition shrink-0"
            >
              <RefreshCw className="w-3 h-3" />
              <span>تبديل</span>
            </button>
          </div>

          <p className="text-sm text-slate-700 dark:text-slate-200 leading-7">
            <MedicalText
              text={currentDyk.content}
              extraGlossary={currentDyk.glossary}
              onSelectTerm={openGlossaryTerm}
            />
          </p>
        </section>
      )}

      {/* 5. Non-Medical Cultural Break Card ("فاصل خارج الطب") */}
      <section className="ios-card ios-card-violet p-5 overflow-visible">
        <SnowDrift enabled={prefs.snowEnabled} seed={1} />
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-2xl bg-violet-500/15 border border-violet-400/30 flex items-center justify-center text-violet-700 dark:text-violet-300">
              <Coffee className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-[11px] font-bold text-violet-700 dark:text-violet-300">
                  فاصل خارج الطب
                </span>
                <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-violet-500/15 text-violet-700 dark:text-violet-300 font-medium">
                  {currentBreak.category}
                </span>
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                {currentBreak.title}
              </h3>
            </div>
          </div>

          <button
            type="button"
            data-sound="soft-tap"
            onClick={() => setBreakIdx((i) => (i + 1) % NON_MEDICAL_BREAKS.length)}
            className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1.5 rounded-xl bg-slate-100/90 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:text-violet-700 dark:hover:text-violet-300 active:scale-95 transition shrink-0"
          >
            <Sparkles className="w-3 h-3" />
            <span>فاصل آخر</span>
          </button>
        </div>

        <p className="text-sm text-slate-700 dark:text-slate-200 leading-7">
          {currentBreak.content}
        </p>
      </section>

      {/* Modals */}
      <TopicStudyModal topic={studyingTopic} onClose={() => setStudyingTopic(null)} />
      <ReviewSessionModal session={activeReview} onClose={() => setActiveReview(null)} />
    </div>
  );
};
