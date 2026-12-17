import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  HelpCircle,
  Layers,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import type { SrsProgress, Topic } from '../types';
import { useApp } from '../context/AppContext';
import { getStageMeta, getUpcomingStageNumber } from '../lib/srs';
import { MedicalText } from './MedicalText';
import { FrostSparkles } from './FrostSparkles';
import { soundEngine } from '../lib/soundEngine';
import { GlassButton } from '@/components/liquid-glass';

interface ReviewSessionModalProps {
  session: { progress: SrsProgress; topic: Topic } | null;
  onClose: () => void;
}

export const ReviewSessionModal: React.FC<ReviewSessionModalProps> = ({ session, onClose }) => {
  const { prefs, openGlossaryTerm, recordMistake, submitSrsEvaluation, registerModalOpen } = useApp();
  const liquidEnabled = prefs.liquidGlass !== false;
  const [step, setStep] = useState<'content' | 'question' | 'rate'>('content');
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showDeep, setShowDeep] = useState(false);

  useEffect(() => {
    if (session) {
      setStep('content');
      setSelectedOption(null);
      setShowDeep(false);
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
      className="fixed inset-0 z-40 bg-[#F8FAFC] dark:bg-[#0B1220] flex flex-col overflow-hidden animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label={`مراجعة موضوع ${topic.title}`}
    >
      {/* Full-Page Top Navigation Header */}
      <header className="shrink-0 bg-white/95 dark:bg-[#0F172A]/95 border-b border-slate-200/80 dark:border-slate-800/80 safe-top">
        <div className="max-w-2xl mx-auto w-full px-4 sm:px-6 pt-2.5 pb-3.5 space-y-2.5">
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              data-sound="soft-tap"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200/80 dark:bg-slate-800/85 dark:hover:bg-slate-700/80 text-slate-700 dark:text-slate-200 text-xs font-bold transition active:scale-95"
            >
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              <span>رجوع</span>
            </button>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-200/70 dark:border-indigo-800/50 text-[11.5px] font-bold text-indigo-700 dark:text-indigo-300">
              <Layers className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {stageMeta.dayBadge} · {stageMeta.title}
              </span>
            </div>
          </div>

          <h1 className="text-[18px] sm:text-[20px] font-extrabold text-[#0F172A] dark:text-[#F1F5F9] leading-snug">
            {topic.title}
          </h1>
        </div>
      </header>

      {/* Scrollable Body */}
      <main className="flex-1 overflow-y-auto overscroll-contain">
        <div className="max-w-2xl mx-auto w-full px-4 sm:px-6 py-5 sm:py-7 pb-10 space-y-5">
          {step === 'content' && (
            <div className="space-y-5 animate-fade-in">
              {isFinalMasteryCheck && (
                <div className="rounded-2xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 p-4 flex items-center gap-3 text-[13.5px] text-amber-950 dark:text-amber-100 leading-7">
                  <Trophy className="w-5 h-5 text-amber-500 shrink-0" />
                  <span>
                    مراجعة <strong>اليوم 21 (التثبيت النهائي)</strong>! بعد هذه المراجعة ينتقل الموضوع إلى قائمة{' '}
                    <strong>Mastered</strong>.
                  </span>
                </div>
              )}

              <section className="rounded-[24px] bg-white dark:bg-[#131D31] border border-slate-200/80 dark:border-slate-800 p-5 space-y-2.5">
                <h2 className="text-[17px] font-bold text-[#0F172A] dark:text-[#F1F5F9]">
                  {isFinalMasteryCheck ? 'مراجعة التثبيت الشاملة (يوم 21)' : stageContent.title}
                </h2>
                <p className="text-[15px] text-[#334155] dark:text-[#CBD5E1] leading-[1.85]">
                  <MedicalText
                    text={stageContent.clinicalBody}
                    extraGlossary={topic.glossary}
                    onSelectTerm={openGlossaryTerm}
                  />
                </p>
              </section>

              <div className="space-y-3">
                {stageContent.highlights.map((h, i) => (
                  <div
                    key={i}
                    className="rounded-2xl bg-white dark:bg-[#131D31] border border-slate-200/80 dark:border-slate-800 p-4 text-[14.5px] text-[#334155] dark:text-[#CBD5E1] leading-[1.8] flex items-start gap-3"
                  >
                    <span className="w-6 h-6 rounded-full bg-indigo-50 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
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
              <div className="rounded-[24px] bg-white dark:bg-[#131D31] border border-slate-200/80 dark:border-slate-800 p-5 space-y-2">
                <div className="text-[12px] font-bold text-indigo-700 dark:text-indigo-300">
                  سؤال المرحلة المتقدم
                </div>
                <p className="text-[15.5px] font-semibold text-[#0F172A] dark:text-[#F1F5F9] leading-[1.85]">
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
                    'bg-white dark:bg-[#131D31] border-slate-200/90 dark:border-slate-800 text-[#1E293B] dark:text-[#E2E8F0] hover:border-indigo-400/80';
                  if (answered) {
                    if (isCorrect) {
                      style =
                        'bg-emerald-50/85 dark:bg-emerald-950/35 border-emerald-500 text-emerald-950 dark:text-emerald-100';
                    } else if (isChosen) {
                      style = 'bg-rose-50/85 dark:bg-rose-950/30 border-rose-500 text-rose-950 dark:text-rose-100';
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
                      onClick={() => !answered && handleAnswer(idx)}
                      onKeyDown={(e) => {
                        if (!answered && (e.key === 'Enter' || e.key === ' ')) {
                          e.preventDefault();
                          handleAnswer(idx);
                        }
                      }}
                      className={`w-full text-right rounded-2xl border p-4 text-[14.5px] leading-[1.8] flex items-start gap-3 transition ${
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
                  <div className="rounded-2xl bg-white dark:bg-[#131D31] border border-slate-200/90 dark:border-slate-700 p-4 sm:p-5 text-[14.5px] text-[#1E293B] dark:text-[#E2E8F0] leading-[1.85]">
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
                      className="w-full py-3 rounded-full bg-white dark:bg-[#131D31] hover:bg-slate-100 dark:hover:bg-slate-800 text-sky-700 dark:text-sky-300 border border-slate-200/90 dark:border-slate-700 text-xs font-bold flex items-center justify-center gap-1.5 transition"
                    >
                      <HelpCircle className="w-4 h-4" />
                      <span>فهمني أكتر</span>
                    </button>
                  ) : (
                    <div className="rounded-2xl bg-white dark:bg-[#131D31] border border-sky-200 dark:border-sky-800/60 p-4 sm:p-5 text-[14px] text-[#334155] dark:text-[#CBD5E1] leading-[1.85]">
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
            <div className="relative py-8 text-center space-y-5 animate-fade-in">
              <FrostSparkles active={true} />
              <div className="relative z-10 w-16 h-16 rounded-3xl bg-sky-50 dark:bg-sky-950/50 border border-sky-200 dark:border-sky-800/50 flex items-center justify-center text-sky-700 dark:text-sky-300 mx-auto">
                <Sparkles className="w-7 h-7" />
              </div>

              <div className="relative z-10 space-y-1.5">
                <h2 className="text-xl font-extrabold text-[#0F172A] dark:text-[#F1F5F9]">
                  قيّم ثبات المعلومة في ذهنك الآن
                </h2>
                <p className="text-[14px] text-[#64748B] dark:text-[#94A3B8] leading-7">
                  خوارزمية المراجعة المتباعدة (SM-2) ستحدد موعد المرحلة التالية بناءً على اختيارك الصادق.
                </p>
              </div>

              <div className="relative z-10 space-y-3 pt-2">
                <button
                  type="button"
                  data-sound="correct"
                  onClick={() => handleRate('remembered')}
                  className="w-full py-4 px-5 rounded-full bg-gradient-to-l from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-sm shadow-lg shadow-emerald-900/20 flex items-center justify-center gap-2 active:scale-[0.98] transition"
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
                  className="w-full py-4 px-5 rounded-full bg-amber-50 hover:bg-amber-100/80 dark:bg-amber-500/15 dark:hover:bg-amber-500/25 text-amber-900 dark:text-amber-200 border border-amber-300/70 dark:border-amber-400/40 font-bold text-sm flex items-center justify-center gap-2 active:scale-[0.98] transition"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>نسيتها (عيدها بكرة)</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      {step !== 'rate' && (
        <footer className="shrink-0 border-t border-slate-200/80 dark:border-slate-800/80 bg-white/95 dark:bg-[#0F172A]/95 safe-bottom">
          <div className="max-w-2xl mx-auto w-full px-4 sm:px-6 py-3.5">
            {step === 'content' ? (
              liquidEnabled ? (
                <GlassButton
                  material="tinted"
                  size="lg"
                  icon={<ChevronLeft aria-hidden="true" />}
                  iconPosition="end"
                  data-sound="card-nav"
                  onClick={() => setStep('question')}
                  className="w-full rounded-full bg-sky-600 text-white text-sm font-bold"
                >
                  انتقل للسؤال المتقدم
                </GlassButton>
              ) : (
                <button
                  type="button"
                  data-sound="card-nav"
                  onClick={() => setStep('question')}
                  className="ios-btn-primary w-full py-3.5 text-sm"
                >
                  <span>انتقل للسؤال المتقدم</span>
                  <ChevronLeft className="w-4 h-4" />
                </button>
              )
            ) : liquidEnabled ? (
              <GlassButton
                material="tinted"
                size="lg"
                icon={<ChevronLeft aria-hidden="true" />}
                iconPosition="end"
                data-sound="card-nav"
                disabled={selectedOption === null}
                onClick={() => setStep('rate')}
                className="w-full rounded-full bg-sky-600 text-white text-sm font-bold disabled:opacity-45"
              >
                تقييم الحفظ والانتقال للمرحلة
              </GlassButton>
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
        </footer>
      )}
    </div>,
    document.body
  );
};
