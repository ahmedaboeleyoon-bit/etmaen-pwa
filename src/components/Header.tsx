import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Heart, Moon, Sun, Sunset, WifiOff } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../i18n';
import { getRotationDisplay } from '../i18n/translations';
import { ROTATIONS, type RotationId } from '../types';
import { EtmaenLogo } from './EtmaenLogo';

const ROTATION_DOT_CLASS: Record<RotationId, string> = {
  emergency: 'bg-rose-500',
  internal: 'bg-cyan-500',
  pediatrics: 'bg-amber-500',
  surgery: 'bg-indigo-500',
  obgyn: 'bg-fuchsia-500',
};

export const Header: React.FC = () => {
  const {
    activeTab,
    activeTool,
    setActiveTab,
    setActiveTool,
    prefs,
    setRotation,
    toggleTheme,
    isOnline,
    openWelcomeSplash,
  } = useApp();
  const { lang, isEn, dir, toggleLang, t } = useLanguage();
  const isWideChat = activeTab === 'ask' && activeTool === 'gemini';
  const isWideRx = activeTab === 'ask' && activeTool === 'rx';
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const switcherRef = useRef<HTMLDivElement | null>(null);
  const activeRotation = ROTATIONS.find((r) => r.id === prefs.currentRotation) || ROTATIONS[0];
  const activeRotDisplay = getRotationDisplay(activeRotation, lang);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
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

  const langActionLabel = isEn ? 'التبديل إلى العربية' : 'Switch to English';

  const handleGoHome = () => {
    setSwitcherOpen(false);
    setActiveTool('hub');
    setActiveTab('today');
  };

  const liquidEnabled = prefs.liquidGlass !== false;

  return (
    <header
      className={`sticky top-0 z-40 safe-top etmaen-header-bar ${
        scrolled
          ? `etmaen-header-bar-scrolled ${liquidEnabled ? 'backdrop-blur-xl backdrop-saturate-150' : ''}`
          : ''
      }`}
    >
      {/* Locked dir="rtl" keeps the logo, brand, rotation chip, and action buttons 100% stationary when toggling AR <-> EN */}
      <div
        dir="rtl"
        className={`${
          isWideChat
            ? 'max-w-[740px] lg:max-w-[1060px]'
            : isWideRx
              ? 'max-w-[680px]'
              : 'max-w-md'
        } mx-auto px-4 py-2.5 flex items-center justify-between gap-2`}
      >
        {/* Right-Locked: Brand Identity (Custom Emblem + Vocalized اِطْمَئِنّ / Etmaen) & Clean Rotation Selector */}
        <div className="flex items-center gap-2 sm:gap-2.5 relative min-w-0" ref={switcherRef}>
          <button
            type="button"
            data-sound="soft-tap"
            onClick={handleGoHome}
            aria-label={t('العودة إلى رئيسية اِطْمَئِنّ', 'Return to Etmaen Home')}
            className="flex items-center gap-2 group active:scale-[0.97] transition-transform duration-150 shrink-0 rounded-2xl focus-visible:outline-offset-4"
          >
            <EtmaenLogo
              size={34}
              className="w-[34px] h-[34px] sm:w-[36px] sm:h-[36px] transition-transform duration-200 group-hover:scale-[1.03]"
            />
            <span className="min-w-[62px] sm:min-w-[66px] h-[36px] flex items-center justify-start overflow-visible">
              {isEn ? (
                <h1
                  dir="ltr"
                  className="text-[18px] sm:text-[19px] font-bold tracking-[-0.025em] text-slate-900 dark:text-white leading-tight"
                >
                  Etmaen
                </h1>
              ) : (
                <h1 className="font-brand-ar text-[23px] sm:text-[25px] font-bold text-slate-900 dark:text-white leading-[1.55] pb-0.5 overflow-visible">
                  اِطْمَئِنّ
                </h1>
              )}
            </span>
          </button>

          {/* Hairline Separator */}
          <span
            aria-hidden="true"
            className="h-4 w-px bg-slate-900/12 dark:bg-white/14 shrink-0"
          />

          {/* Minimal Rotation Switcher Chip (Zero nested glass box; fixed min-width prevents shift across AR/EN) */}
          <button
            type="button"
            dir={dir}
            data-sound="soft-tap"
            onClick={() => setSwitcherOpen((o) => !o)}
            aria-expanded={switcherOpen}
            aria-label={t('تبديل الراوند الحالي', 'Switch current rotation')}
            className={`inline-flex items-center justify-center gap-1.5 h-7 min-w-[78px] px-2.5 rounded-full text-[11.5px] font-bold transition-colors duration-150 active:scale-95 shrink-0 ${
              switcherOpen
                ? 'bg-teal-600/12 text-teal-800 dark:bg-teal-400/18 dark:text-teal-200'
                : 'bg-slate-900/[0.045] hover:bg-slate-900/[0.08] text-slate-700 dark:bg-white/[0.07] dark:hover:bg-white/[0.12] dark:text-slate-200'
            }`}
          >
            <span
              aria-hidden="true"
              className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                ROTATION_DOT_CLASS[activeRotation.id]
              }`}
            />
            <span>{activeRotDisplay.shortLabel}</span>
            <ChevronDown
              aria-hidden="true"
              className={`w-3 h-3 opacity-70 transition-transform duration-200 ${
                switcherOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {!isOnline && (
            <span
              title={t('يعمل بدون إنترنت', 'Offline mode')}
              className="inline-flex items-center gap-1 h-6 px-2 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 text-[10px] font-bold shrink-0"
            >
              <WifiOff className="w-2.5 h-2.5" aria-hidden="true" />
              <span className="hidden sm:inline">{t('أوفلاين', 'Offline')}</span>
            </span>
          )}

          {/* Clean Rotation Dropdown Popover (anchored right-0 under stationary header group; inner dir adapts to language) */}
          {switcherOpen && (
            <div
              role="menu"
              dir={dir}
              aria-label={t('اختيار التخصص السريع', 'Quick rotation selector')}
              className="absolute right-0 top-12 w-60 rounded-[22px] bg-white/98 dark:bg-[#0d1c33]/98 backdrop-blur-xl border border-slate-200/85 dark:border-slate-700/80 shadow-[0_20px_48px_-12px_rgba(15,23,42,0.24)] dark:shadow-[0_22px_54px_-10px_rgba(0,0,0,0.78)] p-1.5 z-50"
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
                        ? 'bg-teal-600/12 text-teal-800 dark:bg-teal-400/16 dark:text-teal-200 font-bold'
                        : 'text-slate-700 dark:text-slate-200 hover:bg-slate-900/[0.045] dark:hover:bg-white/[0.06]'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        aria-hidden="true"
                        className={`w-2 h-2 rounded-full shrink-0 ${ROTATION_DOT_CLASS[rot.id]}`}
                      />
                      <span className="font-bold shrink-0">{display.shortLabel}</span>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                        · {display.label}
                      </span>
                    </div>
                    {selected && (
                      <Check
                        aria-hidden="true"
                        className="w-4 h-4 text-teal-600 dark:text-teal-300 shrink-0"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Left-Locked: 3 Clean, Airy Utility Controls (Fixed width on lang button so zero horizontal jump on toggle) */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            data-sound="soft-tap"
            onClick={toggleLang}
            aria-label={langActionLabel}
            title={langActionLabel}
            className="etmaen-header-action h-8 w-[46px] text-[11.5px] font-extrabold tracking-tight text-slate-700 dark:text-slate-100"
          >
            {isEn ? 'عربي' : 'EN'}
          </button>

          <button
            type="button"
            data-sound="soft-tap"
            onClick={openWelcomeSplash}
            aria-label={t('رسالة طمأنينة', 'Daily Reassurance')}
            title={t('رسالة طمأنينة', 'Daily Reassurance')}
            className="etmaen-header-action w-8 h-8 sm:w-9 sm:h-9 text-teal-700 dark:text-teal-300"
          >
            <Heart className="w-[16px] h-[16px] stroke-[2]" aria-hidden="true" />
          </button>

          <button
            type="button"
            data-sound="soft-tap"
            onClick={toggleTheme}
            aria-label={themeActionLabel}
            title={themeActionLabel}
            className="etmaen-header-action w-8 h-8 sm:w-9 sm:h-9 text-slate-700 dark:text-amber-300"
          >
            {prefs.theme === 'light' ? (
              <Moon className="w-[16px] h-[16px] stroke-[2]" aria-hidden="true" />
            ) : prefs.theme === 'dark' ? (
              <Sunset className="w-[16px] h-[16px] stroke-[2] text-amber-400" aria-hidden="true" />
            ) : (
              <Sun className="w-[16px] h-[16px] stroke-[2] text-amber-300" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
