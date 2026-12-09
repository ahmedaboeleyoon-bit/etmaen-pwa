import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Camera,
  Coffee,
  FileText,
  Layers,
  Lightbulb,
  Lock,
  Pill,
  RefreshCw,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { NON_MEDICAL_BREAKS } from '../data/nonMedicalBreaks';
import { ROTATIONS, type SrsProgress, type Topic } from '../types';
import { SnowDrift } from './SnowDrift';
import { FrostSparkles } from './FrostSparkles';
import { MedicalText } from './MedicalText';
import { getStageMeta } from '../lib/srs';

const TopicStudyModal = lazy(() =>
  import('./TopicStudyModal').then((m) => ({ default: m.TopicStudyModal }))
);
const ReviewSessionModal = lazy(() =>
  import('./ReviewSessionModal').then((m) => ({ default: m.ReviewSessionModal }))
);

export const TodayTab: React.FC = () => {
  const {
    prefs,
    dueReviews,
    todayDoseTopic,
    didYouKnowList,
    openGlossaryTerm,
    isPremiumUnlocked,
    setActiveTab,
    openTool,
    completedDoseTopicIds,
  } = useApp();

  const [readingMode, setReadingMode] = useState<'dyk' | 'break'>('dyk');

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
    <div className="space-y-4 animate-fade-in pt-1">
      {/* 1. Review-First Gate (Royal Violet Hero Card whenever due reviews exist today) */}
      {reviewGateActive && (
        <section className="relative rounded-[28px] bg-gradient-to-br from-[#7c3aed] via-[#6636ea] to-[#4338ca] text-white border border-violet-300/35 shadow-[0_18px_42px_-12px_rgba(109,40,217,0.55)] p-5 overflow-visible">
          <SnowDrift enabled={prefs.snowEnabled} seed={1} />

          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-[11px] font-bold text-white">
              <Layers className="w-3.5 h-3.5" />
              <span>مراجعة مستحقة اليوم أولاً</span>
            </span>
            <span className="text-[11px] font-semibold text-violet-100">
              {getStageMeta(dueReviews[0].progress.stage).dayBadge} · متبقي {dueReviews.length}
            </span>
          </div>

          <h2 className="text-xl font-bold text-white leading-snug">
            {dueReviews[0].topic.title}
          </h2>
          <p className="text-xs text-violet-100/90 mt-1.5 leading-6">
            خلّص مراجعة اليوم ({getStageMeta(dueReviews[0].progress.stage).title}) عشان تتفتحلك جرعة النهاردة الجديدة تلقائياً.
          </p>

          <button
            type="button"
            data-sound="card-nav"
            onClick={() => setActiveReview(dueReviews[0])}
            className="mt-4 w-full py-3.5 rounded-2xl bg-white hover:bg-violet-50 text-[#4f46e5] font-extrabold text-sm shadow-lg flex items-center justify-center gap-2 active:scale-[0.98] transition"
          >
            <Layers className="w-4 h-4" />
            <span>ابدأ المراجعة الآن</span>
          </button>
        </section>
      )}

      {/* 2. HERO CARD — Today's Dose (Royal Violet-Indigo Aesthetic matching user's signature card) */}
      <section
        className={`relative rounded-[28px] p-5 overflow-visible transition-all duration-300 ${
          reviewGateActive
            ? 'ios-card-quiet opacity-85'
            : 'bg-gradient-to-br from-[#7c3aed] via-[#6636ea] to-[#4338ca] text-white border border-violet-300/35 shadow-[0_18px_42px_-12px_rgba(109,40,217,0.55)]'
        } ${justUnlocked ? 'unlock-shimmer ring-2 ring-violet-300/80' : ''}`}
      >
        <SnowDrift enabled={prefs.snowEnabled && !reviewGateActive} seed={2} />
        <FrostSparkles active={justUnlocked} />

        {justUnlocked && (
          <div className="mb-3 rounded-xl bg-white/20 backdrop-blur-md px-3 py-2 text-xs font-bold text-white flex items-center gap-2 animate-fade-in">
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>عاش يا دكتور! خلّصت مراجعتك واتفتحت جرعة النهاردة ✨</span>
          </div>
        )}

        <div className="flex items-center justify-between gap-2 mb-3">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold ${
              reviewGateActive
                ? 'bg-slate-200/80 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                : 'bg-white/20 backdrop-blur-md text-white'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>جرعة النهاردة · {currentRotationMeta.shortLabel}</span>
          </span>

          <span
            className={`text-[11px] font-semibold ${
              reviewGateActive ? 'text-slate-500 dark:text-slate-400' : 'text-violet-100/90'
            }`}
          >
            {isDoseDone && !reviewGateActive
              ? 'مكتملة ✓'
              : `5 محطات · ${todayDoseTopic.questions.length} حالات`}
          </span>
        </div>

        <h2
          className={`text-xl font-bold leading-snug ${
            reviewGateActive ? 'text-slate-800 dark:text-slate-200' : 'text-white'
          }`}
        >
          {todayDoseTopic.title}
        </h2>

        <p
          className={`text-xs leading-6 mt-2 mb-4 ${
            reviewGateActive ? 'text-slate-500 dark:text-slate-400' : 'text-violet-100/90'
          }`}
        >
          <MedicalText
            text={todayDoseTopic.summary}
            extraGlossary={todayDoseTopic.glossary}
            onSelectTerm={openGlossaryTerm}
            onDarkHero={!reviewGateActive}
          />
        </p>

        {reviewGateActive ? (
          <div className="rounded-2xl bg-slate-100/85 dark:bg-slate-800/65 border border-dashed border-slate-300/80 dark:border-slate-700 p-3 flex items-center gap-2.5 text-xs text-slate-600 dark:text-slate-300">
            <Lock className="w-4 h-4 text-violet-500 shrink-0" />
            <span>مقفولة مؤقتاً لحين إتمام المراجعة المستحقة بالأعلى.</span>
          </div>
        ) : !isPremiumUnlocked ? (
          <button
            type="button"
            data-sound="soft-tap"
            onClick={() => setActiveTab('settings')}
            className="w-full py-3.5 rounded-2xl bg-white/95 hover:bg-white text-[#4f46e5] font-extrabold text-sm shadow-lg flex items-center justify-center gap-2 active:scale-[0.98] transition"
          >
            <Lock className="w-4 h-4" />
            <span>فعّل اشتراكك لفتح جرعة النهاردة</span>
          </button>
        ) : (
          <button
            type="button"
            data-sound="card-nav"
            onClick={() => setStudyingTopic(todayDoseTopic)}
            className="w-full py-3.5 rounded-2xl bg-white hover:bg-violet-50 text-[#4f46e5] font-extrabold text-sm shadow-lg flex items-center justify-center gap-2 active:scale-[0.98] transition"
          >
            <BookOpen className="w-4 h-4" />
            <span>{isDoseDone ? 'تصفح الجرعة مجدداً' : 'ابدأ جرعة النهاردة الآن'}</span>
          </button>
        )}
      </section>

      {/* 3. Quick Shift Shortcuts Strip ("وصول سريع للاستقبال") */}
      <section aria-label="وصول سريع للاستقبال" className="grid grid-cols-3 gap-2">
        <button
          type="button"
          data-sound="soft-tap"
          onClick={() => openTool('reader')}
          className="ios-card-quiet p-3 flex flex-col items-center justify-center gap-1.5 text-center hover:border-cyan-400/50 active:scale-[0.97] transition"
        >
          <span className="w-8 h-8 rounded-xl bg-cyan-500/15 text-cyan-600 dark:text-cyan-300 flex items-center justify-center">
            <Camera className="w-4 h-4" />
          </span>
          <span className="text-[11px] font-bold text-slate-800 dark:text-slate-100">
            تحليل / ECG
          </span>
        </button>

        <button
          type="button"
          data-sound="soft-tap"
          onClick={() => openTool('drugs')}
          className="ios-card-quiet p-3 flex flex-col items-center justify-center gap-1.5 text-center hover:border-emerald-400/50 active:scale-[0.97] transition"
        >
          <span className="w-8 h-8 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 flex items-center justify-center">
            <Pill className="w-4 h-4" />
          </span>
          <span className="text-[11px] font-bold text-slate-800 dark:text-slate-100">
            دواء وبدائل
          </span>
        </button>

        <button
          type="button"
          data-sound="soft-tap"
          onClick={() => openTool('rx')}
          className="ios-card-quiet p-3 flex flex-col items-center justify-center gap-1.5 text-center hover:border-violet-400/50 active:scale-[0.97] transition"
        >
          <span className="w-8 h-8 rounded-xl bg-violet-500/15 text-violet-600 dark:text-violet-300 flex items-center justify-center">
            <FileText className="w-4 h-4" />
          </span>
          <span className="text-[11px] font-bold text-slate-800 dark:text-slate-100">
            روشتة سريعة
          </span>
        </button>
      </section>

      {/* 4. Unified Quiet Reading Card: Did You Know + Non-Medical Break */}
      <section
        className={`ios-card-quiet p-4 ${
          readingMode === 'dyk' ? 'ios-card-emerald' : 'ios-card-violet'
        }`}
      >
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="inline-flex rounded-xl bg-slate-200/70 dark:bg-slate-800/80 p-0.5">
            <button
              type="button"
              data-sound="soft-tap"
              onClick={() => setReadingMode('dyk')}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
                readingMode === 'dyk'
                  ? 'bg-white dark:bg-slate-700 text-emerald-700 dark:text-emerald-300 shadow-sm'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              <Lightbulb className="w-3.5 h-3.5" />
              <span>معلومة طبية</span>
            </button>
            <button
              type="button"
              data-sound="soft-tap"
              onClick={() => setReadingMode('break')}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
                readingMode === 'break'
                  ? 'bg-white dark:bg-slate-700 text-violet-700 dark:text-violet-300 shadow-sm'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              <Coffee className="w-3.5 h-3.5" />
              <span>فاصل خارج الطب</span>
            </button>
          </div>

          <button
            type="button"
            data-sound="soft-tap"
            onClick={() =>
              readingMode === 'dyk'
                ? setDykIdx((i) => (i + 1) % Math.max(1, didYouKnowList.length))
                : setBreakIdx((i) => (i + 1) % NON_MEDICAL_BREAKS.length)
            }
            aria-label="تبديل المحتوى"
            className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-300 px-2 py-1 rounded-full hover:bg-slate-100/70 dark:hover:bg-slate-800/60 active:scale-95 transition"
          >
            <RefreshCw className="w-3 h-3" />
            <span>تبديل</span>
          </button>
        </div>

        {readingMode === 'dyk' && currentDyk ? (
          <div className="animate-fade-in">
            <div className="flex items-center justify-between gap-2 mb-1">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                {currentDyk.title}
              </h3>
              {!isPremiumUnlocked && (
                <span className="text-[10px] font-medium text-emerald-700 dark:text-emerald-300 shrink-0">
                  مجانية دائماً
                </span>
              )}
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-7">
              <MedicalText
                text={currentDyk.content}
                extraGlossary={currentDyk.glossary}
                onSelectTerm={openGlossaryTerm}
              />
            </p>
          </div>
        ) : (
          <div className="animate-fade-in">
            <div className="flex items-center justify-between gap-2 mb-1">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                {currentBreak.title}
              </h3>
              <span className="text-[10px] font-medium text-violet-600 dark:text-violet-300 shrink-0">
                {currentBreak.category}
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-7">
              {currentBreak.content}
            </p>
          </div>
        )}
      </section>

      {/* Modals (Lazy-loaded cleanly) */}
      <Suspense fallback={null}>
        {studyingTopic && (
          <TopicStudyModal topic={studyingTopic} onClose={() => setStudyingTopic(null)} />
        )}
        {activeReview && (
          <ReviewSessionModal session={activeReview} onClose={() => setActiveReview(null)} />
        )}
      </Suspense>
    </div>
  );
};
