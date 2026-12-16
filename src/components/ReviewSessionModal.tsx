import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  CheckCircle2,
  ChevronLeft,
  HelpCircle,
  Layers,
  RotateCcw,
  Sparkles,
  Trophy,
  X,
  XCircle,
} from 'lucide-react';
import type { SrsProgress, Topic } from '../types';
import { useApp } from '../context/AppContext';
import { getStageMeta, getUpcomingStageNumber } from '../lib/srs';
import { MedicalText } from './MedicalText';
import { FrostSparkles } from './FrostSparkles';
import { soundEngine } from '../lib/soundEngine';

interface ReviewSessionModalProps {
  session: { progress: SrsProgress; topic: Topic } | null;
  onClose: () => void;
}

export const ReviewSessionModal: React.FC<ReviewSessionModalProps> = ({ session, onClose }) => {
  const { openGlossaryTerm, recordMistake, submitSrsEvaluation, registerModalOpen } = useApp();
  const [step, setStep] = useState<'content' | 'question' | 'rate'>('content');
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showDeep, setShowDeep] = useState(false);

  // Drag-to-Dismiss on header/handle
  const sheetStartY = useRef<number | null>(null);
  const [sheetDragY, setSheetDragY] = useState(0);
  const [isDraggingSheet, setIsDraggingSheet] = useState(false);

  useEffect(() => {
    if (session) {
      setStep('content');
      setSelectedOption(null);
      setShowDeep(false);
      setSheetDragY(0);
    }
  }, [session]);

  useEffect(() => {
    if (!session) return;
    return registerModalOpen();
  }, [session, registerModalOpen]);

  useEffect(() => {
    if (!session) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [session, onClose]);

  if (!session) return null;

  const { progress, topic } = session;
  const upcomingStage = getUpcomingStageNumber(progress);
  const stageMeta = getStageMeta(progress.stage);

  const stageContent =
    upcomingStage === 2
      ? topic.stages.stage2
      : upcomingStage === 3
        ? topic.stages.stage3
        : topic.stages.stage4;

  const isFinalMasteryCheck = upcomingStage === 5;
  const activeQuestion = stageContent.question;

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

  const handleAnswer = (idx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(idx);
    if (idx === activeQuestion.correctIndex) {
      soundEngine.play('correct');
    } else {
      soundEngine.play('wrong');
      recordMistake(topic, activeQuestion, idx);
    }
  };

  const handleRate = (outcome: 'remembered' | 'forgot') => {
    submitSrsEvaluation(topic.id, outcome);
    onClose();
  };

  return createPortal(
    <div
      onClick={onClose}
      className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-md lg-backdrop flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`مراجعة موضوع ${topic.title}`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          transform: sheetDragY > 0 ? `translate3d(0, ${sheetDragY}px, 0)` : undefined,
          transition: isDraggingSheet ? 'none' : 'transform 180ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className="w-full max-w-md max-h-[92dvh] flex flex-col rounded-t-[34px] sm:rounded-[34px] lg-sheet overflow-hidden animate-sheet-up"
      >
        {/* Header + Drag Handle */}
        <div
          onTouchStart={onSheetTouchStart}
          onTouchMove={onSheetTouchMove}
          onTouchEnd={onSheetTouchEnd}
          className="px-5 pt-2.5 pb-3 border-b border-slate-200/70 dark:border-slate-800 bg-white/80 dark:bg-slate-900/65 cursor-grab active:cursor-grabbing"
        >
          <div className="w-11 h-1.5 rounded-full bg-slate-300/90 dark:bg-slate-600/80 mx-auto mb-2.5" />
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-indigo-700 dark:text-indigo-300">
                <Layers className="w-3.5 h-3.5" />
                <span>
                  {stageMeta.dayBadge} • {stageMeta.title}
                </span>
              </div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white truncate mt-0.5">
                {topic.title}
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

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {step === 'content' && (
            <div className="space-y-4 animate-fade-in">
              {isFinalMasteryCheck && (
                <div className="rounded-2xl bg-gradient-to-l from-amber-500/15 to-emerald-500/15 border border-amber-400/35 p-3.5 flex items-center gap-3 text-xs text-amber-950 dark:text-amber-200">
                  <Trophy className="w-5 h-5 text-amber-500 shrink-0" />
                  <span>
                    مراجعة <strong>اليوم 21 (التثبيت النهائي)</strong>! بعد هذه المراجعة ينتقل الموضوع إلى قائمة{' '}
                    <strong>Mastered</strong>.
                  </span>
                </div>
              )}

              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {isFinalMasteryCheck ? 'مراجعة التثبيت الشاملة (يوم 21)' : stageContent.title}
                </h3>
                <p className="text-sm text-slate-700 dark:text-slate-200 leading-7 mt-2">
                  <MedicalText
                    text={stageContent.clinicalBody}
                    extraGlossary={topic.glossary}
                    onSelectTerm={openGlossaryTerm}
                  />
                </p>
              </div>

              <div className="space-y-2.5">
                {stageContent.highlights.map((h, i) => (
                  <div
                    key={i}
                    className="rounded-2xl bg-white/90 dark:bg-slate-800/65 border border-slate-200/70 dark:border-slate-700/60 p-3.5 text-sm text-slate-700 dark:text-slate-200 leading-7 flex items-start gap-2.5"
                  >
                    <span className="w-5 h-5 rounded-full bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <div className="flex-1">
                      <MedicalText
                        text={h}
                        extraGlossary={topic.glossary}
                        onSelectTerm={openGlossaryTerm}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 'question' && (
            <div className="space-y-4 animate-fade-in">
              <div className="rounded-2xl bg-white/90 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/60 p-4">
                <div className="text-[11px] font-bold text-indigo-700 dark:text-indigo-300 mb-1.5">
                  سؤال المرحلة المتقدم
                </div>
                <p className="text-sm font-semibold text-slate-900 dark:text-white leading-7">
                  <MedicalText
                    text={activeQuestion.stem}
                    extraGlossary={topic.glossary}
                    onSelectTerm={openGlossaryTerm}
                  />
                </p>
              </div>

              <div className="space-y-2.5">
                {activeQuestion.options.map((opt, idx) => {
                  const answered = selectedOption !== null;
                  const isCorrect = idx === activeQuestion.correctIndex;
                  const isChosen = idx === selectedOption;

                  let style =
                    'bg-white/85 dark:bg-slate-800/60 border-slate-200/80 dark:border-slate-700/60 text-slate-800 dark:text-slate-100';
                  if (answered) {
                    if (isCorrect) {
                      style =
                        'bg-emerald-500/15 border-emerald-500 text-emerald-900 dark:text-emerald-200';
                    } else if (isChosen) {
                      style = 'bg-rose-500/15 border-rose-500 text-rose-900 dark:text-rose-200';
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
                      onClick={() => !answered && handleAnswer(idx)}
                      onKeyDown={(e) => {
                        if (!answered && (e.key === 'Enter' || e.key === ' ')) {
                          e.preventDefault();
                          handleAnswer(idx);
                        }
                      }}
                      className={`w-full text-right rounded-2xl border p-3.5 text-sm leading-6 flex items-start gap-3 transition ${
                        answered ? 'cursor-default' : 'cursor-pointer'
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
                  <div className="rounded-2xl bg-slate-100/90 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 p-4 text-sm text-slate-800 dark:text-slate-200 leading-7">
                    <MedicalText
                      text={activeQuestion.explanation}
                      extraGlossary={topic.glossary}
                      onSelectTerm={openGlossaryTerm}
                    />
                  </div>

                  {!showDeep ? (
                    <button
                      type="button"
                      data-sound="soft-tap"
                      onClick={() => setShowDeep(true)}
                      className="w-full py-2.5 rounded-2xl bg-cyan-500/15 text-cyan-800 dark:text-cyan-200 border border-cyan-400/30 text-xs font-bold flex items-center justify-center gap-1.5"
                    >
                      <HelpCircle className="w-4 h-4" />
                      <span>فهمني أكتر</span>
                    </button>
                  ) : (
                    <div className="rounded-2xl bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800/60 p-4 text-xs text-slate-700 dark:text-slate-200 leading-7">
                      <MedicalText
                        text={activeQuestion.deepExplanation}
                        extraGlossary={topic.glossary}
                        onSelectTerm={openGlossaryTerm}
                      />
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {step === 'rate' && (
            <div className="relative py-6 text-center space-y-5 animate-fade-in">
              <FrostSparkles active={true} />
              <div className="relative z-10 w-14 h-14 rounded-3xl bg-gradient-to-br from-cyan-500/20 to-indigo-500/20 border border-cyan-400/30 flex items-center justify-center text-cyan-700 dark:text-cyan-300 mx-auto">
                <Sparkles className="w-7 h-7" />
              </div>

              <div className="relative z-10">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  قيّم ثبات المعلومة في ذهنك الآن
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-6">
                  خوارزمية المراجعة المتباعدة (SM-2) ستحدد موعد المرحلة التالية بناءً على اختيارك الصادق.
                </p>
              </div>

              <div className="relative z-10 space-y-3 pt-2">
                <button
                  type="button"
                  data-sound="correct"
                  onClick={() => handleRate('remembered')}
                  className="w-full py-4 px-5 rounded-2xl bg-gradient-to-l from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-sm shadow-lg shadow-emerald-900/20 flex items-center justify-center gap-2 active:scale-[0.98] transition"
                >
                  <CheckCircle2 className="w-5 h-5" />
                  <span>
                    {isFinalMasteryCheck
                      ? 'ثبتت تماماً (انقل لـ Mastered 🏆)'
                      : 'ثبتت (انقل للمرحلة الجاية)'}
                  </span>
                </button>

                <button
                  type="button"
                  data-sound="soft-tap"
                  onClick={() => handleRate('forgot')}
                  className="w-full py-4 px-5 rounded-2xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-900 dark:text-amber-200 border border-amber-400/40 font-bold text-sm flex items-center justify-center gap-2 active:scale-[0.98] transition"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>نسيتها (عيدها بكرة)</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        {step !== 'rate' && (
          <div className="px-5 py-3.5 border-t border-slate-200/70 dark:border-slate-800 bg-white/80 dark:bg-slate-900/75 safe-bottom">
            {step === 'content' ? (
              <button
                type="button"
                data-sound="card-nav"
                onClick={() => setStep('question')}
                className="ios-btn-primary w-full py-3.5 text-sm"
              >
                <span>انتقل للسؤال المتقدم</span>
                <ChevronLeft className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                data-sound="card-nav"
                disabled={selectedOption === null}
                onClick={() => setStep('rate')}
                className="ios-btn-primary w-full py-3.5 text-sm disabled:opacity-45"
              >
                <span>تقييم الحفظ والانتقال للمرحلة</span>
                <ChevronLeft className="w-4 h-4" />
              </button>
            )}
          </div>
        )}
      </div>
    </div>,
    document.body
  );
};
