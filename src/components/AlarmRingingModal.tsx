import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { BellOff, BellRing, Clock, Sparkles } from 'lucide-react';
import { useLanguage } from '../i18n';

interface AlarmRingingModalProps {
  open: boolean;
  alarmTime: string;
  onStopAndStudy: () => void;
  onSnooze: () => void;
}

export const AlarmRingingModal: React.FC<AlarmRingingModalProps> = ({
  open,
  alarmTime,
  onStopAndStudy,
  onSnooze,
}) => {
  const { t } = useLanguage();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onSnooze();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onSnooze]);

  if (!open) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[60] bg-slate-900/30 dark:bg-[#040c18]/90 backdrop-blur-md lg-backdrop flex items-center justify-center p-5 animate-fade-in"
      role="alertdialog"
      aria-modal="true"
      aria-label={t('منبه المذاكرة اليومي', 'Daily Study Alarm')}
    >
      <div className="w-full max-w-sm max-h-[90dvh] overflow-y-auto rounded-[34px] bg-white/96 dark:bg-gradient-to-b dark:from-[#0d223d]/96 dark:to-[#081527]/98 border border-teal-200/80 dark:border-cyan-200/30 shadow-[0_24px_56px_-16px_rgba(15,23,42,0.22)] dark:shadow-[inset_0_1.5px_0_rgba(255,255,255,0.26),0_26px_60px_-14px_rgba(0,0,0,0.8)] p-6 text-center space-y-6 animate-glass-pop">
        {/* Pulsing Loud Alarm Icon */}
        <div className="relative mx-auto w-24 h-24 flex items-center justify-center">
          <span className="absolute inset-0 rounded-full bg-teal-400/25 animate-ping" />
          <span className="absolute inset-2 rounded-full bg-cyan-400/20 animate-pulse" />
          <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-teal-500 to-cyan-600 text-white flex items-center justify-center shadow-lg shadow-cyan-900/25 dark:shadow-cyan-900/40">
            <BellRing className="w-10 h-10 animate-bounce" />
          </div>
        </div>

        <div className="space-y-2">
          <div
            dir="ltr"
            className="text-4xl font-bold tracking-wider text-slate-900 dark:text-white tabular-nums"
          >
            {alarmTime}
          </div>
          <h2 className="text-xl font-bold text-teal-700 dark:text-teal-200 flex items-center justify-center gap-1.5">
            <Sparkles className="w-5 h-5 text-cyan-600 dark:text-cyan-300" />
            <span>{t('حان وقت جرعة اِطْمَئِنّ!', 'Time for Your Etmaen Dose!')}</span>
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-6">
            {t(
              'ليطمئن قلبك — 10 دقائق هادئة تثبّت بها أهم حالات الاستقبال اليوم.',
              'Stay calm and steady — 10 focused minutes to lock in today’s key ER cases.'
            )}
          </p>
        </div>

        <div className="space-y-3 pt-1">
          <button
            type="button"
            onClick={onStopAndStudy}
            className="w-full py-4 rounded-2xl bg-gradient-to-l from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 dark:from-teal-500 dark:to-cyan-500 text-white dark:text-slate-950 font-extrabold text-sm shadow-lg shadow-cyan-900/20 dark:shadow-cyan-900/30 flex items-center justify-center gap-2 active:scale-[0.98] transition"
          >
            <BellOff className="w-5 h-5" />
            <span>{t('إيقاف المنبه وبدء الجرعة', 'Stop Alarm & Start Dose')}</span>
          </button>

          <button
            type="button"
            onClick={onSnooze}
            className="w-full py-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200/80 dark:bg-white/10 dark:hover:bg-white/15 text-slate-700 dark:text-slate-100 border border-slate-200/80 dark:border-white/15 font-semibold text-xs flex items-center justify-center gap-2 active:scale-[0.98] transition"
          >
            <Clock className="w-4 h-4 text-teal-600 dark:text-cyan-300" />
            <span>{t('غفوة 5 دقائق', 'Snooze 5 Minutes')}</span>
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};
