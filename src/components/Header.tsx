import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  Heart,
  Moon,
  Sun,
  Sunset,
  Volume2,
  VolumeX,
  WifiOff,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../i18n';
import { getRotationDisplay } from '../i18n/translations';
import { ROTATIONS } from '../types';
import {
  GlassButton,
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupSeparator,
} from '@/components/liquid-glass';

export const Header: React.FC = () => {
  const { activeTab, activeTool, prefs, setRotation, toggleSound, toggleTheme, isOnline, openWelcomeSplash } = useApp();
  const { lang, isEn, dir, toggleLang, t } = useLanguage();
  const isWideChat = activeTab === 'ask' && activeTool === 'gemini';
  const isWideRx = activeTab === 'ask' && activeTool === 'rx';
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const switcherRef = useRef<HTMLDivElement | null>(null);
  const activeRotation = ROTATIONS.find((r) => r.id === prefs.currentRotation) || ROTATIONS[0];
  const activeRotDisplay = getRotationDisplay(activeRotation, lang);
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

  const themeActionLabel =
    prefs.theme === 'light'
      ? t('الوضع الليلي', 'Dark Mode')
      : prefs.theme === 'dark'
        ? t('وضع النبطشية الدافئ', 'Warm Night Shift')
        : t('الوضع النهاري', 'Light Mode');

  const soundActionLabel = prefs.soundEnabled
    ? t('كتم الصوت', 'Mute Sound')
    : t('تشغيل الصوت', 'Enable Sound');

  const langActionLabel = isEn ? 'التبديل إلى العربية' : 'Switch to English';

  return (
    <header className="sticky top-0 z-30 safe-top px-3.5 pt-2.5 pb-2">
      <div
        className={`${
          isWideChat ? 'max-w-md lg:max-w-5xl' : isWideRx ? 'max-w-[680px]' : 'max-w-md'
        } mx-auto flex items-center justify-between gap-2 px-2.5 sm:px-3 py-2 transition-[box-shadow,border-color] duration-150 ease-out lg-header-pill ${
          scrolled ? 'lg-header-pill-scrolled' : ''
        }`}
      >
        {/* Brand Crest + Quick Rotation Switcher */}
        <div className="flex items-center gap-2 sm:gap-2.5 relative min-w-0" ref={switcherRef}>
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-[13px] sm:rounded-[14px] relative overflow-hidden bg-gradient-to-br from-teal-400 via-sky-500 to-indigo-600 border border-white/45 shadow-[0_6px_16px_-4px_rgba(2,132,199,0.45),inset_0_1px_1px_rgba(255,255,255,0.65)] flex items-center justify-center shrink-0">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/35 via-white/5 to-transparent"
            />
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="w-[20px] h-[20px] sm:w-[22px] sm:h-[22px] relative z-10 text-white drop-shadow-[0_1px_2px_rgba(15,23,42,0.22)]"
              aria-hidden="true"
            >
              <path
                d="M12 20.1c-1-.78-7.25-5.32-7.25-10.35 0-2.45 1.9-4.35 4.28-4.35 1.24 0 2.38.57 2.97 1.48.59-.91 1.73-1.48 2.97-1.48 2.38 0 4.28 1.9 4.28 4.35 0 5.03-6.25 9.57-7.25 10.35Z"
                stroke="currentColor"
                strokeWidth="1.65"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M6.8 11.4h2.55l1.3-2.3 1.7 4.25 1.15-1.95h2.25"
                stroke="currentColor"
                strokeWidth="1.65"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="17.3" cy="11.4" r="1.05" fill="currentColor" />
            </svg>
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <h1 className="text-[15px] sm:text-base font-extrabold tracking-tight text-slate-900 dark:text-white leading-none truncate">
                {t('اطمئن', 'Etmaen')}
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
                  aria-label={t('تبديل الراوند الحالي', 'Switch current rotation')}
                  className="!h-7 !px-2 text-[11px] font-bold text-cyan-800 dark:text-cyan-200 shrink-0"
                >
                  {activeRotDisplay.shortLabel}
                </GlassButton>
              ) : (
                <button
                  type="button"
                  data-sound="soft-tap"
                  onClick={() => setSwitcherOpen((o) => !o)}
                  aria-expanded={switcherOpen}
                  aria-label={t('تبديل الراوند الحالي', 'Switch current rotation')}
                  className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-1 rounded-full bg-cyan-500/14 hover:bg-cyan-500/22 dark:bg-cyan-400/16 dark:hover:bg-cyan-400/24 text-cyan-800 dark:text-cyan-200 border border-cyan-500/25 transition active:scale-95 shrink-0"
                >
                  <span>{activeRotDisplay.shortLabel}</span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`w-3 h-3 transition-transform duration-200 ${
                      switcherOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              )}
            </div>
            {!isOnline && (
              <p className="text-[10px] font-bold text-amber-600 dark:text-amber-300 mt-0.5 inline-flex items-center gap-0.5">
                <WifiOff className="w-2.5 h-2.5" aria-hidden="true" /> {t('أوفلاين', 'Offline')}
              </p>
            )}
          </div>

          {switcherOpen && (
            <div
              role="menu"
              aria-label={t('اختيار التخصص السريع', 'Quick rotation selector')}
              className="absolute start-0 top-14 w-60 rounded-[24px] lg-sheet p-1.5 z-50 animate-glass-pop"
            >
              <div className="px-3 py-1.5 text-[11px] font-bold text-slate-500 dark:text-slate-400">
                {t('تبديل الراوند فوراً', 'Switch Rotation')}
              </div>
              {ROTATIONS.map((rot) => {
                const selected = rot.id === prefs.currentRotation;
                const display = getRotationDisplay(rot, lang);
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
                    className={`w-full text-start px-3 py-2.5 rounded-2xl text-xs flex items-center justify-between gap-2 transition ${
                      selected
                        ? 'bg-cyan-500/16 text-cyan-800 dark:text-cyan-200 font-bold'
                        : 'text-slate-700 dark:text-slate-200 hover:bg-slate-200/50 dark:hover:bg-slate-800/70'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-bold shrink-0">{display.shortLabel}</span>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                        · {display.label}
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
            key={dir}
            aria-label={t('أدوات سريعة', 'Quick Controls')}
            size="md"
            material="clear"
            className="shrink-0"
          >
            <GlassButtonGroupItem
              data-sound="soft-tap"
              onClick={toggleLang}
              aria-label={langActionLabel}
              title={langActionLabel}
              className="!px-2 text-[11px] font-extrabold tracking-tight text-sky-700 dark:text-sky-200"
            >
              {isEn ? 'عربي' : 'EN'}
            </GlassButtonGroupItem>
            <GlassButtonGroupSeparator />
            <GlassButtonGroupItem
              data-sound="soft-tap"
              onClick={openWelcomeSplash}
              aria-label={t('رسالة طمأنينة', 'Daily Reassurance')}
              title={t('رسالة طمأنينة', 'Daily Reassurance')}
              className="!px-2 text-teal-600 dark:text-teal-300"
            >
              <Heart aria-hidden="true" />
            </GlassButtonGroupItem>
            <GlassButtonGroupSeparator />
            <GlassButtonGroupItem
              data-sound="soft-tap"
              onClick={toggleSound}
              aria-label={soundActionLabel}
              aria-pressed={prefs.soundEnabled}
              title={soundActionLabel}
              className={`!px-2 ${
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
              aria-label={themeActionLabel}
              title={themeActionLabel}
              className="!px-2 text-slate-700 dark:text-amber-300"
            >
              {prefs.theme === 'light' ? (
                <Moon aria-hidden="true" />
              ) : prefs.theme === 'dark' ? (
                <Sunset className="text-amber-400" aria-hidden="true" />
              ) : (
                <Sun className="text-amber-300" aria-hidden="true" />
              )}
            </GlassButtonGroupItem>
          </GlassButtonGroup>
        ) : (
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              data-sound="soft-tap"
              onClick={toggleLang}
              aria-label={langActionLabel}
              title={langActionLabel}
              className="h-9 px-2.5 rounded-full lg-orb-btn text-[11px] font-extrabold text-sky-700 dark:text-sky-200 flex items-center justify-center"
            >
              {isEn ? 'عربي' : 'EN'}
            </button>

            <button
              type="button"
              data-sound="soft-tap"
              onClick={openWelcomeSplash}
              aria-label={t('رسالة طمأنينة', 'Daily Reassurance')}
              title={t('رسالة طمأنينة', 'Daily Reassurance')}
              className="w-9 h-9 rounded-full lg-orb-btn text-teal-600 dark:text-teal-300 flex items-center justify-center"
            >
              <Heart className="w-[17px] h-[17px]" aria-hidden="true" />
            </button>

            <button
              type="button"
              data-sound="soft-tap"
              onClick={toggleSound}
              aria-label={soundActionLabel}
              aria-pressed={prefs.soundEnabled}
              title={soundActionLabel}
              className={`w-9 h-9 rounded-full lg-orb-btn flex items-center justify-center ${
                prefs.soundEnabled
                  ? 'text-cyan-700 dark:text-cyan-300'
                  : 'text-slate-400 dark:text-slate-500 opacity-75'
              }`}
            >
              {prefs.soundEnabled ? (
                <Volume2 className="w-[17px] h-[17px]" aria-hidden="true" />
              ) : (
                <VolumeX className="w-[17px] h-[17px]" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              data-sound="soft-tap"
              onClick={toggleTheme}
              aria-label={themeActionLabel}
              title={themeActionLabel}
              className="w-9 h-9 rounded-full lg-orb-btn text-slate-700 dark:text-amber-300 flex items-center justify-center"
            >
              {prefs.theme === 'light' ? (
                <Moon className="w-[17px] h-[17px]" aria-hidden="true" />
              ) : prefs.theme === 'dark' ? (
                <Sunset className="w-[17px] h-[17px] text-amber-400" aria-hidden="true" />
              ) : (
                <Sun className="w-[17px] h-[17px] text-amber-300" aria-hidden="true" />
              )}
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
