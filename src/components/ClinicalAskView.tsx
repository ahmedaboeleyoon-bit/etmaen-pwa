import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ImagePlus,
  Menu,
  MessageSquarePlus,
  PanelLeft,
  PanelRight,
  Share2,
  SlidersHorizontal,
  Sparkles,
  Stethoscope,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../i18n';
import {
  askClinicalQuestion,
  buildHistoryPayload,
  compressClinicalImageFile,
  type ClinicalImagePayload,
} from '../lib/clinicalAsk';
import {
  autoGenerateSessionTitle,
  deleteSessionRemote,
  formatClinicalReplyText,
  generateUuid,
  loadBookmarkedReplies,
  loadLocalChatSessions,
  persistMessageRemote,
  saveLocalChatSessions,
  syncChatSessions,
  toggleBookmarkedReply,
  updateSessionShareRemote,
} from '../lib/chatStore';
import {
  ChatMessageRenderer,
  CitationInspectorSheet,
  ThinkingLoadingBar,
} from './ChatMessageRenderer';
import { ChatHistorySidebar } from './ChatHistorySidebar';
import { ChatShareModal } from './ChatShareModal';
import type {
  BookmarkedClinicalReply,
  ChatMessageRecord,
  ChatSessionRecord,
  ChatUserContent,
  ClarificationAnswerSelection,
  ClinicalCitationSource,
  ClinicalPatientContext,
  GeneralMedicalAnswer,
  MissingInfoChip,
} from '../types';

interface ClinicalAskViewProps {
  initialQuery?: string;
  onClearInitialQuery?: () => void;
  onBack?: () => void;
}

const QUICK_STARTER_CHIPS_AR: Array<{ label: string; query: string }> = [
  {
    label: 'كروب لطفل 12 كيلو',
    query:
      'طفل عمره سنتين وزنه 12 كيلو عنده كروب و Stridor بالراحة، جرعة الديكساميثازون والأدرينالين إيه؟',
  },
  {
    label: 'طفل سخن وبيكح (حالة ناقصة)',
    query: 'طفل جالي الاستقبال بكحة وصوت نباحي (Croup)، أعمل معاه إيه؟',
  },
  {
    label: 'فخ سيفترياكسون لوليد',
    query: 'وليد عمره 10 أيام وزنه 3.5 كجم مشتبه Sepsis، هل أديه سيفترياكسون ولا لأ؟',
  },
  {
    label: 'حامل ضغطها 165/110',
    query: 'مريضة حامل في الشهر الثامن ضغطها 165/110 مع صداع وزغللة، إيه خطوات الطوارئ والأدوية؟',
  },
];

const QUICK_STARTER_CHIPS_EN: Array<{ label: string; query: string }> = [
  {
    label: 'Croup in 12 kg child',
    query:
      '2-year-old child weighing 12 kg with croup and stridor at rest — what are the exact dexamethasone and nebulized epinephrine doses?',
  },
  {
    label: 'Barking cough (incomplete case)',
    query: 'A child presented to the ER with a barking cough (croup). How should I manage?',
  },
  {
    label: 'Neonatal ceftriaxone trap',
    query: '10-day-old neonate (3.5 kg) with suspected sepsis — can I give Ceftriaxone or not?',
  },
  {
    label: 'Pregnant BP 165/110',
    query:
      'Pregnant woman at 34 weeks with BP 165/110, severe headache, and blurred vision — immediate ER management & drugs?',
  },
];

export const ClinicalAskView: React.FC<ClinicalAskViewProps> = ({
  initialQuery,
  onClearInitialQuery,
  onBack,
}) => {
  const { prefs, setActiveTool, showToast } = useApp();
  const { lang, isEn, t } = useLanguage();

  // Sessions & Bookmarks state (local-first + Supabase sync)
  const [sessions, setSessions] = useState<ChatSessionRecord[]>(() => loadLocalChatSessions());
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
  const [bookmarks, setBookmarks] = useState<BookmarkedClinicalReply[]>(() =>
    loadBookmarkedReplies()
  );

  // Sidebar / Drawer state
  const [desktopSidebarOpen, setDesktopSidebarOpen] = useState(true);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  // Composer state
  const [inputText, setInputText] = useState('');
  const [attachment, setAttachment] = useState<ClinicalImagePayload | null>(null);
  const [showContextBar, setShowContextBar] = useState(false);
  const [weightInput, setWeightInput] = useState('');
  const [ageInput, setAgeInput] = useState('');
  const [ageUnit, setAgeUnit] = useState<'years' | 'months'>('years');
  const [isPregnant, setIsPregnant] = useState(false);
  const [isLactating, setIsLactating] = useState(false);
  const [hasRenal, setHasRenal] = useState(false);

  // Request & modal state
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [activeCitation, setActiveCitation] = useState<ClinicalCitationSource | null>(null);
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [shareFocusedReply, setShareFocusedReply] = useState<GeneralMedicalAnswer | null>(null);
  const [shareSyncedToCloud, setShareSyncedToCloud] = useState(false);

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const formRef = useRef<HTMLFormElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const threadBottomRef = useRef<HTMLDivElement | null>(null);
  const autoTriggeredRef = useRef<string | null>(null);
  const activeRequestAbortRef = useRef<{ sessionId: string; controller: AbortController } | null>(
    null
  );
  const focusTimerRef = useRef<number | null>(null);
  const sessionsRef = useRef<ChatSessionRecord[]>(sessions);
  sessionsRef.current = sessions;

  useEffect(() => {
    return () => {
      activeRequestAbortRef.current?.controller.abort();
      activeRequestAbortRef.current = null;
      if (focusTimerRef.current !== null) window.clearTimeout(focusTimerRef.current);
    };
  }, []);

  // Sync sessions from Supabase on mount (if configured & logged in)
  useEffect(() => {
    let cancelled = false;
    syncChatSessions()
      .then((merged) => {
        if (!cancelled) setSessions(merged);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const activeSession = useMemo(
    () => sessions.find((s) => s.id === activeSessionId) || null,
    [sessions, activeSessionId]
  );

  const bookmarkedIds = useMemo(
    () => new Set(bookmarks.map((b) => b.messageId)),
    [bookmarks]
  );

  const activePatientContext = useMemo<ClinicalPatientContext>(() => {
    const w = parseFloat(weightInput);
    const a = parseFloat(ageInput);
    const safeWeight = Number.isFinite(w) && w >= 0.5 && w <= 300 ? w : null;
    const rawAgeMonths =
      Number.isFinite(a) && a >= 0 ? (ageUnit === 'years' ? a * 12 : a) : null;
    const ageMonths =
      rawAgeMonths !== null && rawAgeMonths <= 1440 ? rawAgeMonths : null;
    return {
      weightKg: safeWeight,
      ageMonths,
      isNeonate: ageMonths !== null && ageMonths < 1,
      isPregnant,
      isLactating,
      hasRenalImpairment: hasRenal,
    };
  }, [weightInput, ageInput, ageUnit, isPregnant, isLactating, hasRenal]);

  const contextTagCount = useMemo(() => {
    let count = 0;
    if (activePatientContext.weightKg) count++;
    if (activePatientContext.ageMonths !== null) count++;
    if (isPregnant) count++;
    if (isLactating) count++;
    if (hasRenal) count++;
    return count;
  }, [activePatientContext, isPregnant, isLactating, hasRenal]);

  // Fallback auto-resize ONLY for browsers without CSS `field-sizing: content`
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    if (typeof CSS !== 'undefined' && CSS.supports?.('field-sizing', 'content')) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 144)}px`;
  }, [inputText]);

  // Smooth scroll to bottom when new message or loading state updates
  useEffect(() => {
    if (!activeSession || activeSession.messages.length === 0) return;
    const id = window.setTimeout(() => {
      threadBottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }, 60);
    return () => window.clearTimeout(id);
  }, [activeSession?.messages.length, loading]);

  const updateSessions = useCallback(
    (updater: (prev: ChatSessionRecord[]) => ChatSessionRecord[]) => {
      setSessions((prev) => {
        const next = updater(prev).sort(
          (a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
        );
        saveLocalChatSessions(next);
        return next;
      });
    },
    []
  );

  const resetPatientContext = useCallback(() => {
    setWeightInput('');
    setAgeInput('');
    setAgeUnit('years');
    setIsPregnant(false);
    setIsLactating(false);
    setHasRenal(false);
    setShowContextBar(false);
  }, []);

  const handleNewChat = useCallback(() => {
    setActiveSessionId(null);
    setErrorMsg(null);
    setAttachment(null);
    setInputText('');
    resetPatientContext();
    if (focusTimerRef.current !== null) window.clearTimeout(focusTimerRef.current);
    focusTimerRef.current = window.setTimeout(() => textareaRef.current?.focus(), 60);
  }, [resetPatientContext]);

  const handleDeleteSession = useCallback(
    (id: string) => {
      if (activeRequestAbortRef.current?.sessionId === id) {
        activeRequestAbortRef.current.controller.abort();
        activeRequestAbortRef.current = null;
        setLoading(false);
      }
      updateSessions((prev) => prev.filter((s) => s.id !== id));
      if (activeSessionId === id) {
        setActiveSessionId(null);
        resetPatientContext();
      }
      void deleteSessionRemote(id);
    },
    [activeSessionId, updateSessions, resetPatientContext]
  );

  const handleOpenBookmark = useCallback(
    (bm: BookmarkedClinicalReply) => {
      const existing = sessionsRef.current.find((s) => s.id === bm.sessionId);
      if (existing) {
        setActiveSessionId(existing.id);
        return;
      }
      // Restore bookmarked Q&A as a readable session if original chat was deleted
      const now = bm.savedAt || new Date().toISOString();
      const restoredId = generateUuid();
      const restored: ChatSessionRecord = {
        id: restoredId,
        title: bm.title,
        is_public: false,
        share_token: generateUuid(),
        created_at: now,
        updated_at: now,
        messages: [
          {
            id: generateUuid(),
            session_id: restoredId,
            role: 'user',
            content_json: { text: bm.question },
            created_at: now,
          },
          {
            id: bm.messageId,
            session_id: restoredId,
            role: 'assistant',
            content_json: bm.answer,
            created_at: now,
          },
        ],
      };
      updateSessions((prev) => [restored, ...prev]);
      setActiveSessionId(restoredId);
    },
    [updateSessions]
  );

  const handleSendMessage = useCallback(
    async (overrideText?: string, forceNewSession = false) => {
      const text = (overrideText ?? inputText).trim();
      const imgToSend = overrideText !== undefined ? null : attachment;

      if (text.length < 2 && !imgToSend) {
        setErrorMsg(
          t(
            'اكتب سؤالاً طبياً واضحاً أو أرفق صورة تحليل/رسم قلب أولاً.',
            'Please enter a clinical question or attach a lab/ECG image first.'
          )
        );
        return;
      }
      if (loading) return;

      const now = new Date().toISOString();
      const existingSession = !forceNewSession
        ? sessionsRef.current.find((s) => s.id === activeSessionId) || null
        : null;

      let targetSession: ChatSessionRecord;
      if (existingSession) {
        targetSession = existingSession;
      } else {
        targetSession = {
          id: generateUuid(),
          title: autoGenerateSessionTitle(
            text || t('قراءة تحليل / رسم قلب', 'Lab / ECG Reading')
          ),
          is_public: false,
          share_token: generateUuid(),
          created_at: now,
          updated_at: now,
          messages: [],
        };
      }

      const historyPayload = buildHistoryPayload(targetSession.messages, 10);

      const userContent: ChatUserContent = {
        text:
          text ||
          t(
            'اقرأ وفَسّر صورة التحليل أو رسم القلب المرفقة.',
            'Read and interpret the attached lab or ECG image.'
          ),
        attachment: imgToSend
          ? {
              name: imgToSend.name,
              mimeType: imgToSend.mimeType,
              previewUrl: imgToSend.previewUrl,
            }
          : undefined,
      };

      const userMsg: ChatMessageRecord = {
        id: generateUuid(),
        session_id: targetSession.id,
        role: 'user',
        content_json: userContent,
        created_at: now,
      };

      const priorMessagesResolved = targetSession.messages.map((m) => {
        if (m.role !== 'assistant') return m;
        const ans = m.content_json as GeneralMedicalAnswer;
        if (
          (m.response_type === 'clarification_card' || ans.response_type === 'clarification_card') &&
          (ans.clarification_status || 'pending') === 'pending'
        ) {
          return {
            ...m,
            content_json: {
              ...ans,
              clarification_status: 'skipped' as const,
            },
          };
        }
        return m;
      });

      const sessionWithUser: ChatSessionRecord = {
        ...targetSession,
        updated_at: now,
        messages: [...priorMessagesResolved, userMsg],
      };

      // Optimistically render user message & transition from empty state to active thread immediately
      setActiveSessionId(targetSession.id);
      setInputText('');
      setAttachment(null);
      setErrorMsg(null);
      setLoading(true);

      updateSessions((prev) => {
        const exists = prev.some((s) => s.id === targetSession.id);
        return exists
          ? prev.map((s) => (s.id === targetSession.id ? sessionWithUser : s))
          : [sessionWithUser, ...prev];
      });

      // Persist message (internally upserts session first to prevent concurrent double-upsert)
      void persistMessageRemote(sessionWithUser, userMsg);

      const reqAbort = new AbortController();
      activeRequestAbortRef.current = { sessionId: targetSession.id, controller: reqAbort };

      try {
        const answer = await askClinicalQuestion({
          question: userContent.text,
          rotation: prefs.currentRotation,
          language: lang,
          sessionId: targetSession.id,
          history: historyPayload,
          patientContext: activePatientContext,
          image: imgToSend
            ? { data: imgToSend.data, mimeType: imgToSend.mimeType }
            : null,
          signal: reqAbort.signal,
        });

        if (
          reqAbort.signal.aborted ||
          !sessionsRef.current.some((s) => s.id === targetSession.id)
        ) {
          return;
        }

        const normalizedAnswer: GeneralMedicalAnswer =
          answer.response_type === 'clarification_card'
            ? {
                ...answer,
                original_question: answer.original_question || userContent.text,
                clarification_status: 'pending',
              }
            : answer;

        const assistantTime = new Date().toISOString();
        const assistantMsg: ChatMessageRecord = {
          id: generateUuid(),
          session_id: targetSession.id,
          role: 'assistant',
          response_type: normalizedAnswer.response_type,
          content_json: normalizedAnswer,
          created_at: assistantTime,
        };

        const hasPriorClinicalReply = targetSession.messages.some(
          (m) =>
            m.role === 'assistant' &&
            (m.content_json as GeneralMedicalAnswer).response_type !== 'conversational' &&
            (m.content_json as GeneralMedicalAnswer).response_type !== 'clarification_card' &&
            (m.content_json as GeneralMedicalAnswer).responseMode !== 'chat'
        );
        const refinedTitle =
          !hasPriorClinicalReply && normalizedAnswer.title && normalizedAnswer.title.trim().length >= 4
            ? normalizedAnswer.title.trim().slice(0, 52)
            : sessionWithUser.title;

        const sessionWithReply: ChatSessionRecord = {
          ...sessionWithUser,
          title: refinedTitle,
          updated_at: assistantTime,
          messages: [...sessionWithUser.messages, assistantMsg],
        };

        updateSessions((prev) =>
          prev.map((s) => (s.id === targetSession.id ? sessionWithReply : s))
        );
        void persistMessageRemote(sessionWithReply, assistantMsg);
      } catch (err) {
        if ((err as { name?: string } | null)?.name === 'AbortError' && reqAbort.signal.aborted) {
          return;
        }
        setErrorMsg(
          err instanceof Error
            ? err.message
            : t(
                'تعذر إتمام البحث الطبي الموثّق حالياً.',
                'Unable to complete the clinical search right now.'
              )
        );
      } finally {
        if (activeRequestAbortRef.current?.controller === reqAbort) {
          activeRequestAbortRef.current = null;
        }
        setLoading(false);
      }
    },
    [
      inputText,
      attachment,
      loading,
      activeSessionId,
      prefs.currentRotation,
      lang,
      t,
      activePatientContext,
      updateSessions,
    ]
  );

  const resolveClarificationCard = useCallback(
    async (
      messageId: string,
      mode: 'submitted' | 'skipped',
      selections: ClarificationAnswerSelection[] = [],
      summaryLabels: string[] = []
    ) => {
      if (loading) return;
      const currentSession = sessionsRef.current.find((s) => s.id === activeSessionId);
      if (!currentSession) return;

      const cardIdx = currentSession.messages.findIndex((m) => m.id === messageId);
      if (cardIdx < 0) return;

      const cardMsg = currentSession.messages[cardIdx];
      const cardAns = cardMsg.content_json as GeneralMedicalAnswer;
      const precedingUserMsg =
        cardIdx > 0 && currentSession.messages[cardIdx - 1].role === 'user'
          ? (currentSession.messages[cardIdx - 1].content_json as ChatUserContent)
          : null;
      const originalQuestion = String(
        cardAns.original_question || cardAns.question || precedingUserMsg?.text || ''
      ).trim();
      if (!originalQuestion) return;

      // History strictly before the originating user message so the clarified case runs cleanly as a focused episode
      const messagesBeforeOrigin = currentSession.messages.slice(0, Math.max(0, cardIdx - 1));
      const historyPayload = buildHistoryPayload(messagesBeforeOrigin, 10);

      const collapsedAnswer: GeneralMedicalAnswer = {
        ...cardAns,
        original_question: originalQuestion,
        clarification_status: mode,
        clarification_summary: mode === 'submitted' ? summaryLabels : [],
        clarification_answers: mode === 'submitted' ? selections : [],
      };

      const collapsedSession: ChatSessionRecord = {
        ...currentSession,
        updated_at: new Date().toISOString(),
        messages: currentSession.messages.map((m) =>
          m.id === messageId ? { ...m, content_json: collapsedAnswer } : m
        ),
      };

      updateSessions((prev) =>
        prev.map((s) => (s.id === currentSession.id ? collapsedSession : s))
      );
      setErrorMsg(null);
      setLoading(true);

      const reqAbort = new AbortController();
      activeRequestAbortRef.current = { sessionId: currentSession.id, controller: reqAbort };

      try {
        const answer = await askClinicalQuestion({
          question: originalQuestion,
          originalQuestion,
          rotation: prefs.currentRotation,
          language: lang,
          sessionId: currentSession.id,
          history: historyPayload,
          patientContext: activePatientContext,
          skipClarification: true,
          clarificationAnswers: mode === 'submitted' ? selections : undefined,
          signal: reqAbort.signal,
        });

        if (
          reqAbort.signal.aborted ||
          !sessionsRef.current.some((s) => s.id === currentSession.id)
        ) {
          return;
        }

        const assistantTime = new Date().toISOString();
        const assistantMsg: ChatMessageRecord = {
          id: generateUuid(),
          session_id: currentSession.id,
          role: 'assistant',
          response_type: answer.response_type,
          content_json: answer,
          created_at: assistantTime,
        };

        const hasPriorClinicalReply = messagesBeforeOrigin.some(
          (m) =>
            m.role === 'assistant' &&
            (m.content_json as GeneralMedicalAnswer).response_type !== 'conversational' &&
            (m.content_json as GeneralMedicalAnswer).response_type !== 'clarification_card'
        );
        const refinedTitle =
          !hasPriorClinicalReply && answer.title && answer.title.trim().length >= 4
            ? answer.title.trim().slice(0, 52)
            : collapsedSession.title;

        const sessionWithReply: ChatSessionRecord = {
          ...collapsedSession,
          title: refinedTitle,
          updated_at: assistantTime,
          messages: [...collapsedSession.messages, assistantMsg],
        };

        updateSessions((prev) =>
          prev.map((s) => (s.id === currentSession.id ? sessionWithReply : s))
        );
        void persistMessageRemote(sessionWithReply, assistantMsg);
      } catch (err) {
        if ((err as { name?: string } | null)?.name === 'AbortError' && reqAbort.signal.aborted) {
          return;
        }
        // Revert card back to pending (keeping user's selections intact) so they can retry in 1 tap
        updateSessions((prev) =>
          prev.map((s) =>
            s.id === currentSession.id
              ? {
                  ...s,
                  messages: s.messages.map((m) =>
                    m.id === messageId
                      ? {
                          ...m,
                          content_json: {
                            ...collapsedAnswer,
                            clarification_status: 'pending' as const,
                          },
                        }
                      : m
                  ),
                }
              : s
          )
        );
        setErrorMsg(
          err instanceof Error
            ? err.message
            : t(
                'تعذر إتمام البحث الطبي الموثّق حالياً.',
                'Unable to complete the clinical search right now.'
              )
        );
      } finally {
        if (activeRequestAbortRef.current?.controller === reqAbort) {
          activeRequestAbortRef.current = null;
        }
        setLoading(false);
      }
    },
    [loading, activeSessionId, prefs.currentRotation, lang, t, activePatientContext, updateSessions]
  );

  const handleSubmitClarification = useCallback(
    (messageId: string, selections: ClarificationAnswerSelection[], summaryLabels: string[]) => {
      void resolveClarificationCard(messageId, 'submitted', selections, summaryLabels);
    },
    [resolveClarificationCard]
  );

  const handleSkipClarification = useCallback(
    (messageId: string) => {
      void resolveClarificationCard(messageId, 'skipped', [], []);
    },
    [resolveClarificationCard]
  );

  // Trigger incoming initialQuery from AskTab search or DrugSafetyBottomSheet
  useEffect(() => {
    const clean = (initialQuery || '').trim();
    if (clean.length >= 2 && autoTriggeredRef.current !== clean) {
      autoTriggeredRef.current = clean;
      onClearInitialQuery?.();
      void handleSendMessage(clean, true);
    } else if (!clean) {
      autoTriggeredRef.current = null;
    }
  }, [initialQuery, onClearInitialQuery, handleSendMessage]);

  const handleChipClick = useCallback(
    (chip: MissingInfoChip) => {
      if (chip.mode === 'prefill') {
        setInputText(chip.promptText);
        window.setTimeout(() => {
          const el = textareaRef.current;
          if (el) {
            el.focus();
            el.setSelectionRange(el.value.length, el.value.length);
          }
        }, 30);
        return;
      }
      void handleSendMessage(chip.promptText, false);
    },
    [handleSendMessage]
  );

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      setErrorMsg(null);
      const compressed = await compressClinicalImageFile(file);
      setAttachment(compressed);
      textareaRef.current?.focus();
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : t('تعذر تحميل الصورة.', 'Failed to load image.')
      );
    }
  };

  const handleTextareaKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      // IME-safe Enter check (Modern Web Guidance)
      if (e.nativeEvent.isComposing || e.keyCode === 229) {
        return;
      }
      formRef.current?.requestSubmit();
    }
  };

  const handleCopyReply = useCallback(
    (answer: GeneralMedicalAnswer) => {
      const text = formatClinicalReplyText(answer);
      void navigator.clipboard?.writeText(text);
      showToast(t('تم نسخ الإجابة', 'Answer copied'), 'success');
    },
    [showToast, t]
  );

  const handleToggleBookmark = useCallback(
    (msg: ChatMessageRecord, answer: GeneralMedicalAnswer) => {
      if (!activeSession) return;
      const { list, saved } = toggleBookmarkedReply({
        sessionId: activeSession.id,
        messageId: msg.id,
        title: answer.title || activeSession.title,
        question: answer.question || activeSession.title,
        answer,
      });
      setBookmarks(list);
      showToast(
        saved
          ? t('تم حفظ الإجابة في المفضلة', 'Saved to bookmarks')
          : t('تمت الإزالة من المحفوظات', 'Removed from bookmarks'),
        saved ? 'star' : 'info'
      );
    },
    [activeSession, showToast, t]
  );

  const handleOpenShare = useCallback((reply?: GeneralMedicalAnswer | null) => {
    setShareFocusedReply(reply || null);
    setShareModalOpen(true);
  }, []);

  const handleTogglePublicShare = useCallback(
    async (nextPublic: boolean): Promise<boolean> => {
      if (!activeSession) return false;
      const updated: ChatSessionRecord = {
        ...activeSession,
        is_public: nextPublic,
        share_token: activeSession.share_token || generateUuid(),
        updated_at: new Date().toISOString(),
      };
      updateSessions((prev) => prev.map((s) => (s.id === updated.id ? updated : s)));
      const { syncedToCloud } = await updateSessionShareRemote(updated);
      setShareSyncedToCloud(syncedToCloud);
      return syncedToCloud;
    },
    [activeSession, updateSessions]
  );

  const isEmptyState = !activeSession || activeSession.messages.length === 0;
  const handleBackNav = () => {
    if (onBack) onBack();
    else setActiveTool('hub');
  };

  return (
    <div className="flex items-start gap-4 w-full min-h-[calc(100svh-104px)]">
      {/* Desktop Collapsible RTL Right Sidebar + Mobile Slide-Over Drawer */}
      <ChatHistorySidebar
        sessions={sessions}
        activeSessionId={activeSessionId}
        bookmarks={bookmarks}
        desktopOpen={desktopSidebarOpen}
        mobileOpen={mobileDrawerOpen}
        onCloseMobile={() => setMobileDrawerOpen(false)}
        onSelectSession={(id) => {
          setActiveSessionId(id);
          setErrorMsg(null);
          resetPatientContext();
        }}
        onNewChat={handleNewChat}
        onDeleteSession={handleDeleteSession}
        onOpenBookmark={handleOpenBookmark}
      />

      {/* Main Gemini-Style Chat Column (Centered max-w-[740px] editorial column) */}
      <div className="flex-1 min-w-0 flex flex-col min-h-[calc(100svh-104px)]">
        <div className="w-full max-w-[740px] mx-auto flex-1 flex flex-col">
        {/* Compact Sticky Chat Top Header */}
        <div className="sticky top-[calc(max(env(safe-area-inset-top),0.65rem)+64px)] z-20 rounded-full bg-white/95 dark:bg-[#1E293B]/95 backdrop-blur-md border border-[#E2E8F0] dark:border-[#334155] px-2 py-1.5 flex items-center justify-between gap-1.5 mb-4 shadow-xs">
          <div className="flex items-center gap-1 min-w-0">
            {/* Mobile Drawer Trigger */}
            <button
              type="button"
              data-sound="soft-tap"
              aria-label={t('الشاتات القديمة', 'Chat History')}
              onClick={() => setMobileDrawerOpen(true)}
              className="lg:hidden w-9 h-9 rounded-full hover:bg-slate-200/60 dark:hover:bg-slate-800/70 flex items-center justify-center text-slate-700 dark:text-slate-200 relative shrink-0"
            >
              <Menu className="w-[18px] h-[18px]" aria-hidden="true" />
              {sessions.length > 0 && (
                <span
                  className={`absolute top-1 w-2 h-2 rounded-full bg-cyan-500 ${
                    isEn ? 'right-1' : 'left-1'
                  }`}
                />
              )}
            </button>

            {/* Desktop Sidebar Toggle */}
            <button
              type="button"
              data-sound="soft-tap"
              aria-label={
                desktopSidebarOpen
                  ? t('إخفاء سجل المحادثات', 'Hide chat history')
                  : t('إظهار سجل المحادثات', 'Show chat history')
              }
              onClick={() => setDesktopSidebarOpen((v) => !v)}
              className="hidden lg:flex w-9 h-9 rounded-full hover:bg-slate-200/60 dark:hover:bg-slate-800/70 items-center justify-center text-slate-700 dark:text-slate-200 shrink-0"
            >
              {isEn ? (
                <PanelLeft className="w-[18px] h-[18px]" aria-hidden="true" />
              ) : (
                <PanelRight className="w-[18px] h-[18px]" aria-hidden="true" />
              )}
            </button>

            {/* Back to Tools Hub */}
            <button
              type="button"
              data-sound="soft-tap"
              onClick={handleBackNav}
              aria-label={t('رجوع لأدواتي', 'Back to Tools')}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full hover:bg-slate-200/60 dark:hover:bg-slate-800/70 text-xs font-bold text-slate-700 dark:text-slate-200 shrink-0"
            >
              {isEn ? (
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">{t('أدواتي', 'Tools')}</span>
            </button>

            {/* Active Session Title */}
            <div className={`min-w-0 ${isEn ? 'pl-1' : 'pr-1'}`}>
              <div className="text-xs font-bold text-[#0F172A] dark:text-[#F1F5F9] truncate">
                {activeSession ? activeSession.title : t('اسألني', 'Ask Me')}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            {/* Share Active Chat Button */}
            {activeSession && activeSession.messages.length > 0 && (
              <button
                type="button"
                data-sound="soft-tap"
                onClick={() => handleOpenShare(null)}
                aria-label={t('مشاركة المحادثة', 'Share conversation')}
                className="relative px-2.5 py-1.5 rounded-full bg-[#F1F5F9] dark:bg-[#0F172A] hover:bg-[#E2E8F0] dark:hover:bg-[#334155] border border-[#E2E8F0] dark:border-[#334155] text-[#334155] dark:text-[#F1F5F9] text-[11px] font-bold inline-flex items-center gap-1 active:scale-95 transition-transform duration-150"
              >
                <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t('مشاركة', 'Share')}</span>
                {activeSession.is_public && (
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full bg-[#64748B] dark:bg-[#CBD5E1]"
                  />
                )}
              </button>
            )}

            {/* + New Chat Button */}
            <button
              type="button"
              data-sound="soft-tap"
              onClick={handleNewChat}
              aria-label={t('محادثة جديدة', 'New Chat')}
              className="px-2.5 py-1.5 rounded-full bg-[#F1F5F9] dark:bg-[#0F172A] hover:bg-[#E2E8F0] dark:hover:bg-[#334155] border border-[#E2E8F0] dark:border-[#334155] text-[#334155] dark:text-[#F1F5F9] text-[11px] font-bold inline-flex items-center gap-1 active:scale-95 transition-transform duration-150"
            >
              <MessageSquarePlus className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">{t('+ محادثة جديدة', '+ New Chat')}</span>
            </button>
          </div>
        </div>

        {/* Chat Area: Centered Empty State OR Scrollable Multi-Turn Thread */}
        {isEmptyState ? (
          <section className="flex-1 flex flex-col items-center justify-center text-center px-2 pb-44 pt-4 space-y-5 animate-fade-in">
            <div className="space-y-3 max-w-sm">
              <div className="w-14 h-14 rounded-3xl mx-auto bg-gradient-to-br from-cyan-500 via-sky-500 to-indigo-600 shadow-lg shadow-cyan-500/25 flex items-center justify-center text-white border border-white/30">
                <Stethoscope className="w-7 h-7" aria-hidden="true" />
              </div>

              <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A] dark:text-[#F1F5F9] leading-snug">
                {t(
                  'أهلاً دكتور، إيه الحالة اللي معاك النهاردة؟',
                  'Hello Doctor, what case are you managing today?'
                )}
              </h2>
              <p className="text-[13.5px] text-[#475569] dark:text-[#94A3B8] leading-[1.75]">
                {t(
                  'اسأل عن أي حالة استقبال، جرعة أطفال، أو ارفع صورة تحليل / رسم قلب — إجابة مختصرة موثّقة بالجايدلاينز وأسعار أدوية مصر بدون تخمين.',
                  'Ask about any ER case, pediatric dose, or upload a lab / ECG image — concise answers backed by clinical guidelines and Egyptian drug prices with zero guesswork.'
                )}
              </p>
            </div>

            {/* 4 Quick Clinical Starter Chips */}
            <div className="w-full max-w-[600px] grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {(isEn ? QUICK_STARTER_CHIPS_EN : QUICK_STARTER_CHIPS_AR).map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  data-sound="soft-tap"
                  disabled={loading}
                  onClick={() => void handleSendMessage(chip.query, true)}
                  className={`bg-white dark:bg-[#1E293B] hover:border-[#94A3B8] dark:hover:border-[#64748B] border border-[#E2E8F0] dark:border-[#334155] rounded-2xl px-3.5 py-3 flex items-start gap-2.5 active:scale-[0.98] transition-transform duration-150 ease-out ${
                    isEn ? 'text-left' : 'text-right'
                  }`}
                >
                  <Sparkles
                    className="w-4 h-4 text-[#64748B] dark:text-[#94A3B8] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="min-w-0 space-y-0.5">
                    <div className="text-[13px] font-bold text-[#0F172A] dark:text-[#F1F5F9]">
                      {chip.label}
                    </div>
                    <div className="text-[11.5px] text-[#475569] dark:text-[#94A3B8] line-clamp-1">
                      {chip.query}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </section>
        ) : (
          <section
            aria-label={t('المحادثة الطبية', 'Clinical conversation')}
            className="flex-1 space-y-7 pb-44 pt-2"
          >
            {activeSession.messages.map((msg) => (
              <ChatMessageRenderer
                key={msg.id}
                message={msg}
                isBookmarked={bookmarkedIds.has(msg.id)}
                clarificationDisabled={loading}
                onChipClick={handleChipClick}
                onSelectCitation={setActiveCitation}
                onCopyReply={handleCopyReply}
                onToggleBookmark={handleToggleBookmark}
                onShareReply={(ans) => handleOpenShare(ans)}
                onSubmitClarification={handleSubmitClarification}
                onSkipClarification={handleSkipClarification}
              />
            ))}

            {/* Gemini-Style Live Thinking Shimmer Bar while awaiting /api/ask */}
            {loading && <ThinkingLoadingBar />}

            {/* Friendly Error Banner */}
            {errorMsg && !loading && (
              <div
                role="alert"
                className="rounded-2xl bg-rose-500/12 border border-rose-400/35 p-3.5 flex items-start gap-2.5 text-xs text-rose-800 dark:text-rose-200 animate-fade-in"
              >
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-rose-500" aria-hidden="true" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div ref={threadBottomRef} className="h-2" />
          </section>
        )}
        </div>

        {/* Fixed Bottom Gemini-Style Composer Bar (Solid Surface Gradient + 740px Centered Column) */}
        <div className="fixed bottom-0 inset-x-0 z-30 safe-bottom pointer-events-none pb-3 pt-6 bg-gradient-to-t from-[#F8FAFC] via-[#F8FAFC]/95 to-transparent dark:from-[#0F172A] dark:via-[#0F172A]/95 dark:to-transparent">
          <div className="w-full max-w-[740px] lg:max-w-[1060px] mx-auto px-4 flex items-end gap-4">
            {desktopSidebarOpen && <div aria-hidden="true" className="hidden lg:block w-72 shrink-0" />}
            <div className="flex-1 min-w-0 pointer-events-auto">
            <div className="w-full max-w-[740px] mx-auto space-y-2">
            {/* Optional Collapsible Patient Context Bar */}
            {showContextBar && (
              <div className="lg-sheet rounded-2xl p-3 space-y-2.5 border border-cyan-400/25 shadow-lg animate-fade-in">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-extrabold text-slate-700 dark:text-slate-200">
                    {t(
                      'معطيات المريض الدقيقة (للحساب الرياضي ومنع التخمين)',
                      'Exact Patient Parameters (for deterministic dosing)'
                    )}
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowContextBar(false)}
                    aria-label={t('إغلاق بيانات المريض', 'Close patient details')}
                    className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <label className="space-y-1 block">
                    <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400">
                      {t('الوزن (كجم)', 'Weight (kg)')}
                    </span>
                    <input
                      type="number"
                      inputMode="decimal"
                      min="0.5"
                      max="250"
                      step="0.5"
                      value={weightInput}
                      onChange={(e) => setWeightInput(e.target.value)}
                      placeholder={t('مثلاً 12', 'e.g. 12')}
                      className="w-full rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-xs text-slate-900 dark:text-white outline-none focus:border-cyan-500"
                    />
                  </label>
                  <label className="space-y-1 block">
                    <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400">
                      {t('العمر', 'Age')}
                    </span>
                    <div className="flex gap-1">
                      <input
                        type="number"
                        inputMode="decimal"
                        min="0"
                        max="120"
                        value={ageInput}
                        onChange={(e) => setAgeInput(e.target.value)}
                        placeholder={t('مثلاً 2', 'e.g. 2')}
                        className="w-full rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-xs text-slate-900 dark:text-white outline-none focus:border-cyan-500"
                      />
                      <select
                        aria-label={t('وحدة العمر', 'Age unit')}
                        value={ageUnit}
                        onChange={(e) => setAgeUnit(e.target.value as 'years' | 'months')}
                        className="rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2 py-1.5 text-[11px] font-bold text-slate-700 dark:text-slate-200 outline-none"
                      >
                        <option value="years">{t('سنة', 'yr')}</option>
                        <option value="months">{t('شهر', 'mo')}</option>
                      </select>
                    </div>
                  </label>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setIsPregnant((v) => !v)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold border transition-colors ${
                      isPregnant
                        ? 'bg-rose-500/20 text-rose-700 dark:text-rose-200 border-rose-400/45'
                        : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {t('حمل', 'Pregnant')}
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsLactating((v) => !v)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold border transition-colors ${
                      isLactating
                        ? 'bg-amber-500/20 text-amber-800 dark:text-amber-200 border-amber-400/45'
                        : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {t('رضاعة طبيعية', 'Lactating')}
                  </button>
                  <button
                    type="button"
                    onClick={() => setHasRenal((v) => !v)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold border transition-colors ${
                      hasRenal
                        ? 'bg-indigo-500/20 text-indigo-700 dark:text-indigo-200 border-indigo-400/45'
                        : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {t('قصور كلوي', 'Renal Impairment')}
                  </button>
                </div>
              </div>
            )}

            {/* Attached Lab/ECG Image Preview Strip */}
            {attachment && (
              <div className="lg-sheet rounded-2xl px-3 py-2 flex items-center justify-between gap-2.5 border border-cyan-400/35 animate-fade-in">
                <div className="flex items-center gap-2.5 min-w-0">
                  <img
                    src={attachment.previewUrl}
                    alt={attachment.name}
                    className="w-10 h-10 rounded-xl object-cover border border-slate-300/60 dark:border-slate-700 shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                      {attachment.name}
                    </div>
                    <div className="text-[10px] text-amber-700 dark:text-amber-300 font-semibold">
                      {t(
                        'تأكد من تغطية اسم المريض للحفاظ على الخصوصية',
                        'Make sure to cover the patient name for privacy'
                      )}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  aria-label={t('إزالة الصورة المرفقة', 'Remove attached image')}
                  onClick={() => setAttachment(null)}
                  className="w-7 h-7 rounded-full hover:bg-rose-500/15 text-slate-500 hover:text-rose-500 flex items-center justify-center shrink-0"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            )}

            {/* Main Fixed Bottom Chat Input Pill */}
            <form
              ref={formRef}
              onSubmit={(e) => {
                e.preventDefault();
                void handleSendMessage();
              }}
              className="rounded-[26px] bg-white dark:bg-[#1E293B] shadow-md shadow-slate-900/5 dark:shadow-black/30 px-2.5 py-2 flex items-end gap-1.5 border border-[#E2E8F0] dark:border-[#334155]"
            >
              {/* Hidden File Input for Lab/ECG Images */}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="sr-only"
                aria-label={t('إرفاق صورة تحليل أو رسم قلب', 'Attach lab or ECG image')}
              />

              {/* Attachment Button (Lab / ECG image) */}
              <button
                type="button"
                data-sound="soft-tap"
                disabled={loading}
                onClick={() => fileInputRef.current?.click()}
                aria-label={t('إرفاق صورة تحليل أو رسم قلب', 'Attach lab or ECG image')}
                title={t('إرفاق صورة تحليل أو رسم قلب', 'Attach lab or ECG image')}
                className="w-10 h-10 rounded-full hover:bg-cyan-500/15 text-slate-600 dark:text-slate-300 hover:text-cyan-700 dark:hover:text-cyan-300 flex items-center justify-center shrink-0 transition-colors"
              >
                <ImagePlus className="w-[19px] h-[19px]" aria-hidden="true" />
              </button>

              {/* Patient Context Toggle Button */}
              <button
                type="button"
                data-sound="soft-tap"
                onClick={() => setShowContextBar((v) => !v)}
                aria-expanded={showContextBar}
                aria-label={t(
                  'إضافة بيانات المريض (وزن، عمر، حمل، كلى)',
                  'Add patient parameters (weight, age, pregnancy, renal)'
                )}
                title={t('بيانات المريض (وزن، عمر، حمل، كلى)', 'Patient parameters (weight, age, pregnancy, renal)')}
                className={`relative w-9 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                  showContextBar || contextTagCount > 0
                    ? 'text-cyan-700 dark:text-cyan-300 bg-cyan-500/12'
                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-200/60 dark:hover:bg-slate-800/70'
                }`}
              >
                <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
                {contextTagCount > 0 && (
                  <span
                    className={`absolute top-1.5 w-3.5 h-3.5 rounded-full bg-cyan-500 text-white text-[9px] font-extrabold flex items-center justify-center tabular-nums ${
                      isEn ? 'left-1' : 'right-1'
                    }`}
                  >
                    {contextTagCount}
                  </span>
                )}
              </button>

              {/* Auto-Expanding IME-Safe Textarea */}
              <div className="flex-1 min-w-0 py-1">
                <label htmlFor="etmaen-clinical-chat-input" className="sr-only">
                  {t('اكتب سؤالك الطبي أو تفاصيل الحالة', 'Type your clinical question or case details')}
                </label>
                <textarea
                  id="etmaen-clinical-chat-input"
                  ref={textareaRef}
                  rows={1}
                  dir="auto"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={handleTextareaKeyDown}
                  placeholder={
                    isEmptyState
                      ? t(
                          'اسأل عن حالة، جرعة أطفال، أو ارفع تحليل / ECG...',
                          'Ask about a case, pediatric dose, or attach lab / ECG...'
                        )
                      : t(
                          'اكتب متابعة أو أضف وزن/عمر المريض...',
                          'Ask a follow-up or add patient weight/age...'
                        )
                  }
                  className="chat-autogrow-textarea bg-transparent px-1.5 py-1 text-[14px] text-slate-900 dark:text-[#E2E8F0] placeholder:text-slate-400 dark:placeholder:text-[#94A3B8]/70 outline-none leading-6"
                />
              </div>

              {/* Explicit Submit / Send Button */}
              <button
                type="submit"
                data-sound="soft-tap"
                disabled={loading || (inputText.trim().length < 1 && !attachment)}
                aria-label={t('إرسال السؤال الطبي', 'Send clinical question')}
                className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-transform duration-150 ease-out active:scale-90 ${
                  loading || (inputText.trim().length < 1 && !attachment)
                    ? 'bg-[#E2E8F0] dark:bg-[#334155] text-[#94A3B8] cursor-not-allowed'
                    : 'bg-[#0F172A] dark:bg-[#F1F5F9] text-white dark:text-[#0F172A]'
                }`}
              >
                <ArrowUp className="w-5 h-5 stroke-[2.4]" aria-hidden="true" />
              </button>
            </form>
            </div>
            </div>
          </div>
        </div>
      </div>

      {/* Citation Inspector Sheet (Auto-pauses SnowCanvas) */}
      <CitationInspectorSheet
        source={activeCitation}
        onClose={() => setActiveCitation(null)}
      />

      {/* Share Conversation Bottom Sheet */}
      <ChatShareModal
        open={shareModalOpen}
        session={activeSession}
        focusedReply={shareFocusedReply}
        syncedToCloud={shareSyncedToCloud}
        onTogglePublic={handleTogglePublicShare}
        onClose={() => setShareModalOpen(false)}
      />
    </div>
  );
};
