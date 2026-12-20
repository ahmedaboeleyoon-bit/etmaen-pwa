import React, { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BriefcaseMedical,
  Calculator,
  Camera,
  ChevronLeft,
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
import { PROCEDURES_DATA } from '../data/proceduresData';
import { BUILTIN_MEDICAL_GLOSSARY } from '../data/medicalGlossary';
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

    const rxs = RX_TEMPLATES.filter(
      (r) =>
        normalizeQuery(r.title).includes(norm) ||
        normalizeQuery(r.complaint).includes(norm) ||
        r.title.toLowerCase().includes(rawLower) ||
        r.prescription.some((p) => p.drug.toLowerCase().includes(rawLower))
    ).slice(0, 4);

    const procs = PROCEDURES_DATA.filter(
      (p) =>
        normalizeQuery(p.title).includes(norm) ||
        normalizeQuery(p.subtitle).includes(norm) ||
        p.title.toLowerCase().includes(rawLower)
    ).slice(0, 3);

    const matchedTopics = topics
      .filter(
        (t) =>
          normalizeQuery(t.title).includes(norm) ||
          normalizeQuery(t.summary).includes(norm) ||
          t.title.toLowerCase().includes(rawLower) ||
          t.slug.toLowerCase().includes(rawLower)
      )
      .slice(0, 4);

    const glossary = BUILTIN_MEDICAL_GLOSSARY.filter(
      (g) =>
        g.term.toLowerCase().includes(rawLower) ||
        normalizeQuery(g.arabicMeaning).includes(norm) ||
        (g.fullExpansion && g.fullExpansion.toLowerCase().includes(rawLower))
    ).slice(0, 3);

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
  }, [debouncedGlobalSearch, marketIndex, topics]);

  if (!isPremiumUnlocked) {
    return <PaywallGate featureName="أدواتي السريرية في الاستقبال" />;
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
      title: 'اسألني',
      subtitle: 'إجابة طبية موثّقة بالمراجع',
      badge: 'بحث موثّق',
      Icon: Sparkles,
      iconWrap: 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-300 border-cyan-400/30',
      badgeCls: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-400/30',
      cardTint: 'ios-card-cyan',
      locked: false,
    },
    {
      id: 'reader',
      title: 'تحاليل و ECG',
      subtitle: 'قراءة بالكاميرا فوراً',
      badge: 'سيتوفر قريباً',
      Icon: Camera,
      iconWrap: 'bg-sky-500/15 text-sky-600 dark:text-sky-300 border-sky-400/30',
      badgeCls: 'bg-amber-500/18 text-amber-800 dark:text-amber-200 border border-amber-400/35',
      cardTint: 'ios-card-cyan',
      locked: true,
    },
    {
      id: 'osce',
      title: 'محاكي OSCE',
      subtitle: 'مريض مصري بالعامية',
      badge: 'سيتوفر قريباً',
      Icon: MessageSquareHeart,
      iconWrap: 'bg-rose-500/15 text-rose-600 dark:text-rose-300 border-rose-400/30',
      badgeCls: 'bg-amber-500/18 text-amber-800 dark:text-amber-200 border border-amber-400/35',
      cardTint: 'ios-card-rose',
      locked: true,
    },
    {
      id: 'calculators',
      title: 'حاسبات الاستقبال',
      subtitle: 'أطفال، كلى، DKA، حروق',
      badge: 'أوفلاين',
      Icon: Calculator,
      iconWrap: 'bg-amber-500/15 text-amber-600 dark:text-amber-300 border-amber-400/30',
      badgeCls: 'bg-amber-500/15 text-amber-800 dark:text-amber-300',
      cardTint: 'ios-card-amber',
    },
    {
      id: 'rx',
      title: 'الاستقبال والروشتات',
      subtitle: 'طوارئ استقبال وروشتات عيادة',
      badge: `${RX_TEMPLATES.length}`,
      Icon: FileText,
      iconWrap: 'bg-violet-500/15 text-violet-600 dark:text-violet-300 border-violet-400/30',
      badgeCls: 'bg-violet-500/15 text-violet-700 dark:text-violet-300',
      cardTint: 'ios-card-violet',
    },
    {
      id: 'drugs',
      title: 'أمان الأدوية والبدائل',
      subtitle: 'أسعار مصر، بدائل، أمان',
      Icon: Coins,
      iconWrap: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border-emerald-400/30',
      badgeCls: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300',
      cardTint: 'ios-card-emerald',
    },
    {
      id: 'procedures',
      title: 'مهارات الإيد',
      subtitle: 'ECG، غرز، ABG، قسطرة',
      badge: `${completedProcedureIds.length}/${PROCEDURES_DATA.length}`,
      Icon: ClipboardCheck,
      iconWrap: 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 border-indigo-400/30',
      badgeCls: 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300',
      cardTint: 'ios-card-violet',
    },
    {
      id: 'shiftbag',
      title: 'شنطة الشفت ★',
      subtitle: 'مفضلاتك وملاحظات النايب',
      badge: `${totalFavoritesCount}`,
      Icon: BriefcaseMedical,
      iconWrap: 'bg-yellow-500/15 text-amber-600 dark:text-amber-300 border-amber-400/30',
      badgeCls: 'bg-amber-500/15 text-amber-800 dark:text-amber-300',
      cardTint: 'ios-card-amber',
    },
  ];

  const activeToolMeta = BENTO_TOOLS.find((t) => t.id === activeTool);

  return (
    <div className={`space-y-4 ${activeTool === 'gemini' ? '' : 'animate-fade-in'}`}>
      {activeTool === 'hub' ? (
        <>
          {/* Global Unified Offline Search Bar */}
          <section className="ios-card p-4 space-y-3 overflow-visible">
            <SnowDrift enabled={prefs.snowEnabled} seed={0} />
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                أدواتي في الاستقبال
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                ابحث أوفلاين في كل الروشتات، الأدوية المصرية، المهارات، والمواضيع أو افتح أي أداة مباشرة
              </p>
            </div>

            <div className="relative">
              <Search className="w-4 h-4 text-cyan-600 dark:text-cyan-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                placeholder="ابحث عن دواء، روشتة، مهارة، موضوع أو مصطلح طبي..."
                className="w-full rounded-2xl bg-slate-50/90 dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-700/80 pr-10 pl-9 py-3 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/45"
              />
              {globalSearch && (
                <button
                  type="button"
                  aria-label="مسح البحث"
                  onClick={() => setGlobalSearch('')}
                  className="w-6 h-6 rounded-full bg-slate-200/80 dark:bg-slate-800 text-slate-500 flex items-center justify-center absolute left-2.5 top-1/2 -translate-y-1/2"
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
                      <span>السوق المصري بالأسعار ({searchResults.marketTotal.toLocaleString('en-US')})</span>
                    </div>
                    {searchResults.marketHits.map((d) => (
                      <button
                        key={`mkt-${d.id}`}
                        type="button"
                        onClick={() => openMarketDrugById(d.id)}
                        className="w-full text-right rounded-xl bg-white/90 dark:bg-slate-800/80 px-3 py-2 text-xs flex items-center justify-between gap-2 hover:border-emerald-400 border border-transparent"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5">
                            <Pill className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                            <span dir="ltr" className="font-bold text-slate-900 dark:text-white truncate">
                              {d.name}
                            </span>
                          </div>
                          <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate pr-5">
                            {d.arabic ? `${d.arabic} · ` : ''}
                            {d.active}
                          </div>
                        </div>
                        <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 shrink-0">
                          {d.price > 0 ? `${formatEgpPrice(d.price)} ج.م` : 'غير مسعّر'}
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
                        تصفح كل النتائج في السوق المصري ({searchResults.marketTotal.toLocaleString('en-US')}) ←
                      </button>
                    )}
                  </div>
                )}

                {loadingMarketForSearch && searchResults.marketHits.length === 0 && (
                  <div className="flex items-center gap-2 px-1 py-1">
                    <div className="h-3 w-36 rounded-full skeleton-shimmer" />
                    <span className="text-[10.5px] text-slate-500 dark:text-slate-400">
                      جاري البحث في فهرس السوق المصري...
                    </span>
                  </div>
                )}

                {searchResults.drugs.length > 0 && (
                  <div className="space-y-1">
                    <div className="text-[10px] font-bold text-cyan-700 dark:text-cyan-300">
                      أدوية أمان الاستقبال ({searchResults.drugs.length})
                    </div>
                    {searchResults.drugs.map((d) => (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => openDrugByName(d.name)}
                        className="w-full text-right rounded-xl bg-white/90 dark:bg-slate-800/80 px-3 py-2 text-xs flex items-center justify-between gap-2 hover:border-cyan-400 border border-transparent"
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
                          أمان + بدائل
                        </span>
                      </button>
                    ))}
                  </div>
                )}

                {searchResults.rxs.length > 0 && (
                  <div className="space-y-1">
                    <div className="text-[10px] font-bold text-violet-700 dark:text-violet-300">
                      الاستقبال والروشتات ({searchResults.rxs.length})
                    </div>
                    {searchResults.rxs.map((r) => (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => {
                          setSelectedRxId(r.id);
                          setActiveTool('rx');
                        }}
                        className="w-full text-right rounded-xl bg-white/90 dark:bg-slate-800/80 px-3 py-2 text-xs flex items-center justify-between gap-2"
                      >
                        <span className="font-bold text-slate-900 dark:text-white truncate">
                          {r.title}
                        </span>
                        <span className="text-[10px] text-violet-600 dark:text-violet-300 shrink-0">
                          {r.category}
                        </span>
                      </button>
                    ))}
                  </div>
                )}

                {searchResults.procs.length > 0 && (
                  <div className="space-y-1">
                    <div className="text-[10px] font-bold text-indigo-700 dark:text-indigo-300">
                      مهارات الإيد ({searchResults.procs.length})
                    </div>
                    {searchResults.procs.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => {
                          setSelectedProcedureId(p.id);
                          setActiveTool('procedures');
                        }}
                        className="w-full text-right rounded-xl bg-white/90 dark:bg-slate-800/80 px-3 py-2 text-xs font-bold text-slate-900 dark:text-white block truncate"
                      >
                        {p.title}
                      </button>
                    ))}
                  </div>
                )}

                {searchResults.topics.length > 0 && (
                  <div className="space-y-1">
                    <div className="text-[10px] font-bold text-cyan-700 dark:text-cyan-300">
                      المواضيع العلمية ({searchResults.topics.length})
                    </div>
                    {searchResults.topics.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setActiveTopic(t)}
                        className="w-full text-right rounded-xl bg-white/90 dark:bg-slate-800/80 px-3 py-2 text-xs font-bold text-slate-900 dark:text-white block truncate"
                      >
                        {t.title}
                      </button>
                    ))}
                  </div>
                )}

                {searchResults.glossary.length > 0 && (
                  <div className="space-y-1">
                    <div className="text-[10px] font-bold text-slate-500 dark:text-slate-400">
                      المصطلحات الطبية ({searchResults.glossary.length})
                    </div>
                    {searchResults.glossary.map((g) => (
                      <button
                        key={g.term}
                        type="button"
                        onClick={() => openGlossaryTerm(g)}
                        className="w-full text-right rounded-xl bg-white/90 dark:bg-slate-800/80 px-3 py-2 text-xs flex items-center justify-between gap-2"
                      >
                        <span className="font-bold text-cyan-700 dark:text-cyan-300" dir="ltr">
                          {g.term}
                        </span>
                        <span className="text-slate-700 dark:text-slate-200 truncate">
                          {g.arabicMeaning}
                        </span>
                      </button>
                    ))}
                  </div>
                )}

                {!searchResults.hasAnyHit && !loadingMarketForSearch && (
                  <div className="text-center py-2 space-y-2">
                    <div className="text-xs font-bold text-slate-700 dark:text-slate-200">
                      لا توجد نتائج مطابقة في المكتبة الأوفلاين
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
                      <span>اسأل «اسألني» بالمراجع الطبية ←</span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </section>

          {/* Zone 1: Featured Wide Ask Me Bento Card */}
          <section aria-label="اسألني">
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
                      اسألني
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                      إجابة طبية موثّقة بالمراجع العالمية وأدوية مصر
                    </div>
                  </div>
                </div>
                <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border border-emerald-400/25 shrink-0">
                  بحث موثّق
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {[
                  { label: 'جرعة طفل بالوزن', query: 'طفل عمره سنتين وزنه 12 كيلو عنده كروب، جرعة الديكساميثازون والأدرينالين؟' },
                  { label: 'تعارض دوائي', query: 'هل في تعارض دوائي بين Ceftriaxone والكالسيوم الوريدي في حديثي الولادة؟' },
                  { label: 'بروتوكول طوارئ', query: 'مريضة حامل ضغطها 165/110 مع صداع وزغللة، إيه خطوات الطوارئ؟' },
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
          <section aria-label="أدوات الشفت" className="space-y-2.5">
            <h3 className="text-[11px] font-bold text-slate-500 dark:text-slate-400 px-1">
              أدوات الشفت
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                {
                  id: 'rx' as const,
                  title: 'الاستقبال والروشتات',
                  subtitle: 'طوارئ استقبال وروشتات عيادة',
                  Icon: FileText,
                  iconWrap: 'bg-violet-500/15 text-violet-600 dark:text-violet-300 border-violet-400/30',
                },
                {
                  id: 'drugs' as const,
                  title: 'أمان الأدوية والبدائل',
                  subtitle: 'أسعار مصر، بدائل، أمان',
                  Icon: Coins,
                  iconWrap: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border-emerald-400/30',
                },
                {
                  id: 'calculators' as const,
                  title: 'حاسبات الاستقبال',
                  subtitle: 'أطفال، كلى، DKA، حروق',
                  Icon: Calculator,
                  iconWrap: 'bg-amber-500/15 text-amber-600 dark:text-amber-300 border-amber-400/30',
                },
                {
                  id: 'procedures' as const,
                  title: 'مهارات الإيد',
                  subtitle: 'ECG، غرز، ABG، قسطرة',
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
                  className="lg-card-quiet rounded-[22px] p-4 text-right flex flex-col justify-between gap-3 hover:border-slate-300 dark:hover:border-slate-600 active:scale-[0.97] transition min-h-[116px]"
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
                className="col-span-2 lg-card-quiet rounded-[22px] px-4 py-3.5 text-right flex items-center justify-between gap-3 hover:border-amber-400/45 active:scale-[0.98] transition"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-10 h-10 rounded-2xl bg-amber-500/15 text-amber-600 dark:text-amber-300 border border-amber-400/30 flex items-center justify-center shrink-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]">
                    <BriefcaseMedical className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-extrabold text-slate-900 dark:text-white leading-snug">
                      شنطة الشفت
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                      مفضلاتك وملاحظات النايب
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {totalFavoritesCount > 0 && (
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-800 dark:text-amber-200 tabular-nums">
                      {totalFavoritesCount}
                    </span>
                  )}
                  <ChevronLeft className="w-4 h-4 text-slate-400" aria-hidden="true" />
                </div>
              </button>
            </div>
          </section>

          {/* Zone 3: Quiet Upcoming Tools Row */}
          <section aria-label="قريباً في اطمئن" className="space-y-2 pt-1">
            <h3 className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 px-1">
              قريباً في اطمئن
            </h3>
            <div className="grid grid-cols-2 gap-2.5">
              {[
                {
                  id: 'reader',
                  title: 'تحاليل و ECG',
                  Icon: Camera,
                  iconWrap: 'bg-sky-500/12 text-sky-600/80 dark:text-sky-300/80 border-sky-400/25',
                },
                {
                  id: 'osce',
                  title: 'محاكي OSCE',
                  Icon: MessageSquareHeart,
                  iconWrap: 'bg-rose-500/12 text-rose-600/80 dark:text-rose-300/80 border-rose-400/25',
                },
              ].map(({ id, title, Icon, iconWrap }) => (
                <div
                  key={id}
                  aria-disabled="true"
                  title={`${title} — سيتوفر قريباً`}
                  className="lg-card-quiet rounded-[20px] px-3.5 py-3 flex items-center gap-2.5 opacity-70 select-none cursor-not-allowed"
                >
                  <span
                    className={`w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 relative ${iconWrap}`}
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                    <span className="absolute -bottom-1 -left-1 w-3.5 h-3.5 rounded-full bg-slate-900/90 border border-amber-400/60 flex items-center justify-center">
                      <Lock className="w-2 h-2 text-amber-400" aria-hidden="true" />
                    </span>
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11.5px] font-bold text-slate-700 dark:text-slate-300 truncate">
                      {title}
                    </div>
                    <div className="text-[10px] font-semibold text-amber-700 dark:text-amber-300">
                      قريباً
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </>
      ) : activeTool === 'gemini' ? (
        /* Focused Gemini-Style Multi-Turn Clinical Chat (has its own top bar & RTL history drawer) */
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
      ) : (
        /* Focused Single-Tool View with Sticky Liquid Glass Back Capsule */
        <>
          <div className="sticky top-[calc(max(env(safe-area-inset-top),0.65rem)+64px)] z-20 lg-header-pill px-2.5 py-1.5 flex items-center justify-between gap-2">
            {prefs.liquidGlass !== false ? (
              <GlassButton
                material="clear"
                size="md"
                icon={<ArrowRight aria-hidden="true" />}
                iconPosition="start"
                data-sound="soft-tap"
                onClick={() => setActiveTool('hub')}
                className="text-xs font-bold !px-3.5"
              >
                رجوع لأدواتي
              </GlassButton>
            ) : (
              <button
                type="button"
                data-sound="soft-tap"
                onClick={() => setActiveTool('hub')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/80 dark:bg-slate-800/85 border border-white/75 dark:border-slate-700/70 text-xs font-bold text-slate-800 dark:text-slate-100 hover:bg-cyan-500/15 active:scale-95 transition"
              >
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                <span>رجوع لأدواتي</span>
              </button>
            )}

            {activeToolMeta && (
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-slate-900 dark:text-white pl-2">
                <activeToolMeta.Icon className="w-4 h-4 text-cyan-600 dark:text-cyan-300" />
                <span>{activeToolMeta.title}</span>
              </div>
            )}
          </div>

          <Suspense fallback={<ToolSuspenseFallback />}>
            {activeTool === 'reader' && <LabEcgReaderView />}
            {activeTool === 'osce' && <OsceSimulatorView />}
            {activeTool === 'calculators' && <CalculatorsView />}
            {activeTool === 'drugs' && <DrugDirectoryView />}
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
