import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  BellRing,
  Check,
  ChevronLeft,
  ChevronRight,
  Languages,
  Stethoscope,
  UserRound,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../i18n';
import { getRotationDisplay } from '../i18n/translations';
import { ROTATIONS, type RotationId } from '../types';

export const OnboardingModal: React.FC = () => {
  const { showWelcomeSplash, prefs, profile, completeOnboarding } = useApp();
  const { lang, isEn, toggleLang, t } = useLanguage();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [nameInput, setNameInput] = useState(
    profile.fullName === 'دكتور امتياز' || profile.fullName === 'Medical Intern'
      ? ''
      : profile.fullName
  );
  const [rotation, setRotation] = useState<RotationId>(prefs.currentRotation);
  const [alarmTime, setAlarmTime] = useState(prefs.alarmTime);

  useEffect(() => {
    if (!prefs.hasCompletedOnboarding) {
      setStep(1);
      setRotation(prefs.currentRotation);
      setAlarmTime(prefs.alarmTime);
    }
  }, [prefs.hasCompletedOnboarding, prefs.currentRotation, prefs.alarmTime]);

  useEffect(() => {
    if (showWelcomeSplash || prefs.hasCompletedOnboarding) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') completeOnboarding();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showWelcomeSplash, prefs.hasCompletedOnboarding, completeOnboarding]);

  // Never cover the Welcome Reassurance Splash on initial app open
  if (showWelcomeSplash || prefs.hasCompletedOnboarding) return null;

  const finish = () => {
    completeOnboarding({
      fullName: nameInput.trim() || t('دكتور امتياز', 'Medical Intern'),
      rotation,
      alarmTime,
    });
  };

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t('جولة الإعداد السريع', 'Quick Setup Tour')}
      className="fixed inset-0 z-[60] bg-slate-900/28 dark:bg-[#040c18]/84 backdrop-blur-md lg-backdrop flex items-center justify-center p-5 animate-fade-in"
    >
      <div className="w-full max-w-sm max-h-[90dvh] overflow-y-auto rounded-[34px] lg-sheet p-6 space-y-5 animate-glass-pop">
        {/* Top Step Dots, Language Toggle & Skip Button */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            {[1, 2, 3].map((idx) => (
              <span
                key={idx}
                className={`h-1.5 rounded-full transition-[width,background-color] duration-150 ease-out ${
                  step === idx
                    ? 'w-6 bg-cyan-500'
                    : step > idx
                      ? 'w-3 bg-emerald-500'
                      : 'w-2 bg-slate-300 dark:bg-slate-700'
                }`}
              />
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              data-sound="soft-tap"
              onClick={toggleLang}
              aria-label={t('التبديل إلى الإنجليزية', 'Switch to Arabic')}
              className="inline-flex items-center gap-1 text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-sky-500/12 text-sky-700 dark:text-sky-200 border border-sky-500/25 hover:bg-sky-500/20 transition"
            >
              <Languages className="w-3 h-3" aria-hidden="true" />
              <span>{isEn ? 'عربي' : 'EN'}</span>
            </button>
            <button
              type="button"
              data-sound="soft-tap"
              onClick={() => completeOnboarding()}
              className="text-xs font-bold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 px-2 py-1"
            >
              {t('تخطي', 'Skip')}
            </button>
          </div>
        </div>

        {/* Step 1: Doctor Name */}
        {step === 1 && (
          <div className="space-y-4 animate-fade-in">
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/15 text-cyan-600 dark:text-cyan-300 flex items-center justify-center">
              <UserRound className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {t('أهلاً بك يا دكتور في «اطمئن»', 'Welcome to Etmaen, Doctor')}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-6">
                {t(
                  'خلّينا نظبط رفيقك للامتياز في 3 خطوات سريعة (أقل من 15 ثانية). تحب نناديك بإيه؟',
                  'Let’s personalize your clinical internship companion in 3 quick steps (under 15 seconds). What should we call you?'
                )}
              </p>
            </div>
            <input
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder={t('مثلاً: د. أحمد أبو العيون', 'e.g., Dr. Ahmed')}
              className="w-full rounded-2xl bg-slate-100/90 dark:bg-slate-900/75 border border-slate-200 dark:border-slate-700 px-4 py-3 text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/45"
            />
          </div>
        )}

        {/* Step 2: Current Internship Rotation */}
        {step === 2 && (
          <div className="space-y-4 animate-fade-in">
            <div className="w-12 h-12 rounded-2xl bg-violet-500/15 text-violet-600 dark:text-violet-300 flex items-center justify-center">
              <Stethoscope className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {t('راوندك الحالي إيه؟', 'What is your current rotation?')}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-6">
                {t(
                  'هنرتبلك جرعة اليوم وخريطة الجاهزية بناءً على راوندك (وتقدر تبدّله بضغطة واحدة من الأعلى).',
                  'We’ll tailor today’s clinical dose and readiness map to your rotation (you can switch anytime from the top header).'
                )}
              </p>
            </div>
            <div className="space-y-2">
              {ROTATIONS.map((rot) => {
                const selected = rotation === rot.id;
                const display = getRotationDisplay(rot, lang);
                const secondary = isEn ? rot.label : rot.englishName;
                return (
                  <button
                    key={rot.id}
                    type="button"
                    data-sound="soft-tap"
                    onClick={() => setRotation(rot.id)}
                    className={`w-full text-start rounded-2xl border px-3.5 py-2.5 flex items-center justify-between transition ${
                      selected
                        ? 'bg-cyan-500/15 border-cyan-500 text-cyan-900 dark:text-cyan-100'
                        : 'bg-slate-50/80 dark:bg-slate-900/60 border-slate-200/80 dark:border-slate-800 text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    <div>
                      <div className="text-xs font-bold">{display.label}</div>
                      <div
                        className="text-[10.5px] text-slate-600 dark:text-slate-400"
                        dir={isEn ? 'rtl' : 'ltr'}
                      >
                        {secondary}
                      </div>
                    </div>
                    {selected && <Check className="w-4 h-4 text-cyan-500 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 3: Study Alarm Time */}
        {step === 3 && (
          <div className="space-y-4 animate-fade-in">
            <div className="w-12 h-12 rounded-2xl bg-teal-500/15 text-teal-600 dark:text-teal-300 flex items-center justify-center">
              <BellRing className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {t('ميعاد الجرعة اليومية المفضّل؟', 'Preferred daily study time?')}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-6">
                {t(
                  'اختر الوقت المناسب بعد الشفت أو بالليل لمراجعة حالة واحدة في 5 دقائق بهدوء.',
                  'Pick a calm time after your shift or in the evening to review one clinical case in 5 minutes.'
                )}
              </p>
            </div>
            <input
              type="time"
              aria-label={t('ميعاد الجرعة اليومية', 'Daily study alarm time')}
              value={alarmTime}
              onChange={(e) => setAlarmTime(e.target.value)}
              className="w-full rounded-2xl bg-slate-100/90 dark:bg-slate-900/75 border border-slate-200 dark:border-slate-700 px-4 py-3 text-base font-extrabold text-center text-slate-900 dark:text-white"
            />
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex items-center gap-2 pt-1">
          {step > 1 && (
            <button
              type="button"
              data-sound="soft-tap"
              onClick={() => setStep((s) => (s === 3 ? 2 : 1))}
              className="ios-btn-subtle px-4 py-3 text-xs"
            >
              {t('السابق', 'Back')}
            </button>
          )}
          {step < 3 ? (
            <button
              type="button"
              data-sound="soft-tap"
              onClick={() => setStep((s) => (s === 1 ? 2 : 3))}
              className="flex-1 ios-btn-primary py-3 text-xs"
            >
              <span>{t('التالي', 'Next')}</span>
              {isEn ? (
                <ChevronRight className="w-4 h-4" />
              ) : (
                <ChevronLeft className="w-4 h-4" />
              )}
            </button>
          ) : (
            <button
              type="button"
              data-sound="correct"
              onClick={finish}
              className="flex-1 ios-btn-primary py-3 text-xs"
            >
              <Check className="w-4 h-4" />
              <span>{t('ابدأ اطمئن ✓', 'Start Etmaen ✓')}</span>
            </button>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};
