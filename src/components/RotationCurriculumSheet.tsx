import React, { useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { BookOpen, CheckCircle2, ChevronLeft, ChevronRight, Layers, Lock, Sparkles, X } from 'lucide-react';
import type { RotationMeta, Topic } from '../types';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../i18n';
import { getLocalizedRotationName, getLocalizedTopic } from '../lib/localizedContent';

interface RotationCurriculumSheetProps {
  open: boolean;
  onClose: () => void;
  rotationMeta: RotationMeta;
  topics: Topic[];
  todayDoseTopicId: string;
  completedTopicIds: string[];
  isPremiumUnlocked: boolean;
  onSelectTopic: (topic: Topic) => void;
  onLockedTap: () => void;
}

interface StageGroup {
  stageNumber: number;
  stageTitle: string;
  items: Topic[];
}

export const RotationCurriculumSheet: React.FC<RotationCurriculumSheetProps> = ({
  open,
  onClose,
  rotationMeta,
  topics,
  todayDoseTopicId,
  completedTopicIds,
  isPremiumUnlocked,
  onSelectTopic,
  onLockedTap,
}) => {
  const { registerModalOpen } = useApp();
  const { lang, isEn, dir, t } = useLanguage();
  const rotationLabel = getLocalizedRotationName(rotationMeta.id, lang, 'full');

  useEffect(() => {
    if (!open) return;
    return registerModalOpen();
  }, [open, registerModalOpen]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const { stageGroups, extraTopics, completedCount } = useMemo(() => {
    const groupsMap = new Map<number, StageGroup>();
    const extras: Topic[] = [];
    let done = 0;

    for (const rawTopic of topics) {
      const topic = getLocalizedTopic(rawTopic, lang);
      if (completedTopicIds.includes(topic.id)) done += 1;
      if (typeof topic.dayNumber === 'number') {
        const sNum = topic.stageNumber ?? 1;
        const sTitle = topic.stageTitle || (isEn ? `Stage ${sNum}` : `المرحلة ${sNum}`);
        const existing = groupsMap.get(sNum);
        if (existing) {
          existing.items.push(topic);
        } else {
          groupsMap.set(sNum, { stageNumber: sNum, stageTitle: sTitle, items: [topic] });
        }
      } else {
        extras.push(topic);
      }
    }

    const sortedGroups = Array.from(groupsMap.values()).sort(
      (a, b) => a.stageNumber - b.stageNumber
    );
    for (const g of sortedGroups) {
      g.items.sort((a, b) => (a.dayNumber ?? 999) - (b.dayNumber ?? 999));
    }

    return {
      stageGroups: sortedGroups,
      extraTopics: extras,
      completedCount: done,
    };
  }, [topics, completedTopicIds, lang, isEn]);

  if (!open) return null;

  const pct = Math.round((completedCount / Math.max(1, topics.length)) * 100);
  const ForwardChevron = isEn ? ChevronRight : ChevronLeft;

  return createPortal(
    <div
      dir={dir}
      className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-md lg-backdrop flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={t(`خريطة منهج ${rotationLabel}`, `${rotationLabel} Curriculum Map`)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md max-h-[88dvh] flex flex-col rounded-t-[34px] sm:rounded-[34px] lg-sheet overflow-hidden animate-sheet-up"
      >
        {/* Header */}
        <div className="px-5 pt-2.5 pb-3.5 border-b border-slate-200/70 dark:border-slate-800 bg-white/92 dark:bg-[#0b182e]/92 backdrop-blur-md shrink-0">
          <div className="w-11 h-1.5 rounded-full bg-slate-300/90 dark:bg-slate-600/80 mx-auto mb-2.5" />
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-[11px] font-bold text-amber-600 dark:text-amber-300 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>
                  {t(`خريطة منهج راوند ${rotationLabel}`, `${rotationLabel} Rotation Curriculum`)}
                </span>
              </div>
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white truncate mt-0.5">
                {t('اختر أي يوم لمذاكرته فوراً في الشفت', 'Pick any day to study immediately on shift')}
              </h2>
            </div>

            <button
              type="button"
              data-sound="soft-tap"
              onClick={onClose}
              aria-label={t('إغلاق', 'Close')}
              className="w-10 h-10 rounded-full lg-orb-btn flex items-center justify-center text-slate-600 dark:text-slate-200 shrink-0"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Progress bar */}
          <div className="mt-3 space-y-1">
            <div className="flex items-center justify-between text-[11px] font-bold text-slate-600 dark:text-slate-300 tabular-nums">
              <span>{t('إنجازك في الراوند', 'Rotation progress')}</span>
              <span>
                {completedCount} / {topics.length} ({pct}%)
              </span>
            </div>
            <div className="h-2 rounded-full bg-slate-200/85 dark:bg-slate-800 overflow-hidden">
              <div
                style={{ width: `${pct}%` }}
                className={`h-full rounded-full ${
                  isEn ? 'bg-gradient-to-r' : 'bg-gradient-to-l'
                } from-amber-500 to-cyan-500 transition-[width] duration-300 ease-out`}
              />
            </div>
          </div>
        </div>

        {/* Scrollable Stages List */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-5 safe-bottom">
          {stageGroups.map((group) => {
            const firstDay = group.items[0]?.dayNumber;
            const lastDay = group.items[group.items.length - 1]?.dayNumber;
            const rangeText =
              firstDay && lastDay
                ? firstDay === lastDay
                  ? t(`اليوم ${firstDay}`, `Day ${firstDay}`)
                  : t(`أيام ${firstDay} – ${lastDay}`, `Days ${firstDay} – ${lastDay}`)
                : t(`${group.items.length} مواضيع`, `${group.items.length} topics`);

            return (
              <section key={group.stageNumber} className="space-y-2">
                <div className="flex items-center justify-between gap-2 px-1">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className="px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-400/30 text-[10px] font-extrabold shrink-0">
                      {t(`المرحلة ${group.stageNumber}`, `Stage ${group.stageNumber}`)}
                    </span>
                    <h3 className="text-xs font-extrabold text-slate-800 dark:text-slate-100 truncate">
                      {group.stageTitle}
                    </h3>
                  </div>
                  <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 shrink-0 tabular-nums">
                    {rangeText}
                  </span>
                </div>

                <div className="space-y-2">
                  {group.items.map((topic) => {
                    const isDone = completedTopicIds.includes(topic.id);
                    const isToday = topic.id === todayDoseTopicId;

                    return (
                      <button
                        key={topic.id}
                        type="button"
                        data-sound="card-nav"
                        onClick={() => {
                          onClose();
                          if (!isPremiumUnlocked) {
                            onLockedTap();
                          } else {
                            onSelectTopic(topic);
                          }
                        }}
                        className={`w-full rounded-2xl p-3 border transition-[transform,opacity] duration-150 ease-out active:scale-[0.985] flex items-center gap-3 ${
                          isEn ? 'text-left' : 'text-right'
                        } ${
                          isToday
                            ? 'bg-cyan-500/12 dark:bg-cyan-500/15 border-cyan-400/50'
                            : isDone
                              ? 'bg-emerald-500/8 dark:bg-emerald-500/10 border-emerald-400/30'
                              : 'bg-white/75 dark:bg-slate-900/65 border-slate-200/75 dark:border-slate-800 hover:border-cyan-400/45'
                        }`}
                      >
                        <div
                          className={`w-10 h-10 rounded-xl flex flex-col items-center justify-center shrink-0 font-extrabold tabular-nums ${
                            isDone
                              ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                              : isToday
                                ? 'bg-cyan-500/20 text-cyan-700 dark:text-cyan-300'
                                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200'
                          }`}
                        >
                          {isDone ? (
                            <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                          ) : (
                            <>
                              <span className="text-[9px] leading-none opacity-75">
                                {t('يوم', 'Day')}
                              </span>
                              <span className="text-sm leading-tight">{topic.dayNumber}</span>
                            </>
                          )}
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="text-xs font-extrabold text-slate-900 dark:text-white leading-snug">
                              {topic.title}
                            </span>
                            {isToday && (
                              <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-cyan-500 text-white text-[9px] font-extrabold shrink-0">
                                <Sparkles className="w-2.5 h-2.5" aria-hidden="true" />
                                <span>{t('جرعة اليوم', "Today's Dose")}</span>
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                            {topic.summary}
                          </p>
                        </div>

                        {!isPremiumUnlocked ? (
                          <Lock className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                        ) : (
                          <ForwardChevron
                            className="w-4 h-4 text-slate-400 shrink-0"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </section>
            );
          })}

          {extraTopics.length > 0 && (
            <section className="space-y-2 pt-1">
              <div className="flex items-center justify-between gap-2 px-1">
                <h3 className="text-xs font-extrabold text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-violet-500" aria-hidden="true" />
                  <span>{t('مواضيع أساسية إضافية في الراوند', 'Additional Core Rotation Topics')}</span>
                </h3>
                <span className="text-[10.5px] font-bold text-slate-600 dark:text-slate-400 tabular-nums">
                  {extraTopics.length}
                </span>
              </div>

              <div className="space-y-2">
                {extraTopics.map((topic) => {
                  const isDone = completedTopicIds.includes(topic.id);
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      data-sound="card-nav"
                      onClick={() => {
                        onClose();
                        if (!isPremiumUnlocked) {
                          onLockedTap();
                        } else {
                          onSelectTopic(topic);
                        }
                      }}
                      className={`w-full rounded-2xl p-3 border bg-white/70 dark:bg-slate-900/60 border-slate-200/75 dark:border-slate-800 hover:border-violet-400/45 transition-[transform,opacity] duration-150 ease-out active:scale-[0.985] flex items-center gap-3 ${
                        isEn ? 'text-left' : 'text-right'
                      }`}
                    >
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                          isDone
                            ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-300'
                            : 'bg-violet-500/15 text-violet-600 dark:text-violet-300'
                        }`}
                      >
                        {isDone ? (
                          <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                        ) : (
                          <BookOpen className="w-4 h-4" aria-hidden="true" />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-extrabold text-slate-900 dark:text-white leading-snug">
                          {topic.title}
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                          {topic.summary}
                        </p>
                      </div>
                      {!isPremiumUnlocked ? (
                        <Lock className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                      ) : (
                        <ForwardChevron className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};
