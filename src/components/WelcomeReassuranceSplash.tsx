import React, { useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { Heart, Sparkles } from 'lucide-react';
import { MOTIVATIONAL_MESSAGES } from '../data/motivationalMessages';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../i18n';
import { MOTIVATIONAL_MESSAGES_EN } from '../i18n/translations';
import { GlassButton } from '@/components/liquid-glass';

function getDailyReassuranceIndex(): number {
  const now = new Date();
  const daySeed = now.getFullYear() * 372 + now.getMonth() * 31 + now.getDate();
  return daySeed % MOTIVATIONAL_MESSAGES.length;
}

export const WelcomeReassuranceSplash: React.FC = () => {
  const { prefs, showWelcomeSplash, closeWelcomeSplash } = useApp();
  const { isEn, t } = useLanguage();
  const liquidEnabled = prefs.liquidGlass !== false;

  const dailyMessage = useMemo(() => {
    const idx = getDailyReassuranceIndex();
    return isEn ? MOTIVATIONAL_MESSAGES_EN[idx] || MOTIVATIONAL_MESSAGES[idx] : MOTIVATIONAL_MESSAGES[idx];
  }, [showWelcomeSplash, isEn]);

  useEffect(() => {
    if (!showWelcomeSplash) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeWelcomeSplash();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showWelcomeSplash, closeWelcomeSplash]);

  if (!showWelcomeSplash) return null;

  return createPortal(
    <div
      onClick={closeWelcomeSplash}
      role="dialog"
      aria-modal="true"
      aria-label={t('رسالة طمأنينة', 'Daily Reassurance Message')}
      className="fixed inset-0 z-[70] bg-slate-900/30 dark:bg-[#040c18]/86 backdrop-blur-md lg-backdrop flex items-center justify-center p-5 animate-fade-in"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-sm rounded-[34px] bg-white/96 dark:bg-gradient-to-b dark:from-[#0d243b]/95 dark:via-[#091a2e]/96 dark:to-[#061221]/98 border border-teal-200/80 dark:border-teal-200/30 shadow-[0_24px_56px_-16px_rgba(15,23,42,0.18)] dark:shadow-[inset_0_1.5px_0_rgba(255,255,255,0.28),0_26px_60px_-14px_rgba(0,0,0,0.75)] p-6 text-center space-y-5 overflow-hidden animate-glass-pop will-change-transform"
      >
        {/* Calm Teal Heart Halo */}
        <div className="relative mx-auto w-20 h-20 flex items-center justify-center pt-1">
          <span className="absolute inset-0 rounded-full bg-teal-400/20 animate-pulse" />
          <div className="relative w-16 h-16 rounded-3xl bg-gradient-to-br from-teal-50 to-cyan-50 dark:from-teal-500/25 dark:to-cyan-500/25 border border-teal-200 dark:border-teal-300/40 flex items-center justify-center text-teal-600 dark:text-teal-200 shadow-sm dark:shadow-lg dark:shadow-teal-950/50">
            <Heart className="w-8 h-8 text-teal-600 dark:text-teal-200" />
          </div>
        </div>

        {/* Brand & Title */}
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold px-3 py-1 rounded-full bg-teal-50 dark:bg-teal-400/15 text-teal-700 dark:text-teal-200 border border-teal-200/80 dark:border-teal-300/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t('رسالة اليوم — ليطمئن قلبك', 'Daily Note — Stay Calm & Confident')}</span>
          </div>
        </div>

        {/* Daily Calm Reassurance Message (1 message per day, no auto-timer) */}
        <p className="text-base font-medium text-slate-800 dark:text-white leading-8 px-1">
          {dailyMessage}
        </p>

        {/* Single Clear Dismiss CTA */}
        <div className="pt-1">
          {liquidEnabled ? (
            <GlassButton
              material="tinted"
              size="lg"
              data-sound="soft-tap"
              onClick={closeWelcomeSplash}
              className="w-full rounded-full bg-teal-600 dark:bg-teal-400 text-white dark:text-slate-950 font-extrabold shadow-md shadow-teal-900/15 dark:shadow-teal-950/40"
            >
              {t('ابدأ الآن', 'Get Started')}
            </GlassButton>
          ) : (
            <button
              type="button"
              data-sound="soft-tap"
              onClick={closeWelcomeSplash}
              className="w-full py-3.5 rounded-full bg-gradient-to-l from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 dark:from-teal-400 dark:to-cyan-400 text-white dark:text-slate-950 font-extrabold text-sm shadow-md shadow-teal-900/15 dark:shadow-teal-950/40 active:scale-[0.98] transition"
            >
              {t('ابدأ الآن', 'Get Started')}
            </button>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};
