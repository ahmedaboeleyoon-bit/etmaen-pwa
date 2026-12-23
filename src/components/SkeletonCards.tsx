import React from 'react';
import { useLanguage } from '../i18n';

export const TabSkeleton: React.FC = () => {
  const { t } = useLanguage();
  return (
    <div
      className="space-y-4 animate-fade-in pt-1"
      aria-busy="true"
      aria-label={t('جاري التحميل', 'Loading')}
    >
      <div className="lg-card-quiet rounded-[28px] p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="h-5 w-28 rounded-full skeleton-shimmer" />
          <div className="h-4 w-16 rounded-full skeleton-shimmer" />
        </div>
        <div className="h-6 w-3/4 rounded-full skeleton-shimmer" />
        <div className="h-3.5 w-full rounded-full skeleton-shimmer" />
        <div className="h-11 w-full rounded-full skeleton-shimmer mt-2" />
      </div>
      <div className="grid grid-cols-2 gap-3">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="lg-card-quiet rounded-[22px] p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl skeleton-shimmer shrink-0" />
            <div className="space-y-2 flex-1 min-w-0">
              <div className="h-3.5 w-4/5 rounded-full skeleton-shimmer" />
              <div className="h-2.5 w-1/2 rounded-full skeleton-shimmer" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const ToolSkeleton: React.FC = () => {
  const { t } = useLanguage();
  return (
    <div
      className="space-y-3 animate-fade-in"
      aria-busy="true"
      aria-label={t('جاري تحميل الأداة', 'Loading tool')}
    >
      <div className="lg-card-quiet rounded-[22px] p-4 space-y-2.5">
        <div className="h-4 w-2/5 rounded-full skeleton-shimmer" />
        <div className="h-10 w-full rounded-2xl skeleton-shimmer" />
      </div>
      {[0, 1, 2].map((i) => (
        <div key={i} className="lg-card-quiet rounded-[20px] p-4 space-y-2.5">
          <div className="flex items-center justify-between gap-3">
            <div className="h-3.5 w-1/2 rounded-full skeleton-shimmer" />
            <div className="h-5 w-14 rounded-full skeleton-shimmer" />
          </div>
          <div className="h-3 w-4/5 rounded-full skeleton-shimmer" />
        </div>
      ))}
    </div>
  );
};

export const DrugListSkeleton: React.FC<{ label?: string }> = ({ label }) => {
  const { t } = useLanguage();
  return (
    <div
      className="space-y-2.5 animate-fade-in"
      aria-busy="true"
      aria-label={label || t('جاري تحميل الأدوية', 'Loading drugs')}
    >
      {label && (
        <div className="px-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
          {label}
        </div>
      )}
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          className="lg-card-quiet rounded-[20px] p-3.5 flex items-center justify-between gap-3"
        >
          <div className="space-y-2 flex-1 min-w-0">
            <div className="h-3.5 w-3/5 rounded-full skeleton-shimmer" />
            <div className="h-3 w-4/5 rounded-full skeleton-shimmer" />
            <div className="h-2.5 w-2/5 rounded-full skeleton-shimmer" />
          </div>
          <div className="h-7 w-16 rounded-full skeleton-shimmer shrink-0" />
        </div>
      ))}
    </div>
  );
};

export const ChatSkeleton: React.FC = () => {
  const { t } = useLanguage();
  return (
    <div
      className="space-y-4 py-4 animate-fade-in"
      aria-busy="true"
      aria-label={t('جاري تحميل المحادثة', 'Loading conversation')}
    >
      <div className="lg-card-quiet rounded-[24px] p-4 space-y-2.5">
        <div className="h-4 w-2/3 rounded-full skeleton-shimmer" />
        <div className="h-3 w-1/3 rounded-full skeleton-shimmer" />
      </div>
      {[0, 1].map((i) => (
        <div key={i} className="lg-card-quiet rounded-[24px] p-5 space-y-3">
          <div className="h-3.5 w-1/2 rounded-full skeleton-shimmer" />
          <div className="h-3 w-full rounded-full skeleton-shimmer" />
          <div className="h-3 w-5/6 rounded-full skeleton-shimmer" />
          <div className="h-3 w-3/4 rounded-full skeleton-shimmer" />
        </div>
      ))}
    </div>
  );
};
