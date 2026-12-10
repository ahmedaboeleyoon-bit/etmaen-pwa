import React, { Suspense, lazy, useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  BriefcaseMedical,
  Calculator,
  Camera,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Coins,
  Database,
  FileText,
  HelpCircle,
  Loader2,
  MessageCircleQuestion,
  MessageSquareHeart,
  Pill,
  Search,
  Send,
  Sparkles,
  WifiOff,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SnowDrift } from './SnowDrift';
import { PaywallGate } from './PaywallGate';
import { MedicalText } from './MedicalText';
import { GlassButton, GlassTabs } from '@/components/liquid-glass';
import {
  askGeneralMedicalQuestion,
  generateOrFetchTopic,
} from '../lib/gemini';
import { loadQaHistory, normalizeQuery, saveQaHistory } from '../lib/storage';
import { EGYPTIAN_DRUG_FORMULARY } from '../data/egyptianDrugFormulary';
import {
  EGYPTIAN_DRUGS_TOTAL_COUNT,
  formatEgpPrice,
  getCachedEgyptianDrugsIndex,
  loadEgyptianDrugsIndex,
  searchEgyptianDrugs,
  type EgyptianDrugsIndex,
} from '../lib/egyptianDrugsDb';
import { RX_TEMPLATES } from '../data/rxTemplates';
import { PROCEDURES_DATA } from '../data/proceduresData';
import { BUILTIN_MEDICAL_GLOSSARY } from '../data/medicalGlossary';
import {
  ROTATIONS,
  type GeneralMedicalAnswer,
  type ToolId,
  type Topic,
} from '../types';

const TopicStudyModal = lazy(() =>
  import('./TopicStudyModal').then((m) => ({ default: m.TopicStudyModal }))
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

const QA_SUGGESTIONS = [
  'يعني إيه Antibiotic وإزاي أختار الصح؟',
  'الفرق بين Augmentin و Hibiotic',
  'إزاي أقرأ ورقة CBC بسرعة؟',
  'ليه البوتاسيوم بينزل مع الأنسولين؟',
  'الفرق بين ACEi و ARBs في الضغط',
];

const DECK_SUGGESTIONS = [
  'Hypertensive Emergency',
  'Hyperkalemia',
  'Acute Pancreatitis',
  'DVT & PE',
  'Migraine & Red Flags',
];

const ToolSuspenseFallback: React.FC = () => (
  <div className="ios-card-quiet p-8 text-center flex flex-col items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
    <Loader2 className="w-5 h-5 animate-spin text-cyan-500" />
    <span>جاري تحميل الأداة...</span>
  </div>
);

export const AskTab: React.FC = () => {
  const {
    prefs,
    topics,
    addOrUpdateTopic,
    isPremiumUnlocked,
    profile,
    srsList,
    activeTool,
    setActiveTool,
    openDrugByName,
    openMarketDrugById,
    askGeminiDraft,
    clearAskGeminiDraft,
    openDrugsDirectoryWithQuery,
    openGlossaryTerm,
    setSelectedRxId,
    setSelectedProcedureId,
    completedProcedureIds,
    totalFavoritesCount,
  } = useApp();

  const [globalSearch, setGlobalSearch] = useState('');
  const [marketIndex, setMarketIndex] = useState<EgyptianDrugsIndex | null>(() =>
    getCachedEgyptianDrugsIndex()
  );
  const [loadingMarketForSearch, setLoadingMarketForSearch] = useState(false);
  const [askMode, setAskMode] = useState<'qa' | 'deck'>('qa');
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [cacheNotice, setCacheNotice] = useState<string | null>(null);
  const [activeTopic, setActiveTopic] = useState<Topic | null>(null);
  const [qaHistory, setQaHistory] = useState<GeneralMedicalAnswer[]>(() => loadQaHistory());
  const [activeQa, setActiveQa] = useState<GeneralMedicalAnswer | null>(null);
  const [expandedQaWhy, setExpandedQaWhy] = useState<Record<string, boolean>>({});
  const [filterText, setFilterText] = useState('');

  useEffect(() => {
    if (marketIndex) return;
    if (globalSearch.trim().length < 2 && activeTool !== 'hub') return;
    let cancelled = false;
    if (globalSearch.trim().length >= 2) setLoadingMarketForSearch(true);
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
  }, [globalSearch, activeTool, marketIndex]);

  const runGeneralQa = useCallback(
    async (rawQuestion: string) => {
      const q = rawQuestion.trim();
      if (!q || loading) return;

      const qNorm = normalizeQuery(q);
      const localQaHit = qaHistory.find(
        (item) => normalizeQuery(item.question) === qNorm || normalizeQuery(item.title) === qNorm
      );
      if (localQaHit) {
        setActiveQa(localQaHit);
        setQuery('');
        setError(null);
        setCacheNotice('تم استرجاع الإجابة فوراً من سجل أسئلتك المحفوظ أوفلاين.');
        return;
      }

      setLoading(true);
      setError(null);
      setCacheNotice(null);
      setExpandedQaWhy({});

      try {
        const answer = await askGeneralMedicalQuestion({
          question: q,
          rotation: prefs.currentRotation,
        });
        setQaHistory((prev) => {
          const next = [answer, ...prev.filter((item) => item.id !== answer.id)].slice(0, 25);
          saveQaHistory(next);
          return next;
        });
        setActiveQa(answer);
        setQuery('');
        setCacheNotice('تمت الإجابة وحفظها في سجل الأسئلة للعمل أوفلاين.');
      } catch (err) {
        setError(err instanceof Error ? err.message : 'حدث خطأ أثناء جلب الإجابة الطبية.');
      } finally {
        setLoading(false);
      }
    },
    [loading, qaHistory, prefs.currentRotation]
  );

  useEffect(() => {
    if (askGeminiDraft && activeTool === 'gemini') {
      const draft = askGeminiDraft;
      clearAskGeminiDraft();
      setAskMode('qa');
      setQuery(draft);
      runGeneralQa(draft);
    }
  }, [askGeminiDraft, activeTool, clearAskGeminiDraft, runGeneralQa]);

  // Unified Global Search across Drugs (Curated + 27,617 Market DB), Rx, Procedures, Topics, Q&A & Glossary
  const searchResults = useMemo(() => {
    const raw = globalSearch.trim();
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

    const matchedQa = qaHistory
      .filter(
        (qa) =>
          normalizeQuery(qa.title).includes(norm) ||
          normalizeQuery(qa.question).includes(norm) ||
          qa.title.toLowerCase().includes(rawLower)
      )
      .slice(0, 3);

    const glossary = BUILTIN_MEDICAL_GLOSSARY.filter(
      (g) =>
        g.term.toLowerCase().includes(rawLower) ||
        normalizeQuery(g.arabicMeaning).includes(norm) ||
        (g.fullExpansion && g.fullExpansion.toLowerCase().includes(rawLower))
    ).slice(0, 3);

    return {
      drugs,
      marketHits: marketSearch.items,
      marketTotal: marketSearch.totalMatched,
      rxs,
      procs,
      topics: matchedTopics,
      qa: matchedQa,
      glossary,
    };
  }, [globalSearch, marketIndex, topics, qaHistory]);

  if (!isPremiumUnlocked) {
    return <PaywallGate featureName="أدواتي السريرية والذكاء الاصطناعي" />;
  }

  const runDeckQuery = async (rawInput: string) => {
    const q = rawInput.trim();
    if (!q || loading) return;

    setLoading(true);
    setError(null);
    setCacheNotice(null);

    try {
      const result = await generateOrFetchTopic({
        query: q,
        rotation: prefs.currentRotation,
        existingLocalTopics: topics,
        userId: profile.isLocalGuest ? undefined : profile.id,
      });

      addOrUpdateTopic(result.topic);
      setActiveTopic(result.topic);
      setQuery('');

      if (result.fromCache === 'local') {
        setCacheNotice('تم استرجاع الموضوع فوراً من الذاكرة المحلية (أوفلاين) بدون إعادة توليد.');
      } else if (result.fromCache === 'supabase') {
        setCacheNotice('تم استرجاع الموضوع من مكتبة Supabase وحفظه على جهازك للعمل أوفلاين.');
      } else {
        setCacheNotice(
          'تم توليد جرعة الـ 5 محطات وحفظها على جهازك للعمل أوفلاين!'
        );
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'حدث خطأ غير متوقع أثناء توليد الموضوع.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (askMode === 'qa') {
      runGeneralQa(query);
    } else {
      runDeckQuery(query);
    }
  };

  const filteredTopics = topics.filter((t) => {
    if (!filterText.trim()) return true;
    const f = filterText.trim().toLowerCase();
    return t.title.toLowerCase().includes(f) || t.summary.toLowerCase().includes(f);
  });

  const srsTopicIds = new Set(srsList.map((s) => s.topicId));

  const BENTO_TOOLS: Array<{
    id: Exclude<ToolId, 'hub'>;
    title: string;
    subtitle: string;
    badge: string;
    Icon: React.FC<{ className?: string }>;
    iconWrap: string;
    badgeCls: string;
    cardTint: string;
  }> = [
    {
      id: 'gemini',
      title: 'اسألني',
      subtitle: 'أي سؤال طبي أو حالة استقبال',
      badge: 'سيتوفر قريباً',
      Icon: Sparkles,
      iconWrap: 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-300 border-cyan-400/30',
      badgeCls: 'bg-amber-500/18 text-amber-800 dark:text-amber-200 border border-amber-400/30',
      cardTint: 'ios-card-cyan',
    },
    {
      id: 'reader',
      title: 'تحاليل و ECG',
      subtitle: 'قراءة بالكاميرا فوراً',
      badge: 'سيتوفر قريباً',
      Icon: Camera,
      iconWrap: 'bg-sky-500/15 text-sky-600 dark:text-sky-300 border-sky-400/30',
      badgeCls: 'bg-amber-500/18 text-amber-800 dark:text-amber-200 border border-amber-400/30',
      cardTint: 'ios-card-cyan',
    },
    {
      id: 'osce',
      title: 'محاكي OSCE',
      subtitle: 'مريض مصري بالعامية',
      badge: 'تدريب حي',
      Icon: MessageSquareHeart,
      iconWrap: 'bg-rose-500/15 text-rose-600 dark:text-rose-300 border-rose-400/30',
      badgeCls: 'bg-rose-500/15 text-rose-700 dark:text-rose-300',
      cardTint: 'ios-card-rose',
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
      title: 'روشتات العيادة',
      subtitle: 'جرعات جاهزة ونصائح',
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
      badge: `${(marketIndex?.count || EGYPTIAN_DRUGS_TOTAL_COUNT).toLocaleString('en-US')}`,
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
    <div className="space-y-4 animate-fade-in">
      {activeTool === 'hub' ? (
        <>
          {/* Global Unified Search Bar */}
          <section className="ios-card p-4 space-y-3 overflow-visible">
            <SnowDrift enabled={prefs.snowEnabled} seed={0} />
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                أدواتي في الاستقبال
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                ابحث في كل الروشتات، الأدوية، المهارات والمواضيع أو افتح أي أداة مباشرة
              </p>
            </div>

            <div className="relative">
              <Search className="w-4 h-4 text-cyan-600 dark:text-cyan-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                placeholder="ابحث في التطبيق أو اسألني أي سؤال طبي (مثلاً: يعني إيه antibiotic)..."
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

            {/* Global Unified Search Results */}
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
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1.5 px-1">
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-emerald-500" />
                    <span>جاري البحث في فهرس السوق المصري (27,617 دواء)...</span>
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
                      روشتات العيادة ({searchResults.rxs.length})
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

                {searchResults.qa.length > 0 && (
                  <div className="space-y-1">
                    <div className="text-[10px] font-bold text-teal-700 dark:text-teal-300">
                      إجاباتك الطبية السابقة ({searchResults.qa.length})
                    </div>
                    {searchResults.qa.map((qa) => (
                      <button
                        key={qa.id}
                        type="button"
                        onClick={() => {
                          setGlobalSearch('');
                          setAskMode('qa');
                          setActiveQa(qa);
                          setActiveTool('gemini');
                        }}
                        className="w-full text-right rounded-xl bg-white/90 dark:bg-slate-800/80 px-3 py-2 text-xs font-bold text-slate-900 dark:text-white block truncate"
                      >
                        {qa.title}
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

                <div className="space-y-1.5 pt-0.5">
                  <button
                    type="button"
                    data-sound="soft-tap"
                    onClick={() => {
                      const q = globalSearch.trim();
                      setGlobalSearch('');
                      setAskMode('qa');
                      setActiveTool('gemini');
                      setQuery(q);
                      runGeneralQa(q);
                    }}
                    className="w-full py-2.5 rounded-full bg-gradient-to-l from-cyan-600 to-sky-600 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm active:scale-[0.98] transition"
                  >
                    <MessageCircleQuestion className="w-3.5 h-3.5 shrink-0" />
                    <span>اسألني عن «{globalSearch.trim()}» (سيتوفر قريباً)</span>
                  </button>

                  <button
                    type="button"
                    data-sound="soft-tap"
                    onClick={() => {
                      const q = globalSearch.trim();
                      setGlobalSearch('');
                      setAskMode('deck');
                      setActiveTool('gemini');
                      setQuery(q);
                      runDeckQuery(q);
                    }}
                    className="w-full py-2.5 ios-btn-subtle text-[11px] font-bold flex items-center justify-center gap-1.5"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-violet-500 shrink-0" />
                    <span>توليد جرعة 5 محطات + اختبار عن «{globalSearch.trim()}»</span>
                  </button>
                </div>
              </div>
            )}
          </section>

          {/* Symmetrical 2x4 Apple Liquid Glass Bento Grid */}
          <section aria-label="أدوات الاستقبال السريرية" className="grid grid-cols-2 gap-3">
            {BENTO_TOOLS.map(({ id, title, subtitle, badge, Icon, iconWrap, badgeCls, cardTint }) => (
              <button
                key={id}
                type="button"
                data-sound="card-nav"
                onClick={() => setActiveTool(id)}
                className={`lg-card-quiet ${cardTint} rounded-[22px] p-4 text-right flex flex-col justify-between gap-3 hover:border-cyan-400/55 active:scale-[0.97] transition min-h-[116px]`}
              >
                <div className="flex items-start justify-between gap-2 w-full">
                  <span
                    className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 border shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] ${iconWrap}`}
                  >
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full tabular-nums ${badgeCls}`}>
                    {badge}
                  </span>
                </div>

                <div>
                  <div className="text-xs font-extrabold text-slate-900 dark:text-white leading-snug">
                    {title}
                  </div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5 leading-4">
                    {subtitle}
                  </div>
                </div>
              </button>
            ))}
          </section>
        </>
      ) : (
        /* Focused Single-Tool View with Sticky Liquid Glass Back Capsule */
        <>
          <div className="sticky top-[74px] z-20 lg-header-pill px-2.5 py-1.5 flex items-center justify-between gap-2">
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

          {activeTool === 'gemini' ? (
            <>
              {/* Ask Me Card (2 Modes: General Medical Q&A vs 5-Station Study Deck) */}
              <section className="ios-card p-5 overflow-visible space-y-3.5">
                <SnowDrift enabled={prefs.snowEnabled} seed={0} />

                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-indigo-500/25 border border-cyan-400/35 flex items-center justify-center text-cyan-700 dark:text-cyan-300 shrink-0">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-base font-bold text-slate-900 dark:text-white">
                        اسألني في أي سؤال طبي
                      </h2>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        إجابات طبية سريعة وحالات استقبال • يُحفظ تلقائياً أوفلاين
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-amber-500/18 text-amber-800 dark:text-amber-200 border border-amber-400/35 shrink-0">
                    سيتوفر قريباً
                  </span>
                </div>

                {/* Official WebGL2 GlassTabs Mode Switcher */}
                {prefs.liquidGlass !== false ? (
                  <GlassTabs
                    aria-label="وضع اسألني"
                    size="md"
                    value={askMode}
                    onValueChange={(next) => {
                      setAskMode(next);
                      setError(null);
                    }}
                    highlightClassName={
                      askMode === 'qa'
                        ? 'bg-cyan-500/22 dark:bg-cyan-500/32 ring-1 ring-inset ring-cyan-500/45'
                        : 'bg-violet-500/22 dark:bg-violet-500/32 ring-1 ring-inset ring-violet-500/45'
                    }
                    className="w-full [&_button]:flex-1"
                    options={[
                      {
                        value: 'qa',
                        label: (
                          <span className={askMode === 'qa' ? 'text-cyan-800 dark:text-cyan-100' : ''}>
                            سؤال طبي عام
                          </span>
                        ),
                      },
                      {
                        value: 'deck',
                        label: (
                          <span className={askMode === 'deck' ? 'text-violet-800 dark:text-violet-100' : ''}>
                            جرعة 5 محطات
                          </span>
                        ),
                      },
                    ]}
                  />
                ) : (
                  <div className="rounded-2xl bg-slate-100/90 dark:bg-slate-900/70 p-1 grid grid-cols-2 gap-1">
                    <button
                      type="button"
                      data-sound="soft-tap"
                      onClick={() => {
                        setAskMode('qa');
                        setError(null);
                      }}
                      className={`py-2 px-2 rounded-xl text-[11px] font-bold transition ${
                        askMode === 'qa'
                          ? 'bg-white dark:bg-slate-800 text-cyan-700 dark:text-cyan-300 shadow-sm'
                          : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      سؤال طبي عام (أي سؤال)
                    </button>
                    <button
                      type="button"
                      data-sound="soft-tap"
                      onClick={() => {
                        setAskMode('deck');
                        setError(null);
                      }}
                      className={`py-2 px-2 rounded-xl text-[11px] font-bold transition ${
                        askMode === 'deck'
                          ? 'bg-white dark:bg-slate-800 text-violet-700 dark:text-violet-300 shadow-sm'
                          : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      جرعة حالة (5 محطات + اختبار)
                    </button>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-3">
                  <div className="relative">
                    <input
                      type="text"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder={
                        askMode === 'qa'
                          ? 'اسأل أي سؤال: يعني إيه antibiotic؟ الفرق بين X و Y؟ قراءة CBC...'
                          : 'اكتب اسم مرض أو حالة استقبال: Hyperkalemia، أزمة ربو، تسمم حمل...'
                      }
                      disabled={loading}
                      className="w-full rounded-2xl bg-slate-50/90 dark:bg-slate-900/75 border border-slate-200 dark:border-slate-700/80 pr-4 pl-12 py-3.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
                    />
                    <button
                      type="submit"
                      disabled={loading || !query.trim()}
                      data-sound="soft-tap"
                      aria-label="إرسال"
                      className="absolute left-1.5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl bg-gradient-to-l from-cyan-600 to-sky-600 text-white flex items-center justify-center disabled:opacity-40 active:scale-95 transition shadow-sm"
                    >
                      {loading ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Send className="w-4 h-4" />
                      )}
                    </button>
                  </div>

                  {/* Quick suggestions per mode */}
                  <div className="flex flex-wrap gap-1.5">
                    {(askMode === 'qa' ? QA_SUGGESTIONS : DECK_SUGGESTIONS).map((s) => (
                      <button
                        key={s}
                        type="button"
                        disabled={loading}
                        data-sound="soft-tap"
                        onClick={() => (askMode === 'qa' ? runGeneralQa(s) : runDeckQuery(s))}
                        className="text-[11px] font-medium px-2.5 py-1.5 rounded-xl bg-slate-100/90 dark:bg-slate-800/80 hover:bg-cyan-500/15 text-slate-700 dark:text-slate-200 border border-slate-200/70 dark:border-slate-700/60 transition active:scale-95 text-right"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </form>

                {loading && (
                  <div className="rounded-2xl bg-cyan-50/90 dark:bg-cyan-950/40 border border-cyan-200/70 dark:border-cyan-800/50 p-3.5 flex items-center gap-3 text-xs text-cyan-900 dark:text-cyan-200">
                    <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                    <span>
                      {askMode === 'qa'
                        ? 'جاري صياغة إجابة طبية شاملة ومباشرة مع أمثلة مصرية...'
                        : 'جاري تجهيز الـ 5 محطات التفاعلية + أسعار الصيدلية + 4 حالات إكلينيكية...'}
                    </span>
                  </div>
                )}

                {cacheNotice && (
                  <div className="rounded-2xl bg-emerald-500/15 border border-emerald-400/30 p-3 text-xs text-emerald-800 dark:text-emerald-200 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{cacheNotice}</span>
                  </div>
                )}

                {error && (
                  <div className="rounded-2xl bg-rose-500/15 border border-rose-400/30 p-3 text-xs text-rose-800 dark:text-rose-200 flex items-start gap-2 leading-6">
                    <WifiOff className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{error}</span>
                  </div>
                )}
              </section>

              {/* General Medical Q&A Live Result Card */}
              {activeQa && askMode === 'qa' && (
                <section className="ios-card p-5 space-y-4 animate-fade-in">
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-1">
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-cyan-500/15 text-cyan-700 dark:text-cyan-300">
                        <MessageCircleQuestion className="w-3 h-3" />
                        <span>إجابة طبية فورية</span>
                      </span>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                        <MedicalText
                          text={activeQa.title}
                          extraGlossary={activeQa.glossary}
                          onSelectTerm={openGlossaryTerm}
                        />
                      </h3>
                    </div>
                  </div>

                  {/* Direct Answer */}
                  <div className="rounded-2xl bg-slate-50/90 dark:bg-slate-800/65 border border-slate-200/75 dark:border-slate-700/60 p-3.5 text-xs text-slate-800 dark:text-slate-100 leading-7">
                    <MedicalText
                      text={activeQa.directAnswer}
                      extraGlossary={activeQa.glossary}
                      onSelectTerm={openGlossaryTerm}
                    />
                  </div>

                  {/* Key Points with expandable Why? */}
                  {activeQa.keyPoints.length > 0 && (
                    <div className="space-y-2">
                      {activeQa.keyPoints.map((kp, idx) => {
                        const whyKey = `${activeQa.id}-${idx}`;
                        const whyOpen = Boolean(expandedQaWhy[whyKey]);
                        return (
                          <div
                            key={whyKey}
                            className="rounded-2xl bg-white/90 dark:bg-slate-900/55 border border-slate-200/70 dark:border-slate-800 p-3 space-y-1"
                          >
                            <div className="text-xs font-bold text-cyan-800 dark:text-cyan-300">
                              <MedicalText
                                text={kp.heading}
                                extraGlossary={activeQa.glossary}
                                onSelectTerm={openGlossaryTerm}
                              />
                            </div>
                            <p className="text-xs text-slate-700 dark:text-slate-200 leading-6">
                              <MedicalText
                                text={kp.detail}
                                extraGlossary={activeQa.glossary}
                                onSelectTerm={openGlossaryTerm}
                              />
                            </p>
                            {kp.whyNote && (
                              <div>
                                <button
                                  type="button"
                                  data-sound="soft-tap"
                                  onClick={() =>
                                    setExpandedQaWhy((p) => ({ ...p, [whyKey]: !p[whyKey] }))
                                  }
                                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-sky-500/10 text-sky-700 dark:text-sky-300 text-[10px] font-bold mt-1"
                                >
                                  <HelpCircle className="w-3 h-3" />
                                  <span>ليه؟</span>
                                  <ChevronDown
                                    className={`w-3 h-3 transition-transform ${
                                      whyOpen ? 'rotate-180' : ''
                                    }`}
                                  />
                                </button>
                                {whyOpen && (
                                  <div className="mt-1.5 rounded-xl bg-sky-50/85 dark:bg-sky-950/35 border border-sky-200/70 dark:border-sky-800/50 p-2.5 text-[11px] text-slate-700 dark:text-slate-200 leading-6">
                                    <MedicalText
                                      text={kp.whyNote}
                                      extraGlossary={activeQa.glossary}
                                      onSelectTerm={openGlossaryTerm}
                                    />
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Egyptian Practical Examples */}
                  {activeQa.egyptianExamples.length > 0 && (
                    <div className="rounded-2xl bg-emerald-500/10 border border-emerald-400/25 p-3.5 space-y-1.5">
                      <div className="text-[11px] font-bold text-emerald-800 dark:text-emerald-200">
                        أمثلة عملية بالأسماء المصرية:
                      </div>
                      <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-200 leading-6">
                        {activeQa.egyptianExamples.map((ex, idx) => (
                          <li key={idx} className="flex items-start gap-1.5">
                            <span className="text-emerald-600 dark:text-emerald-400 font-bold">•</span>
                            <span>
                              <MedicalText
                                text={ex}
                                extraGlossary={activeQa.glossary}
                                onSelectTerm={openGlossaryTerm}
                              />
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Clinical Pearl / Golden Rule */}
                  {activeQa.clinicalPearl && (
                    <div className="rounded-2xl bg-gradient-to-br from-amber-500/15 via-violet-500/10 to-cyan-500/15 border border-amber-400/35 p-3.5 space-y-1">
                      <div className="text-[10px] font-bold text-amber-700 dark:text-amber-300">
                        القاعدة الذهبية في سطر واحد
                      </div>
                      <p className="text-xs font-extrabold text-slate-900 dark:text-white leading-6">
                        <MedicalText
                          text={activeQa.clinicalPearl}
                          extraGlossary={activeQa.glossary}
                          onSelectTerm={openGlossaryTerm}
                        />
                      </p>
                    </div>
                  )}

                  {/* Related Questions */}
                  {activeQa.relatedQuestions.length > 0 && (
                    <div className="space-y-1.5">
                      <div className="text-[10px] font-bold text-slate-500 dark:text-slate-400">
                        أسئلة متابعة مقترحة:
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {activeQa.relatedQuestions.map((rq, idx) => (
                          <button
                            key={idx}
                            type="button"
                            disabled={loading}
                            data-sound="soft-tap"
                            onClick={() => runGeneralQa(rq)}
                            className="text-[11px] font-semibold px-2.5 py-1.5 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-800 dark:text-cyan-200 transition text-right"
                          >
                            {rq}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Convert to 5-Station Study Deck */}
                  {activeQa.canConvertToStudyDeck && (
                    <button
                      type="button"
                      disabled={loading}
                      data-sound="card-nav"
                      onClick={() => {
                        setAskMode('deck');
                        runDeckQuery(activeQa.title);
                      }}
                      className="w-full py-2.5 rounded-xl ios-btn-subtle text-xs font-bold text-violet-700 dark:text-violet-300 border border-violet-400/30"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>حوّل الموضوع لجرعة 5 محطات + اختبار 4 حالات</span>
                    </button>
                  )}
                </section>
              )}

              {/* Saved Q&A History (Offline) */}
              {qaHistory.length > 0 && (
                <div>
                  <div className="flex items-center justify-between gap-2 px-2 mb-2">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500 dark:text-slate-400">
                      <MessageCircleQuestion className="w-3.5 h-3.5 text-teal-500" />
                      <span>سجل أسئلتك الطبية الأخيرة (أوفلاين · {qaHistory.length})</span>
                    </div>
                  </div>
                  <section className="ios-card-quiet p-3.5 divide-y divide-slate-200/70 dark:divide-slate-800/80">
                    {qaHistory.slice(0, 6).map((qa) => (
                      <button
                        key={qa.id}
                        type="button"
                        data-sound="soft-tap"
                        onClick={() => {
                          setAskMode('qa');
                          setActiveQa(qa);
                        }}
                        className="w-full text-right py-2.5 first:pt-1 last:pb-1 flex items-center justify-between gap-2 hover:opacity-85"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                            {qa.title}
                          </div>
                          <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                            {qa.question}
                          </div>
                        </div>
                        <MessageCircleQuestion className="w-4 h-4 text-teal-500 shrink-0" />
                      </button>
                    ))}
                  </section>
                </div>
              )}

              {/* Cached Offline & Saved Topics Library */}
              <div>
                <div className="flex items-center justify-between gap-2 px-2 mb-2">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500 dark:text-slate-400">
                    <Database className="w-3.5 h-3.5 text-cyan-500" />
                    <span>المكتبة المحفوظة أوفلاين ({topics.length})</span>
                  </div>
                </div>

                <section className="ios-card-quiet p-3.5 space-y-3">
                  <div className="relative">
                    <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={filterText}
                      onChange={(e) => setFilterText(e.target.value)}
                      placeholder="ابحث داخل المواضيع المحفوظة..."
                      className="w-full rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800 pr-10 pl-3 py-2 text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
                    />
                  </div>

                  <div className="divide-y divide-slate-200/70 dark:divide-slate-800/80">
                    {filteredTopics.map((topic) => {
                      const rot = ROTATIONS.find((r) => r.id === topic.rotation);
                      const inSrs = srsTopicIds.has(topic.id);
                      return (
                        <button
                          key={topic.id}
                          type="button"
                          data-sound="card-nav"
                          onClick={() => setActiveTopic(topic)}
                          className="w-full text-right py-3 first:pt-1 last:pb-1 flex items-center justify-between gap-3 hover:opacity-90 active:scale-[0.99] transition"
                        >
                          <div className="min-w-0">
                            <div className="text-[10px] font-semibold text-slate-400 flex items-center gap-1.5 mb-0.5">
                              <span className="text-cyan-700 dark:text-cyan-300">
                                {rot?.shortLabel || 'عام'}
                              </span>
                              {inSrs && <span>· في المراجعة</span>}
                            </div>
                            <h4 className="text-sm font-bold text-slate-900 dark:text-white leading-snug truncate">
                              {topic.title}
                            </h4>
                          </div>
                          <BookOpen className="w-4 h-4 text-cyan-600 dark:text-cyan-400 shrink-0" />
                        </button>
                      );
                    })}
                  </div>
                </section>
              </div>
            </>
          ) : (
            <Suspense fallback={<ToolSuspenseFallback />}>
              {activeTool === 'reader' && <LabEcgReaderView />}
              {activeTool === 'osce' && <OsceSimulatorView />}
              {activeTool === 'calculators' && <CalculatorsView />}
              {activeTool === 'rx' && <RxTemplatesView />}
              {activeTool === 'drugs' && <DrugDirectoryView />}
              {activeTool === 'procedures' && <ProceduresLibraryView />}
              {activeTool === 'shiftbag' && <ShiftBagView />}
            </Suspense>
          )}
        </>
      )}

      <Suspense fallback={null}>
        {activeTopic && <TopicStudyModal topic={activeTopic} onClose={() => setActiveTopic(null)} />}
      </Suspense>
    </div>
  );
};
