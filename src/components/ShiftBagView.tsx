import React, { useEffect, useMemo, useState } from 'react';
import {
  BriefcaseMedical,
  ClipboardCheck,
  FileText,
  Pill,
  Star,
  StickyNote,
  Trash2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { RX_TEMPLATES } from '../data/rxTemplates';
import { EGYPTIAN_DRUG_FORMULARY } from '../data/egyptianDrugFormulary';
import { PROCEDURES_DATA } from '../data/proceduresData';
import {
  EGYPTIAN_DRUGS_TOTAL_COUNT,
  formatEgpPrice,
  getCachedEgyptianDrugsIndex,
  loadEgyptianDrugsIndex,
  type EgyptianDrugsIndex,
} from '../lib/egyptianDrugsDb';

interface StarredDrugViewItem {
  favId: string;
  title: string;
  subtitle: string;
  priceEgp?: number;
  marketId?: number;
}

export const ShiftBagView: React.FC = () => {
  const {
    favorites,
    toggleFavorite,
    personalNotes,
    setPersonalNote,
    openDrugByName,
    openMarketDrugById,
    openTool,
    setSelectedRxId,
    setSelectedProcedureId,
  } = useApp();

  const [marketIndex, setMarketIndex] = useState<EgyptianDrugsIndex | null>(() =>
    getCachedEgyptianDrugsIndex()
  );

  const hasMarketKeys = useMemo(() => {
    const inFav = favorites.drugs.some((id) => id.startsWith('eg-'));
    const inNotes = Object.keys(personalNotes).some(
      (k) => k.startsWith('drug:eg-') && personalNotes[k]?.trim()
    );
    return inFav || inNotes;
  }, [favorites.drugs, personalNotes]);

  useEffect(() => {
    if (hasMarketKeys && !marketIndex) {
      let cancelled = false;
      loadEgyptianDrugsIndex()
        .then((idx) => {
          if (!cancelled) setMarketIndex(idx);
        })
        .catch(() => {});
      return () => {
        cancelled = true;
      };
    }
  }, [hasMarketKeys, marketIndex]);

  const starredRx = useMemo(
    () => RX_TEMPLATES.filter((r) => favorites.rx.includes(r.id)),
    [favorites.rx]
  );

  const starredDrugs = useMemo<StarredDrugViewItem[]>(() => {
    const out: StarredDrugViewItem[] = [];
    for (const favId of favorites.drugs) {
      if (favId.startsWith('eg-')) {
        const mId = Number(favId.slice(3));
        const mDrug = marketIndex?.byId.get(mId);
        if (mDrug) {
          out.push({
            favId,
            title: mDrug.name,
            subtitle: mDrug.arabic || mDrug.active,
            priceEgp: mDrug.price > 0 ? mDrug.price : undefined,
            marketId: mDrug.id,
          });
        }
      } else {
        const curated = EGYPTIAN_DRUG_FORMULARY.find((d) => d.id === favId);
        if (curated) {
          out.push({
            favId,
            title: curated.name,
            subtitle: curated.activeIngredient,
          });
        }
      }
    }
    return out;
  }, [favorites.drugs, marketIndex]);

  const starredProcedures = useMemo(
    () => PROCEDURES_DATA.filter((p) => favorites.procedures.includes(p.id)),
    [favorites.procedures]
  );

  const noteItems = useMemo(() => {
    const out: Array<{
      key: string;
      kind: 'rx' | 'drug' | 'proc';
      id: string;
      marketId?: number;
      title: string;
      text: string;
    }> = [];
    for (const [key, text] of Object.entries(personalNotes)) {
      if (!text.trim()) continue;
      if (key.startsWith('rx:')) {
        const id = key.slice(3);
        const rx = RX_TEMPLATES.find((r) => r.id === id);
        if (rx) out.push({ key, kind: 'rx', id, title: rx.title, text });
      } else if (key.startsWith('drug:')) {
        const id = key.slice(5);
        if (id.startsWith('eg-')) {
          const mId = Number(id.slice(3));
          const mDrug = marketIndex?.byId.get(mId);
          out.push({
            key,
            kind: 'drug',
            id,
            marketId: mId,
            title: mDrug ? mDrug.name : `دواء #${mId}`,
            text,
          });
        } else {
          const drug = EGYPTIAN_DRUG_FORMULARY.find((d) => d.id === id);
          if (drug) out.push({ key, kind: 'drug', id, title: drug.name, text });
        }
      } else if (key.startsWith('proc:')) {
        const id = key.slice(5);
        const proc = PROCEDURES_DATA.find((p) => p.id === id);
        if (proc) out.push({ key, kind: 'proc', id, title: proc.title, text });
      }
    }
    return out;
  }, [personalNotes, marketIndex]);

  const loadingMarketFavorites = hasMarketKeys && !marketIndex;

  const isEmpty =
    !loadingMarketFavorites &&
    starredRx.length === 0 &&
    starredDrugs.length === 0 &&
    starredProcedures.length === 0 &&
    noteItems.length === 0;

  const totalBagCount =
    starredRx.length + starredDrugs.length + starredProcedures.length + noteItems.length;

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="rounded-2xl bg-amber-500/10 border border-amber-400/25 px-3.5 py-2.5 flex items-center justify-between text-xs">
        <span className="font-bold text-amber-800 dark:text-amber-200 flex items-center gap-1.5">
          <BriefcaseMedical className="w-4 h-4 text-amber-500" />
          <span>شنطة الشفت — المفضلة ★ وملاحظاتك</span>
        </span>
        <span className="text-[11px] font-bold text-amber-700 dark:text-amber-300 tabular-nums">
          {loadingMarketFavorites ? 'جاري التحميل...' : `${totalBagCount} عنصر`}
        </span>
      </div>

      {isEmpty ? (
        <div className="ios-card p-6 text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/15 text-amber-500 flex items-center justify-center mx-auto">
            <Star className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            شنطة الشفت فاضية لسه!
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-6">
            اضغط على أيقونة النجمة <strong>★</strong> على أي روشتة أو دواء أو مهارة، أو اكتب ملاحظة من النايب تحت أي عنصر، وهتلاقيها كلها متجمعة هنا للوصول السريع وقت الشفت.
          </p>
          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              type="button"
              data-sound="soft-tap"
              onClick={() => openTool('rx')}
              className="ios-btn-subtle py-2.5 text-xs"
            >
              تصفح الروشتات ({RX_TEMPLATES.length})
            </button>
            <button
              type="button"
              data-sound="soft-tap"
              onClick={() => openTool('drugs')}
              className="ios-btn-subtle py-2.5 text-xs"
            >
              دليل الأدوية ({(marketIndex?.count || EGYPTIAN_DRUGS_TOTAL_COUNT).toLocaleString('en-US')})
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-3.5">
          {starredRx.length > 0 && (
            <section className="space-y-2">
              <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400 px-1 flex items-center gap-1">
                <FileText className="w-3.5 h-3.5 text-cyan-500" />
                <span>روشتات الشفت المفضلة ({starredRx.length})</span>
              </div>
              {starredRx.map((rx) => (
                <div
                  key={rx.id}
                  onClick={() => {
                    setSelectedRxId(rx.id);
                    openTool('rx');
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedRxId(rx.id);
                      openTool('rx');
                    }
                  }}
                  className="ios-card-quiet p-3.5 flex items-center justify-between gap-2 cursor-pointer hover:border-cyan-400/50 transition"
                >
                  <div className="min-w-0">
                    <div className="text-[10px] font-bold text-cyan-600 dark:text-cyan-300">
                      {rx.category}
                    </div>
                    <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                      {rx.title}
                    </div>
                  </div>
                  <button
                    type="button"
                    aria-label="إزالة من الشنطة"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite('rx', rx.id);
                    }}
                    className="w-10 h-10 rounded-full bg-amber-400/20 text-amber-500 flex items-center justify-center shrink-0 active:scale-90 transition"
                  >
                    <Star className="w-4 h-4 fill-amber-400" />
                  </button>
                </div>
              ))}
            </section>
          )}

          {starredDrugs.length > 0 && (
            <section className="space-y-2">
              <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400 px-1 flex items-center gap-1">
                <Pill className="w-3.5 h-3.5 text-emerald-500" />
                <span>أدوية مفضلة ({starredDrugs.length})</span>
              </div>
              {starredDrugs.map((drug) => (
                <div
                  key={drug.favId}
                  onClick={() =>
                    drug.marketId ? openMarketDrugById(drug.marketId) : openDrugByName(drug.title)
                  }
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      if (drug.marketId) openMarketDrugById(drug.marketId);
                      else openDrugByName(drug.title);
                    }
                  }}
                  className="ios-card-quiet p-3.5 flex items-center justify-between gap-2 cursor-pointer hover:border-emerald-400/50 transition"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span dir="ltr" className="text-xs font-bold text-slate-900 dark:text-white">
                        {drug.title}
                      </span>
                      {drug.priceEgp && drug.priceEgp > 0 && (
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                          {formatEgpPrice(drug.priceEgp)} ج.م
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                      {drug.subtitle}
                    </div>
                  </div>
                  <button
                    type="button"
                    aria-label="إزالة من الشنطة"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite('drugs', drug.favId);
                    }}
                    className="w-10 h-10 rounded-full bg-amber-400/20 text-amber-500 flex items-center justify-center shrink-0 active:scale-90 transition"
                  >
                    <Star className="w-4 h-4 fill-amber-400" />
                  </button>
                </div>
              ))}
            </section>
          )}

          {starredProcedures.length > 0 && (
            <section className="space-y-2">
              <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400 px-1 flex items-center gap-1">
                <ClipboardCheck className="w-3.5 h-3.5 text-indigo-500" />
                <span>مهارات إيد مفضلة ({starredProcedures.length})</span>
              </div>
              {starredProcedures.map((proc) => (
                <div
                  key={proc.id}
                  onClick={() => {
                    setSelectedProcedureId(proc.id);
                    openTool('procedures');
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      setSelectedProcedureId(proc.id);
                      openTool('procedures');
                    }
                  }}
                  className="ios-card-quiet p-3.5 flex items-center justify-between gap-2 cursor-pointer hover:border-indigo-400/50 transition"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                      {proc.title}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      {proc.subtitle}
                    </div>
                  </div>
                  <button
                    type="button"
                    aria-label="إزالة من الشنطة"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite('procedures', proc.id);
                    }}
                    className="w-10 h-10 rounded-full bg-amber-400/20 text-amber-500 flex items-center justify-center shrink-0 active:scale-90 transition"
                  >
                    <Star className="w-4 h-4 fill-amber-400" />
                  </button>
                </div>
              ))}
            </section>
          )}

          {noteItems.length > 0 && (
            <section className="space-y-2">
              <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400 px-1 flex items-center gap-1">
                <StickyNote className="w-3.5 h-3.5 text-amber-500" />
                <span>ملاحظاتي الشخصية من الشفت ({noteItems.length})</span>
              </div>
              {noteItems.map((note) => (
                <div
                  key={note.key}
                  onClick={() => {
                    if (note.kind === 'rx') {
                      setSelectedRxId(note.id);
                      openTool('rx');
                    } else if (note.kind === 'proc') {
                      setSelectedProcedureId(note.id);
                      openTool('procedures');
                    } else if (note.marketId) {
                      openMarketDrugById(note.marketId);
                    } else {
                      openDrugByName(note.title);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      if (note.kind === 'rx') {
                        setSelectedRxId(note.id);
                        openTool('rx');
                      } else if (note.kind === 'proc') {
                        setSelectedProcedureId(note.id);
                        openTool('procedures');
                      } else if (note.marketId) {
                        openMarketDrugById(note.marketId);
                      } else {
                        openDrugByName(note.title);
                      }
                    }
                  }}
                  className="ios-card-quiet p-3.5 space-y-1.5 cursor-pointer hover:border-amber-400/50 transition"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-900 dark:text-white truncate">
                      {note.title}
                    </span>
                    <button
                      type="button"
                      aria-label="حذف الملاحظة"
                      onClick={(e) => {
                        e.stopPropagation();
                        setPersonalNote(note.key, '');
                      }}
                      className="text-slate-400 hover:text-rose-500 p-1 shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-5 whitespace-pre-wrap">
                    {note.text}
                  </p>
                </div>
              ))}
            </section>
          )}
        </div>
      )}
    </div>
  );
};
