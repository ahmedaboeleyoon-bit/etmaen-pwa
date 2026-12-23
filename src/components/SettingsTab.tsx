import React, { useMemo, useRef, useState } from 'react';
import {
  BellRing,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Cloud,
  Edit3,
  KeyRound,
  Languages,
  LogIn,
  LogOut,
  Moon,
  Palette,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Snowflake,
  Sparkles,
  Sun,
  Sunset,
  Type,
  UserCheck,
  Vibrate,
  Volume2,
  VolumeX,
  Wand2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useLanguage, type AppLanguage } from '../i18n';
import {
  getRotationDisplay,
  translateKnownAlarmStatus,
  translateKnownRedeemMessage,
} from '../i18n/translations';
import { ROTATIONS } from '../types';
import { SnowDrift } from './SnowDrift';
import { isSupabaseConfigured } from '../lib/supabase';
import { Switch as GlassSwitch } from '@/components/liquid-glass/controls/Switch';
import { GlassButton, GlassTabs } from '@/components/liquid-glass';

type AccordionId = 'rotation_alarm' | 'comfort' | 'account';

export const SettingsTab: React.FC = () => {
  const {
    prefs,
    setThemeMode,
    toggleLiquidGlass,
    toggleSnow,
    toggleSound,
    toggleHaptics,
    setFontScale,
    setRotation,
    setAlarmTime,
    toggleAlarmEnabled,
    testLoudAlarmNow,
    alarmStatusMsg,
    profile,
    isPremiumUnlocked,
    trialDaysLeft,
    authLoading,
    syncStatus,
    handleSignIn,
    handleSignUp,
    handleSignOut,
    handleRedeemCode,
    simulateTrialToggleForPreview,
    syncWithSupabaseNow,
    updateDisplayName,
    reopenOnboarding,
  } = useApp();

  const { lang, isEn, dir, setLang, t } = useLanguage();

  const isIosDevice = useMemo(() => {
    if (typeof navigator === 'undefined') return false;
    return (
      /iPhone|iPad|iPod/i.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
    );
  }, []);

  const [openSection, setOpenSection] = useState<AccordionId | null>('rotation_alarm');
  const [showOtherAlarmPlatform, setShowOtherAlarmPlatform] = useState(false);
  const [showShortcutGuide, setShowShortcutGuide] = useState(false);

  const [editingName, setEditingName] = useState(false);
  const [nameDraft, setNameDraft] = useState(profile.fullName);

  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [authMsg, setAuthMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const [activationCode, setActivationCode] = useState('');
  const [codeMsg, setCodeMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [redeeming, setRedeeming] = useState(false);

  const lastGlassSwitchToggleAtRef = useRef<number>(0);

  const isGlassEnabled = prefs.liquidGlass !== false;
  const currentRot = ROTATIONS.find((r) => r.id === prefs.currentRotation) || ROTATIONS[0];
  const currentRotDisplay = getRotationDisplay(currentRot, lang);
  const displayProfileName =
    isEn && profile.fullName === 'دكتور امتياز' ? 'Medical Intern' : profile.fullName;
  const localizedAlarmStatus = translateKnownAlarmStatus(alarmStatusMsg, lang);

  const renderToggleSwitch = (
    checked: boolean,
    onToggle: () => void,
    colorHex: string,
    fallbackBgClass: string,
    ariaLabel: string
  ) => {
    if (isGlassEnabled) {
      return (
        <div dir="ltr" className="shrink-0" title={ariaLabel} data-sound="soft-tap">
          <GlassSwitch
            checked={checked}
            onChange={(next) => {
              if (next !== checked) {
                lastGlassSwitchToggleAtRef.current = performance.now();
                onToggle();
              }
            }}
            label=""
            size="md"
            color={colorHex}
          />
        </div>
      );
    }

    return (
      <button
        type="button"
        dir="ltr"
        role="switch"
        aria-label={ariaLabel}
        aria-checked={checked}
        data-sound="soft-tap"
        onClick={() => {
          if (performance.now() - lastGlassSwitchToggleAtRef.current < 80) return;
          onToggle();
        }}
        className={`w-11 h-6 rounded-full p-0.5 transition-colors flex items-center shrink-0 ${
          checked
            ? `${fallbackBgClass} justify-end`
            : 'bg-slate-300 dark:bg-slate-700 justify-start'
        }`}
      >
        <span className="w-5 h-5 rounded-full bg-white shadow-sm block" />
      </button>
    );
  };

  const toggleSection = (id: AccordionId) => {
    setOpenSection((prev) => (prev === id ? null : id));
  };

  const onSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    updateDisplayName(nameDraft);
    setEditingName(false);
  };

  const shortcutsUrl = `shortcuts://run-shortcut?name=SetStudyAlarm&input=${encodeURIComponent(
    prefs.alarmTime
  )}`;

  const onAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthMsg(null);
    try {
      if (authMode === 'signup') {
        await handleSignUp(email, password, fullName || t('دكتور امتياز', 'Medical Intern'));
        setAuthMsg({
          ok: true,
          text: t(
            'تم إنشاء الحساب وبدء فترة التجربة المجانية 7 أيام تلقائياً!',
            'Account created and your 7-day free trial has started!'
          ),
        });
      } else {
        await handleSignIn(email, password);
        setAuthMsg({
          ok: true,
          text: t(
            'تم تسجيل الدخول ومزامنة بياناتك بنجاح ✨',
            'Signed in and synced your data successfully ✨'
          ),
        });
      }
      setPassword('');
    } catch (err) {
      setAuthMsg({
        ok: false,
        text:
          err instanceof Error
            ? err.message
            : t(
                'تعذر إتمام العملية، تأكد من البيانات.',
                'Could not complete the request. Please check your credentials.'
              ),
      });
    }
  };

  const onRedeem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activationCode.trim() || redeeming) return;
    setRedeeming(true);
    setCodeMsg(null);
    try {
      const res = await handleRedeemCode(activationCode);
      setCodeMsg({ ok: res.success, text: translateKnownRedeemMessage(res.message, lang) });
      if (res.success) setActivationCode('');
    } finally {
      setRedeeming(false);
    }
  };

  const renderAndroidAlarmBlock = () => (
    <div className="p-4 space-y-3">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <BellRing className="w-4 h-4 text-teal-500 shrink-0" />
          <div>
            <div className="text-xs font-bold text-slate-800 dark:text-slate-100">
              {t('منبه التطبيق الفعلي (صوت عالي للأندرويد)', 'Built-In Loud Study Alarm (Android)')}
            </div>
            <div className="text-[10px] text-slate-500 dark:text-slate-400">
              {t(
                'يعمل بصوت منبه عالي (Alarm Stream) حتى في الخلفية',
                'Rings on the high-priority Alarm Stream even in the background'
              )}
            </div>
          </div>
        </div>
        {renderToggleSwitch(
          prefs.alarmEnabled,
          toggleAlarmEnabled,
          '#0d9488',
          'bg-teal-600',
          t('تفعيل أو إيقاف منبه التطبيق الفعلي', 'Toggle built-in loud study alarm')
        )}
      </div>

      <div className="flex items-center gap-2.5">
        <input
          type="time"
          aria-label={t('ميعاد المذاكرة اليومي', 'Daily study alarm time')}
          value={prefs.alarmTime}
          onChange={(e) => setAlarmTime(e.target.value)}
          className="flex-1 rounded-2xl bg-slate-100/80 dark:bg-slate-900/75 border border-slate-200/70 dark:border-slate-700/70 px-3.5 py-2.5 text-xs font-bold text-slate-900 dark:text-white"
        />
        {isGlassEnabled ? (
          <GlassButton
            material="clear"
            size="md"
            icon={<Volume2 className="text-teal-600 dark:text-teal-300" aria-hidden="true" />}
            iconPosition="start"
            data-sound="soft-tap"
            onClick={() => testLoudAlarmNow()}
            className="!px-3.5 text-xs font-bold text-teal-700 dark:text-teal-200 shrink-0"
          >
            {t('جرّب الصوت', 'Test Sound')}
          </GlassButton>
        ) : (
          <button
            type="button"
            onClick={() => testLoudAlarmNow()}
            className="ios-btn-subtle px-3.5 py-2.5 text-xs shrink-0 border border-teal-500/25 text-teal-700 dark:text-teal-300"
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>{t('جرّب الصوت', 'Test Sound')}</span>
          </button>
        )}
      </div>

      {localizedAlarmStatus && (
        <p className="text-[11px] text-teal-700 dark:text-teal-300 leading-5">
          {localizedAlarmStatus}
        </p>
      )}
    </div>
  );

  const renderIosShortcutsAlarmBlock = () => (
    <div className="p-4 space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-100">
          <Smartphone className="w-4 h-4 text-amber-500 shrink-0" />
          <span>{t('منبه الآيفون (Apple Shortcuts)', 'iPhone Alarm (Apple Shortcuts)')}</span>
        </div>
        {isGlassEnabled ? (
          <GlassButton
            asChild
            material="tinted"
            size="sm"
            className="bg-cyan-600 text-white text-[11px] font-bold !px-3.5 shrink-0"
          >
            <a href={shortcutsUrl} data-sound="soft-tap">
              {t('ضبط على الآيفون', 'Set on iPhone')}
            </a>
          </GlassButton>
        ) : (
          <a
            href={shortcutsUrl}
            data-sound="soft-tap"
            className="ios-btn-primary px-3 py-2 text-[11px] shrink-0"
          >
            {t('ضبط على الآيفون', 'Set on iPhone')}
          </a>
        )}
      </div>

      {isIosDevice && !showOtherAlarmPlatform && (
        <div className="flex items-center gap-2 pt-1">
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            {t('ميعاد الاختصار:', 'Shortcut time:')}
          </span>
          <input
            type="time"
            aria-label={t('ميعاد منبه الآيفون', 'iPhone alarm time')}
            value={prefs.alarmTime}
            onChange={(e) => setAlarmTime(e.target.value)}
            className="flex-1 rounded-xl bg-slate-100/80 dark:bg-slate-900/75 border border-slate-200/70 dark:border-slate-700/70 px-3 py-1.5 text-xs font-bold text-slate-900 dark:text-white"
          />
        </div>
      )}

      <button
        type="button"
        data-sound="soft-tap"
        onClick={() => setShowShortcutGuide((s) => !s)}
        className="w-full text-[11px] font-medium text-slate-500 dark:text-slate-400 flex items-center justify-between pt-0.5"
      >
        <span>
          {t('خطوات إعداد اختصار SetStudyAlarm', 'How to set up the SetStudyAlarm shortcut')}
        </span>
        {showShortcutGuide ? (
          <ChevronUp className="w-3.5 h-3.5" />
        ) : (
          <ChevronDown className="w-3.5 h-3.5" />
        )}
      </button>

      {showShortcutGuide && (
        <div className="rounded-xl bg-amber-50/75 dark:bg-amber-950/25 border border-amber-200/60 dark:border-amber-800/40 p-3 text-[11px] text-slate-700 dark:text-slate-300 leading-6 animate-fade-in">
          <ol className="list-decimal list-inside space-y-1">
            {isEn ? (
              <>
                <li>
                  Open the <strong>Shortcuts</strong> app on iPhone and create a shortcut named{' '}
                  <code dir="ltr" className="font-bold">
                    SetStudyAlarm
                  </code>
                  .
                </li>
                <li>
                  Add <strong>Get Dates from Input</strong> (from <strong>Shortcut Input</strong>),
                  then add <strong>Add Alarm</strong> set to repeat daily.
                </li>
              </>
            ) : (
              <>
                <li>
                  افتح تطبيق <strong>Shortcuts</strong> على الآيفون وأنشئ اختصاراً باسم{' '}
                  <code dir="ltr" className="font-bold">
                    SetStudyAlarm
                  </code>
                  .
                </li>
                <li>
                  أضف <strong>Get Dates from Input</strong> (من <strong>Shortcut Input</strong>) ثم{' '}
                  <strong>Add Alarm</strong> بالتكرار اليومي.
                </li>
              </>
            )}
          </ol>
        </div>
      )}
    </div>
  );

  return (
    <div className="space-y-3.5 animate-fade-in">
      {/* Compact Profile & Subscription Header Card */}
      <section className="ios-card p-4 overflow-visible">
        <SnowDrift enabled={prefs.snowEnabled} seed={0} />
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-violet-500/25 border border-cyan-400/35 flex items-center justify-center text-cyan-700 dark:text-cyan-300 shrink-0 font-bold text-sm">
              {t('د.', 'Dr.')}
            </div>
            <div className="min-w-0 flex-1">
              {editingName ? (
                <form onSubmit={onSaveName} className="flex items-center gap-1.5">
                  <input
                    type="text"
                    value={nameDraft}
                    onChange={(e) => setNameDraft(e.target.value)}
                    placeholder={t('اكتب اسمك...', 'Enter your name...')}
                    className="flex-1 min-w-0 rounded-xl bg-slate-100 dark:bg-slate-900/80 border border-cyan-400/50 px-2.5 py-1 text-xs font-bold text-slate-900 dark:text-white"
                  />
                  <button
                    type="submit"
                    aria-label={t('حفظ الاسم', 'Save name')}
                    className="w-7 h-7 rounded-xl bg-cyan-600 text-white flex items-center justify-center shrink-0"
                  >
                    <Check className="w-3.5 h-3.5" />
                  </button>
                </form>
              ) : (
                <div className="flex items-center gap-1.5">
                  <h2 className="text-sm font-bold text-slate-900 dark:text-white truncate">
                    {displayProfileName}
                  </h2>
                  <button
                    type="button"
                    data-sound="soft-tap"
                    aria-label={t('تعديل الاسم', 'Edit name')}
                    onClick={() => {
                      setNameDraft(displayProfileName);
                      setEditingName(true);
                    }}
                    className="text-slate-400 hover:text-cyan-500 p-1 shrink-0"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                {t('الراوند الحالي:', 'Current rotation:')}{' '}
                <strong className="text-cyan-700 dark:text-cyan-300">
                  {currentRotDisplay.label}
                </strong>
              </div>
            </div>
          </div>

          <span
            className={`text-[10px] font-bold px-2.5 py-1 rounded-full shrink-0 ${
              profile.isSubscribed
                ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                : isPremiumUnlocked
                  ? 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300'
                  : 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
            }`}
          >
            {profile.isSubscribed
              ? t('مشترك ✨', 'Subscribed ✨')
              : isPremiumUnlocked
                ? t(`تجربة (${trialDaysLeft}ي)`, `Trial (${trialDaysLeft}d)`)
                : t('منتهية', 'Expired')}
          </span>
        </div>
      </section>

      {/* Dedicated Full App Language Selector Card (Arabic / English) */}
      <section className="ios-card-quiet p-4 space-y-3 overflow-visible">
        <div className="flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-xl bg-sky-500/15 text-sky-600 dark:text-sky-300 flex items-center justify-center shrink-0">
            <Languages className="w-4 h-4" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <div className="text-xs font-bold text-slate-900 dark:text-white">
              {t('لغة التطبيق (App Language)', 'App Language (لغة التطبيق)')}
            </div>
            <div className="text-[10.5px] text-slate-500 dark:text-slate-400">
              {t(
                'بدّل فوراً بين العربية والإنجليزية لكل الواجهة والمحتوى الطبي',
                'Switch instantly between Arabic & English across UI and clinical content'
              )}
            </div>
          </div>
        </div>

        {isGlassEnabled ? (
          <GlassTabs<AppLanguage>
            key={`lang-tabs-${dir}`}
            aria-label={t('اختيار لغة التطبيق', 'Choose app language')}
            size="sm"
            value={lang}
            onValueChange={(next) => setLang(next)}
            highlightClassName="bg-sky-500/20 dark:bg-sky-500/30 ring-1 ring-inset ring-sky-500/45"
            className="w-full [&_button]:flex-1"
            options={[
              {
                value: 'ar',
                label: (
                  <span className={lang === 'ar' ? 'text-sky-800 dark:text-sky-100 font-extrabold' : ''}>
                    العربية (AR)
                  </span>
                ),
              },
              {
                value: 'en',
                label: (
                  <span className={lang === 'en' ? 'text-sky-800 dark:text-sky-100 font-extrabold' : ''}>
                    English (EN)
                  </span>
                ),
              },
            ]}
          />
        ) : (
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                { id: 'ar' as const, label: 'العربية (AR)' },
                { id: 'en' as const, label: 'English (EN)' },
              ] as const
            ).map((opt) => {
              const selected = lang === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  data-sound="soft-tap"
                  aria-pressed={selected}
                  onClick={() => setLang(opt.id)}
                  className={`py-2.5 px-3 rounded-full text-xs font-bold transition active:scale-95 ${
                    selected
                      ? 'bg-gradient-to-l from-cyan-600 to-sky-600 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 bg-slate-100/80 dark:bg-slate-800/70 hover:bg-slate-200/70 dark:hover:bg-slate-800'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Accordion 1: Rotation & Smart Study Alarm */}
      <section className="ios-card-quiet overflow-visible">
        <button
          type="button"
          data-sound="soft-tap"
          aria-expanded={openSection === 'rotation_alarm'}
          onClick={() => toggleSection('rotation_alarm')}
          className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-start"
        >
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-teal-500/15 text-teal-600 dark:text-teal-300 flex items-center justify-center">
              <BellRing className="w-4 h-4" />
            </span>
            <div>
              <div className="text-xs font-bold text-slate-900 dark:text-white">
                {t('الراوند ومنبه المذاكرة', 'Rotation & Study Alarm')}
              </div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400">
                {currentRotDisplay.shortLabel} ·{' '}
                {prefs.alarmEnabled
                  ? t(`المنبه مفعّل (${prefs.alarmTime})`, `Alarm on (${prefs.alarmTime})`)
                  : t(`الساعة ${prefs.alarmTime}`, `Time ${prefs.alarmTime}`)}
              </div>
            </div>
          </div>
          {openSection === 'rotation_alarm' ? (
            <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
          )}
        </button>

        {openSection === 'rotation_alarm' && (
          <div className="border-t border-slate-200/70 dark:border-slate-800/80 divide-y divide-slate-200/70 dark:divide-slate-800/80 animate-fade-in">
            {/* Rotation Picker */}
            <div className="p-3.5 space-y-2">
              <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                {t('تغيير الراوند الحالي', 'Change Current Rotation')}
              </div>
              {isGlassEnabled ? (
                <GlassTabs
                  key={`rot-tabs-${dir}`}
                  aria-label={t('تغيير الراوند الحالي', 'Change current rotation')}
                  size="sm"
                  value={prefs.currentRotation}
                  onValueChange={(next) => setRotation(next)}
                  highlightClassName="bg-cyan-500/22 dark:bg-cyan-500/32 ring-1 ring-inset ring-cyan-500/45"
                  className="w-full [&_button]:flex-1 [&_button]:!px-1"
                  options={ROTATIONS.map((rot) => ({
                    value: rot.id,
                    label: (
                      <span
                        className={
                          prefs.currentRotation === rot.id
                            ? 'text-cyan-800 dark:text-cyan-100'
                            : ''
                        }
                      >
                        {getRotationDisplay(rot, lang).shortLabel}
                      </span>
                    ),
                  }))}
                />
              ) : (
                <div className="grid grid-cols-5 gap-1.5">
                  {ROTATIONS.map((rot) => {
                    const selected = prefs.currentRotation === rot.id;
                    return (
                      <button
                        key={rot.id}
                        type="button"
                        data-sound="soft-tap"
                        onClick={() => setRotation(rot.id)}
                        className={`py-2.5 px-1 rounded-full text-xs font-bold transition active:scale-95 ${
                          selected
                            ? 'bg-gradient-to-l from-cyan-600 to-sky-600 text-white shadow-sm'
                            : 'text-slate-600 dark:text-slate-300 bg-slate-100/70 dark:bg-slate-800/60 hover:bg-slate-200/70 dark:hover:bg-slate-800'
                        }`}
                      >
                        {getRotationDisplay(rot, lang).shortLabel}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Primary Platform-Detected Alarm */}
            {isIosDevice ? renderIosShortcutsAlarmBlock() : renderAndroidAlarmBlock()}

            {/* Optional Secondary Platform Toggle */}
            <div
              className={`px-4 py-2.5 bg-slate-50/60 dark:bg-slate-900/35 ${
                !showOtherAlarmPlatform ? 'rounded-b-[24px]' : ''
              }`}
            >
              <button
                type="button"
                data-sound="soft-tap"
                onClick={() => setShowOtherAlarmPlatform((v) => !v)}
                className="w-full text-[11px] font-semibold text-slate-500 dark:text-slate-400 flex items-center justify-between"
              >
                <span>
                  {isIosDevice
                    ? t(
                        'عرض منبه التطبيق الداخلي (للأندرويد والويب)',
                        'Show built-in app alarm (Android & Web)'
                      )
                    : t(
                        'عرض منبه الآيفون (Apple Shortcuts)',
                        'Show iPhone alarm (Apple Shortcuts)'
                      )}
                </span>
                {showOtherAlarmPlatform ? (
                  <ChevronUp className="w-3.5 h-3.5" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" />
                )}
              </button>
            </div>

            {showOtherAlarmPlatform &&
              (isIosDevice ? renderAndroidAlarmBlock() : renderIosShortcutsAlarmBlock())}
          </div>
        )}
      </section>

      {/* Accordion 2: Appearance & Comfort */}
      <section className="ios-card-quiet overflow-visible">
        <button
          type="button"
          data-sound="soft-tap"
          aria-expanded={openSection === 'comfort'}
          onClick={() => toggleSection('comfort')}
          className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-start"
        >
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 flex items-center justify-center">
              <Palette className="w-4 h-4" />
            </span>
            <div>
              <div className="text-xs font-bold text-slate-900 dark:text-white">
                {t('المظهر والراحة النفسية', 'Appearance & Comfort')}
              </div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400">
                {t(
                  'الزجاج السائل، الثلج، الوضع الليلي، الأصوات، الخط',
                  'Liquid Glass, snow, dark themes, sounds, font size'
                )}
              </div>
            </div>
          </div>
          {openSection === 'comfort' ? (
            <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
          )}
        </button>

        {openSection === 'comfort' && (
          <div className="border-t border-slate-200/70 dark:border-slate-800/80 divide-y divide-slate-200/70 dark:divide-slate-800/80 animate-fade-in">
            {/* Apple Liquid Glass Toggle */}
            <div className="flex items-center justify-between gap-3 px-4 py-3.5">
              <div className="flex items-center gap-2.5 min-w-0">
                <Sparkles className="w-4 h-4 text-cyan-500 shrink-0" aria-hidden="true" />
                <div className="min-w-0">
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-100">
                    {t('الزجاج السائل (Apple Liquid Glass)', 'Apple Liquid Glass')}
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400">
                    {prefs.liquidGlass !== false
                      ? t(
                          'مفعّل — شفافية وانعكاس زجاجي فائق السلاسة',
                          'On — ultra-smooth optical glass translucency'
                        )
                      : t(
                          'هادئ — أسطح معتمة عالية التباين لتوفير البطارية',
                          'Calm — high-contrast matte surfaces for battery saving'
                        )}
                  </div>
                </div>
              </div>
              {renderToggleSwitch(
                prefs.liquidGlass !== false,
                toggleLiquidGlass,
                '#0891b2',
                'bg-cyan-600',
                t('تفعيل أو إيقاف الزجاج السائل Apple Liquid Glass', 'Toggle Apple Liquid Glass')
              )}
            </div>

            {/* Snow Toggle */}
            <div className="flex items-center justify-between gap-3 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <Snowflake className="w-4 h-4 text-sky-500 shrink-0" />
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                  {t('خلفية الثلج والتراكم الثلجي', 'Snowfall & Snowdrift Background')}
                </span>
              </div>
              {renderToggleSwitch(
                prefs.snowEnabled,
                toggleSnow,
                '#0284c7',
                'bg-cyan-600',
                t('تفعيل أو إيقاف خلفية الثلج والتراكم الثلجي', 'Toggle snowfall background')
              )}
            </div>

            {/* 3-Way Theme Mode Selector (Light / Dark / Warm Night Shift) */}
            <div className="px-4 py-3.5 space-y-2.5">
              <div>
                <div className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                  {t('مظهر الإضاءة', 'Lighting Theme')}
                </div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                  {t(
                    'وضع النبطشية يقلل الضوء الأزرق لراحة العين في شيفتات الفجر',
                    'Night Shift reduces blue light for eye comfort during 3 AM shifts'
                  )}
                </div>
              </div>
              {isGlassEnabled ? (
                <GlassTabs
                  key={`theme-tabs-${dir}`}
                  aria-label={t('مظهر الإضاءة', 'Lighting theme')}
                  size="sm"
                  value={prefs.theme}
                  onValueChange={(next) => setThemeMode(next)}
                  highlightClassName={
                    prefs.theme === 'night-shift'
                      ? 'bg-amber-500/22 ring-1 ring-inset ring-amber-400/45'
                      : prefs.theme === 'dark'
                        ? 'bg-indigo-500/25 ring-1 ring-inset ring-indigo-400/45'
                        : 'bg-sky-500/18 ring-1 ring-inset ring-sky-500/40'
                  }
                  className="w-full [&_button]:flex-1"
                  options={[
                    {
                      value: 'light',
                      label: <span>{t('نهاري', 'Light')}</span>,
                      icon: <Sun className="text-amber-500" aria-hidden="true" />,
                    },
                    {
                      value: 'dark',
                      label: <span>{t('ليلي', 'Dark')}</span>,
                      icon: <Moon className="text-indigo-400" aria-hidden="true" />,
                    },
                    {
                      value: 'night-shift',
                      label: <span>{t('نبطشية', 'Night Shift')}</span>,
                      icon: <Sunset className="text-amber-400" aria-hidden="true" />,
                    },
                  ]}
                />
              ) : (
                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    { id: 'light' as const, label: t('نهاري', 'Light'), Icon: Sun },
                    { id: 'dark' as const, label: t('ليلي', 'Dark'), Icon: Moon },
                    { id: 'night-shift' as const, label: t('نبطشية', 'Night Shift'), Icon: Sunset },
                  ].map(({ id, label, Icon }) => {
                    const selected = prefs.theme === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        data-sound="soft-tap"
                        onClick={() => setThemeMode(id)}
                        className={`py-2 px-2 rounded-full text-xs font-bold inline-flex items-center justify-center gap-1.5 transition active:scale-95 ${
                          selected
                            ? id === 'night-shift'
                              ? 'bg-amber-600 text-white shadow-sm'
                              : id === 'dark'
                                ? 'bg-indigo-600 text-white shadow-sm'
                                : 'bg-sky-600 text-white shadow-sm'
                            : 'text-slate-600 dark:text-slate-300 bg-slate-100/80 dark:bg-slate-800/70'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Sound Toggle */}
            <div className="flex items-center justify-between gap-3 px-4 py-3">
              <div className="flex items-center gap-2.5">
                {prefs.soundEnabled ? (
                  <Volume2 className="w-4 h-4 text-cyan-600 dark:text-cyan-400 shrink-0" />
                ) : (
                  <VolumeX className="w-4 h-4 text-slate-400 shrink-0" />
                )}
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                  {t('الأصوات النفسية المريحة', 'Calming UI Sounds')}
                </span>
              </div>
              {renderToggleSwitch(
                prefs.soundEnabled,
                toggleSound,
                '#0891b2',
                'bg-cyan-600',
                t('تفعيل أو إيقاف الأصوات النفسية المريحة', 'Toggle calming UI sounds')
              )}
            </div>

            {/* Haptics Toggle */}
            <div className="flex items-center justify-between gap-3 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <Vibrate className="w-4 h-4 text-emerald-500 shrink-0" />
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                  {t('الاهتزاز اللمسي الخفيف', 'Gentle Haptic Feedback')}
                </span>
              </div>
              {renderToggleSwitch(
                prefs.hapticsEnabled,
                toggleHaptics,
                '#059669',
                'bg-emerald-600',
                t('تفعيل أو إيقاف الاهتزاز اللمسي الخفيف', 'Toggle haptic feedback')
              )}
            </div>

            {/* Font Scale */}
            <div className="flex items-center justify-between gap-3 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <Type className="w-4 h-4 text-violet-500 shrink-0" />
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                  {t('حجم خط القراءة', 'Reading Font Size')}
                </span>
              </div>
              {isGlassEnabled ? (
                <GlassTabs<'normal' | 'large'>
                  key={`font-tabs-${dir}`}
                  aria-label={t('حجم خط القراءة', 'Reading font size')}
                  size="sm"
                  value={prefs.fontScale}
                  onValueChange={(next) => setFontScale(next)}
                  className="shrink-0"
                  options={[
                    { value: 'normal', label: t('عادي', 'Normal') },
                    { value: 'large', label: t('كبير', 'Large') },
                  ]}
                />
              ) : (
                <div className="inline-flex rounded-xl bg-slate-200/75 dark:bg-slate-900/70 p-0.5 shrink-0">
                  <button
                    type="button"
                    data-sound="soft-tap"
                    onClick={() => setFontScale('normal')}
                    className={`px-3 py-1 rounded-lg text-[11px] font-bold transition ${
                      prefs.fontScale === 'normal'
                        ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {t('عادي', 'Normal')}
                  </button>
                  <button
                    type="button"
                    data-sound="soft-tap"
                    onClick={() => setFontScale('large')}
                    className={`px-3 py-1 rounded-lg text-[11px] font-bold transition ${
                      prefs.fontScale === 'large'
                        ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {t('كبير', 'Large')}
                  </button>
                </div>
              )}
            </div>

            {/* Re-run Onboarding */}
            <div className="px-4 py-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Wand2 className="w-4 h-4 text-cyan-500 shrink-0" />
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                  {t('جولة الإعداد الشخصي السريع', 'Quick Personal Setup Tour')}
                </span>
              </div>
              {isGlassEnabled ? (
                <GlassButton
                  material="clear"
                  size="sm"
                  data-sound="soft-tap"
                  onClick={reopenOnboarding}
                  className="!px-3.5 text-[11px] font-bold shrink-0"
                >
                  {t('إعادة الجولة', 'Restart Tour')}
                </GlassButton>
              ) : (
                <button
                  type="button"
                  data-sound="soft-tap"
                  onClick={reopenOnboarding}
                  className="ios-btn-subtle px-3.5 py-1.5 text-[11px]"
                >
                  {t('إعادة الجولة', 'Restart Tour')}
                </button>
              )}
            </div>
          </div>
        )}
      </section>

      {/* Accordion 3: Account, Subscription & Sync */}
      <section className="ios-card-quiet overflow-hidden">
        <button
          type="button"
          data-sound="soft-tap"
          aria-expanded={openSection === 'account'}
          onClick={() => toggleSection('account')}
          className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-start"
        >
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4" />
            </span>
            <div>
              <div className="text-xs font-bold text-slate-900 dark:text-white">
                {t('الحساب والاشتراك والمزامنة', 'Account, Subscription & Sync')}
              </div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400">
                {t(
                  'تفعيل الكود، حساب السحابة، المزامنة الأوفلاين',
                  'Activation code, cloud account, offline sync'
                )}
              </div>
            </div>
          </div>
          {openSection === 'account' ? (
            <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
          )}
        </button>

        {openSection === 'account' && (
          <div className="border-t border-slate-200/70 dark:border-slate-800/80 p-4 space-y-3.5 animate-fade-in">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-100">
                <Cloud className="w-4 h-4 text-cyan-500" />
                <span>{t('المزامنة السحابية', 'Cloud Sync')}</span>
              </div>
              <button
                type="button"
                data-sound="soft-tap"
                onClick={() => syncWithSupabaseNow()}
                className="text-[11px] font-semibold text-cyan-700 dark:text-cyan-300 inline-flex items-center gap-1"
              >
                <RefreshCw className={`w-3 h-3 ${syncStatus === 'syncing' ? 'animate-spin' : ''}`} />
                <span>
                  {syncStatus === 'synced'
                    ? t('متزامن ✓', 'Synced ✓')
                    : t('مزامنة الآن', 'Sync Now')}
                </span>
              </button>
            </div>

            {isSupabaseConfigured ? (
              profile.isLocalGuest ? (
                <form onSubmit={onAuthSubmit} className="space-y-2">
                  <div className="grid grid-cols-2 gap-1 p-0.5 rounded-xl bg-slate-100 dark:bg-slate-900/70 text-[11px] font-bold">
                    <button
                      type="button"
                      onClick={() => setAuthMode('login')}
                      className={`py-1.5 rounded-lg transition ${
                        authMode === 'login'
                          ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                          : 'text-slate-500'
                      }`}
                    >
                      {t('تسجيل الدخول', 'Sign In')}
                    </button>
                    <button
                      type="button"
                      onClick={() => setAuthMode('signup')}
                      className={`py-1.5 rounded-lg transition ${
                        authMode === 'signup'
                          ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                          : 'text-slate-500'
                      }`}
                    >
                      {t('حساب جديد (7 أيام)', 'New Account (7d)')}
                    </button>
                  </div>

                  {authMode === 'signup' && (
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={t('الاسم (مثلاً: د. أحمد)', 'Name (e.g., Dr. Ahmed)')}
                      className="w-full rounded-xl bg-slate-50 dark:bg-slate-900/75 border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs"
                    />
                  )}
                  <input
                    type="email"
                    required
                    dir="ltr"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="doctor@example.com"
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-900/75 border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs"
                  />
                  <input
                    type="password"
                    required
                    minLength={6}
                    dir="ltr"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={t('كلمة المرور', 'Password')}
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-900/75 border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs"
                  />
                  <button
                    type="submit"
                    disabled={authLoading}
                    data-sound="soft-tap"
                    className="ios-btn-primary w-full py-2.5 text-xs"
                  >
                    <LogIn className="w-3.5 h-3.5" />
                    <span>
                      {authLoading
                        ? t('جاري المعالجة...', 'Processing...')
                        : authMode === 'signup'
                          ? t('إنشاء حساب', 'Create Account')
                          : t('دخول', 'Sign In')}
                    </span>
                  </button>
                  {authMsg && (
                    <p className={`text-[11px] ${authMsg.ok ? 'text-emerald-500' : 'text-rose-500'}`}>
                      {authMsg.text}
                    </p>
                  )}
                </form>
              ) : (
                <div className="flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <UserCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span className="truncate font-semibold text-slate-800 dark:text-slate-100">
                      {profile.email}
                    </span>
                  </div>
                  <button
                    type="button"
                    data-sound="soft-tap"
                    onClick={handleSignOut}
                    className="text-rose-600 dark:text-rose-400 font-bold inline-flex items-center gap-1 shrink-0"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>{t('خروج', 'Sign Out')}</span>
                  </button>
                </div>
              )
            ) : (
              <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                <span>{t('الوضع المحلي أوفلاين مفعّل', 'Local offline mode active')}</span>
                <button
                  type="button"
                  data-sound="soft-tap"
                  onClick={simulateTrialToggleForPreview}
                  className="font-bold text-cyan-700 dark:text-cyan-300 underline shrink-0"
                >
                  {isPremiumUnlocked && !profile.isSubscribed
                    ? t('معاينة انتهاء التجربة', 'Preview Trial Expiry')
                    : t('إعادة 7 أيام للمعاينة', 'Reset 7-Day Preview')}
                </button>
              </div>
            )}

            {!profile.isSubscribed && (
              <form
                onSubmit={onRedeem}
                className="space-y-2 pt-3 border-t border-slate-200/70 dark:border-slate-800/80"
              >
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <KeyRound className="w-3.5 h-3.5 text-slate-400 absolute start-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      dir="auto"
                      value={activationCode}
                      onChange={(e) => setActivationCode(e.target.value.toUpperCase())}
                      placeholder={t(
                        'كود التفعيل (InstaPay / فودافون كاش)',
                        'Activation code (InstaPay / Vodafone Cash)'
                      )}
                      className="w-full rounded-xl bg-slate-50 dark:bg-slate-900/75 border border-slate-200 dark:border-slate-700 ps-8 pe-3 py-2 text-xs font-mono"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={redeeming || !activationCode.trim()}
                    data-sound="soft-tap"
                    className="ios-btn-primary px-4 py-2 text-xs shrink-0 disabled:opacity-45"
                  >
                    {t('تفعيل', 'Activate')}
                  </button>
                </div>
                {codeMsg && (
                  <div
                    className={`text-[11px] flex items-center gap-1 ${
                      codeMsg.ok
                        ? 'text-emerald-700 dark:text-emerald-300'
                        : 'text-rose-700 dark:text-rose-300'
                    }`}
                  >
                    {codeMsg.ok && <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />}
                    <span>{codeMsg.text}</span>
                  </div>
                )}
              </form>
            )}
          </div>
        )}
      </section>
    </div>
  );
};
