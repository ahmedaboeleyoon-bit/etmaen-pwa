import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Activity,
  AlertTriangle,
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
  X,
  XCircle,
} from 'lucide-react';
import type { Topic } from '../types';
import { useApp } from '../context/AppContext';
import { Ltr, MedicalText } from './MedicalText';
import { FrostSparkles } from './FrostSparkles';
import { soundEngine } from '../lib/soundEngine';
import { resolveTopicStations } from '../lib/stationsBuilder';
import { GlassButton } from '@/components/liquid-glass';

interface TopicStudyModalProps {
  topic: Topic | null;
  onClose: () => void;
}

const STATION_META = [
  { label: 'حالة حقيقية جايالك دلوقتي', Icon: Activity },
  { label: 'شرح عام للموضوع', Icon: Stethoscope },
  { label: 'التحاليل والفحوصات', Icon: FlaskConical },
  { label: 'بطاقة الروشتة + أسعار مصر', Icon: Pill },
  { label: 'اختبار الحالات + القاعدة الذهبية', Icon: CheckCircle2 },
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
  label = 'ليه؟',
}) => {
  const [open, setOpen] = useState(false);
  if (!note || !note.trim()) return null;

  return (
    <div className="mt-1.5">
      <button
        type="button"
        data-sound="soft-tap"
        onClick={(e) => {
          e.stopPropagation();
          setOpen((v) => !v);
        }}
        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-sky-500/10 hover:bg-sky-500/20 text-sky-700 dark:text-sky-300 text-[11px] font-bold transition active:scale-95"
      >
        <HelpCircle className="w-3 h-3" />
        <span>{label}</span>
        <ChevronDown
          className={`w-3 h-3 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div className="mt-2 rounded-xl bg-sky-50/85 dark:bg-sky-950/35 border border-sky-200/70 dark:border-sky-800/50 px-3 py-2 text-xs text-slate-700 dark:text-slate-200 leading-6 animate-fade-in">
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

export const TopicStudyModal: React.FC<TopicStudyModalProps> = ({ topic, onClose }) => {
  const { prefs, openGlossaryTerm, recordMistake, completeTopicFoundation, registerModalOpen } = useApp();
  const liquidEnabled = prefs.liquidGlass !== false;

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

  // Horizontal tactile swipe state across Stations 1-4
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const [cardDragX, setCardDragX] = useState(0);
  const [isSwipingCard, setIsSwipingCard] = useState(false);

  // Vertical Drag-to-Dismiss on modal header
  const sheetStartY = useRef<number | null>(null);
  const [sheetDragY, setSheetDragY] = useState(0);
  const [isDraggingSheet, setIsDraggingSheet] = useState(false);

  useEffect(() => {
    if (topic) {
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
      setSheetDragY(0);
    }
  }, [topic]);

  // Reset vertical scroll position cleanly when switching stations or quiz questions
  useEffect(() => {
    if (bodyScrollRef.current) {
      bodyScrollRef.current.scrollTop = 0;
    }
  }, [stationIndex, questionIndex, completedDone]);

  useEffect(() => {
    if (!topic) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [topic, onClose]);

  useEffect(() => {
    if (!topic) return;
    return registerModalOpen();
  }, [topic, registerModalOpen]);

  const stations = useMemo(
    () => (topic ? resolveTopicStations(topic) : null),
    [topic]
  );

  if (!topic || !stations) return null;

  const activeMeta = STATION_META[stationIndex];
  const StationIcon = activeMeta.Icon;
  const currentQuestion = topic.questions[questionIndex];

  const goNextStation = () => {
    if (stationIndex < 4) {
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
      setStationIndex((i) => (i - 1) as 0 | 1 | 2 | 3 | 4);
    }
  };

  // Tactile horizontal swipe handlers for Stations 1-4
  const handleCardTouchStart = (e: React.TouchEvent) => {
    if (completedDone || stationIndex === 4) return;
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    setIsSwipingCard(false);
  };

  const handleCardTouchMove = (e: React.TouchEvent) => {
    if (
      touchStartX.current === null ||
      touchStartY.current === null ||
      completedDone ||
      stationIndex === 4
    ) {
      return;
    }
    const dx = e.touches[0].clientX - touchStartX.current;
    const dy = e.touches[0].clientY - touchStartY.current;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 14) {
      setIsSwipingCard(true);
      setCardDragX(Math.max(-95, Math.min(95, dx * 0.65)));
    }
  };

  const handleCardTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null || completedDone || stationIndex === 4) {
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
    if (dx > 62) {
      soundEngine.play('card-nav');
      goNextStation();
    } else if (dx < -62 && stationIndex > 0) {
      soundEngine.play('card-nav');
      goPrevStation();
    }
  };

  // Vertical Drag-to-Dismiss on Header Handle
  const onSheetTouchStart = (e: React.TouchEvent) => {
    sheetStartY.current = e.touches[0].clientY;
    setIsDraggingSheet(true);
  };

  const onSheetTouchMove = (e: React.TouchEvent) => {
    if (sheetStartY.current === null) return;
    const dy = e.touches[0].clientY - sheetStartY.current;
    if (dy > 0) setSheetDragY(dy);
  };

  const onSheetTouchEnd = () => {
    if (sheetDragY > 95) {
      soundEngine.play('soft-tap');
      onClose();
    } else {
      setSheetDragY(0);
    }
    sheetStartY.current = null;
    setIsDraggingSheet(false);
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
      onClick={onClose}
      className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-md lg-backdrop flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`دراسة موضوع ${topic.title}`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          transform: sheetDragY > 0 ? `translate3d(0, ${sheetDragY}px, 0)` : undefined,
          transition: isDraggingSheet ? 'none' : 'transform 180ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className="relative w-full max-w-md max-h-[92dvh] flex flex-col rounded-t-[34px] sm:rounded-[34px] lg-sheet overflow-hidden animate-sheet-up"
      >
        {/* Top Modal Header + Drag-to-Dismiss Handle */}
        <div
          onTouchStart={onSheetTouchStart}
          onTouchMove={onSheetTouchMove}
          onTouchEnd={onSheetTouchEnd}
          className="px-5 pt-2.5 pb-3 border-b border-slate-200/70 dark:border-slate-800 bg-white/92 dark:bg-[#0b182e]/92 backdrop-blur-md cursor-grab active:cursor-grabbing shrink-0"
        >
          <div className="w-11 h-1.5 rounded-full bg-slate-300/90 dark:bg-slate-600/80 mx-auto mb-2.5" />

          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-[11px] font-bold text-cyan-700 dark:text-cyan-300 flex items-center gap-1.5">
                {!completedDone ? (
                  <>
                    <StationIcon className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {topic.dayNumber ? `اليوم ${topic.dayNumber} · ` : ''}المحطة {stationIndex + 1} / 5 — {activeMeta.label}
                    </span>
                  </>
                ) : (
                  <span>أتممت الـ 5 محطات يا دكتور!</span>
                )}
              </div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white truncate mt-0.5">
                <MedicalText
                  text={topic.title}
                  extraGlossary={topic.glossary}
                  onSelectTerm={openGlossaryTerm}
                />
              </h2>
            </div>

            <button
              type="button"
              data-sound="soft-tap"
              onClick={onClose}
              aria-label="إغلاق"
              className="w-10 h-10 rounded-full lg-orb-btn flex items-center justify-center text-slate-600 dark:text-slate-200 shrink-0"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* 5-Station Progress Bar */}
        <div className="px-5 pt-3 flex gap-1.5 shrink-0">
          {STATION_META.map((m, idx) => (
            <button
              key={m.label}
              type="button"
              aria-label={m.label}
              onClick={() => {
                if (!completedDone) {
                  setStationIndex(idx as 0 | 1 | 2 | 3 | 4);
                }
              }}
              className={`h-1.5 flex-1 rounded-full transition-colors duration-150 ease-out ${
                completedDone || idx < stationIndex
                  ? 'bg-emerald-500'
                  : idx === stationIndex
                    ? 'bg-cyan-500'
                    : 'bg-slate-200 dark:bg-slate-800'
              }`}
            />
          ))}
        </div>

        {/* Scrollable Station Body */}
        <div
          ref={bodyScrollRef}
          className="flex-1 overflow-y-auto px-5 py-4 space-y-4"
          onTouchStart={handleCardTouchStart}
          onTouchMove={handleCardTouchMove}
          onTouchEnd={handleCardTouchEnd}
        >
          {!completedDone && (
            <div
              style={{
                transform:
                  cardDragX !== 0
                    ? `translate3d(${cardDragX}px, 0, 0) rotate(${cardDragX * 0.015}deg)`
                    : undefined,
                transition: isSwipingCard
                  ? 'none'
                  : 'transform 150ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="will-change-transform"
            >
              {/* ==================== STATION 1 / 5 ==================== */}
              {stationIndex === 0 && (
                <div className="space-y-3.5 animate-fade-in">
                  {/* Dark Eye-Calm ER Vitals Monitor */}
                  <section
                    aria-label="شاشة العلامات الحيوية"
                    className="rounded-2xl bg-[#071526] border border-slate-700/70 p-3.5 text-white shadow-md space-y-2.5"
                  >
                    <div className="flex items-center justify-between text-[10px] font-bold text-cyan-300">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        <span>ER VITALS MONITOR</span>
                      </span>
                      <span className="text-slate-400">الوصول الفوري</span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      {stations.station1.vitals.map((v, i) => {
                        const toneCls =
                          v.status === 'critical'
                            ? 'border-rose-500/40 text-rose-300'
                            : v.status === 'warning'
                              ? 'border-amber-400/35 text-amber-300'
                              : 'border-emerald-400/30 text-emerald-300';
                        return (
                          <div
                            key={`${v.label}-${i}`}
                            className={`rounded-xl bg-slate-900/75 border px-3 py-2 flex items-center justify-between gap-2 ${toneCls}`}
                          >
                            <Ltr className="text-[11px] font-bold text-slate-300">{v.label}</Ltr>
                            <div className="text-left">
                              <Ltr className="text-sm font-extrabold">{v.value}</Ltr>
                              {v.unit && (
                                <Ltr className="text-[10px] text-slate-400 mr-1">{v.unit}</Ltr>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </section>

                  {/* Colloquial Patient/Family Quote */}
                  <div className="rounded-2xl bg-white/95 dark:bg-[#0e1f38]/95 border border-slate-200/80 dark:border-slate-700/70 p-4 space-y-1.5 shadow-sm">
                    <div className="text-[10px] font-bold text-cyan-700 dark:text-cyan-300">
                      الكلمة الأولى على باب الاستقبال:
                    </div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white leading-7">
                      «<MedicalText
                        text={stations.station1.patientQuote}
                        extraGlossary={topic.glossary}
                        onSelectTerm={openGlossaryTerm}
                      />»
                    </p>
                  </div>

                  {/* Decision-Before-Teaching 2-Option Question */}
                  <div className="rounded-2xl bg-white/95 dark:bg-[#0e1f38]/95 border border-cyan-500/25 p-4 space-y-3">
                    <div className="text-xs font-bold text-slate-900 dark:text-white leading-6">
                      <MedicalText
                        text={stations.station1.decisionQuestion}
                        extraGlossary={topic.glossary}
                        onSelectTerm={openGlossaryTerm}
                      />
                    </div>

                    <div className="space-y-2">
                      {stations.station1.options.map((opt, idx) => {
                        const picked = s1Choice !== null;
                        const isRight = idx === stations.station1.correctIndex;
                        const isChosen = idx === s1Choice;

                        let cls =
                          'bg-slate-50/90 dark:bg-slate-800/65 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:border-cyan-400';
                        if (picked) {
                          if (isRight) {
                            cls =
                              'bg-emerald-500/10 border-emerald-500/60 text-emerald-900 dark:text-emerald-200';
                          } else if (isChosen) {
                            cls =
                              'bg-rose-500/10 border-rose-500/60 text-rose-900 dark:text-rose-200';
                          } else {
                            cls =
                              'opacity-50 border-slate-200 dark:border-slate-800 text-slate-400';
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
                            className={`w-full text-right rounded-xl border p-3 text-xs font-semibold leading-6 flex items-start gap-2.5 transition ${
                              picked ? 'cursor-default' : 'cursor-pointer'
                            } ${cls}`}
                          >
                            <span className="w-5 h-5 rounded-full bg-slate-200/80 dark:bg-slate-700 text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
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
                      <div className="rounded-xl bg-slate-100/90 dark:bg-slate-800/75 p-3 space-y-1.5 animate-fade-in">
                        <div className="text-xs font-bold text-slate-900 dark:text-white leading-6">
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
                  </div>
                </div>
              )}

              {/* ==================== STATION 2 / 5 ==================== */}
              {stationIndex === 1 && (
                <div className="space-y-3 animate-fade-in">
                  <section className="rounded-2xl bg-white/95 dark:bg-[#0e1f38]/95 border border-slate-200/80 dark:border-slate-800 p-4 space-y-1.5">
                    <div className="text-xs font-bold text-cyan-700 dark:text-cyan-300">
                      1. إيه اللي بيحصل في الجسم؟
                    </div>
                    <p className="text-xs text-slate-700 dark:text-slate-200 leading-6">
                      <MedicalText
                        text={stations.station2.whatHappens}
                        extraGlossary={topic.glossary}
                        onSelectTerm={openGlossaryTerm}
                      />
                    </p>
                  </section>

                  <section className="rounded-2xl bg-white/95 dark:bg-[#0e1f38]/95 border border-slate-200/80 dark:border-slate-800 p-4 space-y-2">
                    <div className="text-xs font-bold text-slate-900 dark:text-white">
                      2. أشهر الأسباب في الاستقبال
                    </div>
                    <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-200 leading-6">
                      {stations.station2.commonCauses.map((cause, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-cyan-600 dark:text-cyan-400 font-bold">•</span>
                          <span>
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

                  <section className="rounded-2xl bg-rose-50/75 dark:bg-rose-950/25 border border-rose-200/70 dark:border-rose-800/45 p-4 space-y-2.5">
                    <div className="text-xs font-bold text-rose-700 dark:text-rose-300 flex items-center gap-1.5">
                      <AlertTriangle className="w-4 h-4 shrink-0" />
                      <span>3. أهم Red Flags تخلي عينك عليها</span>
                    </div>
                    <div className="space-y-2.5">
                      {stations.station2.redFlags.map((rf, idx) => (
                        <div key={idx} className="text-xs text-slate-800 dark:text-slate-100 leading-6">
                          <div className="flex items-start gap-2 font-medium">
                            <span className="text-rose-500 font-bold">!</span>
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
                <div className="space-y-3 animate-fade-in">
                  {stations.station3.subtitle && (
                    <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 px-1">
                      {stations.station3.subtitle}
                    </p>
                  )}

                  <div className="rounded-[24px] bg-white/95 dark:bg-[#0e1f38]/95 border border-slate-200/80 dark:border-slate-800 divide-y divide-slate-200/70 dark:divide-slate-800/80 overflow-hidden shadow-sm">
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
                          className={`p-4 transition ${
                            isCritical
                              ? 'bg-rose-500/[0.06] dark:bg-rose-500/[0.09] cursor-pointer hover:bg-rose-500/[0.09]'
                              : ''
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <h3 className="text-xs font-bold text-slate-900 dark:text-white leading-5">
                              <MedicalText
                                text={lab.name}
                                extraGlossary={topic.glossary}
                                onSelectTerm={openGlossaryTerm}
                              />
                            </h3>
                            {isCritical && (
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-500/15 text-rose-700 dark:text-rose-300 shrink-0">
                                {isRevealed ? 'تم الكشف ✓' : 'اضغط للاكتشاف · Red Flag'}
                              </span>
                            )}
                          </div>

                          <div className="grid grid-cols-2 gap-3 text-[11px] leading-5">
                            <div>
                              <div className="text-[10px] font-medium text-slate-400 dark:text-slate-500">
                                الطبيعي (النورمال)
                              </div>
                              <div className="text-slate-500 dark:text-slate-400 mt-0.5">
                                <MedicalText
                                  text={lab.normalRange}
                                  extraGlossary={topic.glossary}
                                  onSelectTerm={openGlossaryTerm}
                                />
                              </div>
                            </div>

                            <div>
                              <div className="text-[10px] font-medium text-slate-400 dark:text-slate-500">
                                المتوقع هنا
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
                              className="mt-3 rounded-xl bg-rose-50/90 dark:bg-rose-950/35 border border-rose-200/80 dark:border-rose-800/50 p-3 text-xs text-rose-950 dark:text-rose-100 leading-6 animate-fade-in"
                            >
                              <div className="font-bold text-[11px] text-rose-700 dark:text-rose-300 mb-1 flex items-center gap-1">
                                <ShieldAlert className="w-3.5 h-3.5" />
                                <span>ليه القيمة دي أخطر نقطة؟</span>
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
                                label="تفصيل إضافي؟"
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
                <div className="space-y-3.5 animate-fade-in">
                  {/* ER Rx Card */}
                  <section className="rounded-[22px] bg-white/95 dark:bg-[#0e1f38]/95 border border-slate-200/80 dark:border-slate-800 divide-y divide-slate-200/70 dark:divide-slate-800/80 overflow-hidden shadow-sm">
                    <div className="px-4 py-2.5 bg-cyan-500/[0.08] flex items-center justify-between">
                      <span className="text-xs font-bold text-cyan-800 dark:text-cyan-200">
                        ℞ روشتة الاستقبال (ER Rx)
                      </span>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400">
                        علّم على الدواء اللي جهزته
                      </span>
                    </div>

                    {stations.station4.erRx.map((item, idx) => {
                      const key = `er-${idx}`;
                      const checked = Boolean(checkedRxKeys[key]);
                      return (
                        <div key={key} className="p-3.5 space-y-1.5">
                          <div className="flex items-start gap-2.5">
                            <button
                              type="button"
                              aria-label="تحديد خطوة العلاج"
                              onClick={() => toggleRxItem(key)}
                              className="mt-0.5 shrink-0"
                            >
                              {checked ? (
                                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                              ) : (
                                <Circle className="w-4 h-4 text-slate-400" />
                              )}
                            </button>
                            <div className="flex-1 min-w-0 space-y-1">
                              <div className="flex items-center justify-between gap-2 flex-wrap">
                                <span
                                  className={`text-xs font-bold ${
                                    checked
                                      ? 'line-through text-slate-400'
                                      : 'text-slate-900 dark:text-white'
                                  }`}
                                >
                                  <MedicalText
                                    text={item.drug}
                                    extraGlossary={topic.glossary}
                                    onSelectTerm={openGlossaryTerm}
                                  />
                                </span>
                                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 shrink-0">
                                  {item.egpPrice}
                                </span>
                              </div>
                              <p className="text-xs text-slate-600 dark:text-slate-300 leading-6">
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
                  <section className="rounded-[22px] bg-white/95 dark:bg-[#0e1f38]/95 border border-slate-200/80 dark:border-slate-800 divide-y divide-slate-200/70 dark:divide-slate-800/80 overflow-hidden shadow-sm">
                    <div className="px-4 py-2.5 bg-sky-500/[0.08] flex items-center justify-between">
                      <span className="text-xs font-bold text-sky-800 dark:text-sky-200">
                        ℞ روشتة البيت / الخروج (Home Rx)
                      </span>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400">
                        أسعار تقريبية بمصر
                      </span>
                    </div>

                    {stations.station4.homeRx.map((item, idx) => {
                      const key = `home-${idx}`;
                      const checked = Boolean(checkedRxKeys[key]);
                      return (
                        <div key={key} className="p-3.5 space-y-1.5">
                          <div className="flex items-start gap-2.5">
                            <button
                              type="button"
                              aria-label="تحديد دواء الخروج"
                              onClick={() => toggleRxItem(key)}
                              className="mt-0.5 shrink-0"
                            >
                              {checked ? (
                                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                              ) : (
                                <Circle className="w-4 h-4 text-slate-400" />
                              )}
                            </button>
                            <div className="flex-1 min-w-0 space-y-1">
                              <div className="flex items-center justify-between gap-2 flex-wrap">
                                <span
                                  className={`text-xs font-bold ${
                                    checked
                                      ? 'line-through text-slate-400'
                                      : 'text-slate-900 dark:text-white'
                                  }`}
                                >
                                  <MedicalText
                                    text={item.drug}
                                    extraGlossary={topic.glossary}
                                    onSelectTerm={openGlossaryTerm}
                                  />
                                </span>
                                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 shrink-0">
                                  {item.egpPrice}
                                </span>
                              </div>
                              <p className="text-xs text-slate-600 dark:text-slate-300 leading-6">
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

                  {/* Calm Red Forbidden Box: إوعى تعمل كده */}
                  <section className="rounded-2xl bg-rose-50/75 dark:bg-rose-950/25 border border-rose-200/70 dark:border-rose-800/45 p-4 space-y-2">
                    <div className="text-xs font-bold text-rose-700 dark:text-rose-300 flex items-center gap-1.5">
                      <ShieldAlert className="w-4 h-4 shrink-0" />
                      <span>إوعى تعمل كده (ممنوعات قاتلة)</span>
                    </div>
                    <div className="space-y-2">
                      {stations.station4.neverDo.map((nd, idx) => (
                        <div key={idx} className="text-xs text-rose-950 dark:text-rose-100 leading-6">
                          <div className="flex items-start gap-2 font-medium">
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
                <div key={currentQuestion.id} className="space-y-3.5 animate-fade-in">
                  <div className="rounded-2xl bg-white/95 dark:bg-[#0e1f38]/95 border border-slate-200/80 dark:border-slate-700/60 p-4">
                    <div className="flex items-center justify-between text-[11px] font-bold text-cyan-700 dark:text-cyan-300 mb-1.5">
                      <span>
                        حالة إكلينيكية {questionIndex + 1} من {topic.questions.length}
                      </span>
                      <span className="text-slate-400">تُحفظ الأخطاء في «خلي بالك»</span>
                    </div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white leading-7">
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
                        'bg-white/90 dark:bg-slate-800/60 border-slate-200/80 dark:border-slate-700/60 text-slate-800 dark:text-slate-100 hover:border-cyan-400/70';
                      if (answered) {
                        if (isCorrect) {
                          style =
                            'bg-emerald-500/15 border-emerald-500 text-emerald-900 dark:text-emerald-200';
                        } else if (isChosen && !isCorrect) {
                          style =
                            'bg-rose-500/15 border-rose-500 text-rose-900 dark:text-rose-200';
                        } else {
                          style =
                            'bg-slate-100/60 dark:bg-slate-900/40 border-slate-200/50 dark:border-slate-800 text-slate-400';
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
                          className={`w-full text-right rounded-2xl border p-3.5 text-sm leading-6 flex items-start gap-3 transition ${
                            answered ? 'cursor-default' : 'cursor-pointer active:scale-[0.99]'
                          } ${style}`}
                        >
                          <span className="w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-700/80 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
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
                        className={`rounded-2xl p-4 border text-sm leading-7 ${
                          selectedOption === currentQuestion.correctIndex
                            ? 'bg-emerald-50/90 dark:bg-emerald-950/35 border-emerald-200 dark:border-emerald-800/60 text-emerald-950 dark:text-emerald-100'
                            : 'bg-rose-50/90 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800/50 text-rose-950 dark:text-rose-100'
                        }`}
                      >
                        <div className="font-bold text-xs mb-1">
                          {selectedOption === currentQuestion.correctIndex
                            ? 'إجابة ممتازة يا دكتور!'
                            : 'ولا يهمك — تم حفظ السؤال تلقائياً في قائمة «خلي بالك»'}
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
                          className="w-full py-2.5 px-4 rounded-2xl bg-cyan-500/15 hover:bg-cyan-500/20 text-cyan-800 dark:text-cyan-200 border border-cyan-400/30 text-xs font-bold flex items-center justify-center gap-2 transition active:scale-[0.98]"
                        >
                          <HelpCircle className="w-4 h-4" />
                          <span>فهمني أكتر</span>
                        </button>
                      ) : (
                        <div className="rounded-2xl bg-sky-50/90 dark:bg-sky-950/40 border border-sky-200/80 dark:border-sky-800/60 p-4 text-xs text-slate-700 dark:text-slate-200 leading-7 space-y-2 animate-fade-in">
                          <div className="flex items-center gap-1.5 font-bold text-sky-800 dark:text-sky-300">
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>شرح أعمق (فهمني أكتر)</span>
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
            <div className="relative py-6 text-center space-y-4 animate-fade-in">
              <FrostSparkles active={true} />
              <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/25 border border-emerald-400/35 flex items-center justify-center text-emerald-600 dark:text-emerald-300 mx-auto relative z-10 shadow-md shadow-cyan-900/15">
                <Award className="w-8 h-8" />
              </div>

              <div className="relative z-10">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  أتممت الـ 5 محطات بنجاح!
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 leading-7">
                  أجبت بشكل صحيح على{' '}
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">
                    {correctCount} من {topic.questions.length}
                  </span>{' '}
                  حالات إكلينيكية.
                </p>
              </div>

              {/* Golden Rule in One Line */}
              <div className="relative z-10 rounded-2xl bg-gradient-to-br from-amber-500/15 via-violet-500/10 to-cyan-500/15 border border-amber-400/40 p-4 text-right space-y-1.5">
                <div className="text-[11px] font-bold text-amber-700 dark:text-amber-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span>القاعدة الذهبية في سطر واحد</span>
                </div>
                <p className="text-sm font-extrabold text-slate-900 dark:text-white leading-7">
                  <MedicalText
                    text={stations.goldenRule}
                    extraGlossary={topic.glossary}
                    onSelectTerm={openGlossaryTerm}
                  />
                </p>
              </div>

              <div className="relative z-10 rounded-2xl bg-cyan-50/90 dark:bg-cyan-950/40 border border-cyan-200/80 dark:border-cyan-800/50 p-3.5 text-xs text-cyan-900 dark:text-cyan-200 leading-6">
                تمت إضافة <strong>«{topic.title}»</strong> تلقائياً لجدول المراجعة المتباعدة (يوم 1 ← 3 ← 7 ← 21).
              </div>
            </div>
          )}
        </div>

        {/* Bottom Navigation Bar */}
        <div className="px-5 py-3.5 border-t border-slate-200/70 dark:border-slate-800 bg-white/92 dark:bg-[#0b182e]/92 backdrop-blur-md safe-bottom shrink-0">
          {!completedDone && stationIndex < 4 && (
            <div className="flex items-center gap-3">
              {liquidEnabled ? (
                <>
                  <GlassButton
                    material="clear"
                    size="lg"
                    icon={<ChevronRight aria-hidden="true" />}
                    iconPosition="start"
                    data-sound="card-nav"
                    disabled={stationIndex === 0}
                    onClick={goPrevStation}
                    className="!px-4 text-sm font-bold shrink-0 disabled:opacity-40"
                  >
                    السابق
                  </GlassButton>

                  <GlassButton
                    material="tinted"
                    size="lg"
                    icon={<ChevronLeft aria-hidden="true" />}
                    iconPosition="end"
                    data-sound="card-nav"
                    onClick={goNextStation}
                    className="flex-1 bg-cyan-600 text-white text-sm font-bold"
                  >
                    {stationIndex < 3
                      ? `المحطة التالية (${stationIndex + 2}/5)`
                      : `ابدأ اختبار الـ ${topic.questions.length} حالات`}
                  </GlassButton>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    data-sound="card-nav"
                    disabled={stationIndex === 0}
                    onClick={goPrevStation}
                    className="ios-btn-subtle px-4 py-3 text-sm disabled:opacity-40 shrink-0"
                  >
                    <ChevronRight className="w-4 h-4" />
                    <span>السابق</span>
                  </button>

                  <button
                    type="button"
                    data-sound="card-nav"
                    onClick={goNextStation}
                    className="ios-btn-primary flex-1 py-3 text-sm"
                  >
                    <span>
                      {stationIndex < 3
                        ? `المحطة التالية (${stationIndex + 2}/5)`
                        : `ابدأ اختبار الـ ${topic.questions.length} حالات`}
                    </span>
                    <ChevronLeft className="w-4 h-4" />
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
                    icon={<ChevronRight aria-hidden="true" />}
                    iconPosition="start"
                    data-sound="card-nav"
                    onClick={goPrevStation}
                    className="!px-4 text-sm font-bold shrink-0"
                  >
                    الروشتة
                  </GlassButton>

                  <GlassButton
                    material="tinted"
                    size="lg"
                    icon={<ChevronLeft aria-hidden="true" />}
                    iconPosition="end"
                    data-sound="card-nav"
                    disabled={selectedOption === null}
                    onClick={handleNextQuestion}
                    className="flex-1 bg-cyan-600 text-white text-sm font-bold disabled:opacity-45"
                  >
                    {questionIndex < topic.questions.length - 1
                      ? 'الحالة التالية'
                      : 'إنهاء المحطات والقاعدة الذهبية'}
                  </GlassButton>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    data-sound="card-nav"
                    onClick={goPrevStation}
                    className="ios-btn-subtle px-4 py-3 text-sm shrink-0"
                  >
                    <ChevronRight className="w-4 h-4" />
                    <span>الروشتة</span>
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
                        ? 'الحالة التالية'
                        : 'إنهاء المحطات والقاعدة الذهبية'}
                    </span>
                    <ChevronLeft className="w-4 h-4" />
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
                className="w-full bg-cyan-600 text-white text-sm font-bold"
              >
                العودة للشاشة الرئيسية
              </GlassButton>
            ) : (
              <button
                type="button"
                data-sound="soft-tap"
                onClick={onClose}
                className="ios-btn-primary w-full py-3.5 text-sm"
              >
                العودة للشاشة الرئيسية
              </button>
            ))}
        </div>
      </div>
    </div>,
    document.body
  );
};
