import React, { useState } from 'react';
import { CheckCircle2, KeyRound, Lock, ShieldCheck, Smartphone, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../i18n';
import { translateKnownRedeemMessage } from '../i18n/translations';
import { SnowDrift } from './SnowDrift';
import { isSupabaseConfigured } from '../lib/supabase';

interface PaywallGateProps {
  featureName: string;
}

export const PaywallGate: React.FC<PaywallGateProps> = ({ featureName }) => {
  const { prefs, handleRedeemCode, setActiveTab } = useApp();
  const { lang, isEn, t } = useLanguage();
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim() || loading) return;
    setLoading(true);
    setFeedback(null);
    try {
      const res = await handleRedeemCode(code);
      setFeedback({ ok: res.success, text: translateKnownRedeemMessage(res.message, lang) });
      if (res.success) setCode('');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="ios-card p-6 overflow-visible">
        <SnowDrift enabled={prefs.snowEnabled} seed={1} />

        <div className="flex flex-col items-center text-center">
          <div className="w-14 h-14 rounded-3xl bg-gradient-to-br from-amber-400/20 to-rose-500/20 border border-amber-400/35 flex items-center justify-center text-amber-600 dark:text-amber-300 mb-3">
            <Lock className="w-7 h-7" />
          </div>

          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {t('انتهت الفترة التجريبية المجانية (7 أيام)', 'Your 7-Day Free Trial Has Ended')}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-7">
            {isEn ? (
              <>
                <span className="font-bold text-cyan-700 dark:text-cyan-300">“{featureName}”</span>{' '}
                is temporarily locked. Enter your activation code to unlock Spaced Review and all
                Clinical Tools without limits.
              </>
            ) : (
              <>
                تم قفل ميزة{' '}
                <span className="font-bold text-cyan-700 dark:text-cyan-300">«{featureName}»</span>{' '}
                مؤقتاً. فعّل اشتراكك بكود التفعيل لتكمل المراجعة المتباعدة و«أدواتي» بدون حدود.
              </>
            )}
          </p>
        </div>

        {/* Payment Methods: InstaPay & Vodafone Cash */}
        <div className="mt-5 rounded-2xl bg-slate-50/90 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 p-4 space-y-2.5 text-sm">
          <div className="flex items-center gap-2 font-bold text-slate-800 dark:text-slate-100">
            <Smartphone className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
            <span>{t('خطوات الاشتراك السريع في مصر:', 'Quick Subscription Steps in Egypt:')}</span>
          </div>
          <ol className="list-decimal list-inside space-y-1.5 text-xs text-slate-600 dark:text-slate-300 leading-6">
            {isEn ? (
              <>
                <li>
                  Transfer the subscription fee via <strong>InstaPay</strong> or{' '}
                  <strong>Vodafone Cash</strong>.
                </li>
                <li>
                  Receive your personal <strong>Activation Code</strong> right after confirmation.
                </li>
                <li>
                  Enter the code below to unlock every premium feature automatically.
                </li>
              </>
            ) : (
              <>
                <li>
                  حوّل قيمة الاشتراك عبر <strong>InstaPay</strong> أو <strong>فودافون كاش</strong>.
                </li>
                <li>استلم <strong>كود التفعيل</strong> الخاص بك فوراً بعد تأكيد التحويل.</li>
                <li>أدخل الكود بالأسفل وسيتم فتح كل المميزات المدفوعة تلقائياً.</li>
              </>
            )}
          </ol>
          {!isSupabaseConfigured && (
            <div className="text-[11px] rounded-xl bg-cyan-500/10 text-cyan-800 dark:text-cyan-200 px-3 py-2 border border-cyan-400/25">
              {t(
                'للتجربة المحلية السريعة بدون ربط Supabase، جرّب الكود:',
                'For quick local preview without Supabase, try code:'
              )}{' '}
              <code dir="ltr" className="font-bold">
                ETMAEN-DEMO-2026
              </code>
            </div>
          )}
        </div>

        {/* Activation Code Form */}
        <form onSubmit={onSubmit} className="mt-4 space-y-3">
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
            {t('كود التفعيل (Activation Code)', 'Activation Code')}
          </label>
          <div className="relative">
            <KeyRound className="w-4 h-4 text-slate-400 absolute start-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              dir="ltr"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder="ETMAEN-XXXX-XXXX"
              className="w-full rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700 ps-10 pe-4 py-3 text-sm font-mono tracking-wider text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
            />
          </div>

          {feedback && (
            <div
              className={`rounded-2xl px-3.5 py-2.5 text-xs font-medium flex items-center gap-2 ${
                feedback.ok
                  ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-400/30'
                  : 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-400/25'
              }`}
            >
              {feedback.ok ? (
                <CheckCircle2 className="w-4 h-4 shrink-0" />
              ) : (
                <ShieldCheck className="w-4 h-4 shrink-0" />
              )}
              <span>{feedback.text}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading || !code.trim()}
            data-sound="soft-tap"
            className="ios-btn-primary w-full py-3.5 text-sm disabled:opacity-50"
          >
            <Sparkles className="w-4 h-4" />
            <span>
              {loading
                ? t('جاري التحقق من الكود...', 'Verifying code...')
                : t('تفعيل الاشتراك الآن', 'Activate Subscription Now')}
            </span>
          </button>
        </form>

        {/* Free feature reminder */}
        <div className="mt-5 pt-4 border-t border-slate-200/70 dark:border-slate-700/60 flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span>
            {t(
              'بطاقة «هل تعلم؟ (طبية)» مجانية دائماً لك!',
              'The “Did You Know?” medical card is always free!'
            )}
          </span>
          <button
            type="button"
            data-sound="dock-today"
            onClick={() => setActiveTab('today')}
            className="text-cyan-700 dark:text-cyan-300 font-bold hover:underline shrink-0"
          >
            {t('العودة لليوم', 'Back to Today')}
          </button>
        </div>
      </div>
    </div>
  );
};
