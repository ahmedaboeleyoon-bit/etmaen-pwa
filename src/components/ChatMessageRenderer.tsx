import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AlertTriangle,
  Bookmark,
  BookOpen,
  Calculator,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  Clock,
  Copy,
  ExternalLink,
  HelpCircle,
  Image as ImageIcon,
  Info,
  Pill,
  Share2,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatEgpPrice } from '../lib/egyptianDrugsDb';
import { MedicalText } from './MedicalText';
import type {
  ChatMessageRecord,
  ChatUserContent,
  ClinicalCitationSource,
  EvidenceTier,
  GeneralMedicalAnswer,
  GlossaryTerm,
  MissingInfoChip,
} from '../types';

export const TIER_META: Record<EvidenceTier, { badge: string; short: string; cls: string }> = {
  guideline: {
    badge: '🟢 إرشاد رسمي',
    short: 'إرشاد رسمي',
    cls: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-400/35',
  },
  systematic_review: {
    badge: '🔵 مراجعة منهجية',
    short: 'مراجعة منهجية',
    cls: 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-400/35',
  },
  fda_label: {
    badge: '🏛️ نشرة FDA',
    short: 'OpenFDA',
    cls: 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-400/35',
  },
  etmaen_kb: {
    badge: '✅ بروتوكول اطمئن',
    short: 'بروتوكول اطمئن',
    cls: 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border-cyan-400/35',
  },
  rct: {
    badge: '🧪 تجربة سريرية',
    short: 'تجربة سريرية',
    cls: 'bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-400/35',
  },
  review: {
    badge: '📄 مراجعة محكّمة',
    short: 'PubMed',
    cls: 'bg-slate-500/15 text-slate-700 dark:text-slate-300 border-slate-400/30',
  },
};

export function renderTextWithCitations(
  text: string,
  sources: ClinicalCitationSource[] | undefined,
  extraGlossary: GlossaryTerm[],
  onSelectTerm: (term: GlossaryTerm) => void,
  onSelectCitation: (src: ClinicalCitationSource) => void
): React.ReactNode {
  if (!text) return null;
  if (!sources || sources.length === 0) {
    return (
      <MedicalText
        text={text}
        extraGlossary={extraGlossary}
        onSelectTerm={onSelectTerm}
      />
    );
  }

  const byId = new Map(sources.map((s) => [s.id, s]));
  const parts = text.split(/(\[\d+\])/g);

  return parts.map((part, idx) => {
    const m = part.match(/^\[(\d+)\]$/);
    if (m) {
      const id = parseInt(m[1], 10);
      const src = byId.get(id);
      if (!src) return null;
      return (
        <button
          key={`cit-${idx}-${id}`}
          type="button"
          data-sound="soft-tap"
          data-citation-id={id}
          aria-label={`عرض المرجع رقم ${id}: ${src.title}`}
          onClick={() => onSelectCitation(src)}
          className="inline-flex items-center justify-center align-baseline mx-0.5 px-1.5 py-0.2 rounded-md bg-cyan-500/18 hover:bg-cyan-500/30 text-cyan-800 dark:text-cyan-200 border border-cyan-400/40 text-[10px] font-extrabold tabular-nums transition-transform duration-150 ease-out active:scale-90"
        >
          [{id}]
        </button>
      );
    }

    return (
      <MedicalText
        key={`seg-${idx}`}
        text={part}
        extraGlossary={extraGlossary}
        onSelectTerm={onSelectTerm}
      />
    );
  });
}

// ============================================================================
// Citation Inspector Bottom Sheet (Auto-pauses SnowCanvas)
// ============================================================================

export const CitationInspectorSheet: React.FC<{
  source: ClinicalCitationSource | null;
  onClose: () => void;
}> = ({ source, onClose }) => {
  const { registerModalOpen } = useApp();

  useEffect(() => {
    if (!source) return;
    return registerModalOpen();
  }, [source, registerModalOpen]);

  useEffect(() => {
    if (!source) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [source, onClose]);

  if (!source) return null;
  const meta = TIER_META[source.tier] || TIER_META.review;

  return createPortal(
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-md lg-backdrop flex items-end justify-center overscroll-contain"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`مرجع طبي رقم ${source.id}`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md max-h-[82vh] flex flex-col rounded-t-[34px] lg-sheet px-5 pt-3 pb-6 safe-bottom animate-sheet-up will-change-transform overscroll-contain"
      >
        <div className="w-12 h-1.5 rounded-full bg-slate-300/90 dark:bg-slate-600/80 mx-auto mb-3.5" />

        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="space-y-1.5 min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-800 dark:text-cyan-200 text-[11px] font-extrabold tabular-nums">
                مرجع [{source.id}]
              </span>
              <span className={`px-2 py-0.5 rounded-full border text-[10px] font-bold ${meta.cls}`}>
                {meta.badge}
              </span>
              {source.year && (
                <span className="px-2 py-0.5 rounded-full bg-slate-200/75 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[10px] font-bold tabular-nums">
                  {source.year}
                </span>
              )}
            </div>

            <h3
              dir="auto"
              className="text-sm font-extrabold text-slate-900 dark:text-white leading-snug"
            >
              {source.title}
            </h3>
            <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              {source.journalOrSource}
              {source.pmid ? ` · PMID: ${source.pmid}` : ''}
            </p>
          </div>

          <button
            type="button"
            data-sound="soft-tap"
            onClick={onClose}
            aria-label="إغلاق المرجع"
            className="w-9 h-9 rounded-full lg-orb-btn flex items-center justify-center text-slate-600 dark:text-slate-200 shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto rounded-2xl bg-slate-50/85 dark:bg-slate-900/65 border border-slate-200/80 dark:border-slate-800 p-3.5 text-xs text-slate-700 dark:text-slate-200 leading-6">
          {source.excerpt}
        </div>

        {source.url && source.tier !== 'etmaen_kb' && (
          <a
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3.5 w-full py-2.5 px-4 rounded-2xl ios-btn-subtle text-xs font-extrabold text-cyan-700 dark:text-cyan-300 flex items-center justify-center gap-2"
          >
            <span>فتح المصدر الأصلي ({source.pmid ? 'PubMed' : 'الرابط'})</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        )}
      </div>
    </div>,
    document.body
  );
};

// ============================================================================
// Live Gemini-Style Animated Thinking Shimmer Pill (While Loading)
// ============================================================================

const LIVE_THINKING_MESSAGES = [
  'جاري التفكير ومراجعة الجايدلاينز...',
  'استرجاع الأدلة من بروتوكول اطمئن وPubMed وFDA...',
  'فحص الجرعات بالكود وقاعدة الـ 27,617 دواء مصري...',
  'مراجعة العلامات الخطرة وموانع الاستعمال السريرية...',
];

export const ThinkingLoadingBar: React.FC = () => {
  const [stepIdx, setStepIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setStepIdx((prev) => (prev + 1) % LIVE_THINKING_MESSAGES.length);
    }, 2100);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div
      role="status"
      aria-live="polite"
      className="space-y-2.5 animate-fade-in"
    >
      <div className="thinking-shimmer rounded-full px-3.5 py-2 border border-cyan-400/35 inline-flex items-center gap-2 max-w-full">
        <Sparkles
          className="w-4 h-4 text-cyan-600 dark:text-cyan-300 animate-pulse shrink-0"
          aria-hidden="true"
        />
        <span className="text-xs font-extrabold text-cyan-900 dark:text-cyan-100 truncate">
          {LIVE_THINKING_MESSAGES[stepIdx]}
        </span>
      </div>

      <div className="lg-card-quiet rounded-[22px] p-4 space-y-2.5">
        <div className="h-3 w-2/3 rounded-full bg-slate-200/80 dark:bg-slate-800/80 animate-pulse" />
        <div className="h-3 w-full rounded-full bg-slate-200/70 dark:bg-slate-800/70 animate-pulse" />
        <div className="h-3 w-5/6 rounded-full bg-slate-200/60 dark:bg-slate-800/60 animate-pulse" />
      </div>
    </div>
  );
};

// ============================================================================
// Single Chat Turn Renderer (User Bubble or Structured Concise AI Response)
// ============================================================================

interface ChatMessageRendererProps {
  message: ChatMessageRecord;
  readOnly?: boolean;
  isBookmarked?: boolean;
  onChipClick?: (chip: MissingInfoChip) => void;
  onSelectCitation: (src: ClinicalCitationSource) => void;
  onCopyReply?: (answer: GeneralMedicalAnswer) => void;
  onToggleBookmark?: (message: ChatMessageRecord, answer: GeneralMedicalAnswer) => void;
  onShareReply?: (answer: GeneralMedicalAnswer) => void;
}

export const ChatMessageRenderer: React.FC<ChatMessageRendererProps> = ({
  message,
  readOnly = false,
  isBookmarked = false,
  onChipClick,
  onSelectCitation,
  onCopyReply,
  onToggleBookmark,
  onShareReply,
}) => {
  const { openGlossaryTerm, openMarketDrugById } = useApp();
  const [openWhyMap, setOpenWhyMap] = useState<Record<number, boolean>>({});
  const [showDrugs, setShowDrugs] = useState(false);
  const [copiedLocal, setCopiedLocal] = useState(false);

  if (message.role === 'user') {
    const content = message.content_json as ChatUserContent;
    return (
      <div className="flex justify-start animate-fade-in">
        <div className="max-w-[88%] rounded-[22px] rounded-tr-md bg-gradient-to-br from-cyan-600 via-sky-600 to-indigo-600 text-white px-4 py-2.5 shadow-sm space-y-2">
          {content?.attachment && (
            <div className="rounded-xl bg-white/15 border border-white/20 p-2 flex items-center gap-2">
              {content.attachment.previewUrl ? (
                <img
                  src={content.attachment.previewUrl}
                  alt={content.attachment.name}
                  className="w-11 h-11 rounded-lg object-cover border border-white/25 shrink-0"
                />
              ) : (
                <div className="w-9 h-9 rounded-lg bg-white/20 flex items-center justify-center shrink-0">
                  <ImageIcon className="w-4 h-4 text-white" aria-hidden="true" />
                </div>
              )}
              <div className="min-w-0 text-[11px]">
                <div className="font-bold truncate">{content.attachment.name}</div>
                <div className="text-white/75 text-[10px]">صورة تحليل / رسم قلب مرفقة</div>
              </div>
            </div>
          )}
          {content?.text && (
            <p dir="auto" className="text-[13px] font-semibold leading-6 whitespace-pre-wrap">
              {content.text}
            </p>
          )}
        </div>
      </div>
    );
  }

  const answer = message.content_json as GeneralMedicalAnswer;
  const redFlags = (answer.red_flags && answer.red_flags.length > 0 ? answer.red_flags : answer.redFlags) || [];
  const summaryPoints =
    answer.summary_points && answer.summary_points.length > 0
      ? answer.summary_points
      : (answer.keyPoints || []).map((kp) => ({
          heading: kp.heading,
          text: kp.detail,
          why_detail: kp.whyNote,
          citations: kp.citations,
        }));
  const thinkingSteps = answer.thinking_steps || [];
  const missingChips = answer.missing_info_chips || [];
  const sources = answer.sources || [];
  const hasLocalRag = answer.has_local_rag_match !== false;
  const generalWarning =
    answer.general_knowledge_warning ||
    (!hasLocalRag
      ? 'إجابة معتمدة على المعرفة/المراجع العامة (بدون بروتوكول محلي مطابق) — راجع النايب.'
      : undefined);

  const handleCopy = () => {
    onCopyReply?.(answer);
    setCopiedLocal(true);
    window.setTimeout(() => setCopiedLocal(false), 1800);
  };

  return (
    <article className="space-y-2.5 animate-fade-in">
      {/* 1. Gemini-Style Collapsible Thinking Bar (Collapsed by default via native <details>) */}
      {(thinkingSteps.length > 0 || sources.length > 0) && (
        <details className="thinking-disclosure rounded-2xl bg-white/70 dark:bg-slate-900/55 border border-slate-200/80 dark:border-slate-700/65 overflow-hidden">
          <summary
            data-sound="soft-tap"
            className="thinking-summary px-3.5 py-2 text-[11px] font-bold text-slate-600 dark:text-slate-300 hover:text-cyan-700 dark:hover:text-cyan-300 select-none flex items-center justify-between gap-2 cursor-pointer"
          >
            <span className="inline-flex items-center gap-1.5 min-w-0">
              <Sparkles className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400 shrink-0" aria-hidden="true" />
              <span className="truncate">عرض خطوات التفكير السريري</span>
              {typeof answer.retrievalMs === 'number' && (
                <span className="text-[10px] text-slate-400 tabular-nums shrink-0 inline-flex items-center gap-0.5">
                  · <Clock className="w-2.5 h-2.5" aria-hidden="true" />
                  {(answer.retrievalMs / 1000).toFixed(1)}ث
                </span>
              )}
            </span>
            <ChevronDown
              className="thinking-chevron w-3.5 h-3.5 text-slate-400 shrink-0"
              aria-hidden="true"
            />
          </summary>

          <div className="px-3.5 pb-3 pt-1.5 border-t border-slate-200/65 dark:border-slate-800 space-y-2.5 text-[11px]">
            {thinkingSteps.length > 0 && (
              <ol className="space-y-1.5 text-slate-700 dark:text-slate-300 leading-5">
                {thinkingSteps.map((step, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="w-4 h-4 rounded-full bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 text-[10px] font-extrabold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                      {i + 1}
                    </span>
                    <span dir="auto">{step}</span>
                  </li>
                ))}
              </ol>
            )}

            {sources.length > 0 && (
              <div className="pt-1 border-t border-slate-200/60 dark:border-slate-800/80 space-y-1.5">
                <div className="text-[10px] font-extrabold text-slate-500 dark:text-slate-400 flex items-center gap-1">
                  <BookOpen className="w-3 h-3" aria-hidden="true" />
                  <span>المصادر التي تمت مراجعتها ({sources.length}):</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {sources.map((src) => {
                    const meta = TIER_META[src.tier] || TIER_META.review;
                    return (
                      <button
                        key={src.id}
                        type="button"
                        data-sound="soft-tap"
                        onClick={() => onSelectCitation(src)}
                        className={`px-2 py-0.5 rounded-full border text-[10px] font-bold inline-flex items-center gap-1 transition-transform duration-150 active:scale-95 ${meta.cls}`}
                      >
                        <span className="tabular-nums">[{src.id}]</span>
                        <span className="max-w-[160px] truncate">{src.journalOrSource}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </details>
      )}

      {/* 2. Main Structured Concise-First Card */}
      <div className="lg-card-quiet rounded-[24px] p-4 space-y-3">
        {/* Compact Emergency Red Flags Alert Banner */}
        {redFlags.length > 0 && (
          <div
            role="alert"
            className="rounded-2xl bg-rose-500/14 border border-rose-500/40 px-3.5 py-2.5 space-y-1.5"
          >
            <div className="text-[11px] font-extrabold text-rose-700 dark:text-rose-300 flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>⚠️ علامات خطرة تستدعي تدخل فوري</span>
            </div>
            <ul className="space-y-1 text-xs text-rose-950 dark:text-rose-100 leading-5">
              {redFlags.map((rf, i) => (
                <li key={i} className="flex items-start gap-1.5">
                  <span className="text-rose-500 font-extrabold">•</span>
                  <span dir="auto">
                    {renderTextWithCitations(
                      rf,
                      sources,
                      answer.glossary || [],
                      openGlossaryTerm,
                      onSelectCitation
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Deterministic Clinical Trap Guardrails (15 Fatal Traps) */}
        {answer.safetyAlerts && answer.safetyAlerts.length > 0 && (
          <div className="space-y-1.5" aria-label="تنبيهات الأمان السريري">
            {answer.safetyAlerts.map((alert) => (
              <div
                key={alert.id}
                className="rounded-2xl bg-amber-500/12 dark:bg-rose-500/14 border border-rose-400/35 px-3 py-2.5 flex items-start gap-2"
              >
                <ShieldAlert
                  className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="min-w-0 space-y-0.5">
                  <div className="text-[11px] font-extrabold text-rose-800 dark:text-rose-200">
                    {alert.title}
                  </div>
                  <p className="text-[11px] text-slate-800 dark:text-rose-100/90 leading-5">
                    <MedicalText
                      text={alert.detail}
                      extraGlossary={answer.glossary || []}
                      onSelectTerm={openGlossaryTerm}
                    />
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Title & Concise Direct Lead */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <h3 dir="auto" className="text-[14px] font-extrabold text-slate-900 dark:text-white leading-snug">
              {answer.title}
            </h3>
            {answer.phiStripped && (
              <span className="px-2 py-0.5 rounded-full bg-cyan-500/14 text-cyan-700 dark:text-cyan-300 text-[10px] font-bold inline-flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" aria-hidden="true" />
                <span>أُخفيت بيانات شخصية</span>
              </span>
            )}
          </div>

          {answer.directAnswer && (
            <p dir="auto" className="text-xs text-slate-800 dark:text-slate-100 leading-6">
              {renderTextWithCitations(
                answer.directAnswer,
                sources,
                answer.glossary || [],
                openGlossaryTerm,
                onSelectCitation
              )}
            </p>
          )}
        </div>

        {/* Deterministic Verified Code Calculations Card */}
        {answer.verifiedCalculations && answer.verifiedCalculations.length > 0 && (
          <div
            aria-label="حسابات دوائية متحقق منها بالكود"
            className="rounded-2xl bg-emerald-500/10 border border-emerald-400/35 p-3 space-y-2"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold text-emerald-800 dark:text-emerald-200">
                <Calculator className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-300" aria-hidden="true" />
                <span>حساب دوائي مُتحقّق بالكود (100% رياضي)</span>
              </span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/18 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold">
                بلا تخمين
              </span>
            </div>
            <div className="space-y-1.5">
              {answer.verifiedCalculations.map((calc) => (
                <div
                  key={calc.id}
                  className="rounded-xl bg-white/85 dark:bg-slate-900/70 border border-emerald-400/25 p-2.5 space-y-0.5"
                >
                  <div className="text-[11px] font-extrabold text-slate-900 dark:text-white">
                    {calc.title}
                  </div>
                  <div className="text-xs font-extrabold text-emerald-700 dark:text-emerald-300 leading-5">
                    <MedicalText
                      text={calc.result}
                      extraGlossary={answer.glossary || []}
                      onSelectTerm={openGlossaryTerm}
                    />
                  </div>
                  <div className="text-[11px] text-slate-700 dark:text-slate-200 leading-5">
                    {calc.egyptianPractical}
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400">
                    {calc.formula} · {calc.maxCap}
                  </div>
                  {calc.warning && (
                    <div className="text-[11px] font-bold text-rose-700 dark:text-rose-300">
                      ⚠️ {calc.warning}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Concise Scannable Action-First Summary Points ("المختصر المفيد" + "ليه؟") */}
        {summaryPoints.length > 0 && (
          <ul className="space-y-2">
            {summaryPoints.map((pt, idx) => {
              const whyOpen = Boolean(openWhyMap[idx]);
              return (
                <li
                  key={`${pt.heading || 'pt'}-${idx}`}
                  className="rounded-2xl bg-white/75 dark:bg-slate-900/55 border border-slate-200/70 dark:border-slate-800 px-3 py-2.5 space-y-1.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div dir="auto" className="text-xs text-slate-800 dark:text-slate-100 leading-6 flex-1 min-w-0">
                      <span className="inline-block w-1.5 h-1.5 rounded-full bg-cyan-500 ml-1.5 align-middle" />
                      {pt.heading && (
                        <strong className="font-extrabold text-slate-900 dark:text-white ml-1">
                          {pt.heading}:
                        </strong>
                      )}
                      {renderTextWithCitations(
                        pt.text,
                        sources,
                        answer.glossary || [],
                        openGlossaryTerm,
                        onSelectCitation
                      )}
                    </div>

                    {pt.why_detail && (
                      <button
                        type="button"
                        data-sound="soft-tap"
                        aria-expanded={whyOpen}
                        onClick={() =>
                          setOpenWhyMap((prev) => ({ ...prev, [idx]: !prev[idx] }))
                        }
                        className={`shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-extrabold border transition-transform duration-150 ease-out active:scale-95 ${
                          whyOpen
                            ? 'bg-sky-500/20 text-sky-800 dark:text-sky-200 border-sky-400/45'
                            : 'bg-sky-500/10 hover:bg-sky-500/18 text-sky-700 dark:text-sky-300 border-sky-400/25'
                        }`}
                      >
                        <HelpCircle className="w-3 h-3" aria-hidden="true" />
                        <span>ليه؟</span>
                      </button>
                    )}
                  </div>

                  {pt.why_detail && whyOpen && (
                    <div className="rounded-xl bg-sky-50/90 dark:bg-sky-950/40 border border-sky-200/75 dark:border-sky-800/60 px-3 py-2 text-[11px] text-slate-700 dark:text-slate-200 leading-6 animate-fade-in">
                      <MedicalText
                        text={pt.why_detail}
                        extraGlossary={answer.glossary || []}
                        onSelectTerm={openGlossaryTerm}
                      />
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}

        {/* Golden Clinical Pearl (1-line concise takeaway) */}
        {answer.clinicalPearl && (
          <div className="rounded-2xl bg-gradient-to-br from-amber-500/12 via-violet-500/8 to-cyan-500/10 border border-amber-400/30 px-3 py-2 flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-amber-600 dark:text-amber-300 shrink-0 mt-0.5" aria-hidden="true" />
            <p dir="auto" className="text-[11px] font-bold text-slate-900 dark:text-white leading-5">
              <span className="text-amber-700 dark:text-amber-300 ml-1">القاعدة الذهبية:</span>
              <MedicalText
                text={answer.clinicalPearl}
                extraGlossary={answer.glossary || []}
                onSelectTerm={openGlossaryTerm}
              />
            </p>
          </div>
        )}

        {/* Interactive Egyptian Market Drugs Toggle (App mode only) */}
        {!readOnly && answer.egyptianMarketMatches && answer.egyptianMarketMatches.length > 0 && (
          <div className="rounded-2xl bg-emerald-500/8 border border-emerald-400/25 overflow-hidden">
            <button
              type="button"
              data-sound="soft-tap"
              onClick={() => setShowDrugs((v) => !v)}
              aria-expanded={showDrugs}
              className="w-full px-3 py-2 flex items-center justify-between gap-2 text-[11px] font-extrabold text-emerald-800 dark:text-emerald-200"
            >
              <span className="inline-flex items-center gap-1.5">
                <Pill className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-300" aria-hidden="true" />
                <span>الأسماء التجارية وأسعار مصر ({answer.egyptianMarketMatches.length})</span>
              </span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${showDrugs ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>
            {showDrugs && (
              <div className="px-2.5 pb-2.5 space-y-1.5 animate-fade-in">
                {answer.egyptianMarketMatches.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    data-sound="term"
                    onClick={() => openMarketDrugById(m.id)}
                    className="w-full text-right rounded-xl bg-white/90 dark:bg-slate-900/70 border border-emerald-400/20 hover:border-emerald-400/55 px-2.5 py-2 flex items-center justify-between gap-2 transition-transform duration-150 active:scale-[0.985]"
                  >
                    <div className="min-w-0 flex-1">
                      <div
                        dir="ltr"
                        style={{ unicodeBidi: 'isolate' }}
                        className="text-[11px] font-extrabold text-slate-900 dark:text-white truncate text-right"
                      >
                        {m.name}
                      </div>
                      <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                        {m.arabic ? `${m.arabic} · ` : ''}
                        {m.formLabel}
                        {m.alternativesCount > 0 ? ` · ${m.alternativesCount} بديل` : ''}
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[10px] font-extrabold tabular-nums">
                        {m.price > 0 ? `${formatEgpPrice(m.price)} ج.م` : 'غير مسعّر'}
                      </span>
                      <ChevronLeft className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Subtle Source Badges + General-Knowledge Warning */}
        {(sources.length > 0 || generalWarning) && (
          <div className="pt-1 flex flex-wrap items-center gap-1.5">
            {sources.slice(0, 4).map((src) => {
              const meta = TIER_META[src.tier] || TIER_META.review;
              return (
                <button
                  key={src.id}
                  type="button"
                  data-sound="soft-tap"
                  onClick={() => onSelectCitation(src)}
                  className={`px-2 py-0.5 rounded-full border text-[10px] font-bold inline-flex items-center gap-1 transition-transform duration-150 active:scale-95 ${meta.cls}`}
                >
                  <span>{src.tier === 'etmaen_kb' ? 'بروتوكول اطمئن' : src.journalOrSource}</span>
                  {src.year && <span className="opacity-75 tabular-nums">{src.year}</span>}
                </button>
              );
            })}
            {answer.egyptianMarketMatches && answer.egyptianMarketMatches.length > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border border-emerald-400/25 text-[10px] font-bold">
                الأدوية المصرية
              </span>
            )}
            {generalWarning && (
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/14 text-amber-800 dark:text-amber-200 border border-amber-400/35 text-[10px] font-bold inline-flex items-center gap-1">
                <Info className="w-3 h-3 shrink-0" aria-hidden="true" />
                <span>{generalWarning}</span>
              </span>
            )}
          </div>
        )}

        {/* Compact Message Actions Bar: Copy · Bookmark · Share */}
        {!readOnly && (
          <div className="pt-2 border-t border-slate-200/70 dark:border-slate-800/80 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                data-sound="soft-tap"
                onClick={handleCopy}
                className="px-2.5 py-1 rounded-full bg-slate-100/90 dark:bg-slate-800/80 hover:bg-cyan-500/15 text-[11px] font-bold text-slate-600 dark:text-slate-300 inline-flex items-center gap-1 active:scale-95 transition-transform duration-150"
              >
                {copiedLocal ? (
                  <Check className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
                ) : (
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>{copiedLocal ? 'تم النسخ' : 'نسخ'}</span>
              </button>

              <button
                type="button"
                data-sound="soft-tap"
                aria-pressed={isBookmarked}
                onClick={() => onToggleBookmark?.(message, answer)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold inline-flex items-center gap-1 active:scale-95 transition-transform duration-150 ${
                  isBookmarked
                    ? 'bg-amber-500/20 text-amber-800 dark:text-amber-200 border border-amber-400/40'
                    : 'bg-slate-100/90 dark:bg-slate-800/80 hover:bg-amber-500/15 text-slate-600 dark:text-slate-300'
                }`}
              >
                <Bookmark
                  className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`}
                  aria-hidden="true"
                />
                <span>{isBookmarked ? 'محفوظ' : 'حفظ'}</span>
              </button>

              <button
                type="button"
                data-sound="soft-tap"
                onClick={() => onShareReply?.(answer)}
                className="px-2.5 py-1 rounded-full bg-slate-100/90 dark:bg-slate-800/80 hover:bg-cyan-500/15 text-[11px] font-bold text-slate-600 dark:text-slate-300 inline-flex items-center gap-1 active:scale-95 transition-transform duration-150"
              >
                <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>مشاركة</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 3. Anti-Hallucination Missing-Info Quick-Reply Chips */}
      {!readOnly && missingChips.length > 0 && (
        <div className="rounded-2xl bg-cyan-500/8 dark:bg-cyan-950/30 border border-cyan-400/30 px-3.5 py-2.5 space-y-2">
          <div className="text-[11px] font-extrabold text-cyan-800 dark:text-cyan-200">
            لتدقيق الإجابة وتقليل الاحتمالات، اختر أو أضف:
          </div>
          <div className="flex flex-wrap gap-1.5">
            {missingChips.map((chip) => (
              <button
                key={`${chip.label}-${chip.mode}`}
                type="button"
                data-sound="soft-tap"
                onClick={() => onChipClick?.(chip)}
                className="px-3 py-1.5 rounded-full bg-white/90 dark:bg-slate-900/80 hover:bg-cyan-500/18 border border-cyan-400/40 text-[11px] font-bold text-cyan-900 dark:text-cyan-100 active:scale-95 transition-transform duration-150 ease-out"
              >
                {chip.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </article>
  );
};
