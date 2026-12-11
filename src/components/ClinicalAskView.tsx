import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  Calculator,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  Clock,
  ExternalLink,
  HelpCircle,
  History,
  Info,
  Loader2,
  Pill,
  Search,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { askClinicalQuestion } from '../lib/clinicalAsk';
import { loadQaHistory, saveQaHistory } from '../lib/storage';
import { formatEgpPrice } from '../lib/egyptianDrugsDb';
import { GlassButton } from '@/components/liquid-glass';
import { MedicalText } from './MedicalText';
import type {
  ClinicalCitationSource,
  ClinicalPatientContext,
  EvidenceTier,
  GeneralMedicalAnswer,
  GlossaryTerm,
} from '../types';

interface ClinicalAskViewProps {
  initialQuery?: string;
  onClearInitialQuery?: () => void;
}

const STARTER_PROMPTS: Array<{ label: string; query: string }> = [
  {
    label: 'كروب لطفل 12 كيلو',
    query:
      'طفل عمره سنتين وزنه 12 كيلو عنده كروب و Stridor بالراحة، جرعة الديكساميثازون والأدرينالين إيه؟',
  },
  {
    label: 'فخ سيفترياكسون لوليد',
    query: 'وليد عمره 10 أيام وزنه 3.5 كجم مشتبه Sepsis، هل أديه سيفترياكسون ولا لأ؟',
  },
  {
    label: 'ضغط وتسمم الحمل',
    query: 'مريضة حامل في الشهر الثامن ضغطها 165/110 مع صداع وزغللة، إيه خطوات الطوارئ والأدوية؟',
  },
  {
    label: 'أمان بروفين لرضيع 4 شهور',
    query: 'رضيع عمره 4 شهور وزنه 6.5 كجم سخن 38.8°C، هل أكتب له بروفين شراب؟',
  },
  {
    label: 'بوتاسيوم DKA قبل الإنسولين',
    query: 'طفل 6 سنوات وزنه 20 كجم في DKA والبوتاسيوم K+ = 2.9، إيه الخطوة الفورية؟',
  },
];

const LOADING_STEPS = [
  'تحليل السؤال واستخراج معطيات المريض...',
  'استرجاع الإرشادات (PubMed · Europe PMC · FDA · اطمئن)...',
  'فحص الجرعات بالكود وقاعدة أدوية مصر (27,617 دواء)...',
  'مراجعة موانع الأمان السريري والتوثيق المرجعي...',
];

const TIER_META: Record<
  EvidenceTier,
  { badge: string; cls: string }
> = {
  guideline: {
    badge: '🟢 إرشاد رسمي',
    cls: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-400/35',
  },
  systematic_review: {
    badge: '🔵 مراجعة منهجية',
    cls: 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-400/35',
  },
  fda_label: {
    badge: '🏛️ نشرة FDA الرسمية',
    cls: 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-400/35',
  },
  etmaen_kb: {
    badge: '✅ بروتوكول اطمئن المُدقّق',
    cls: 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border-cyan-400/35',
  },
  rct: {
    badge: '🧪 تجربة سريرية محكمة',
    cls: 'bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-400/35',
  },
  review: {
    badge: '📄 مراجعة محكّمة',
    cls: 'bg-slate-500/15 text-slate-700 dark:text-slate-300 border-slate-400/30',
  },
};

function renderTextWithCitations(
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

interface CitationSheetProps {
  source: ClinicalCitationSource | null;
  onClose: () => void;
}

const CitationInspectorSheet: React.FC<CitationSheetProps> = ({ source, onClose }) => {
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
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-md lg-backdrop flex items-end justify-center"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`مرجع طبي رقم ${source.id}`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md max-h-[82vh] flex flex-col rounded-t-[34px] lg-sheet px-5 pt-3 pb-6 safe-bottom animate-sheet-up will-change-transform"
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
              dir="ltr"
              style={{ unicodeBidi: 'isolate' }}
              className="text-sm font-extrabold text-slate-900 dark:text-white leading-snug text-left"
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

export const ClinicalAskView: React.FC<ClinicalAskViewProps> = ({
  initialQuery,
  onClearInitialQuery,
}) => {
  const { prefs, openGlossaryTerm, openMarketDrugById } = useApp();
  const liquidEnabled = prefs.liquidGlass !== false;

  const [question, setQuestion] = useState(initialQuery || '');
  const [showContextBar, setShowContextBar] = useState(false);
  const [weightInput, setWeightInput] = useState('');
  const [ageInput, setAgeInput] = useState('');
  const [ageUnit, setAgeUnit] = useState<'years' | 'months'>('years');
  const [isPregnant, setIsPregnant] = useState(false);
  const [isLactating, setIsLactating] = useState(false);
  const [hasRenal, setHasRenal] = useState(false);

  const [loading, setLoading] = useState(false);
  const [loadingStepIdx, setLoadingStepIdx] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [answer, setAnswer] = useState<GeneralMedicalAnswer | null>(() => {
    const saved = loadQaHistory();
    return saved[0] || null;
  });
  const [history, setHistory] = useState<GeneralMedicalAnswer[]>(() => loadQaHistory());
  const [showAllRefs, setShowAllRefs] = useState(false);
  const [openWhyIdx, setOpenWhyIdx] = useState<Record<number, boolean>>({});
  const [activeCitation, setActiveCitation] = useState<ClinicalCitationSource | null>(null);

  const autoTriggeredRef = useRef<string | null>(null);

  const activePatientContext = useMemo<ClinicalPatientContext>(() => {
    const w = parseFloat(weightInput);
    const a = parseFloat(ageInput);
    const ageMonths =
      Number.isFinite(a) && a >= 0 ? (ageUnit === 'years' ? a * 12 : a) : null;
    return {
      weightKg: Number.isFinite(w) && w > 0 ? w : null,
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

  useEffect(() => {
    if (!loading) {
      setLoadingStepIdx(0);
      return;
    }
    const id = window.setInterval(() => {
      setLoadingStepIdx((prev) => (prev + 1) % LOADING_STEPS.length);
    }, 2200);
    return () => window.clearInterval(id);
  }, [loading]);

  const handleAsk = useCallback(
    async (overrideQ?: string) => {
      const q = (overrideQ ?? question).trim();
      if (q.length < 2) {
        setErrorMsg('اكتب سؤالاً طبياً واضحاً أو حالة استقبال أولاً.');
        return;
      }
      if (overrideQ !== undefined) {
        setQuestion(q);
      }

      setLoading(true);
      setErrorMsg(null);
      setOpenWhyIdx({});
      setShowAllRefs(false);

      try {
        const result = await askClinicalQuestion({
          question: q,
          rotation: prefs.currentRotation,
          patientContext: activePatientContext,
        });
        setAnswer(result);
        setHistory((prev) => {
          const next = [result, ...prev.filter((h) => h.id !== result.id)].slice(0, 15);
          saveQaHistory(next);
          return next;
        });
      } catch (err) {
        setErrorMsg(
          err instanceof Error ? err.message : 'تعذر إجراء البحث الطبي الموثّق حالياً.'
        );
      } finally {
        setLoading(false);
      }
    },
    [question, prefs.currentRotation, activePatientContext]
  );

  useEffect(() => {
    const clean = (initialQuery || '').trim();
    if (clean.length >= 2 && autoTriggeredRef.current !== clean) {
      autoTriggeredRef.current = clean;
      setQuestion(clean);
      void handleAsk(clean);
      onClearInitialQuery?.();
    } else if (!clean) {
      autoTriggeredRef.current = null;
    }
  }, [initialQuery, handleAsk, onClearInitialQuery]);

  const confidenceBadge = useMemo(() => {
    const c = answer?.evidenceConfidence || 'moderate';
    if (c === 'high') {
      return {
        label: '🟢 دليل قوي وموثّق',
        cls: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-400/35',
      };
    }
    if (c === 'limited') {
      return {
        label: '🟡 دليل محدود — راجع النايب',
        cls: 'bg-amber-500/18 text-amber-800 dark:text-amber-200 border-amber-400/35',
      };
    }
    return {
      label: '🔵 دليل سريري متوسط',
      cls: 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border-cyan-400/35',
    };
  }, [answer?.evidenceConfidence]);

  return (
    <div className="space-y-4 animate-fade-in">
      {/* 1. Evidence-First Search Composer */}
      <section className="lg-card-quiet ios-card-cyan rounded-[24px] p-4 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h2 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-cyan-600 dark:text-cyan-300" aria-hidden="true" />
              <span>اسألني — بحث طبي موثّق بالمراجع</span>
            </h2>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-5">
              يبحث في PubMed و Europe PMC و OpenFDA وبروتوكولات اطمئن + قاعدة 27,617 دواء مصري، مع حساب الجرعات بالكود لا بالتخمين
            </p>
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            void handleAsk();
          }}
          className="space-y-2.5"
        >
          <div className="relative">
            <Search
              className="w-4 h-4 text-cyan-600 dark:text-cyan-400 absolute right-3.5 top-3.5"
              aria-hidden="true"
            />
            <textarea
              rows={2}
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="اسأل عن جرعة بالوزن، تشخيص تفريقي، أمان دواء في الحمل/الكلى، أو تحليل..."
              className="w-full rounded-2xl bg-slate-50/90 dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-700/80 pr-10 pl-9 py-3 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/45 resize-none leading-6"
            />
            {question && (
              <button
                type="button"
                aria-label="مسح السؤال"
                onClick={() => setQuestion('')}
                className="w-6 h-6 rounded-full bg-slate-200/85 dark:bg-slate-800 text-slate-500 flex items-center justify-center absolute left-2.5 top-3"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* 1-Tap Collapsible Patient Safety & Weight Bar */}
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              data-sound="soft-tap"
              onClick={() => setShowContextBar((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/75 dark:bg-slate-800/75 border border-slate-200/80 dark:border-slate-700 text-[11px] font-bold text-slate-700 dark:text-slate-200 active:scale-95 transition-transform duration-150 ease-out"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-300" aria-hidden="true" />
              <span>بيانات المريض (اختياري)</span>
              {contextTagCount > 0 && (
                <span className="px-1.5 py-0.2 rounded-full bg-cyan-500 text-white text-[10px] tabular-nums">
                  {contextTagCount}
                </span>
              )}
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${showContextBar ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>

            {liquidEnabled ? (
              <GlassButton
                type="submit"
                material="tinted"
                size="md"
                disabled={loading}
                icon={loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <ArrowLeft aria-hidden="true" />}
                iconPosition="end"
                data-sound="card-nav"
                className="bg-cyan-600 text-white text-xs font-extrabold !px-4"
              >
                {loading ? 'جاري التحقق...' : 'ابحث بالمراجع'}
              </GlassButton>
            ) : (
              <button
                type="submit"
                disabled={loading}
                data-sound="card-nav"
                className="px-4 py-2 rounded-full ios-btn-primary text-xs font-extrabold inline-flex items-center gap-1.5 disabled:opacity-60"
              >
                {loading ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>{loading ? 'جاري التحقق...' : 'ابحث بالمراجع'}</span>
              </button>
            )}
          </div>

          {showContextBar && (
            <div className="rounded-2xl bg-slate-50/90 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 p-3 space-y-2.5 animate-fade-in">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 mb-1">
                    الوزن (كجم)
                  </label>
                  <input
                    type="number"
                    min="0.5"
                    max="200"
                    step="0.5"
                    inputMode="decimal"
                    value={weightInput}
                    onChange={(e) => setWeightInput(e.target.value)}
                    placeholder="مثلاً 12"
                    className="w-full rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs text-slate-900 dark:text-white tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 mb-1">
                    العمر
                  </label>
                  <div className="flex gap-1">
                    <input
                      type="number"
                      min="0"
                      max="120"
                      step="0.5"
                      inputMode="decimal"
                      value={ageInput}
                      onChange={(e) => setAgeInput(e.target.value)}
                      placeholder="مثلاً 2"
                      className="w-full rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-xs text-slate-900 dark:text-white tabular-nums"
                    />
                    <button
                      type="button"
                      onClick={() => setAgeUnit((u) => (u === 'years' ? 'months' : 'years'))}
                      className="px-2.5 rounded-xl bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border border-cyan-400/30 text-[10px] font-extrabold shrink-0"
                    >
                      {ageUnit === 'years' ? 'سنة' : 'شهر'}
                    </button>
                  </div>
                </div>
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
                  حمل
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
                  رضاعة طبيعية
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
                  قصور كلوي
                </button>
              </div>
            </div>
          )}
        </form>

        {/* Quick Realistic Egyptian Clinical Starter Chips */}
        <div className="flex gap-1.5 overflow-x-auto pb-0.5 no-scrollbar">
          {STARTER_PROMPTS.map((chip) => (
            <button
              key={chip.label}
              type="button"
              data-sound="soft-tap"
              disabled={loading}
              onClick={() => void handleAsk(chip.query)}
              className="px-2.5 py-1.5 rounded-full bg-white/80 dark:bg-slate-800/80 hover:bg-cyan-500/15 border border-slate-200/80 dark:border-slate-700/80 text-[11px] font-bold text-slate-700 dark:text-slate-200 shrink-0 active:scale-95 transition-transform duration-150 ease-out"
            >
              {chip.label}
            </button>
          ))}
        </div>
      </section>

      {/* 2. Multi-stage Animated Pipeline Loading */}
      {loading && (
        <section className="lg-card-quiet p-5 rounded-[24px] space-y-3 animate-fade-in">
          <div className="flex items-center gap-2.5 text-cyan-700 dark:text-cyan-300">
            <Loader2 className="w-5 h-5 animate-spin shrink-0" aria-hidden="true" />
            <span className="text-xs font-extrabold">{LOADING_STEPS[loadingStepIdx]}</span>
          </div>
          <div className="grid grid-cols-4 gap-1.5">
            {LOADING_STEPS.map((st, idx) => (
              <div
                key={st}
                className={`h-1.5 rounded-full transition-colors duration-150 ${
                  idx <= loadingStepIdx
                    ? 'bg-cyan-500'
                    : 'bg-slate-200 dark:bg-slate-800'
                }`}
              />
            ))}
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            لا يتم عرض أي توصية قبل التحقق من الإرشادات الرسمية والحساب الدوائي بالكود.
          </p>
        </section>
      )}

      {/* 3. Friendly Error Box */}
      {errorMsg && !loading && (
        <div className="rounded-2xl bg-rose-500/12 border border-rose-400/35 p-3.5 flex items-start gap-2.5 text-xs text-rose-800 dark:text-rose-200">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-rose-500" aria-hidden="true" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* 4. Vera-Health-Grade Grounded Answer */}
      {answer && !loading && (
        <article className="space-y-3.5 animate-fade-in">
          {/* Clinical Safety Guardrail Alerts (Critical Traps) */}
          {answer.safetyAlerts && answer.safetyAlerts.length > 0 && (
            <section className="space-y-2" aria-label="تنبيهات الأمان السريري">
              {answer.safetyAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className="rounded-2xl bg-rose-500/14 border border-rose-500/40 p-3.5 flex items-start gap-2.5"
                >
                  <ShieldAlert
                    className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="space-y-1 min-w-0">
                    <h4 className="text-xs font-extrabold text-rose-800 dark:text-rose-200">
                      {alert.title}
                    </h4>
                    <p className="text-[11px] text-rose-900/90 dark:text-rose-100/90 leading-6">
                      <MedicalText
                        text={alert.detail}
                        extraGlossary={answer.glossary}
                        onSelectTerm={openGlossaryTerm}
                      />
                    </p>
                  </div>
                </div>
              ))}
            </section>
          )}

          {/* Deterministic Code Calculations Card */}
          {answer.verifiedCalculations && answer.verifiedCalculations.length > 0 && (
            <section
              aria-label="حسابات دوائية متحقق منها بالكود"
              className="lg-card-quiet ios-card-emerald rounded-[24px] p-4 space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-800 dark:text-emerald-200">
                  <Calculator className="w-4 h-4 text-emerald-600 dark:text-emerald-300" aria-hidden="true" />
                  <span>حساب دوائي مُتحقّق بالكود (100% رياضي)</span>
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/18 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold">
                  بلا تخمين
                </span>
              </div>

              <div className="space-y-2">
                {answer.verifiedCalculations.map((calc) => (
                  <div
                    key={calc.id}
                    className="rounded-2xl bg-white/85 dark:bg-slate-900/70 border border-emerald-400/30 p-3 space-y-1"
                  >
                    <div className="text-xs font-extrabold text-slate-900 dark:text-white">
                      {calc.title}
                    </div>
                    <div className="text-xs font-extrabold text-emerald-700 dark:text-emerald-300 leading-6">
                      <MedicalText
                        text={calc.result}
                        extraGlossary={answer.glossary}
                        onSelectTerm={openGlossaryTerm}
                      />
                    </div>
                    <div className="text-[11px] font-semibold text-slate-700 dark:text-slate-200 leading-5">
                      {calc.egyptianPractical}
                    </div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400">
                      {calc.formula} · {calc.maxCap}
                    </div>
                    {calc.warning && (
                      <div className="text-[11px] font-bold text-rose-700 dark:text-rose-300 pt-0.5">
                        ⚠️ {calc.warning}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Primary Answer & Inline Citations Card */}
          <section className="lg-card-quiet rounded-[24px] p-4 space-y-3">
            {/* Confidence & Source Badges Header */}
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className={`px-2.5 py-0.5 rounded-full border text-[10px] font-extrabold ${confidenceBadge.cls}`}>
                  {confidenceBadge.label}
                </span>
                {answer.sources && answer.sources.length > 0 && (
                  <span className="px-2.5 py-0.5 rounded-full bg-slate-200/80 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-[10px] font-bold tabular-nums">
                    {answer.sources.length} مصادر موثّقة
                  </span>
                )}
                {answer.phiStripped && (
                  <span className="px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 text-[10px] font-bold inline-flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3" aria-hidden="true" />
                    <span>تم إخفاء بيانات شخصية</span>
                  </span>
                )}
              </div>

              {typeof answer.retrievalMs === 'number' && (
                <span className="text-[10px] text-slate-400 tabular-nums inline-flex items-center gap-1">
                  <Clock className="w-3 h-3" aria-hidden="true" />
                  <span>{(answer.retrievalMs / 1000).toFixed(1)}ث</span>
                </span>
              )}
            </div>

            <div>
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white leading-snug">
                {answer.title}
              </h3>
              {answer.confidenceNote && (
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  {answer.confidenceNote}
                </p>
              )}
            </div>

            <div className="text-xs text-slate-800 dark:text-slate-100 leading-7 bg-slate-50/85 dark:bg-slate-900/55 border border-slate-200/75 dark:border-slate-800 rounded-2xl p-3.5">
              {renderTextWithCitations(
                answer.directAnswer,
                answer.sources,
                answer.glossary,
                openGlossaryTerm,
                setActiveCitation
              )}
            </div>

            {answer.dosingSummary && (
              <div className="rounded-2xl bg-cyan-500/10 border border-cyan-400/30 p-3 text-xs text-slate-800 dark:text-slate-100 leading-6">
                <div className="text-[11px] font-extrabold text-cyan-700 dark:text-cyan-300 mb-1">
                  ملخص الجرعة في الاستقبال
                </div>
                {renderTextWithCitations(
                  answer.dosingSummary,
                  answer.sources,
                  answer.glossary,
                  openGlossaryTerm,
                  setActiveCitation
                )}
              </div>
            )}

            {/* Key Clinical Points */}
            {answer.keyPoints && answer.keyPoints.length > 0 && (
              <div className="space-y-2 pt-1">
                {answer.keyPoints.map((kp, idx) => (
                  <div
                    key={`${kp.heading}-${idx}`}
                    className="rounded-2xl bg-white/75 dark:bg-slate-900/55 border border-slate-200/70 dark:border-slate-800 p-3 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-xs font-extrabold text-slate-900 dark:text-white">
                        {kp.heading}
                      </h4>
                      {kp.citations && kp.citations.length > 0 && answer.sources && (
                        <div className="flex items-center gap-1 shrink-0">
                          {kp.citations.map((cid) => {
                            const src = answer.sources?.find((s) => s.id === cid);
                            if (!src) return null;
                            return (
                              <button
                                key={cid}
                                type="button"
                                data-sound="soft-tap"
                                onClick={() => setActiveCitation(src)}
                                className="px-1.5 py-0.2 rounded-md bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 text-[10px] font-extrabold tabular-nums"
                              >
                                [{cid}]
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    <div className="text-xs text-slate-700 dark:text-slate-200 leading-6">
                      {renderTextWithCitations(
                        kp.detail,
                        answer.sources,
                        answer.glossary,
                        openGlossaryTerm,
                        setActiveCitation
                      )}
                    </div>

                    {kp.whyNote && (
                      <div>
                        <button
                          type="button"
                          data-sound="soft-tap"
                          onClick={() =>
                            setOpenWhyIdx((prev) => ({ ...prev, [idx]: !prev[idx] }))
                          }
                          className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-sky-500/10 hover:bg-sky-500/20 text-sky-700 dark:text-sky-300 text-[11px] font-bold"
                        >
                          <HelpCircle className="w-3 h-3" aria-hidden="true" />
                          <span>ليه؟</span>
                        </button>
                        {openWhyIdx[idx] && (
                          <div className="mt-1.5 rounded-xl bg-sky-50/85 dark:bg-sky-950/35 border border-sky-200/70 dark:border-sky-800/50 px-3 py-2 text-[11px] text-slate-700 dark:text-slate-200 leading-6 animate-fade-in">
                            <MedicalText
                              text={kp.whyNote}
                              extraGlossary={answer.glossary}
                              onSelectTerm={openGlossaryTerm}
                            />
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Red Flags */}
            {answer.redFlags && answer.redFlags.length > 0 && (
              <div className="rounded-2xl bg-rose-500/10 border border-rose-400/30 p-3 space-y-1.5">
                <div className="text-[11px] font-extrabold text-rose-700 dark:text-rose-300 flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>علامات الخطر (Red Flags)</span>
                </div>
                <ul className="space-y-1 text-xs text-slate-800 dark:text-slate-100 leading-6">
                  {answer.redFlags.map((rf, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <span className="text-rose-500 font-bold mt-0.5">•</span>
                      <span>
                        <MedicalText
                          text={rf}
                          extraGlossary={answer.glossary}
                          onSelectTerm={openGlossaryTerm}
                        />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Clinical Pearl */}
            {answer.clinicalPearl && (
              <div className="rounded-2xl bg-gradient-to-br from-amber-500/14 via-violet-500/8 to-cyan-500/12 border border-amber-400/35 p-3 space-y-1">
                <div className="text-[11px] font-extrabold text-amber-700 dark:text-amber-300 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>القاعدة الذهبية</span>
                </div>
                <p className="text-xs font-bold text-slate-900 dark:text-white leading-6">
                  <MedicalText
                    text={answer.clinicalPearl}
                    extraGlossary={answer.glossary}
                    onSelectTerm={openGlossaryTerm}
                  />
                </p>
              </div>
            )}

            {/* Limitations / Safe Abstention note */}
            {answer.limitations && (
              <div className="rounded-2xl bg-slate-100/85 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 p-3 flex items-start gap-2 text-[11px] text-slate-600 dark:text-slate-300 leading-5">
                <Info className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{answer.limitations}</span>
              </div>
            )}
          </section>

          {/* Verified Egyptian Market Drugs Card (Direct tap -> DrugSafetyBottomSheet) */}
          {answer.egyptianMarketMatches && answer.egyptianMarketMatches.length > 0 && (
            <section className="lg-card-quiet ios-card-emerald rounded-[24px] p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold text-emerald-800 dark:text-emerald-200 flex items-center gap-1.5">
                  <Pill className="w-4 h-4 text-emerald-600 dark:text-emerald-300" aria-hidden="true" />
                  <span>أسماء تجارية وأسعار مصر (اضغط لفتح الأمان والبدائل)</span>
                </span>
              </div>

              <div className="space-y-2">
                {answer.egyptianMarketMatches.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    data-sound="term"
                    onClick={() => openMarketDrugById(m.id)}
                    className="w-full text-right rounded-2xl bg-white/85 dark:bg-slate-900/65 border border-emerald-400/25 hover:border-emerald-400/60 p-3 flex items-center justify-between gap-2 transition-transform duration-150 ease-out active:scale-[0.985]"
                  >
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <div
                        dir="ltr"
                        style={{ unicodeBidi: 'isolate' }}
                        className="text-xs font-extrabold text-slate-900 dark:text-white truncate text-right"
                      >
                        {m.name}
                      </div>
                      <div className="text-[11px] text-slate-600 dark:text-slate-300 truncate">
                        {m.arabic ? `${m.arabic} · ` : ''}
                        {m.formLabel}
                        {m.alternativesCount > 0 ? ` · ${m.alternativesCount} بديل` : ''}
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-400/30 text-[11px] font-extrabold tabular-nums">
                        {m.price > 0 ? `${formatEgpPrice(m.price)} ج.م` : 'غير مسعّر'}
                      </span>
                      <ChevronLeft className="w-4 h-4 text-slate-400" aria-hidden="true" />
                    </div>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* Collapsible All-Sources Reference List */}
          {answer.sources && answer.sources.length > 0 && (
            <section className="lg-card-quiet rounded-[24px] p-4 space-y-2.5">
              <button
                type="button"
                data-sound="soft-tap"
                onClick={() => setShowAllRefs((v) => !v)}
                className="w-full flex items-center justify-between gap-2 text-xs font-extrabold text-slate-900 dark:text-white"
              >
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-cyan-600 dark:text-cyan-300" aria-hidden="true" />
                  <span>المصادر والمراجع الطبية ({answer.sources.length})</span>
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 transition-transform duration-150 ${showAllRefs ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>

              {showAllRefs && (
                <div className="space-y-2 pt-1 animate-fade-in">
                  {answer.sources.map((src) => {
                    const meta = TIER_META[src.tier] || TIER_META.review;
                    return (
                      <button
                        key={src.id}
                        type="button"
                        data-sound="soft-tap"
                        onClick={() => setActiveCitation(src)}
                        className="w-full text-right rounded-2xl bg-white/80 dark:bg-slate-900/60 border border-slate-200/75 dark:border-slate-800 p-3 flex items-start justify-between gap-2"
                      >
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="px-1.5 py-0.2 rounded bg-cyan-500/18 text-cyan-700 dark:text-cyan-300 text-[10px] font-extrabold tabular-nums">
                              [{src.id}]
                            </span>
                            <span className={`px-2 py-0.2 rounded-full border text-[10px] font-bold ${meta.cls}`}>
                              {meta.badge}
                            </span>
                            {src.year && (
                              <span className="text-[10px] text-slate-400 tabular-nums">
                                {src.year}
                              </span>
                            )}
                          </div>
                          <div
                            dir="ltr"
                            style={{ unicodeBidi: 'isolate' }}
                            className="text-xs font-bold text-slate-900 dark:text-white leading-snug text-right line-clamp-2"
                          >
                            {src.title}
                          </div>
                          <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                            {src.journalOrSource}
                            {src.pmid ? ` · PMID: ${src.pmid}` : ''}
                          </div>
                        </div>
                        <ChevronLeft className="w-4 h-4 text-slate-400 shrink-0 mt-1" aria-hidden="true" />
                      </button>
                    );
                  })}
                </div>
              )}
            </section>
          )}

          {/* 1-Tap Follow-Up Clinical Questions */}
          {answer.relatedQuestions && answer.relatedQuestions.length > 0 && (
            <section className="space-y-1.5">
              <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400 px-1">
                أسئلة متابعة سريرية:
              </div>
              <div className="flex flex-wrap gap-1.5">
                {answer.relatedQuestions.map((rq) => (
                  <button
                    key={rq}
                    type="button"
                    data-sound="soft-tap"
                    onClick={() => void handleAsk(rq)}
                    className="px-3 py-1.5 rounded-2xl bg-white/80 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700 text-right text-[11px] font-bold text-cyan-700 dark:text-cyan-300 hover:border-cyan-400/60 active:scale-95 transition-transform duration-150 ease-out"
                  >
                    {rq}
                  </button>
                ))}
              </div>
            </section>
          )}
        </article>
      )}

      {/* 5. Recent Offline Q&A History */}
      {history.length > 0 && !loading && (
        <section className="lg-card-quiet rounded-[24px] p-4 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-extrabold text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
              <History className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
              <span>آخر الأبحاث المحفوظة أوفلاين ({history.length})</span>
            </span>
            <button
              type="button"
              data-sound="soft-tap"
              onClick={() => {
                setHistory([]);
                saveQaHistory([]);
              }}
              aria-label="مسح السجل"
              className="text-[10px] font-bold text-rose-600 dark:text-rose-400 inline-flex items-center gap-1 px-2 py-1 rounded-full hover:bg-rose-500/10"
            >
              <Trash2 className="w-3 h-3" aria-hidden="true" />
              <span>مسح</span>
            </button>
          </div>

          <div className="space-y-1.5">
            {history.slice(0, 6).map((item) => (
              <button
                key={item.id}
                type="button"
                data-sound="soft-tap"
                onClick={() => {
                  setAnswer(item);
                  setQuestion(item.question);
                }}
                className={`w-full text-right rounded-2xl px-3 py-2 border text-xs flex items-center justify-between gap-2 transition-colors ${
                  answer?.id === item.id
                    ? 'bg-cyan-500/12 border-cyan-400/45 text-cyan-900 dark:text-cyan-100'
                    : 'bg-white/70 dark:bg-slate-900/50 border-slate-200/70 dark:border-slate-800 text-slate-700 dark:text-slate-200'
                }`}
              >
                <span className="font-bold truncate">{item.title || item.question}</span>
                {item.sources && item.sources.length > 0 && (
                  <span className="text-[10px] text-slate-400 shrink-0 tabular-nums">
                    {item.sources.length} مراجع
                  </span>
                )}
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Citation Inspector Modal Sheet (Auto-pauses SnowCanvas) */}
      <CitationInspectorSheet
        source={activeCitation}
        onClose={() => setActiveCitation(null)}
      />
    </div>
  );
};
