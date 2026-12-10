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
  const [elapsedMs, setElapsedMs] = useState(0);

  useEffect(() => {
    if (!showWelcomeSplash) {
      setElapsedMs(0);
      return;
    }

    setElapsedMs(0);
    const start = Date.now();
    const interval = window.setInterval(() => {
      const diff = Date.now() - start;
      if (diff >= SPLASH_DURATION_MS) {
        window.clearInterval(interval);
        setElapsedMs(SPLASH_DURATION_MS);
        closeWelcomeSplash();
      } else {
        setElapsedMs(diff);
      }
    }, 50);

    return () => window.clearInterval(interval);
  }, [showWelcomeSplash, msgIndex, closeWelcomeSplash]);

  if (!showWelcomeSplash) return null;

  const remainingSeconds = Math.max(
    1,
    Math.ceil((SPLASH_DURATION_MS - elapsedMs) / 1000)
  );
  const progressPct = Math.min(100, (elapsedMs / SPLASH_DURATION_MS) * 100);

  return createPortal(
    <div
      onClick={closeWelcomeSplash}
      role="dialog"
      aria-modal="true"
      aria-label="رسالة طمأنينة"
      className="fixed inset-0 z-[70] bg-[#040c18]/86 backdrop-blur-2xl lg-backdrop flex items-center justify-center p-5 animate-fade-in"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-sm rounded-[34px] bg-gradient-to-b from-[#0d243b]/90 via-[#091a2e]/92 to-[#061221]/95 backdrop-blur-2xl border border-teal-200/30 shadow-[inset_0_1.5px_0_rgba(255,255,255,0.28),0_26px_60px_-14px_rgba(0,0,0,0.75)] p-6 text-center space-y-5 overflow-hidden animate-glass-pop"
      >
        {/* Top smooth 5-second countdown progress track */}
        <div className="absolute top-0 inset-x-0 h-1 bg-white/10">
          <div
            style={{ width: `${100 - progressPct}%` }}
            className="h-full bg-gradient-to-l from-teal-300 via-cyan-300 to-emerald-300 transition-[width] duration-75"
          />
        </div>

        {/* Calm Teal Heart Halo */}
        <div className="relative mx-auto w-20 h-20 flex items-center justify-center pt-1">
          <span className="absolute inset-0 rounded-full bg-teal-400/20 animate-pulse" />
          <div className="relative w-16 h-16 rounded-3xl bg-gradient-to-br from-teal-500/25 to-cyan-500/25 border border-teal-300/40 flex items-center justify-center text-teal-200 shadow-lg shadow-teal-950/50">
            <Heart className="w-8 h-8 text-teal-200" />
          </div>
        </div>

        {/* Brand & Title */}
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold px-3 py-1 rounded-full bg-teal-400/15 text-teal-200 border border-teal-300/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>اطمئن — ليطمئن قلبك</span>
          </div>
        </div>

        {/* Warm Reassurance Message */}
        <p className="text-base font-medium text-white leading-8 px-1">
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
                className="w-full rounded-full bg-teal-400 text-slate-950 font-extrabold shadow-lg shadow-teal-950/40"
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
                className="w-full rounded-full text-teal-100 text-xs font-semibold"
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
                className="w-full py-3.5 rounded-full bg-gradient-to-l from-teal-400 to-cyan-400 hover:from-teal-300 hover:to-cyan-300 text-slate-950 font-extrabold text-sm shadow-lg shadow-teal-950/40 active:scale-[0.98] transition"
              >
                ابدأ الآن ({remainingSeconds})
              </button>

              <button
                type="button"
                data-sound="soft-tap"
                onClick={() => setMsgIndex((i) => (i + 1) % MOTIVATIONAL_MESSAGES.length)}
                className="w-full py-2.5 rounded-full bg-white/10 hover:bg-white/15 text-teal-100 text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition active:scale-[0.98]"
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
