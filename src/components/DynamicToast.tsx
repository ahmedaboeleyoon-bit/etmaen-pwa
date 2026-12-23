import React from 'react';
import { CheckCircle2, Info, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../i18n';
import { translateKnownToast } from '../i18n/translations';

export const DynamicToast: React.FC = () => {
  const { toast } = useApp();
  const { lang, dir } = useLanguage();
  if (!toast) return null;

  const displayMessage = translateKnownToast(toast.message, lang);

  return (
    <div
      role="status"
      aria-live="polite"
      dir={dir}
      className="fixed top-[calc(max(env(safe-area-inset-top),0.65rem)+70px)] left-1/2 -translate-x-1/2 z-[120] pointer-events-none px-4 max-w-[92vw]"
    >
      <div
        key={toast.id}
        className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 bg-slate-900/90 dark:bg-slate-950/92 text-white border border-white/15 backdrop-blur-xl shadow-[0_14px_34px_-10px_rgba(15,23,42,0.52)] animate-glass-pop text-xs font-bold whitespace-nowrap"
      >
        {toast.tone === 'success' && (
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
        )}
        {toast.tone === 'star' && (
          <Star className="w-4 h-4 text-amber-400 fill-amber-400 shrink-0" aria-hidden="true" />
        )}
        {toast.tone === 'info' && (
          <Info className="w-4 h-4 text-sky-300 shrink-0" aria-hidden="true" />
        )}
        <span className="truncate">{displayMessage}</span>
      </div>
    </div>
  );
};
