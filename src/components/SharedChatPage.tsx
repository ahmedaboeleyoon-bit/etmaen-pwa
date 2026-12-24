import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Globe2,
  Lock,
  Moon,
  ShieldAlert,
  Sparkles,
  Sun,
  Sunset,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../i18n';
import { loadSharedChatByToken, type SharedChatPayload } from '../lib/chatStore';
import { ChatMessageRenderer, CitationInspectorSheet } from './ChatMessageRenderer';
import { ChatSkeleton } from './SkeletonCards';
import { EtmaenLogo } from './EtmaenLogo';
import type { ClinicalCitationSource } from '../types';

interface SharedChatPageProps {
  shareToken: string;
  onTryAskMe: () => void;
}

export const SharedChatPage: React.FC<SharedChatPageProps> = ({ shareToken, onTryAskMe }) => {
  const { prefs, toggleTheme } = useApp();
  const { isEn, t } = useLanguage();
  const [loading, setLoading] = useState(true);
  const [shared, setShared] = useState<SharedChatPayload | null>(null);
  const [activeCitation, setActiveCitation] = useState<ClinicalCitationSource | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    loadSharedChatByToken(shareToken, window.location.hash)
      .then((res) => {
        if (!cancelled) setShared(res);
      })
      .catch(() => {
        if (!cancelled) setShared(null);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [shareToken]);

  return (
    <div className="relative z-10 min-h-screen flex flex-col">
      {/* Clean Public Read-Only Header (Zero user PII) */}
      <header className="sticky top-0 z-30 safe-top bg-[#F8FAFC]/88 dark:bg-[#0F172A]/88 backdrop-blur-md border-b border-slate-900/[0.06] dark:border-white/[0.08]">
        <div dir="rtl" className="max-w-[740px] mx-auto px-4 py-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <EtmaenLogo size={34} className="w-[34px] h-[34px]" />
            <div className="min-w-0">
              <div className="text-slate-900 dark:text-white flex items-center gap-2">
                {isEn ? (
                  <span className="text-[17px] font-bold tracking-[-0.025em] leading-tight">
                    Etmaen
                  </span>
                ) : (
                  <span className="font-brand-ar text-[21px] font-bold leading-[1.4]">
                    اِطْمَئِنّ
                  </span>
                )}
                <span className="px-2 py-0.5 rounded-full bg-teal-500/12 text-teal-800 dark:text-teal-200 border border-teal-500/20 text-[10px] font-bold inline-flex items-center gap-1">
                  <Globe2 className="w-2.5 h-2.5" aria-hidden="true" />
                  <span>{t('للقراءة فقط', 'Read-only')}</span>
                </span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                {t('محادثة طبية مُشارَكة — ليطمئن قلبك', 'Shared clinical conversation — for your peace of mind')}
              </p>
            </div>
          </div>

          <button
            type="button"
            data-sound="soft-tap"
            onClick={toggleTheme}
            aria-label={
              prefs.theme === 'light'
                ? t('الوضع الليلي', 'Dark mode')
                : prefs.theme === 'dark'
                  ? t('وضع النبطشية الدافئ', 'Warm Night Shift mode')
                  : t('الوضع النهاري', 'Light mode')
            }
            className="etmaen-header-action w-9 h-9 text-slate-700 dark:text-amber-300 shrink-0"
          >
            {prefs.theme === 'light' ? (
              <Moon className="w-4 h-4" aria-hidden="true" />
            ) : prefs.theme === 'dark' ? (
              <Sunset className="w-4 h-4 text-amber-400" aria-hidden="true" />
            ) : (
              <Sun className="w-4 h-4 text-amber-300" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      <main className="flex-1 w-full max-w-[740px] mx-auto px-4 pt-4 pb-36 space-y-6">
        {loading ? (
          <ChatSkeleton />
        ) : !shared || shared.messages.length === 0 ? (
          <section className="lg-card-quiet rounded-[28px] p-7 text-center space-y-4 mt-8">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/15 border border-amber-400/30 flex items-center justify-center text-amber-600 dark:text-amber-300 mx-auto">
              <Lock className="w-6 h-6" aria-hidden="true" />
            </div>
            <div className="space-y-1.5">
              <h1 className="text-base font-extrabold text-slate-900 dark:text-white">
                {t('هذا الرابط غير متاح أو تم إيقاف مشاركته', 'This link is unavailable or sharing was turned off')}
              </h1>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-6">
                {t(
                  'ربما قام الطبيب بإيقاف المشاركة العامة لهذه المحادثة أو أن الرابط غير مكتمل.',
                  'The clinician may have revoked public sharing for this conversation, or the link is incomplete.'
                )}
              </p>
            </div>
            <button
              type="button"
              onClick={onTryAskMe}
              className="px-5 py-2.5 rounded-full bg-gradient-to-l from-cyan-600 to-sky-600 text-white text-xs font-extrabold inline-flex items-center gap-2 shadow-md active:scale-95 transition-transform duration-150"
            >
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>{t('جرّب اسألني مجاناً', 'Try Ask Me Free')}</span>
            </button>
          </section>
        ) : (
          <>
            {/* Shared Title Banner */}
            <section className="lg-card-quiet rounded-[24px] px-4 py-3.5 flex items-center justify-between gap-2">
              <div className="min-w-0 space-y-0.5">
                <h1 dir="auto" className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white leading-snug">
                  {shared.title}
                </h1>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {t(
                    'ملخص طبي موثّق بالمراجع وأسعار السوق المصري · بدون بيانات شخصية',
                    'Evidence-backed clinical summary with Egyptian market prices · No personal data'
                  )}
                </p>
              </div>
            </section>

            {/* Read-Only Conversation Thread */}
            <section aria-label={t('سجل المحادثة المُشارَكة', 'Shared conversation transcript')} className="space-y-4">
              {shared.messages.map((msg) => (
                <ChatMessageRenderer
                  key={msg.id}
                  message={msg}
                  readOnly
                  onSelectCitation={setActiveCitation}
                />
              ))}
            </section>

            {/* Subtle Medical Disclaimer Footer */}
            <footer className="rounded-2xl bg-slate-100/85 dark:bg-slate-900/65 border border-slate-200/80 dark:border-slate-800 px-4 py-3 flex items-start gap-2.5 text-[11px] text-slate-600 dark:text-slate-400 leading-5">
              <ShieldAlert className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                <strong>{t('تنبيه طبي:', 'Medical Disclaimer:')}</strong>{' '}
                {t(
                  'هذه المحادثة مُشارَكة للأغراض التعليمية ودعم القرار السريري لأطباء الامتياز فقط، ولا تُغني عن التقييم الطبي المباشر للمريض أو مراجعة النائب والاستشاري.',
                  'This conversation is shared for educational and clinical decision-support purposes for medical interns only, and does not replace direct patient assessment or resident/attending supervision.'
                )}
              </p>
            </footer>
          </>
        )}
      </main>

      {/* Bottom Organic Install / Try Ask Me CTA Bar */}
      <div className="fixed bottom-0 inset-x-0 z-30 safe-bottom px-4 pb-3 pt-5 bg-gradient-to-t from-[#F8FAFC] via-[#F8FAFC]/95 to-transparent dark:from-[#0F172A] dark:via-[#0F172A]/95 dark:to-transparent">
        <div className="max-w-[740px] mx-auto">
          <button
            type="button"
            data-sound="soft-tap"
            onClick={onTryAskMe}
            className="w-full py-3.5 px-5 rounded-full bg-gradient-to-l from-cyan-600 via-sky-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white text-sm font-extrabold shadow-lg shadow-cyan-500/25 flex items-center justify-center gap-2 active:scale-[0.98] transition-transform duration-150"
          >
            <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t('جرّب اسألني مجاناً', 'Try Ask Me Free')}</span>
            {isEn ? (
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            ) : (
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <CitationInspectorSheet
        source={activeCitation}
        onClose={() => setActiveCitation(null)}
      />
    </div>
  );
};
