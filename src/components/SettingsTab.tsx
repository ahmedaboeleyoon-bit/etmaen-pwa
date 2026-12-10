import React, { useMemo, useRef, useState } from 'react';
import {
  BellRing,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Cloud,
  Download,
  Edit3,
  KeyRound,
  LogIn,
  LogOut,
  Moon,
  Palette,
  RefreshCw,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Snowflake,
  Sparkles,
  Sun,
  Type,
  Upload,
  UserCheck,
  Vibrate,
  Volume2,
  VolumeX,
  Wand2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ROTATIONS } from '../types';
import { SnowDrift } from './SnowDrift';
import { isSupabaseConfigured } from '../lib/supabase';
import { getUserGeminiKey, saveUserGeminiKey } from '../lib/gemini';
import { Switch as GlassSwitch } from '@/components/liquid-glass/controls/Switch';
import { GlassButton, GlassTabs } from '@/components/liquid-glass';

type AccordionId = 'rotation_alarm' | 'comfort' | 'account' | 'advanced';

export const SettingsTab: React.FC = () => {
  const {
    prefs,
    toggleTheme,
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
    exportAllData,
    importDataFromText,
    updateDisplayName,
    reopenOnboarding,
  } = useApp();

  const isIosDevice = useMemo(
    () => typeof navigator !== 'undefined' && /iPhone|iPad|iPod/i.test(navigator.userAgent),
    []
  );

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

  const [importMsg, setImportMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [geminiKeyInput, setGeminiKeyInput] = useState(() => getUserGeminiKey());
  const [geminiKeySavedMsg, setGeminiKeySavedMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const lastGlassSwitchToggleAtRef = useRef<number>(0);

  const isGlassEnabled = prefs.liquidGlass !== false;
  const currentRot = ROTATIONS.find((r) => r.id === prefs.currentRotation) || ROTATIONS[0];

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
            ? `${fallbackBgClass} justify-start`
            : 'bg-slate-300 dark:bg-slate-700 justify-end'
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

  const onSaveGeminiKey = (e: React.FormEvent) => {
    e.preventDefault();
    saveUserGeminiKey(geminiKeyInput);
    setGeminiKeySavedMsg(
      geminiKeyInput.trim()
        ? 'تم حفظ المفتاح الشخصي على جهازك بنجاح ✨'
        : 'تم مسح المفتاح الشخصي وسيستخدم التطبيق خادم Vercel.'
    );
  };

  const shortcutsUrl = `shortcuts://run-shortcut?name=SetStudyAlarm&input=${encodeURIComponent(
    prefs.alarmTime
  )}`;

  const onAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthMsg(null);
    try {
      if (authMode === 'signup') {
        await handleSignUp(email, password, fullName || 'دكتور امتياز');
        setAuthMsg({
          ok: true,
          text: 'تم إنشاء الحساب وبدء فترة التجربة المجانية 7 أيام تلقائياً!',
        });
      } else {
        await handleSignIn(email, password);
        setAuthMsg({ ok: true, text: 'تم تسجيل الدخول ومزامنة بياناتك بنجاح ✨' });
      }
      setPassword('');
    } catch (err) {
      setAuthMsg({
        ok: false,
        text: err instanceof Error ? err.message : 'تعذر إتمام العملية، تأكد من البيانات.',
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
      setCodeMsg({ ok: res.success, text: res.message });
      if (res.success) setActivationCode('');
    } finally {
      setRedeeming(false);
    }
  };

  const onFileImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImportMsg(null);
    try {
      const text = await file.text();
      const { importedTopicsCount } = importDataFromText(text);
      setImportMsg({
        ok: true,
        text: `تم استيراد ${importedTopicsCount} موضوع بنجاح وحفظهم أوفلاين.`,
      });
    } catch (err) {
      setImportMsg({
        ok: false,
        text: err instanceof Error ? err.message : 'فشل قراءة ملف JSON.',
      });
    } finally {
      e.target.value = '';
    }
  };

  const renderAndroidAlarmBlock = () => (
    <div className="p-4 space-y-3">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <BellRing className="w-4 h-4 text-teal-500 shrink-0" />
          <div>
            <div className="text-xs font-bold text-slate-800 dark:text-slate-100">
              منبه التطبيق الفعلي (صوت عالي للأندرويد)
            </div>
            <div className="text-[10px] text-slate-500 dark:text-slate-400">
              يعمل بصوت منبه عالي (Alarm Stream) حتى في الخلفية
            </div>
          </div>
        </div>
        {renderToggleSwitch(
          prefs.alarmEnabled,
          toggleAlarmEnabled,
          '#0d9488',
          'bg-teal-600',
          'تفعيل أو إيقاف منبه التطبيق الفعلي'
        )}
      </div>

      <div className="flex items-center gap-2.5">
        <input
          type="time"
          aria-label="ميعاد المذاكرة اليومي"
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
            جرّب الصوت
          </GlassButton>
        ) : (
          <button
            type="button"
            onClick={() => testLoudAlarmNow()}
            className="ios-btn-subtle px-3.5 py-2.5 text-xs shrink-0 border border-teal-500/25 text-teal-700 dark:text-teal-300"
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>جرّب الصوت</span>
          </button>
        )}
      </div>

      {alarmStatusMsg && (
        <p className="text-[11px] text-teal-700 dark:text-teal-300 leading-5">
          {alarmStatusMsg}
        </p>
      )}
    </div>
  );

  const renderIosShortcutsAlarmBlock = () => (
    <div className="p-4 space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-100">
          <Smartphone className="w-4 h-4 text-amber-500 shrink-0" />
          <span>منبه الآيفون (Apple Shortcuts)</span>
        </div>
        {isGlassEnabled ? (
          <GlassButton
            asChild
            material="tinted"
            size="sm"
            className="bg-cyan-600 text-white text-[11px] font-bold !px-3.5 shrink-0"
          >
            <a href={shortcutsUrl} data-sound="soft-tap">
              ضبط على الآيفون
            </a>
          </GlassButton>
        ) : (
          <a
            href={shortcutsUrl}
            data-sound="soft-tap"
            className="ios-btn-primary px-3 py-2 text-[11px] shrink-0"
          >
            ضبط على الآيفون
          </a>
        )}
      </div>

      {isIosDevice && !showOtherAlarmPlatform && (
        <div className="flex items-center gap-2 pt-1">
          <span className="text-[11px] text-slate-500 dark:text-slate-400">ميعاد الاختصار:</span>
          <input
            type="time"
            aria-label="ميعاد منبه الآيفون"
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
        <span>خطوات إعداد اختصار SetStudyAlarm</span>
        {showShortcutGuide ? (
          <ChevronUp className="w-3.5 h-3.5" />
        ) : (
          <ChevronDown className="w-3.5 h-3.5" />
        )}
      </button>

      {showShortcutGuide && (
        <div className="rounded-xl bg-amber-50/75 dark:bg-amber-950/25 border border-amber-200/60 dark:border-amber-800/40 p-3 text-[11px] text-slate-700 dark:text-slate-300 leading-6 animate-fade-in">
          <ol className="list-decimal list-inside space-y-1">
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
              د.
            </div>
            <div className="min-w-0 flex-1">
              {editingName ? (
                <form onSubmit={onSaveName} className="flex items-center gap-1.5">
                  <input
                    type="text"
                    value={nameDraft}
                    onChange={(e) => setNameDraft(e.target.value)}
                    placeholder="اكتب اسمك..."
                    className="flex-1 min-w-0 rounded-xl bg-slate-100 dark:bg-slate-900/80 border border-cyan-400/50 px-2.5 py-1 text-xs font-bold text-slate-900 dark:text-white"
                  />
                  <button
                    type="submit"
                    aria-label="حفظ الاسم"
                    className="w-7 h-7 rounded-xl bg-cyan-600 text-white flex items-center justify-center shrink-0"
                  >
                    <Check className="w-3.5 h-3.5" />
                  </button>
                </form>
              ) : (
                <div className="flex items-center gap-1.5">
                  <h2 className="text-sm font-bold text-slate-900 dark:text-white truncate">
                    {profile.fullName}
                  </h2>
                  <button
                    type="button"
                    data-sound="soft-tap"
                    aria-label="تعديل الاسم"
                    onClick={() => {
                      setNameDraft(profile.fullName);
                      setEditingName(true);
                    }}
                    className="text-slate-400 hover:text-cyan-500 p-1 shrink-0"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                الراوند الحالي: <strong className="text-cyan-700 dark:text-cyan-300">{currentRot.label}</strong>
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
              ? 'مشترك ✨'
              : isPremiumUnlocked
                ? `تجربة (${trialDaysLeft}ي)`
                : 'منتهية'}
          </span>
        </div>
      </section>

      {/* Accordion 1: Rotation & Smart Study Alarm */}
      <section className="ios-card-quiet overflow-visible">
        <button
          type="button"
          data-sound="soft-tap"
          aria-expanded={openSection === 'rotation_alarm'}
          onClick={() => toggleSection('rotation_alarm')}
          className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-right"
        >
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-teal-500/15 text-teal-600 dark:text-teal-300 flex items-center justify-center">
              <BellRing className="w-4 h-4" />
            </span>
            <div>
              <div className="text-xs font-bold text-slate-900 dark:text-white">
                الراوند ومنبه المذاكرة
              </div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400">
                {currentRot.shortLabel} · {prefs.alarmEnabled ? `المنبه مفعّل (${prefs.alarmTime})` : `الساعة ${prefs.alarmTime}`}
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
                تغيير الراوند الحالي
              </div>
              {isGlassEnabled ? (
                <GlassTabs
                  aria-label="تغيير الراوند الحالي"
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
                        {rot.shortLabel}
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
                        {rot.shortLabel}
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
                    ? 'عرض منبه التطبيق الداخلي (للأندرويد والويب)'
                    : 'عرض منبه الآيفون (Apple Shortcuts)'}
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
          className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-right"
        >
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 flex items-center justify-center">
              <Palette className="w-4 h-4" />
            </span>
            <div>
              <div className="text-xs font-bold text-slate-900 dark:text-white">
                المظهر والراحة النفسية
              </div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400">
                الزجاج السائل، الثلج، الوضع الليلي، الأصوات، الخط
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
                    الزجاج السائل (Apple Liquid Glass)
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400">
                    {prefs.liquidGlass !== false
                      ? 'مفعّل — شفافية وانعكاس زجاجي فائق السلاسة'
                      : 'هادئ — أسطح معتمة عالية التباين لتوفير البطارية'}
                  </div>
                </div>
              </div>
              {renderToggleSwitch(
                prefs.liquidGlass !== false,
                toggleLiquidGlass,
                '#0891b2',
                'bg-cyan-600',
                'تفعيل أو إيقاف الزجاج السائل Apple Liquid Glass'
              )}
            </div>

            {/* Snow Toggle */}
            <div className="flex items-center justify-between gap-3 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <Snowflake className="w-4 h-4 text-sky-500 shrink-0" />
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                  خلفية الثلج والتراكم الثلجي
                </span>
              </div>
              {renderToggleSwitch(
                prefs.snowEnabled,
                toggleSnow,
                '#0284c7',
                'bg-cyan-600',
                'تفعيل أو إيقاف خلفية الثلج والتراكم الثلجي'
              )}
            </div>

            {/* Theme Toggle */}
            <div className="flex items-center justify-between gap-3 px-4 py-3">
              <div className="flex items-center gap-2.5">
                {prefs.theme === 'dark' ? (
                  <Moon className="w-4 h-4 text-indigo-400 shrink-0" />
                ) : (
                  <Sun className="w-4 h-4 text-amber-500 shrink-0" />
                )}
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                  الوضع الليلي
                </span>
              </div>
              {renderToggleSwitch(
                prefs.theme === 'dark',
                toggleTheme,
                '#4f46e5',
                'bg-indigo-600',
                'تفعيل أو إيقاف الوضع الليلي'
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
                  الأصوات النفسية المريحة
                </span>
              </div>
              {renderToggleSwitch(
                prefs.soundEnabled,
                toggleSound,
                '#0891b2',
                'bg-cyan-600',
                'تفعيل أو إيقاف الأصوات النفسية المريحة'
              )}
            </div>

            {/* Haptics Toggle */}
            <div className="flex items-center justify-between gap-3 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <Vibrate className="w-4 h-4 text-emerald-500 shrink-0" />
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                  الاهتزاز اللمسي الخفيف
                </span>
              </div>
              {renderToggleSwitch(
                prefs.hapticsEnabled,
                toggleHaptics,
                '#059669',
                'bg-emerald-600',
                'تفعيل أو إيقاف الاهتزاز اللمسي الخفيف'
              )}
            </div>

            {/* Font Scale */}
            <div className="flex items-center justify-between gap-3 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <Type className="w-4 h-4 text-violet-500 shrink-0" />
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                  حجم خط القراءة
                </span>
              </div>
              {isGlassEnabled ? (
                <GlassTabs<'normal' | 'large'>
                  aria-label="حجم خط القراءة"
                  size="sm"
                  value={prefs.fontScale}
                  onValueChange={(next) => setFontScale(next)}
                  className="shrink-0"
                  options={[
                    { value: 'normal', label: 'عادي' },
                    { value: 'large', label: 'كبير' },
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
                    عادي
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
                    كبير
                  </button>
                </div>
              )}
            </div>

            {/* Re-run Onboarding */}
            <div className="px-4 py-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Wand2 className="w-4 h-4 text-cyan-500 shrink-0" />
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                  جولة الإعداد الشخصي السريع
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
                  إعادة الجولة
                </GlassButton>
              ) : (
                <button
                  type="button"
                  data-sound="soft-tap"
                  onClick={reopenOnboarding}
                  className="ios-btn-subtle px-3.5 py-1.5 text-[11px]"
                >
                  إعادة الجولة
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
          className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-right"
        >
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4" />
            </span>
            <div>
              <div className="text-xs font-bold text-slate-900 dark:text-white">
                الحساب والاشتراك والمزامنة
              </div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400">
                تفعيل الكود، حساب السحابة، المزامنة الأوفلاين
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
                <span>المزامنة السحابية</span>
              </div>
              <button
                type="button"
                data-sound="soft-tap"
                onClick={() => syncWithSupabaseNow()}
                className="text-[11px] font-semibold text-cyan-700 dark:text-cyan-300 inline-flex items-center gap-1"
              >
                <RefreshCw className={`w-3 h-3 ${syncStatus === 'syncing' ? 'animate-spin' : ''}`} />
                <span>{syncStatus === 'synced' ? 'متزامن ✓' : 'مزامنة الآن'}</span>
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
                      تسجيل الدخول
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
                      حساب جديد (7 أيام)
                    </button>
                  </div>

                  {authMode === 'signup' && (
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="الاسم (مثلاً: د. أحمد)"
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
                    placeholder="كلمة المرور"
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
                        ? 'جاري المعالجة...'
                        : authMode === 'signup'
                          ? 'إنشاء حساب'
                          : 'دخول'}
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
                    <span>خروج</span>
                  </button>
                </div>
              )
            ) : (
              <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                <span>الوضع المحلي أوفلاين مفعّل</span>
                <button
                  type="button"
                  data-sound="soft-tap"
                  onClick={simulateTrialToggleForPreview}
                  className="font-bold text-cyan-700 dark:text-cyan-300 underline shrink-0"
                >
                  {isPremiumUnlocked && !profile.isSubscribed
                    ? 'معاينة انتهاء التجربة'
                    : 'إعادة 7 أيام للمعاينة'}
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
                    <KeyRound className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      dir="ltr"
                      value={activationCode}
                      onChange={(e) => setActivationCode(e.target.value.toUpperCase())}
                      placeholder="كود التفعيل (InstaPay / فودافون كاش)"
                      className="w-full rounded-xl bg-slate-50 dark:bg-slate-900/75 border border-slate-200 dark:border-slate-700 pr-8 pl-3 py-2 text-xs font-mono"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={redeeming || !activationCode.trim()}
                    data-sound="soft-tap"
                    className="ios-btn-primary px-4 py-2 text-xs shrink-0 disabled:opacity-45"
                  >
                    تفعيل
                  </button>
                </div>
                {codeMsg && (
                  <div
                    className={`text-[11px] flex items-center gap-1 ${
                      codeMsg.ok ? 'text-emerald-500' : 'text-rose-500'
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

      {/* Accordion 4: Advanced Settings (Developer Tools — Collapsed by default) */}
      <section className="ios-card-quiet overflow-hidden">
        <button
          type="button"
          data-sound="soft-tap"
          aria-expanded={openSection === 'advanced'}
          onClick={() => toggleSection('advanced')}
          className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-right"
        >
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-slate-500/15 text-slate-600 dark:text-slate-300 flex items-center justify-center">
              <SlidersHorizontal className="w-4 h-4" />
            </span>
            <div>
              <div className="text-xs font-bold text-slate-900 dark:text-white">
                إعدادات متقدمة (للمطور)
              </div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400">
                النسخ الاحتياطي JSON وإعدادات المطور
              </div>
            </div>
          </div>
          {openSection === 'advanced' ? (
            <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
          )}
        </button>

        {openSection === 'advanced' && (
          <div className="border-t border-slate-200/70 dark:border-slate-800/80 divide-y divide-slate-200/70 dark:divide-slate-800/80 animate-fade-in">
            {/* Import / Export JSON */}
            <div className="p-4 space-y-2.5">
              <div className="text-xs font-bold text-slate-800 dark:text-slate-100">
                تغذية المواضيع والنسخ الاحتياطي (JSON)
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/json,.json"
                  onChange={onFileImport}
                  className="hidden"
                />
                <button
                  type="button"
                  data-sound="soft-tap"
                  onClick={() => fileInputRef.current?.click()}
                  className="ios-btn-subtle py-2.5 text-xs"
                >
                  <Upload className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
                  <span>Import JSON</span>
                </button>
                <button
                  type="button"
                  data-sound="soft-tap"
                  onClick={exportAllData}
                  className="ios-btn-subtle py-2.5 text-xs"
                >
                  <Download className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>Export JSON</span>
                </button>
              </div>
              {importMsg && (
                <p
                  className={`text-[11px] ${
                    importMsg.ok
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-rose-600 dark:text-rose-400'
                  }`}
                >
                  {importMsg.text}
                </p>
              )}
            </div>

            {/* Optional Gemini API Key Override */}
            <div className="p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-100">
                  <Sparkles className="w-4 h-4 text-cyan-500 shrink-0" />
                  <span>محرك الإجابات السحابية المتقدم</span>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-700 dark:text-cyan-300">
                  {geminiKeyInput.trim() ? 'مفتاح محلي مفعّل ✓' : 'خادم آمن'}
                </span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-5">
                يتصل تلقائياً بخادم Vercel الآمن (عند إضافة <code dir="ltr">GEMINI_API_KEY</code>)، أو يمكنك لصق مفتاحك من Google AI Studio هنا للتجربة الفورية على جهازك:
              </p>
              <form onSubmit={onSaveGeminiKey} className="flex gap-2">
                <input
                  type="password"
                  dir="ltr"
                  value={geminiKeyInput}
                  onChange={(e) => {
                    setGeminiKeyInput(e.target.value);
                    setGeminiKeySavedMsg(null);
                  }}
                  placeholder="AIzaSy... (اختياري للتجربة الفورية)"
                  className="flex-1 rounded-xl bg-slate-50 dark:bg-slate-900/75 border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs font-mono"
                />
                <button
                  type="submit"
                  data-sound="soft-tap"
                  className="ios-btn-primary px-4 py-2 text-xs shrink-0"
                >
                  حفظ
                </button>
              </form>
              {geminiKeySavedMsg && (
                <p className="text-[11px] text-emerald-600 dark:text-emerald-400">
                  {geminiKeySavedMsg}
                </p>
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
