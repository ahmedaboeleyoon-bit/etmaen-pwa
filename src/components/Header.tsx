import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  Heart,
  HeartPulse,
  Moon,
  Sun,
  Volume2,
  VolumeX,
  WifiOff,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ROTATIONS } from '../types';

export const Header: React.FC = () => {
  const { prefs, setRotation, toggleSound, toggleTheme, syncStatus, openWelcomeSplash } = useApp();
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const switcherRef = useRef<HTMLDivElement | null>(null);
  const activeRotation = ROTATIONS.find((r) => r.id === prefs.currentRotation) || ROTATIONS[0];

  useEffect(() => {
    if (!switcherOpen) return;
    const onPointerDown = (e: MouseEvent | TouchEvent) => {
      if (switcherRef.current && !switcherRef.current.contains(e.target as Node)) {
        setSwitcherOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSwitcherOpen(false);
    };
    window.addEventListener('mousedown', onPointerDown);
    window.addEventListener('touchstart', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('touchstart', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [switcherOpen]);

  return (
    <header className="relative z-30 safe-top px-4 pt-3 pb-3">
      <div className="max-w-md mx-auto flex items-center justify-between gap-2">
        {/* Clean Minimal Brand Header + Quick Rotation Switcher */}
        <div className="flex items-center gap-2.5 relative" ref={switcherRef}>
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-cyan-500 via-sky-600 to-slate-900 shadow-sm shadow-cyan-900/25 flex items-center justify-center text-white border border-white/20 shrink-0">
            <HeartPulse className="w-[18px] h-[18px] text-cyan-100" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white leading-none">
                اطمئن
              </h1>
              <button
                type="button"
                data-sound="soft-tap"
                onClick={() => setSwitcherOpen((o) => !o)}
                aria-expanded={switcherOpen}
                aria-label="تبديل الراوند الحالي"
                className="inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-cyan-500/15 hover:bg-cyan-500/25 dark:bg-cyan-400/15 dark:hover:bg-cyan-400/25 text-cyan-800 dark:text-cyan-200 border border-cyan-500/20 transition active:scale-95"
              >
                <span>{activeRotation.shortLabel}</span>
                <ChevronDown
                  className={`w-3 h-3 transition-transform duration-200 ${
                    switcherOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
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

          {switcherOpen && (
            <div
              role="menu"
              aria-label="اختيار التخصص السريع"
              className="absolute right-0 top-12 w-56 rounded-2xl bg-white/95 dark:bg-[#0c1d34]/95 backdrop-blur-2xl border border-white/80 dark:border-cyan-300/20 shadow-2xl p-1.5 z-50 animate-fade-in"
            >
              <div className="px-2.5 py-1 text-[10px] font-bold text-slate-400 dark:text-slate-400">
                تبديل الراوند فوراً
              </div>
              {ROTATIONS.map((rot) => {
                const selected = rot.id === prefs.currentRotation;
                return (
                  <button
                    key={rot.id}
                    type="button"
                    role="menuitemradio"
                    aria-checked={selected}
                    data-sound="soft-tap"
                    onClick={() => {
                      setRotation(rot.id);
                      setSwitcherOpen(false);
                    }}
                    className={`w-full text-right px-3 py-2 rounded-xl text-xs flex items-center justify-between gap-2 transition ${
                      selected
                        ? 'bg-cyan-500/15 text-cyan-800 dark:text-cyan-200 font-bold'
                        : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100/80 dark:hover:bg-slate-800/70'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-bold">{rot.shortLabel}</span>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400">
                        · {rot.label}
                      </span>
                    </div>
                    {selected && <Check className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-300 shrink-0" />}
                  </button>
                );
              })}
            </div>
          )}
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
