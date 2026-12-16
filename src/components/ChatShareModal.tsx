import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Check,
  Copy,
  Globe2,
  Link2,
  Lock,
  MessageCircle,
  Share2,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  buildPublicShareUrl,
  formatClinicalReplyText,
} from '../lib/chatStore';
import { isSupabaseConfigured } from '../lib/supabase';
import type { ChatSessionRecord, GeneralMedicalAnswer } from '../types';

interface ChatShareModalProps {
  open: boolean;
  session: ChatSessionRecord | null;
  focusedReply?: GeneralMedicalAnswer | null;
  syncedToCloud: boolean;
  onTogglePublic: (nextPublic: boolean) => Promise<boolean>;
  onClose: () => void;
}

export const ChatShareModal: React.FC<ChatShareModalProps> = ({
  open,
  session,
  focusedReply,
  syncedToCloud,
  onTogglePublic,
  onClose,
}) => {
  const { registerModalOpen } = useApp();
  const [toggling, setToggling] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);

  useEffect(() => {
    if (!open) return;
    return registerModalOpen();
  }, [open, registerModalOpen]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const copyTimerRef = useRef<number | null>(null);
  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const shareUrl = useMemo(() => {
    if (!session) return '';
    return buildPublicShareUrl(session, syncedToCloud);
  }, [session, syncedToCloud]);

  const replyToFormat = useMemo<GeneralMedicalAnswer | null>(() => {
    if (focusedReply) return focusedReply;
    if (!session) return null;
    for (let i = session.messages.length - 1; i >= 0; i--) {
      if (session.messages[i].role === 'assistant') {
        const ans = session.messages[i].content_json as GeneralMedicalAnswer;
        if (ans.response_type === 'clarification_card') continue;
        return ans;
      }
    }
    return null;
  }, [focusedReply, session]);

  if (!open || !session) return null;

  const handleEnableAndCopyLink = async () => {
    setToggling(true);
    try {
      let isSynced = syncedToCloud;
      if (!session.is_public) {
        isSynced = await onTogglePublic(true);
      }
      const latestUrl = buildPublicShareUrl({ ...session, is_public: true }, isSynced);
      await navigator.clipboard?.writeText(latestUrl);
      setCopiedLink(true);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      // ignore clipboard errors gracefully
    } finally {
      setToggling(false);
    }
  };

  const handleToggleSwitch = async () => {
    setToggling(true);
    try {
      await onTogglePublic(!session.is_public);
    } finally {
      setToggling(false);
    }
  };

  const handleQuickShare = async () => {
    const urlForText = session.is_public ? shareUrl : 'https://etmaen-pwa.vercel.app/';
    const formatted = replyToFormat
      ? formatClinicalReplyText(replyToFormat, urlForText)
      : `🩺 ${session.title}\n\n— تطبيق «اطمئن» لأطباء الامتياز: ${urlForText}`;

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: session.title || 'ملخص طبي — اطمئن',
          text: formatted,
          url: session.is_public ? shareUrl : undefined,
        });
        return;
      } catch {
        // User cancelled or share unsupported; fall back to copy
      }
    }

    try {
      await navigator.clipboard?.writeText(formatted);
      setCopiedSummary(true);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopiedSummary(false), 2200);
    } catch {
      // ignore
    }
  };

  const whatsappHref = (() => {
    const urlForText = session.is_public ? shareUrl : 'https://etmaen-pwa.vercel.app/';
    const formatted = replyToFormat
      ? formatClinicalReplyText(replyToFormat, urlForText)
      : `🩺 ${session.title}\n\n— تطبيق «اطمئن»: ${urlForText}`;
    return `https://wa.me/?text=${encodeURIComponent(formatted)}`;
  })();

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="مشاركة المحادثة الطبية"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-md lg-backdrop flex items-end justify-center overscroll-contain"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md max-h-[90dvh] overflow-y-auto rounded-t-[34px] lg-sheet px-5 pt-3 pb-7 safe-bottom space-y-4 animate-sheet-up overscroll-contain"
      >
        <div className="w-12 h-1.5 rounded-full bg-slate-300/90 dark:bg-slate-600/80 mx-auto" />

        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-0.5 min-w-0">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-1.5">
              <Share2 className="w-4 h-4 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
              <span>مشاركة المحادثة السريرية</span>
            </h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
              {session.title}
            </p>
          </div>

          <button
            type="button"
            data-sound="soft-tap"
            onClick={onClose}
            aria-label="إغلاق نافذة المشاركة"
            className="w-9 h-9 rounded-full lg-orb-btn flex items-center justify-center text-slate-600 dark:text-slate-200 shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Option 1: Public Read-Only Link + Revoke Toggle */}
        <div className="rounded-2xl bg-white/80 dark:bg-slate-900/65 border border-slate-200/80 dark:border-slate-800 p-3.5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              {session.is_public ? (
                <Globe2 className="w-4 h-4 text-emerald-500 shrink-0" aria-hidden="true" />
              ) : (
                <Lock className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
              )}
              <div className="min-w-0">
                <div className="text-xs font-extrabold text-slate-900 dark:text-white">
                  رابط قراءة فقط للعامة
                </div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400">
                  {session.is_public
                    ? 'الرابط مُفعّل — يمكنك إيقافه في أي لحظة'
                    : 'خاص بك فقط حتى تفعّل المشاركة'}
                </div>
              </div>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={session.is_public}
              aria-label="تفعيل أو إيقاف الرابط العام"
              disabled={toggling}
              onClick={handleToggleSwitch}
              className={`relative w-11 h-6 rounded-full transition-colors shrink-0 ${
                session.is_public
                  ? 'bg-emerald-500'
                  : 'bg-slate-300 dark:bg-slate-700'
              }`}
            >
              <span
                className={`block w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-150 ${
                  session.is_public ? '-translate-x-5' : '-translate-x-0.5'
                }`}
              />
            </button>
          </div>

          {session.is_public && (
            <div
              dir="ltr"
              className="rounded-xl bg-slate-100/90 dark:bg-slate-950/70 border border-slate-200/75 dark:border-slate-800 px-3 py-2 text-[11px] font-mono text-slate-600 dark:text-slate-300 truncate"
            >
              {shareUrl}
            </div>
          )}

          <button
            type="button"
            data-sound="soft-tap"
            disabled={toggling}
            onClick={handleEnableAndCopyLink}
            className="w-full py-2.5 px-4 rounded-2xl bg-gradient-to-l from-cyan-600 to-sky-600 hover:from-cyan-500 hover:to-sky-500 text-white text-xs font-extrabold flex items-center justify-center gap-2 active:scale-[0.98] transition-transform duration-150"
          >
            {copiedLink ? (
              <>
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>تم نسخ رابط المحادثة!</span>
              </>
            ) : (
              <>
                <Link2 className="w-4 h-4" aria-hidden="true" />
                <span>نسخ رابط المحادثة (للقراءة فقط)</span>
              </>
            )}
          </button>

          <div className="flex items-start gap-1.5 text-[10px] text-slate-500 dark:text-slate-400 leading-4">
            <ShieldCheck className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400 shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              لا يظهر اسمك أو بريدك الإلكتروني في الرابط المُشارَك إطلاقاً.
              {!isSupabaseConfigured && ' (يُضمّن الملخص بشكل مشفّر آمن داخل الرابط في الوضع السريع).'}
            </span>
          </div>
        </div>

        {/* Option 2: Quick Share (Native Share Sheet / WhatsApp / Clipboard) */}
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            data-sound="soft-tap"
            onClick={handleQuickShare}
            className="py-2.5 px-3 rounded-2xl bg-slate-100/90 dark:bg-slate-800/85 hover:bg-cyan-500/15 border border-slate-200/80 dark:border-slate-700 text-xs font-extrabold text-slate-800 dark:text-slate-100 flex items-center justify-center gap-1.5 active:scale-95 transition-transform duration-150"
          >
            {copiedSummary ? (
              <>
                <Check className="w-4 h-4 text-emerald-500" aria-hidden="true" />
                <span>تم نسخ الملخص</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
                <span>مشاركة سريعة</span>
              </>
            )}
          </button>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            data-sound="soft-tap"
            className="py-2.5 px-3 rounded-2xl bg-emerald-500/15 hover:bg-emerald-500/22 border border-emerald-400/35 text-xs font-extrabold text-emerald-800 dark:text-emerald-200 flex items-center justify-center gap-1.5 active:scale-95 transition-transform duration-150"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>واتساب</span>
          </a>
        </div>
      </div>
    </div>,
    document.body
  );
};
