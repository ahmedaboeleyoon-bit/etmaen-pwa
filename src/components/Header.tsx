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
import {
  GlassButton,
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupSeparator,
} from '@/components/liquid-glass';

export const Header: React.FC = () => {
  const { activeTab, activeTool, prefs, setRotation, toggleSound, toggleTheme, isOnline, openWelcomeSplash } = useApp();
  const isWideChat = activeTab === 'ask' && activeTool === 'gemini';
  const isWideRx = activeTab === 'ask' && activeTool === 'rx';
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const switcherRef = useRef<HTMLDivElement | null>(null);
  const activeRotation = ROTATIONS.find((r) => r.id === prefs.currentRotation) || ROTATIONS[0];
  const liquidEnabled = prefs.liquidGlass !== false;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
    <header className="sticky top-0 z-30 safe-top px-3.5 pt-2.5 pb-2">
      <div
        className={`${
          isWideChat ? 'max-w-md lg:max-w-5xl' : isWideRx ? 'max-w-[680px]' : 'max-w-md'
        } mx-auto flex items-center justify-between gap-2 px-3 py-2 transition-colors duration-150 ease-out ${
          scrolled
            ? 'lg-header-pill'
            : 'rounded-full bg-white/70 dark:bg-[#0b182e]/72 backdrop-blur-md border border-white/65 dark:border-cyan-200/12 shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]'
        }`}
      >
        {/* Brand Crest + Quick Rotation Switcher */}
        <div className="flex items-center gap-2.5 relative min-w-0" ref={switcherRef}>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 via-sky-600 to-indigo-700 shadow-md shadow-cyan-900/25 flex items-center justify-center text-white border border-white/35 shrink-0">
            <HeartPulse className="w-[19px] h-[19px] text-white" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <h1 className="text-base font-extrabold tracking-tight text-slate-900 dark:text-white leading-none">
                اطمئن
              </h1>
              {liquidEnabled ? (
                <GlassButton
                  material="clear"
                  size="sm"
                  icon={
                    <ChevronDown
                      aria-hidden="true"
                      className={`w-3 h-3 transition-transform duration-200 ${
                        switcherOpen ? 'rotate-180' : ''
                      }`}
                    />
                  }
                  iconPosition="end"
                  data-sound="soft-tap"
                  onClick={() => setSwitcherOpen((o) => !o)}
                  aria-expanded={switcherOpen}
                  aria-label="تبديل الراوند الحالي"
                  className="!h-7 !px-2.5 text-[11px] font-bold text-cyan-800 dark:text-cyan-200"
                >
                  {activeRotation.shortLabel}
                </GlassButton>
              ) : (
                <button
                  type="button"
                  data-sound="soft-tap"
                  onClick={() => setSwitcherOpen((o) => !o)}
                  aria-expanded={switcherOpen}
                  aria-label="تبديل الراوند الحالي"
                  className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full bg-cyan-500/14 hover:bg-cyan-500/22 dark:bg-cyan-400/16 dark:hover:bg-cyan-400/24 text-cyan-800 dark:text-cyan-200 border border-cyan-500/25 transition active:scale-95"
                >
                  <span>{activeRotation.shortLabel}</span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`w-3 h-3 transition-transform duration-200 ${
                      switcherOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              )}
            </div>
            <p className="text-[11px] text-slate-600 dark:text-slate-300/80 mt-0.5 flex items-center gap-1.5 truncate">
              <span>ليطمئن قلبك</span>
              {!isOnline && (
                <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-amber-600 dark:text-amber-300">
                  • <WifiOff className="w-2.5 h-2.5" aria-hidden="true" /> أوفلاين
                </span>
              )}
            </p>
          </div>

          {switcherOpen && (
            <div
              role="menu"
              aria-label="اختيار التخصص السريع"
              className="absolute right-0 top-14 w-60 rounded-[24px] lg-sheet p-1.5 z-50 animate-glass-pop"
            >
              <div className="px-3 py-1.5 text-[11px] font-bold text-slate-500 dark:text-slate-400">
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
                    className={`w-full text-right px-3 py-2.5 rounded-2xl text-xs flex items-center justify-between gap-2 transition ${
                      selected
                        ? 'bg-cyan-500/16 text-cyan-800 dark:text-cyan-200 font-bold'
                        : 'text-slate-700 dark:text-slate-200 hover:bg-slate-200/50 dark:hover:bg-slate-800/70'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-bold shrink-0">{rot.shortLabel}</span>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                        · {rot.label}
                      </span>
                    </div>
                    {selected && (
                      <Check
                        aria-hidden="true"
                        className="w-4 h-4 text-cyan-600 dark:text-cyan-300 shrink-0"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Official WebGL2 GlassButtonGroup (Shared Liquid Lens) or CSS Orbs fallback */}
        {liquidEnabled ? (
          <GlassButtonGroup
            aria-label="أدوات سريعة"
            size="md"
            material="clear"
            className="shrink-0"
          >
            <GlassButtonGroupItem
              data-sound="soft-tap"
              onClick={openWelcomeSplash}
              aria-label="رسالة طمأنينة"
              title="رسالة طمأنينة"
              className="!px-2.5 text-teal-600 dark:text-teal-300"
            >
              <Heart aria-hidden="true" />
            </GlassButtonGroupItem>
            <GlassButtonGroupSeparator />
            <GlassButtonGroupItem
              data-sound="soft-tap"
              onClick={toggleSound}
              aria-label={prefs.soundEnabled ? 'كتم الصوت' : 'تشغيل الصوت'}
              aria-pressed={prefs.soundEnabled}
              title={prefs.soundEnabled ? 'كتم الصوت' : 'تشغيل الصوت'}
              className={`!px-2.5 ${
                prefs.soundEnabled
                  ? 'text-cyan-700 dark:text-cyan-300'
                  : 'text-slate-400 dark:text-slate-500'
              }`}
            >
              {prefs.soundEnabled ? <Volume2 aria-hidden="true" /> : <VolumeX aria-hidden="true" />}
            </GlassButtonGroupItem>
            <GlassButtonGroupSeparator />
            <GlassButtonGroupItem
              data-sound="soft-tap"
              onClick={toggleTheme}
              aria-label={prefs.theme === 'dark' ? 'الوضع النهاري' : 'الوضع الليلي'}
              title={prefs.theme === 'dark' ? 'الوضع النهاري' : 'الوضع الليلي'}
              className="!px-2.5 text-slate-700 dark:text-amber-300"
            >
              {prefs.theme === 'dark' ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
            </GlassButtonGroupItem>
          </GlassButtonGroup>
        ) : (
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              data-sound="soft-tap"
              onClick={openWelcomeSplash}
              aria-label="رسالة طمأنينة"
              title="رسالة طمأنينة"
              className="w-10 h-10 rounded-full lg-orb-btn text-teal-600 dark:text-teal-300 flex items-center justify-center"
            >
              <Heart className="w-[18px] h-[18px]" aria-hidden="true" />
            </button>

            <button
              type="button"
              data-sound="soft-tap"
              onClick={toggleSound}
              aria-label={prefs.soundEnabled ? 'كتم الصوت' : 'تشغيل الصوت'}
              aria-pressed={prefs.soundEnabled}
              title={prefs.soundEnabled ? 'كتم الصوت' : 'تشغيل الصوت'}
              className={`w-10 h-10 rounded-full lg-orb-btn flex items-center justify-center ${
                prefs.soundEnabled
                  ? 'text-cyan-700 dark:text-cyan-300'
                  : 'text-slate-400 dark:text-slate-500 opacity-75'
              }`}
            >
              {prefs.soundEnabled ? (
                <Volume2 className="w-[18px] h-[18px]" aria-hidden="true" />
              ) : (
                <VolumeX className="w-[18px] h-[18px]" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              data-sound="soft-tap"
              onClick={toggleTheme}
              aria-label={prefs.theme === 'dark' ? 'الوضع النهاري' : 'الوضع الليلي'}
              title={prefs.theme === 'dark' ? 'الوضع النهاري' : 'الوضع الليلي'}
              className="w-10 h-10 rounded-full lg-orb-btn text-slate-700 dark:text-amber-300 flex items-center justify-center"
            >
              {prefs.theme === 'dark' ? (
                <Sun className="w-[18px] h-[18px]" aria-hidden="true" />
              ) : (
                <Moon className="w-[18px] h-[18px]" aria-hidden="true" />
              )}
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
