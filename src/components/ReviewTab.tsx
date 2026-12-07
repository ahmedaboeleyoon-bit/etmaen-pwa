import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  HelpCircle,
  Layers,
  Lock,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SnowDrift } from './SnowDrift';
import { PaywallGate } from './PaywallGate';
import { ReviewSessionModal } from './ReviewSessionModal';
import { MedicalText } from './MedicalText';
import { formatArabicNextReview, getStageMeta } from '../lib/srs';
import { soundEngine } from '../lib/soundEngine';
import type { MistakeItem, SrsProgress, Topic } from '../types';

export const ReviewTab: React.FC = () => {
  const {
    prefs,
    isPremiumUnlocked,
    dueReviews,
    upcomingReviews,
    masteredReviews,
    mistakes,
    resolveMistake,
    openGlossaryTerm,
    setActiveTab,
  } = useApp();

  const [subTab, setSubTab] = useState<'srs' | 'mistakes'>('srs');
  const [activeSession, setActiveSession] = useState<{
    progress: SrsProgress;
    topic: Topic;
  } | null>(null);

  if (!isPremiumUnlocked) {
    return <PaywallGate featureName="المراجعة المتباعدة الذكية" />;
  }

  const unresolvedMistakes = mistakes.filter((m) => !m.resolved);

  return (
    <div className="space-y-4 animate-fade-in">
      {/* iOS Segmented Control */}
      <div className="ios-card p-1.5 overflow-visible">
        <SnowDrift enabled={prefs.snowEnabled} seed={0} />
        <div className="grid grid-cols-2 gap-1.5 relative z-10">
          <button
            type="button"
            data-sound="soft-tap"
            onClick={() => setSubTab('srs')}
            className={`py-2.5 px-3 rounded-[20px] text-xs font-bold flex items-center justify-center gap-1.5 transition ${
              subTab === 'srs'
                ? 'bg-gradient-to-l from-cyan-600 to-sky-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100/70 dark:hover:bg-slate-800/60'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>المراجعة المتباعدة</span>
            {dueReviews.length > 0 && (
              <span className="px-1.5 py-0.5 rounded-full bg-white/25 text-[10px]">
                {dueReviews.length}
              </span>
            )}
          </button>

          <button
            type="button"
            data-sound="soft-tap"
            onClick={() => setSubTab('mistakes')}
            className={`py-2.5 px-3 rounded-[20px] text-xs font-bold flex items-center justify-center gap-1.5 transition ${
              subTab === 'mistakes'
                ? 'bg-gradient-to-l from-rose-600 to-pink-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100/70 dark:hover:bg-slate-800/60'
            }`}
          >
            <AlertCircle className="w-4 h-4" />
            <span>مراجعة الأخطاء</span>
            {unresolvedMistakes.length > 0 && (
              <span
                className={`px-1.5 py-0.5 rounded-full text-[10px] ${
                  subTab === 'mistakes'
                    ? 'bg-white/25 text-white'
                    : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                }`}
              >
                {unresolvedMistakes.length}
              </span>
            )}
          </button>
        </div>
      </div>

      {subTab === 'srs' ? (
        <div className="space-y-4">
          {/* Forgetting Curve Progression Legend */}
          <div className="ios-card p-4 overflow-visible">
            <div className="text-xs font-bold text-slate-800 dark:text-slate-100 mb-2.5">
              خريطة التثبيت التصاعدية (منحنى النسيان SM-2)
            </div>
            <div className="grid grid-cols-5 gap-1 text-center">
              {[
                { day: 'يوم 0', label: 'تأسيس' },
                { day: 'يوم 1', label: 'أخطاء' },
                { day: 'يوم 3', label: 'DDx' },
                { day: 'يوم 7', label: 'بدائل' },
                { day: 'يوم 21', label: 'Mastered' },
              ].map((st, idx) => (
                <div
                  key={st.day}
                  className="rounded-xl bg-slate-100/90 dark:bg-slate-800/75 py-2 px-1 border border-slate-200/70 dark:border-slate-700/50"
                >
                  <div className="text-[10px] font-bold text-cyan-700 dark:text-cyan-300">
                    {st.day}
                  </div>
                  <div className="text-[10px] text-slate-600 dark:text-slate-300 mt-0.5 truncate">
                    {st.label}
                  </div>
                  <div className="mt-1 h-1 w-6 mx-auto rounded-full bg-cyan-500/30">
                    <div
                      className="h-full rounded-full bg-cyan-500"
                      style={{ width: `${(idx + 1) * 20}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Empty state if no topics entered SRS yet */}
          {dueReviews.length === 0 &&
            upcomingReviews.length === 0 &&
            masteredReviews.length === 0 && (
              <div className="ios-card p-6 text-center space-y-3 overflow-visible">
                <SnowDrift enabled={prefs.snowEnabled} seed={1} />
                <div className="w-12 h-12 rounded-2xl bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 flex items-center justify-center mx-auto">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  جدولك جاهز ينطلق!
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-6">
                  بمجرد ما تخلص <strong>«جرعة النهاردة»</strong> أو أي موضوع من <strong>«اسألني»</strong>،
                  هيتسجل هنا تلقائياً بجدول (يوم 1 ← يوم 3 ← يوم 7 ← يوم 21).
                </p>
                <button
                  type="button"
                  data-sound="dock-today"
                  onClick={() => setActiveTab('today')}
                  className="ios-btn-primary px-5 py-2.5 text-xs"
                >
                  ابدأ جرعة النهاردة
                </button>
              </div>
            )}

          {/* 1) Due Today (Unlocked) */}
          {dueReviews.length > 0 && (
            <section className="ios-card p-5 space-y-3 overflow-visible">
              <SnowDrift enabled={prefs.snowEnabled} seed={1} />
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-amber-700 dark:text-amber-300 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" />
                  <span>مستحقة للمراجعة اليوم ({dueReviews.length})</span>
                </h3>
              </div>

              <div className="space-y-2.5">
                {dueReviews.map((item) => {
                  const meta = getStageMeta(item.progress.stage);
                  return (
                    <div
                      key={item.topic.id}
                      className="rounded-2xl bg-gradient-to-l from-amber-50/90 to-white dark:from-amber-950/35 dark:to-slate-800/75 border border-amber-300/60 dark:border-amber-600/40 p-4 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-800 dark:text-amber-200">
                          {meta.dayBadge} • {meta.title}
                        </span>
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white mt-1.5">
                          {item.topic.title}
                        </h4>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                          {meta.description}
                        </p>
                      </div>
                      <button
                        type="button"
                        data-sound="card-nav"
                        onClick={() => setActiveSession(item)}
                        className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-sm active:scale-95 transition shrink-0"
                      >
                        راجع الآن
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* 2) Upcoming Future Reviews (Strictly LOCKED until due date!) */}
          {upcomingReviews.length > 0 && (
            <section className="ios-card p-5 space-y-3 overflow-visible">
              <SnowDrift enabled={prefs.snowEnabled} seed={2} />
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
                  <Lock className="w-4 h-4 text-slate-400" />
                  <span>مراجعات قادمة — مقفولة حتى موعدها ({upcomingReviews.length})</span>
                </h3>
              </div>

              <div className="space-y-2.5">
                {upcomingReviews.map(({ progress, topic }) => {
                  const meta = getStageMeta(progress.stage);
                  return (
                    <div
                      key={topic.id}
                      aria-disabled="true"
                      className="rounded-2xl bg-slate-100/80 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 p-4 flex items-center justify-between gap-3 opacity-85 select-none cursor-not-allowed"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                            المرحلة القادمة: {meta.dayBadge}
                          </span>
                          <span className="text-[10px] font-semibold text-cyan-700 dark:text-cyan-300 inline-flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {formatArabicNextReview(progress.nextReviewAt)}
                          </span>
                        </div>
                        <h4 className="text-sm font-bold text-slate-700 dark:text-slate-200 mt-1.5">
                          {topic.title}
                        </h4>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                          {meta.title}
                        </p>
                      </div>

                      <div
                        title="مقفولة حتى يحين موعد المراجعة المتباعدة"
                        className="px-3 py-2 rounded-xl bg-slate-200/90 dark:bg-slate-800 text-slate-500 dark:text-slate-400 text-[11px] font-bold flex items-center gap-1 shrink-0"
                      >
                        <Lock className="w-3.5 h-3.5" />
                        <span>مقفول</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* 3) Mastered (Day 21 Complete) */}
          {masteredReviews.length > 0 && (
            <section className="ios-card p-5 space-y-3 overflow-visible">
              <h3 className="text-sm font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
                <Trophy className="w-4 h-4" />
                <span>التثبيت النهائي — Mastered ({masteredReviews.length})</span>
              </h3>
              <div className="space-y-2">
                {masteredReviews.map(({ topic }) => (
                  <div
                    key={topic.id}
                    className="rounded-2xl bg-emerald-500/10 border border-emerald-400/30 px-4 py-3 flex items-center justify-between gap-2"
                  >
                    <span className="text-sm font-bold text-emerald-900 dark:text-emerald-200">
                      {topic.title}
                    </span>
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-700 dark:text-emerald-300">
                      يوم 21 ✓
                    </span>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      ) : (
        /* Mistakes Review List */
        <div className="space-y-3">
          {unresolvedMistakes.length === 0 ? (
            <div className="ios-card p-6 text-center space-y-2.5 overflow-visible">
              <SnowDrift enabled={prefs.snowEnabled} seed={1} />
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                قائمة الأخطاء نظيفة تماماً!
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-6">
                أي سؤال هتغلط فيه أثناء المذاكرة أو المراجعة هيتحفظ هنا أوتوماتيكياً عشان تراجعه لحد ما تتقنه.
              </p>
            </div>
          ) : (
            unresolvedMistakes.map((mistake) => (
              <MistakeCard
                key={mistake.id}
                mistake={mistake}
                snowEnabled={prefs.snowEnabled}
                onResolve={() => resolveMistake(mistake.id)}
                onSelectTerm={openGlossaryTerm}
              />
            ))
          )}
        </div>
      )}

      <ReviewSessionModal session={activeSession} onClose={() => setActiveSession(null)} />
    </div>
  );
};

interface MistakeCardProps {
  mistake: MistakeItem;
  snowEnabled: boolean;
  onResolve: () => void;
  onSelectTerm: ReturnType<typeof useApp>['openGlossaryTerm'];
}

const MistakeCard: React.FC<MistakeCardProps> = ({
  mistake,
  snowEnabled,
  onResolve,
  onSelectTerm,
}) => {
  const [picked, setPicked] = useState<number | null>(null);
  const [showDeep, setShowDeep] = useState(false);

  const handlePick = (idx: number) => {
    if (picked !== null) return;
    setPicked(idx);
    if (idx === mistake.question.correctIndex) {
      soundEngine.play('correct');
    } else {
      soundEngine.play('wrong');
    }
  };

  return (
    <div className="ios-card p-4 space-y-3 overflow-visible">
      <SnowDrift enabled={snowEnabled} seed={2} />

      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-rose-500/15 text-rose-700 dark:text-rose-300">
          {mistake.topicTitle}
        </span>
        <span className="text-[10px] text-slate-400">محاولات سابقة: {mistake.attempts}</span>
      </div>

      <p className="text-sm font-semibold text-slate-900 dark:text-white leading-7">
        <MedicalText text={mistake.question.stem} onSelectTerm={onSelectTerm} />
      </p>

      <div className="space-y-2">
        {mistake.question.options.map((opt, idx) => {
          const answered = picked !== null;
          const isCorrect = idx === mistake.question.correctIndex;
          const isChosen = idx === picked;

          let cls =
            'bg-white/80 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100';
          if (answered) {
            if (isCorrect)
              cls = 'bg-emerald-500/15 border-emerald-500 text-emerald-900 dark:text-emerald-200';
            else if (isChosen)
              cls = 'bg-rose-500/15 border-rose-500 text-rose-900 dark:text-rose-200';
            else cls = 'opacity-50 border-slate-200 dark:border-slate-800';
          }

          return (
            <div
              key={idx}
              role="button"
              tabIndex={answered ? -1 : 0}
              aria-disabled={answered}
              onClick={() => !answered && handlePick(idx)}
              onKeyDown={(e) => {
                if (!answered && (e.key === 'Enter' || e.key === ' ')) {
                  e.preventDefault();
                  handlePick(idx);
                }
              }}
              className={`w-full text-right rounded-xl border px-3 py-2.5 text-xs leading-6 flex items-center gap-2 transition ${
                answered ? 'cursor-default' : 'cursor-pointer'
              } ${cls}`}
            >
              {answered && isCorrect && (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              )}
              {answered && isChosen && !isCorrect && (
                <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
              )}
              <span>
                <MedicalText text={opt} onSelectTerm={onSelectTerm} />
              </span>
            </div>
          );
        })}
      </div>

      {picked !== null && (
        <div className="space-y-2.5 animate-fade-in">
          <div className="rounded-xl bg-slate-100/90 dark:bg-slate-800/80 p-3 text-xs text-slate-700 dark:text-slate-200 leading-6">
            <MedicalText text={mistake.question.explanation} onSelectTerm={onSelectTerm} />
          </div>

          <div className="flex items-center gap-2">
            {!showDeep && (
              <button
                type="button"
                data-sound="soft-tap"
                onClick={() => setShowDeep(true)}
                className="flex-1 py-2 rounded-xl bg-cyan-500/15 text-cyan-800 dark:text-cyan-200 text-xs font-bold flex items-center justify-center gap-1"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                <span>فهمني أكتر</span>
              </button>
            )}
            {picked === mistake.question.correctIndex ? (
              <button
                type="button"
                data-sound="soft-tap"
                onClick={onResolve}
                className="flex-1 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold"
              >
                اتقنتها — احذف من الأخطاء ✓
              </button>
            ) : (
              <button
                type="button"
                data-sound="soft-tap"
                onClick={() => setPicked(null)}
                className="flex-1 py-2 rounded-xl bg-amber-500/20 text-amber-800 dark:text-amber-200 text-xs font-bold"
              >
                جرّب تاني
              </button>
            )}
          </div>

          {showDeep && (
            <div className="rounded-xl bg-sky-50 dark:bg-sky-950/40 border border-sky-200/70 dark:border-sky-800/50 p-3 text-xs text-slate-700 dark:text-slate-200 leading-6">
              <MedicalText text={mistake.question.deepExplanation} onSelectTerm={onSelectTerm} />
            </div>
          )}
        </div>
      )}
    </div>
  );
};
