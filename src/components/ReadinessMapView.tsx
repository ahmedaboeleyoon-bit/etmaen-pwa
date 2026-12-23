import React, { useMemo } from 'react';
import { Award, CheckCircle2, ClipboardCheck, Layers, Lock, MessageSquareHeart, Stethoscope } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../i18n';
import { getLocalizedRotationName } from '../lib/localizedContent';
import { ROTATIONS, type RotationId } from '../types';
import { PROCEDURES_DATA } from '../data/proceduresData';
import { RX_TEMPLATES } from '../data/rxTemplates';
import { GlassCard } from '@/components/liquid-glass';

const ROTATION_GRADIENTS: Record<RotationId, string> = {
  emergency: 'from-rose-500 to-orange-500',
  internal: 'from-cyan-500 to-sky-500',
  pediatrics: 'from-amber-500 to-yellow-500',
  surgery: 'from-indigo-500 to-violet-500',
  obgyn: 'from-fuchsia-500 to-pink-500',
};

export const ReadinessMapView: React.FC = () => {
  const {
    topics,
    completedDoseTopicIds,
    srsList,
    mistakes,
    completedProcedureIds,
    prefs,
    setRotation,
    setActiveTab,
  } = useApp();
  const { lang, isEn, t } = useLanguage();

  const stats = useMemo(() => {
    const srsByTopic = new Map(srsList.map((s) => [s.topicId, s]));
    const unresolvedMistakesByTopic = new Set(
      mistakes.filter((m) => !m.resolved).map((m) => m.topicId)
    );

    const perRotation = ROTATIONS.map((rot) => {
      const rotTopics = topics.filter((t) => t.rotation === rot.id);
      const rotProcs = PROCEDURES_DATA.filter((p) => p.rotation === rot.id);
      const rotRxCount = RX_TEMPLATES.filter((r) => r.rotation === rot.id).length;

      // Calculate topic mastery score out of 100 per topic:
      // foundation dose = 40 pts, each SRS stage above 1 = +15 pts (stage 5 mastered = 100 pts)
      let earnedPoints = 0;
      const totalPossiblePoints = Math.max(1, rotTopics.length * 100 + rotProcs.length * 60);

      let completedTopicsCount = 0;
      for (const t of rotTopics) {
        const srs = srsByTopic.get(t.id);
        const doneDose = completedDoseTopicIds.includes(t.id);
        let topicScore = 0;
        if (doneDose || srs) {
          completedTopicsCount += 1;
          topicScore = 40;
          if (srs) {
            topicScore = Math.min(100, 40 + Math.max(0, srs.stage - 1) * 15);
            if (srs.mastered) topicScore = 100;
          }
          if (unresolvedMistakesByTopic.has(t.id)) {
            topicScore = Math.max(20, topicScore - 10);
          }
        }
        earnedPoints += topicScore;
      }

      for (const p of rotProcs) {
        if (completedProcedureIds.includes(p.id)) {
          earnedPoints += 60;
        }
      }

      const pct = Math.min(100, Math.round((earnedPoints / totalPossiblePoints) * 100));

      return {
        rot,
        pct,
        totalTopics: rotTopics.length,
        completedTopicsCount,
        totalProcs: rotProcs.length,
        doneProcs: rotProcs.filter((p) => completedProcedureIds.includes(p.id)).length,
        rxCount: rotRxCount,
      };
    });

    const procPct = Math.round(
      (completedProcedureIds.length / Math.max(1, PROCEDURES_DATA.length)) * 100
    );
    const avgRotPct =
      perRotation.reduce((acc, r) => acc + r.pct, 0) / Math.max(1, perRotation.length);
    const overallPct = Math.min(100, Math.round(avgRotPct * 0.78 + procPct * 0.22));

    return { perRotation, procPct, overallPct };
  }, [topics, completedDoseTopicIds, srsList, mistakes, completedProcedureIds]);

  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (stats.overallPct / 100) * circumference;
  const liquidEnabled = prefs.liquidGlass !== false;

  const gaugeInner = (
    <>
      <div className="relative w-24 h-24 shrink-0 flex items-center justify-center">
        <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="9"
            className="text-slate-200 dark:text-slate-800"
          />
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="url(#readinessGrad)"
            strokeWidth="9"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-[stroke-dashoffset] duration-500 ease-out"
          />
          <defs>
            <linearGradient id="readinessGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#7c3aed" />
              <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xl font-extrabold text-slate-900 dark:text-white leading-none tabular-nums">
            {stats.overallPct}%
          </span>
          <span className="text-[9px] font-semibold text-slate-400 mt-0.5">
            {t('جاهزية', 'Readiness')}
          </span>
        </div>
      </div>

      <div className="min-w-0 space-y-1">
        <div className="inline-flex items-center gap-1 text-[11px] font-bold text-violet-700 dark:text-violet-300">
          <Award className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{t('خريطة جاهزيتك للامتياز', 'Internship Readiness Map')}</span>
        </div>
        <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
          {stats.overallPct >= 75
            ? t('مستوى مطمئن وممتاز في الاستقبال!', 'Strong, confident ER readiness level!')
            : stats.overallPct >= 35
              ? t(
                  'ماشي بخطوات ثابتة — كل مراجعة بترفع جاهزيتك!',
                  'Steady progress — every review boosts your readiness!'
                )
              : t(
                  'بداية موفقة! ابدأ بجرعة النهاردة ومهارات الإيد',
                  "Great start! Begin with Today's Dose and Clinical Procedures"
                )}
        </h3>
        <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-5">
          {t(
            'تُحسب تلقائياً من الجرعات، مراحل SM-2، ومهارات الإيد.',
            'Calculated automatically from daily doses, SM-2 stages, and hands-on procedures.'
          )}
        </p>
      </div>
    </>
  );

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Overall Readiness Gauge Card (Official WebGL2 GlassCard) */}
      {liquidEnabled ? (
        <GlassCard blur={4} className="p-5 flex items-center gap-4">
          {gaugeInner}
        </GlassCard>
      ) : (
        <section className="ios-card p-5 flex items-center gap-4">{gaugeInner}</section>
      )}

      {/* Sub-Domain Summary Bars: Procedures + OSCE */}
      <div className="grid grid-cols-2 gap-2.5">
        <div className="ios-card-quiet p-3.5 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-slate-800 dark:text-slate-100">
            <span className="inline-flex items-center gap-1">
              <ClipboardCheck className="w-3.5 h-3.5 text-cyan-500" />
              <span>{t('مهارات الإيد', 'Procedures')}</span>
            </span>
            <span className="text-cyan-700 dark:text-cyan-300">{stats.procPct}%</span>
          </div>
          <div className="h-2 rounded-full bg-slate-200/80 dark:bg-slate-800 overflow-hidden">
            <div
              style={{ width: `${stats.procPct}%` }}
              className={`h-full rounded-full ${
                isEn ? 'bg-gradient-to-r' : 'bg-gradient-to-l'
              } from-cyan-500 to-sky-500 transition-[width] duration-300 ease-out`}
            />
          </div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400">
            {t(
              `${completedProcedureIds.length} من ${PROCEDURES_DATA.length} إجراءات`,
              `${completedProcedureIds.length} of ${PROCEDURES_DATA.length} procedures`
            )}
          </div>
        </div>

        <div className="ios-card-quiet p-3.5 space-y-2 opacity-75">
          <div className="flex items-center justify-between text-xs font-bold text-slate-800 dark:text-slate-100">
            <span className="inline-flex items-center gap-1">
              <MessageSquareHeart className="w-3.5 h-3.5 text-violet-500" />
              <span>{t('محاكي OSCE', 'OSCE Simulator')}</span>
            </span>
            <Lock className="w-3.5 h-3.5 text-amber-500 shrink-0" aria-hidden="true" />
          </div>
          <div className="h-2 rounded-full bg-slate-200/80 dark:bg-slate-800 overflow-hidden" />
          <div className="text-[10px] font-bold text-amber-700 dark:text-amber-300 inline-flex items-center gap-1">
            <span>{t('سيتوفر قريباً', 'Coming Soon')}</span>
          </div>
        </div>
      </div>

      {/* 5 Specialty Readiness Cards */}
      <div className="space-y-2.5">
        <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400 px-1">
          {t('الجاهزية حسب كل راوند:', 'Readiness by Rotation:')}
        </div>
        {stats.perRotation.map((item) => {
          const isCurrent = prefs.currentRotation === item.rot.id;
          const rotName = getLocalizedRotationName(item.rot.id, lang, 'full');
          return (
            <div
              key={item.rot.id}
              className={`ios-card-quiet p-4 space-y-2.5 ${
                isCurrent ? 'border-violet-400/50 dark:border-violet-400/40' : ''
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <Stethoscope className="w-4 h-4 text-cyan-500 shrink-0" />
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-slate-900 dark:text-white truncate">
                        {rotName}
                      </span>
                      {isCurrent && (
                        <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-violet-500/15 text-violet-700 dark:text-violet-300">
                          {t('راوندك الحالي', 'Current')}
                        </span>
                      )}
                    </div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 flex items-center gap-2">
                      <span>
                        {t('مواضيع:', 'Topics:')} {item.completedTopicsCount}/{item.totalTopics}
                      </span>
                      <span>·</span>
                      <span>
                        {t('مهارات:', 'Skills:')} {item.doneProcs}/{item.totalProcs}
                      </span>
                      <span>·</span>
                      <span>{t(`${item.rxCount} روشتة`, `${item.rxCount} Rx`)}</span>
                    </div>
                  </div>
                </div>

                <span className="text-sm font-extrabold text-slate-900 dark:text-white shrink-0">
                  {item.pct}%
                </span>
              </div>

              <div className="h-2 rounded-full bg-slate-200/80 dark:bg-slate-800 overflow-hidden">
                <div
                  style={{ width: `${Math.max(4, item.pct)}%` }}
                  className={`h-full rounded-full ${
                    isEn ? 'bg-gradient-to-r' : 'bg-gradient-to-l'
                  } ${ROTATION_GRADIENTS[item.rot.id]} transition-[width] duration-300 ease-out`}
                />
              </div>

              {!isCurrent && (
                <button
                  type="button"
                  data-sound="soft-tap"
                  onClick={() => {
                    setRotation(item.rot.id);
                    setActiveTab('today');
                  }}
                  className="text-[11px] font-bold text-cyan-700 dark:text-cyan-300 inline-flex items-center gap-1 hover:underline"
                >
                  <Layers className="w-3 h-3" />
                  <span>{t('حوّل لهذا الراوند وذاكر جرعته', 'Switch to this rotation & study')}</span>
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* Tip Footer */}
      <div className="rounded-2xl bg-emerald-500/10 border border-emerald-400/25 px-3.5 py-2.5 flex items-center gap-2 text-[11px] text-emerald-800 dark:text-emerald-200">
        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
        <span>
          {t(
            'كل موضوع تنهي مراجعته لليوم 21 (Mastered) يرفع نسبة جاهزية تخصصه إلى 100%!',
            'Mastering a topic through Day 21 pushes its specialty readiness toward 100%!'
          )}
        </span>
      </div>
    </div>
  );
};
