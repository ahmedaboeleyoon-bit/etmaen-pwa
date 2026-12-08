import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Coins,
  FileText,
  Pill,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { RX_TEMPLATES } from '../data/rxTemplates';
import { EGYPTIAN_DRUG_FORMULARY } from '../data/egyptianDrugFormulary';
import { useApp } from '../context/AppContext';
import { MedicalText } from './MedicalText';

export const RxTemplatesView: React.FC = () => {
  const { openGlossaryTerm, openDrugByName } = useApp();
  const [subMode, setSubMode] = useState<'rx' | 'drugs'>('rx');
  const [search, setSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState<string>('الكل');
  const [expandedId, setExpandedId] = useState<string | null>(RX_TEMPLATES[0].id);

  const categories = useMemo(() => {
    const set = new Set<string>(['الكل']);
    for (const r of RX_TEMPLATES) set.add(r.category);
    return Array.from(set);
  }, []);

  const filteredRx = useMemo(() => {
    const q = search.trim().toLowerCase();
    return RX_TEMPLATES.filter((item) => {
      const catOk = selectedCat === 'الكل' || item.category === selectedCat;
      if (!catOk) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.complaint.toLowerCase().includes(q) ||
        item.prescription.some((p) => p.drug.toLowerCase().includes(q))
      );
    });
  }, [search, selectedCat]);

  const filteredDrugs = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return EGYPTIAN_DRUG_FORMULARY;
    return EGYPTIAN_DRUG_FORMULARY.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.activeIngredient.toLowerCase().includes(q) ||
        d.aliases.some((a) => a.toLowerCase().includes(q)) ||
        d.economicAlternatives.some((e) => e.name.toLowerCase().includes(q))
    );
  }, [search]);

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Sub-mode Toggle: 40 Rx Templates vs Egyptian Drug Safety & Alternatives Formulary */}
      <div className="ios-card-quiet p-1 grid grid-cols-2 gap-1">
        <button
          type="button"
          data-sound="soft-tap"
          onClick={() => setSubMode('rx')}
          className={`py-2 px-3 rounded-2xl text-xs font-bold flex items-center justify-center gap-1.5 transition ${
            subMode === 'rx'
              ? 'bg-gradient-to-l from-cyan-600 to-sky-600 text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          <span>أرشيف الروشتات ({RX_TEMPLATES.length})</span>
        </button>

        <button
          type="button"
          data-sound="soft-tap"
          onClick={() => setSubMode('drugs')}
          className={`py-2 px-3 rounded-2xl text-xs font-bold flex items-center justify-center gap-1.5 transition ${
            subMode === 'drugs'
              ? 'bg-gradient-to-l from-emerald-600 to-teal-600 text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          <Coins className="w-3.5 h-3.5" />
          <span>دليل الأمان والبدائل ({EGYPTIAN_DRUG_FORMULARY.length})</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={
            subMode === 'rx'
              ? 'ابحث عن شكوى أو روشتة (مثلاً: لوز، مسالك، مغص، أنيميا)...'
              : 'ابحث عن دواء أو مادة فعالة (مثلاً: Plavix، Augmentin، Voltaren)...'
          }
          className="w-full rounded-2xl bg-white/85 dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-700/70 pr-10 pl-3 py-3 text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
        />
      </div>

      {subMode === 'rx' ? (
        <>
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
                    ? 'bg-cyan-600 text-white'
                    : 'bg-white/75 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300 border border-slate-200/70 dark:border-slate-700/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* 40 Rx Templates Accordion List */}
          <div className="space-y-2.5">
            {filteredRx.map((rx) => {
              const isOpen = expandedId === rx.id;
              return (
                <div key={rx.id} className="ios-card-quiet overflow-hidden">
                  <button
                    type="button"
                    data-sound="card-nav"
                    onClick={() => setExpandedId(isOpen ? null : rx.id)}
                    className="w-full text-right p-4 flex items-start justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="text-[10px] font-bold text-cyan-700 dark:text-cyan-300 mb-0.5">
                        {rx.category}
                      </div>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                        {rx.title}
                      </h3>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                        <MedicalText text={rx.complaint} onSelectTerm={openGlossaryTerm} />
                      </p>
                    </div>
                    <span className="w-7 h-7 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 shrink-0 mt-1">
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </span>
                  </button>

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
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </>
      ) : (
        /* Direct Drug Formulary Search: Economic Alternatives + Rapid Safety */
        <div className="space-y-2.5">
          {filteredDrugs.map((drug) => (
            <button
              key={drug.id}
              type="button"
              data-sound="term"
              onClick={() => openDrugByName(drug.name)}
              className="w-full text-right ios-card-quiet p-3.5 flex items-center justify-between gap-3 hover:border-emerald-400/50 active:scale-[0.99] transition"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span dir="ltr" className="text-sm font-bold text-slate-900 dark:text-white">
                    {drug.name}
                  </span>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                    {drug.economicAlternatives.length} بدائل اقتصادية
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                  {drug.activeIngredient}
                </p>
                <div className="flex items-center gap-1.5 mt-1.5 text-[10px]">
                  <span
                    className={`px-1.5 py-0.5 rounded ${
                      drug.safety.pregnancy.level === 'safe'
                        ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                        : drug.safety.pregnancy.level === 'caution'
                          ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                          : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                    }`}
                  >
                    حمل: {drug.safety.pregnancy.level === 'safe' ? 'آمن' : drug.safety.pregnancy.level === 'caution' ? 'بحذر' : 'تجنب'}
                  </span>
                  <span
                    className={`px-1.5 py-0.5 rounded ${
                      drug.safety.renal.level === 'safe'
                        ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                        : drug.safety.renal.level === 'caution'
                          ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                          : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                    }`}
                  >
                    كلى: {drug.safety.renal.level === 'safe' ? 'آمن' : drug.safety.renal.level === 'caution' ? 'تعديل' : 'تجنب'}
                  </span>
                </div>
              </div>
              <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
