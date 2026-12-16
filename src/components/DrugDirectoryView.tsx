import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  Baby,
  Building2,
  ChevronDown,
  Coins,
  Droplets,
  HeartHandshake,
  Loader2,
  Pill,
  Search,
  ShieldCheck,
  Star,
  X,
} from 'lucide-react';
import { EGYPTIAN_DRUG_FORMULARY } from '../data/egyptianDrugFormulary';
import { useApp } from '../context/AppContext';
import { useDebouncedValue } from '../hooks/useDebouncedValue';
import { normalizeQuery } from '../lib/storage';
import { GlassTabs } from '@/components/liquid-glass';
import type { DrugDosageFormCode, SafetyLevel } from '../types';
import {
  EGYPTIAN_DRUGS_TOTAL_COUNT,
  findMarketDrugByName,
  formatEgpPrice,
  getCachedEgyptianDrugsIndex,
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

function safetyPillClass(level: SafetyLevel): string {
  switch (level) {
    case 'safe':
      return 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-400/30';
    case 'caution':
      return 'bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-400/30';
    case 'avoid':
      return 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-400/30';
  }
}

function safetyShortText(level: SafetyLevel): string {
  if (level === 'safe') return 'آمن';
  if (level === 'caution') return 'بحذر';
  return 'ممنوع';
}

export const DrugDirectoryView: React.FC = () => {
  const {
    prefs,
    openDrugByName,
    openMarketDrugById,
    favorites,
    toggleFavorite,
    drugDirectorySearchPreset,
    clearDrugDirectorySearchPreset,
  } = useApp();
  const liquidEnabled = prefs.liquidGlass !== false;

  const [directoryTab, setDirectoryTab] = useState<DirectoryTab>('market');
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebouncedValue(search, 150);
  const [safetyFilter, setSafetyFilter] = useState<SafetyFilterId>('all');
  const [marketFilter, setMarketFilter] = useState<MarketFilterId>('all');
  const [visibleLimit, setVisibleLimit] = useState(30);

  const [marketIndex, setMarketIndex] = useState<EgyptianDrugsIndex | null>(() =>
    getCachedEgyptianDrugsIndex()
  );
  const [loadingMarket, setLoadingMarket] = useState(!marketIndex);
  const [marketError, setMarketError] = useState<string | null>(null);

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
          setMarketError(null);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setMarketError('تعذر تحميل قاعدة الأدوية الكاملة حالياً. يمكنك استخدام دليل الأمان السريع.');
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

  const marketSearchResult = useMemo(() => {
    if (!marketIndex) return { items: [], totalMatched: 0 };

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
  }, [marketIndex, debouncedSearch, marketFilter, favoriteMarketIds, visibleLimit]);

  // Precompute market matches for all curated ER drugs ONCE when marketIndex loads (eliminates 1.19M iterations/render!)
  const curatedMarketHits = useMemo(() => {
    const map = new Map<string, ReturnType<typeof findMarketDrugByName>>();
    if (!marketIndex) return map;
    for (const drug of EGYPTIAN_DRUG_FORMULARY) {
      map.set(drug.id, findMarketDrugByName(marketIndex, drug.name));
    }
    return map;
  }, [marketIndex]);

  const marketRowMeta = useMemo(() => {
    const map = new Map<number, { altCount: number; hasCuratedSafety: boolean }>();
    for (const drug of marketSearchResult.items) {
      map.set(drug.id, {
        altCount: marketIndex ? getSameActiveCount(marketIndex, drug) : 0,
        hasCuratedSafety: Boolean(matchCuratedFormularyForMarketDrug(drug)),
      });
    }
    return map;
  }, [marketSearchResult.items, marketIndex]);

  const filteredCuratedDrugs = useMemo(() => {
    const q = debouncedSearch.trim().toLowerCase();
    const qNorm = normalizeQuery(q);
    return EGYPTIAN_DRUG_FORMULARY.filter((drug) => {
      if (safetyFilter === 'preg_safe' && drug.safety.pregnancy.level !== 'safe') return false;
      if (safetyFilter === 'lact_safe' && drug.safety.lactation.level !== 'safe') return false;
      if (safetyFilter === 'renal_adjust' && drug.safety.renal.level === 'safe') return false;
      if (safetyFilter === 'favorites' && !favorites.drugs.includes(drug.id)) return false;

      if (!q) return true;
      return (
        drug.name.toLowerCase().includes(q) ||
        drug.activeIngredient.toLowerCase().includes(q) ||
        drug.category.toLowerCase().includes(q) ||
        (qNorm.length > 0 && normalizeQuery(drug.category).includes(qNorm)) ||
        (qNorm.length > 0 && normalizeQuery(drug.activeIngredient).includes(qNorm)) ||
        drug.aliases.some((a) => a.toLowerCase().includes(q)) ||
        drug.economicAlternatives.some((e) => e.name.toLowerCase().includes(q))
      );
    });
  }, [debouncedSearch, safetyFilter, favorites.drugs]);

  const totalCatalogCount = (marketIndex?.count || EGYPTIAN_DRUGS_TOTAL_COUNT).toLocaleString('en-US');

  const marketFilterPills: Array<{ id: MarketFilterId; label: string }> = [
    { id: 'all', label: 'الكل' },
    { id: 'under50', label: 'أقل من 50 ج.م' },
    { id: 'form_1', label: 'أقراص / كبسول' },
    { id: 'form_2', label: 'شراب' },
    { id: 'form_3', label: 'حقن / فيال' },
    { id: 'form_5', label: 'كريم / موضعي' },
    { id: 'form_6', label: 'نقط / بخاخ' },
    { id: 'favorites', label: `المفضلة ★ (${favoriteMarketIds.size})` },
  ];

  const safetyFilterPills: Array<{ id: SafetyFilterId; label: string }> = [
    { id: 'all', label: `الكل (${EGYPTIAN_DRUG_FORMULARY.length})` },
    { id: 'preg_safe', label: 'آمن بالحمل' },
    { id: 'lact_safe', label: 'آمن بالرضاعة' },
    { id: 'renal_adjust', label: 'تعديل كلوي' },
    { id: 'favorites', label: 'المفضلة ★' },
  ];

  return (
    <div className="space-y-3.5 animate-fade-in">
      {/* Header Banner */}
      <div className="rounded-2xl bg-emerald-500/10 border border-emerald-400/25 px-3.5 py-2.5 flex items-center justify-between text-xs">
        <span className="font-bold text-emerald-800 dark:text-emerald-200 flex items-center gap-1.5">
          <Coins className="w-4 h-4 text-emerald-500 shrink-0" />
          <span>دليل أدوية مصر بالأسعار والأمان ({totalCatalogCount})</span>
        </span>
        <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
          أوفلاين ✓
        </span>
      </div>

      {/* 2-Tab Official WebGL2 GlassTabs Toggle */}
      {liquidEnabled ? (
        <GlassTabs
          aria-label="نوع دليل الأدوية"
          size="md"
          value={directoryTab}
          onValueChange={setDirectoryTab}
          highlightClassName={
            directoryTab === 'market'
              ? 'bg-emerald-500/20 dark:bg-emerald-500/30 ring-1 ring-inset ring-emerald-500/45'
              : 'bg-cyan-500/20 dark:bg-cyan-500/30 ring-1 ring-inset ring-cyan-500/45'
          }
          className="w-full [&_button]:flex-1"
          options={[
            {
              value: 'market',
              label: (
                <span className={directoryTab === 'market' ? 'text-emerald-800 dark:text-emerald-100' : ''}>
                  السوق المصري ({totalCatalogCount})
                </span>
              ),
              icon: <Coins className="text-emerald-600 dark:text-emerald-300" aria-hidden="true" />,
            },
            {
              value: 'safety',
              label: (
                <span className={directoryTab === 'safety' ? 'text-cyan-800 dark:text-cyan-100' : ''}>
                  أمان الاستقبال ({EGYPTIAN_DRUG_FORMULARY.length})
                </span>
              ),
              icon: <ShieldCheck className="text-cyan-600 dark:text-cyan-300" aria-hidden="true" />,
            },
          ]}
        />
      ) : (
        <div className="lg-segmented grid grid-cols-2 gap-1.5">
          <button
            type="button"
            data-sound="soft-tap"
            onClick={() => setDirectoryTab('market')}
            className={`py-2.5 px-2.5 rounded-2xl text-xs font-bold transition flex items-center justify-center gap-1.5 ${
              directoryTab === 'market'
                ? 'bg-white dark:bg-slate-800 text-emerald-700 dark:text-emerald-300 shadow-sm'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <Coins className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="tabular-nums">السوق المصري ({totalCatalogCount})</span>
          </button>

          <button
            type="button"
            data-sound="soft-tap"
            onClick={() => setDirectoryTab('safety')}
            className={`py-2.5 px-2.5 rounded-2xl text-xs font-bold transition flex items-center justify-center gap-1.5 ${
              directoryTab === 'safety'
                ? 'bg-white dark:bg-slate-800 text-cyan-700 dark:text-cyan-300 shadow-sm'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="tabular-nums">أمان الاستقبال ({EGYPTIAN_DRUG_FORMULARY.length})</span>
          </button>
        </div>
      )}

      {/* Search Bar */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={
            directoryTab === 'market'
              ? 'ابحث بالاسم التجاري عربي/إنجليزي أو المادة الفعالة (مثلاً: Concor، اوجمنتين)...'
              : 'ابحث في أدوية أمان الاستقبال (مثلاً: Plavix، Xone، Clexane)...'
          }
          className="w-full rounded-2xl bg-white/85 dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-700/70 pr-10 pl-9 py-3 text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
        />
        {search && (
          <button
            type="button"
            aria-label="مسح البحث"
            onClick={() => setSearch('')}
            className="w-6 h-6 rounded-full bg-slate-200/80 dark:bg-slate-800 text-slate-500 flex items-center justify-center absolute left-2.5 top-1/2 -translate-y-1/2"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {directoryTab === 'market' ? (
        <>
          {/* Filter Pills */}
          <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {marketFilterPills.map((pill) => (
              <button
                key={pill.id}
                type="button"
                data-sound="soft-tap"
                onClick={() => setMarketFilter(pill.id)}
                className={`px-3 py-1.5 rounded-full text-[11px] font-bold shrink-0 transition ${
                  marketFilter === pill.id
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-white/75 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300 border border-slate-200/70 dark:border-slate-700/50'
                }`}
              >
                {pill.label}
              </button>
            ))}
          </div>

          {loadingMarket ? (
            <div className="ios-card-quiet p-6 text-center space-y-2.5">
              <Loader2 className="w-6 h-6 text-emerald-500 animate-spin mx-auto" />
              <div className="text-xs font-bold text-slate-700 dark:text-slate-200">
                جاري تجهيز فهرس السوق المصري ({totalCatalogCount} دواء)...
              </div>
              <div className="text-[11px] text-slate-400">
                يُحفظ بعدها للعمل أوفلاين بالكامل داخل جهازك
              </div>
            </div>
          ) : marketError ? (
            <div className="ios-card-quiet p-5 text-center space-y-2 text-xs text-amber-700 dark:text-amber-300">
              <p>{marketError}</p>
              <button
                type="button"
                onClick={() => setDirectoryTab('safety')}
                className="ios-btn-subtle px-4 py-2 text-xs font-bold"
              >
                فتح دليل أمان الاستقبال ({EGYPTIAN_DRUG_FORMULARY.length})
              </button>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between px-1 text-[11px] text-slate-500 dark:text-slate-400">
                <span>
                  عرض {marketSearchResult.items.length} من أصل{' '}
                  {marketSearchResult.totalMatched.toLocaleString('en-US')} دواء
                </span>
                {marketFilter === 'all' && !debouncedSearch.trim() && (
                  <span className="text-[10px] text-emerald-600 dark:text-emerald-300 font-semibold">
                    مرتبة من الأوفر سعراً
                  </span>
                )}
              </div>

              {marketSearchResult.items.length === 0 ? (
                <div className="ios-card-quiet p-6 text-center text-xs text-slate-500 dark:text-slate-400">
                  لا توجد أدوية مطابقة لهذا البحث أو الفلتر في قاعدة السوق المصري.
                </div>
              ) : (
                <div className="space-y-2.5">
                  {marketSearchResult.items.map((drug) => {
                    const favKey = `eg-${drug.id}`;
                    const starred = favorites.drugs.includes(favKey);
                    const meta = marketRowMeta.get(drug.id);
                    const altCount = meta?.altCount || 0;
                    const hasCuratedSafety = meta?.hasCuratedSafety || false;
                    return (
                      <div
                        key={drug.id}
                        className="drug-row-virtual w-full text-right ios-card-quiet p-3.5 hover:border-emerald-400/50 transition-[transform,opacity] duration-150 ease-out space-y-2"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <button
                            type="button"
                            data-sound="term"
                            onClick={() => openMarketDrugById(drug.id)}
                            className="min-w-0 flex-1 text-right space-y-0.5 cursor-pointer"
                          >
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span
                                dir="ltr"
                                style={{ unicodeBidi: 'isolate' }}
                                className="text-sm font-bold text-slate-900 dark:text-white leading-snug"
                              >
                                {drug.name}
                              </span>
                            </div>

                            {drug.arabic && (
                              <p className="text-xs font-medium text-slate-700 dark:text-slate-200 truncate">
                                {drug.arabic}
                              </p>
                            )}

                            {drug.active && (
                              <p
                                dir="ltr"
                                style={{ unicodeBidi: 'isolate' }}
                                className="text-[11px] font-medium text-emerald-700 dark:text-emerald-300 truncate"
                              >
                                {drug.active}
                              </p>
                            )}
                          </button>

                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              data-sound="term"
                              onClick={() => openMarketDrugById(drug.id)}
                              className="text-left cursor-pointer"
                            >
                              {drug.price > 0 ? (
                                <span className="inline-block px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-400/30 text-xs font-extrabold tabular-nums">
                                  {formatEgpPrice(drug.price)} ج.م
                                </span>
                              ) : (
                                <span className="inline-block px-2.5 py-1 rounded-full bg-slate-200/80 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-[10px] font-semibold">
                                  غير مسعّر
                                </span>
                              )}
                            </button>

                            <button
                              type="button"
                              data-sound="soft-tap"
                              aria-label={starred ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
                              onClick={() => toggleFavorite('drugs', favKey)}
                              className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition active:scale-90 ${
                                starred
                                  ? 'bg-amber-400/20 text-amber-500'
                                  : 'bg-slate-100/80 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400 hover:text-amber-500'
                              }`}
                            >
                              <Star className={`w-4 h-4 ${starred ? 'fill-amber-400' : ''}`} aria-hidden="true" />
                            </button>
                          </div>
                        </div>

                        <button
                          type="button"
                          data-sound="term"
                          onClick={() => openMarketDrugById(drug.id)}
                          className="w-full flex items-center gap-1.5 flex-wrap text-[10px] text-right cursor-pointer"
                        >
                          <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-semibold">
                            {drug.formLabel}
                          </span>
                          {altCount > 0 && (
                            <span className="px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-800 dark:text-amber-300 font-bold">
                              {altCount} بديل بنفس المادة
                            </span>
                          )}
                          {hasCuratedSafety && (
                            <span className="px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 font-bold inline-flex items-center gap-0.5">
                              <ShieldCheck className="w-3 h-3" />
                              <span>أمان موثق</span>
                            </span>
                          )}
                          {drug.company && (
                            <span
                              dir="ltr"
                              style={{ unicodeBidi: 'isolate' }}
                              className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-400 truncate max-w-[140px]"
                            >
                              <Building2 className="w-3 h-3 shrink-0" />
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
                      className="w-full py-3 rounded-2xl ios-btn-subtle text-xs font-bold flex items-center justify-center gap-1.5"
                    >
                      <ChevronDown className="w-4 h-4" />
                      <span>
                        عرض المزيد ({Math.min(30, marketSearchResult.totalMatched - visibleLimit)} دواء إضافي)
                      </span>
                    </button>
                  )}
                </div>
              )}
            </>
          )}
        </>
      ) : (
        <>
          {/* Curated ER Safety Filter Pills */}
          <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {safetyFilterPills.map((pill) => (
              <button
                key={pill.id}
                type="button"
                data-sound="soft-tap"
                onClick={() => setSafetyFilter(pill.id)}
                className={`px-3 py-1.5 rounded-full text-[11px] font-bold shrink-0 transition ${
                  safetyFilter === pill.id
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-white/75 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300 border border-slate-200/70 dark:border-slate-700/50'
                }`}
              >
                {pill.label}
              </button>
            ))}
          </div>

          {filteredCuratedDrugs.length === 0 ? (
            <div className="ios-card-quiet p-6 text-center text-xs text-slate-500 dark:text-slate-400">
              لا توجد أدوية مطابقة لهذا البحث أو الفلتر.
            </div>
          ) : (
            <div className="space-y-2.5">
              {filteredCuratedDrugs.map((drug) => {
                const starred = favorites.drugs.includes(drug.id);
                const marketHit = curatedMarketHits.get(drug.id) ?? null;
                return (
                  <div
                    key={drug.id}
                    className="w-full text-right ios-card-quiet p-3.5 hover:border-emerald-400/50 transition space-y-2.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <button
                        type="button"
                        data-sound="term"
                        onClick={() => openDrugByName(drug.name)}
                        className="flex items-center gap-2.5 min-w-0 flex-1 text-right cursor-pointer"
                      >
                        <span className="w-9 h-9 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 flex items-center justify-center shrink-0">
                          <Pill className="w-4 h-4" />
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
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                                {formatEgpPrice(marketHit.price)} ج.م
                              </span>
                            )}
                            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-200/80 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                              {drug.economicAlternatives.length} بديل
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-600 dark:text-slate-400 truncate mt-0.5">
                            {drug.activeIngredient}
                          </p>
                        </div>
                      </button>

                      <button
                        type="button"
                        data-sound="soft-tap"
                        aria-label={starred ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
                        onClick={() => toggleFavorite('drugs', drug.id)}
                        className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition active:scale-90 ${
                          starred
                            ? 'bg-amber-400/20 text-amber-500'
                            : 'bg-slate-100/80 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400 hover:text-amber-500'
                        }`}
                      >
                        <Star className={`w-4 h-4 ${starred ? 'fill-amber-400' : ''}`} aria-hidden="true" />
                      </button>
                    </div>

                    {/* 4 Compact Safety Badges */}
                    <button
                      type="button"
                      data-sound="term"
                      onClick={() => openDrugByName(drug.name)}
                      className="w-full grid grid-cols-4 gap-1.5 text-[10px] cursor-pointer"
                    >
                      <div
                        className={`rounded-lg border px-1.5 py-1 flex items-center justify-center gap-1 font-bold ${safetyPillClass(
                          drug.safety.pregnancy.level
                        )}`}
                      >
                        <Baby className="w-3 h-3 shrink-0" />
                        <span>حمل: {safetyShortText(drug.safety.pregnancy.level)}</span>
                      </div>
                      <div
                        className={`rounded-lg border px-1.5 py-1 flex items-center justify-center gap-1 font-bold ${safetyPillClass(
                          drug.safety.lactation.level
                        )}`}
                      >
                        <HeartHandshake className="w-3 h-3 shrink-0" />
                        <span>رضاعة: {safetyShortText(drug.safety.lactation.level)}</span>
                      </div>
                      <div
                        className={`rounded-lg border px-1.5 py-1 flex items-center justify-center gap-1 font-bold ${safetyPillClass(
                          drug.safety.renal.level
                        )}`}
                      >
                        <Droplets className="w-3 h-3 shrink-0" />
                        <span>كلى: {safetyShortText(drug.safety.renal.level)}</span>
                      </div>
                      <div
                        className={`rounded-lg border px-1.5 py-1 flex items-center justify-center gap-1 font-bold ${safetyPillClass(
                          drug.safety.hypertension.level
                        )}`}
                      >
                        <Activity className="w-3 h-3 shrink-0" />
                        <span>ضغط: {safetyShortText(drug.safety.hypertension.level)}</span>
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
};
