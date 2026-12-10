import React from 'react';
import { Lock, MessageSquareHeart } from 'lucide-react';

export const OsceSimulatorView: React.FC = () => {
  return (
    <div className="ios-card p-6 text-center space-y-3 animate-fade-in">
      <div className="w-14 h-14 rounded-2xl bg-rose-500/15 border border-rose-400/30 text-rose-600 dark:text-rose-300 flex items-center justify-center mx-auto relative">
        <MessageSquareHeart className="w-7 h-7" aria-hidden="true" />
        <span className="absolute -bottom-1.5 -left-1.5 w-6 h-6 rounded-full bg-slate-900 border border-amber-400/60 flex items-center justify-center">
          <Lock className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
        </span>
      </div>
      <span className="inline-flex items-center gap-1 text-[11px] font-bold px-3 py-1 rounded-full bg-amber-500/18 text-amber-800 dark:text-amber-200 border border-amber-400/35">
        <Lock className="w-3 h-3" aria-hidden="true" />
        <span>سيتوفر قريباً</span>
      </span>
      <h3 className="text-base font-bold text-slate-900 dark:text-white">
        محاكي المريض بالعامية (OSCE)
      </h3>
      <p className="text-xs text-slate-600 dark:text-slate-300 leading-6 max-w-xs mx-auto">
        هذه الميزة مغلقة في الإصدار الأول من التطبيق وستتوفر قريباً في التحديث القادم.
      </p>
    </div>
  );
};
