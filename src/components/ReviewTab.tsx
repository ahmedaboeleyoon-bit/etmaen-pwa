import React, { Suspense, lazy, useState } from 'react';
import {
  AlertTriangle,
  BarChart3,
  BookOpen,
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
import { useLanguage } from '../i18n';
import { getLocalizedQuestion, getLocalizedTopic, getLocalizedTopicTitle } from '../lib/localizedContent';
import { SnowDrift } from './SnowDrift';
import { PaywallGate } from './PaywallGate';
import { MedicalText } from './MedicalText';
import { formatArabicNextReview, getStageMeta } from '../lib/srs';
import { soundEngine } from '../lib/soundEngine';
import type { MistakeItem, SrsProgress, Topic } from '../types';
import { GlassButton, GlassTabs } from '@/components/liquid-glass';

const ReviewSessionModal = lazy(() =>
  import('./ReviewSessionModal').then((m) => ({ default: m.ReviewSessionModal }))
);
const ReadinessMapView = lazy(() =>
  import('./ReadinessMapView').then((m) => ({ default: m.ReadinessMapView }))
);

function getLocalizedStageInfo(stage: 1 | 2 | 3 | 4 | 5, isEn: boolean) {
  if (!isEn) return getStageMeta(stage);
  switch (stage) {
    case 1:
      return {
        title: 'Stage 2: Common ER Pitfalls',
        dayBadge: 'Day 1',
        description: 'Common ER pitfalls + advanced clinical question',
      };
    case 2:
      return {
        title: 'Stage 3: Differential Diagnosis (DDx)',
        dayBadge: 'Day 3',
        description: 'Differential diagnosis + clinical twist case',
      };
    case 3:
      return {
        title: 'Stage 4: Alternatives & Complications',
        dayBadge: 'Day 7',
        description: 'Economic alternatives, complications & advanced question',
      };
    case 4:
      return {
        title: 'Final Mastery Review (Day 21)',
        dayBadge: 'Day 21',
        description: 'Quick consolidation review to unlock Mastered',
      };
    case 5:
      return {
        title: 'Mastered',
        dayBadge: 'Mastered',
        description: 'Completed the full spaced-repetition curve',
      };
  }
}

function formatNextReviewLabel(isoDate: string, isEn: boolean): string {
  if (!isEn) return formatArabicNextReview(isoDate);
  const target = new Date(isoDate);
  if (!Number.isFinite(target.getTime())) return 'Due now';
  const diffMs = target.getTime() - Date.now();
  if (diffMs <= 0) return 'Due now';
  const hours = Math.ceil(diffMs / (1000 * 60 * 60));
  const days = Math.ceil(diffMs / (24 * 60 * 60 * 1000));
  const dateFormatted = target.toLocaleDateString('en-US', { day: 'numeric', month: 'short' });
  if (hours < 24) return `Unlocks in ${hours}h (${dateFormatted})`;
  if (days === 1) return `Unlocks tomorrow (${dateFormatted})`;
  return `Unlocks in ${days} days (${dateFormatted})`;
}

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
  const { lang, isEn, dir, t } = useLanguage();

  const [subTab, setSubTab] = useState<'srs' | 'mistakes' | 'readiness'>('srs');
  const [activeSession, setActiveSession] = useState<{
    progress: SrsProgress;
    topic: Topic;
  } | null>(null);

  if (!isPremiumUnlocked) {
    return (
      <PaywallGate
        featureName={t('المراجعة المتباعدة الذكية', 'Smart Spaced Repetition')}
      />
    );
  }

  const unresolvedMistakes = mistakes.filter((m) => !m.resolved);
  const liquidEnabled = prefs.liquidGlass !== false;

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Official WebGL2 GlassTabs Segmented Control (SRS, Mistakes, Readiness Map) */}
      {liquidEnabled ? (
        <div className="relative overflow-visible">
          <SnowDrift enabled={prefs.snowEnabled} seed={0} />
          <GlassTabs
            key={dir}
            aria-label={t('أقسام المراجعة', 'Review sections')}
            size="md"
            value={subTab}
            onValueChange={setSubTab}
            highlightClassName={
              subTab === 'srs'
                ? 'bg-cyan-500/22 dark:bg-cyan-500/32 ring-1 ring-inset ring-cyan-500/45'
                : subTab === 'mistakes'
                  ? 'bg-amber-500/22 dark:bg-amber-500/32 ring-1 ring-inset ring-amber-500/45'
                  : 'bg-violet-500/22 dark:bg-violet-500/32 ring-1 ring-inset ring-violet-500/45'
            }
            className="w-full [&_button]:flex-1"
            options={[
              {
                value: 'srs',
                label: (
                  <span className={subTab === 'srs' ? 'text-cyan-800 dark:text-cyan-100' : ''}>
                    {dueReviews.length > 0
                      ? t(`المراجعة (${dueReviews.length})`, `Review (${dueReviews.length})`)
                      : t('المراجعة', 'Review')}
                  </span>
                ),
                icon: <Layers className="text-cyan-600 dark:text-cyan-300" aria-hidden="true" />,
              },
              {
                value: 'mistakes',
                label: (
                  <span className={subTab === 'mistakes' ? 'text-amber-900 dark:text-amber-100' : ''}>
                    {unresolvedMistakes.length > 0
                      ? t(`خلي بالك (${unresolvedMistakes.length})`, `Watch Out (${unresolvedMistakes.length})`)
                      : t('خلي بالك', 'Watch Out')}
                  </span>
                ),
                icon: (
                  <AlertTriangle
                    className="text-amber-600 dark:text-amber-300"
                    aria-hidden="true"
                  />
                ),
              },
              {
                value: 'readiness',
                label: (
                  <span className={subTab === 'readiness' ? 'text-violet-800 dark:text-violet-100' : ''}>
                    {t('الجاهزية', 'Readiness')}
                  </span>
                ),
                icon: <BarChart3 className="text-violet-600 dark:text-violet-300" aria-hidden="true" />,
              },
            ]}
          />
        </div>
      ) : (
        <div className="lg-card p-1.5 overflow-visible">
          <SnowDrift enabled={prefs.snowEnabled} seed={0} />
          <div className="grid grid-cols-3 gap-1 relative z-10">
            <button
              type="button"
              data-sound="soft-tap"
              onClick={() => setSubTab('srs')}
              className={`py-2.5 px-2 rounded-[20px] text-[11px] font-bold flex items-center justify-center gap-1 transition ${
                subTab === 'srs'
                  ? 'bg-gradient-to-l from-cyan-600 to-sky-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-white/50 dark:hover:bg-slate-800/60'
              }`}
            >
              <Layers className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{t('المراجعة', 'Review')}</span>
              {dueReviews.length > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-white/25 text-[10px] tabular-nums">
                  {dueReviews.length}
                </span>
              )}
            </button>

            <button
              type="button"
              data-sound="soft-tap"
              onClick={() => setSubTab('mistakes')}
              className={`py-2.5 px-2 rounded-[20px] text-[11px] font-bold flex items-center justify-center gap-1 transition ${
                subTab === 'mistakes'
                  ? 'bg-gradient-to-l from-amber-500 to-orange-500 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-white/50 dark:hover:bg-slate-800/60'
              }`}
            >
              <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{t('خلي بالك', 'Watch Out')}</span>
              {unresolvedMistakes.length > 0 && (
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] tabular-nums ${
                    subTab === 'mistakes'
                      ? 'bg-white/25 text-white'
                      : 'bg-amber-500/15 text-amber-800 dark:text-amber-300'
                  }`}
                >
                  {unresolvedMistakes.length}
                </span>
              )}
            </button>

            <button
              type="button"
              data-sound="soft-tap"
              onClick={() => setSubTab('readiness')}
              className={`py-2.5 px-2 rounded-[20px] text-[11px] font-bold flex items-center justify-center gap-1 transition ${
                subTab === 'readiness'
                  ? 'bg-gradient-to-l from-violet-600 to-indigo-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-white/50 dark:hover:bg-slate-800/60'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{t('الجاهزية', 'Readiness')}</span>
            </button>
          </div>
        </div>
      )}

      {subTab === 'readiness' ? (
        <Suspense
          fallback={
            <div className="ios-card-quiet p-6 text-center text-xs text-slate-500 dark:text-slate-400">
              {t('جاري تحميل خريطة الجاهزية...', 'Loading Readiness Map...')}
            </div>
          }
        >
          <ReadinessMapView />
        </Suspense>
      ) : subTab === 'srs' ? (
        <div className="space-y-4">
          {/* Compact Forgetting Curve Bar */}
          <div className="lg-card-quiet px-3.5 py-2.5 flex items-center justify-between text-[10px] text-slate-600 dark:text-slate-300">
            <span className="font-bold text-cyan-700 dark:text-cyan-300">
              {t('يوم 0 تأسيس', 'Day 0 Core')}
            </span>
            <span aria-hidden="true">{isEn ? '→' : '←'}</span>
            <span>{t('يوم 1 أخطاء', 'Day 1 Pitfalls')}</span>
            <span aria-hidden="true">{isEn ? '→' : '←'}</span>
            <span>{t('يوم 3 DDx', 'Day 3 DDx')}</span>
            <span aria-hidden="true">{isEn ? '→' : '←'}</span>
            <span>{t('يوم 7 بدائل', 'Day 7 Alts')}</span>
            <span aria-hidden="true">{isEn ? '→' : '←'}</span>
            <span className="inline-flex items-center gap-1 font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
              <span>21</span>
              <Trophy className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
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
                  {t('جدولك جاهز ينطلق!', 'Your review schedule is ready!')}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-6">
                  {isEn ? (
                    <>
                      Once you finish <strong>Today&apos;s Dose</strong> or any topic from{' '}
                      <strong>Tools</strong>, it automatically enters your spaced repetition
                      schedule (Day 1 → Day 3 → Day 7 → Day 21).
                    </>
                  ) : (
                    <>
                      بمجرد ما تخلص <strong>«جرعة النهاردة»</strong> أو أي موضوع من{' '}
                      <strong>«أدواتي»</strong>، هيتسجل هنا تلقائياً بجدول (يوم 1 ← يوم 3 ← يوم 7 ←
                      يوم 21).
                    </>
                  )}
                </p>
                {liquidEnabled ? (
                  <GlassButton
                    material="tinted"
                    size="lg"
                    icon={<BookOpen aria-hidden="true" />}
                    iconPosition="start"
                    data-sound="dock-today"
                    onClick={() => setActiveTab('today')}
                    className="rounded-full bg-cyan-600 text-white text-xs font-bold !px-6"
                  >
                    {t('ابدأ جرعة النهاردة', "Start Today's Dose")}
                  </GlassButton>
                ) : (
                  <button
                    type="button"
                    data-sound="dock-today"
                    onClick={() => setActiveTab('today')}
                    className="ios-btn-primary px-6 py-3 text-xs"
                  >
                    <BookOpen className="w-4 h-4" aria-hidden="true" />
                    <span>{t('ابدأ جرعة النهاردة', "Start Today's Dose")}</span>
                  </button>
                )}
              </div>
            )}

          {/* 1) Due Today (Unlocked) */}
          {dueReviews.length > 0 && (
            <section className="ios-card p-5 space-y-3 overflow-visible">
              <SnowDrift enabled={prefs.snowEnabled} seed={1} />
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-amber-700 dark:text-amber-300 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" />
                  <span>
                    {t(`مستحقة للمراجعة اليوم (${dueReviews.length})`, `Due Today (${dueReviews.length})`)}
                  </span>
                </h3>
              </div>

              <div className="space-y-2.5">
                {dueReviews.map((item) => {
                  const localizedTopic = getLocalizedTopic(item.topic, lang);
                  const meta = getLocalizedStageInfo(item.progress.stage, isEn);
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
                          {localizedTopic.title}
                        </h4>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                          {meta.description}
                        </p>
                      </div>
                      <button
                        type="button"
                        data-sound="card-nav"
                        onClick={() => setActiveSession({ progress: item.progress, topic: localizedTopic })}
                        className="px-4 py-2.5 rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-sm active:scale-95 transition shrink-0"
                      >
                        {t('راجع الآن', 'Review Now')}
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* 2) Upcoming Future Reviews (Strictly LOCKED until due date!) */}
          {upcomingReviews.length > 0 && (
            <section className="ios-card-quiet p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-slate-400" />
                  <span>
                    {t(
                      `مراجعات قادمة — مقفولة حتى موعدها (${upcomingReviews.length})`,
                      `Upcoming Reviews — Locked Until Due (${upcomingReviews.length})`
                    )}
                  </span>
                </h3>
              </div>

              <div className="space-y-2.5">
                {upcomingReviews.map(({ progress, topic }) => {
                  const localizedTopic = getLocalizedTopic(topic, lang);
                  const meta = getLocalizedStageInfo(progress.stage, isEn);
                  return (
                    <div
                      key={topic.id}
                      aria-disabled="true"
                      className="rounded-2xl bg-slate-100/80 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 p-4 flex items-center justify-between gap-3 opacity-85 select-none cursor-not-allowed"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                            {t(`المرحلة القادمة: ${meta.dayBadge}`, `Next stage: ${meta.dayBadge}`)}
                          </span>
                          <span className="text-[10px] font-semibold text-cyan-700 dark:text-cyan-300 inline-flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {formatNextReviewLabel(progress.nextReviewAt, isEn)}
                          </span>
                        </div>
                        <h4 className="text-sm font-bold text-slate-700 dark:text-slate-200 mt-1.5">
                          {localizedTopic.title}
                        </h4>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                          {meta.title}
                        </p>
                      </div>

                      <div
                        title={t('مقفولة حتى يحين موعد المراجعة المتباعدة', 'Locked until scheduled review time')}
                        className="px-3 py-2 rounded-xl bg-slate-200/90 dark:bg-slate-800 text-slate-500 dark:text-slate-400 text-[11px] font-bold flex items-center gap-1 shrink-0"
                      >
                        <Lock className="w-3.5 h-3.5" />
                        <span>{t('مقفول', 'Locked')}</span>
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
                <span>
                  {t(
                    `التثبيت النهائي — Mastered (${masteredReviews.length})`,
                    `Final Mastery — Mastered (${masteredReviews.length})`
                  )}
                </span>
              </h3>
              <div className="space-y-2">
                {masteredReviews.map(({ topic }) => {
                  const localizedTopic = getLocalizedTopic(topic, lang);
                  return (
                    <div
                      key={topic.id}
                      className="rounded-2xl bg-emerald-500/10 border border-emerald-400/30 px-4 py-3 flex items-center justify-between gap-2"
                    >
                      <span className="text-sm font-bold text-emerald-900 dark:text-emerald-200">
                        {localizedTopic.title}
                      </span>
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-700 dark:text-emerald-300">
                        {t('يوم 21 ✓', 'Day 21 ✓')}
                      </span>
                    </div>
                  );
                })}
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
                {t('قائمة «خلي بالك» نظيفة تماماً!', 'Your "Watch Out" list is completely clear!')}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-6">
                {t(
                  'أي نقطة أو سؤال محتاج تركيز إضافي أثناء المذاكرة هيتحفظ هنا بهدوء عشان تراجعه وتتقنه قبل الاستقبال.',
                  'Any tricky clinical question you miss during study is saved quietly here so you can master it before your ER shift.'
                )}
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

      <Suspense fallback={null}>
        {activeSession && (
          <ReviewSessionModal session={activeSession} onClose={() => setActiveSession(null)} />
        )}
      </Suspense>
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
  onResolve,
  onSelectTerm,
}) => {
  const { lang, isEn, t } = useLanguage();
  const [picked, setPicked] = useState<number | null>(null);
  const [showDeep, setShowDeep] = useState(false);

  const localizedTitle = getLocalizedTopicTitle(mistake.topicId, mistake.topicTitle, lang);
  const question = getLocalizedQuestion(mistake.topicId, mistake.question, lang);

  const handlePick = (idx: number) => {
    if (picked !== null) return;
    setPicked(idx);
    if (idx === question.correctIndex) {
      soundEngine.play('correct');
    } else {
      soundEngine.play('wrong');
    }
  };

  return (
    <div className="ios-card-quiet p-4 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-800 dark:text-amber-300">
          {localizedTitle}
        </span>
        <span className="text-[10px] text-slate-400">
          {t(`محاولات سابقة: ${mistake.attempts}`, `Past attempts: ${mistake.attempts}`)}
        </span>
      </div>

      <p className="text-sm font-semibold text-slate-900 dark:text-white leading-7">
        <MedicalText text={question.stem} onSelectTerm={onSelectTerm} />
      </p>

      <div className="space-y-2">
        {question.options.map((opt, idx) => {
          const answered = picked !== null;
          const isCorrect = idx === question.correctIndex;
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
              className={`w-full rounded-xl border px-3 py-2.5 text-xs leading-6 flex items-center gap-2 transition ${
                isEn ? 'text-left' : 'text-right'
              } ${answered ? 'cursor-default' : 'cursor-pointer'} ${cls}`}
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
            <MedicalText text={question.explanation} onSelectTerm={onSelectTerm} />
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
                <span>{t('فهمني أكتر', 'Explain Deeper')}</span>
              </button>
            )}
            {picked === question.correctIndex ? (
              <button
                type="button"
                data-sound="soft-tap"
                onClick={onResolve}
                className="flex-1 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold"
              >
                {t('اتقنتها — احذف من «خلي بالك» ✓', 'Mastered — Clear from List ✓')}
              </button>
            ) : (
              <button
                type="button"
                data-sound="soft-tap"
                onClick={() => setPicked(null)}
                className="flex-1 py-2 rounded-xl bg-amber-500/20 text-amber-800 dark:text-amber-200 text-xs font-bold"
              >
                {t('جرّب تاني', 'Try Again')}
              </button>
            )}
          </div>

          {showDeep && (
            <div className="rounded-xl bg-sky-50 dark:bg-sky-950/40 border border-sky-200/70 dark:border-sky-800/50 p-3 text-xs text-slate-700 dark:text-slate-200 leading-6">
              <MedicalText text={question.deepExplanation} onSelectTerm={onSelectTerm} />
            </div>
          )}
        </div>
      )}
    </div>
  );
};
