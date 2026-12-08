import React, { useMemo, useState } from 'react';
import {
  Activity,
  Baby,
  Coins,
  Droplets,
  HeartHandshake,
  Pill,
  Search,
  Star,
} from 'lucide-react';
import { EGYPTIAN_DRUG_FORMULARY } from '../data/egyptianDrugFormulary';
import { useApp } from '../context/AppContext';
import type { SafetyLevel } from '../types';

type DrugFilterId = 'all' | 'preg_safe' | 'lact_safe' | 'renal_adjust' | 'favorites';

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
  const { openDrugByName, favorites, toggleFavorite } = useApp();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<DrugFilterId>('all');

  const filteredDrugs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return EGYPTIAN_DRUG_FORMULARY.filter((drug) => {
      if (filter === 'preg_safe' && drug.safety.pregnancy.level !== 'safe') return false;
      if (filter === 'lact_safe' && drug.safety.lactation.level !== 'safe') return false;
      if (filter === 'renal_adjust' && drug.safety.renal.level === 'safe') return false;
      if (filter === 'favorites' && !favorites.drugs.includes(drug.id)) return false;

      if (!q) return true;
      return (
        drug.name.toLowerCase().includes(q) ||
        drug.activeIngredient.toLowerCase().includes(q) ||
        drug.category.toLowerCase().includes(q) ||
        drug.aliases.some((a) => a.toLowerCase().includes(q)) ||
        drug.economicAlternatives.some((e) => e.name.toLowerCase().includes(q))
      );
    });
  }, [search, filter, favorites.drugs]);

  const filterPills: Array<{ id: DrugFilterId; label: string }> = [
    { id: 'all', label: `الكل (${EGYPTIAN_DRUG_FORMULARY.length})` },
    { id: 'preg_safe', label: 'آمن بالحمل' },
    { id: 'lact_safe', label: 'آمن بالرضاعة' },
    { id: 'renal_adjust', label: 'تعديل كلوي' },
    { id: 'favorites', label: `المفضلة ★ (${favorites.drugs.length})` },
  ];

  return (
    <div className="space-y-3.5 animate-fade-in">
      {/* Header Banner */}
      <div className="rounded-2xl bg-emerald-500/10 border border-emerald-400/25 px-3.5 py-2.5 flex items-center justify-between text-xs">
        <span className="font-bold text-emerald-800 dark:text-emerald-200 flex items-center gap-1.5">
          <Coins className="w-4 h-4 text-emerald-500 shrink-0" />
          <span>دليل الأمان والبدائل الاقتصادية ({EGYPTIAN_DRUG_FORMULARY.length})</span>
        </span>
        <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
          أوفلاين ✓
        </span>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="ابحث بالاسم التجاري أو المادة الفعالة أو البديل (مثلاً: Plavix، Xone)..."
          className="w-full rounded-2xl bg-white/85 dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-700/70 pr-10 pl-3 py-3 text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
        />
      </div>

      {/* Filter Pills */}
      <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
        {filterPills.map((pill) => (
          <button
            key={pill.id}
            type="button"
            data-sound="soft-tap"
            onClick={() => setFilter(pill.id)}
            className={`px-3 py-1.5 rounded-full text-[11px] font-bold shrink-0 transition ${
              filter === pill.id
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-white/75 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300 border border-slate-200/70 dark:border-slate-700/50'
            }`}
          >
            {pill.label}
          </button>
        ))}
      </div>

      {/* Drug Cards */}
      {filteredDrugs.length === 0 ? (
        <div className="ios-card-quiet p-6 text-center text-xs text-slate-500 dark:text-slate-400">
          لا توجد أدوية مطابقة لهذا البحث أو الفلتر.
        </div>
      ) : (
        <div className="space-y-2.5">
          {filteredDrugs.map((drug) => {
            const starred = favorites.drugs.includes(drug.id);
            return (
              <div
                key={drug.id}
                role="button"
                tabIndex={0}
                data-sound="term"
                onClick={() => openDrugByName(drug.name)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openDrugByName(drug.name);
                  }
                }}
                className="w-full text-right ios-card-quiet p-3.5 hover:border-emerald-400/50 transition active:scale-[0.99] cursor-pointer space-y-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-9 h-9 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 flex items-center justify-center shrink-0">
                      <Pill className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span
                          dir="ltr"
                          className="text-sm font-bold text-slate-900 dark:text-white"
                        >
                          {drug.name}
                        </span>
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-200/80 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                          {drug.economicAlternatives.length} بديل اقتصادي
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                        {drug.activeIngredient}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    data-sound="soft-tap"
                    aria-label={starred ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite('drugs', drug.id);
                    }}
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition active:scale-90 ${
                      starred
                        ? 'bg-amber-400/20 text-amber-500'
                        : 'bg-slate-100/80 dark:bg-slate-800/80 text-slate-400 hover:text-amber-500'
                    }`}
                  >
                    <Star className={`w-4 h-4 ${starred ? 'fill-amber-400' : ''}`} />
                  </button>
                </div>

                {/* 4 Compact Safety Badges */}
                <div className="grid grid-cols-4 gap-1.5 text-[10px]">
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
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
