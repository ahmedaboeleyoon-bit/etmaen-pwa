import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AlertTriangle,
  Bookmark,
  BookOpen,
  Calculator,
  Check,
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
    badge: 'إرشاد رسمي',
    short: 'إرشاد رسمي',
    cls: 'text-emerald-700 dark:text-emerald-300',
  },
  systematic_review: {
    badge: 'مراجعة منهجية',
    short: 'مراجعة منهجية',
    cls: 'text-sky-700 dark:text-sky-300',
  },
  fda_label: {
    badge: 'نشرة FDA',
    short: 'OpenFDA',
    cls: 'text-indigo-700 dark:text-indigo-300',
  },
  etmaen_kb: {
    badge: 'بروتوكول اطمئن',
    short: 'بروتوكول اطمئن',
    cls: 'text-cyan-700 dark:text-cyan-300',
  },
  rct: {
    badge: 'تجربة سريرية',
    short: 'تجربة سريرية',
    cls: 'text-violet-700 dark:text-violet-300',
  },
  review: {
    badge: 'مراجعة محكّمة',
    short: 'PubMed',
    cls: 'text-slate-600 dark:text-[#94A3B8]',
  },
};

/**
 * Deduplicates sources strictly by PMID or normalized title + source label so
 * repeated items (like duplicate "بروتوكول اطمئن 2026") never appear more than once.
 */
export function deduplicateSources(
  sources: ClinicalCitationSource[] | undefined
): ClinicalCitationSource[] {
  if (!sources || sources.length === 0) return [];
  const seen = new Set<string>();
  const unique: ClinicalCitationSource[] = [];

  for (const src of sources) {
    if (!src) continue;
    const normTitle = String(src.title || '')
      .toLowerCase()
      .replace(/\s+/g, ' ')
      .trim();
    const normJournal = String(src.journalOrSource || '')
      .toLowerCase()
      .replace(/\s+/g, ' ')
      .trim();
    const key = src.pmid
      ? `pmid:${src.pmid}`
      : normTitle
        ? `title:${normTitle}`
        : `src:${normJournal}:${src.year || ''}`;

    if (seen.has(key)) continue;
    seen.add(key);
    unique.push(src);
  }
  return unique;
}

const DOSE_HIGHLIGHT_RE =
  /(\d+(?:\.\d+)?\s*(?:mg|mcg|g|iu)\s*\/\s*\d*(?:\.\d+)?\s*ml|\d+(?:\.\d+)?(?:\s*[–-]\s*\d+(?:\.\d+)?)?\s*(?:mg\/kg(?:\/(?:day|dose|hr|min))?|ml\/kg|mcg\/kg|unit\/kg\/hr|mg\/ml|mEq\/L|mmHg|mg|ml|mcg|%|مجم|مل|سم|وحدة))/gi;

function renderDoseHighlightedText(
  segment: string,
  extraGlossary: GlossaryTerm[],
  onSelectTerm: (term: GlossaryTerm) => void,
  keyPrefix: string
): React.ReactNode {
  if (!segment) return null;
  const parts = segment.split(DOSE_HIGHLIGHT_RE);
  if (parts.length === 1) {
    return (
      <MedicalText
        text={segment}
        extraGlossary={extraGlossary}
        onSelectTerm={onSelectTerm}
        plainInline
      />
    );
  }

  return parts.map((part, idx) => {
    if (!part) return null;
    if (idx % 2 === 1) {
      return (
        <strong
          key={`${keyPrefix}-d-${idx}`}
          dir="ltr"
          style={{ unicodeBidi: 'isolate' }}
          className="font-bold text-slate-950 dark:text-sky-200 inline-block align-baseline"
        >
          {part}
        </strong>
      );
    }
    return (
      <MedicalText
        key={`${keyPrefix}-t-${idx}`}
        text={part}
        extraGlossary={extraGlossary}
        onSelectTerm={onSelectTerm}
        plainInline
      />
    );
  });
}

/**
 * Renders eye-friendly clinical prose:
 * - Emphasizes **bold** decisions & numeric doses (NOT English terminology)
 * - Renders English medical terms inline without pills (plainInline)
 * - Renders [1], [2] citations as subtle superscripts (<sup>) without green/blue boxes
 */
export function renderTextWithCitations(
  text: string,
  sources: ClinicalCitationSource[] | undefined,
  extraGlossary: GlossaryTerm[],
  onSelectTerm: (term: GlossaryTerm) => void,
  onSelectCitation: (src: ClinicalCitationSource) => void
): React.ReactNode {
  if (!text) return null;
  const byId = new Map((sources || []).map((s) => [s.id, s]));

  // Split markdown **bold** spans first
  const boldSegments = text.split(/(\*\*[^*]+\*\*)/g);

  return boldSegments.map((seg, segIdx) => {
    if (!seg) return null;
    const boldMatch = seg.match(/^\*\*([^*]+)\*\*$/);
    const isBold = Boolean(boldMatch);
    const innerText = isBold ? boldMatch![1] : seg;

    const citParts = innerText.split(/(\[\d+\])/g);
    const renderedParts = citParts.map((part, partIdx) => {
      const m = part.match(/^\[(\d+)\]$/);
      if (m) {
        const id = parseInt(m[1], 10);
        const src = byId.get(id);
        if (!src) return null;
        return (
          <sup key={`cit-${segIdx}-${partIdx}-${id}`} className="mx-0.5 leading-none">
            <button
              type="button"
              data-sound="soft-tap"
              data-citation-id={id}
              aria-label={`عرض المرجع رقم ${id}: ${src.title}`}
              onClick={() => onSelectCitation(src)}
              className="text-[10.5px] font-semibold text-sky-600 dark:text-sky-400 hover:underline underline-offset-2 tabular-nums cursor-pointer"
            >
              [{id}]
            </button>
          </sup>
        );
      }

      if (isBold) {
        return (
          <MedicalText
            key={`bseg-${segIdx}-${partIdx}`}
            text={part}
            extraGlossary={extraGlossary}
            onSelectTerm={onSelectTerm}
            plainInline
          />
        );
      }

      return (
        <React.Fragment key={`pseg-${segIdx}-${partIdx}`}>
          {renderDoseHighlightedText(part, extraGlossary, onSelectTerm, `r-${segIdx}-${partIdx}`)}
        </React.Fragment>
      );
    });

    if (isBold) {
      return (
        <strong
          key={`strong-${segIdx}`}
          className="font-bold text-slate-950 dark:text-sky-200"
        >
          {renderedParts}
        </strong>
      );
    }

    return <React.Fragment key={`frag-${segIdx}`}>{renderedParts}</React.Fragment>;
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
        className="w-full max-w-md max-h-[82vh] flex flex-col rounded-t-[30px] bg-white dark:bg-[#0f172a] border-t border-slate-200 dark:border-slate-800 px-5 pt-3 pb-6 safe-bottom animate-sheet-up will-change-transform overscroll-contain shadow-2xl"
      >
        <div className="w-12 h-1.5 rounded-full bg-slate-300/90 dark:bg-slate-700 mx-auto mb-3.5" />

        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="space-y-1.5 min-w-0">
            <div className="flex items-center gap-2 text-[11px] font-semibold">
              <span className="text-sky-600 dark:text-sky-400 tabular-nums">
                مرجع [{source.id}]
              </span>
              <span className="text-slate-300 dark:text-slate-700">·</span>
              <span className={meta.cls}>{meta.badge}</span>
              {source.year && (
                <>
                  <span className="text-slate-300 dark:text-slate-700">·</span>
                  <span className="text-slate-500 dark:text-[#94A3B8] tabular-nums">
                    {source.year}
                  </span>
                </>
              )}
            </div>

            <h3
              dir="auto"
              className="text-sm font-bold text-slate-900 dark:text-[#E2E8F0] leading-snug"
            >
              {source.title}
            </h3>
            <p className="text-xs text-slate-500 dark:text-[#94A3B8]">
              {source.journalOrSource}
              {source.pmid ? ` · PMID: ${source.pmid}` : ''}
            </p>
          </div>

          <button
            type="button"
            data-sound="soft-tap"
            onClick={onClose}
            aria-label="إغلاق المرجع"
            className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-[#E2E8F0] shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto rounded-2xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 p-3.5 text-[13px] text-slate-700 dark:text-[#E2E8F0] leading-[1.8]">
          {source.excerpt}
        </div>

        {source.url && source.tier !== 'etmaen_kb' && (
          <a
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3.5 w-full py-2.5 px-4 rounded-2xl bg-sky-500/12 hover:bg-sky-500/20 text-xs font-bold text-sky-700 dark:text-sky-300 flex items-center justify-center gap-2"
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
  'فحص الجرعات بالكود وقاعدة أدوية مصر...',
  'مراجعة العلامات الخطرة والتركيزات...',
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
    <div role="status" aria-live="polite" className="space-y-3 py-2 animate-fade-in">
      <div className="thinking-shimmer rounded-full px-3.5 py-1.5 border border-sky-400/25 inline-flex items-center gap-2 max-w-full">
        <Sparkles
          className="w-3.5 h-3.5 text-sky-600 dark:text-sky-300 animate-pulse shrink-0"
          aria-hidden="true"
        />
        <span className="text-xs font-semibold text-slate-800 dark:text-[#E2E8F0] truncate">
          {LIVE_THINKING_MESSAGES[stepIdx]}
        </span>
      </div>

      <div className="space-y-2.5 pl-6">
        <div className="h-3.5 w-2/3 rounded-full bg-slate-200/80 dark:bg-slate-800/80 animate-pulse" />
        <div className="h-3.5 w-full rounded-full bg-slate-200/70 dark:bg-slate-800/70 animate-pulse" />
        <div className="h-3.5 w-4/5 rounded-full bg-slate-200/60 dark:bg-slate-800/60 animate-pulse" />
      </div>
    </div>
  );
};

// ============================================================================
// Single Chat Turn Renderer (Clean Editorial Eye-Comfort Layout)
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
  const [showSources, setShowSources] = useState(false);
  const [copiedLocal, setCopiedLocal] = useState(false);

  const answer =
    message.role === 'assistant' ? (message.content_json as GeneralMedicalAnswer) : null;

  const uniqueSources = useMemo(
    () => deduplicateSources(answer?.sources),
    [answer?.sources]
  );

  if (message.role === 'user') {
    const content = message.content_json as ChatUserContent;
    return (
      <div className="flex justify-start animate-fade-in">
        <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-slate-200/85 dark:bg-[#172235] text-slate-900 dark:text-[#E2E8F0] px-4 py-2.5 space-y-2 border border-slate-300/60 dark:border-slate-700/60">
          {content?.attachment && (
            <div className="rounded-xl bg-white/70 dark:bg-slate-900/60 border border-slate-300/50 dark:border-slate-700/60 p-2 flex items-center gap-2">
              {content.attachment.previewUrl ? (
                <img
                  src={content.attachment.previewUrl}
                  alt={content.attachment.name}
                  className="w-11 h-11 rounded-lg object-cover shrink-0"
                />
              ) : (
                <div className="w-9 h-9 rounded-lg bg-slate-200 dark:bg-slate-800 flex items-center justify-center shrink-0">
                  <ImageIcon className="w-4 h-4 text-slate-600 dark:text-[#94A3B8]" aria-hidden="true" />
                </div>
              )}
              <div className="min-w-0 text-[11px]">
                <div className="font-bold truncate">{content.attachment.name}</div>
                <div className="text-slate-500 dark:text-[#94A3B8] text-[10px]">
                  صورة تحليل / رسم قلب مرفقة
                </div>
              </div>
            </div>
          )}
          {content?.text && (
            <p dir="auto" className="text-[14.5px] font-medium leading-[1.75] whitespace-pre-wrap">
              {content.text}
            </p>
          )}
        </div>
      </div>
    );
  }

  if (!answer) return null;

  const allSources = answer.sources || [];
  const redFlags =
    (answer.red_flags && answer.red_flags.length > 0 ? answer.red_flags : answer.redFlags) || [];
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
  const safetyAlerts = answer.safetyAlerts || [];
  const marketMatches = answer.egyptianMarketMatches || [];
  const hasLocalRag = answer.has_local_rag_match !== false;
  const generalWarning =
    answer.general_knowledge_warning ||
    (!hasLocalRag
      ? 'معلومة طبية عامة بدون بروتوكول محلي مطابق — يُنصح بمراجعة النايب.'
      : undefined);

  const handleCopy = () => {
    onCopyReply?.(answer);
    setCopiedLocal(true);
    window.setTimeout(() => setCopiedLocal(false), 1800);
  };

  return (
    <article className="space-y-5 text-slate-800 dark:text-[#E2E8F0] animate-fade-in">
      {/* 0. Subtle Collapsible Gemini-Style Thinking Bar (Closed by default) */}
      {(thinkingSteps.length > 0 || uniqueSources.length > 0) && (
        <details className="thinking-disclosure">
          <summary
            data-sound="soft-tap"
            className="inline-flex items-center gap-1.5 text-[12px] font-medium text-slate-500 dark:text-[#94A3B8] hover:text-sky-600 dark:hover:text-sky-300 select-none cursor-pointer transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400 shrink-0" aria-hidden="true" />
            <span>عرض خطوات التفكير السريري</span>
            {typeof answer.retrievalMs === 'number' && (
              <span className="text-[11px] opacity-80 tabular-nums inline-flex items-center gap-0.5">
                · <Clock className="w-2.5 h-2.5" aria-hidden="true" />
                {(answer.retrievalMs / 1000).toFixed(1)}ث
              </span>
            )}
            <ChevronDown className="thinking-chevron w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </summary>

          <div className="mt-2.5 pr-3.5 border-r-2 border-slate-300/70 dark:border-slate-700/80 space-y-2 text-[13px] text-slate-600 dark:text-[#94A3B8] leading-[1.75]">
            {thinkingSteps.length > 0 && (
              <ol className="space-y-1 list-decimal list-inside">
                {thinkingSteps.map((step, i) => (
                  <li key={i} dir="auto">
                    {step}
                  </li>
                ))}
              </ol>
            )}
          </div>
        </details>
      )}

      {/* 1. Title & 1-Line Summary (Top Visual Priority) */}
      <header className="space-y-1.5">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <h3
            dir="auto"
            className="text-[17px] font-bold text-slate-900 dark:text-[#E2E8F0] leading-snug"
          >
            {answer.title}
          </h3>
          {answer.phiStripped && (
            <span className="text-[11px] font-medium text-sky-700 dark:text-sky-400 inline-flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              <span>أُخفيت بيانات شخصية</span>
            </span>
          )}
        </div>

        {answer.directAnswer && (
          <p
            dir="auto"
            className="text-[15px] leading-[1.8] text-slate-700 dark:text-[#E2E8F0]"
          >
            {renderTextWithCitations(
              answer.directAnswer,
              allSources,
              answer.glossary || [],
              openGlossaryTerm,
              onSelectCitation
            )}
          </p>
        )}
      </header>

      {/* 2. Red Flags (Danger) — Subtle Right-Side Accent Border (NO Heavy 4-Sided Box) */}
      {redFlags.length > 0 && (
        <section
          role="alert"
          aria-label="علامات خطرة"
          className="border-r-[3px] border-rose-500/80 bg-rose-500/[0.06] dark:bg-rose-500/[0.08] pr-3.5 pl-3 py-2.5 rounded-l-lg space-y-1.5"
        >
          <div className="text-[12.5px] font-bold text-rose-700 dark:text-rose-300 flex items-center gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>علامات خطرة تستدعي تدخل فوري</span>
          </div>
          <ul className="space-y-1 text-[14px] leading-[1.75] text-slate-800 dark:text-[#E2E8F0]">
            {redFlags.slice(0, 3).map((rf, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-rose-500 font-bold select-none">•</span>
                <span dir="auto">
                  {renderTextWithCitations(
                    rf,
                    allSources,
                    answer.glossary || [],
                    openGlossaryTerm,
                    onSelectCitation
                  )}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* 3. Management Steps — Clean Unboxed Numbered List + Inline "ليه؟" Link */}
      {summaryPoints.length > 0 && (
        <section aria-label="خطة التعامل" className="space-y-3">
          <h4 className="text-[12.5px] font-bold text-slate-500 dark:text-[#94A3B8]">
            خطة التعامل
          </h4>
          <ol className="space-y-4">
            {summaryPoints.map((pt, idx) => {
              const whyOpen = Boolean(openWhyMap[idx]);
              return (
                <li key={`${pt.heading || 'step'}-${idx}`} className="flex items-start gap-2.5">
                  <span className="text-[14px] font-bold text-sky-600 dark:text-sky-400 tabular-nums shrink-0 leading-[1.8] min-w-[1.25rem]">
                    {idx + 1}.
                  </span>

                  <div className="flex-1 min-w-0">
                    <div
                      dir="auto"
                      className="text-[15px] leading-[1.8] text-slate-800 dark:text-[#E2E8F0]"
                    >
                      {pt.heading && (
                        <strong className="font-bold text-slate-900 dark:text-[#E2E8F0] ml-1">
                          {pt.heading}:
                        </strong>
                      )}
                      {renderTextWithCitations(
                        pt.text,
                        allSources,
                        answer.glossary || [],
                        openGlossaryTerm,
                        onSelectCitation
                      )}
                      {pt.citations && pt.citations.length > 0 && allSources.length > 0 &&
                        pt.citations
                          .filter((cid) => !pt.text.includes(`[${cid}]`))
                          .map((cid) => {
                            const src = allSources.find((s) => s.id === cid);
                            if (!src) return null;
                            return (
                              <sup key={`pt-cit-${idx}-${cid}`} className="mx-0.5 leading-none">
                                <button
                                  type="button"
                                  data-sound="soft-tap"
                                  data-citation-id={cid}
                                  aria-label={`عرض المرجع رقم ${cid}: ${src.title}`}
                                  onClick={() => onSelectCitation(src)}
                                  className="text-[10.5px] font-semibold text-sky-600 dark:text-sky-400 hover:underline underline-offset-2 tabular-nums cursor-pointer"
                                >
                                  [{cid}]
                                </button>
                              </sup>
                            );
                          })}
                      {pt.why_detail && (
                        <button
                          type="button"
                          data-sound="soft-tap"
                          aria-expanded={whyOpen}
                          onClick={() =>
                            setOpenWhyMap((prev) => ({ ...prev, [idx]: !prev[idx] }))
                          }
                          className="inline-flex items-center gap-0.5 mr-1.5 align-baseline text-[12.5px] font-semibold text-sky-600 dark:text-sky-400 hover:text-sky-700 dark:hover:text-sky-300 hover:underline underline-offset-4 transition-colors cursor-pointer"
                        >
                          <HelpCircle className="w-3 h-3 inline shrink-0" aria-hidden="true" />
                          <span>ليه؟</span>
                        </button>
                      )}
                    </div>

                    {pt.why_detail && whyOpen && (
                      <div className="mt-2 pr-3 border-r-2 border-sky-400/45 text-[13.5px] leading-[1.8] text-slate-600 dark:text-[#94A3B8] animate-fade-in">
                        <MedicalText
                          text={pt.why_detail}
                          extraGlossary={answer.glossary || []}
                          onSelectTerm={openGlossaryTerm}
                          plainInline
                        />
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </section>
      )}

      {/* Deterministic Code Calculations Strip (Clean Right-Border Accent, Zero Nested Boxes) */}
      {answer.verifiedCalculations && answer.verifiedCalculations.length > 0 && (
        <section
          aria-label="حسابات دوائية متحقق منها بالكود"
          className="border-r-[3px] border-emerald-500/75 bg-emerald-500/[0.05] dark:bg-emerald-500/[0.07] pr-3.5 pl-3 py-2.5 rounded-l-lg space-y-2.5"
        >
          <div className="text-[12.5px] font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
            <Calculator className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>حساب دوائي مُتحقّق بالكود (100% رياضي)</span>
          </div>

          <div className="space-y-2.5">
            {answer.verifiedCalculations.map((calc) => (
              <div key={calc.id} className="space-y-0.5">
                <div className="text-[13.5px] font-bold text-slate-900 dark:text-[#E2E8F0]">
                  {calc.title}
                </div>
                <div className="text-[14.5px] font-bold text-emerald-700 dark:text-emerald-300 leading-[1.7]">
                  <MedicalText
                    text={calc.result}
                    extraGlossary={answer.glossary || []}
                    onSelectTerm={openGlossaryTerm}
                    plainInline
                  />
                </div>
                <div className="text-[13.5px] text-slate-700 dark:text-[#E2E8F0] leading-[1.75]">
                  {calc.egyptianPractical}
                </div>
                <div className="text-[12px] text-slate-500 dark:text-[#94A3B8]">
                  {calc.formula} · {calc.maxCap}
                </div>
                {calc.warning && (
                  <div className="text-[13px] font-semibold text-amber-700 dark:text-amber-300 pt-0.5">
                    تنبيه: {calc.warning}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Optional Golden Note (Only if non-empty) */}
      {answer.clinicalPearl && answer.clinicalPearl.trim().length > 0 && (
        <p
          dir="auto"
          className="border-r-2 border-amber-400/60 pr-3 text-[14px] leading-[1.8] text-slate-700 dark:text-[#E2E8F0]"
        >
          <strong className="font-bold text-amber-700 dark:text-amber-300 ml-1">
            ملاحظة ذهبية:
          </strong>
          <MedicalText
            text={answer.clinicalPearl}
            extraGlossary={answer.glossary || []}
            onSelectTerm={openGlossaryTerm}
            plainInline
          />
        </p>
      )}

      {/* 4. Drug / Concentration Warnings — Calm AMBER Collapsible (NEVER Red, Closed by default) */}
      {safetyAlerts.length > 0 && (
        <details
          aria-label="تنبيهات التركيز والأمان الدوائي"
          className="thinking-disclosure border-r-[3px] border-amber-500/75 bg-amber-500/[0.06] dark:bg-amber-500/[0.08] rounded-l-lg"
        >
          <summary
            data-sound="soft-tap"
            className="px-3.5 py-2.5 flex items-center justify-between gap-2 text-[13px] font-bold text-amber-800 dark:text-amber-300 cursor-pointer select-none"
          >
            <span className="inline-flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>تنبيهات التركيز والأمان الدوائي ({safetyAlerts.length})</span>
            </span>
            <ChevronDown className="thinking-chevron w-4 h-4 shrink-0" aria-hidden="true" />
          </summary>

          <div className="px-3.5 pb-3 space-y-2.5">
            {safetyAlerts.map((alert) => (
              <div key={alert.id} className="space-y-0.5">
                <div className="text-[13px] font-bold text-amber-800 dark:text-amber-200">
                  {alert.title}
                </div>
                <p className="text-[13.5px] leading-[1.8] text-slate-700 dark:text-[#E2E8F0]">
                  {renderDoseHighlightedText(
                    alert.detail,
                    answer.glossary || [],
                    openGlossaryTerm,
                    `al-${alert.id}`
                  )}
                </p>
              </div>
            ))}
          </div>
        </details>
      )}

      {/* 5. Egyptian Trade Names & Prices — Clean Collapsible Accordion */}
      {!readOnly && marketMatches.length > 0 && (
        <details className="thinking-disclosure rounded-xl bg-slate-100/80 dark:bg-[#111b2e] border border-slate-200/80 dark:border-slate-800">
          <summary
            data-sound="soft-tap"
            className="px-3.5 py-2.5 flex items-center justify-between gap-2 text-[13px] font-bold text-slate-800 dark:text-[#E2E8F0] cursor-pointer select-none"
          >
            <span className="inline-flex items-center gap-2">
              <Pill className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
              <span>الأسماء التجارية وأسعار مصر ({marketMatches.length})</span>
            </span>
            <ChevronDown className="thinking-chevron w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
          </summary>

          <div className="px-3 pb-3 pt-1 divide-y divide-slate-200/70 dark:divide-slate-800/80">
            {marketMatches.map((m) => (
              <button
                key={m.id}
                type="button"
                data-sound="term"
                onClick={() => openMarketDrugById(m.id)}
                className="w-full text-right py-2.5 first:pt-1 last:pb-0 flex items-center justify-between gap-3 hover:opacity-85 transition-opacity"
              >
                <div className="min-w-0 flex-1">
                  <div
                    dir="ltr"
                    style={{ unicodeBidi: 'isolate' }}
                    className="text-[13px] font-semibold text-slate-900 dark:text-[#E2E8F0] truncate text-right"
                  >
                    {m.name}
                  </div>
                  <div className="text-[11.5px] text-slate-500 dark:text-[#94A3B8] truncate">
                    {m.arabic ? `${m.arabic} · ` : ''}
                    {m.formLabel}
                    {m.alternativesCount > 0 ? ` · ${m.alternativesCount} بديل` : ''}
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="text-[12.5px] font-bold text-emerald-700 dark:text-emerald-300 tabular-nums">
                    {m.price > 0 ? `${formatEgpPrice(m.price)} ج.م` : 'غير مسعّر'}
                  </span>
                  <ChevronLeft className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                </div>
              </button>
            ))}
          </div>
        </details>
      )}

      {/* Subtle General Knowledge Note (if no matched local protocol) */}
      {generalWarning && (
        <div className="flex items-start gap-1.5 text-[12px] text-amber-700 dark:text-amber-300/90 leading-5">
          <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{generalWarning}</span>
        </div>
      )}

      {/* 6. Compact Footer Row: Sources Toggle ("المصادر (N)") + Copy · Bookmark · Share */}
      <div className="pt-1 space-y-2.5">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-1.5 flex-wrap">
            {uniqueSources.length > 0 && (
              <button
                type="button"
                data-sound="soft-tap"
                aria-expanded={showSources}
                onClick={() => setShowSources((v) => !v)}
                className="px-2.5 py-1 rounded-full bg-slate-200/75 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-800 text-[12px] font-semibold text-slate-700 dark:text-[#E2E8F0] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" aria-hidden="true" />
                <span className="tabular-nums">المصادر ({uniqueSources.length})</span>
                <ChevronDown
                  className={`w-3 h-3 text-slate-400 transition-transform duration-150 ${
                    showSources ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            )}

            {!readOnly && (
              <>
                <button
                  type="button"
                  data-sound="soft-tap"
                  onClick={handleCopy}
                  className="px-2.5 py-1 rounded-full hover:bg-slate-200/70 dark:hover:bg-slate-800/70 text-[12px] font-medium text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#E2E8F0] inline-flex items-center gap-1 transition-colors"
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
                  className={`px-2.5 py-1 rounded-full text-[12px] font-medium inline-flex items-center gap-1 transition-colors ${
                    isBookmarked
                      ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                      : 'hover:bg-slate-200/70 dark:hover:bg-slate-800/70 text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#E2E8F0]'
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
                  className="px-2.5 py-1 rounded-full hover:bg-slate-200/70 dark:hover:bg-slate-800/70 text-[12px] font-medium text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#E2E8F0] inline-flex items-center gap-1 transition-colors"
                >
                  <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>مشاركة</span>
                </button>
              </>
            )}
          </div>
        </div>

        {/* Expanded Deduplicated Unique Sources List */}
        {showSources && uniqueSources.length > 0 && (
          <div className="rounded-xl bg-slate-100/80 dark:bg-[#111b2e] border border-slate-200/75 dark:border-slate-800 px-3.5 py-2 divide-y divide-slate-200/70 dark:divide-slate-800/80 animate-fade-in">
            {uniqueSources.map((src) => {
              const meta = TIER_META[src.tier] || TIER_META.review;
              return (
                <button
                  key={`${src.id}-${src.pmid || src.title}`}
                  type="button"
                  data-sound="soft-tap"
                  onClick={() => onSelectCitation(src)}
                  className="w-full text-right py-2 flex items-start justify-between gap-2.5 hover:opacity-85 transition-opacity"
                >
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <div
                      dir="auto"
                      className="text-[12.5px] font-semibold text-slate-800 dark:text-[#E2E8F0] line-clamp-1"
                    >
                      <span className="text-sky-600 dark:text-sky-400 tabular-nums ml-1">
                        [{src.id}]
                      </span>
                      {src.title}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-[#94A3B8] flex items-center gap-1.5 flex-wrap">
                      <span className={meta.cls}>{meta.short}</span>
                      <span>·</span>
                      <span className="truncate">{src.journalOrSource}</span>
                      {src.year && <span className="tabular-nums">({src.year})</span>}
                    </div>
                  </div>
                  <ChevronLeft className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-1" aria-hidden="true" />
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* 7. Quick Follow-Up / Missing-Info Chips (2–3 concise chips) */}
      {!readOnly && missingChips.length > 0 && (
        <div className="pt-1 space-y-2">
          <div className="text-[12px] font-semibold text-slate-500 dark:text-[#94A3B8]">
            لتدقيق الإجابة وتقليل الاحتمالات، اختر أو أضف:
          </div>
          <div className="flex flex-wrap gap-2">
            {missingChips.slice(0, 3).map((chip) => (
              <button
                key={`${chip.label}-${chip.mode}`}
                type="button"
                data-sound="soft-tap"
                onClick={() => onChipClick?.(chip)}
                className="px-3 py-1.5 rounded-full bg-slate-100 dark:bg-[#142034] hover:bg-sky-500/15 border border-slate-300/75 dark:border-slate-700/80 text-[12px] font-semibold text-slate-800 dark:text-[#E2E8F0] active:scale-95 transition-transform duration-150 ease-out"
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
