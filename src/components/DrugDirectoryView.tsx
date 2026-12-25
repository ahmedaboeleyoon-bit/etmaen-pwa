import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Baby,
  Building2,
  ChevronDown,
  Clock,
  Droplets,
  HeartHandshake,
  Pill,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import { EGYPTIAN_DRUG_FORMULARY } from '../data/egyptianDrugFormulary';
import { localizeFormularyEntry } from '../data/egyptianDrugFormularyEn';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../i18n';
import { useDebouncedValue } from '../hooks/useDebouncedValue';
import { normalizeQuery } from '../lib/storage';
import { DrugListSkeleton } from './SkeletonCards';
import type { DrugDosageFormCode, SafetyLevel } from '../types';
import {
  EGYPTIAN_DRUGS_TOTAL_COUNT,
  findMarketDrugByName,
  formatEgpPrice,
  formatStrengthDisplay,
  getCachedEgyptianDrugsIndex,
  getRouteSubtypeLabel,
  getSameActiveCount,
  loadEgyptianDrugsIndex,
  matchCuratedFormularyForMarketDrug,
  searchEgyptianDrugs,
  type EgyptianDrugsIndex,
} from '../lib/egyptianDrugsDb';

type DirectoryTab = 'market' | 'safety';
type SafetyFilterId = 'all' | 'preg_safe' | 'lact_safe' | 'renal_adjust' | 'favorites';
type MarketFilterId =
  | 'all'
  | 'under50'
  | 'form_1'
  | 'form_2'
  | 'form_3'
  | 'form_5'
  | 'form_6'
  | 'favorites';

export interface DrugDirectoryViewProps {
  onBack?: () => void;
}

const RECENT_DRUG_SEARCHES_KEY = 'etmaen_recent_drug_searches_v1';

const QUICK_MARKET_SUGGESTIONS = [
  'Augmentin 1g',
  'Concor 5mg',
  'Clexane 40mg',
  'Cetal',
  'Controloc 40mg',
  'Predsol Forte',
];

const QUICK_SAFETY_SUGGESTIONS = [
  'Augmentin',
  'Clexane',
  'Cefaxone',
  'Plavix',
  'Lasix',
  'Brufen',
];

function loadRecentSearches(): string[] {
  try {
    const raw = window.localStorage.getItem(RECENT_DRUG_SEARCHES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((s): s is string => typeof s === 'string' && s.trim().length > 0).slice(0, 6);
  } catch {
    return [];
  }
}

function saveRecentSearch(term: string): string[] {
  const clean = term.trim();
  if (clean.length < 2) return loadRecentSearches();
  const prev = loadRecentSearches();
  const next = [clean, ...prev.filter((item) => item.toLowerCase() !== clean.toLowerCase())].slice(0, 6);
  try {
    window.localStorage.setItem(RECENT_DRUG_SEARCHES_KEY, JSON.stringify(next));
  } catch {
    // ignore storage errors
  }
  return next;
}

function clearStoredRecentSearches(): void {
  try {
    window.localStorage.removeItem(RECENT_DRUG_SEARCHES_KEY);
  } catch {
    // ignore
  }
}

function safetyPillClass(level: SafetyLevel): string {
  switch (level) {
    case 'safe':
      return 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/20';
    case 'caution':
      return 'bg-amber-500/10 text-amber-800 dark:text-amber-300 border-amber-500/20';
    case 'avoid':
      return 'bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/20';
  }
}

function safetyShortText(level: SafetyLevel, t: (ar: string, en: string) => string): string {
  if (level === 'safe') return t('آمن', 'Safe');
  if (level === 'caution') return t('بحذر', 'Caution');
  return t('ممنوع', 'Avoid');
}

export const DrugDirectoryView: React.FC<DrugDirectoryViewProps> = ({ onBack }) => {
  const {
    openDrugByName,
    openMarketDrugById,
    favorites,
    toggleFavorite,
    drugDirectorySearchPreset,
    clearDrugDirectorySearchPreset,
  } = useApp();
  const { lang, isEn, isAr, dir, t } = useLanguage();

  const [directoryTab, setDirectoryTab] = useState<DirectoryTab>('market');
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebouncedValue(search, 140);
  const [safetyFilter, setSafetyFilter] = useState<SafetyFilterId>('all');
  const [marketFilter, setMarketFilter] = useState<MarketFilterId>('all');
  const [visibleLimit, setVisibleLimit] = useState(30);
  const [recentSearches, setRecentSearches] = useState<string[]>(() => loadRecentSearches());
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const [marketIndex, setMarketIndex] = useState<EgyptianDrugsIndex | null>(() =>
    getCachedEgyptianDrugsIndex()
  );
  const [loadingMarket, setLoadingMarket] = useState(!marketIndex);
  const [marketError, setMarketError] = useState<boolean>(false);

  useEffect(() => {
    if (drugDirectorySearchPreset) {
      setDirectoryTab('market');
      setSearch(drugDirectorySearchPreset);
      clearDrugDirectorySearchPreset();
    }
  }, [drugDirectorySearchPreset, clearDrugDirectorySearchPreset]);

  useEffect(() => {
    if (marketIndex) {
      setLoadingMarket(false);
      return;
    }
    let cancelled = false;
    setLoadingMarket(true);
    loadEgyptianDrugsIndex()
      .then((idx) => {
        if (!cancelled) {
          setMarketIndex(idx);
          setMarketError(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setMarketError(true);
        }
      })
      .finally(() => {
        if (!cancelled) setLoadingMarket(false);
      });
    return () => {
      cancelled = true;
    };
  }, [marketIndex]);

  useEffect(() => {
    setVisibleLimit(30);
  }, [debouncedSearch, marketFilter, directoryTab]);

  // Reset active filter when switching tabs or clearing search
  useEffect(() => {
    if (!search.trim()) {
      if (marketFilter !== 'favorites') setMarketFilter('all');
      if (safetyFilter !== 'favorites') setSafetyFilter('all');
    }
  }, [search]); // eslint-disable-line react-hooks/exhaustive-deps

  const favoriteMarketIds = useMemo(() => {
    const ids = new Set<number>();
    for (const f of favorites.drugs) {
      if (f.startsWith('eg-')) {
        const num = Number(f.slice(3));
        if (Number.isFinite(num) && num > 0) ids.add(num);
      }
    }
    return ids;
  }, [favorites.drugs]);

  const favoriteCuratedCount = useMemo(
    () => EGYPTIAN_DRUG_FORMULARY.filter((d) => favorites.drugs.includes(d.id)).length,
    [favorites.drugs]
  );

  // Strictly search-first: NEVER display drug lists until the doctor types in search (or explicitly opens Favorites)
  const hasActiveSearch = debouncedSearch.trim().length > 0;
  const showingMarketFavorites = directoryTab === 'market' && marketFilter === 'favorites';
  const showingSafetyFavorites = directoryTab === 'safety' && safetyFilter === 'favorites';
  const shouldShowResults =
    hasActiveSearch || showingMarketFavorites || showingSafetyFavorites;

  const marketSearchResult = useMemo(() => {
    if (!marketIndex || (!hasActiveSearch && !showingMarketFavorites)) {
      return { items: [], totalMatched: 0 };
    }

    let formCode: DrugDosageFormCode | 'all' = 'all';
    if (marketFilter.startsWith('form_')) {
      formCode = Number(marketFilter.slice(5)) as DrugDosageFormCode;
    }
    const maxPrice = marketFilter === 'under50' ? 50 : null;
    const onlyIds = marketFilter === 'favorites' ? favoriteMarketIds : undefined;

    return searchEgyptianDrugs(marketIndex, debouncedSearch, {
      formCode,
      maxPrice,
      onlyIds,
      limit: visibleLimit,
      offset: 0,
    });
  }, [
    marketIndex,
    hasActiveSearch,
    showingMarketFavorites,
    debouncedSearch,
    marketFilter,
    favoriteMarketIds,
    visibleLimit,
  ]);

  const curatedMarketHits = useMemo(() => {
    const map = new Map<string, ReturnType<typeof findMarketDrugByName>>();
    if (!marketIndex || directoryTab !== 'safety' || !shouldShowResults) return map;
    for (const drug of EGYPTIAN_DRUG_FORMULARY) {
      map.set(drug.id, findMarketDrugByName(marketIndex, drug.name));
    }
    return map;
  }, [marketIndex, directoryTab, shouldShowResults]);

  const marketRowMeta = useMemo(() => {
    const map = new Map<
      number,
      { altCount: number; hasCuratedSafety: boolean; strengthLabel: string | null }
    >();
    for (const drug of marketSearchResult.items) {
      map.set(drug.id, {
        altCount: marketIndex ? getSameActiveCount(marketIndex, drug) : 0,
        hasCuratedSafety: Boolean(matchCuratedFormularyForMarketDrug(drug)),
        strengthLabel: formatStrengthDisplay(drug.canonicalStrength),
      });
    }
    return map;
  }, [marketSearchResult.items, marketIndex]);

  const filteredCuratedDrugs = useMemo(() => {
    if (!hasActiveSearch && !showingSafetyFavorites) return [];
    const q = debouncedSearch.trim().toLowerCase();
    const qNorm = normalizeQuery(q);
    return EGYPTIAN_DRUG_FORMULARY.filter((drug) => {
      if (safetyFilter === 'preg_safe' && drug.safety.pregnancy.level !== 'safe') return false;
      if (safetyFilter === 'lact_safe' && drug.safety.lactation.level !== 'safe') return false;
      if (safetyFilter === 'renal_adjust' && drug.safety.renal.level === 'safe') return false;
      if (safetyFilter === 'favorites' && !favorites.drugs.includes(drug.id)) return false;

      if (!q) return true;
      const enDrug = localizeFormularyEntry(drug, 'en', drug.id);
      return (
        drug.name.toLowerCase().includes(q) ||
        drug.activeIngredient.toLowerCase().includes(q) ||
        enDrug.activeIngredient.toLowerCase().includes(q) ||
        drug.category.toLowerCase().includes(q) ||
        enDrug.category.toLowerCase().includes(q) ||
        (qNorm.length > 0 && normalizeQuery(drug.category).includes(qNorm)) ||
        (qNorm.length > 0 && normalizeQuery(drug.activeIngredient).includes(qNorm)) ||
        drug.aliases.some((a) => a.toLowerCase().includes(q)) ||
        drug.economicAlternatives.some((e) => e.name.toLowerCase().includes(q))
      );
    });
  }, [hasActiveSearch, showingSafetyFavorites, debouncedSearch, safetyFilter, favorites.drugs]);

  const totalCatalogCount = (marketIndex?.count || EGYPTIAN_DRUGS_TOTAL_COUNT).toLocaleString('en-US');
  const currencyLabel = t('ج.م', 'EGP');
  const BackIcon = isEn ? ArrowLeft : ArrowRight;

  const handleOpenMarketDrug = (drugId: number, queryHint?: string) => {
    if (search.trim().length >= 2) {
      setRecentSearches(saveRecentSearch(search.trim()));
    } else if (queryHint) {
      setRecentSearches(saveRecentSearch(queryHint));
    }
    openMarketDrugById(drugId);
  };

  const handleOpenCuratedDrug = (drugName: string) => {
    if (search.trim().length >= 2) {
      setRecentSearches(saveRecentSearch(search.trim()));
    } else {
      setRecentSearches(saveRecentSearch(drugName));
    }
    openDrugByName(drugName);
  };

  const handleApplySuggestion = (term: string) => {
    setSearch(term);
    searchInputRef.current?.focus();
  };

  const marketFilterPills: Array<{ id: MarketFilterId; label: string }> = [
    { id: 'all', label: t('الكل', 'All') },
    { id: 'under50', label: t('أقل من 50 ج.م', '< 50 EGP') },
    { id: 'form_1', label: t('أقراص / كبسول', 'Tabs / Caps') },
    { id: 'form_2', label: t('شراب', 'Syrup') },
    { id: 'form_3', label: t('حقن / فيال', 'Injections') },
    { id: 'form_5', label: t('موضعي', 'Topical') },
    { id: 'form_6', label: t('نقط / بخاخ', 'Drops / Spray') },
  ];

  const safetyFilterPills: Array<{ id: SafetyFilterId; label: string }> = [
    { id: 'all', label: t('الكل', 'All') },
    { id: 'preg_safe', label: t('آمن بالحمل', 'Pregnancy Safe') },
    { id: 'lact_safe', label: t('آمن بالرضاعة', 'Lactation Safe') },
    { id: 'renal_adjust', label: t('تعديل كلوي', 'Renal Adjust') },
  ];

  const suggestions =
    directoryTab === 'market' ? QUICK_MARKET_SUGGESTIONS : QUICK_SAFETY_SUGGESTIONS;

  return (
    <div dir={dir} className="space-y-4 animate-fade-in pb-4">
      {/* 1. Single Clean Unified Top Navigation Row (Zero floating overlapping bars!) */}
      <div className="flex items-center justify-between gap-2 pt-0.5">
        {onBack ? (
          <button
            type="button"
            data-sound="soft-tap"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 h-9 px-3 rounded-full bg-white/80 dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-700/75 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-800 active:scale-95 transition shrink-0 shadow-[0_2px_8px_-4px_rgba(15,23,42,0.08)]"
          >
            <BackIcon className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" aria-hidden="true" />
            <span>{t('أدواتي', 'Tools')}</span>
          </button>
        ) : (
          <div className="text-sm font-extrabold text-slate-900 dark:text-white">
            {t('دليل الأدوية', 'Drug Directory')}
          </div>
        )}

        {/* Compact Clean Mode Switcher */}
        <div
          role="tablist"
          aria-label={t('نوع البحث الدوائي', 'Drug search mode')}
          className="inline-flex items-center p-0.5 rounded-full bg-slate-200/70 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/70"
        >
          <button
            type="button"
            role="tab"
            aria-selected={directoryTab === 'market'}
            data-sound="soft-tap"
            onClick={() => {
              setDirectoryTab('market');
              setMarketFilter('all');
            }}
            className={`px-3 py-1.5 rounded-full text-[11.5px] font-bold transition-all cursor-pointer ${
              directoryTab === 'market'
                ? 'bg-white dark:bg-slate-900 text-teal-800 dark:text-teal-200 shadow-[0_1px_4px_rgba(15,23,42,0.10)]'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            {t('السوق المصري', 'Egypt Market')}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={directoryTab === 'safety'}
            data-sound="soft-tap"
            onClick={() => {
              setDirectoryTab('safety');
              setSafetyFilter('all');
            }}
            className={`px-3 py-1.5 rounded-full text-[11.5px] font-bold transition-all cursor-pointer ${
              directoryTab === 'safety'
                ? 'bg-white dark:bg-slate-900 text-teal-800 dark:text-teal-200 shadow-[0_1px_4px_rgba(15,23,42,0.10)]'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            {t('أمان الاستقبال', 'ER Safety')}
          </button>
        </div>
      </div>

      {/* 2. Focal Spotlight Search Input */}
      <div className="relative">
        <Search
          className={`w-[18px] h-[18px] text-teal-600 dark:text-teal-400 absolute ${
            isEn ? 'left-4' : 'right-4'
          } top-1/2 -translate-y-1/2 pointer-events-none`}
          aria-hidden="true"
        />
        <input
          ref={searchInputRef}
          type="text"
          inputMode="search"
          enterKeyHint="search"
          autoComplete="off"
          spellCheck={false}
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            if (e.target.value.trim()) {
              if (marketFilter === 'favorites') setMarketFilter('all');
              if (safetyFilter === 'favorites') setSafetyFilter('all');
            }
          }}
          placeholder={
            directoryTab === 'market'
              ? t(
                  'ابحث بالاسم التجاري أو المادة الفعالة...',
                  'Search trade name or active ingredient...'
                )
              : t(
                  'ابحث في أدوية أمان الاستقبال...',
                  'Search ER drug safety formulary...'
                )
          }
          className={`w-full rounded-[20px] bg-white dark:bg-[#111f35] border border-slate-200/90 dark:border-slate-700/80 shadow-[0_6px_22px_-12px_rgba(15,23,42,0.16)] dark:shadow-[0_10px_28px_-14px_rgba(0,0,0,0.55)] ${
            isEn ? 'pl-11 pr-10' : 'pr-11 pl-10'
          } py-3.5 text-[13.5px] font-medium text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-teal-500/70 focus:ring-4 focus:ring-teal-500/12 transition`}
        />
        {search && (
          <button
            type="button"
            data-sound="soft-tap"
            aria-label={t('مسح البحث', 'Clear search')}
            onClick={() => {
              setSearch('');
              searchInputRef.current?.focus();
            }}
            className={`w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-300 flex items-center justify-center absolute ${
              isEn ? 'right-2.5' : 'left-2.5'
            } top-1/2 -translate-y-1/2 transition cursor-pointer`}
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* 3. STRICT SEARCH-FIRST EMPTY STATE (Zero drug cards shown until user types in search!) */}
      {!shouldShowResults ? (
        <section className="rounded-[26px] bg-white/82 dark:bg-[#0f1d33]/80 border border-slate-200/75 dark:border-slate-800/80 px-5 py-7 text-center space-y-5 shadow-[0_10px_30px_-18px_rgba(15,23,42,0.12)]">
          <div className="space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-teal-500/10 dark:bg-teal-400/12 border border-teal-500/20 text-teal-700 dark:text-teal-300 flex items-center justify-center mx-auto">
              {directoryTab === 'market' ? (
                <Pill className="w-5 h-5" aria-hidden="true" />
              ) : (
                <ShieldCheck className="w-5 h-5" aria-hidden="true" />
              )}
            </div>
            <h2 className="text-[15px] font-extrabold text-slate-900 dark:text-white">
              {directoryTab === 'market'
                ? t('دليل الأدوية والبدائل المصرية', 'Egyptian Drug & Alternatives Finder')
                : t('فحص أمان أدوية الاستقبال', 'ER Drug Safety Checker')}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-6 max-w-xs mx-auto">
              {directoryTab === 'market'
                ? t(
                    `اكتب اسم الدواء بالعربي أو الإنجليزي أو المادة الفعالة للبحث الفوري في ${totalCatalogCount} دواء بالأسعار والبدائل بنفس التركيز.`,
                    `Type any trade name or active ingredient to search ${totalCatalogCount} Egyptian market drugs with prices & exact-strength alternatives.`
                  )
                : t(
                    `اكتب اسم الدواء لفحص أمان الحمل والرضاعة والكلى والضغط بسرعة في الاستقبال.`,
                    `Type a drug name to check pregnancy, lactation, renal, and blood pressure safety instantly.`
                  )}
            </p>
          </div>

          {/* Quick Clinical Search Examples */}
          <div className="space-y-2 pt-1">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-400 dark:text-slate-500">
              <Sparkles className="w-3 h-3 text-teal-600 dark:text-teal-400" aria-hidden="true" />
              <span>{t('جرّب البحث السريع:', 'Quick search examples:')}</span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {suggestions.map((item) => (
                <button
                  key={item}
                  type="button"
                  dir="ltr"
                  data-sound="soft-tap"
                  onClick={() => handleApplySuggestion(item)}
                  className="px-3 py-1.5 rounded-full bg-slate-100/90 hover:bg-teal-500/12 dark:bg-slate-800/80 dark:hover:bg-teal-400/15 border border-slate-200/75 dark:border-slate-700/70 text-[11.5px] font-semibold text-slate-700 dark:text-slate-200 hover:text-teal-800 dark:hover:text-teal-200 hover:border-teal-500/30 active:scale-95 transition cursor-pointer"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Recent Searches (only if user has searched before) */}
          {recentSearches.length > 0 && (
            <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 space-y-2">
              <div className="flex items-center justify-between px-1">
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-400 dark:text-slate-500">
                  <Clock className="w-3 h-3" aria-hidden="true" />
                  <span>{t('بحثك الأخير', 'Recent searches')}</span>
                </span>
                <button
                  type="button"
                  data-sound="soft-tap"
                  onClick={() => {
                    clearStoredRecentSearches();
                    setRecentSearches([]);
                  }}
                  className="text-[11px] font-semibold text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition cursor-pointer"
                >
                  {t('مسح', 'Clear')}
                </button>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-1.5">
                {recentSearches.map((term) => (
                  <button
                    key={term}
                    type="button"
                    data-sound="soft-tap"
                    onClick={() => handleApplySuggestion(term)}
                    className="px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700/80 text-[11.5px] font-medium text-slate-600 dark:text-slate-300 hover:border-teal-500/40 active:scale-95 transition cursor-pointer"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Optional Favorites Shortcut (only shown when user has saved favorites) */}
          {((directoryTab === 'market' && favoriteMarketIds.size > 0) ||
            (directoryTab === 'safety' && favoriteCuratedCount > 0)) && (
            <div className="pt-2">
              <button
                type="button"
                data-sound="soft-tap"
                onClick={() => {
                  if (directoryTab === 'market') setMarketFilter('favorites');
                  else setSafetyFilter('favorites');
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-amber-500/10 hover:bg-amber-500/16 border border-amber-500/25 text-xs font-bold text-amber-700 dark:text-amber-300 active:scale-95 transition cursor-pointer"
              >
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" aria-hidden="true" />
                <span>
                  {directoryTab === 'market'
                    ? t(
                        `عرض المفضلة (${favoriteMarketIds.size})`,
                        `View Favorites (${favoriteMarketIds.size})`
                      )
                    : t(
                        `عرض المفضلة (${favoriteCuratedCount})`,
                        `View Favorites (${favoriteCuratedCount})`
                      )}
                </span>
              </button>
            </div>
          )}
        </section>
      ) : directoryTab === 'market' ? (
        /* 4A. MARKET SEARCH RESULTS */
        <div className="space-y-3">
          {/* Compact Filter Rail (only appears while searching or viewing favorites) */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar">
            {showingMarketFavorites && !hasActiveSearch ? (
              <button
                type="button"
                data-sound="soft-tap"
                onClick={() => setMarketFilter('all')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-[11px] font-bold text-amber-800 dark:text-amber-200 cursor-pointer"
              >
                <Star className="w-3 h-3 fill-amber-400" aria-hidden="true" />
                <span>{t('الأدوية المفضلة', 'Favorite Drugs')}</span>
                <X className="w-3 h-3 opacity-70" aria-hidden="true" />
              </button>
            ) : (
              marketFilterPills.map((pill) => (
                <button
                  key={pill.id}
                  type="button"
                  data-sound="soft-tap"
                  onClick={() => setMarketFilter(pill.id)}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-bold shrink-0 transition cursor-pointer ${
                    marketFilter === pill.id
                      ? 'bg-slate-900 text-white dark:bg-teal-500 dark:text-slate-950 shadow-sm'
                      : 'bg-white/85 dark:bg-slate-900/70 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700/60 hover:border-slate-300 dark:hover:border-slate-600'
                  }`}
                >
                  {pill.label}
                </button>
              ))
            )}
          </div>

          {loadingMarket ? (
            <DrugListSkeleton
              label={t(
                `جاري تجهيز فهرس السوق المصري (${totalCatalogCount} دواء)...`,
                `Loading Egyptian Market Index (${totalCatalogCount} drugs)...`
              )}
            />
          ) : marketError ? (
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-amber-300/60 dark:border-amber-500/30 p-5 text-center space-y-2.5 text-xs text-amber-800 dark:text-amber-300">
              <p>
                {t(
                  'تعذر تحميل قاعدة الأدوية الكاملة حالياً. تقدر تستخدم دليل أمان الاستقبال.',
                  'Unable to load the full market database right now. You can still use ER Safety.'
                )}
              </p>
              <button
                type="button"
                onClick={() => setDirectoryTab('safety')}
                className="px-4 py-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 text-xs font-bold cursor-pointer"
              >
                {t('فتح أمان الاستقبال', 'Open ER Safety')}
              </button>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between px-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                <span>
                  {t(
                    `${marketSearchResult.totalMatched.toLocaleString('en-US')} نتيجة مطابقة`,
                    `${marketSearchResult.totalMatched.toLocaleString('en-US')} matching products`
                  )}
                </span>
                <span className="text-[10.5px] text-slate-400 dark:text-slate-500">
                  {t('اضغط أي دواء للبدائل بنفس التركيز', 'Tap any drug for exact-strength alts')}
                </span>
              </div>

              {marketSearchResult.items.length === 0 ? (
                <div className="rounded-2xl bg-white/85 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 p-6 text-center space-y-1.5">
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-200">
                    {t('مفيش أدوية مطابقة للبحث ده', 'No matching drugs found')}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    {t(
                      'جرّب تكتب أول 4 حروف من الاسم التجاري أو المادة الفعالة بدون تركيز.',
                      'Try typing the first 4 letters of the trade name or active ingredient.'
                    )}
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  {marketSearchResult.items.map((drug) => {
                    const favKey = `eg-${drug.id}`;
                    const starred = favorites.drugs.includes(favKey);
                    const meta = marketRowMeta.get(drug.id);
                    const altCount = meta?.altCount || 0;
                    const hasCuratedSafety = meta?.hasCuratedSafety || false;
                    const strengthLabel = meta?.strengthLabel || null;

                    return (
                      <div
                        key={drug.id}
                        className={`drug-row-virtual rounded-2xl bg-white/95 dark:bg-[#111f35] border border-slate-200/80 dark:border-slate-800 hover:border-teal-500/45 dark:hover:border-teal-400/40 shadow-[0_2px_10px_-6px_rgba(15,23,42,0.08)] p-3.5 transition-colors duration-150 space-y-2 ${
                          isEn ? 'text-left' : 'text-right'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2.5">
                          <button
                            type="button"
                            data-sound="term"
                            onClick={() => handleOpenMarketDrug(drug.id, drug.name)}
                            className={`min-w-0 flex-1 ${
                              isEn ? 'text-left' : 'text-right'
                            } space-y-0.5 cursor-pointer`}
                          >
                            <div
                              dir="ltr"
                              style={{ unicodeBidi: 'isolate' }}
                              className="text-[14px] font-bold text-slate-900 dark:text-white leading-snug"
                            >
                              {drug.name}
                            </div>

                            {isAr && drug.arabic && (
                              <p className="text-[12px] text-slate-600 dark:text-slate-300 truncate">
                                {drug.arabic}
                              </p>
                            )}

                            {drug.active && (
                              <p
                                dir="ltr"
                                style={{ unicodeBidi: 'isolate' }}
                                className="text-[11.5px] font-medium text-teal-700 dark:text-teal-300 truncate pt-0.5"
                              >
                                {drug.active}
                              </p>
                            )}
                          </button>

                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              data-sound="term"
                              onClick={() => handleOpenMarketDrug(drug.id, drug.name)}
                              className="cursor-pointer"
                            >
                              {drug.price > 0 ? (
                                <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white text-[12px] font-extrabold tabular-nums">
                                  {formatEgpPrice(drug.price, lang)} {currencyLabel}
                                </span>
                              ) : (
                                <span className="inline-flex items-center px-2 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 text-[10.5px] font-semibold">
                                  {t('غير مسعّر', 'Unpriced')}
                                </span>
                              )}
                            </button>

                            <button
                              type="button"
                              data-sound="soft-tap"
                              aria-label={
                                starred
                                  ? t('إزالة من المفضلة', 'Remove from favorites')
                                  : t('إضافة للمفضلة', 'Add to favorites')
                              }
                              onClick={() => toggleFavorite('drugs', favKey)}
                              className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition active:scale-90 cursor-pointer ${
                                starred
                                  ? 'bg-amber-400/15 text-amber-500'
                                  : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-amber-500'
                              }`}
                            >
                              <Star className={`w-4 h-4 ${starred ? 'fill-amber-400' : ''}`} aria-hidden="true" />
                            </button>
                          </div>
                        </div>

                        {/* Calm Metadata Strip (Monochrome neutral — zero rainbow pills) */}
                        <button
                          type="button"
                          data-sound="term"
                          onClick={() => handleOpenMarketDrug(drug.id, drug.name)}
                          className={`w-full pt-2 border-t border-slate-100 dark:border-slate-800/80 flex items-center gap-x-2.5 gap-y-1 flex-wrap text-[11px] text-slate-500 dark:text-slate-400 ${
                            isEn ? 'text-left' : 'text-right'
                          } cursor-pointer`}
                        >
                          {strengthLabel && (
                            <span
                              dir="ltr"
                              style={{ unicodeBidi: 'isolate' }}
                              className="font-bold text-slate-700 dark:text-slate-200 tabular-nums"
                            >
                              {strengthLabel}
                            </span>
                          )}
                          <span>{getRouteSubtypeLabel(drug.routeSubtype, lang)}</span>
                          {altCount > 0 && (
                            <span className="font-semibold text-teal-700 dark:text-teal-300">
                              ·{' '}
                              {t(
                                `${altCount} بديل بنفس التركيز`,
                                `${altCount} exact ${altCount === 1 ? 'alt' : 'alts'}`
                              )}
                            </span>
                          )}
                          {hasCuratedSafety && (
                            <span className="inline-flex items-center gap-1 font-semibold text-slate-700 dark:text-slate-200">
                              · <ShieldCheck className="w-3 h-3 text-teal-600 dark:text-teal-400" />
                              <span>{t('أمان موثق', 'Safety')}</span>
                            </span>
                          )}
                          {drug.company && (
                            <span
                              dir="ltr"
                              style={{ unicodeBidi: 'isolate' }}
                              className="inline-flex items-center gap-1 text-slate-400 dark:text-slate-500 truncate max-w-[130px]"
                            >
                              <Building2 className="w-3 h-3 shrink-0" aria-hidden="true" />
                              <span className="truncate">{drug.company}</span>
                            </span>
                          )}
                        </button>
                      </div>
                    );
                  })}

                  {marketSearchResult.items.length < marketSearchResult.totalMatched && (
                    <button
                      type="button"
                      data-sound="soft-tap"
                      onClick={() => setVisibleLimit((prev) => prev + 30)}
                      className="w-full py-3 rounded-2xl bg-white/90 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 hover:border-teal-500/40 flex items-center justify-center gap-1.5 transition cursor-pointer"
                    >
                      <ChevronDown className="w-4 h-4" aria-hidden="true" />
                      <span>
                        {t(
                          `عرض المزيد (${Math.min(30, marketSearchResult.totalMatched - visibleLimit)} دواء إضافي)`,
                          `Load more (${Math.min(30, marketSearchResult.totalMatched - visibleLimit)} more)`
                        )}
                      </span>
                    </button>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      ) : (
        /* 4B. CURATED ER SAFETY SEARCH RESULTS */
        <div className="space-y-3">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar">
            {showingSafetyFavorites && !hasActiveSearch ? (
              <button
                type="button"
                data-sound="soft-tap"
                onClick={() => setSafetyFilter('all')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-[11px] font-bold text-amber-800 dark:text-amber-200 cursor-pointer"
              >
                <Star className="w-3 h-3 fill-amber-400" aria-hidden="true" />
                <span>{t('المفضلة', 'Favorites')}</span>
                <X className="w-3 h-3 opacity-70" aria-hidden="true" />
              </button>
            ) : (
              safetyFilterPills.map((pill) => (
                <button
                  key={pill.id}
                  type="button"
                  data-sound="soft-tap"
                  onClick={() => setSafetyFilter(pill.id)}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-bold shrink-0 transition cursor-pointer ${
                    safetyFilter === pill.id
                      ? 'bg-slate-900 text-white dark:bg-teal-500 dark:text-slate-950 shadow-sm'
                      : 'bg-white/85 dark:bg-slate-900/70 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700/60'
                  }`}
                >
                  {pill.label}
                </button>
              ))
            )}
          </div>

          {filteredCuratedDrugs.length === 0 ? (
            <div className="rounded-2xl bg-white/85 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 p-6 text-center text-xs text-slate-500 dark:text-slate-400">
              {t(
                'مفيش أدوية مطابقة في دليل أمان الاستقبال. جرّب البحث في «السوق المصري».',
                'No curated ER drugs match your search. Try switching to Egypt Market.'
              )}
            </div>
          ) : (
            <div className="space-y-2.5">
              {filteredCuratedDrugs.map((rawDrug) => {
                const drug = localizeFormularyEntry(rawDrug, lang, rawDrug.id);
                const starred = favorites.drugs.includes(drug.id);
                const marketHit = curatedMarketHits.get(drug.id) ?? null;
                const exactAltsCount =
                  marketHit && marketIndex ? getSameActiveCount(marketIndex, marketHit) : 0;

                return (
                  <div
                    key={drug.id}
                    className={`rounded-2xl bg-white/95 dark:bg-[#111f35] border border-slate-200/80 dark:border-slate-800 hover:border-teal-500/45 shadow-[0_2px_10px_-6px_rgba(15,23,42,0.08)] p-3.5 transition space-y-2.5 ${
                      isEn ? 'text-left' : 'text-right'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <button
                        type="button"
                        data-sound="term"
                        onClick={() => handleOpenCuratedDrug(drug.name)}
                        className={`flex items-center gap-2.5 min-w-0 flex-1 ${
                          isEn ? 'text-left' : 'text-right'
                        } cursor-pointer`}
                      >
                        <span className="w-9 h-9 rounded-xl bg-teal-500/10 text-teal-700 dark:text-teal-300 flex items-center justify-center shrink-0">
                          <Pill className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span
                              dir="ltr"
                              style={{ unicodeBidi: 'isolate' }}
                              className="text-sm font-bold text-slate-900 dark:text-white"
                            >
                              {drug.name}
                            </span>
                            {marketHit && marketHit.price > 0 && (
                              <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 tabular-nums">
                                {formatEgpPrice(marketHit.price, lang)} {currencyLabel}
                              </span>
                            )}
                            {exactAltsCount > 0 && (
                              <span className="text-[10.5px] font-semibold text-teal-700 dark:text-teal-300">
                                ·{' '}
                                {t(
                                  `${exactAltsCount} بديل بنفس التركيز`,
                                  `${exactAltsCount} exact ${exactAltsCount === 1 ? 'alt' : 'alts'}`
                                )}
                              </span>
                            )}
                          </div>
                          <p className="text-[11.5px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                            {drug.activeIngredient}
                          </p>
                        </div>
                      </button>

                      <button
                        type="button"
                        data-sound="soft-tap"
                        aria-label={
                          starred
                            ? t('إزالة من المفضلة', 'Remove from favorites')
                            : t('إضافة للمفضلة', 'Add to favorites')
                        }
                        onClick={() => toggleFavorite('drugs', drug.id)}
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition active:scale-90 cursor-pointer ${
                          starred
                            ? 'bg-amber-400/15 text-amber-500'
                            : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-amber-500'
                        }`}
                      >
                        <Star className={`w-4 h-4 ${starred ? 'fill-amber-400' : ''}`} aria-hidden="true" />
                      </button>
                    </div>

                    {/* 4 Compact Safety Badges */}
                    <button
                      type="button"
                      data-sound="term"
                      onClick={() => handleOpenCuratedDrug(drug.name)}
                      className="w-full grid grid-cols-4 gap-1.5 text-[10px] cursor-pointer"
                    >
                      <div
                        className={`rounded-lg border px-1.5 py-1 flex items-center justify-center gap-1 font-bold ${safetyPillClass(
                          drug.safety.pregnancy.level
                        )}`}
                      >
                        <Baby className="w-3 h-3 shrink-0" aria-hidden="true" />
                        <span className="truncate">
                          {t('حمل:', 'Preg:')} {safetyShortText(drug.safety.pregnancy.level, t)}
                        </span>
                      </div>
                      <div
                        className={`rounded-lg border px-1.5 py-1 flex items-center justify-center gap-1 font-bold ${safetyPillClass(
                          drug.safety.lactation.level
                        )}`}
                      >
                        <HeartHandshake className="w-3 h-3 shrink-0" aria-hidden="true" />
                        <span className="truncate">
                          {t('رضاعة:', 'Lact:')} {safetyShortText(drug.safety.lactation.level, t)}
                        </span>
                      </div>
                      <div
                        className={`rounded-lg border px-1.5 py-1 flex items-center justify-center gap-1 font-bold ${safetyPillClass(
                          drug.safety.renal.level
                        )}`}
                      >
                        <Droplets className="w-3 h-3 shrink-0" aria-hidden="true" />
                        <span className="truncate">
                          {t('كلى:', 'Renal:')} {safetyShortText(drug.safety.renal.level, t)}
                        </span>
                      </div>
                      <div
                        className={`rounded-lg border px-1.5 py-1 flex items-center justify-center gap-1 font-bold ${safetyPillClass(
                          drug.safety.hypertension.level
                        )}`}
                      >
                        <Activity className="w-3 h-3 shrink-0" aria-hidden="true" />
                        <span className="truncate">
                          {t('ضغط:', 'HTN:')} {safetyShortText(drug.safety.hypertension.level, t)}
                        </span>
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
