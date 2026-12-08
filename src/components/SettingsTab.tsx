import React, { useRef, useState } from 'react';
import {
  BellRing,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Cloud,
  Download,
  KeyRound,
  LogIn,
  LogOut,
  Moon,
  RefreshCw,
  ShieldCheck,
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
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ROTATIONS } from '../types';
import { SnowDrift } from './SnowDrift';
import { isSupabaseConfigured } from '../lib/supabase';
import { GEMINI_MODEL, getUserGeminiKey, saveUserGeminiKey } from '../lib/gemini';

export const SettingsTab: React.FC = () => {
  const {
    prefs,
    toggleTheme,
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
  } = useApp();

  const [showShortcutGuide, setShowShortcutGuide] = useState(false);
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

  const onSaveGeminiKey = (e: React.FormEvent) => {
    e.preventDefault();
    saveUserGeminiKey(geminiKeyInput);
    setGeminiKeySavedMsg(
      geminiKeyInput.trim()
        ? `تم حفظ مفتاح ${GEMINI_MODEL} على جهازك بنجاح ✨ جرّب الآن تبويب «اسألني»!`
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

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Group 1: Current Rotation */}
      <div>
        <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400 px-2 mb-2">
          الراوند الحالي في الامتياز
        </div>
        <section className="ios-card p-3.5 overflow-visible">
          <SnowDrift enabled={prefs.snowEnabled} seed={0} />
          <div className="grid grid-cols-5 gap-1.5">
            {ROTATIONS.map((rot) => {
              const selected = prefs.currentRotation === rot.id;
              return (
                <button
                  key={rot.id}
                  type="button"
                  data-sound="soft-tap"
                  onClick={() => setRotation(rot.id)}
                  className={`py-2.5 px-1 rounded-2xl text-xs font-bold transition active:scale-95 ${
                    selected
                      ? 'bg-gradient-to-l from-cyan-600 to-sky-600 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100/80 dark:hover:bg-slate-800/70'
                  }`}
                >
                  {rot.shortLabel}
                </button>
              );
            })}
          </div>
        </section>
      </div>

      {/* Group 2: iOS Grouped Comfort & Appearance List */}
      <div>
        <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400 px-2 mb-2">
          المظهر والراحة النفسية
        </div>
        <section className="ios-card-quiet divide-y divide-slate-200/70 dark:divide-slate-800/80 overflow-hidden">
          {/* Snow Toggle */}
          <div className="flex items-center justify-between gap-3 px-4 py-3">
            <div className="flex items-center gap-2.5">
              <Snowflake className="w-4 h-4 text-sky-500 shrink-0" />
              <span className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                خلفية الثلج والتراكم الثلجي
              </span>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={prefs.snowEnabled}
              data-sound="soft-tap"
              onClick={toggleSnow}
              className={`w-11 h-6 rounded-full p-0.5 transition-colors flex items-center shrink-0 ${
                prefs.snowEnabled
                  ? 'bg-cyan-600 justify-start'
                  : 'bg-slate-300 dark:bg-slate-700 justify-end'
              }`}
            >
              <span className="w-5 h-5 rounded-full bg-white shadow-sm block" />
            </button>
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
            <button
              type="button"
              role="switch"
              aria-checked={prefs.theme === 'dark'}
              data-sound="soft-tap"
              onClick={toggleTheme}
              className={`w-11 h-6 rounded-full p-0.5 transition-colors flex items-center shrink-0 ${
                prefs.theme === 'dark'
                  ? 'bg-indigo-600 justify-start'
                  : 'bg-slate-300 dark:bg-slate-700 justify-end'
              }`}
            >
              <span className="w-5 h-5 rounded-full bg-white shadow-sm block" />
            </button>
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
            <button
              type="button"
              role="switch"
              aria-checked={prefs.soundEnabled}
              data-sound="soft-tap"
              onClick={toggleSound}
              className={`w-11 h-6 rounded-full p-0.5 transition-colors flex items-center shrink-0 ${
                prefs.soundEnabled
                  ? 'bg-cyan-600 justify-start'
                  : 'bg-slate-300 dark:bg-slate-700 justify-end'
              }`}
            >
              <span className="w-5 h-5 rounded-full bg-white shadow-sm block" />
            </button>
          </div>

          {/* Haptics Toggle */}
          <div className="flex items-center justify-between gap-3 px-4 py-3">
            <div className="flex items-center gap-2.5">
              <Vibrate className="w-4 h-4 text-emerald-500 shrink-0" />
              <span className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                الاهتزاز اللمسي الخفيف
              </span>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={prefs.hapticsEnabled}
              data-sound="soft-tap"
              onClick={toggleHaptics}
              className={`w-11 h-6 rounded-full p-0.5 transition-colors flex items-center shrink-0 ${
                prefs.hapticsEnabled
                  ? 'bg-emerald-600 justify-start'
                  : 'bg-slate-300 dark:bg-slate-700 justify-end'
              }`}
            >
              <span className="w-5 h-5 rounded-full bg-white shadow-sm block" />
            </button>
          </div>

          {/* Font Scale */}
          <div className="flex items-center justify-between gap-3 px-4 py-3">
            <div className="flex items-center gap-2.5">
              <Type className="w-4 h-4 text-violet-500 shrink-0" />
              <span className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                حجم خط القراءة
              </span>
            </div>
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
          </div>
        </section>
      </div>

      {/* Group 3: Dual Study Alarm (Android Loud In-App Alarm + iPhone Shortcuts) & Backup */}
      <div>
        <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400 px-2 mb-2">
          منبه المذاكرة (أندرويد + آيفون) والبيانات
        </div>
        <section className="ios-card-quiet divide-y divide-slate-200/70 dark:divide-slate-800/80 overflow-hidden">
          {/* Shared Time Picker + Android/In-App Loud Alarm */}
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
              <button
                type="button"
                role="switch"
                aria-checked={prefs.alarmEnabled}
                data-sound="soft-tap"
                onClick={() => toggleAlarmEnabled()}
                className={`w-11 h-6 rounded-full p-0.5 transition-colors flex items-center shrink-0 ${
                  prefs.alarmEnabled
                    ? 'bg-teal-600 justify-start'
                    : 'bg-slate-300 dark:bg-slate-700 justify-end'
                }`}
              >
                <span className="w-5 h-5 rounded-full bg-white shadow-sm block" />
              </button>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="time"
                aria-label="ميعاد المذاكرة اليومي"
                value={prefs.alarmTime}
                onChange={(e) => setAlarmTime(e.target.value)}
                className="flex-1 rounded-xl bg-slate-100/80 dark:bg-slate-900/75 border border-slate-200/70 dark:border-slate-700/70 px-3 py-2 text-xs font-bold text-slate-900 dark:text-white"
              />
              <button
                type="button"
                onClick={() => testLoudAlarmNow()}
                className="ios-btn-subtle px-3.5 py-2.5 text-xs shrink-0 border border-teal-500/25 text-teal-700 dark:text-teal-300"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>جرّب الصوت</span>
              </button>
            </div>

            {alarmStatusMsg && (
              <p className="text-[11px] text-teal-700 dark:text-teal-300 leading-5">
                {alarmStatusMsg}
              </p>
            )}
          </div>

          {/* iPhone Shortcuts Alarm (Preserved cleanly) */}
          <div className="p-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-100">
                <Smartphone className="w-4 h-4 text-amber-500 shrink-0" />
                <span>منبه الآيفون (Apple Shortcuts)</span>
              </div>
              <a
                href={shortcutsUrl}
                data-sound="soft-tap"
                className="ios-btn-primary px-3 py-2 text-[11px] shrink-0"
              >
                ضبط على الآيفون
              </a>
            </div>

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
                    <code dir="ltr" className="font-bold">SetStudyAlarm</code>.
                  </li>
                  <li>
                    أضف <strong>Get Dates from Input</strong> (من <strong>Shortcut Input</strong>) ثم{' '}
                    <strong>Add Alarm</strong> بالتكرار اليومي.
                  </li>
                </ol>
              </div>
            )}
          </div>

          {/* Import / Export / Sync */}
          <div className="p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-100">
                <Cloud className="w-4 h-4 text-cyan-500" />
                <span>تغذية المواضيع والنسخ الاحتياطي</span>
              </div>
              <button
                type="button"
                data-sound="soft-tap"
                onClick={() => syncWithSupabaseNow()}
                className="text-[11px] font-semibold text-cyan-700 dark:text-cyan-300 inline-flex items-center gap-1"
              >
                <RefreshCw className={`w-3 h-3 ${syncStatus === 'syncing' ? 'animate-spin' : ''}`} />
                <span>{syncStatus === 'synced' ? 'متزامن ✓' : 'مزامنة'}</span>
              </button>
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
        </section>
      </div>

      {/* Group 4: Gemini 4 Hydrogen AI Key (Optional client override / instant testing) */}
      <div>
        <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400 px-2 mb-2">
          الذكاء الاصطناعي ({GEMINI_MODEL})
        </div>
        <section className="ios-card-quiet p-4 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-100">
              <Sparkles className="w-4 h-4 text-cyan-500 shrink-0" />
              <span>محرك اسألني — {GEMINI_MODEL}</span>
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
        </section>
      </div>

      {/* Group 5: Account, 7-Day Trial & Activation Code */}
      <div>
        <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400 px-2 mb-2">
          الحساب والاشتراك
        </div>
        <section className="ios-card-quiet p-4 space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span className="text-xs font-bold text-slate-900 dark:text-white">
                حالة الاشتراك
              </span>
            </div>
            <span
              className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                profile.isSubscribed
                  ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                  : isPremiumUnlocked
                    ? 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300'
                    : 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
              }`}
            >
              {profile.isSubscribed
                ? 'مشترك مفعّل ✨'
                : isPremiumUnlocked
                  ? `تجربة مجانية (${trialDaysLeft} يوم)`
                  : 'انتهت التجربة'}
            </span>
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
                  <span>{authLoading ? 'جاري المعالجة...' : authMode === 'signup' ? 'إنشاء حساب' : 'دخول'}</span>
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
        </section>
      </div>
    </div>
  );
};
