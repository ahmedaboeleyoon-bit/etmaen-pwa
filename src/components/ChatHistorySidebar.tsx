import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Bookmark,
  Globe2,
  MessageSquare,
  MessageSquarePlus,
  Trash2,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { BookmarkedClinicalReply, ChatSessionRecord } from '../types';

interface ChatHistorySidebarProps {
  sessions: ChatSessionRecord[];
  activeSessionId: string | null;
  bookmarks: BookmarkedClinicalReply[];
  desktopOpen: boolean;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onSelectSession: (id: string) => void;
  onNewChat: () => void;
  onDeleteSession: (id: string) => void;
  onOpenBookmark: (bookmark: BookmarkedClinicalReply) => void;
}

function formatShortRelative(iso: string): string {
  const diffMin = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 60000));
  if (diffMin < 1) return 'الآن';
  if (diffMin < 60) return `منذ ${diffMin} د`;
  const hrs = Math.floor(diffMin / 60);
  if (hrs < 24) return `منذ ${hrs} س`;
  const days = Math.floor(hrs / 24);
  if (days < 7) return `منذ ${days} ي`;
  return new Date(iso).toLocaleDateString('ar-EG', { month: 'short', day: 'numeric' });
}

const SidebarBody: React.FC<{
  sessions: ChatSessionRecord[];
  activeSessionId: string | null;
  bookmarks: BookmarkedClinicalReply[];
  onSelectSession: (id: string) => void;
  onNewChat: () => void;
  onDeleteSession: (id: string) => void;
  onOpenBookmark: (bookmark: BookmarkedClinicalReply) => void;
  onClose?: () => void;
}> = ({
  sessions,
  activeSessionId,
  bookmarks,
  onSelectSession,
  onNewChat,
  onDeleteSession,
  onOpenBookmark,
  onClose,
}) => {
  const [tab, setTab] = useState<'chats' | 'saved'>('chats');

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-4 py-3.5 border-b border-slate-200/75 dark:border-slate-800/80 flex items-center justify-between gap-2">
        <div className="text-xs font-extrabold text-slate-900 dark:text-white flex items-center gap-1.5">
          <MessageSquare className="w-4 h-4 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
          <span>الشاتات القديمة</span>
        </div>
        {onClose && (
          <button
            type="button"
            data-sound="soft-tap"
            onClick={onClose}
            aria-label="إغلاق قائمة المحادثات"
            className="w-8 h-8 rounded-full lg-orb-btn flex items-center justify-center text-slate-600 dark:text-slate-200"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* New Chat CTA */}
      <div className="p-3 space-y-2.5">
        <button
          type="button"
          data-sound="soft-tap"
          onClick={() => {
            onNewChat();
            onClose?.();
          }}
          className="w-full py-2.5 px-3.5 rounded-2xl bg-gradient-to-l from-cyan-600 to-sky-600 hover:from-cyan-500 hover:to-sky-500 text-white text-xs font-extrabold flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition-transform duration-150"
        >
          <MessageSquarePlus className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>+ محادثة جديدة</span>
        </button>

        {/* Sub-switcher: Chats vs Saved Replies */}
        <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-slate-100/90 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800">
          <button
            type="button"
            onClick={() => setTab('chats')}
            className={`py-1.5 rounded-lg text-[11px] font-bold transition-colors ${
              tab === 'chats'
                ? 'bg-white dark:bg-slate-800 text-cyan-700 dark:text-cyan-300 shadow-xs'
                : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            المحادثات ({sessions.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('saved')}
            className={`py-1.5 rounded-lg text-[11px] font-bold transition-colors inline-flex items-center justify-center gap-1 ${
              tab === 'saved'
                ? 'bg-white dark:bg-slate-800 text-amber-700 dark:text-amber-300 shadow-xs'
                : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            <Bookmark className="w-3 h-3" aria-hidden="true" />
            <span>المحفوظ ({bookmarks.length})</span>
          </button>
        </div>
      </div>

      {/* Scrollable List */}
      <div className="flex-1 overflow-y-auto px-3 pb-4 space-y-1.5 overscroll-contain">
        {tab === 'chats' ? (
          sessions.length === 0 ? (
            <div className="text-center py-8 px-3 text-[11px] text-slate-500 dark:text-slate-400 leading-6">
              لا توجد محادثات محفوظة بعد. ابدأ بسؤال طبي أو حالة استقبال الآن.
            </div>
          ) : (
            sessions.map((session) => {
              const active = session.id === activeSessionId;
              return (
                <div
                  key={session.id}
                  className={`group rounded-2xl border px-2.5 py-2 flex items-center justify-between gap-2 transition-colors ${
                    active
                      ? 'bg-cyan-500/14 border-cyan-400/45 text-cyan-950 dark:text-cyan-100'
                      : 'bg-white/65 dark:bg-slate-900/45 border-slate-200/70 dark:border-slate-800/80 text-slate-700 dark:text-slate-200 hover:border-cyan-400/35'
                  }`}
                >
                  <button
                    type="button"
                    data-sound="soft-tap"
                    onClick={() => {
                      onSelectSession(session.id);
                      onClose?.();
                    }}
                    className="flex-1 min-w-0 text-right space-y-0.5"
                  >
                    <div className="text-xs font-bold truncate">{session.title}</div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                      <span>{formatShortRelative(session.updated_at)}</span>
                      <span>·</span>
                      <span className="tabular-nums">{session.messages.length} رسائل</span>
                      {session.is_public && (
                        <span
                          title="رابط مشاركة عام مُفعّل"
                          className="inline-flex items-center gap-0.5 text-cyan-600 dark:text-cyan-300 font-bold"
                        >
                          <Globe2 className="w-2.5 h-2.5" aria-hidden="true" />
                          <span>مُشارك</span>
                        </span>
                      )}
                    </div>
                  </button>

                  <button
                    type="button"
                    data-sound="soft-tap"
                    aria-label={`حذف محادثة ${session.title}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteSession(session.id);
                    }}
                    className="w-7 h-7 rounded-full hover:bg-rose-500/15 text-slate-400 hover:text-rose-500 flex items-center justify-center shrink-0 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              );
            })
          )
        ) : bookmarks.length === 0 ? (
          <div className="text-center py-8 px-3 text-[11px] text-slate-500 dark:text-slate-400 leading-6">
            اضغط «حفظ» أسفل أي إجابة سريرية لحفظها هنا للرجوع السريع في الشفت.
          </div>
        ) : (
          bookmarks.map((bm) => (
            <button
              key={bm.id}
              type="button"
              data-sound="soft-tap"
              onClick={() => {
                onOpenBookmark(bm);
                onClose?.();
              }}
              className="w-full text-right rounded-2xl bg-amber-500/8 hover:bg-amber-500/15 border border-amber-400/25 px-3 py-2.5 space-y-0.5 transition-colors"
            >
              <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                {bm.title}
              </div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                {bm.question}
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  );
};

export const ChatHistorySidebar: React.FC<ChatHistorySidebarProps> = ({
  sessions,
  activeSessionId,
  bookmarks,
  desktopOpen,
  mobileOpen,
  onCloseMobile,
  onSelectSession,
  onNewChat,
  onDeleteSession,
  onOpenBookmark,
}) => {
  const { registerModalOpen } = useApp();

  useEffect(() => {
    if (!mobileOpen) return;
    return registerModalOpen();
  }, [mobileOpen, registerModalOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseMobile();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen, onCloseMobile]);

  return (
    <>
      {/* Desktop Collapsible RTL Right Sidebar */}
      {desktopOpen && (
        <aside
          aria-label="سجل المحادثات الطبية"
          className="hidden lg:flex flex-col w-72 shrink-0 h-[calc(100dvh-120px)] sticky top-[88px] rounded-[26px] lg-card-quiet overflow-hidden"
        >
          <SidebarBody
            sessions={sessions}
            activeSessionId={activeSessionId}
            bookmarks={bookmarks}
            onSelectSession={onSelectSession}
            onNewChat={onNewChat}
            onDeleteSession={onDeleteSession}
            onOpenBookmark={onOpenBookmark}
          />
        </aside>
      )}

      {/* Mobile RTL Slide-Over Drawer (Right Edge) */}
      {mobileOpen &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="الشاتات القديمة"
            onClick={onCloseMobile}
            className="lg:hidden fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-md lg-backdrop flex justify-start overscroll-contain"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-[82vw] max-w-[310px] h-full lg-sheet rounded-l-[28px] border-l border-slate-200/80 dark:border-white/15 safe-top safe-bottom shadow-2xl animate-fade-in overscroll-contain"
            >
              <SidebarBody
                sessions={sessions}
                activeSessionId={activeSessionId}
                bookmarks={bookmarks}
                onSelectSession={onSelectSession}
                onNewChat={onNewChat}
                onDeleteSession={onDeleteSession}
                onOpenBookmark={onOpenBookmark}
                onClose={onCloseMobile}
              />
            </div>
          </div>,
          document.body
        )}
    </>
  );
};
