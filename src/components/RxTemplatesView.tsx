import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  FileText,
  Pill,
  Search,
  Star,
  StickyNote,
} from 'lucide-react';
import { RX_TEMPLATES } from '../data/rxTemplates';
import { useApp } from '../context/AppContext';
import { MedicalText } from './MedicalText';

export const RxTemplatesView: React.FC = () => {
  const {
    openGlossaryTerm,
    favorites,
    toggleFavorite,
    personalNotes,
    setPersonalNote,
    selectedRxId,
    setSelectedRxId,
  } = useApp();
  const [search, setSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState<string>('الكل');
  const [expandedId, setExpandedId] = useState<string | null>(RX_TEMPLATES[0].id);
  const [openNoteIds, setOpenNoteIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (selectedRxId) {
      setExpandedId(selectedRxId);
      setSelectedCat('الكل');
      setSelectedRxId(null);
    }
  }, [selectedRxId, setSelectedRxId]);

  const categories = useMemo(() => {
    const set = new Set<string>(['الكل', 'المفضلة ★']);
    for (const r of RX_TEMPLATES) set.add(r.category);
    return Array.from(set);
  }, []);

  const filteredRx = useMemo(() => {
    const q = search.trim().toLowerCase();
    return RX_TEMPLATES.filter((item) => {
      if (selectedCat === 'المفضلة ★') {
        if (!favorites.rx.includes(item.id)) return false;
      } else if (selectedCat !== 'الكل' && item.category !== selectedCat) {
        return false;
      }
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.complaint.toLowerCase().includes(q) ||
        item.prescription.some((p) => p.drug.toLowerCase().includes(q))
      );
    });
  }, [search, selectedCat, favorites.rx]);

  return (
    <div className="space-y-3.5 animate-fade-in">
      {/* Header Banner */}
      <div className="rounded-2xl bg-cyan-500/10 border border-cyan-400/25 px-3.5 py-2.5 flex items-center justify-between text-xs">
        <span className="font-bold text-cyan-800 dark:text-cyan-200 flex items-center gap-1.5">
          <FileText className="w-4 h-4 text-cyan-500 shrink-0" />
          <span>أرشيف روشتات العيادة والاستقبال ({RX_TEMPLATES.length})</span>
        </span>
        <span className="text-[11px] font-bold text-amber-600 dark:text-amber-300">
          ★ {favorites.rx.length}
        </span>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="ابحث عن شكوى أو روشتة أو دواء (مثلاً: لوز، مسالك، مغص، أنيميا)..."
          className="w-full rounded-2xl bg-white/85 dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-700/70 pr-10 pl-3 py-3 text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
        />
      </div>

      {/* Category Pills */}
      <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            data-sound="soft-tap"
            onClick={() => setSelectedCat(cat)}
            className={`px-3 py-1.5 rounded-full text-[11px] font-bold shrink-0 transition ${
              selectedCat === cat
                ? cat === 'المفضلة ★'
                  ? 'bg-amber-500 text-slate-950'
                  : 'bg-cyan-600 text-white'
                : 'bg-white/75 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300 border border-slate-200/70 dark:border-slate-700/50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* 40 Rx Templates Accordion List */}
      <div className="space-y-2.5">
        {filteredRx.length === 0 ? (
          <div className="ios-card-quiet p-6 text-center text-xs text-slate-500 dark:text-slate-400">
            {selectedCat === 'المفضلة ★'
              ? 'لا توجد روشتات مفضلة بعد — اضغط ★ بجانب أي روشتة لحفظها هنا.'
              : 'لا توجد روشتات مطابقة لهذا البحث.'}
          </div>
        ) : (
          filteredRx.map((rx) => {
            const isOpen = expandedId === rx.id;
            const starred = favorites.rx.includes(rx.id);
            const noteKey = `rx:${rx.id}`;
            const savedNote = personalNotes[noteKey] || '';
            const showNote = Boolean(openNoteIds[rx.id] || savedNote.trim());

            return (
              <div key={rx.id} className="ios-card-quiet overflow-hidden">
                <div
                  role="button"
                  tabIndex={0}
                  data-sound="card-nav"
                  onClick={() => setExpandedId(isOpen ? null : rx.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setExpandedId(isOpen ? null : rx.id);
                    }
                  }}
                  className="w-full text-right p-4 flex items-start justify-between gap-2.5 cursor-pointer"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                      <span className="text-[10px] font-bold text-cyan-700 dark:text-cyan-300">
                        {rx.category}
                      </span>
                      {savedNote.trim() && (
                        <span className="text-[10px] font-bold text-amber-600 dark:text-amber-300 inline-flex items-center gap-0.5">
                          <StickyNote className="w-3 h-3" />
                          <span>ملاحظة</span>
                        </span>
                      )}
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                      {rx.title}
                    </h3>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                      <MedicalText text={rx.complaint} onSelectTerm={openGlossaryTerm} />
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 mt-0.5">
                    <button
                      type="button"
                      data-sound="soft-tap"
                      aria-label={starred ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite('rx', rx.id);
                      }}
                      className={`w-9 h-9 rounded-full flex items-center justify-center transition active:scale-90 ${
                        starred
                          ? 'bg-amber-400/20 text-amber-500'
                          : 'bg-slate-100/80 dark:bg-slate-800/80 text-slate-400 hover:text-amber-500'
                      }`}
                    >
                      <Star className={`w-4 h-4 ${starred ? 'fill-amber-400' : ''}`} aria-hidden="true" />
                    </button>
                    <span className="w-9 h-9 rounded-full bg-slate-100/85 dark:bg-slate-800/85 flex items-center justify-center text-slate-500">
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="w-4 h-4" aria-hidden="true" />
                      )}
                    </span>
                  </div>
                </div>

                  {isOpen && (
                    <div className="px-4 pb-4 pt-1 space-y-3 border-t border-slate-200/60 dark:border-slate-800/70 animate-fade-in">
                      {/* Prescription Rows */}
                      <div className="space-y-2">
                        <div className="text-[11px] font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-1">
                          <Pill className="w-3.5 h-3.5" />
                          <span>الروشتة المقترحة (اضغط على أي شارة Rx للأمان والبدائل)</span>
                        </div>
                        {rx.prescription.map((p, idx) => (
                          <div
                            key={idx}
                            className="rounded-xl bg-white/85 dark:bg-slate-900/65 border border-slate-200/70 dark:border-slate-800 p-3 text-xs space-y-1"
                          >
                            <div className="flex items-center justify-between gap-2 flex-wrap">
                              <span className="font-bold text-slate-900 dark:text-white">
                                <MedicalText text={p.drug} onSelectTerm={openGlossaryTerm} />
                              </span>
                              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-700 dark:text-cyan-300">
                                {p.duration}
                              </span>
                            </div>
                            <div className="text-[11px] text-slate-600 dark:text-slate-300">
                              <MedicalText text={p.dose} onSelectTerm={openGlossaryTerm} />
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Colloquial Patient Advice */}
                      <div className="rounded-xl bg-teal-50/80 dark:bg-teal-950/30 border border-teal-200/70 dark:border-teal-800/40 p-3 space-y-1">
                        <div className="text-[11px] font-bold text-teal-800 dark:text-teal-200">
                          نصائح مهمة للمريض:
                        </div>
                        <ul className="list-disc list-inside space-y-1 text-[11px] text-slate-700 dark:text-slate-200 leading-5">
                          {rx.patientAdvice.map((adv, idx) => (
                            <li key={idx}>
                              <MedicalText text={adv} onSelectTerm={openGlossaryTerm} />
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Red Flags */}
                      <div className="rounded-xl bg-rose-50/80 dark:bg-rose-950/25 border border-rose-200/70 dark:border-rose-800/40 p-3 space-y-1">
                        <div className="text-[11px] font-bold text-rose-700 dark:text-rose-300 flex items-center gap-1">
                          <AlertTriangle className="w-3.5 h-3.5" />
                          <span>متى يعود للاستقبال فوراً (Red Flags)</span>
                        </div>
                        <ul className="list-disc list-inside space-y-1 text-[11px] text-rose-900 dark:text-rose-200 leading-5">
                          {rx.redFlags.map((rf, idx) => (
                            <li key={idx}>
                              <MedicalText text={rf} onSelectTerm={openGlossaryTerm} />
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Personal Shift Note */}
                      <div className="pt-1">
                        {!showNote ? (
                          <button
                            type="button"
                            data-sound="soft-tap"
                            onClick={() => setOpenNoteIds((p) => ({ ...p, [rx.id]: true }))}
                            className="inline-flex items-center gap-1.5 text-[11px] font-bold text-amber-700 dark:text-amber-300 px-2.5 py-1.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/15 transition"
                          >
                            <StickyNote className="w-3.5 h-3.5" />
                            <span>إضافة ملاحظتي من الشفت</span>
                          </button>
                        ) : (
                          <div className="rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/70 dark:border-amber-800/40 p-2.5 space-y-1.5">
                            <div className="text-[10px] font-bold text-amber-800 dark:text-amber-200 flex items-center gap-1">
                              <StickyNote className="w-3 h-3" />
                              <span>ملاحظتي من الشفت (تحفظ تلقائياً في شنطة الشفت)</span>
                            </div>
                            <textarea
                              rows={2}
                              value={savedNote}
                              onChange={(e) => setPersonalNote(noteKey, e.target.value)}
                              placeholder="اكتب ملاحظة النايب أو بروتوكول مستشفاك هنا..."
                              className="w-full rounded-lg bg-white/90 dark:bg-slate-900/70 border border-amber-200/80 dark:border-amber-700/50 px-2.5 py-1.5 text-[11px] text-slate-800 dark:text-slate-100 focus:outline-none"
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })
        )}
      </div>
    </div>
  );
};
