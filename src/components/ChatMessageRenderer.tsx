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
  ChevronRight,
  Clock,
  Copy,
  ExternalLink,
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
import { useLanguage } from '../i18n';
import { formatEgpPrice } from '../lib/egyptianDrugsDb';
import { MedicalText } from './MedicalText';
import { ClarificationCard } from './ClarificationCard';
import type {
  ChatMessageRecord,
  ChatUserContent,
  ClarificationAnswerSelection,
  ClinicalCitationSource,
  ClinicalSummaryPoint,
  EvidenceTier,
  GeneralMedicalAnswer,
  GlossaryTerm,
  MissingInfoChip,
  VerifiedCalculationItem,
} from '../types';

export const TIER_META: Record<EvidenceTier, { badge: string; short: string }> = {
  guideline: { badge: 'إرشاد رسمي', short: 'إرشاد رسمي' },
  systematic_review: { badge: 'مراجعة منهجية', short: 'مراجعة منهجية' },
  fda_label: { badge: 'نشرة FDA', short: 'OpenFDA' },
  etmaen_kb: { badge: 'بروتوكول اطمئن', short: 'بروتوكول اطمئن' },
  rct: { badge: 'تجربة سريرية', short: 'تجربة سريرية' },
  review: { badge: 'مراجعة محكّمة', short: 'PubMed' },
};

const TIER_META_EN: Record<EvidenceTier, { badge: string; short: string }> = {
  guideline: { badge: 'Official Guideline', short: 'Guideline' },
  systematic_review: { badge: 'Systematic Review', short: 'Sys. Review' },
  fda_label: { badge: 'FDA Label', short: 'OpenFDA' },
  etmaen_kb: { badge: 'Etmaen Protocol', short: 'Etmaen KB' },
  rct: { badge: 'Clinical Trial (RCT)', short: 'RCT' },
  review: { badge: 'Peer-Reviewed', short: 'PubMed' },
};

function getTierMeta(tier: EvidenceTier, isEn: boolean): { badge: string; short: string } {
  const table = isEn ? TIER_META_EN : TIER_META;
  return table[tier] || table.review;
}

/**
 * Deduplicates sources strictly by PMID or normalized title + source label.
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

// Wraps LTR clinical comparisons (SpO2 < 92%, pH < 7.3, BP >= 160/110 mmHg) AND English drug concentrations/doses
// (8mg/2ml, 1mg/ml, 0.5 ml/kg, 1:1000) as indivisible LTR islands so `<`/`>` NEVER mirror in RTL.
const DOSE_AND_CONC_RE =
  /([A-Za-z][A-Za-z0-9+\-/.]*\s*(?:<=|>=|<|>|≤|≥|=)\s*\d+(?:[.,/]\d+)?(?:\s*[–-]\s*\d+(?:[.,/]\d+)?)?(?:\s*(?:%|°[CF]?|[A-Za-z]+(?:\/[A-Za-z0-9]+)*))?|\d+(?:\.\d+)?\s*(?:mg|mcg|g|iu)\s*\/\s*\d*(?:\.\d+)?\s*ml|\d+:\d{3,4}|\d+(?:\.\d+)?(?:\s*[–-]\s*\d+(?:\.\d+)?)?\s*(?:mg\/kg(?:\/(?:day|dose|hr|min))?|ml\/kg|mcg\/kg|unit\/kg\/hr|mg\/ml|mEq\/L|mmHg|mg|ml|mcg|g\b|%|مجم|مل|سم|جم|وحدة))/gi;

function renderBidiDoseText(
  segment: string,
  extraGlossary: GlossaryTerm[],
  onSelectTerm: (term: GlossaryTerm) => void,
  keyPrefix: string,
  emphasizeDoses = true
): React.ReactNode {
  if (!segment) return null;
  const parts = segment.split(DOSE_AND_CONC_RE);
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
      const isPureLatinOrRatio = /[A-Za-z:/<>=≤≥%]/.test(part) && !/[\u0600-\u06FF]/.test(part);
      if (isPureLatinOrRatio) {
        return (
          <span
            key={`${keyPrefix}-d-${idx}`}
            dir="ltr"
            style={{ unicodeBidi: 'isolate' }}
            className={`inline-block align-baseline ${
              emphasizeDoses ? 'font-bold text-[#0F172A] dark:text-[#F1F5F9]' : ''
            }`}
          >
            {part}
          </span>
        );
      }
      // Keep numeric ranges before Arabic units (e.g. "100-150 مل") LTR so "100–150" never flips to "150–100" while "مل" stays RTL
      const rangeArMatch = part.match(/^(\d+(?:\.\d+)?\s*[–-]\s*\d+(?:\.\d+)?)(\s+.+)$/);
      if (rangeArMatch) {
        return (
          <span
            key={`${keyPrefix}-d-${idx}`}
            className={emphasizeDoses ? 'font-bold text-[#0F172A] dark:text-[#F1F5F9]' : ''}
          >
            <span dir="ltr" className="inline-block align-baseline">
              {rangeArMatch[1].replace(/\s*-\s*/, '–')}
            </span>
            {rangeArMatch[2]}
          </span>
        );
      }
      return (
        <span
          key={`${keyPrefix}-d-${idx}`}
          className={emphasizeDoses ? 'font-bold text-[#0F172A] dark:text-[#F1F5F9]' : ''}
        >
          {part}
        </span>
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
 * Monochrome clinical prose renderer:
 * - Zero colored pills on English terms (plainInline)
 * - Concentrations/doses wrapped in <span dir="ltr" class="inline-block">
 * - Inline citations rendered as subtle neutral superscripts (<sup>)
 */
export function renderTextWithCitations(
  text: string,
  sources: ClinicalCitationSource[] | undefined,
  extraGlossary: GlossaryTerm[],
  onSelectTerm: (term: GlossaryTerm) => void,
  onSelectCitation: (src: ClinicalCitationSource) => void,
  emphasizeDoses = true,
  isEn = false
): React.ReactNode {
  if (!text) return null;
  const byId = new Map((sources || []).map((s) => [s.id, s]));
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
              aria-label={
                isEn ? `View reference #${id}: ${src.title}` : `عرض المرجع رقم ${id}: ${src.title}`
              }
              onClick={() => onSelectCitation(src)}
              className="text-[10.5px] font-semibold text-[#64748B] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F1F5F9] hover:underline underline-offset-2 tabular-nums cursor-pointer"
            >
              [{id}]
            </button>
          </sup>
        );
      }

      if (isBold) {
        return (
          <React.Fragment key={`bseg-${segIdx}-${partIdx}`}>
            {renderBidiDoseText(part, extraGlossary, onSelectTerm, `b-${segIdx}-${partIdx}`, false)}
          </React.Fragment>
        );
      }

      return (
        <React.Fragment key={`pseg-${segIdx}-${partIdx}`}>
          {renderBidiDoseText(
            part,
            extraGlossary,
            onSelectTerm,
            `r-${segIdx}-${partIdx}`,
            emphasizeDoses
          )}
        </React.Fragment>
      );
    });

    if (isBold) {
      return (
        <strong
          key={`strong-${segIdx}`}
          className="font-bold text-[#0F172A] dark:text-[#F1F5F9]"
        >
          {renderedParts}
        </strong>
      );
    }

    return <React.Fragment key={`frag-${segIdx}`}>{renderedParts}</React.Fragment>;
  });
}

// ============================================================================
// Smart Merger: Unify "خطة التعامل" Steps + Deterministic Calculations (0 Duplication)
// ============================================================================

const CALC_MATCHERS: Array<{ idPattern: RegExp; stepPattern: RegExp }> = [
  {
    idPattern: /calc-croup-dexa/,
    stepPattern: /dexamethasone|ديكساميثازون|ديكسا|ستيرويد|كورتيزون|epidron/i,
  },
  {
    idPattern: /calc-croup-epi/,
    stepPattern: /epinephrine|adrenaline|أدرينالين|إبينفرين|استنشاق|نيبولايزر|nebuliz/i,
  },
  {
    idPattern: /calc-anaphylaxis-epi/,
    stepPattern: /epinephrine|adrenaline|أدرينالين|إبينفرين/i,
  },
  {
    idPattern: /calc-paracetamol/,
    stepPattern: /paracetamol|acetaminophen|cetal|perfalgan|باراسيتامول|سيتال|بيرفالجان|خافض/i,
  },
  {
    idPattern: /calc-ibuprofen/,
    stepPattern: /ibuprofen|brufen|إيبوبروفين|ايبوبروفين|بروفين/i,
  },
  {
    idPattern: /calc-augmentin/,
    stepPattern: /amoxicillin|augmentin|hibiotic|curam|أموكسيسيللين|أوجمنتين|اوجمنتين|هايبيوتك/i,
  },
  {
    idPattern: /calc-azithro/,
    stepPattern: /azithromycin|zithromax|أزيثرومايسين|زيثروماكس/i,
  },
  {
    idPattern: /calc-ceftriaxone/,
    stepPattern: /ceftriaxone|cefotaxime|سيفترياكسون|سيفوتاكسيم|سيفاكسون/i,
  },
  {
    idPattern: /calc-asthma-bundle/,
    stepPattern: /salbutamol|farcolin|atrovent|prednisolone|فاركولين|سالبوتامول|بريدنيزولون|ربو|جلس/i,
  },
  {
    idPattern: /calc-amoxicillin-plain/,
    stepPattern: /amoxicillin|e-mox|biomox|أموكسيسيلين|اموكسيسيلين|إيموكس/i,
  },
  {
    idPattern: /calc-cefixime/,
    stepPattern: /cefixime|suprax|ximecef|سيفيكسيم|سوبراكس/i,
  },
  {
    idPattern: /calc-ondansetron/,
    stepPattern: /ondansetron|danset|zofran|أوندانسيترون|دانست|زوفران/i,
  },
  {
    idPattern: /calc-fluids|calc-maintenance-fluids|calc-shock-bolus|calc-ors-plan-b/,
    stepPattern: /محاليل|صيانة|bolus|صدمة|إماهة|ors|ringer|saline|محلول/i,
  },
  {
    idPattern: /calc-burn-fluids/,
    stepPattern: /حروق|حرق|parkland|باركلاند|رينجر|ringer/i,
  },
  {
    idPattern: /calc-adult-dka-egypt/,
    stepPattern: /dka|إنسولين|انسولين|أكترابيد|actrapid|حماض/i,
  },
  {
    idPattern: /calc-hyperkalemia-egypt/,
    stepPattern: /بوتاسيوم|hyperkalemia|كالسيوم\s*جلوكونات|calcium\s*gluconate/i,
  },
  {
    idPattern: /calc-mgso4-egypt/,
    stepPattern: /mgso4|ماغنسيوم|مغنيسيوم|تسمم\s*الحمل|ارتعاج/i,
  },
  {
    idPattern: /calc-adult-hypoglycemia|calc-peds-hypoglycemia/,
    stepPattern: /هبوط\s*السكر|جلوكوز|dextrose|d10|d25|hypoglycemia/i,
  },
  {
    idPattern: /calc-corrected-na|calc-ag-winters/,
    stepPattern: /صوديوم|sodium|na\+|فجوة|anion\s*gap|winter/i,
  },
  {
    idPattern: /calc-crcl/,
    stepPattern: /كل[ىي]|كلوي|crcl|creatinine|كرياتينين/i,
  },
  {
    idPattern: /calc-age-vitals|calc-peds-vitals/,
    stepPattern: /علامات\s*حيوية|ضغط|أنبوب|ett|vitals/i,
  },
];

const EMPTY_GLOSSARY: GlossaryTerm[] = [];

interface UnifiedActionCard {
  key: string;
  heading?: string;
  orderText: string;
  whyDetail?: string;
  citations: number[];
  calc?: VerifiedCalculationItem;
}

function mergeStepsWithCalculations(
  summaryPoints: ClinicalSummaryPoint[],
  verifiedCalcs: VerifiedCalculationItem[]
): UnifiedActionCard[] {
  const usedCalcIds = new Set<string>();
  const cards: UnifiedActionCard[] = [];

  for (let i = 0; i < summaryPoints.length; i++) {
    const pt = summaryPoints[i];
    const cleanHeading = pt.heading
      ? pt.heading.replace(/^\s*\d+\s*[.)\-–:]\s+/, '').trim()
      : undefined;
    const cleanText = pt.text.replace(/^\s*\d+\s*[.)\-–:]\s+/, '').trim();
    const combined = `${cleanHeading || ''} ${cleanText}`;

    let matchedCalc: VerifiedCalculationItem | undefined;
    for (const calc of verifiedCalcs) {
      if (usedCalcIds.has(calc.id)) continue;
      const rule = CALC_MATCHERS.find((m) => m.idPattern.test(calc.id));
      if (rule && rule.stepPattern.test(combined)) {
        matchedCalc = calc;
        usedCalcIds.add(calc.id);
        break;
      }
      // Generic fallback token match
      const titleTokens = calc.title
        .toLowerCase()
        .split(/[\s()/:،,-]+/)
        .filter((t) => t.length >= 4 && !/لوزن|كجم|جرعة|جلسة/.test(t));
      if (titleTokens.some((tok) => combined.toLowerCase().includes(tok))) {
        matchedCalc = calc;
        usedCalcIds.add(calc.id);
        break;
      }
    }

    cards.push({
      key: `step-${i}-${matchedCalc?.id || 'plain'}`,
      heading: cleanHeading,
      orderText: cleanText,
      whyDetail: pt.why_detail,
      citations: pt.citations || [],
      calc: matchedCalc,
    });
  }

  // Append any deterministic calculation that was not already merged into a step
  for (const calc of verifiedCalcs) {
    if (usedCalcIds.has(calc.id)) continue;
    cards.push({
      key: `calc-only-${calc.id}`,
      heading: calc.title,
      orderText: calc.result,
      citations: [],
      calc,
    });
  }

  return cards;
}

function isClinicalPearlRedundant(
  pearl: string | undefined,
  unifiedCards: UnifiedActionCard[],
  redFlags: string[]
): boolean {
  const cleanPearl = (pearl || '').trim();
  if (!cleanPearl) return true;
  const norm = cleanPearl.toLowerCase();

  const existingCorpus = [
    ...redFlags,
    ...unifiedCards.map((c) => `${c.heading || ''} ${c.orderText} ${c.calc?.warning || ''}`),
  ]
    .join(' ')
    .toLowerCase();

  // Check overlapping critical concepts (e.g. repeating "do not inject epinephrine" or "5 ml" already on the drug card)
  const keyChecks = [
    /ممنوع\s*(?:منعاً\s*باتاً\s*)?(?:حقن|إعطاء).*(?:عضلي|وريدي|أدرينالين|إبينفرين|5\s*مل)/i,
    /خافض\s*اللسان|tongue\s*depressor/i,
    /سيفترياكسون.*حديثي\s*الولادة|ceftriaxone.*neonate/i,
    /بوتاسيوم.*قبل\s*الإنسولين|potassium.*insulin/i,
  ];
  for (const re of keyChecks) {
    if (re.test(norm) && re.test(existingCorpus)) {
      return true;
    }
  }

  // Generic word-overlap check against card warnings
  const pearlWords = Array.from(
    new Set(
      norm
        .replace(/[^\u0600-\u06FFa-z0-9\s]/gi, ' ')
        .split(/\s+/)
        .filter((w) => w.length >= 4)
    )
  );
  if (pearlWords.length >= 4) {
    for (const c of unifiedCards) {
      const warn = (c.calc?.warning || '').toLowerCase();
      if (!warn) continue;
      const overlap = pearlWords.filter((w) => warn.includes(w)).length;
      if (overlap / pearlWords.length >= 0.45) return true;
    }
  }

  return false;
}

// ============================================================================
// Citation Inspector Bottom Sheet (Monochrome Neutral, Auto-pauses SnowCanvas)
// ============================================================================

export const CitationInspectorSheet: React.FC<{
  source: ClinicalCitationSource | null;
  onClose: () => void;
}> = ({ source, onClose }) => {
  const { registerModalOpen, openGlossaryTerm } = useApp();
  const { isEn, dir, t } = useLanguage();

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
  const meta = getTierMeta(source.tier, isEn);

  return createPortal(
    <div
      dir={dir}
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-md lg-backdrop flex items-end justify-center overscroll-contain"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={t(`مرجع طبي رقم ${source.id}`, `Clinical reference #${source.id}`)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md max-h-[82dvh] flex flex-col rounded-t-[28px] bg-white dark:bg-[#1E293B] border-t border-[#E2E8F0] dark:border-[#334155] px-5 pt-3 pb-6 safe-bottom animate-sheet-up overscroll-contain shadow-2xl"
      >
        <div className="w-12 h-1.5 rounded-full bg-[#CBD5E1] dark:bg-[#475569] mx-auto mb-3.5" />

        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="space-y-1.5 min-w-0">
            <div className="flex items-center gap-2 text-[11px] font-semibold text-[#475569] dark:text-[#94A3B8]">
              <span className="tabular-nums text-[#0F172A] dark:text-[#F1F5F9]">
                {t(`مرجع [${source.id}]`, `Ref [${source.id}]`)}
              </span>
              <span>·</span>
              <span>{meta.badge}</span>
              {source.year && (
                <>
                  <span>·</span>
                  <span className="tabular-nums">{source.year}</span>
                </>
              )}
            </div>

            <h3
              dir="auto"
              className="text-sm font-bold text-[#0F172A] dark:text-[#F1F5F9] leading-snug"
            >
              {source.title}
            </h3>
            <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
              {source.journalOrSource}
              {source.pmid ? ` · PMID: ${source.pmid}` : ''}
            </p>
          </div>

          <button
            type="button"
            data-sound="soft-tap"
            onClick={onClose}
            aria-label={t('إغلاق المرجع', 'Close reference')}
            className="w-9 h-9 rounded-full bg-[#F1F5F9] dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#334155] flex items-center justify-center text-[#334155] dark:text-[#F1F5F9] shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div
          dir="auto"
          className="flex-1 overflow-y-auto rounded-2xl bg-[#F8FAFC] dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#334155] p-3.5 text-[13.5px] text-[#0F172A] dark:text-[#F1F5F9] leading-[1.75] whitespace-pre-wrap"
        >
          {String(source.excerpt || '')
            .split(/(\*\*[^*]+\*\*)/g)
            .map((seg, i) => {
              const m = seg.match(/^\*\*([^*]+)\*\*$/);
              if (m) {
                return (
                  <strong key={i} className="font-bold text-[#0F172A] dark:text-[#F1F5F9]">
                    {renderBidiDoseText(m[1], EMPTY_GLOSSARY, openGlossaryTerm, `cit-b-${i}`, false)}
                  </strong>
                );
              }
              return (
                <React.Fragment key={i}>
                  {renderBidiDoseText(seg, EMPTY_GLOSSARY, openGlossaryTerm, `cit-t-${i}`, false)}
                </React.Fragment>
              );
            })}
        </div>

        {source.url && source.tier !== 'etmaen_kb' && (
          <a
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3.5 w-full py-2.5 px-4 rounded-xl bg-[#F1F5F9] dark:bg-[#0F172A] hover:bg-[#E2E8F0] dark:hover:bg-[#334155] border border-[#E2E8F0] dark:border-[#334155] text-xs font-bold text-[#0F172A] dark:text-[#F1F5F9] flex items-center justify-center gap-2 transition-colors"
          >
            <span>
              {t(
                `فتح المصدر الأصلي (${source.pmid ? 'PubMed' : 'الرابط'})`,
                `Open Original Source (${source.pmid ? 'PubMed' : 'Link'})`
              )}
            </span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        )}
      </div>
    </div>,
    document.body
  );
};

// ============================================================================
// Live Monochrome Neutral Thinking Shimmer Pill (While Loading)
// ============================================================================

const THINKING_PHASES_AR = [
  'مازلنا نفكر... إعادة صياغة السؤال واسترجاع المصادر',
  'مازلنا نفكر... حساب الجرعات وفحص الأمان ومطابقة أدوية مصر',
  'مازلنا نفكر... صياغة الخطة السريرية الموثّقة',
  'مازلنا نفكر... التدقيق السريري المستقل ضد المصادر',
];

const THINKING_PHASES_EN = [
  'Still thinking... refining query & retrieving sources',
  'Still thinking... verifying doses, drug safety & Egyptian brands',
  'Still thinking... drafting evidence-based clinical plan',
  'Still thinking... running independent clinical audit',
];

export const ThinkingLoadingBar: React.FC = () => {
  const { isEn } = useLanguage();
  const [phaseIdx, setPhaseIdx] = useState(0);

  useEffect(() => {
    const t1 = window.setTimeout(() => setPhaseIdx(1), 3500);
    const t2 = window.setTimeout(() => setPhaseIdx(2), 8000);
    const t3 = window.setTimeout(() => setPhaseIdx(3), 14000);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, []);

  const phases = isEn ? THINKING_PHASES_EN : THINKING_PHASES_AR;

  return (
    <div role="status" aria-live="polite" className="space-y-3 py-2 animate-fade-in">
      <div className="thinking-shimmer rounded-full px-3.5 py-1.5 border border-[#E2E8F0] dark:border-[#334155] inline-flex items-center gap-2 max-w-full">
        <Sparkles
          className="w-3.5 h-3.5 text-[#475569] dark:text-[#94A3B8] animate-pulse shrink-0"
          aria-hidden="true"
        />
        <span className="text-xs font-semibold text-[#334155] dark:text-[#F1F5F9] truncate">
          {phases[phaseIdx]}
        </span>
      </div>

      <div className="space-y-2.5 pt-1">
        <div className="h-3.5 w-2/3 rounded-full skeleton-shimmer" />
        <div className="h-3.5 w-full rounded-full skeleton-shimmer" />
        <div className="h-3.5 w-4/5 rounded-full skeleton-shimmer" />
      </div>
    </div>
  );
};

// ============================================================================
// Single Chat Turn Renderer — Monochrome Night-Shift Calm + 3 Unified Blocks
// ============================================================================

interface ChatMessageRendererProps {
  message: ChatMessageRecord;
  readOnly?: boolean;
  isBookmarked?: boolean;
  clarificationDisabled?: boolean;
  onChipClick?: (chip: MissingInfoChip) => void;
  onSelectCitation: (src: ClinicalCitationSource) => void;
  onCopyReply?: (answer: GeneralMedicalAnswer) => void;
  onToggleBookmark?: (message: ChatMessageRecord, answer: GeneralMedicalAnswer) => void;
  onShareReply?: (answer: GeneralMedicalAnswer) => void;
  onSubmitClarification?: (
    messageId: string,
    selections: ClarificationAnswerSelection[],
    summaryLabels: string[]
  ) => void;
  onSkipClarification?: (messageId: string) => void;
}

export const ChatMessageRenderer: React.FC<ChatMessageRendererProps> = ({
  message,
  readOnly = false,
  isBookmarked = false,
  clarificationDisabled = false,
  onChipClick,
  onSelectCitation,
  onCopyReply,
  onToggleBookmark,
  onShareReply,
  onSubmitClarification,
  onSkipClarification,
}) => {
  const { openGlossaryTerm, openMarketDrugById } = useApp();
  const { isEn, t } = useLanguage();
  const [openWhyMap, setOpenWhyMap] = useState<Record<string, boolean>>({});
  const [openCalcMap, setOpenCalcMap] = useState<Record<string, boolean>>({});
  const [showSources, setShowSources] = useState(false);
  const [copiedLocal, setCopiedLocal] = useState(false);

  const answer =
    message.role === 'assistant' ? (message.content_json as GeneralMedicalAnswer) : null;

  const uniqueSources = useMemo(
    () => deduplicateSources(answer?.sources),
    [answer?.sources]
  );

  const summaryPoints = useMemo<ClinicalSummaryPoint[]>(() => {
    if (!answer) return [];
    if (answer.summary_points && answer.summary_points.length > 0) {
      return answer.summary_points;
    }
    return (answer.keyPoints || []).map((kp) => ({
      heading: kp.heading,
      text: kp.detail,
      why_detail: kp.whyNote,
      citations: kp.citations,
    }));
  }, [answer]);

  const unifiedCards = useMemo(
    () => mergeStepsWithCalculations(summaryPoints, answer?.verifiedCalculations || []),
    [summaryPoints, answer?.verifiedCalculations]
  );

  if (message.role === 'user') {
    const content = message.content_json as ChatUserContent;
    return (
      <div className="flex justify-start animate-fade-in">
        <div
          className={`max-w-[85%] rounded-2xl bg-[#E2E8F0]/75 dark:bg-[#1E293B] text-[#0F172A] dark:text-[#F1F5F9] px-4 py-2.5 space-y-2 border border-[#CBD5E1]/70 dark:border-[#334155] ${
            isEn ? 'rounded-tl-sm' : 'rounded-tr-sm'
          }`}
        >
          {content?.attachment && (
            <div className="rounded-xl bg-white/80 dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#334155] p-2 flex items-center gap-2">
              {content.attachment.previewUrl ? (
                <img
                  src={content.attachment.previewUrl}
                  alt={content.attachment.name}
                  className="w-11 h-11 rounded-lg object-cover shrink-0"
                />
              ) : (
                <div className="w-9 h-9 rounded-lg bg-[#F1F5F9] dark:bg-[#1E293B] flex items-center justify-center shrink-0">
                  <ImageIcon className="w-4 h-4 text-[#475569] dark:text-[#94A3B8]" aria-hidden="true" />
                </div>
              )}
              <div className="min-w-0 text-[11px]">
                <div className="font-bold truncate">{content.attachment.name}</div>
                <div className="text-[#475569] dark:text-[#94A3B8] text-[10px]">
                  {t('صورة تحليل / رسم قلب مرفقة', 'Attached lab / ECG image')}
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

  // Interactive Clinical Clarification Card (pre-answer triage) -> collapses to summary strip after submission/skip
  if (
    message.response_type === 'clarification_card' ||
    answer.response_type === 'clarification_card'
  ) {
    return (
      <ClarificationCard
        message={message}
        answer={answer}
        disabled={clarificationDisabled}
        readOnly={readOnly}
        onSubmit={onSubmitClarification}
        onSkip={onSkipClarification}
      />
    );
  }

  // Dedicated Plain Renderer for `conversational` replies (greetings, small talk, playful remarks):
  // Renders ONLY clean plain-text reply + tiny Copy button — strictly HIDES Thinking Bar,
  // numbered steps, "ليه؟", Egyptian brands/prices, Sources, and follow-up chips.
  const isConversationalReply =
    message.response_type === 'conversational' ||
    answer.response_type === 'conversational' ||
    answer.router_mode === 'CONVERSATIONAL' ||
    answer.responseMode === 'chat' ||
    answer.clinicalIntent === 'conversational' ||
    answer.clinicalIntent === 'chitchat_greeting';

  if (isConversationalReply) {
    const plainText = String(answer.text || answer.directAnswer || answer.title || '').trim();
    const handleCopyPlain = () => {
      if (onCopyReply) {
        onCopyReply(answer);
      } else if (plainText) {
        void navigator.clipboard?.writeText(plainText);
      }
      setCopiedLocal(true);
      window.setTimeout(() => setCopiedLocal(false), 1800);
    };

    return (
      <article
        data-response-type="conversational"
        className="py-0.5 space-y-2 text-[#0F172A] dark:text-[#F1F5F9] animate-fade-in"
      >
        <p dir="auto" className="text-[15px] leading-[1.8] whitespace-pre-wrap">
          {plainText}
        </p>
        {!readOnly && plainText && (
          <div className="flex items-center">
            <button
              type="button"
              data-sound="soft-tap"
              onClick={handleCopyPlain}
              aria-label={t('نسخ الرد', 'Copy reply')}
              className="px-2 py-0.5 rounded-full hover:bg-[#E2E8F0]/70 dark:hover:bg-[#1E293B] text-[11.5px] font-medium text-[#64748B] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F1F5F9] inline-flex items-center gap-1 transition-colors cursor-pointer"
            >
              {copiedLocal ? (
                <Check className="w-3 h-3 text-[#0F172A] dark:text-[#F1F5F9]" aria-hidden="true" />
              ) : (
                <Copy className="w-3 h-3" aria-hidden="true" />
              )}
              <span>{copiedLocal ? t('تم النسخ', 'Copied') : t('نسخ', 'Copy')}</span>
            </button>
          </div>
        )}
      </article>
    );
  }

  const allSources = answer.sources || [];
  const safeGlossary = answer.glossary && answer.glossary.length > 0 ? answer.glossary : EMPTY_GLOSSARY;
  const redFlags =
    (answer.red_flags && answer.red_flags.length > 0 ? answer.red_flags : answer.redFlags) || [];
  const thinkingSteps = answer.thinking_steps || [];
  const missingChips = answer.missing_info_chips || [];
  const safetyAlerts = answer.safetyAlerts || [];
  const marketMatches = answer.egyptianMarketMatches || [];
  const egyptianExamples = answer.egyptianExamples || [];
  const limitations: string[] = Array.isArray(answer.limitations)
    ? answer.limitations.filter((x): x is string => typeof x === 'string' && x.trim().length > 0)
    : typeof answer.limitations === 'string' && answer.limitations.trim().length > 0
      ? [answer.limitations.trim()]
      : [];
  const hasLocalRag = answer.has_local_rag_match !== false;
  const generalWarning =
    answer.general_knowledge_warning ||
    (!hasLocalRag && allSources.length === 0
      ? t(
          'معلومة طبية عامة بدون مرجع موثّق مطابق — يُنصح بمراجعة النايب.',
          'General medical information without a matched verified source — confirm with your resident.'
        )
      : undefined);

  const showPearl = !isClinicalPearlRedundant(answer.clinicalPearl, unifiedCards, redFlags);
  const hasEgyptianSection = !readOnly && (marketMatches.length > 0 || egyptianExamples.length > 0);
  const hasBottomAccordions = safetyAlerts.length > 0 || hasEgyptianSection;

  const handleCopy = () => {
    onCopyReply?.(answer);
    setCopiedLocal(true);
    window.setTimeout(() => setCopiedLocal(false), 1800);
  };

  return (
    <article className="space-y-4 text-[#0F172A] dark:text-[#F1F5F9] animate-fade-in">
      {/* Subtle Monochrome Collapsible Thinking Bar (Only when thinking steps actually exist) */}
      {thinkingSteps.length > 0 && (
        <details className="thinking-disclosure">
          <summary
            data-sound="soft-tap"
            className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#64748B] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F1F5F9] select-none cursor-pointer transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{t('عرض خطوات التفكير السريري', 'Show clinical reasoning steps')}</span>
            {typeof answer.retrievalMs === 'number' && (
              <span className="text-[11px] opacity-80 tabular-nums inline-flex items-center gap-0.5">
                · <Clock className="w-2.5 h-2.5" aria-hidden="true" />
                {(answer.retrievalMs / 1000).toFixed(1)}
                {t('ث', 's')}
              </span>
            )}
            <ChevronDown className="thinking-chevron w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </summary>

          <div
            className={`mt-2.5 border-[#CBD5E1] dark:border-[#334155] space-y-1.5 text-[13px] text-[#475569] dark:text-[#94A3B8] leading-[1.75] ${
              isEn ? 'pl-3.5 border-l-2' : 'pr-3.5 border-r-2'
            }`}
          >
            <ol className="space-y-1 list-decimal list-inside">
              {thinkingSteps.map((step, i) => (
                <li key={i} dir="auto">
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </details>
      )}

      {/* ================================================================
          BLOCK 1: Top 1-Line Verdict + Compact Red Flags Strip (ONLY Colored Element)
         ================================================================ */}
      <header className="space-y-3">
        <div className="space-y-1">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <h3
              dir="auto"
              className="text-[17px] font-bold text-[#0F172A] dark:text-[#F1F5F9] leading-snug"
            >
              {answer.title}
            </h3>
            {answer.phiStripped && (
              <span className="text-[11px] font-medium text-[#475569] dark:text-[#94A3B8] inline-flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t('أُخفيت بيانات شخصية', 'Personal info redacted')}</span>
              </span>
            )}
          </div>

          {answer.directAnswer && (
            <p
              dir="auto"
              className="text-[14.5px] leading-[1.75] text-[#475569] dark:text-[#94A3B8]"
            >
              {renderTextWithCitations(
                answer.directAnswer,
                allSources,
                safeGlossary,
                openGlossaryTerm,
                onSelectCitation,
                true,
                isEn
              )}
            </p>
          )}
        </div>

        {/* Unboxed Red Flags Section — STRICTLY the ONLY colored accent (#DC2626) */}
        {redFlags.length > 0 && (
          <section
            role="alert"
            aria-label={t('علامات خطرة', 'Red Flags')}
            className={`border-[#DC2626] py-0.5 space-y-1.5 ${
              isEn ? 'border-l-[3px] pl-3.5' : 'border-r-[3px] pr-3.5'
            }`}
          >
            <div className="text-[12.5px] font-bold text-[#DC2626] flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5 text-[#DC2626] shrink-0" aria-hidden="true" />
              <span>{t('علامات خطرة', 'Red Flags')}</span>
            </div>
            <ul className="space-y-1 text-[13.5px] leading-[1.75] text-[#0F172A] dark:text-[#F1F5F9]">
              {redFlags.slice(0, 3).map((rf, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-[#DC2626] font-bold select-none">•</span>
                  <span dir="auto">
                    {renderTextWithCitations(
                      rf,
                      allSources,
                      safeGlossary,
                      openGlossaryTerm,
                      onSelectCitation,
                      false,
                      isEn
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </header>

      {/* ================================================================
          BLOCK 2: Unboxed Flowing Action & Dose Steps (Gemini-Native Layout, ZERO Duplication)
         ================================================================ */}
      {unifiedCards.length > 0 && (
        <section aria-label={t('الأوامر التنفيذية والجرعات', 'Clinical Orders & Dosing')} className="space-y-4">
          <ol className="space-y-5">
            {unifiedCards.map((card, idx) => {
              const whyOpen = Boolean(openWhyMap[card.key]);
              const calcOpen = Boolean(openCalcMap[card.key]);
              const hasCalc = Boolean(card.calc);

              return (
                <li
                  key={card.key}
                  className="space-y-2"
                >
                  {/* Ready-to-Execute Bold Order */}
                  <div className="flex items-start gap-2.5">
                    <span className="text-[14px] font-bold text-[#64748B] dark:text-[#94A3B8] tabular-nums shrink-0 leading-[1.75] min-w-[1.15rem]">
                      {idx + 1}.
                    </span>

                    <div
                      dir="auto"
                      className="text-[15px] leading-[1.75] text-[#0F172A] dark:text-[#F1F5F9] flex-1 min-w-0"
                    >
                      {card.heading && (
                        <strong
                          className={`font-bold text-[#0F172A] dark:text-[#F1F5F9] ${
                            isEn ? 'mr-1.5' : 'ml-1.5'
                          }`}
                        >
                          {renderBidiDoseText(
                            card.heading,
                            safeGlossary,
                            openGlossaryTerm,
                            `hd-${card.key}`,
                            false
                          )}
                          :
                        </strong>
                      )}
                      {renderTextWithCitations(
                        card.orderText,
                        allSources,
                        safeGlossary,
                        openGlossaryTerm,
                        onSelectCitation,
                        true,
                        isEn
                      )}
                      {card.citations.length > 0 &&
                        allSources.length > 0 && (() => {
                          const trailingCits = card.citations
                            .filter((cid) => !card.orderText.includes(`[${cid}]`))
                            .map((cid) => ({ cid, src: allSources.find((s) => s.id === cid) }))
                            .filter((item): item is { cid: number; src: ClinicalCitationSource } => Boolean(item.src));
                          if (trailingCits.length === 0) return null;
                          return (
                            <span
                              className={`whitespace-nowrap inline-flex items-baseline gap-0.5 ${
                                isEn ? 'ml-1' : 'mr-1'
                              }`}
                            >
                              {trailingCits.map(({ cid, src }) => (
                                <sup key={`cit-${card.key}-${cid}`} className="leading-none">
                                  <button
                                    type="button"
                                    data-sound="soft-tap"
                                    data-citation-id={cid}
                                    aria-label={t(
                                      `عرض المرجع رقم ${cid}: ${src.title}`,
                                      `View reference #${cid}: ${src.title}`
                                    )}
                                    onClick={() => onSelectCitation(src)}
                                    className="text-[10.5px] font-semibold text-[#64748B] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F1F5F9] hover:underline underline-offset-2 tabular-nums cursor-pointer"
                                  >
                                    [{cid}]
                                  </button>
                                </sup>
                              ))}
                              </span>
                            );
                          })()}
                      {card.whyDetail && (
                        <button
                          type="button"
                          data-sound="soft-tap"
                          aria-label={t('ليه؟ — عرض التفسير السريري', 'Why? — Show clinical rationale')}
                          title={t('ليه؟', 'Why?')}
                          aria-expanded={whyOpen}
                          onClick={() =>
                            setOpenWhyMap((prev) => ({ ...prev, [card.key]: !prev[card.key] }))
                          }
                          className={`inline-flex items-center justify-center align-middle w-5 h-5 rounded-full transition-colors cursor-pointer ${
                            isEn ? 'ml-1' : 'mr-1'
                          } ${
                            whyOpen
                              ? 'bg-[#E2E8F0] dark:bg-[#334155] text-[#0F172A] dark:text-[#F1F5F9]'
                              : 'text-[#64748B] dark:text-[#94A3B8] hover:bg-[#E2E8F0]/70 dark:hover:bg-[#334155]/70 hover:text-[#0F172A] dark:hover:text-[#F1F5F9]'
                          }`}
                        >
                          <ChevronDown
                            className={`w-3.5 h-3.5 transition-transform duration-150 ${whyOpen ? 'rotate-180' : ''}`}
                            aria-hidden="true"
                          />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Single Critical Drug Warning directly under that step (Shown ONCE only) */}
                  {card.calc?.warning && (
                    <p
                      dir="auto"
                      className={`${
                        isEn ? 'pl-6' : 'pr-6'
                      } text-[13.5px] font-bold leading-[1.75] text-[#0F172A] dark:text-[#F1F5F9]`}
                    >
                      {t('تنبيه:', 'Warning:')}{' '}
                      {renderBidiDoseText(
                        card.calc.warning,
                        safeGlossary,
                        openGlossaryTerm,
                        `wrn-${card.key}`,
                        false
                      )}
                    </p>
                  )}

                  {/* Tidy Neutral Action Pill below step: Calculation (only when calculator exists) */}
                  {hasCalc && (
                    <div className={`${isEn ? 'pl-6' : 'pr-6'} flex items-center gap-2 flex-wrap pt-0.5`}>
                      <button
                        type="button"
                        data-sound="soft-tap"
                        aria-expanded={calcOpen}
                        onClick={() =>
                          setOpenCalcMap((prev) => ({ ...prev, [card.key]: !prev[card.key] }))
                        }
                        className={`px-2.5 py-0.5 rounded-full text-[12px] font-semibold border inline-flex items-center gap-1 transition-colors cursor-pointer ${
                          calcOpen
                            ? 'bg-[#E2E8F0] dark:bg-[#334155] border-[#CBD5E1] dark:border-[#475569] text-[#0F172A] dark:text-[#F1F5F9]'
                            : 'bg-white dark:bg-[#1E293B] border-[#E2E8F0] dark:border-[#334155] text-[#475569] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F1F5F9]'
                        }`}
                      >
                        <Calculator className="w-3 h-3" aria-hidden="true" />
                        <span>{t('الحسبة', 'Calculation')}</span>
                      </button>
                    </div>
                  )}

                  {/* Expanded Inline "Why?" Rationale */}
                  {card.whyDetail && whyOpen && (
                    <div
                      className={`mt-1.5 border-[#CBD5E1] dark:border-[#475569] text-[13.5px] leading-[1.75] text-[#475569] dark:text-[#94A3B8] animate-fade-in ${
                        isEn ? 'ml-6 pl-3 border-l-2' : 'mr-6 pr-3 border-r-2'
                      }`}
                    >
                      {renderBidiDoseText(
                        card.whyDetail,
                        safeGlossary,
                        openGlossaryTerm,
                        `why-${card.key}`,
                        false
                      )}
                    </div>
                  )}

                  {/* Expanded Inline Calculation Math Breakdown (Hidden until tapped) */}
                  {card.calc && calcOpen && (
                    <div
                      className={`mt-1.5 border-[#CBD5E1] dark:border-[#475569] space-y-1 text-[13px] leading-[1.75] text-[#475569] dark:text-[#94A3B8] animate-fade-in ${
                        isEn ? 'ml-6 pl-3 border-l-2' : 'mr-6 pr-3 border-r-2'
                      }`}
                    >
                      <div className="font-bold text-[#0F172A] dark:text-[#F1F5F9]">
                        {renderBidiDoseText(
                          card.calc.result,
                          safeGlossary,
                          openGlossaryTerm,
                          `cres-${card.key}`,
                          false
                        )}
                      </div>
                      <div className="text-[#0F172A] dark:text-[#F1F5F9]">
                        {renderBidiDoseText(
                          card.calc.egyptianPractical,
                          safeGlossary,
                          openGlossaryTerm,
                          `cpr-${card.key}`,
                          false
                        )}
                      </div>
                      <div className="text-[12px]">
                        {renderBidiDoseText(
                          `${card.calc.formula} · ${card.calc.maxCap}`,
                          safeGlossary,
                          openGlossaryTerm,
                          `cfrm-${card.key}`,
                          false
                        )}
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ol>

          {/* Optional Non-Obvious Bedside Pearl (Neutral monochrome, suppressed if redundant) */}
          {showPearl && answer.clinicalPearl && (
            <p
              dir="auto"
              className={`border-[#94A3B8] text-[13.5px] leading-[1.75] text-[#475569] dark:text-[#94A3B8] ${
                isEn ? 'pl-3 border-l-2' : 'pr-3 border-r-2'
              }`}
            >
              <strong
                className={`font-bold text-[#0F172A] dark:text-[#F1F5F9] ${
                  isEn ? 'mr-1' : 'ml-1'
                }`}
              >
                {t('ملاحظة ذهبية:', 'Clinical Pearl:')}
              </strong>
              {renderBidiDoseText(
                answer.clinicalPearl,
                safeGlossary,
                openGlossaryTerm,
                'pearl',
                false
              )}
            </p>
          )}
        </section>
      )}

      {/* ================================================================
          BLOCK 3: Unboxed Neutral Bottom Accordions (Zero Card Borders)
         ================================================================ */}
      {hasBottomAccordions && (
        <section
          aria-label={t('المراجع الدوائية والأسعار', 'Drug Safety & Egyptian Prices')}
          className="space-y-1 pt-1"
        >
          {/* Row 1: Drug Safety Alerts (Unboxed collapsible) */}
          {safetyAlerts.length > 0 && (
            <details className="thinking-disclosure">
              <summary
                data-sound="soft-tap"
                className="py-1.5 px-0.5 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#334155] dark:text-[#CBD5E1] hover:text-[#0F172A] dark:hover:text-[#F1F5F9] cursor-pointer select-none transition-colors"
              >
                <ShieldAlert className="w-4 h-4 text-[#64748B] dark:text-[#94A3B8] shrink-0" aria-hidden="true" />
                <span>
                  {t(
                    `تنبيهات الأمان الدوائي (${safetyAlerts.length})`,
                    `Drug Safety Alerts (${safetyAlerts.length})`
                  )}
                </span>
                <ChevronDown className="thinking-chevron w-3.5 h-3.5 text-[#64748B] dark:text-[#94A3B8] shrink-0" aria-hidden="true" />
              </summary>

              <div className={`${isEn ? 'pl-6' : 'pr-6'} pb-2.5 pt-1 space-y-3`}>
                {safetyAlerts.map((alert) => (
                  <div key={alert.id} className="space-y-0.5">
                    <div className="text-[13px] font-bold text-[#0F172A] dark:text-[#F1F5F9]">
                      {alert.title}
                    </div>
                    <p className="text-[13.5px] leading-[1.75] text-[#475569] dark:text-[#94A3B8]">
                      {renderBidiDoseText(
                        alert.detail,
                        safeGlossary,
                        openGlossaryTerm,
                        `al-${alert.id}`,
                        true
                      )}
                    </p>
                  </div>
                ))}
              </div>
            </details>
          )}

          {/* Row 2: Egyptian Trade Names & Prices (Unboxed collapsible; renders DB matches OR curated egyptianExamples fallback) */}
          {hasEgyptianSection && (
            <details className="thinking-disclosure">
              <summary
                data-sound="soft-tap"
                className="py-1.5 px-0.5 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#334155] dark:text-[#CBD5E1] hover:text-[#0F172A] dark:hover:text-[#F1F5F9] cursor-pointer select-none transition-colors"
              >
                <Pill className="w-4 h-4 text-[#64748B] dark:text-[#94A3B8] shrink-0" aria-hidden="true" />
                <span>
                  {t(
                    `الأسماء التجارية وأسعار مصر (${marketMatches.length > 0 ? marketMatches.length : egyptianExamples.length})`,
                    `Egyptian Trade Names & Prices (${marketMatches.length > 0 ? marketMatches.length : egyptianExamples.length})`
                  )}
                </span>
                <ChevronDown className="thinking-chevron w-3.5 h-3.5 text-[#64748B] dark:text-[#94A3B8] shrink-0" aria-hidden="true" />
              </summary>

              <div className={`${isEn ? 'pl-6' : 'pr-6'} pb-2 pt-1 space-y-2.5`}>
                {marketMatches.length > 0
                  ? marketMatches.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        data-sound="term"
                        onClick={() => openMarketDrugById(m.id)}
                        className={`w-full py-1 flex items-center justify-between gap-3 hover:opacity-80 transition-opacity ${
                          isEn ? 'text-left' : 'text-right'
                        }`}
                      >
                        <div className="min-w-0 flex-1">
                          <div
                            dir="ltr"
                            className={`text-[13px] font-semibold text-[#0F172A] dark:text-[#F1F5F9] truncate ${
                              isEn ? 'text-left' : 'text-right'
                            }`}
                          >
                            {m.name}
                          </div>
                          <div className="text-[11.5px] text-[#475569] dark:text-[#94A3B8] truncate">
                            {!isEn && m.arabic ? `${m.arabic} · ` : ''}
                            {isEn ? m.active || m.formLabel : m.formLabel}
                            {m.alternativesCount > 0
                              ? t(` · ${m.alternativesCount} بديل`, ` · ${m.alternativesCount} alt`)
                              : ''}
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className="text-[12.5px] font-bold text-[#0F172A] dark:text-[#F1F5F9] tabular-nums">
                            {m.price > 0
                              ? `${formatEgpPrice(m.price)} ${t('ج.م', 'EGP')}`
                              : t('غير مسعّر', 'Unpriced')}
                          </span>
                          {isEn ? (
                            <ChevronRight className="w-3.5 h-3.5 text-[#64748B] dark:text-[#94A3B8]" aria-hidden="true" />
                          ) : (
                            <ChevronLeft className="w-3.5 h-3.5 text-[#64748B] dark:text-[#94A3B8]" aria-hidden="true" />
                          )}
                        </div>
                      </button>
                    ))
                  : egyptianExamples.map((ex, i) => (
                      <div key={i} className="py-0.5 text-[13px] leading-[1.7] text-[#334155] dark:text-[#CBD5E1]">
                        •{' '}
                        {renderBidiDoseText(
                          ex,
                          safeGlossary,
                          openGlossaryTerm,
                          `ex-${i}`,
                          false
                        )}
                      </div>
                    ))}
              </div>
            </details>
          )}
        </section>
      )}

      {/* Subtle Neutral Note if no matched local protocol or limitations present */}
      {(generalWarning || limitations.length > 0) && (
        <div className="space-y-1 text-[12px] text-[#64748B] dark:text-[#94A3B8] leading-5">
          {generalWarning && (
            <div className="flex items-start gap-1.5">
              <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{generalWarning}</span>
            </div>
          )}
          {limitations.slice(0, 2).map((lim, i) => (
            <div key={i} className="flex items-start gap-1.5">
              <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{lim}</span>
            </div>
          ))}
        </div>
      )}

      {/* Compact Neutral Footer Actions: Sources (N) · Copy · Bookmark · Share */}
      <div className="space-y-2.5 pt-0.5">
        <div className="flex items-center gap-1.5 flex-wrap">
          {uniqueSources.length > 0 && (
            <button
              type="button"
              data-sound="soft-tap"
              aria-expanded={showSources}
              onClick={() => setShowSources((v) => !v)}
              className="px-2 py-1 rounded-full hover:bg-[#E2E8F0]/70 dark:hover:bg-[#1E293B] text-[12px] font-semibold text-[#334155] dark:text-[#CBD5E1] hover:text-[#0F172A] dark:hover:text-[#F1F5F9] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5 text-[#64748B] dark:text-[#94A3B8] shrink-0" aria-hidden="true" />
              <span className="tabular-nums">
                {t(`المصادر (${uniqueSources.length})`, `Sources (${uniqueSources.length})`)}
              </span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-[#64748B] dark:text-[#94A3B8] shrink-0 transition-transform duration-150 ${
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
                className="px-2.5 py-1 rounded-full hover:bg-[#E2E8F0]/70 dark:hover:bg-[#1E293B] text-[12px] font-medium text-[#475569] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F1F5F9] inline-flex items-center gap-1 transition-colors"
              >
                {copiedLocal ? (
                  <Check className="w-3.5 h-3.5 text-[#0F172A] dark:text-[#F1F5F9]" aria-hidden="true" />
                ) : (
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>{copiedLocal ? t('تم النسخ', 'Copied') : t('نسخ', 'Copy')}</span>
              </button>

              <button
                type="button"
                data-sound="soft-tap"
                aria-pressed={isBookmarked}
                onClick={() => onToggleBookmark?.(message, answer)}
                className={`px-2.5 py-1 rounded-full text-[12px] font-medium inline-flex items-center gap-1 transition-colors ${
                  isBookmarked
                    ? 'bg-[#E2E8F0] dark:bg-[#334155] text-[#0F172A] dark:text-[#F1F5F9]'
                    : 'hover:bg-[#E2E8F0]/70 dark:hover:bg-[#1E293B] text-[#475569] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F1F5F9]'
                }`}
              >
                <Bookmark
                  className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`}
                  aria-hidden="true"
                />
                <span>{isBookmarked ? t('محفوظ', 'Saved') : t('حفظ', 'Save')}</span>
              </button>

              <button
                type="button"
                data-sound="soft-tap"
                onClick={() => onShareReply?.(answer)}
                className="px-2.5 py-1 rounded-full hover:bg-[#E2E8F0]/70 dark:hover:bg-[#1E293B] text-[12px] font-medium text-[#475569] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F1F5F9] inline-flex items-center gap-1 transition-colors"
              >
                <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t('مشاركة', 'Share')}</span>
              </button>
            </>
          )}
        </div>

        {/* Expanded Deduplicated Unique Sources List (Unboxed) */}
        {showSources && uniqueSources.length > 0 && (
          <div className={`pt-1 ${isEn ? 'pl-2' : 'pr-2'} space-y-2 animate-fade-in`}>
            {uniqueSources.map((src) => {
              const meta = getTierMeta(src.tier, isEn);
              return (
                <button
                  key={`${src.id}-${src.pmid || src.title}`}
                  type="button"
                  data-sound="soft-tap"
                  onClick={() => onSelectCitation(src)}
                  className={`w-full py-1.5 flex items-start justify-between gap-2.5 hover:opacity-80 transition-opacity ${
                    isEn ? 'text-left' : 'text-right'
                  }`}
                >
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <div
                      dir="auto"
                      className="text-[12.5px] font-semibold text-[#0F172A] dark:text-[#F1F5F9] line-clamp-1"
                    >
                      <span
                        className={`text-[#64748B] dark:text-[#94A3B8] tabular-nums ${
                          isEn ? 'mr-1' : 'ml-1'
                        }`}
                      >
                        [{src.id}]
                      </span>
                      {src.title}
                    </div>
                    <div className="text-[11px] text-[#475569] dark:text-[#94A3B8] flex items-center gap-1.5 flex-wrap">
                      <span>{meta.short}</span>
                      <span>·</span>
                      <span className="truncate">{src.journalOrSource}</span>
                      {src.year && <span className="tabular-nums">({src.year})</span>}
                    </div>
                  </div>
                  {isEn ? (
                    <ChevronRight className="w-3.5 h-3.5 text-[#64748B] dark:text-[#94A3B8] shrink-0 mt-1" aria-hidden="true" />
                  ) : (
                    <ChevronLeft className="w-3.5 h-3.5 text-[#64748B] dark:text-[#94A3B8] shrink-0 mt-1" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Quick Neutral Follow-Up / Missing-Info Chips */}
      {!readOnly && missingChips.length > 0 && (
        <div className="pt-1 space-y-2">
          <div className="text-[12px] font-semibold text-[#475569] dark:text-[#94A3B8]">
            {t(
              'لتدقيق الإجابة وتقليل الاحتمالات، اختر أو أضف:',
              'To refine the answer and narrow options, pick or add:'
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {missingChips.slice(0, 3).map((chip) => (
              <button
                key={`${chip.label}-${chip.mode}`}
                type="button"
                data-sound="soft-tap"
                onClick={() => onChipClick?.(chip)}
                className="px-3 py-1.5 rounded-full bg-white dark:bg-[#1E293B] hover:bg-[#F1F5F9] dark:hover:bg-[#334155] border border-[#E2E8F0] dark:border-[#334155] text-[12px] font-semibold text-[#334155] dark:text-[#F1F5F9] active:scale-95 transition-transform duration-150 ease-out"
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
