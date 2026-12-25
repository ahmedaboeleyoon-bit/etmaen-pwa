import React, { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BriefcaseMedical,
  Calculator,
  Camera,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Coins,
  FileText,
  Lock,
  MessageSquareHeart,
  Pill,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../i18n';
import { SnowDrift } from './SnowDrift';
import { PaywallGate } from './PaywallGate';
import { ToolSkeleton } from './SkeletonCards';
import { GlassButton } from '@/components/liquid-glass';
import { normalizeQuery } from '../lib/storage';
import { useDebouncedValue } from '../hooks/useDebouncedValue';
import { EGYPTIAN_DRUG_FORMULARY } from '../data/egyptianDrugFormulary';
import {
  formatEgpPrice,
  getCachedEgyptianDrugsIndex,
  loadEgyptianDrugsIndex,
  searchEgyptianDrugs,
  type EgyptianDrugsIndex,
} from '../lib/egyptianDrugsDb';
import { RX_TEMPLATES } from '../data/rxTemplates';
import { getLocalizedRxTemplate, RX_CATEGORY_EN, RX_TEMPLATES_EN } from '../data/rxTemplatesEn';
import { PROCEDURES_DATA } from '../data/proceduresData';
import { BUILTIN_MEDICAL_GLOSSARY } from '../data/medicalGlossary';
import { getLocalizedGlossaryTerm } from '../data/medicalGlossaryEn';
import { getLocalizedProcedures, getLocalizedTopic } from '../lib/localizedContent';
import type { ToolId, Topic } from '../types';

const TopicStudyModal = lazy(() =>
  import('./TopicStudyModal').then((m) => ({ default: m.TopicStudyModal }))
);
const ClinicalAskView = lazy(() =>
  import('./ClinicalAskView').then((m) => ({ default: m.ClinicalAskView }))
);
const LabEcgReaderView = lazy(() =>
  import('./LabEcgReaderView').then((m) => ({ default: m.LabEcgReaderView }))
);
const OsceSimulatorView = lazy(() =>
  import('./OsceSimulatorView').then((m) => ({ default: m.OsceSimulatorView }))
);
const RxTemplatesView = lazy(() =>
  import('./RxTemplatesView').then((m) => ({ default: m.RxTemplatesView }))
);
const DrugDirectoryView = lazy(() =>
  import('./DrugDirectoryView').then((m) => ({ default: m.DrugDirectoryView }))
);
const ProceduresLibraryView = lazy(() =>
  import('./ProceduresLibraryView').then((m) => ({ default: m.ProceduresLibraryView }))
);
const CalculatorsView = lazy(() =>
  import('./CalculatorsView').then((m) => ({ default: m.CalculatorsView }))
);
const ShiftBagView = lazy(() =>
  import('./ShiftBagView').then((m) => ({ default: m.ShiftBagView }))
);

const ToolSuspenseFallback: React.FC = () => <ToolSkeleton />;

export const AskTab: React.FC = () => {
  const {
    prefs,
    topics,
    isPremiumUnlocked,
    activeTool,
    setActiveTool,
    askGeminiDraft,
    clearAskGeminiDraft,
    openDrugByName,
    openMarketDrugById,
    openDrugsDirectoryWithQuery,
    openGlossaryTerm,
    setSelectedRxId,
    setSelectedProcedureId,
    completedProcedureIds,
    totalFavoritesCount,
  } = useApp();
  const { lang, isEn, t } = useLanguage();
  const localizedProcedures = useMemo(() => getLocalizedProcedures(lang), [lang]);
  const localizedTopics = useMemo(
    () => topics.map((item) => getLocalizedTopic(item, lang)),
    [topics, lang]
  );

  const [globalSearch, setGlobalSearch] = useState('');
  const debouncedGlobalSearch = useDebouncedValue(globalSearch, 150);
  const [marketIndex, setMarketIndex] = useState<EgyptianDrugsIndex | null>(() =>
    getCachedEgyptianDrugsIndex()
  );
  const [loadingMarketForSearch, setLoadingMarketForSearch] = useState(false);
  const [activeTopic, setActiveTopic] = useState<Topic | null>(null);
  const [askPresetQuery, setAskPresetQuery] = useState<string | undefined>(undefined);

  // Strictly lazy-load the 27,617-drug database ONLY when the user types 2+ chars in global search
  useEffect(() => {
    if (marketIndex) return;
    if (debouncedGlobalSearch.trim().length < 2) return;
    let cancelled = false;
    setLoadingMarketForSearch(true);
    loadEgyptianDrugsIndex()
      .then((idx) => {
        if (!cancelled) setMarketIndex(idx);
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setLoadingMarketForSearch(false);
      });
    return () => {
      cancelled = true;
    };
  }, [debouncedGlobalSearch, marketIndex]);

  // Unified Offline Search across Drugs (Curated + 27,617 Market DB), Rx, Procedures, Topics & Glossary
  const searchResults = useMemo(() => {
    const raw = debouncedGlobalSearch.trim();
    const norm = normalizeQuery(raw);
    const rawLower = raw.toLowerCase();
    if (!raw || (norm.length < 2 && rawLower.length < 2)) {
      return null;
    }

    const drugs = EGYPTIAN_DRUG_FORMULARY.filter(
      (d) =>
        normalizeQuery(d.name).includes(norm) ||
        d.name.toLowerCase().includes(rawLower) ||
        d.activeIngredient.toLowerCase().includes(rawLower) ||
        d.aliases.some((a) => a.toLowerCase().includes(rawLower)) ||
        d.economicAlternatives.some((e) => e.name.toLowerCase().includes(rawLower))
    ).slice(0, 2);

    const marketSearch = marketIndex
      ? searchEgyptianDrugs(marketIndex, raw, { limit: 6 })
      : { items: [], totalMatched: 0 };

    const rxs = RX_TEMPLATES.filter((r) => {
      const enTr = RX_TEMPLATES_EN[r.id];
      return (
        normalizeQuery(r.title).includes(norm) ||
        normalizeQuery(r.complaint).includes(norm) ||
        r.title.toLowerCase().includes(rawLower) ||
        r.prescription.some((p) => p.drug.toLowerCase().includes(rawLower)) ||
        Boolean(enTr?.title.toLowerCase().includes(rawLower)) ||
        Boolean(enTr?.complaint.toLowerCase().includes(rawLower))
      );
    })
      .slice(0, 4)
      .map((r) => getLocalizedRxTemplate(r, lang));

    const procs = localizedProcedures
      .filter((p, idx) => {
        const arProc = PROCEDURES_DATA[idx];
        return (
          normalizeQuery(p.title).includes(norm) ||
          normalizeQuery(p.subtitle).includes(norm) ||
          p.title.toLowerCase().includes(rawLower) ||
          p.subtitle.toLowerCase().includes(rawLower) ||
          (arProc &&
            (normalizeQuery(arProc.title).includes(norm) ||
              normalizeQuery(arProc.subtitle).includes(norm)))
        );
      })
      .slice(0, 3);

    const matchedTopics = localizedTopics
      .filter((topicItem, idx) => {
        const rawT = topics[idx];
        return (
          normalizeQuery(topicItem.title).includes(norm) ||
          normalizeQuery(topicItem.summary).includes(norm) ||
          topicItem.title.toLowerCase().includes(rawLower) ||
          topicItem.summary.toLowerCase().includes(rawLower) ||
          topicItem.slug.toLowerCase().includes(rawLower) ||
          (rawT &&
            (normalizeQuery(rawT.title).includes(norm) ||
              normalizeQuery(rawT.summary).includes(norm)))
        );
      })
      .slice(0, 4);

    const glossary = BUILTIN_MEDICAL_GLOSSARY.filter((g) => {
      const enMeta = getLocalizedGlossaryTerm(g, 'en');
      return (
        g.term.toLowerCase().includes(rawLower) ||
        normalizeQuery(g.arabicMeaning).includes(norm) ||
        enMeta.meaning.toLowerCase().includes(rawLower) ||
        (g.fullExpansion && g.fullExpansion.toLowerCase().includes(rawLower))
      );
    }).slice(0, 3);

    const hasAnyHit =
      marketSearch.items.length > 0 ||
      drugs.length > 0 ||
      rxs.length > 0 ||
      procs.length > 0 ||
      matchedTopics.length > 0 ||
      glossary.length > 0;

    return {
      drugs,
      marketHits: marketSearch.items,
      marketTotal: marketSearch.totalMatched,
      rxs,
      procs,
      topics: matchedTopics,
      glossary,
      hasAnyHit,
    };
  }, [debouncedGlobalSearch, marketIndex, topics, localizedTopics, localizedProcedures, lang]);

  if (!isPremiumUnlocked) {
    return (
      <PaywallGate featureName={t('أدواتي السريرية في الاستقبال', 'Clinical ER Shift Tools')} />
    );
  }

  const BENTO_TOOLS: Array<{
    id: Exclude<ToolId, 'hub'>;
    title: string;
    subtitle: string;
    badge?: string;
    Icon: React.FC<{ className?: string }>;
    iconWrap: string;
    badgeCls: string;
    cardTint: string;
    locked?: boolean;
  }> = [
    {
      id: 'gemini',
      title: t('اسألني', 'Ask Me'),
      subtitle: t('إجابة طبية موثّقة بالمراجع', 'Evidence-backed clinical answers'),
      badge: t('بحث موثّق', 'Verified RAG'),
      Icon: Sparkles,
      iconWrap: 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-300 border-cyan-400/30',
      badgeCls: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-400/30',
      cardTint: 'ios-card-cyan',
      locked: false,
    },
    {
      id: 'reader',
      title: t('تحاليل و ECG', 'Labs & ECG'),
      subtitle: t('قراءة بالكاميرا فوراً', 'Instant camera reading'),
      badge: t('سيتوفر قريباً', 'Coming Soon'),
      Icon: Camera,
      iconWrap: 'bg-sky-500/15 text-sky-600 dark:text-sky-300 border-sky-400/30',
      badgeCls: 'bg-amber-500/18 text-amber-800 dark:text-amber-200 border border-amber-400/35',
      cardTint: 'ios-card-cyan',
      locked: true,
    },
    {
      id: 'osce',
      title: t('محاكي OSCE', 'OSCE Simulator'),
      subtitle: t('مريض مصري بالعامية', 'Realistic Egyptian patient cases'),
      badge: t('سيتوفر قريباً', 'Coming Soon'),
      Icon: MessageSquareHeart,
      iconWrap: 'bg-rose-500/15 text-rose-600 dark:text-rose-300 border-rose-400/30',
      badgeCls: 'bg-amber-500/18 text-amber-800 dark:text-amber-200 border border-amber-400/35',
      cardTint: 'ios-card-rose',
      locked: true,
    },
    {
      id: 'calculators',
      title: t('حاسبات الاستقبال', 'ER Calculators'),
      subtitle: t('أطفال، كلى، DKA، حروق', 'Peds, CrCl, DKA, Burns'),
      badge: t('أوفلاين', 'Offline'),
      Icon: Calculator,
      iconWrap: 'bg-amber-500/15 text-amber-600 dark:text-amber-300 border-amber-400/30',
      badgeCls: 'bg-amber-500/15 text-amber-800 dark:text-amber-300',
      cardTint: 'ios-card-amber',
    },
    {
      id: 'rx',
      title: t('الاستقبال والروشتات', 'ER & Rx Templates'),
      subtitle: t('طوارئ استقبال وروشتات عيادة', 'Emergency orders & clinic Rx'),
      badge: `${RX_TEMPLATES.length}`,
      Icon: FileText,
      iconWrap: 'bg-violet-500/15 text-violet-600 dark:text-violet-300 border-violet-400/30',
      badgeCls: 'bg-violet-500/15 text-violet-700 dark:text-violet-300',
      cardTint: 'ios-card-violet',
    },
    {
      id: 'drugs',
      title: t('أمان الأدوية والبدائل', 'Drug Safety & Alts'),
      subtitle: t('أسعار مصر، بدائل، أمان', 'Egypt prices, generics & safety'),
      Icon: Coins,
      iconWrap: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border-emerald-400/30',
      badgeCls: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300',
      cardTint: 'ios-card-emerald',
    },
    {
      id: 'procedures',
      title: t('مهارات الإيد', 'Procedures'),
      subtitle: t('ECG، غرز، ABG، قسطرة', 'ECG, Sutures, ABG, Foley'),
      badge: `${completedProcedureIds.length}/${PROCEDURES_DATA.length}`,
      Icon: ClipboardCheck,
      iconWrap: 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 border-indigo-400/30',
      badgeCls: 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300',
      cardTint: 'ios-card-violet',
    },
    {
      id: 'shiftbag',
      title: t('شنطة الشفت ★', 'Shift Bag ★'),
      subtitle: t('مفضلاتك وملاحظات النايب', 'Starred items & resident notes'),
      badge: `${totalFavoritesCount}`,
      Icon: BriefcaseMedical,
      iconWrap: 'bg-yellow-500/15 text-amber-600 dark:text-amber-300 border-amber-400/30',
      badgeCls: 'bg-amber-500/15 text-amber-800 dark:text-amber-300',
      cardTint: 'ios-card-amber',
    },
  ];

  const activeToolMeta = BENTO_TOOLS.find((tItem) => tItem.id === activeTool);
  const BackArrowIcon = isEn ? ArrowLeft : ArrowRight;
  const ForwardChevron = isEn ? ChevronRight : ChevronLeft;

  return (
    <div className={`space-y-4 ${activeTool === 'gemini' ? '' : 'animate-fade-in'}`}>
      {activeTool === 'hub' ? (
        <>
          {/* Global Unified Offline Search Bar */}
          <section className="ios-card p-4 space-y-3 overflow-visible">
            <SnowDrift enabled={prefs.snowEnabled} seed={0} />
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                {t('أدواتي في الاستقبال', 'My ER Shift Tools')}
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {t(
                  'ابحث أوفلاين في كل الروشتات، الأدوية المصرية، المهارات، والمواضيع أو افتح أي أداة مباشرة',
                  'Search offline across all Rx templates, Egyptian drugs, procedures, and topics — or open any tool directly'
                )}
              </p>
            </div>

            <div className="relative">
              <Search
                className={`w-4 h-4 text-cyan-600 dark:text-cyan-400 absolute top-1/2 -translate-y-1/2 ${
                  isEn ? 'left-3.5' : 'right-3.5'
                }`}
              />
              <input
                type="text"
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                placeholder={t(
                  'ابحث عن دواء، روشتة، مهارة، موضوع أو مصطلح طبي...',
                  'Search drugs, Rx templates, procedures, topics, or terms...'
                )}
                className={`w-full rounded-2xl bg-slate-50/90 dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-700/80 py-3 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/45 ${
                  isEn ? 'pl-10 pr-9' : 'pr-10 pl-9'
                }`}
              />
              {globalSearch && (
                <button
                  type="button"
                  aria-label={t('مسح البحث', 'Clear search')}
                  onClick={() => setGlobalSearch('')}
                  className={`w-6 h-6 rounded-full bg-slate-200/80 dark:bg-slate-800 text-slate-500 flex items-center justify-center absolute top-1/2 -translate-y-1/2 ${
                    isEn ? 'right-2.5' : 'left-2.5'
                  }`}
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Global Unified Offline Search Results */}
            {searchResults && (
              <div className="rounded-2xl bg-slate-50/90 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 p-3 space-y-2.5 animate-fade-in">
                {searchResults.marketHits.length > 0 && (
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                      <span>
                        {t(
                          `السوق المصري بالأسعار (${searchResults.marketTotal.toLocaleString('en-US')})`,
                          `Egyptian Drug Market (${searchResults.marketTotal.toLocaleString('en-US')})`
                        )}
                      </span>
                    </div>
                    {searchResults.marketHits.map((d) => (
                      <button
                        key={`mkt-${d.id}`}
                        type="button"
                        onClick={() => openMarketDrugById(d.id)}
                        className={`w-full rounded-xl bg-white/90 dark:bg-slate-800/80 px-3 py-2 text-xs flex items-center justify-between gap-2 hover:border-emerald-400 border border-transparent ${
                          isEn ? 'text-left' : 'text-right'
                        }`}
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5">
                            <Pill className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                            <span dir="ltr" className="font-bold text-slate-900 dark:text-white truncate">
                              {d.name}
                            </span>
                          </div>
                          <div
                            className={`text-[10px] text-slate-500 dark:text-slate-400 truncate ${
                              isEn ? 'pl-5' : 'pr-5'
                            }`}
                          >
                            {!isEn && d.arabic ? `${d.arabic} · ` : ''}
                            {d.active}
                          </div>
                        </div>
                        <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 shrink-0">
                          {d.price > 0
                            ? `${formatEgpPrice(d.price)} ${t('ج.م', 'EGP')}`
                            : t('غير مسعّر', 'Unpriced')}
                        </span>
                      </button>
                    ))}
                    {searchResults.marketTotal > searchResults.marketHits.length && (
                      <button
                        type="button"
                        data-sound="soft-tap"
                        onClick={() => openDrugsDirectoryWithQuery(globalSearch.trim())}
                        className="w-full py-1.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/15 text-[11px] font-bold text-emerald-700 dark:text-emerald-300 transition"
                      >
                        {t(
                          `تصفح كل النتائج في السوق المصري (${searchResults.marketTotal.toLocaleString('en-US')}) ←`,
                          `Browse all Egyptian market results (${searchResults.marketTotal.toLocaleString('en-US')}) →`
                        )}
                      </button>
                    )}
                  </div>
                )}

                {loadingMarketForSearch && searchResults.marketHits.length === 0 && (
                  <div className="flex items-center gap-2 px-1 py-1">
                    <div className="h-3 w-36 rounded-full skeleton-shimmer" />
                    <span className="text-[10.5px] text-slate-500 dark:text-slate-400">
                      {t('جاري البحث في فهرس السوق المصري...', 'Searching Egyptian drug index...')}
                    </span>
                  </div>
                )}

                {searchResults.drugs.length > 0 && (
                  <div className="space-y-1">
                    <div className="text-[10px] font-bold text-cyan-700 dark:text-cyan-300">
                      {t(
                        `أدوية أمان الاستقبال (${searchResults.drugs.length})`,
                        `ER Safety Formulary (${searchResults.drugs.length})`
                      )}
                    </div>
                    {searchResults.drugs.map((d) => (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => openDrugByName(d.name)}
                        className={`w-full rounded-xl bg-white/90 dark:bg-slate-800/80 px-3 py-2 text-xs flex items-center justify-between gap-2 hover:border-cyan-400 border border-transparent ${
                          isEn ? 'text-left' : 'text-right'
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <Pill className="w-3.5 h-3.5 text-cyan-500 shrink-0" />
                          <span dir="ltr" className="font-bold text-slate-900 dark:text-white">
                            {d.name}
                          </span>
                          <span className="text-[10px] text-slate-500 truncate">
                            · {d.activeIngredient}
                          </span>
                        </div>
                        <span className="text-[10px] font-bold text-cyan-600 dark:text-cyan-300 shrink-0">
                          {t('أمان + بدائل', 'Safety & Alts')}
                        </span>
                      </button>
                    ))}
                  </div>
                )}

                {searchResults.rxs.length > 0 && (
                  <div className="space-y-1">
                    <div className="text-[10px] font-bold text-violet-700 dark:text-violet-300">
                      {t(
                        `الاستقبال والروشتات (${searchResults.rxs.length})`,
                        `ER & Rx Templates (${searchResults.rxs.length})`
                      )}
                    </div>
                    {searchResults.rxs.map((r) => (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => {
                          setSelectedRxId(r.id);
                          setActiveTool('rx');
                        }}
                        className={`w-full rounded-xl bg-white/90 dark:bg-slate-800/80 px-3 py-2 text-xs flex items-center justify-between gap-2 ${
                          isEn ? 'text-left' : 'text-right'
                        }`}
                      >
                        <span className="font-bold text-slate-900 dark:text-white truncate">
                          {r.title}
                        </span>
                        <span className="text-[10px] text-violet-600 dark:text-violet-300 shrink-0">
                          {isEn ? RX_CATEGORY_EN[r.category] || r.category : r.category}
                        </span>
                      </button>
                    ))}
                  </div>
                )}

                {searchResults.procs.length > 0 && (
                  <div className="space-y-1">
                    <div className="text-[10px] font-bold text-indigo-700 dark:text-indigo-300">
                      {t(
                        `مهارات الإيد (${searchResults.procs.length})`,
                        `Procedures (${searchResults.procs.length})`
                      )}
                    </div>
                    {searchResults.procs.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => {
                          setSelectedProcedureId(p.id);
                          setActiveTool('procedures');
                        }}
                        className={`w-full rounded-xl bg-white/90 dark:bg-slate-800/80 px-3 py-2 text-xs font-bold text-slate-900 dark:text-white block truncate ${
                          isEn ? 'text-left' : 'text-right'
                        }`}
                      >
                        {p.title}
                      </button>
                    ))}
                  </div>
                )}

                {searchResults.topics.length > 0 && (
                  <div className="space-y-1">
                    <div className="text-[10px] font-bold text-cyan-700 dark:text-cyan-300">
                      {t(
                        `المواضيع العلمية (${searchResults.topics.length})`,
                        `Clinical Topics (${searchResults.topics.length})`
                      )}
                    </div>
                    {searchResults.topics.map((topicItem) => (
                      <button
                        key={topicItem.id}
                        type="button"
                        onClick={() => setActiveTopic(topicItem)}
                        className={`w-full rounded-xl bg-white/90 dark:bg-slate-800/80 px-3 py-2 text-xs font-bold text-slate-900 dark:text-white block truncate ${
                          isEn ? 'text-left' : 'text-right'
                        }`}
                      >
                        {topicItem.title}
                      </button>
                    ))}
                  </div>
                )}

                {searchResults.glossary.length > 0 && (
                  <div className="space-y-1">
                    <div className="text-[10px] font-bold text-slate-500 dark:text-slate-400">
                      {t(
                        `المصطلحات الطبية (${searchResults.glossary.length})`,
                        `Medical Glossary (${searchResults.glossary.length})`
                      )}
                    </div>
                    {searchResults.glossary.map((g) => {
                      const locTerm = getLocalizedGlossaryTerm(g, lang);
                      return (
                        <button
                          key={g.term}
                          type="button"
                          onClick={() => openGlossaryTerm(g)}
                          className={`w-full rounded-xl bg-white/90 dark:bg-slate-800/80 px-3 py-2 text-xs flex items-center justify-between gap-2 ${
                            isEn ? 'text-left' : 'text-right'
                          }`}
                        >
                          <span className="font-bold text-cyan-700 dark:text-cyan-300" dir="ltr">
                            {g.term}
                          </span>
                          <span className="text-slate-700 dark:text-slate-200 truncate">
                            {locTerm.meaning}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {!searchResults.hasAnyHit && !loadingMarketForSearch && (
                  <div className="text-center py-2 space-y-2">
                    <div className="text-xs font-bold text-slate-700 dark:text-slate-200">
                      {t('لا توجد نتائج مطابقة في المكتبة الأوفلاين', 'No matching results in offline library')}
                    </div>
                    <button
                      type="button"
                      data-sound="card-nav"
                      onClick={() => {
                        setAskPresetQuery(globalSearch.trim());
                        setActiveTool('gemini');
                      }}
                      className="px-3.5 py-2 rounded-full bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/35 text-[11px] font-extrabold text-cyan-700 dark:text-cyan-300 inline-flex items-center gap-1.5 active:scale-95 transition-transform duration-150 ease-out"
                    >
                      <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>
                        {t('اسأل «اسألني» بالمراجع الطبية ←', 'Ask "Ask Me" with clinical sources →')}
                      </span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </section>

          {/* Zone 1: Featured Wide Ask Me Bento Card */}
          <section aria-label={t('اسألني', 'Ask Me')}>
            <div
              role="button"
              tabIndex={0}
              data-sound="card-nav"
              onClick={() => setActiveTool('gemini')}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveTool('gemini');
                }
              }}
              className="lg-card-quiet rounded-[24px] p-4 space-y-3 hover:border-cyan-400/50 active:scale-[0.99] transition cursor-pointer"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-11 h-11 rounded-2xl bg-cyan-500/15 text-cyan-600 dark:text-cyan-300 border border-cyan-400/30 flex items-center justify-center shrink-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]">
                    <Sparkles className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-extrabold text-slate-900 dark:text-white leading-snug">
                      {t('اسألني', 'Ask Me')}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                      {t(
                        'إجابة طبية موثّقة بالمراجع العالمية وأدوية مصر',
                        'Evidence-backed answers with guidelines & Egyptian drugs'
                      )}
                    </div>
                  </div>
                </div>
                <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border border-emerald-400/25 shrink-0">
                  {t('بحث موثّق', 'Verified RAG')}
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {[
                  {
                    label: t('جرعة طفل بالوزن', 'Peds weight dose'),
                    query: t(
                      'طفل عمره سنتين وزنه 12 كيلو عنده كروب، جرعة الديكساميثازون والأدرينالين؟',
                      '2-year-old child weighing 12 kg with croup and stridor at rest — dexamethasone and nebulized epinephrine doses?'
                    ),
                  },
                  {
                    label: t('تعارض دوائي', 'Drug interaction'),
                    query: t(
                      'هل في تعارض دوائي بين Ceftriaxone والكالسيوم الوريدي في حديثي الولادة؟',
                      'Is Ceftriaxone contraindicated with IV calcium in neonates?'
                    ),
                  },
                  {
                    label: t('بروتوكول طوارئ', 'ER protocol'),
                    query: t(
                      'مريضة حامل ضغطها 165/110 مع صداع وزغللة، إيه خطوات الطوارئ؟',
                      'Pregnant patient at 34 weeks with BP 165/110, severe headache, and blurred vision — immediate ER protocol?'
                    ),
                  },
                ].map((chip) => (
                  <button
                    key={chip.label}
                    type="button"
                    data-sound="soft-tap"
                    onClick={(e) => {
                      e.stopPropagation();
                      setAskPresetQuery(chip.query);
                      setActiveTool('gemini');
                    }}
                    className="px-3 py-1.5 rounded-full bg-slate-100/85 hover:bg-slate-200/80 dark:bg-slate-800/75 dark:hover:bg-slate-700/80 border border-slate-200/70 dark:border-slate-700/60 text-[11px] font-semibold text-slate-700 dark:text-slate-200 active:scale-95 transition"
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Zone 2: Active Shift Tools Bento Grid */}
          <section aria-label={t('أدوات الشفت', 'Shift Tools')} className="space-y-2.5">
            <h3 className="text-[11px] font-bold text-slate-500 dark:text-slate-400 px-1">
              {t('أدوات الشفت', 'Shift Tools')}
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                {
                  id: 'rx' as const,
                  title: t('الاستقبال والروشتات', 'ER & Rx Templates'),
                  subtitle: t('طوارئ استقبال وروشتات عيادة', 'ER orders & clinic Rx'),
                  Icon: FileText,
                  iconWrap: 'bg-violet-500/15 text-violet-600 dark:text-violet-300 border-violet-400/30',
                },
                {
                  id: 'drugs' as const,
                  title: t('أمان الأدوية والبدائل', 'Drug Safety & Alts'),
                  subtitle: t('أسعار مصر، بدائل، أمان', 'Egypt prices, generics & safety'),
                  Icon: Coins,
                  iconWrap: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border-emerald-400/30',
                },
                {
                  id: 'calculators' as const,
                  title: t('حاسبات الاستقبال', 'ER Calculators'),
                  subtitle: t('أطفال، كلى، DKA، حروق', 'Peds, CrCl, DKA, Burns'),
                  Icon: Calculator,
                  iconWrap: 'bg-amber-500/15 text-amber-600 dark:text-amber-300 border-amber-400/30',
                },
                {
                  id: 'procedures' as const,
                  title: t('مهارات الإيد', 'Procedures'),
                  subtitle: t('ECG، غرز، ABG، قسطرة', 'ECG, Sutures, ABG, Foley'),
                  Icon: ClipboardCheck,
                  iconWrap: 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 border-indigo-400/30',
                  progress:
                    PROCEDURES_DATA.length > 0
                      ? Math.round((completedProcedureIds.length / PROCEDURES_DATA.length) * 100)
                      : 0,
                },
              ].map(({ id, title, subtitle, Icon, iconWrap, progress }) => (
                <button
                  key={id}
                  type="button"
                  data-sound="card-nav"
                  onClick={() => setActiveTool(id)}
                  className={`lg-card-quiet rounded-[22px] p-4 flex flex-col justify-between gap-3 hover:border-slate-300 dark:hover:border-slate-600 active:scale-[0.97] transition min-h-[116px] ${
                    isEn ? 'text-left' : 'text-right'
                  }`}
                >
                  <span
                    className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 border shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] ${iconWrap}`}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>

                  <div className="space-y-1.5 w-full">
                    <div>
                      <div className="text-xs font-extrabold text-slate-900 dark:text-white leading-snug">
                        {title}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-4">
                        {subtitle}
                      </div>
                    </div>
                    {typeof progress === 'number' && (
                      <div className="h-1 w-full rounded-full bg-slate-200/80 dark:bg-slate-800 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-indigo-500 dark:bg-indigo-400 transition-[width] duration-300 ease-out"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    )}
                  </div>
                </button>
              ))}

              {/* Symmetrical Full-Width Shift Bag Bar */}
              <button
                type="button"
                data-sound="card-nav"
                onClick={() => setActiveTool('shiftbag')}
                className={`col-span-2 lg-card-quiet rounded-[22px] px-4 py-3.5 flex items-center justify-between gap-3 hover:border-amber-400/45 active:scale-[0.98] transition ${
                  isEn ? 'text-left' : 'text-right'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-10 h-10 rounded-2xl bg-amber-500/15 text-amber-600 dark:text-amber-300 border border-amber-400/30 flex items-center justify-center shrink-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]">
                    <BriefcaseMedical className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-extrabold text-slate-900 dark:text-white leading-snug">
                      {t('شنطة الشفت', 'Shift Bag')}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                      {t('مفضلاتك وملاحظات النايب', 'Starred items & resident notes')}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {totalFavoritesCount > 0 && (
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-800 dark:text-amber-200 tabular-nums">
                      {totalFavoritesCount}
                    </span>
                  )}
                  <ForwardChevron className="w-4 h-4 text-slate-400" aria-hidden="true" />
                </div>
              </button>
            </div>
          </section>

          {/* Zone 3: Quiet Upcoming Tools Row */}
          <section aria-label={t('قريباً في اِطْمَئِنّ', 'Coming Soon in Etmaen')} className="space-y-2 pt-1">
            <h3 className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 px-1">
              {t('قريباً في اِطْمَئِنّ', 'Coming Soon in Etmaen')}
            </h3>
            <div className="grid grid-cols-2 gap-2.5">
              {[
                {
                  id: 'reader',
                  title: t('تحاليل و ECG', 'Labs & ECG'),
                  Icon: Camera,
                  iconWrap: 'bg-sky-500/12 text-sky-600/80 dark:text-sky-300/80 border-sky-400/25',
                },
                {
                  id: 'osce',
                  title: t('محاكي OSCE', 'OSCE Simulator'),
                  Icon: MessageSquareHeart,
                  iconWrap: 'bg-rose-500/12 text-rose-600/80 dark:text-rose-300/80 border-rose-400/25',
                },
              ].map(({ id, title, Icon, iconWrap }) => (
                <div
                  key={id}
                  aria-disabled="true"
                  title={t(`${title} — سيتوفر قريباً`, `${title} — Coming Soon`)}
                  className="lg-card-quiet rounded-[20px] px-3.5 py-3 flex items-center gap-2.5 opacity-70 select-none cursor-not-allowed"
                >
                  <span
                    className={`w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 relative ${iconWrap}`}
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                    <span
                      className={`absolute -bottom-1 w-3.5 h-3.5 rounded-full bg-slate-900/90 border border-amber-400/60 flex items-center justify-center ${
                        isEn ? '-right-1' : '-left-1'
                      }`}
                    >
                      <Lock className="w-2 h-2 text-amber-400" aria-hidden="true" />
                    </span>
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11.5px] font-bold text-slate-700 dark:text-slate-300 truncate">
                      {title}
                    </div>
                    <div className="text-[10px] font-semibold text-amber-700 dark:text-amber-300">
                      {t('قريباً', 'Soon')}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </>
      ) : activeTool === 'gemini' ? (
        /* Focused Gemini-Style Multi-Turn Clinical Chat (has its own top bar & history drawer) */
        <Suspense fallback={<ToolSuspenseFallback />}>
          <ClinicalAskView
            initialQuery={askPresetQuery || askGeminiDraft || undefined}
            onClearInitialQuery={() => {
              setAskPresetQuery(undefined);
              clearAskGeminiDraft();
            }}
            onBack={() => setActiveTool('hub')}
          />
        </Suspense>
      ) : activeTool === 'rx' ? (
        /* Focused Eye-Comfort Clinical Rx Archive & Prescription Pad Reader */
        <Suspense fallback={<ToolSuspenseFallback />}>
          <RxTemplatesView onBack={() => setActiveTool('hub')} />
        </Suspense>
      ) : activeTool === 'drugs' ? (
        /* Focused Search-First Egyptian Drug Directory & Safety Guide (unified top bar, zero overlap) */
        <Suspense fallback={<ToolSuspenseFallback />}>
          <DrugDirectoryView onBack={() => setActiveTool('hub')} />
        </Suspense>
      ) : (
        /* Focused Single-Tool View with Sticky Liquid Glass Back Capsule */
        <>
          <div className="sticky top-[calc(max(env(safe-area-inset-top),0.65rem)+64px)] z-20 lg-header-pill px-2.5 py-1.5 flex items-center justify-between gap-2">
            {prefs.liquidGlass !== false ? (
              <GlassButton
                material="clear"
                size="md"
                icon={<BackArrowIcon aria-hidden="true" />}
                iconPosition="start"
                data-sound="soft-tap"
                onClick={() => setActiveTool('hub')}
                className="text-xs font-bold !px-3.5"
              >
                {t('رجوع لأدواتي', 'Back to Tools')}
              </GlassButton>
            ) : (
              <button
                type="button"
                data-sound="soft-tap"
                onClick={() => setActiveTool('hub')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/80 dark:bg-slate-800/85 border border-white/75 dark:border-slate-700/70 text-xs font-bold text-slate-800 dark:text-slate-100 hover:bg-cyan-500/15 active:scale-95 transition"
              >
                <BackArrowIcon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t('رجوع لأدواتي', 'Back to Tools')}</span>
              </button>
            )}

            {activeToolMeta && (
              <div
                className={`flex items-center gap-1.5 text-xs font-extrabold text-slate-900 dark:text-white ${
                  isEn ? 'pr-2' : 'pl-2'
                }`}
              >
                <activeToolMeta.Icon className="w-4 h-4 text-cyan-600 dark:text-cyan-300" />
                <span>{activeToolMeta.title}</span>
              </div>
            )}
          </div>

          <Suspense fallback={<ToolSuspenseFallback />}>
            {activeTool === 'reader' && <LabEcgReaderView />}
            {activeTool === 'osce' && <OsceSimulatorView />}
            {activeTool === 'calculators' && <CalculatorsView />}
            {activeTool === 'procedures' && <ProceduresLibraryView />}
            {activeTool === 'shiftbag' && <ShiftBagView />}
          </Suspense>
        </>
      )}

      <Suspense fallback={null}>
        {activeTopic && <TopicStudyModal topic={activeTopic} onClose={() => setActiveTopic(null)} />}
      </Suspense>
    </div>
  );
};
