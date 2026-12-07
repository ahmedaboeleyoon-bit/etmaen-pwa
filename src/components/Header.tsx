import React from 'react';
import { HeartPulse, Moon, Sun, Volume2, VolumeX, WifiOff } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ROTATIONS } from '../types';

export const Header: React.FC = () => {
  const { prefs, toggleSound, toggleTheme, syncStatus } = useApp();
  const activeRotation = ROTATIONS.find((r) => r.id === prefs.currentRotation) || ROTATIONS[0];

  return (
    <header className="relative z-20 safe-top px-4 pt-3 pb-2">
      <div className="max-w-md mx-auto flex items-center justify-between gap-2">
        {/* Brand Emblem & Subtitle */}
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-[18px] bg-gradient-to-br from-cyan-500 via-sky-600 to-slate-900 shadow-md shadow-cyan-900/25 flex items-center justify-center text-white border border-white/25 shrink-0">
            <HeartPulse className="w-5 h-5 text-cyan-100" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white leading-none">
                اطمئن
              </h1>
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-cyan-500/15 dark:bg-cyan-400/15 text-cyan-800 dark:text-cyan-200 border border-cyan-400/25">
                {activeRotation.shortLabel}
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-1.5">
              <span>ليطمئن قلبك</span>
              {syncStatus === 'offline' && (
                <span className="inline-flex items-center gap-0.5 text-[10px] text-amber-600 dark:text-amber-400">
                  • <WifiOff className="w-3 h-3" /> أوفلاين
                </span>
              )}
            </p>
          </div>
        </div>

        {/* Audio Mute/Unmute & Dark/Light Mode */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            data-sound="soft-tap"
            onClick={toggleSound}
            aria-label={prefs.soundEnabled ? 'كتم الصوت' : 'تشغيل الصوت'}
            title={prefs.soundEnabled ? 'كتم الصوت' : 'تشغيل الصوت'}
            className={`w-10 h-10 rounded-2xl flex items-center justify-center backdrop-blur-xl border transition active:scale-95 ${
              prefs.soundEnabled
                ? 'bg-white/80 dark:bg-slate-800/75 border-white/80 dark:border-slate-700/60 text-cyan-700 dark:text-cyan-300 shadow-sm'
                : 'bg-slate-200/70 dark:bg-slate-800/50 border-slate-300/60 dark:border-slate-700/40 text-slate-400 dark:text-slate-500'
            }`}
          >
            {prefs.soundEnabled ? (
              <Volume2 className="w-[18px] h-[18px]" />
            ) : (
              <VolumeX className="w-[18px] h-[18px]" />
            )}
          </button>

          <button
            type="button"
            data-sound="soft-tap"
            onClick={toggleTheme}
            aria-label={prefs.theme === 'dark' ? 'الوضع النهاري' : 'الوضع الليلي'}
            title={prefs.theme === 'dark' ? 'الوضع النهاري' : 'الوضع الليلي'}
            className="w-10 h-10 rounded-2xl bg-white/80 dark:bg-slate-800/75 backdrop-blur-xl border border-white/80 dark:border-slate-700/60 text-slate-700 dark:text-amber-300 shadow-sm flex items-center justify-center transition active:scale-95"
          >
            {prefs.theme === 'dark' ? (
              <Sun className="w-[18px] h-[18px]" />
            ) : (
              <Moon className="w-[18px] h-[18px]" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
