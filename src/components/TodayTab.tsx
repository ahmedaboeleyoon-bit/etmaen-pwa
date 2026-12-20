import React, { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeftRight,
  BookOpen,
  Calculator,
  Camera,
  ChevronLeft,
  Coffee,
  FileText,
  Layers,
  Lightbulb,
  Lock,
  Map as MapIcon,
  Pill,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { NON_MEDICAL_BREAKS } from '../data/nonMedicalBreaks';
import { ROTATIONS, type SrsProgress, type Topic } from '../types';
import { SnowDrift } from './SnowDrift';
import { FrostSparkles } from './FrostSparkles';
import { MedicalText } from './MedicalText';
import { getStageMeta } from '../lib/srs';
import { GlassButton } from '@/components/liquid-glass';

const TopicStudyModal = lazy(() =>
  import('./TopicStudyModal').then((m) => ({ default: m.TopicStudyModal }))
);
const ReviewSessionModal = lazy(() =>
  import('./ReviewSessionModal').then((m) => ({ default: m.ReviewSessionModal }))
);
const RotationCurriculumSheet = lazy(() =>
  import('./RotationCurriculumSheet').then((m) => ({ default: m.RotationCurriculumSheet }))
);

export const TodayTab: React.FC = () => {
  const {
    prefs,
    topics,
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

  // Auto-rotate daily medical tip & non-medical break automatically at LOCAL midnight (Cairo time)
  const getLocalDaySeed = () => {
    const d = new Date();
    return Math.floor(
      new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() / (24 * 60 * 60 * 1000)
    );
  };
  const [daySeed, setDaySeed] = useState(getLocalDaySeed);

  useEffect(() => {
    const checkDayRollover = () => {
      const nextSeed = getLocalDaySeed();
      setDaySeed((prev) => (prev === nextSeed ? prev : nextSeed));
    };
    const intervalId = window.setInterval(checkDayRollover, 60_000);
    window.addEventListener('focus', checkDayRollover);
    return () => {
      window.clearInterval(intervalId);
      window.removeEventListener('focus', checkDayRollover);
    };
  }, []);

  const [studyingTopic, setStudyingTopic] = useState<Topic | null>(null);
  const [curriculumOpen, setCurriculumOpen] = useState(false);
  const [activeReview, setActiveReview] = useState<{
    progress: SrsProgress;
    topic: Topic;
  } | null>(null);

  const rotationTopics = useMemo(
    () => topics.filter((t) => t.rotation === prefs.currentRotation),
    [topics, prefs.currentRotation]
  );
  const hasStructuredCurriculum = useMemo(
    () => rotationTopics.some((t) => typeof t.dayNumber === 'number'),
    [rotationTopics]
  );
  const rotationDoneCount = useMemo(
    () => rotationTopics.filter((t) => completedDoseTopicIds.includes(t.id)).length,
    [rotationTopics, completedDoseTopicIds]
  );

  const currentDyk = didYouKnowList[daySeed % Math.max(1, didYouKnowList.length)];
  const currentBreak = NON_MEDICAL_BREAKS[daySeed % NON_MEDICAL_BREAKS.length];
  const currentRotationMeta =
    ROTATIONS.find((r) => r.id === prefs.currentRotation) || ROTATIONS[0];

  const reviewGateActive = isPremiumUnlocked && dueReviews.length > 0;
  const isDoseDone = completedDoseTopicIds.includes(todayDoseTopic.id);
  const liquidEnabled = prefs.liquidGlass !== false;

  // Quietly pre-warm TopicStudyModal & ReviewSessionModal JS chunks on idle so opening feels 0ms instant
  useEffect(() => {
    const warm = () => {
      void import('./TopicStudyModal').catch(() => {});
      void import('./ReviewSessionModal').catch(() => {});
    };
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof win.requestIdleCallback === 'function') {
      const id = win.requestIdleCallback(warm, { timeout: 1500 });
      return () => win.cancelIdleCallback?.(id);
    }
    const t = window.setTimeout(warm, 800);
    return () => window.clearTimeout(t);
  }, []);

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
      {/* 1. Review-First Gate (Liquid Violet Prism Hero Card whenever due reviews exist today) */}
      {reviewGateActive && (
        <section className="lg-hero-violet p-5 overflow-visible">
          <SnowDrift enabled={prefs.snowEnabled} seed={1} />

          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md border border-white/25 text-[11px] font-bold text-white">
              <Layers className="w-3.5 h-3.5" aria-hidden="true" />
              <span>مراجعة مستحقة اليوم أولاً</span>
            </span>
            <span className="text-[11px] font-bold text-violet-100 tabular-nums">
              {getStageMeta(dueReviews[0].progress.stage).dayBadge} · متبقي {dueReviews.length}
            </span>
          </div>

          <h2 className="text-xl font-extrabold text-white leading-snug">
            {dueReviews[0].topic.title}
          </h2>
          <p className="text-xs text-violet-100/95 mt-1.5 leading-6">
            خلّص مراجعة اليوم ({getStageMeta(dueReviews[0].progress.stage).title}) عشان تتفتحلك جرعة النهاردة الجديدة تلقائياً.
          </p>

          {liquidEnabled ? (
            <GlassButton
              material="tinted"
              size="lg"
              icon={<Layers aria-hidden="true" />}
              iconPosition="start"
              data-sound="card-nav"
              onClick={() => setActiveReview(dueReviews[0])}
              className="mt-4 w-full rounded-full bg-white text-[#4338ca] font-extrabold shadow-lg shadow-indigo-950/25"
            >
              ابدأ المراجعة الآن
            </GlassButton>
          ) : (
            <button
              type="button"
              data-sound="card-nav"
              onClick={() => setActiveReview(dueReviews[0])}
              className="mt-4 w-full py-3.5 rounded-full bg-white/95 hover:bg-white text-[#4338ca] font-extrabold text-sm shadow-lg shadow-indigo-950/25 flex items-center justify-center gap-2 active:scale-[0.98] transition"
            >
              <Layers className="w-4 h-4" aria-hidden="true" />
              <span>ابدأ المراجعة الآن</span>
            </button>
          )}
        </section>
      )}

      {/* 2. HERO CARD — Today's Dose (Apple Liquid Violet Prism Card) */}
      <section
        className={`relative p-5 overflow-visible transition-[transform,opacity] duration-150 ease-out ${
          reviewGateActive ? 'lg-card-quiet opacity-90' : 'lg-hero-violet'
        } ${justUnlocked ? 'unlock-shimmer ring-2 ring-violet-300/80' : ''}`}
      >
        <SnowDrift enabled={prefs.snowEnabled && !reviewGateActive} seed={2} />
        <FrostSparkles active={justUnlocked} />

        {justUnlocked && (
          <div className="mb-3 rounded-xl bg-white/20 backdrop-blur-md px-3 py-2 text-xs font-bold text-white flex items-center gap-2 animate-fade-in">
            <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>عاش يا دكتور! خلّصت مراجعتك واتفتحت جرعة النهاردة</span>
          </div>
        )}

        <div className="flex items-center justify-between gap-2 mb-3">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold ${
              reviewGateActive
                ? 'bg-slate-200/85 dark:bg-slate-800 text-slate-700 dark:text-slate-200'
                : 'bg-white/20 backdrop-blur-md border border-white/25 text-white'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              {todayDoseTopic.dayNumber
                ? `اليوم ${todayDoseTopic.dayNumber} · ${currentRotationMeta.shortLabel}`
                : `جرعة النهاردة · ${currentRotationMeta.shortLabel}`}
            </span>
          </span>

          <span
            className={`text-[11px] font-bold tabular-nums ${
              reviewGateActive ? 'text-slate-500 dark:text-slate-400' : 'text-violet-100/95'
            }`}
          >
            {isDoseDone && !reviewGateActive
              ? 'مكتملة ✓'
              : `5 محطات · ${todayDoseTopic.questions.length} حالات`}
          </span>
        </div>

        <h2
          className={`text-xl font-extrabold leading-snug ${
            reviewGateActive ? 'text-slate-800 dark:text-slate-200' : 'text-white'
          }`}
        >
          {todayDoseTopic.title}
        </h2>

        <p
          className={`text-xs leading-6 mt-2 mb-4 ${
            reviewGateActive ? 'text-slate-600 dark:text-slate-300' : 'text-violet-100/95'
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
            <Lock className="w-4 h-4 text-violet-500 shrink-0" aria-hidden="true" />
            <span>مقفولة مؤقتاً لحين إتمام المراجعة المستحقة بالأعلى.</span>
          </div>
        ) : !isPremiumUnlocked ? (
          <button
            type="button"
            data-sound="soft-tap"
            onClick={() => setActiveTab('settings')}
            className="w-full py-3.5 rounded-full bg-white/95 hover:bg-white text-[#4338ca] font-extrabold text-sm shadow-lg shadow-indigo-950/25 flex items-center justify-center gap-2 active:scale-[0.98] transition"
          >
            <Lock className="w-4 h-4" aria-hidden="true" />
            <span>فعّل اشتراكك لفتح جرعة النهاردة</span>
          </button>
        ) : liquidEnabled ? (
          <GlassButton
            material="tinted"
            size="lg"
            icon={<BookOpen aria-hidden="true" />}
            iconPosition="start"
            data-sound="card-nav"
            onClick={() => setStudyingTopic(todayDoseTopic)}
            className="w-full rounded-full bg-white text-[#4338ca] font-extrabold shadow-lg shadow-indigo-950/25"
          >
            {isDoseDone ? 'تصفح الجرعة مجدداً' : 'ابدأ جرعة النهاردة الآن'}
          </GlassButton>
        ) : (
          <button
            type="button"
            data-sound="card-nav"
            onClick={() => setStudyingTopic(todayDoseTopic)}
            className="w-full py-3.5 rounded-full bg-white/95 hover:bg-white text-[#4338ca] font-extrabold text-sm shadow-lg shadow-indigo-950/25 flex items-center justify-center gap-2 active:scale-[0.98] transition"
          >
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            <span>{isDoseDone ? 'تصفح الجرعة مجدداً' : 'ابدأ جرعة النهاردة الآن'}</span>
          </button>
        )}

        {hasStructuredCurriculum && (
          <div className="mt-3 space-y-2">
            {rotationTopics.length > 0 && (
              <div
                aria-label="نسبة تقدمك في الراوند"
                className={`h-1 w-full rounded-full overflow-hidden ${
                  reviewGateActive ? 'bg-slate-300/70 dark:bg-slate-700' : 'bg-white/20'
                }`}
              >
                <div
                  className={`h-full rounded-full transition-[width] duration-300 ease-out ${
                    reviewGateActive ? 'bg-violet-500' : 'bg-white'
                  }`}
                  style={{
                    width: `${Math.round((rotationDoneCount / rotationTopics.length) * 100)}%`,
                  }}
                />
              </div>
            )}
            <button
              type="button"
              data-sound="soft-tap"
              onClick={() => setCurriculumOpen(true)}
              className={`w-full py-2 px-3.5 rounded-full text-[11px] font-bold flex items-center justify-between gap-2 transition-[transform,opacity] duration-150 ease-out active:scale-[0.98] ${
                reviewGateActive
                  ? 'bg-slate-200/75 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200'
                  : 'bg-white/15 hover:bg-white/22 border border-white/20 text-white'
              }`}
            >
              <span className="inline-flex items-center gap-1.5 min-w-0">
                <MapIcon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">
                  خريطة منهج {currentRotationMeta.label} ({rotationTopics.length} موضوعاً)
                </span>
              </span>
              <span className="inline-flex items-center gap-1 shrink-0 tabular-nums opacity-95">
                <span>
                  {rotationDoneCount}/{rotationTopics.length}
                </span>
                <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </button>
          </div>
        )}
      </section>

      {/* 3. 2x2 Pure Neutral Quick Shift Command Grid */}
      <section aria-label="وصول سريع للاستقبال" className="grid grid-cols-2 gap-2.5">
        <button
          type="button"
          data-sound="card-nav"
          onClick={() => openTool('drugs')}
          className="lg-card-quiet rounded-[22px] p-3.5 text-right flex items-center gap-3 hover:border-emerald-400/55 active:scale-[0.97] transition"
        >
          <span className="w-10 h-10 rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border border-emerald-400/30 flex items-center justify-center shrink-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]">
            <Pill className="w-5 h-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <div className="text-xs font-extrabold text-slate-900 dark:text-white leading-snug truncate">
              أدوية مصر
            </div>
          </div>
        </button>

        <button
          type="button"
          data-sound="card-nav"
          onClick={() => openTool('rx')}
          className="lg-card-quiet rounded-[22px] p-3.5 text-right flex items-center gap-3 hover:border-violet-400/55 active:scale-[0.97] transition"
        >
          <span className="w-10 h-10 rounded-2xl bg-violet-500/15 text-violet-600 dark:text-violet-300 border border-violet-400/30 flex items-center justify-center shrink-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]">
            <FileText className="w-5 h-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <div className="text-xs font-extrabold text-slate-900 dark:text-white leading-snug truncate">
              الاستقبال والروشتات
            </div>
          </div>
        </button>

        <div
          aria-disabled="true"
          title="تحاليل و ECG — سيتوفر قريباً"
          className="lg-card-quiet rounded-[22px] p-3.5 text-right flex items-center gap-3 opacity-75 select-none cursor-not-allowed"
        >
          <span className="w-10 h-10 rounded-2xl bg-cyan-500/12 text-cyan-600/80 dark:text-cyan-300/80 border border-cyan-400/25 flex items-center justify-center shrink-0 relative">
            <Camera className="w-5 h-5" aria-hidden="true" />
            <span className="absolute -bottom-1 -left-1 w-4 h-4 rounded-full bg-slate-900/90 dark:bg-slate-950 border border-amber-400/60 flex items-center justify-center">
              <Lock className="w-2.5 h-2.5 text-amber-400" aria-hidden="true" />
            </span>
          </span>
          <div className="min-w-0">
            <div className="text-xs font-extrabold text-slate-800 dark:text-slate-200 leading-snug truncate">
              تحاليل و ECG
            </div>
            <div className="text-[11px] font-bold text-amber-700 dark:text-amber-300 mt-0.5 inline-flex items-center gap-1">
              <Lock className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span>سيتوفر قريباً</span>
            </div>
          </div>
        </div>

        <button
          type="button"
          data-sound="card-nav"
          onClick={() => openTool('calculators')}
          className="lg-card-quiet rounded-[22px] p-3.5 text-right flex items-center gap-3 hover:border-amber-400/55 active:scale-[0.97] transition"
        >
          <span className="w-10 h-10 rounded-2xl bg-amber-500/15 text-amber-600 dark:text-amber-300 border border-amber-400/30 flex items-center justify-center shrink-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]">
            <Calculator className="w-5 h-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <div className="text-xs font-extrabold text-slate-900 dark:text-white leading-snug truncate">
              حاسبات الشفت
            </div>
          </div>
        </button>
      </section>

      {/* 4. Editorial Quote Card: Did You Know + Non-Medical Break */}
      <section className="lg-card-quiet rounded-[24px] p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 min-w-0">
            <span
              className={`w-2 h-2 rounded-full shrink-0 ${
                readingMode === 'dyk' ? 'bg-emerald-500' : 'bg-violet-500'
              }`}
              aria-hidden="true"
            />
            {readingMode === 'dyk' ? (
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-600 dark:text-slate-300">
                <Lightbulb className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                <span>معلومة طبية</span>
                {!isPremiumUnlocked && (
                  <span className="text-[10px] text-emerald-600 dark:text-emerald-400">· مجانية</span>
                )}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-600 dark:text-slate-300 truncate">
                <Coffee className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400 shrink-0" aria-hidden="true" />
                <span className="truncate">فاصل خارج الطب · {currentBreak.category}</span>
              </span>
            )}
          </div>

          <button
            type="button"
            data-sound="soft-tap"
            onClick={() => setReadingMode((m) => (m === 'dyk' ? 'break' : 'dyk'))}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100/90 hover:bg-slate-200/80 dark:bg-slate-800/80 dark:hover:bg-slate-700/80 text-[10.5px] font-bold text-slate-600 dark:text-slate-300 transition active:scale-95 shrink-0"
          >
            <ArrowLeftRight className="w-3 h-3" aria-hidden="true" />
            <span>{readingMode === 'dyk' ? 'فاصل خارج الطب' : 'معلومة طبية'}</span>
          </button>
        </div>

        {readingMode === 'dyk' && currentDyk ? (
          <div
            key="dyk"
            className="border-r-2 border-emerald-500/45 pr-3 space-y-1.5 animate-fade-in"
          >
            <h3 className="text-[14px] font-extrabold text-slate-900 dark:text-white leading-snug">
              {currentDyk.title}
            </h3>
            <p className="text-[12.5px] text-slate-700 dark:text-slate-200 leading-[1.85]">
              <MedicalText
                text={currentDyk.content}
                extraGlossary={currentDyk.glossary}
                onSelectTerm={openGlossaryTerm}
              />
            </p>
          </div>
        ) : (
          <div
            key="break"
            className="border-r-2 border-violet-500/45 pr-3 space-y-1.5 animate-fade-in"
          >
            <h3 className="text-[14px] font-extrabold text-slate-900 dark:text-white leading-snug">
              {currentBreak.title}
            </h3>
            <p className="text-[12.5px] text-slate-700 dark:text-slate-200 leading-[1.85]">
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
        {curriculumOpen && (
          <RotationCurriculumSheet
            open={curriculumOpen}
            onClose={() => setCurriculumOpen(false)}
            rotationMeta={currentRotationMeta}
            topics={rotationTopics}
            todayDoseTopicId={todayDoseTopic.id}
            completedTopicIds={completedDoseTopicIds}
            isPremiumUnlocked={isPremiumUnlocked}
            onSelectTopic={(t) => setStudyingTopic(t)}
            onLockedTap={() => setActiveTab('settings')}
          />
        )}
      </Suspense>
    </div>
  );
};
