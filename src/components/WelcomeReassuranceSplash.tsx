import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Heart, RefreshCw, Sparkles } from 'lucide-react';
import { MOTIVATIONAL_MESSAGES } from '../data/motivationalMessages';
import { useApp } from '../context/AppContext';
import { GlassButton } from '@/components/liquid-glass';

const SPLASH_DURATION_MS = 5000;

export const WelcomeReassuranceSplash: React.FC = () => {
  const { prefs, showWelcomeSplash, closeWelcomeSplash } = useApp();
  const liquidEnabled = prefs.liquidGlass !== false;
  const [msgIndex, setMsgIndex] = useState(
    () => Math.floor(Date.now() / (24 * 60 * 60 * 1000)) % MOTIVATIONAL_MESSAGES.length
  );
  const [remainingSeconds, setRemainingSeconds] = useState(5);

  useEffect(() => {
    if (!showWelcomeSplash) {
      setRemainingSeconds(5);
      return;
    }

    setRemainingSeconds(5);
    let left = 5;
    const interval = window.setInterval(() => {
      left -= 1;
      if (left <= 0) {
        window.clearInterval(interval);
        closeWelcomeSplash();
      } else {
        setRemainingSeconds(left);
      }
    }, 1000);

    return () => window.clearInterval(interval);
  }, [showWelcomeSplash, msgIndex, closeWelcomeSplash]);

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
      aria-label="رسالة طمأنينة"
      className="fixed inset-0 z-[70] bg-slate-900/28 dark:bg-[#040c18]/86 backdrop-blur-md lg-backdrop flex items-center justify-center p-5 animate-fade-in"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-sm rounded-[34px] bg-white/96 dark:bg-gradient-to-b dark:from-[#0d243b]/95 dark:via-[#091a2e]/96 dark:to-[#061221]/98 border border-teal-200/80 dark:border-teal-200/30 shadow-[0_24px_56px_-16px_rgba(15,23,42,0.18)] dark:shadow-[inset_0_1.5px_0_rgba(255,255,255,0.28),0_26px_60px_-14px_rgba(0,0,0,0.75)] p-6 text-center space-y-5 overflow-hidden animate-glass-pop will-change-transform"
      >
        {/* Top smooth GPU-composited 5-second countdown progress track */}
        <div className="absolute top-0 inset-x-0 h-1 bg-slate-200/80 dark:bg-white/10">
          <div
            key={msgIndex}
            style={{ animation: `splash-drain ${SPLASH_DURATION_MS}ms linear forwards` }}
            className="h-full origin-right bg-gradient-to-l from-teal-500 via-cyan-500 to-emerald-500 dark:from-teal-300 dark:via-cyan-300 dark:to-emerald-300 will-change-transform"
          />
        </div>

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
            <span>اطمئن — ليطمئن قلبك</span>
          </div>
        </div>

        {/* Warm Reassurance Message */}
        <p className="text-base font-medium text-slate-800 dark:text-white leading-8 px-1">
          {MOTIVATIONAL_MESSAGES[msgIndex]}
        </p>

        {/* Controls */}
        <div className="space-y-2.5 pt-1">
          {liquidEnabled ? (
            <>
              <GlassButton
                material="tinted"
                size="lg"
                data-sound="soft-tap"
                onClick={closeWelcomeSplash}
                className="w-full rounded-full bg-teal-600 dark:bg-teal-400 text-white dark:text-slate-950 font-extrabold shadow-md shadow-teal-900/15 dark:shadow-teal-950/40"
              >
                ابدأ الآن ({remainingSeconds})
              </GlassButton>

              <GlassButton
                material="clear"
                size="md"
                icon={<RefreshCw aria-hidden="true" />}
                iconPosition="start"
                data-sound="soft-tap"
                onClick={() => setMsgIndex((i) => (i + 1) % MOTIVATIONAL_MESSAGES.length)}
                className="w-full rounded-full text-teal-700 dark:text-teal-100 text-xs font-semibold"
              >
                رسالة طمأنينة أخرى
              </GlassButton>
            </>
          ) : (
            <>
              <button
                type="button"
                data-sound="soft-tap"
                onClick={closeWelcomeSplash}
                className="w-full py-3.5 rounded-full bg-gradient-to-l from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 dark:from-teal-400 dark:to-cyan-400 text-white dark:text-slate-950 font-extrabold text-sm shadow-md shadow-teal-900/15 dark:shadow-teal-950/40 active:scale-[0.98] transition"
              >
                ابدأ الآن ({remainingSeconds})
              </button>

              <button
                type="button"
                data-sound="soft-tap"
                onClick={() => setMsgIndex((i) => (i + 1) % MOTIVATIONAL_MESSAGES.length)}
                className="w-full py-2.5 rounded-full bg-teal-50 hover:bg-teal-100/80 dark:bg-white/10 dark:hover:bg-white/15 text-teal-700 dark:text-teal-100 text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition active:scale-[0.98]"
              >
                <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>رسالة طمأنينة أخرى</span>
              </button>
            </>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};
