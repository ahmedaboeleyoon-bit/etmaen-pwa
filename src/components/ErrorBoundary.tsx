import React from 'react';
import { RefreshCw, ShieldAlert } from 'lucide-react';
import { useLanguage } from '../i18n';

interface ErrorBoundaryState {
  hasError: boolean;
  isChunkError: boolean;
}

const ErrorFallback: React.FC<{ isChunkError: boolean; onReload: () => void }> = ({
  isChunkError,
  onReload,
}) => {
  const { dir, t } = useLanguage();

  return (
    <div
      dir={dir}
      className="min-h-[100dvh] bg-[#F8FAFC] dark:bg-[#0F172A] flex items-center justify-center p-5"
    >
      <div className="w-full max-w-sm rounded-[26px] bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-700 shadow-lg p-6 text-center space-y-4">
        <div className="w-12 h-12 mx-auto rounded-2xl bg-rose-50 dark:bg-rose-500/15 border border-rose-200/80 dark:border-rose-400/25 flex items-center justify-center text-rose-600 dark:text-rose-300">
          <ShieldAlert className="w-6 h-6" aria-hidden="true" />
        </div>
        <div className="space-y-1.5">
          <h1 className="text-base font-bold text-[#0F172A] dark:text-[#F8FAFC]">
            {isChunkError
              ? t('تم نشر تحديث جديد لتطبيق اِطْمَئِنّ', 'A New Etmaen Update Is Ready')
              : t('حدث خطأ غير متوقع في عرض الشاشة', 'Unexpected Screen Error')}
          </h1>
          <p className="text-xs text-[#64748B] dark:text-[#94A3B8] leading-6">
            {isChunkError
              ? t(
                  'أعد تحميل الصفحة الآن لتفعيل النسخة المحدّثة بسلاسة.',
                  'Reload the page now to load the latest version smoothly.'
                )
              : t(
                  'بياناتك ومفضلاتك محفوظة بأمان. اضغط إعادة التحميل للمتابعة.',
                  'Your progress and favorites are safely saved. Tap reload to continue.'
                )}
          </p>
        </div>
        <button
          type="button"
          onClick={onReload}
          className="w-full py-3 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <RefreshCw className="w-4 h-4" aria-hidden="true" />
          <span>{t('إعادة تحميل التطبيق', 'Reload App')}</span>
        </button>
      </div>
    </div>
  );
};

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, isChunkError: false };
  }

  static getDerivedStateFromError(error: unknown): ErrorBoundaryState {
    const msg = error instanceof Error ? error.message : String(error || '');
    const isChunkError =
      /ChunkLoadError|Loading chunk|Failed to fetch dynamically imported module|Importing a module script failed/i.test(
        msg
      );
    return { hasError: true, isChunkError };
  }

  componentDidCatch(error: unknown) {
    // Auto-recover once if a stale post-deploy lazy chunk 404 occurred
    if (this.state.isChunkError && typeof window !== 'undefined') {
      try {
        const key = 'etmaen_chunk_reload_v1';
        if (!sessionStorage.getItem(key)) {
          sessionStorage.setItem(key, '1');
          window.location.reload();
          return;
        }
      } catch {
        // Ignore sessionStorage restrictions
      }
    }
    if (import.meta.env.DEV) {
      console.error('[Etmaen ErrorBoundary]', error);
    }
  }

  private handleReload = () => {
    try {
      sessionStorage.removeItem('etmaen_chunk_reload_v1');
    } catch {
      // Ignore
    }
    window.location.reload();
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return <ErrorFallback isChunkError={this.state.isChunkError} onReload={this.handleReload} />;
  }
}
