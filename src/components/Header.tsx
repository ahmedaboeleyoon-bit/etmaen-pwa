import React from 'react';
import { Heart, HeartPulse, Moon, Sun, Volume2, VolumeX, WifiOff } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ROTATIONS } from '../types';

export const Header: React.FC = () => {
  const { prefs, toggleSound, toggleTheme, syncStatus, openWelcomeSplash } = useApp();
  const activeRotation = ROTATIONS.find((r) => r.id === prefs.currentRotation) || ROTATIONS[0];

  return (
    <header className="relative z-20 safe-top px-4 pt-3 pb-3">
      <div className="max-w-md mx-auto flex items-center justify-between gap-2">
        {/* Clean Minimal Brand Header */}
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-cyan-500 via-sky-600 to-slate-900 shadow-sm shadow-cyan-900/25 flex items-center justify-center text-white border border-white/20 shrink-0">
            <HeartPulse className="w-[18px] h-[18px] text-cyan-100" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white leading-none">
                اطمئن
              </h1>
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-cyan-500/10 dark:bg-cyan-400/10 text-cyan-700 dark:text-cyan-300">
                {activeRotation.shortLabel}
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 flex items-center gap-1.5">
              <span>ليطمئن قلبك</span>
              {syncStatus === 'offline' && (
                <span className="inline-flex items-center gap-0.5 text-[10px] text-amber-600 dark:text-amber-400">
                  • <WifiOff className="w-2.5 h-2.5" /> أوفلاين
                </span>
              )}
            </p>
          </div>
        </div>

        {/* Minimal Reassurance Heart, Mute & Theme Controls */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            data-sound="soft-tap"
            onClick={openWelcomeSplash}
            aria-label="رسالة طمأنينة"
            title="رسالة طمأنينة"
            className="w-9 h-9 rounded-full bg-white/70 dark:bg-slate-800/60 backdrop-blur-xl border border-white/70 dark:border-slate-700/50 text-teal-600 dark:text-teal-300 flex items-center justify-center transition active:scale-95"
          >
            <Heart className="w-4 h-4" />
          </button>

          <button
            type="button"
            data-sound="soft-tap"
            onClick={toggleSound}
            aria-label={prefs.soundEnabled ? 'كتم الصوت' : 'تشغيل الصوت'}
            title={prefs.soundEnabled ? 'كتم الصوت' : 'تشغيل الصوت'}
            className={`w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-xl border transition active:scale-95 ${
              prefs.soundEnabled
                ? 'bg-white/70 dark:bg-slate-800/60 border-white/70 dark:border-slate-700/50 text-cyan-700 dark:text-cyan-300'
                : 'bg-slate-200/60 dark:bg-slate-800/40 border-transparent text-slate-400 dark:text-slate-500'
            }`}
          >
            {prefs.soundEnabled ? (
              <Volume2 className="w-4 h-4" />
            ) : (
              <VolumeX className="w-4 h-4" />
            )}
          </button>

          <button
            type="button"
            data-sound="soft-tap"
            onClick={toggleTheme}
            aria-label={prefs.theme === 'dark' ? 'الوضع النهاري' : 'الوضع الليلي'}
            title={prefs.theme === 'dark' ? 'الوضع النهاري' : 'الوضع الليلي'}
            className="w-9 h-9 rounded-full bg-white/70 dark:bg-slate-800/60 backdrop-blur-xl border border-white/70 dark:border-slate-700/50 text-slate-700 dark:text-amber-300 flex items-center justify-center transition active:scale-95"
          >
            {prefs.theme === 'dark' ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
