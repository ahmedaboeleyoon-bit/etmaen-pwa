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
  Snowflake,
  Stethoscope,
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
  const fileInputRef = useRef<HTMLInputElement | null>(null);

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
          text: 'تم إنشاء الحساب وبدء فترة التجربة المجانية 7 أيام تلقائياً! راجع بريدك إن طُلب تأكيد.',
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
        text: `تم استيراد ${importedTopicsCount} موضوع بنجاح وحفظهم أوفلاين${
          isSupabaseConfigured ? ' ومزامنتهم مع Supabase' : ''
        }!`,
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
    <div className="space-y-4 animate-fade-in">
      {/* 1. Current Rotation Picker */}
      <section className="ios-card p-5 overflow-visible space-y-3">
        <SnowDrift enabled={prefs.snowEnabled} seed={0} />
        <div className="flex items-center gap-2">
          <Stethoscope className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">
            الراوند الحالي في الامتياز
          </h2>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          بناءً على اختيارك تتخصص «جرعة النهاردة» ومقترحات «اسألني» لتناسب راوندك الحالي.
        </p>

        <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
          {ROTATIONS.map((rot) => {
            const selected = prefs.currentRotation === rot.id;
            return (
              <button
                key={rot.id}
                type="button"
                data-sound="soft-tap"
                onClick={() => setRotation(rot.id)}
                className={`py-2.5 px-2 rounded-2xl text-xs font-bold border transition active:scale-95 ${
                  selected
                    ? 'bg-gradient-to-l from-cyan-600 to-sky-600 text-white border-cyan-500 shadow-sm'
                    : 'bg-slate-50/90 dark:bg-slate-800/70 text-slate-700 dark:text-slate-200 border-slate-200/80 dark:border-slate-700/70 hover:border-cyan-400/50'
                }`}
              >
                {rot.shortLabel}
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. Appearance, Snow & Sound Controls */}
      <section className="ios-card p-5 overflow-visible space-y-3">
        <SnowDrift enabled={prefs.snowEnabled} seed={1} />
        <h2 className="text-sm font-bold text-slate-900 dark:text-white">
          المظهر والراحة النفسية
        </h2>

        <div className="space-y-2.5">
          {/* Snow Toggle */}
          <div className="flex items-center justify-between gap-3 rounded-2xl bg-slate-50/90 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/50 px-4 py-3">
            <div className="flex items-center gap-2.5">
              <Snowflake className="w-4 h-4 text-sky-500" />
              <div>
                <div className="text-xs font-bold text-slate-800 dark:text-slate-100">
                  خلفية الثلج والتراكم الثلجي
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  بلّورات سداسية هادئة خلف الكروت (z-0)
                </div>
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={prefs.snowEnabled}
              data-sound="soft-tap"
              onClick={toggleSnow}
              className={`w-12 h-7 rounded-full p-1 transition-colors flex items-center ${
                prefs.snowEnabled
                  ? 'bg-cyan-600 justify-start'
                  : 'bg-slate-300 dark:bg-slate-700 justify-end'
              }`}
            >
              <span className="w-5 h-5 rounded-full bg-white shadow-sm block" />
            </button>
          </div>

          {/* Dark / Light Mode Toggle */}
          <div className="flex items-center justify-between gap-3 rounded-2xl bg-slate-50/90 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/50 px-4 py-3">
            <div className="flex items-center gap-2.5">
              {prefs.theme === 'dark' ? (
                <Moon className="w-4 h-4 text-indigo-400" />
              ) : (
                <Sun className="w-4 h-4 text-amber-500" />
              )}
              <div>
                <div className="text-xs font-bold text-slate-800 dark:text-slate-100">
                  {prefs.theme === 'dark' ? 'الوضع الليلي (مريح للنبطشيات)' : 'الوضع النهاري'}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  التبديل بين الوضع الليلي والنهاري
                </div>
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={prefs.theme === 'dark'}
              data-sound="soft-tap"
              onClick={toggleTheme}
              className={`w-12 h-7 rounded-full p-1 transition-colors flex items-center ${
                prefs.theme === 'dark'
                  ? 'bg-indigo-600 justify-start'
                  : 'bg-slate-300 dark:bg-slate-700 justify-end'
              }`}
            >
              <span className="w-5 h-5 rounded-full bg-white shadow-sm block" />
            </button>
          </div>

          {/* Sound Toggle */}
          <div className="flex items-center justify-between gap-3 rounded-2xl bg-slate-50/90 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/50 px-4 py-3">
            <div className="flex items-center gap-2.5">
              {prefs.soundEnabled ? (
                <Volume2 className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
              ) : (
                <VolumeX className="w-4 h-4 text-slate-400" />
              )}
              <div>
                <div className="text-xs font-bold text-slate-800 dark:text-slate-100">
                  الأصوات النفسية المريحة (Web Audio)
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  جرس 880Hz، قطرة ماء، وسلّم خماسي هادئ
                </div>
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={prefs.soundEnabled}
              data-sound="soft-tap"
              onClick={toggleSound}
              className={`w-12 h-7 rounded-full p-1 transition-colors flex items-center ${
                prefs.soundEnabled
                  ? 'bg-cyan-600 justify-start'
                  : 'bg-slate-300 dark:bg-slate-700 justify-end'
              }`}
            >
              <span className="w-5 h-5 rounded-full bg-white shadow-sm block" />
            </button>
          </div>

          {/* Haptic Feedback Toggle */}
          <div className="flex items-center justify-between gap-3 rounded-2xl bg-slate-50/90 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/50 px-4 py-3">
            <div className="flex items-center gap-2.5">
              <Vibrate className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <div>
                <div className="text-xs font-bold text-slate-800 dark:text-slate-100">
                  الاهتزاز اللمسي الخفيف (Haptics)
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  استجابة لمسية ناعمة متزامنة مع الصوت
                </div>
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={prefs.hapticsEnabled}
              data-sound="soft-tap"
              onClick={toggleHaptics}
              className={`w-12 h-7 rounded-full p-1 transition-colors flex items-center ${
                prefs.hapticsEnabled
                  ? 'bg-emerald-600 justify-start'
                  : 'bg-slate-300 dark:bg-slate-700 justify-end'
              }`}
            >
              <span className="w-5 h-5 rounded-full bg-white shadow-sm block" />
            </button>
          </div>

          {/* Comfortable Font Size Control */}
          <div className="flex items-center justify-between gap-3 rounded-2xl bg-slate-50/90 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/50 px-4 py-3">
            <div className="flex items-center gap-2.5">
              <Type className="w-4 h-4 text-violet-600 dark:text-violet-400" />
              <div>
                <div className="text-xs font-bold text-slate-800 dark:text-slate-100">
                  حجم خط القراءة في الاستقبال
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  اختر الحجم الأنسب للقراءة السريعة بيد واحدة
                </div>
              </div>
            </div>
            <div className="inline-flex rounded-xl bg-slate-200/80 dark:bg-slate-900/70 p-0.5 shrink-0">
              <button
                type="button"
                data-sound="soft-tap"
                onClick={() => setFontScale('normal')}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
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
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
                  prefs.fontScale === 'large'
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                كبير
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. iPhone Study Alarm via Apple Shortcuts */}
      <section className="ios-card p-5 overflow-visible space-y-3">
        <SnowDrift enabled={prefs.snowEnabled} seed={2} />
        <div className="flex items-center gap-2">
          <BellRing className="w-4 h-4 text-amber-600 dark:text-amber-400" />
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">
            منبه المذاكرة للآيفون (Apple Shortcuts)
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex-1">
            <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">
              ميعاد المذاكرة اليومي (HH:MM)
            </label>
            <input
              type="time"
              value={prefs.alarmTime}
              onChange={(e) => setAlarmTime(e.target.value)}
              className="w-full rounded-2xl bg-slate-50 dark:bg-slate-900/75 border border-slate-200 dark:border-slate-700 px-3.5 py-2.5 text-sm font-bold text-slate-900 dark:text-white"
            />
          </div>

          <a
            href={shortcutsUrl}
            data-sound="soft-tap"
            className="ios-btn-primary px-4 py-3 text-xs mt-5 shrink-0"
          >
            <BellRing className="w-4 h-4" />
            <span>ضبط منبه الآيفون</span>
          </a>
        </div>

        <button
          type="button"
          data-sound="soft-tap"
          onClick={() => setShowShortcutGuide((s) => !s)}
          className="w-full rounded-xl bg-slate-100/90 dark:bg-slate-800/70 px-3.5 py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-200 flex items-center justify-between"
        >
          <span>خطوات إعداد اختصار SetStudyAlarm على الآيفون (مرة واحدة)</span>
          {showShortcutGuide ? (
            <ChevronUp className="w-4 h-4" />
          ) : (
            <ChevronDown className="w-4 h-4" />
          )}
        </button>

        {showShortcutGuide && (
          <div className="rounded-2xl bg-amber-50/80 dark:bg-amber-950/25 border border-amber-200/70 dark:border-amber-800/40 p-4 text-xs text-slate-700 dark:text-slate-200 leading-7 space-y-2 animate-fade-in">
            <ol className="list-decimal list-inside space-y-1.5">
              <li>
                افتح تطبيق <strong>Shortcuts (الاختصارات)</strong> على الآيفون واضغط <strong>+</strong> لإنشاء اختصار جديد.
              </li>
              <li>
                سمِّ الاختصار بالظبط:{' '}
                <code dir="ltr" className="px-1.5 py-0.5 rounded bg-white/80 dark:bg-slate-900 font-bold text-cyan-700 dark:text-cyan-300">
                  SetStudyAlarm
                </code>
              </li>
              <li>
                أضف الإجراء <strong>Get Dates from Input</strong> وحدد المدخل{' '}
                <strong>Shortcut Input</strong> (سيستقبل الوقت <code dir="ltr">{prefs.alarmTime}</code>).
              </li>
              <li>
                أضف الإجراء <strong>Add Alarm</strong> واجعل الوقت هو ناتج الخطوة السابقة، واسم المنبه{' '}
                <strong>«جرعة اطمئن اليومية»</strong> مع تفعيل التكرار اليومي.
              </li>
              <li>
                احفظ الاختصار — بعدها أي ضغطة على زر «ضبط منبه الآيفون» ستفتح الرابط:{' '}
                <code dir="ltr" className="block mt-1 p-2 rounded-xl bg-white/80 dark:bg-slate-900 text-[10px] break-all">
                  {shortcutsUrl}
                </code>
              </li>
            </ol>
          </div>
        )}
      </section>

      {/* 4. Data Feeding: Import / Export JSON + Supabase Sync */}
      <section className="ios-card p-5 overflow-visible space-y-3">
        <SnowDrift enabled={prefs.snowEnabled} seed={0} />
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Cloud className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              تغذية التطبيق والنسخ الاحتياطي
            </h2>
          </div>

          <button
            type="button"
            data-sound="soft-tap"
            onClick={() => syncWithSupabaseNow()}
            className="text-[11px] font-bold text-cyan-700 dark:text-cyan-300 inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-cyan-500/15 active:scale-95 transition"
          >
            <RefreshCw className={`w-3 h-3 ${syncStatus === 'syncing' ? 'animate-spin' : ''}`} />
            <span>
              {syncStatus === 'syncing'
                ? 'جاري المزامنة...'
                : syncStatus === 'synced'
                  ? 'متزامن ✓'
                  : 'مزامنة الآن'}
            </span>
          </button>
        </div>

        <p className="text-xs text-slate-500 dark:text-slate-400 leading-6">
          استورد حزم مواضيع إكلينيكية بصيغة JSON أو احفظ نسخة احتياطية كاملة من تقدمك ومراجعاتك.
        </p>

        <div className="grid grid-cols-2 gap-2.5">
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
            className="ios-btn-subtle py-3 text-xs"
          >
            <Upload className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
            <span>Import JSON</span>
          </button>

          <button
            type="button"
            data-sound="soft-tap"
            onClick={exportAllData}
            className="ios-btn-subtle py-3 text-xs"
          >
            <Download className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>Export JSON</span>
          </button>
        </div>

        {importMsg && (
          <div
            className={`rounded-xl p-3 text-xs ${
              importMsg.ok
                ? 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-200 border border-emerald-400/30'
                : 'bg-rose-500/15 text-rose-800 dark:text-rose-200 border border-rose-400/30'
            }`}
          >
            {importMsg.text}
          </div>
        )}
      </section>

      {/* 5. Account, 7-Day Free Trial & Activation Code Subscription */}
      <section className="ios-card p-5 overflow-visible space-y-4">
        <SnowDrift enabled={prefs.snowEnabled} seed={1} />
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              الحساب والاشتراك (التجربة 7 أيام)
            </h2>
          </div>

          <span
            className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
              profile.isSubscribed
                ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                : isPremiumUnlocked
                  ? 'bg-cyan-500/15 text-cyan-800 dark:text-cyan-200'
                  : 'bg-amber-500/15 text-amber-800 dark:text-amber-300'
            }`}
          >
            {profile.isSubscribed
              ? 'مشترك مفعّل ✨'
              : isPremiumUnlocked
                ? `تجربة مجانية (${trialDaysLeft} يوم)`
                : 'انتهت التجربة'}
          </span>
        </div>

        {/* Supabase Auth UI */}
        {isSupabaseConfigured ? (
          profile.isLocalGuest ? (
            <form onSubmit={onAuthSubmit} className="space-y-2.5">
              <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-800/80 text-xs font-bold">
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
                  حساب جديد (7 أيام مجاناً)
                </button>
              </div>

              {authMode === 'signup' && (
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="الاسم (مثلاً: د. أحمد)"
                  className="w-full rounded-xl bg-slate-50 dark:bg-slate-900/75 border border-slate-200 dark:border-slate-700 px-3.5 py-2.5 text-xs"
                />
              )}
              <input
                type="email"
                required
                dir="ltr"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="doctor@example.com"
                className="w-full rounded-xl bg-slate-50 dark:bg-slate-900/75 border border-slate-200 dark:border-slate-700 px-3.5 py-2.5 text-xs"
              />
              <input
                type="password"
                required
                minLength={6}
                dir="ltr"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="كلمة المرور (6 أحرف فأكثر)"
                className="w-full rounded-xl bg-slate-50 dark:bg-slate-900/75 border border-slate-200 dark:border-slate-700 px-3.5 py-2.5 text-xs"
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
                      ? 'إنشاء حساب وبدء 7 أيام مجانية'
                      : 'تسجيل الدخول بـ Supabase'}
                </span>
              </button>
              {authMsg && (
                <p
                  className={`text-xs ${
                    authMsg.ok ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                  }`}
                >
                  {authMsg.text}
                </p>
              )}
            </form>
          ) : (
            <div className="rounded-2xl bg-slate-50/90 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/60 p-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <UserCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <div className="min-w-0">
                  <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                    {profile.fullName}
                  </div>
                  <div dir="ltr" className="text-[11px] text-slate-500 dark:text-slate-400 truncate text-right">
                    {profile.email}
                  </div>
                </div>
              </div>
              <button
                type="button"
                data-sound="soft-tap"
                onClick={handleSignOut}
                className="px-3 py-1.5 rounded-xl bg-rose-500/15 text-rose-700 dark:text-rose-300 text-xs font-bold inline-flex items-center gap-1 shrink-0"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>خروج</span>
              </button>
            </div>
          )
        ) : (
          <div className="rounded-2xl bg-cyan-50/80 dark:bg-cyan-950/30 border border-cyan-200/70 dark:border-cyan-800/50 p-3.5 text-xs text-slate-700 dark:text-slate-300 space-y-2 leading-6">
            <div>
              تعمل حالياً في <strong>الوضع المحلي أوفلاين</strong> (أضف مفاتيح{' '}
              <code dir="ltr">VITE_SUPABASE_URL</code> و <code dir="ltr">VITE_SUPABASE_ANON_KEY</code> في{' '}
              <code dir="ltr">.env</code> لتفعيل تسجيل الدخول والمزامنة السحابية).
            </div>
            <button
              type="button"
              data-sound="soft-tap"
              onClick={simulateTrialToggleForPreview}
              className="text-[11px] font-bold text-cyan-800 dark:text-cyan-300 underline"
            >
              {isPremiumUnlocked && !profile.isSubscribed
                ? 'معاينة حالة انتهاء التجربة (7 أيام) وقفل الاشتراك'
                : 'إعادة تفعيل التجربة المجانية 7 أيام للمعاينة'}
            </button>
          </div>
        )}

        {/* Activation Code Redemption */}
        {!profile.isSubscribed && (
          <form onSubmit={onRedeem} className="space-y-2.5 pt-2 border-t border-slate-200/70 dark:border-slate-700/60">
            <label className="block text-xs font-bold text-slate-800 dark:text-slate-100">
              تفعيل الاشتراك بكود (بعد التحويل عبر InstaPay / فودافون كاش)
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <KeyRound className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  dir="ltr"
                  value={activationCode}
                  onChange={(e) => setActivationCode(e.target.value.toUpperCase())}
                  placeholder="ETMAEN-XXXX-XXXX"
                  className="w-full rounded-xl bg-slate-50 dark:bg-slate-900/75 border border-slate-200 dark:border-slate-700 pr-9 pl-3 py-2.5 text-xs font-mono"
                />
              </div>
              <button
                type="submit"
                disabled={redeeming || !activationCode.trim()}
                data-sound="soft-tap"
                className="ios-btn-primary px-4 py-2.5 text-xs shrink-0 disabled:opacity-45"
              >
                {redeeming ? '...' : 'تفعيل'}
              </button>
            </div>
            {codeMsg && (
              <div
                className={`text-xs flex items-center gap-1.5 ${
                  codeMsg.ok ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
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
  );
};
