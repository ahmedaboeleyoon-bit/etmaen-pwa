import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FlaskConical,
  HelpCircle,
  Pill,
  Sparkles,
  Stethoscope,
  X,
  XCircle,
} from 'lucide-react';
import type { Topic } from '../types';
import { useApp } from '../context/AppContext';
import { MedicalText } from './MedicalText';
import { FrostSparkles } from './FrostSparkles';
import { soundEngine } from '../lib/soundEngine';
import { fetchDeepExplanationLive } from '../lib/gemini';

interface TopicStudyModalProps {
  topic: Topic | null;
  onClose: () => void;
}

const CARD_META = [
  { icon: Stethoscope, badge: 'سيناريو الحالة', tone: 'from-cyan-500/20 to-sky-500/10 text-cyan-700 dark:text-cyan-300' },
  { icon: AlertTriangle, badge: 'علامات الخطر Red Flags', tone: 'from-rose-500/20 to-orange-500/10 text-rose-700 dark:text-rose-300' },
  { icon: FlaskConical, badge: 'التحاليل والفحوصات', tone: 'from-indigo-500/20 to-blue-500/10 text-indigo-700 dark:text-indigo-300' },
  { icon: Pill, badge: 'العلاج بالأسماء المصرية', tone: 'from-emerald-500/20 to-teal-500/10 text-emerald-700 dark:text-emerald-300' },
];

export const TopicStudyModal: React.FC<TopicStudyModalProps> = ({ topic, onClose }) => {
  const { openGlossaryTerm, recordMistake, completeTopicFoundation } = useApp();
  const [phase, setPhase] = useState<'cards' | 'quiz' | 'done'>('cards');
  const [cardIndex, setCardIndex] = useState(0);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [showDeepExplain, setShowDeepExplain] = useState(false);
  const [liveDeepText, setLiveDeepText] = useState<string | null>(null);
  const [loadingLiveDeep, setLoadingLiveDeep] = useState(false);

  // Horizontal tactile swipe state for 3D card stack
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const [cardDragX, setCardDragX] = useState(0);
  const [isSwipingCard, setIsSwipingCard] = useState(false);

  // Vertical Drag-to-Dismiss on modal header/handle
  const sheetStartY = useRef<number | null>(null);
  const [sheetDragY, setSheetDragY] = useState(0);
  const [isDraggingSheet, setIsDraggingSheet] = useState(false);

  useEffect(() => {
    if (topic) {
      setPhase('cards');
      setCardIndex(0);
      setQuestionIndex(0);
      setSelectedOption(null);
      setCorrectCount(0);
      setShowDeepExplain(false);
      setLiveDeepText(null);
      setCardDragX(0);
      setSheetDragY(0);
    }
  }, [topic]);

  if (!topic) return null;

  const currentCard = topic.cards[cardIndex];
  const currentMeta = CARD_META[cardIndex] || CARD_META[0];
  const CardIcon = currentMeta.icon;
  const currentQuestion = topic.questions[questionIndex];
  const remainingCards = topic.cards.length - 1 - cardIndex;
  const isRedFlags = currentCard.id === 'red_flags';

  const handleNextCard = () => {
    if (cardIndex < topic.cards.length - 1) {
      setCardIndex((i) => i + 1);
    } else {
      setPhase('quiz');
      setQuestionIndex(0);
      setSelectedOption(null);
      setShowDeepExplain(false);
      setLiveDeepText(null);
    }
  };

  const handlePrevCard = () => {
    if (cardIndex > 0) {
      setCardIndex((i) => i - 1);
    }
  };

  // Tactile horizontal swipe handlers for the Card Stack
  const handleCardTouchStart = (e: React.TouchEvent) => {
    if (phase !== 'cards') return;
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    setIsSwipingCard(false);
  };

  const handleCardTouchMove = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null || phase !== 'cards') return;
    const dx = e.touches[0].clientX - touchStartX.current;
    const dy = e.touches[0].clientY - touchStartY.current;
    // Engage horizontal card drag only if clearly swiping horizontally
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 12) {
      setIsSwipingCard(true);
      setCardDragX(Math.max(-110, Math.min(110, dx * 0.72)));
    }
  };

  const handleCardTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || phase !== 'cards') return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    touchStartY.current = null;
    setCardDragX(0);
    setIsSwipingCard(false);
    // In RTL: swipe right (dx > 55) advances to next card, swipe left goes back
    if (dx > 58) {
      soundEngine.play('card-nav');
      handleNextCard();
    } else if (dx < -58 && cardIndex > 0) {
      soundEngine.play('card-nav');
      handlePrevCard();
    }
  };

  // Drag-to-Dismiss on Top Handle / Header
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

  const handleSelectOption = (idx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(idx);
    const isCorrect = idx === currentQuestion.correctIndex;
    if (isCorrect) {
      soundEngine.play('correct');
      setCorrectCount((c) => c + 1);
    } else {
      soundEngine.play('wrong');
      recordMistake(topic, currentQuestion, idx);
    }
  };

  const handleExplainMore = async () => {
    setShowDeepExplain(true);
    if (!liveDeepText && navigator.onLine) {
      setLoadingLiveDeep(true);
      const extra = await fetchDeepExplanationLive(topic.title, currentQuestion);
      if (extra) setLiveDeepText(extra);
      setLoadingLiveDeep(false);
    }
  };

  const handleNextQuestion = () => {
    if (questionIndex < topic.questions.length - 1) {
      setQuestionIndex((q) => q + 1);
      setSelectedOption(null);
      setShowDeepExplain(false);
      setLiveDeepText(null);
    } else {
      completeTopicFoundation(topic.id);
      setPhase('done');
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
    >
      <div
        style={{
          transform: sheetDragY > 0 ? `translateY(${sheetDragY}px)` : undefined,
          transition: isDraggingSheet ? 'none' : 'transform 240ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className="relative w-full max-w-md max-h-[92vh] flex flex-col rounded-t-[32px] sm:rounded-[32px] bg-[#f4f9fd] dark:bg-[#091628] border border-white/80 dark:border-slate-700/70 shadow-2xl overflow-hidden animate-sheet-up"
      >
        {/* Top Modal Header + Drag-to-Dismiss Handle */}
        <div
          onTouchStart={onSheetTouchStart}
          onTouchMove={onSheetTouchMove}
          onTouchEnd={onSheetTouchEnd}
          className="px-5 pt-2.5 pb-3 border-b border-slate-200/70 dark:border-slate-800 bg-white/75 dark:bg-slate-900/60 backdrop-blur-xl cursor-grab active:cursor-grabbing"
        >
          <div className="w-11 h-1.5 rounded-full bg-slate-300/90 dark:bg-slate-600/80 mx-auto mb-2.5" />

          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-[11px] font-semibold text-cyan-700 dark:text-cyan-300">
                {phase === 'cards'
                  ? `الكروت التفاعلية (${cardIndex + 1} / ${topic.cards.length})`
                  : phase === 'quiz'
                    ? `حالات إكلينيكية (${questionIndex + 1} / ${topic.questions.length})`
                    : 'أحسنت يا دكتور!'}
              </div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white truncate">
                {topic.title}
              </h2>
            </div>

            <button
              type="button"
              data-sound="soft-tap"
              onClick={onClose}
              aria-label="إغلاق"
              className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 dark:text-slate-300 shrink-0 active:scale-95 transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="px-5 pt-3 flex gap-1.5">
          {phase === 'cards' &&
            topic.cards.map((c, idx) => (
              <div
                key={c.id}
                className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                  idx <= cardIndex
                    ? c.id === 'red_flags' && idx === cardIndex
                      ? 'bg-rose-500'
                      : 'bg-cyan-500'
                    : 'bg-slate-200 dark:bg-slate-800'
                }`}
              />
            ))}
          {phase === 'quiz' &&
            topic.questions.map((q, idx) => (
              <div
                key={q.id}
                className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                  idx <= questionIndex ? 'bg-emerald-500' : 'bg-slate-200 dark:bg-slate-800'
                }`}
              />
            ))}
        </div>

        {/* Scrollable Content */}
        <div
          className="flex-1 overflow-y-auto px-5 py-4 space-y-4"
          onTouchStart={handleCardTouchStart}
          onTouchMove={handleCardTouchMove}
          onTouchEnd={handleCardTouchEnd}
        >
          {phase === 'cards' && (
            <div className="relative pb-5">
              {/* Stacked Background Peeking Card Layers (Apple Wallet / Flashcard Deck Depth) */}
              {remainingCards >= 2 && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-4 bottom-0 h-16 rounded-[24px] bg-white/55 dark:bg-slate-800/40 border border-slate-200/70 dark:border-slate-700/40 translate-y-1 scale-[0.93] transition-all duration-300"
                />
              )}
              {remainingCards >= 1 && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-2 bottom-1.5 h-16 rounded-[26px] bg-white/75 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/55 translate-y-1 scale-[0.965] shadow-sm transition-all duration-300"
                />
              )}

              {/* Active Interactive Top Card */}
              <div
                key={currentCard.id}
                style={{
                  transform:
                    cardDragX !== 0
                      ? `translateX(${cardDragX}px) rotate(${cardDragX * 0.025}deg)`
                      : undefined,
                  transition: isSwipingCard
                    ? 'none'
                    : 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
                className={`relative z-10 rounded-[26px] bg-white/95 dark:bg-[#0e1f38]/95 border border-white/90 dark:border-slate-700/70 shadow-lg p-4 space-y-4 animate-fade-in ${
                  isRedFlags ? 'red-flags-glow' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div
                    className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-2xl bg-gradient-to-l ${currentMeta.tone} text-xs font-bold`}
                  >
                    <CardIcon className="w-4 h-4" />
                    <span>{currentMeta.badge}</span>
                  </div>
                  {currentCard.id === 'treatment' && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                      Rx أسماء مصرية
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-snug">
                  <MedicalText
                    text={currentCard.title}
                    extraGlossary={topic.glossary}
                    onSelectTerm={openGlossaryTerm}
                  />
                </h3>

                <p className="text-sm text-slate-700 dark:text-slate-200 leading-7">
                  <MedicalText
                    text={currentCard.content}
                    extraGlossary={topic.glossary}
                    onSelectTerm={openGlossaryTerm}
                  />
                </p>

                <ul className="space-y-2.5">
                  {currentCard.bullets.map((b, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 rounded-2xl bg-slate-50/95 dark:bg-slate-800/65 border border-slate-200/70 dark:border-slate-700/60 p-3.5 text-sm text-slate-700 dark:text-slate-200 leading-7"
                    >
                      <span
                        className={`w-5 h-5 rounded-full text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                          isRedFlags
                            ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                            : 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300'
                        }`}
                      >
                        {i + 1}
                      </span>
                      <div className="flex-1">
                        <MedicalText
                          text={b}
                          extraGlossary={topic.glossary}
                          onSelectTerm={openGlossaryTerm}
                        />
                      </div>
                    </li>
                  ))}
                </ul>

                {currentCard.pearl && (
                  <div className="rounded-2xl bg-gradient-to-l from-amber-50 to-orange-50/70 dark:from-amber-950/35 dark:to-orange-950/20 border border-amber-200/80 dark:border-amber-700/40 p-3.5 text-xs text-amber-950 dark:text-amber-200 leading-6">
                    <span className="font-bold">لؤلؤة الاستقبال: </span>
                    <MedicalText
                      text={currentCard.pearl}
                      extraGlossary={topic.glossary}
                      onSelectTerm={openGlossaryTerm}
                    />
                  </div>
                )}
              </div>

              <p className="text-[11px] text-center text-slate-400 dark:text-slate-500 mt-4">
                اسحب الكارت للتقليب • اضغط على أي مصطلح أزرق للقاموس • الشارات الخضراء <span className="text-emerald-600 dark:text-emerald-400 font-semibold">Rx</span> للأدوية المصرية
              </p>
            </div>
          )}

          {phase === 'quiz' && currentQuestion && (
            <div key={currentQuestion.id} className="space-y-4 animate-fade-in">
              <div className="rounded-2xl bg-white/90 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/60 p-4">
                <div className="text-[11px] font-bold text-cyan-700 dark:text-cyan-300 mb-1.5">
                  حالة إكلينيكية {questionIndex + 1}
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
                    'bg-white/85 dark:bg-slate-800/60 border-slate-200/80 dark:border-slate-700/60 text-slate-800 dark:text-slate-100 hover:border-cyan-400/70';
                  if (answered) {
                    if (isCorrect) {
                      style =
                        'bg-emerald-500/15 border-emerald-500 text-emerald-900 dark:text-emerald-200';
                    } else if (isChosen && !isCorrect) {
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
                        : 'ولا يهمك — تم حفظ السؤال تلقائياً في قائمة مراجعة الأخطاء'}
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
                      {loadingLiveDeep && (
                        <p className="text-[11px] text-cyan-600 dark:text-cyan-400 animate-pulse">
                          جاري جلب تفصيل إضافي من Gemini...
                        </p>
                      )}
                      {liveDeepText && (
                        <div className="pt-2 border-t border-sky-200/60 dark:border-sky-800/50">
                          <MedicalText
                            text={liveDeepText}
                            extraGlossary={topic.glossary}
                            onSelectTerm={openGlossaryTerm}
                          />
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {phase === 'done' && (
            <div className="relative py-8 text-center space-y-4 animate-fade-in">
              <FrostSparkles active={true} />
              <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/25 border border-emerald-400/35 flex items-center justify-center text-emerald-600 dark:text-emerald-300 mx-auto relative z-10 shadow-md shadow-cyan-900/15">
                <Award className="w-8 h-8" />
              </div>
              <div className="relative z-10">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  أتممت جرعة التأسيس بنجاح!
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5 leading-7">
                  أجبت بشكل صحيح على{' '}
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">
                    {correctCount} من {topic.questions.length}
                  </span>{' '}
                  حالات إكلينيكية.
                </p>
              </div>

              <div className="relative z-10 rounded-2xl bg-cyan-50/90 dark:bg-cyan-950/40 border border-cyan-200/80 dark:border-cyan-800/50 p-4 text-xs text-cyan-900 dark:text-cyan-200 leading-6">
                تمت إضافة <strong>«{topic.title}»</strong> تلقائياً لجدول المراجعة المتباعدة (SM-2).
                <br />
                المرحلة القادمة (أخطاء الاستقبال الشائعة) ستُفتح لك غداً (يوم 1) لتثبيت المعلومة!
              </div>
            </div>
          )}
        </div>

        {/* Bottom Navigation Bar */}
        <div className="px-5 py-3.5 border-t border-slate-200/70 dark:border-slate-800 bg-white/80 dark:bg-slate-900/75 backdrop-blur-xl safe-bottom">
          {phase === 'cards' && (
            <div className="flex items-center gap-3">
              <button
                type="button"
                data-sound="card-nav"
                disabled={cardIndex === 0}
                onClick={handlePrevCard}
                className="ios-btn-subtle px-4 py-3 text-sm disabled:opacity-40"
              >
                <ChevronRight className="w-4 h-4" />
                <span>السابق</span>
              </button>

              <button
                type="button"
                data-sound="card-nav"
                onClick={handleNextCard}
                className="ios-btn-primary flex-1 py-3 text-sm"
              >
                <span>
                  {cardIndex < topic.cards.length - 1
                    ? 'الكارت التالي'
                    : `ابدأ الحالات الإكلينيكية (${topic.questions.length})`}
                </span>
                <ChevronLeft className="w-4 h-4" />
              </button>
            </div>
          )}

          {phase === 'quiz' && (
            <button
              type="button"
              data-sound="card-nav"
              disabled={selectedOption === null}
              onClick={handleNextQuestion}
              className="ios-btn-primary w-full py-3.5 text-sm disabled:opacity-45"
            >
              <span>
                {questionIndex < topic.questions.length - 1
                  ? 'الحالة التالية'
                  : 'إنهاء الجرعة وجدولة المراجعة'}
              </span>
              <ChevronLeft className="w-4 h-4" />
            </button>
          )}

          {phase === 'done' && (
            <button
              type="button"
              data-sound="soft-tap"
              onClick={onClose}
              className="ios-btn-primary w-full py-3.5 text-sm"
            >
              العودة للشاشة الرئيسية
            </button>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};
