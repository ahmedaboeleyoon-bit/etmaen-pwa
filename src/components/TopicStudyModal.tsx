import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Circle,
  FlaskConical,
  HelpCircle,
  Pill,
  ShieldAlert,
  Sparkles,
  Stethoscope,
  XCircle,
} from 'lucide-react';
import type { Topic } from '../types';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../i18n';
import { getLocalizedTopic, resolveLocalizedTopicStations } from '../lib/localizedContent';
import { Ltr, MedicalText } from './MedicalText';
import { FrostSparkles } from './FrostSparkles';
import { soundEngine } from '../lib/soundEngine';
import { GlassButton } from '@/components/liquid-glass';

interface TopicStudyModalProps {
  topic: Topic | null;
  onClose: () => void;
}

const STATION_META = [
  { labelAr: 'حالة حقيقية جايالك دلوقتي', labelEn: 'Real ER Case Coming In Now', Icon: Activity },
  { labelAr: 'شرح عام للموضوع', labelEn: 'Clinical Overview', Icon: Stethoscope },
  { labelAr: 'التحاليل والفحوصات', labelEn: 'Labs & Diagnostics', Icon: FlaskConical },
  { labelAr: 'بطاقة الروشتة وأسعار مصر', labelEn: 'ER & Home Rx + Egypt Prices', Icon: Pill },
  { labelAr: 'اختبار الحالات والقاعدة الذهبية', labelEn: 'Clinical Cases & Golden Rule', Icon: CheckCircle2 },
];

interface WhyDisclosureProps {
  note?: string;
  extraGlossary: Topic['glossary'];
  onSelectTerm: ReturnType<typeof useApp>['openGlossaryTerm'];
  label?: string;
}

const WhyDisclosure: React.FC<WhyDisclosureProps> = ({
  note,
  extraGlossary,
  onSelectTerm,
  label,
}) => {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  if (!note || !note.trim()) return null;
  const resolvedLabel = label ?? t('ليه؟', 'Why?');

  return (
    <div className="mt-2">
      <button
        type="button"
        data-sound="soft-tap"
        aria-expanded={open}
        onClick={(e) => {
          e.stopPropagation();
          setOpen((v) => !v);
        }}
        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 hover:bg-slate-200/80 dark:bg-slate-800/85 dark:hover:bg-slate-700/80 text-slate-700 dark:text-slate-200 text-[12px] font-semibold transition active:scale-95"
      >
        <HelpCircle className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" aria-hidden="true" />
        <span>{resolvedLabel}</span>
        <ChevronDown
          aria-hidden="true"
          className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div className="mt-2.5 rounded-2xl bg-[#F1F5F9]/90 dark:bg-slate-800/65 border border-slate-200/80 dark:border-slate-700/70 px-3.5 py-2.5 text-[13.5px] text-slate-700 dark:text-slate-200 leading-[1.8] animate-fade-in">
          <MedicalText
            text={note}
            extraGlossary={extraGlossary}
            onSelectTerm={onSelectTerm}
          />
        </div>
      )}
    </div>
  );
};

export const TopicStudyModal: React.FC<TopicStudyModalProps> = ({ topic: rawTopic, onClose }) => {
  const { prefs, openGlossaryTerm, recordMistake, completeTopicFoundation, registerModalOpen } = useApp();
  const { lang, isEn, dir, t } = useLanguage();
  const liquidEnabled = prefs.liquidGlass !== false;

  const topic = useMemo(
    () => (rawTopic ? getLocalizedTopic(rawTopic, lang) : null),
    [rawTopic, lang]
  );

  const [stationIndex, setStationIndex] = useState<0 | 1 | 2 | 3 | 4>(0);
  const [completedDone, setCompletedDone] = useState(false);

  // Station 1 decision choice before explanation
  const [s1Choice, setS1Choice] = useState<0 | 1 | null>(null);

  // Station 3 tap-to-reveal critical lab
  const [revealedLabIds, setRevealedLabIds] = useState<Record<string, boolean>>({});

  // Station 4 build-it-yourself Rx checklist
  const [checkedRxKeys, setCheckedRxKeys] = useState<Record<string, boolean>>({});

  // Station 5 quiz cases
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answeredCorrectMap, setAnsweredCorrectMap] = useState<Record<number, boolean>>({});
  const [showDeepExplain, setShowDeepExplain] = useState(false);
  const bodyScrollRef = useRef<HTMLDivElement | null>(null);

  const correctCount = useMemo(
    () => Object.values(answeredCorrectMap).filter(Boolean).length,
    [answeredCorrectMap]
  );

  // Horizontal tactile swipe state across ALL 5 Stations (0–4)
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const [cardDragX, setCardDragX] = useState(0);
  const [isSwipingCard, setIsSwipingCard] = useState(false);
  const [hasNavigated, setHasNavigated] = useState(false);

  const topicId = rawTopic?.id ?? null;

  useEffect(() => {
    if (topicId) {
      setStationIndex(0);
      setCompletedDone(false);
      setS1Choice(null);
      setRevealedLabIds({});
      setCheckedRxKeys({});
      setQuestionIndex(0);
      setSelectedOption(null);
      setAnsweredCorrectMap({});
      setShowDeepExplain(false);
      setCardDragX(0);
      setHasNavigated(false);
    }
  }, [topicId]);

  // Reset vertical scroll position cleanly when switching stations or quiz questions
  useEffect(() => {
    if (bodyScrollRef.current) {
      bodyScrollRef.current.scrollTop = 0;
    }
  }, [stationIndex, questionIndex, completedDone]);

  useEffect(() => {
    if (!topicId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [topicId, onClose]);

  useEffect(() => {
    if (!topicId) return;
    return registerModalOpen();
  }, [topicId, registerModalOpen]);

  const stations = useMemo(
    () => (topic ? resolveLocalizedTopicStations(topic, lang) : null),
    [topic, lang]
  );

  if (!topic || !stations) return null;

  const activeMeta = STATION_META[stationIndex];
  const StationIcon = activeMeta.Icon;
  const activeStationLabel = isEn ? activeMeta.labelEn : activeMeta.labelAr;
  const currentQuestion = topic.questions[questionIndex];
  const BackArrowIcon = isEn ? ArrowLeft : ArrowRight;
  const PrevChevron = isEn ? ChevronLeft : ChevronRight;
  const NextChevron = isEn ? ChevronRight : ChevronLeft;

  const goNextStation = () => {
    if (stationIndex < 4) {
      setHasNavigated(true);
      setStationIndex((i) => (i + 1) as 0 | 1 | 2 | 3 | 4);
      if (stationIndex === 3) {
        setQuestionIndex(0);
        setSelectedOption(null);
        setShowDeepExplain(false);
      }
    }
  };

  const goPrevStation = () => {
    if (stationIndex > 0) {
      setHasNavigated(true);
      setStationIndex((i) => (i - 1) as 0 | 1 | 2 | 3 | 4);
    }
  };

  // Tactile horizontal swipe handlers across ALL 5 stations (with rubber-band edge damping)
  const handleCardTouchStart = (e: React.TouchEvent) => {
    if (completedDone) return;
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    setIsSwipingCard(false);
  };

  const handleCardTouchMove = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null || completedDone) {
      return;
    }
    const dx = e.touches[0].clientX - touchStartX.current;
    const dy = e.touches[0].clientY - touchStartY.current;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 14) {
      setIsSwipingCard(true);
      const hittingStartEdge = stationIndex === 0 && (isEn ? dx > 0 : dx < 0);
      const hittingEndEdge = stationIndex === 4 && (isEn ? dx < 0 : dx > 0);
      const factor = hittingStartEdge || hittingEndEdge ? 0.22 : 0.65;
      setCardDragX(Math.max(-95, Math.min(95, dx * factor)));
    }
  };

  const handleCardTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null || completedDone) {
      return;
    }
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    const wasHorizontalSwipe = isSwipingCard && Math.abs(dx) > Math.abs(dy) * 1.35;
    touchStartX.current = null;
    touchStartY.current = null;
    setCardDragX(0);
    setIsSwipingCard(false);
    if (!wasHorizontalSwipe) return;
    const swipedForward = isEn ? dx < -62 : dx > 62;
    const swipedBack = isEn ? dx > 62 : dx < -62;
    if (swipedForward && stationIndex < 4) {
      soundEngine.play('card-nav');
      goNextStation();
    } else if (swipedBack && stationIndex > 0) {
      soundEngine.play('card-nav');
      goPrevStation();
    }
  };

  const handlePickStation1 = (idx: 0 | 1) => {
    if (s1Choice !== null) return;
    setS1Choice(idx);
    soundEngine.play(idx === stations.station1.correctIndex ? 'correct' : 'wrong');
  };

  const toggleRxItem = (key: string) => {
    soundEngine.play('soft-tap');
    setCheckedRxKeys((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSelectOption = (idx: number) => {
    if (selectedOption !== null || !currentQuestion) return;
    setSelectedOption(idx);
    const isCorrect = idx === currentQuestion.correctIndex;
    setAnsweredCorrectMap((prev) => ({ ...prev, [questionIndex]: isCorrect }));
    if (isCorrect) {
      soundEngine.play('correct');
    } else {
      soundEngine.play('wrong');
      recordMistake(topic, currentQuestion, idx);
    }
  };

  const handleExplainMore = () => {
    if (!currentQuestion) return;
    setShowDeepExplain(true);
  };

  const handleNextQuestion = () => {
    if (questionIndex < topic.questions.length - 1) {
      setQuestionIndex((q) => q + 1);
      setSelectedOption(null);
      setShowDeepExplain(false);
    } else {
      completeTopicFoundation(topic.id);
      setCompletedDone(true);
    }
  };

  return createPortal(
    <div
      dir={dir}
      className="fixed inset-0 z-40 bg-[#F8FAFC] dark:bg-[#0B1220] etmaen-focused-surface flex flex-col overflow-hidden animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label={t(`دراسة موضوع ${topic.title}`, `Study topic: ${topic.title}`)}
    >
      {/* Full-Page Native Top Navigation Header */}
      <header className="shrink-0 bg-white/95 dark:bg-[#0F172A]/95 etmaen-focused-surface border-b border-slate-200/80 dark:border-slate-800/80 safe-top">
        <div className="max-w-2xl mx-auto w-full px-4 sm:px-6 pt-2 pb-3.5 space-y-2.5">
          {/* Apple Stories-style 5-Station Segmented Progress Track at very top */}
          <div className="flex gap-1.5" aria-label={t('شريط تقدم المحطات', 'Station progress bar')}>
            {STATION_META.map((m, idx) => {
              const mLabel = isEn ? m.labelEn : m.labelAr;
              return (
                <button
                  key={m.labelEn}
                  type="button"
                  aria-label={mLabel}
                  title={mLabel}
                  onClick={() => {
                    if (!completedDone) {
                      setHasNavigated(true);
                      setStationIndex(idx as 0 | 1 | 2 | 3 | 4);
                    }
                  }}
                  className="flex-1 py-2 -my-1.5 group cursor-pointer"
                >
                  <span
                    className={`block h-[3px] w-full rounded-full overflow-hidden bg-slate-200 dark:bg-slate-800`}
                  >
                    <span
                      className={`block h-full rounded-full transition-all duration-300 ease-out ${
                        completedDone || idx < stationIndex
                          ? 'w-full bg-emerald-500'
                          : idx === stationIndex
                            ? 'w-full bg-sky-600 dark:bg-sky-400'
                            : 'w-0 bg-sky-600 dark:bg-sky-400'
                      }`}
                    />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Top bar: Back pill + Station pill */}
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              data-sound="soft-tap"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200/80 dark:bg-slate-800/85 dark:hover:bg-slate-700/80 text-slate-700 dark:text-slate-200 text-xs font-bold transition active:scale-95"
            >
              <BackArrowIcon className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t('رجوع', 'Back')}</span>
            </button>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 dark:bg-sky-950/50 border border-sky-200/70 dark:border-sky-800/50 text-[11.5px] font-bold text-sky-800 dark:text-sky-300">
              {!completedDone ? (
                <>
                  <StationIcon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    {topic.dayNumber
                      ? t(`اليوم ${topic.dayNumber} · `, `Day ${topic.dayNumber} · `)
                      : ''}
                    {t(`المحطة ${stationIndex + 1} من 5`, `Station ${stationIndex + 1} of 5`)}
                  </span>
                </>
              ) : (
                <>
                  <Award className="w-3.5 h-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  <span className="text-emerald-700 dark:text-emerald-300">
                    {t('تم إتمام الـ 5 محطات', 'All 5 Stations Completed')}
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Full Un-truncated Topic Title + Current Station Label */}
          <div className="space-y-1">
            <h1 className="text-[18px] sm:text-[20px] font-extrabold text-[#0F172A] dark:text-[#F1F5F9] leading-snug">
              <MedicalText
                text={topic.title}
                extraGlossary={topic.glossary}
                onSelectTerm={openGlossaryTerm}
              />
            </h1>
            {!completedDone && (
              <p className="text-[12.5px] font-medium text-[#64748B] dark:text-[#94A3B8]">
                {activeStationLabel}
              </p>
            )}
          </div>
        </div>
      </header>

      {/* Full-Page Scrollable Reading Body */}
      <main
        ref={bodyScrollRef}
        className="flex-1 overflow-y-auto overscroll-contain"
        onTouchStart={handleCardTouchStart}
        onTouchMove={handleCardTouchMove}
        onTouchEnd={handleCardTouchEnd}
      >
        <div className="max-w-2xl mx-auto w-full px-4 sm:px-6 py-5 sm:py-7 pb-10">
          {!completedDone && (
            <div
              key={stationIndex}
              style={{
                transform:
                  cardDragX !== 0
                    ? `translate3d(${cardDragX}px, 0, 0)`
                    : undefined,
                transition: isSwipingCard
                  ? 'none'
                  : 'transform 150ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="will-change-transform animate-fade-in"
            >
              {/* ==================== STATION 1 / 5 ==================== */}
              {stationIndex === 0 && (
                <div className="space-y-5 animate-fade-in">
                  {/* Eye-Comfort Clinical Vitals Strip (Calm Soft Slate in Light, Deep Slate in Dark) */}
                  <section
                    aria-label={t('شاشة العلامات الحيوية', 'ER Vitals Monitor')}
                    className="rounded-[24px] bg-[#EEF3F8] dark:bg-[#111C30] border border-slate-200/90 dark:border-slate-700/70 p-4 sm:p-5 space-y-3"
                  >
                    <div className="flex items-center justify-between text-[11.5px] font-bold text-slate-600 dark:text-slate-300">
                      <span className="inline-flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        <Ltr className="tracking-wide text-slate-700 dark:text-sky-300">ER VITALS</Ltr>
                      </span>
                      <span className="text-slate-500 dark:text-slate-400 font-semibold">
                        {t('عند الوصول للاستقبال', 'On ER Arrival')}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      {stations.station1.vitals.map((v, i) => {
                        const statusStyles =
                          v.status === 'critical'
                            ? {
                                dot: 'bg-rose-500',
                                border: 'border-rose-200/90 dark:border-rose-500/35',
                                val: 'text-rose-700 dark:text-rose-300',
                              }
                            : v.status === 'warning'
                              ? {
                                  dot: 'bg-amber-500',
                                  border: 'border-amber-200/90 dark:border-amber-400/35',
                                  val: 'text-amber-700 dark:text-amber-300',
                                }
                              : {
                                  dot: 'bg-emerald-500',
                                  border: 'border-slate-200/90 dark:border-emerald-400/30',
                                  val: 'text-emerald-700 dark:text-emerald-300',
                                };
                        return (
                          <div
                            key={`${v.label}-${i}`}
                            className={`rounded-2xl bg-white dark:bg-[#17243A] border px-3.5 py-2.5 flex items-center justify-between gap-2 shadow-[0_1px_2px_rgba(15,23,42,0.03)] ${statusStyles.border}`}
                          >
                            <div className="inline-flex items-center gap-1.5">
                              <span className={`w-2 h-2 rounded-full shrink-0 ${statusStyles.dot}`} />
                              <Ltr className="text-[12px] font-bold text-slate-600 dark:text-slate-300">{v.label}</Ltr>
                            </div>
                            <div className={isEn ? 'text-right' : 'text-left'}>
                              <Ltr className={`text-[15px] font-extrabold tabular-nums ${statusStyles.val}`}>
                                {v.value}
                              </Ltr>
                              {v.unit && (
                                <Ltr
                                  className={`text-[11px] text-slate-500 dark:text-slate-400 ${
                                    isEn ? 'ml-1' : 'mr-1'
                                  }`}
                                >
                                  {v.unit}
                                </Ltr>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </section>

                  {/* Colloquial Patient/Family Quote */}
                  <section
                    className={`rounded-[24px] bg-white dark:bg-[#131D31] border border-slate-200/80 dark:border-slate-800 p-5 space-y-2 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.05)] ${
                      isEn
                        ? 'border-l-[3.5px] border-l-sky-600 dark:border-l-sky-400'
                        : 'border-r-[3.5px] border-r-sky-600 dark:border-r-sky-400'
                    }`}
                  >
                    <div className="text-[12px] font-bold text-sky-700 dark:text-sky-300">
                      {t('الكلمة الأولى على باب الاستقبال', 'First Words at the ER Door')}
                    </div>
                    <p className="text-[15.5px] font-semibold text-[#0F172A] dark:text-[#F1F5F9] leading-[1.85]">
                      {isEn ? '“' : '«'}
                      <MedicalText
                        text={stations.station1.patientQuote}
                        extraGlossary={topic.glossary}
                        onSelectTerm={openGlossaryTerm}
                      />
                      {isEn ? '”' : '»'}
                    </p>
                  </section>

                  {/* Decision-Before-Teaching 2-Option Question */}
                  <section className="space-y-3.5 pt-1">
                    <h2 className="text-[15px] font-bold text-[#0F172A] dark:text-[#F1F5F9] leading-7 px-1">
                      <MedicalText
                        text={stations.station1.decisionQuestion}
                        extraGlossary={topic.glossary}
                        onSelectTerm={openGlossaryTerm}
                      />
                    </h2>

                    <div className="space-y-2.5">
                      {stations.station1.options.map((opt, idx) => {
                        const picked = s1Choice !== null;
                        const isRight = idx === stations.station1.correctIndex;
                        const isChosen = idx === s1Choice;

                        let cls =
                          'bg-white dark:bg-[#131D31] border-slate-200/90 dark:border-slate-800 text-[#1E293B] dark:text-[#E2E8F0] hover:border-sky-400/80 dark:hover:border-sky-500/60';
                        if (picked) {
                          if (isRight) {
                            cls =
                              'bg-emerald-50/85 dark:bg-emerald-950/35 border-emerald-500/70 text-emerald-950 dark:text-emerald-100';
                          } else if (isChosen) {
                            cls =
                              'bg-rose-50/85 dark:bg-rose-950/30 border-rose-500/70 text-rose-950 dark:text-rose-100';
                          } else {
                            cls =
                              'bg-slate-50/70 dark:bg-slate-900/40 opacity-55 border-slate-200/70 dark:border-slate-800 text-slate-500';
                          }
                        }

                        return (
                          <div
                            key={idx}
                            role="button"
                            tabIndex={picked ? -1 : 0}
                            aria-disabled={picked}
                            onClick={() => {
                              if (!picked) handlePickStation1(idx as 0 | 1);
                            }}
                            onKeyDown={(e) => {
                              if (!picked && (e.key === 'Enter' || e.key === ' ')) {
                                e.preventDefault();
                                handlePickStation1(idx as 0 | 1);
                              }
                            }}
                            className={`w-full rounded-2xl border p-4 text-[14.5px] font-medium leading-[1.8] flex items-start gap-3 transition ${
                              isEn ? 'text-left' : 'text-right'
                            } ${
                              picked ? 'cursor-default' : 'cursor-pointer active:scale-[0.99]'
                            } ${cls}`}
                          >
                            <span className="w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-600 dark:text-slate-300 flex items-center justify-center shrink-0 mt-0.5">
                              {picked && isRight ? (
                                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                              ) : picked && isChosen ? (
                                <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                              ) : (
                                idx + 1
                              )}
                            </span>
                            <span className="flex-1">
                              <MedicalText
                                text={opt}
                                extraGlossary={topic.glossary}
                                onSelectTerm={openGlossaryTerm}
                              />
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    {s1Choice !== null && (
                      <div className="rounded-2xl bg-white dark:bg-[#131D31] border border-slate-200/80 dark:border-slate-800 p-4 sm:p-5 space-y-2 animate-fade-in">
                        <div className="text-[14.5px] font-bold text-[#0F172A] dark:text-[#F1F5F9] leading-[1.8]">
                          <MedicalText
                            text={stations.station1.instantFeedback}
                            extraGlossary={topic.glossary}
                            onSelectTerm={openGlossaryTerm}
                          />
                        </div>
                        <WhyDisclosure
                          note={stations.station1.whyPhysiology}
                          extraGlossary={topic.glossary}
                          onSelectTerm={openGlossaryTerm}
                        />
                      </div>
                    )}
                  </section>

                  {!hasNavigated && (
                    <p className="text-center text-[11px] font-medium text-slate-400 dark:text-slate-500 pt-1">
                      {t('اسحب للتنقل بين المحطات', 'Swipe to move between stations')}
                    </p>
                  )}
                </div>
              )}

              {/* ==================== STATION 2 / 5 ==================== */}
              {stationIndex === 1 && (
                <div className="space-y-5 animate-fade-in">
                  <section className="rounded-[24px] bg-white dark:bg-[#131D31] border border-slate-200/80 dark:border-slate-800 p-5 space-y-2">
                    <h2 className="text-[14px] font-bold text-sky-700 dark:text-sky-300">
                      {t('1. إيه اللي بيحصل في الجسم؟', '1. Pathophysiology — What Is Happening?')}
                    </h2>
                    <p className="text-[15px] text-[#334155] dark:text-[#CBD5E1] leading-[1.85]">
                      <MedicalText
                        text={stations.station2.whatHappens}
                        extraGlossary={topic.glossary}
                        onSelectTerm={openGlossaryTerm}
                      />
                    </p>
                  </section>

                  <section className="rounded-[24px] bg-white dark:bg-[#131D31] border border-slate-200/80 dark:border-slate-800 p-5 space-y-3">
                    <h2 className="text-[14px] font-bold text-[#0F172A] dark:text-[#F1F5F9]">
                      {t('2. أشهر الأسباب في الاستقبال', '2. Most Common ER Causes')}
                    </h2>
                    <ul className="space-y-2.5 text-[14.5px] text-[#334155] dark:text-[#CBD5E1] leading-[1.8]">
                      {stations.station2.commonCauses.map((cause, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-sky-600 dark:bg-sky-400 shrink-0 mt-2.5" />
                          <span className="flex-1">
                            <MedicalText
                              text={cause}
                              extraGlossary={topic.glossary}
                              onSelectTerm={openGlossaryTerm}
                            />
                          </span>
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section
                    className={`rounded-[24px] bg-white dark:bg-[#131D31] border border-slate-200/80 dark:border-slate-800 p-5 space-y-3 ${
                      isEn ? 'border-l-[3.5px] border-l-rose-600' : 'border-r-[3.5px] border-r-rose-600'
                    }`}
                  >
                    <h2 className="text-[14px] font-bold text-rose-700 dark:text-rose-400 flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{t('3. أهم Red Flags تخلي عينك عليها', '3. Critical Red Flags to Watch For')}</span>
                    </h2>
                    <div className="space-y-3">
                      {stations.station2.redFlags.map((rf, idx) => (
                        <div key={idx} className="text-[14.5px] text-[#1E293B] dark:text-[#E2E8F0] leading-[1.8]">
                          <div className="flex items-start gap-2.5 font-medium">
                            <span className="text-rose-600 dark:text-rose-400 font-bold mt-0.5">•</span>
                            <div className="flex-1">
                              <MedicalText
                                text={rf.text}
                                extraGlossary={topic.glossary}
                                onSelectTerm={openGlossaryTerm}
                              />
                              <WhyDisclosure
                                note={rf.whyNote}
                                extraGlossary={topic.glossary}
                                onSelectTerm={openGlossaryTerm}
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>
              )}

              {/* ==================== STATION 3 / 5 (Apple Health Calm List) ==================== */}
              {stationIndex === 2 && (
                <div className="space-y-3.5 animate-fade-in">
                  {stations.station3.subtitle && (
                    <p className="text-[13px] font-medium text-[#64748B] dark:text-[#94A3B8] px-1">
                      {stations.station3.subtitle}
                    </p>
                  )}

                  <div className="rounded-[24px] bg-white dark:bg-[#131D31] border border-slate-200/80 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800/90 overflow-hidden shadow-[0_2px_10px_-4px_rgba(15,23,42,0.04)]">
                    {stations.station3.labs.map((lab) => {
                      const isCritical = Boolean(lab.isCritical);
                      const isRevealed = Boolean(revealedLabIds[lab.id]);

                      return (
                        <div
                          key={lab.id}
                          onClick={
                            isCritical
                              ? () => {
                                  soundEngine.play('soft-tap');
                                  setRevealedLabIds((p) => ({
                                    ...p,
                                    [lab.id]: !p[lab.id],
                                  }));
                                }
                              : undefined
                          }
                          role={isCritical ? 'button' : undefined}
                          tabIndex={isCritical ? 0 : undefined}
                          onKeyDown={
                            isCritical
                              ? (e) => {
                                  if (e.key === 'Enter' || e.key === ' ') {
                                    e.preventDefault();
                                    setRevealedLabIds((p) => ({
                                      ...p,
                                      [lab.id]: !p[lab.id],
                                    }));
                                  }
                                }
                              : undefined
                          }
                          className={`p-4 sm:p-5 transition ${
                            isCritical
                              ? 'bg-rose-50/45 dark:bg-rose-950/20 cursor-pointer hover:bg-rose-50/75 dark:hover:bg-rose-950/30'
                              : ''
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2.5 mb-2.5">
                            <h3 className="text-[14.5px] font-bold text-[#0F172A] dark:text-[#F1F5F9] leading-6">
                              <MedicalText
                                text={lab.name}
                                extraGlossary={topic.glossary}
                                onSelectTerm={openGlossaryTerm}
                              />
                            </h3>
                            {isCritical && (
                              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300 shrink-0">
                                {isRevealed
                                  ? t('تم الكشف ✓', 'Revealed ✓')
                                  : t('اضغط للاكتشاف · Red Flag', 'Tap to Reveal · Red Flag')}
                              </span>
                            )}
                          </div>

                          <div className="grid grid-cols-2 gap-4 text-[13.5px] leading-6">
                            <div>
                              <div className="text-[11.5px] font-medium text-[#64748B] dark:text-[#94A3B8]">
                                {t('الطبيعي (النورمال)', 'Normal Range')}
                              </div>
                              <div className="text-[#475569] dark:text-slate-300 mt-0.5">
                                <MedicalText
                                  text={lab.normalRange}
                                  extraGlossary={topic.glossary}
                                  onSelectTerm={openGlossaryTerm}
                                />
                              </div>
                            </div>

                            <div>
                              <div className="text-[11.5px] font-medium text-[#64748B] dark:text-[#94A3B8]">
                                {t('المتوقع هنا', 'Expected Here')}
                              </div>
                              <div
                                className={`font-semibold mt-0.5 ${
                                  isCritical
                                    ? 'text-rose-700 dark:text-rose-300'
                                    : 'text-sky-700 dark:text-sky-300'
                                }`}
                              >
                                <MedicalText
                                  text={lab.expectedHere}
                                  extraGlossary={topic.glossary}
                                  onSelectTerm={openGlossaryTerm}
                                />
                              </div>
                            </div>
                          </div>

                          {isCritical && isRevealed && lab.redFlagReveal && (
                            <div
                              onClick={(e) => e.stopPropagation()}
                              className={`mt-3.5 rounded-2xl bg-white dark:bg-[#192338] border border-rose-200/90 dark:border-rose-800/50 p-3.5 text-[13.5px] text-[#1E293B] dark:text-[#E2E8F0] leading-[1.8] animate-fade-in ${
                                isEn ? 'border-l-[3px] border-l-rose-600' : 'border-r-[3px] border-r-rose-600'
                              }`}
                            >
                              <div className="font-bold text-[12px] text-rose-700 dark:text-rose-300 mb-1 flex items-center gap-1.5">
                                <ShieldAlert className="w-4 h-4 shrink-0" />
                                <span>{t('ليه القيمة دي أخطر نقطة؟', 'Why is this the most critical value?')}</span>
                              </div>
                              <MedicalText
                                text={lab.redFlagReveal}
                                extraGlossary={topic.glossary}
                                onSelectTerm={openGlossaryTerm}
                              />
                              <WhyDisclosure
                                note={lab.whyNote}
                                extraGlossary={topic.glossary}
                                onSelectTerm={openGlossaryTerm}
                                label={t('تفصيل إضافي؟', 'More detail?')}
                              />
                            </div>
                          )}

                          {!isCritical && (
                            <WhyDisclosure
                              note={lab.whyNote}
                              extraGlossary={topic.glossary}
                              onSelectTerm={openGlossaryTerm}
                            />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* ==================== STATION 4 / 5 (Interactive Rx + Prices + Never Do) ==================== */}
              {stationIndex === 3 && (
                <div className="space-y-5 animate-fade-in">
                  {/* ER Rx Card */}
                  <section className="rounded-[24px] bg-white dark:bg-[#131D31] border border-slate-200/80 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800/90 overflow-hidden shadow-[0_2px_10px_-4px_rgba(15,23,42,0.04)]">
                    <div className="px-5 py-3.5 bg-[#F1F5F9]/80 dark:bg-slate-800/55 flex items-center justify-between gap-2">
                      <span className="text-[13.5px] font-bold text-[#0F172A] dark:text-[#F1F5F9]">
                        {t('℞ روشتة الاستقبال (ER Rx)', '℞ Emergency Orders (ER Rx)')}
                      </span>
                      <span className="text-[11.5px] text-[#64748B] dark:text-[#94A3B8]">
                        {t('علّم على الدواء اللي جهزته', 'Check off prepared orders')}
                      </span>
                    </div>

                    {stations.station4.erRx.map((item, idx) => {
                      const key = `er-${idx}`;
                      const checked = Boolean(checkedRxKeys[key]);
                      return (
                        <div key={key} className="p-4 sm:p-5 space-y-1.5">
                          <div className="flex items-start gap-3">
                            <button
                              type="button"
                              aria-label={t('تحديد خطوة العلاج', 'Toggle ER order')}
                              onClick={() => toggleRxItem(key)}
                              className="mt-0.5 shrink-0 rounded-full"
                            >
                              {checked ? (
                                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                              ) : (
                                <Circle className="w-5 h-5 text-slate-300 dark:text-slate-600" />
                              )}
                            </button>
                            <div className="flex-1 min-w-0 space-y-1">
                              <div className="flex items-center justify-between gap-2 flex-wrap">
                                <span
                                  className={`text-[14.5px] font-bold ${
                                    checked
                                      ? 'line-through text-slate-400'
                                      : 'text-[#0F172A] dark:text-[#F1F5F9]'
                                  }`}
                                >
                                  <MedicalText
                                    text={item.drug}
                                    extraGlossary={topic.glossary}
                                    onSelectTerm={openGlossaryTerm}
                                  />
                                </span>
                                <span className="text-[11.5px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 shrink-0">
                                  {item.egpPrice}
                                </span>
                              </div>
                              <p className="text-[14px] text-[#334155] dark:text-[#CBD5E1] leading-[1.8]">
                                <MedicalText
                                  text={item.dose}
                                  extraGlossary={topic.glossary}
                                  onSelectTerm={openGlossaryTerm}
                                />
                              </p>
                              <WhyDisclosure
                                note={item.whyNote}
                                extraGlossary={topic.glossary}
                                onSelectTerm={openGlossaryTerm}
                              />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </section>

                  {/* Home / Discharge Rx Card */}
                  <section className="rounded-[24px] bg-white dark:bg-[#131D31] border border-slate-200/80 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800/90 overflow-hidden shadow-[0_2px_10px_-4px_rgba(15,23,42,0.04)]">
                    <div className="px-5 py-3.5 bg-[#F1F5F9]/80 dark:bg-slate-800/55 flex items-center justify-between gap-2">
                      <span className="text-[13.5px] font-bold text-[#0F172A] dark:text-[#F1F5F9]">
                        {t('℞ روشتة البيت / الخروج (Home Rx)', '℞ Discharge / Home Rx')}
                      </span>
                      <span className="text-[11.5px] text-[#64748B] dark:text-[#94A3B8]">
                        {t('أسعار تقريبية بمصر', 'Approx. Egypt prices')}
                      </span>
                    </div>

                    {stations.station4.homeRx.map((item, idx) => {
                      const key = `home-${idx}`;
                      const checked = Boolean(checkedRxKeys[key]);
                      return (
                        <div key={key} className="p-4 sm:p-5 space-y-1.5">
                          <div className="flex items-start gap-3">
                            <button
                              type="button"
                              aria-label={t('تحديد دواء الخروج', 'Toggle discharge drug')}
                              onClick={() => toggleRxItem(key)}
                              className="mt-0.5 shrink-0 rounded-full"
                            >
                              {checked ? (
                                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                              ) : (
                                <Circle className="w-5 h-5 text-slate-300 dark:text-slate-600" />
                              )}
                            </button>
                            <div className="flex-1 min-w-0 space-y-1">
                              <div className="flex items-center justify-between gap-2 flex-wrap">
                                <span
                                  className={`text-[14.5px] font-bold ${
                                    checked
                                      ? 'line-through text-slate-400'
                                      : 'text-[#0F172A] dark:text-[#F1F5F9]'
                                  }`}
                                >
                                  <MedicalText
                                    text={item.drug}
                                    extraGlossary={topic.glossary}
                                    onSelectTerm={openGlossaryTerm}
                                  />
                                </span>
                                <span className="text-[11.5px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 shrink-0">
                                  {item.egpPrice}
                                </span>
                              </div>
                              <p className="text-[14px] text-[#334155] dark:text-[#CBD5E1] leading-[1.8]">
                                <MedicalText
                                  text={item.dose}
                                  extraGlossary={topic.glossary}
                                  onSelectTerm={openGlossaryTerm}
                                />
                              </p>
                              <WhyDisclosure
                                note={item.whyNote}
                                extraGlossary={topic.glossary}
                                onSelectTerm={openGlossaryTerm}
                              />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </section>

                  {/* Calm Red Forbidden Box: Never Do */}
                  <section
                    className={`rounded-[24px] bg-white dark:bg-[#131D31] border border-slate-200/80 dark:border-slate-800 p-5 space-y-3 ${
                      isEn ? 'border-l-[3.5px] border-l-rose-600' : 'border-r-[3.5px] border-r-rose-600'
                    }`}
                  >
                    <div className="text-[14px] font-bold text-rose-700 dark:text-rose-400 flex items-center gap-2">
                      <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{t('إوعى تعمل كده (ممنوعات قاتلة)', 'Never Do (Fatal Pitfalls)')}</span>
                    </div>
                    <div className="space-y-2.5">
                      {stations.station4.neverDo.map((nd, idx) => (
                        <div key={idx} className="text-[14px] text-[#1E293B] dark:text-[#E2E8F0] leading-[1.8]">
                          <div className="flex items-start gap-2.5 font-medium">
                            <span className="text-rose-600 dark:text-rose-400 font-bold">✕</span>
                            <div className="flex-1">
                              <MedicalText
                                text={nd.text}
                                extraGlossary={topic.glossary}
                                onSelectTerm={openGlossaryTerm}
                              />
                              <WhyDisclosure
                                note={nd.whyNote}
                                extraGlossary={topic.glossary}
                                onSelectTerm={openGlossaryTerm}
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>
              )}

              {/* ==================== STATION 5 / 5 (4 Clinical Cases) ==================== */}
              {stationIndex === 4 && currentQuestion && (
                <div key={currentQuestion.id} className="space-y-4 animate-fade-in">
                  <div className="rounded-[24px] bg-white dark:bg-[#131D31] border border-slate-200/80 dark:border-slate-800 p-5 space-y-2">
                    <div className="flex items-center justify-between text-[12px] font-bold text-sky-700 dark:text-sky-300">
                      <span>
                        {t(
                          `حالة إكلينيكية ${questionIndex + 1} من ${topic.questions.length}`,
                          `Clinical Case ${questionIndex + 1} of ${topic.questions.length}`
                        )}
                      </span>
                      <span className="text-[#64748B] dark:text-[#94A3B8] font-medium">
                        {t('تُحفظ الأخطاء في «خلي بالك»', 'Missed cases save to Watch Out')}
                      </span>
                    </div>
                    <p className="text-[15.5px] font-semibold text-[#0F172A] dark:text-[#F1F5F9] leading-[1.85]">
                      <MedicalText
                        text={currentQuestion.stem}
                        extraGlossary={topic.glossary}
                        onSelectTerm={openGlossaryTerm}
                      />
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    {currentQuestion.options.map((opt, idx) => {
                      const answered = selectedOption !== null;
                      const isCorrect = idx === currentQuestion.correctIndex;
                      const isChosen = idx === selectedOption;

                      let style =
                        'bg-white dark:bg-[#131D31] border-slate-200/90 dark:border-slate-800 text-[#1E293B] dark:text-[#E2E8F0] hover:border-sky-400/80';
                      if (answered) {
                        if (isCorrect) {
                          style =
                            'bg-emerald-50/85 dark:bg-emerald-950/35 border-emerald-500 text-emerald-950 dark:text-emerald-100';
                        } else if (isChosen && !isCorrect) {
                          style =
                            'bg-rose-50/85 dark:bg-rose-950/30 border-rose-500 text-rose-950 dark:text-rose-100';
                        } else {
                          style =
                            'bg-slate-50/70 dark:bg-slate-900/40 border-slate-200/60 dark:border-slate-800 text-slate-400';
                        }
                      }

                      return (
                        <div
                          key={idx}
                          role="button"
                          tabIndex={answered ? -1 : 0}
                          aria-disabled={answered}
                          onClick={() => !answered && handleSelectOption(idx)}
                          onKeyDown={(e) => {
                            if (!answered && (e.key === 'Enter' || e.key === ' ')) {
                              e.preventDefault();
                              handleSelectOption(idx);
                            }
                          }}
                          className={`w-full rounded-2xl border p-4 text-[14.5px] leading-[1.8] flex items-start gap-3 transition ${
                            isEn ? 'text-left' : 'text-right'
                          } ${
                            answered ? 'cursor-default' : 'cursor-pointer active:scale-[0.99]'
                          } ${style}`}
                        >
                          <span className="w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                            {answered && isCorrect ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                            ) : answered && isChosen ? (
                              <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                            ) : (
                              String.fromCharCode(65 + idx)
                            )}
                          </span>
                          <span className="flex-1">
                            <MedicalText
                              text={opt}
                              extraGlossary={topic.glossary}
                              onSelectTerm={openGlossaryTerm}
                            />
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {selectedOption !== null && (
                    <div className="space-y-3 animate-fade-in">
                      <div
                        className={`rounded-2xl p-4 sm:p-5 border text-[14.5px] leading-[1.85] ${
                          selectedOption === currentQuestion.correctIndex
                            ? 'bg-emerald-50/80 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/60 text-emerald-950 dark:text-emerald-100'
                            : 'bg-rose-50/80 dark:bg-rose-950/25 border-rose-200 dark:border-rose-800/50 text-rose-950 dark:text-rose-100'
                        }`}
                      >
                        <div className="font-bold text-[13px] mb-1.5">
                          {selectedOption === currentQuestion.correctIndex
                            ? t('إجابة ممتازة يا دكتور!', 'Spot on, Doctor!')
                            : t(
                                'ولا يهمك — تم حفظ السؤال تلقائياً في قائمة «خلي بالك»',
                                'No worries — saved automatically to your "Watch Out" list'
                              )}
                        </div>
                        <MedicalText
                          text={currentQuestion.explanation}
                          extraGlossary={topic.glossary}
                          onSelectTerm={openGlossaryTerm}
                        />
                      </div>

                      {!showDeepExplain ? (
                        <button
                          type="button"
                          data-sound="soft-tap"
                          onClick={handleExplainMore}
                          className="w-full py-3 px-4 rounded-full bg-white dark:bg-[#131D31] hover:bg-slate-100 dark:hover:bg-slate-800 text-sky-700 dark:text-sky-300 border border-slate-200/90 dark:border-slate-700 text-xs font-bold flex items-center justify-center gap-2 transition active:scale-[0.98]"
                        >
                          <HelpCircle className="w-4 h-4" />
                          <span>{t('فهمني أكتر', 'Explain Deeper')}</span>
                        </button>
                      ) : (
                        <div className="rounded-2xl bg-white dark:bg-[#131D31] border border-sky-200/80 dark:border-sky-800/50 p-4 sm:p-5 text-[14px] text-[#334155] dark:text-[#CBD5E1] leading-[1.85] space-y-2 animate-fade-in">
                          <div className="flex items-center gap-1.5 font-bold text-sky-700 dark:text-sky-300 text-xs">
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>{t('شرح أعمق (فهمني أكتر)', 'Deeper Explanation')}</span>
                          </div>
                          <p>
                            <MedicalText
                              text={currentQuestion.deepExplanation}
                              extraGlossary={topic.glossary}
                              onSelectTerm={openGlossaryTerm}
                            />
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* ==================== DONE + GOLDEN RULE SCREEN ==================== */}
          {completedDone && (
            <div className="relative py-8 text-center space-y-5 animate-fade-in">
              <FrostSparkles active={true} />
              <div className="w-16 h-16 rounded-3xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800/50 flex items-center justify-center text-emerald-600 dark:text-emerald-300 mx-auto relative z-10">
                <Award className="w-8 h-8" />
              </div>

              <div className="relative z-10 space-y-1">
                <h2 className="text-2xl font-extrabold text-[#0F172A] dark:text-[#F1F5F9]">
                  {t('أتممت الـ 5 محطات بنجاح!', 'All 5 Stations Completed!')}
                </h2>
                <p className="text-[15px] text-[#475569] dark:text-[#94A3B8] leading-7">
                  {isEn ? (
                    <>
                      You answered{' '}
                      <span className="font-bold text-emerald-600 dark:text-emerald-400">
                        {correctCount} of {topic.questions.length}
                      </span>{' '}
                      clinical cases correctly.
                    </>
                  ) : (
                    <>
                      أجبت بشكل صحيح على{' '}
                      <span className="font-bold text-emerald-600 dark:text-emerald-400">
                        {correctCount} من {topic.questions.length}
                      </span>{' '}
                      حالات إكلينيكية.
                    </>
                  )}
                </p>
              </div>

              {/* Golden Rule in One Line */}
              <div
                className={`relative z-10 rounded-[24px] bg-white dark:bg-[#131D31] border border-amber-300/60 dark:border-amber-700/50 p-5 space-y-2 ${
                  isEn
                    ? 'border-l-[3.5px] border-l-amber-500 text-left'
                    : 'border-r-[3.5px] border-r-amber-500 text-right'
                }`}
              >
                <div className="text-xs font-bold text-amber-700 dark:text-amber-300 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 shrink-0" />
                  <span>{t('القاعدة الذهبية في سطر واحد', 'One-Line Golden Rule')}</span>
                </div>
                <p className="text-[15.5px] font-bold text-[#0F172A] dark:text-[#F1F5F9] leading-[1.85]">
                  <MedicalText
                    text={stations.goldenRule}
                    extraGlossary={topic.glossary}
                    onSelectTerm={openGlossaryTerm}
                  />
                </p>
              </div>

              <div className="relative z-10 rounded-2xl bg-[#EFF4F9] dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 p-4 text-[13px] text-[#334155] dark:text-[#CBD5E1] leading-7">
                {isEn ? (
                  <>
                    <strong>&ldquo;{topic.title}&rdquo;</strong> has been automatically added to
                    your Spaced Repetition schedule (Day 1 → 3 → 7 → 21).
                  </>
                ) : (
                  <>
                    تمت إضافة <strong>«{topic.title}»</strong> تلقائياً لجدول المراجعة المتباعدة
                    (يوم 1 ← 3 ← 7 ← 21).
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Full-Width Bottom Navigation Bar */}
      <footer className="shrink-0 border-t border-slate-200/80 dark:border-slate-800/80 bg-white/95 dark:bg-[#0F172A]/95 safe-bottom">
        <div className="max-w-2xl mx-auto w-full px-4 sm:px-6 py-3.5">
          {!completedDone && stationIndex < 4 && (
            <div className="flex items-center gap-3">
              {liquidEnabled ? (
                <>
                  <GlassButton
                    material="clear"
                    size="lg"
                    icon={<PrevChevron aria-hidden="true" />}
                    iconPosition="start"
                    data-sound="card-nav"
                    disabled={stationIndex === 0}
                    onClick={goPrevStation}
                    className="!px-4 rounded-full text-sm font-bold shrink-0 disabled:opacity-40"
                  >
                    {t('السابق', 'Back')}
                  </GlassButton>

                  <GlassButton
                    material="tinted"
                    size="lg"
                    icon={<NextChevron aria-hidden="true" />}
                    iconPosition="end"
                    data-sound="card-nav"
                    onClick={goNextStation}
                    className="flex-1 rounded-full bg-sky-600 text-white text-sm font-bold"
                  >
                    {stationIndex < 3
                      ? t(`المحطة التالية (${stationIndex + 2}/5)`, `Next Station (${stationIndex + 2}/5)`)
                      : t(`ابدأ اختبار الـ ${topic.questions.length} حالات`, `Start ${topic.questions.length}-Case Quiz`)}
                  </GlassButton>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    data-sound="card-nav"
                    disabled={stationIndex === 0}
                    onClick={goPrevStation}
                    className="ios-btn-subtle px-5 py-3 text-sm disabled:opacity-40 shrink-0"
                  >
                    <PrevChevron className="w-4 h-4" />
                    <span>{t('السابق', 'Back')}</span>
                  </button>

                  <button
                    type="button"
                    data-sound="card-nav"
                    onClick={goNextStation}
                    className="ios-btn-primary flex-1 py-3 text-sm"
                  >
                    <span>
                      {stationIndex < 3
                        ? t(`المحطة التالية (${stationIndex + 2}/5)`, `Next Station (${stationIndex + 2}/5)`)
                        : t(`ابدأ اختبار الـ ${topic.questions.length} حالات`, `Start ${topic.questions.length}-Case Quiz`)}
                    </span>
                    <NextChevron className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>
          )}

          {!completedDone && stationIndex === 4 && (
            <div className="flex items-center gap-3">
              {liquidEnabled ? (
                <>
                  <GlassButton
                    material="clear"
                    size="lg"
                    icon={<PrevChevron aria-hidden="true" />}
                    iconPosition="start"
                    data-sound="card-nav"
                    onClick={goPrevStation}
                    className="!px-4 rounded-full text-sm font-bold shrink-0"
                  >
                    {t('الروشتة', 'Rx Card')}
                  </GlassButton>

                  <GlassButton
                    material="tinted"
                    size="lg"
                    icon={<NextChevron aria-hidden="true" />}
                    iconPosition="end"
                    data-sound="card-nav"
                    disabled={selectedOption === null}
                    onClick={handleNextQuestion}
                    className="flex-1 rounded-full bg-sky-600 text-white text-sm font-bold disabled:opacity-45"
                  >
                    {questionIndex < topic.questions.length - 1
                      ? t('الحالة التالية', 'Next Case')
                      : t('إنهاء المحطات والقاعدة الذهبية', 'Finish & See Golden Rule')}
                  </GlassButton>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    data-sound="card-nav"
                    onClick={goPrevStation}
                    className="ios-btn-subtle px-5 py-3 text-sm shrink-0"
                  >
                    <PrevChevron className="w-4 h-4" />
                    <span>{t('الروشتة', 'Rx Card')}</span>
                  </button>

                  <button
                    type="button"
                    data-sound="card-nav"
                    disabled={selectedOption === null}
                    onClick={handleNextQuestion}
                    className="ios-btn-primary flex-1 py-3 text-sm disabled:opacity-45"
                  >
                    <span>
                      {questionIndex < topic.questions.length - 1
                        ? t('الحالة التالية', 'Next Case')
                        : t('إنهاء المحطات والقاعدة الذهبية', 'Finish & See Golden Rule')}
                    </span>
                    <NextChevron className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>
          )}

          {completedDone &&
            (liquidEnabled ? (
              <GlassButton
                material="tinted"
                size="lg"
                data-sound="soft-tap"
                onClick={onClose}
                className="w-full rounded-full bg-sky-600 text-white text-sm font-bold"
              >
                {t('العودة للشاشة الرئيسية', 'Back to Home')}
              </GlassButton>
            ) : (
              <button
                type="button"
                data-sound="soft-tap"
                onClick={onClose}
                className="ios-btn-primary w-full py-3.5 text-sm"
              >
                {t('العودة للشاشة الرئيسية', 'Back to Home')}
              </button>
            ))}
        </div>
      </footer>
    </div>,
    document.body
  );
};
