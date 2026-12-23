import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  ClipboardCheck,
  Star,
  Stethoscope,
  StickyNote,
} from 'lucide-react';
import type { ProcedureItem } from '../types';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../i18n';
import { getLocalizedProcedures } from '../lib/localizedContent';
import { MedicalText } from './MedicalText';

const ProcedureDiagram: React.FC<{ diagram: ProcedureItem['diagram'] }> = ({ diagram }) => {
  const { isEn, t } = useLanguage();

  if (diagram === 'ecg') {
    return (
      <div className="space-y-2.5">
        <div className="text-[11px] font-bold text-cyan-700 dark:text-cyan-300">
          {t(
            'أمثلة بصرية لموجات الـ ECG الأساسية في الاستقبال:',
            'Visual reference for essential ER ECG patterns:'
          )}
        </div>
        <div className="grid grid-cols-2 gap-2">
          {/* 1. Normal Sinus Rhythm */}
          <div className="rounded-xl bg-[#071526] border border-slate-700/70 p-2.5">
            <div className="text-[10px] font-bold text-emerald-300 mb-1">
              {t('1. Normal Sinus (طبيعي)', '1. Normal Sinus Rhythm')}
            </div>
            <svg viewBox="0 0 180 60" className="w-full h-14">
              <path
                d="M0,38 L16,38 Q22,31 28,38 L38,38 L42,42 L47,12 L52,46 L56,38 L68,38 Q78,26 88,38 L108,38 Q114,31 120,38 L130,38 L134,42 L139,12 L144,46 L148,38 L160,38 Q170,26 180,38"
                fill="none"
                stroke="#34d399"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div className="text-[9px] text-slate-300">
              {t('P قبل كل QRS · R–R منتظمة', 'P before every QRS · Regular R–R')}
            </div>
          </div>

          {/* 2. Acute STEMI */}
          <div className="rounded-xl bg-[#071526] border border-rose-500/40 p-2.5">
            <div className="text-[10px] font-bold text-rose-300 mb-1">
              {t('2. STEMI (ارتفاع ST حاد)', '2. Acute STEMI (ST Elevation)')}
            </div>
            <svg viewBox="0 0 180 60" className="w-full h-14">
              <line x1="0" y1="40" x2="180" y2="40" stroke="#334155" strokeDasharray="3 3" strokeWidth="1" />
              <path
                d="M0,40 L18,40 Q24,33 30,40 L40,40 L44,44 L49,10 L54,24 Q68,18 82,28 L96,40 L114,40 Q120,33 126,40 L136,40 L140,44 L145,10 L150,24 Q164,18 178,30"
                fill="none"
                stroke="#fb7185"
                strokeWidth="2.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div className="text-[9px] text-rose-200">
              {t('J-point صاعد فوق الخط! ← PCI', 'Elevated J-point above baseline → PCI')}
            </div>
          </div>

          {/* 3. Atrial Fibrillation (AF) */}
          <div className="rounded-xl bg-[#071526] border border-amber-500/40 p-2.5">
            <div className="text-[10px] font-bold text-amber-300 mb-1">
              {t('3. AF (غير منتظم تماماً)', '3. Atrial Fibrillation (Irregular)')}
            </div>
            <svg viewBox="0 0 180 60" className="w-full h-14">
              <path
                d="M0,38 L6,36 L11,40 L16,37 L22,12 L26,45 L30,38 L37,39 L43,36 L49,40 L56,37 L62,39 L67,13 L71,45 L75,38 L83,37 L89,40 L94,13 L98,45 L102,38 L112,36 L118,40 L124,37 L130,39 L136,36 L142,39 L148,13 L152,45 L157,38 L166,36 L173,40 L180,38"
                fill="none"
                stroke="#fbbf24"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div className="text-[9px] text-amber-200">
              {t('لا توجد P واضحة + R–R غير منتظم', 'No distinct P waves + irregularly irregular R–R')}
            </div>
          </div>

          {/* 4. Hyperkalemia (Peaked T) */}
          <div className="rounded-xl bg-[#071526] border border-cyan-500/40 p-2.5">
            <div className="text-[10px] font-bold text-cyan-300 mb-1">
              {t('4. Hyperkalemia (موجة T حادة)', '4. Hyperkalemia (Peaked T)')}
            </div>
            <svg viewBox="0 0 180 60" className="w-full h-14">
              <path
                d="M0,40 L16,40 Q21,36 26,40 L36,40 L40,44 L45,14 L50,45 L55,40 L63,40 L72,8 L81,40 L106,40 Q111,36 116,40 L126,40 L130,44 L135,14 L140,45 L145,40 L153,40 L162,8 L171,40 L180,40"
                fill="none"
                stroke="#22d3ee"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div className="text-[9px] text-cyan-200">
              {t('Tall Tent-like T ← Ca Gluconate', 'Tall tented T waves → Ca Gluconate')}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (diagram === 'abg') {
    return (
      <div className="rounded-xl bg-[#071526] border border-slate-700/70 p-3">
        <div className="text-[10px] font-bold text-cyan-300 mb-2">
          {t(
            'توضيح زاوية سحب الشريان الكعبري (45° عكس تيار الدم)',
            'Radial artery puncture angle (45° against blood flow)'
          )}
        </div>
        <svg viewBox="0 0 260 80" className="w-full h-20">
          <path d="M15,58 Q130,52 245,58" fill="none" stroke="#94a3b8" strokeWidth="2" />
          <path d="M20,66 L240,66" fill="none" stroke="#ef4444" strokeWidth="5" strokeLinecap="round" opacity="0.85" />
          <text x="195" y="77" fill="#fca5a5" fontSize="9">Radial Artery</text>
          {/* Needle at 45 degrees */}
          <line x1="128" y1="64" x2="178" y2="18" stroke="#67e8f9" strokeWidth="3" strokeLinecap="round" />
          <rect x="176" y="10" width="28" height="10" rx="3" transform="rotate(-42 176 15)" fill="#e0f2fe" />
          <path d="M148,58 A20,20 0 0,0 142,46" fill="none" stroke="#fbbf24" strokeWidth="1.5" />
          <text x="152" y="49" fill="#fde68a" fontSize="10" fontWeight="bold">45°</text>
        </svg>
      </div>
    );
  }

  if (diagram === 'cannula') {
    const gauges = [
      { label: t('16G رمادي', '16G Grey'), color: 'bg-slate-400 text-slate-950', width: 'w-full' },
      { label: t('18G خضراء', '18G Green'), color: 'bg-emerald-500 text-white', width: 'w-5/6' },
      { label: t('20G وردي', '20G Pink'), color: 'bg-pink-400 text-slate-950', width: 'w-4/6' },
      { label: t('22G زرقاء', '22G Blue'), color: 'bg-sky-400 text-slate-950', width: 'w-3/6' },
      { label: t('24G صفراء', '24G Yellow'), color: 'bg-amber-300 text-slate-950', width: 'w-2/6' },
    ];
    return (
      <div className="rounded-xl bg-[#071526] border border-slate-700/70 p-3 space-y-1.5">
        <div className="text-[10px] font-bold text-cyan-300 mb-1">
          {t('مقارنة سرعة التدفق حسب لون الكانيولا:', 'Flow rate comparison by IV cannula gauge:')}
        </div>
        {gauges.map((g) => (
          <div key={g.label} className="flex items-center gap-2 text-[10px]">
            <span className="w-20 text-slate-200 font-semibold shrink-0">{g.label}</span>
            <div className="flex-1 bg-slate-800 rounded-full h-3 overflow-hidden">
              <div className={`h-full rounded-full ${g.color} ${g.width}`} />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (diagram === 'burns') {
    return (
      <div className="rounded-xl bg-[#071526] border border-slate-700/70 p-3 text-[11px] text-slate-200 space-y-1.5">
        <div className="text-[10px] font-bold text-amber-300">
          {t(
            'قاعدة التسعات السريعة للبالغين (Rule of 9s) + Parkland:',
            'Adult Rule of 9s (TBSA) + Parkland Reference:'
          )}
        </div>
        <div className="grid grid-cols-3 gap-1.5 text-center text-[10px]">
          <div className="rounded-lg bg-slate-800/80 p-1.5">
            {isEn ? 'Head:' : 'الرأس:'} <strong className="text-cyan-300">9%</strong>
          </div>
          <div className="rounded-lg bg-slate-800/80 p-1.5">
            {isEn ? 'Each arm:' : 'كل ذراع:'} <strong className="text-cyan-300">9%</strong>
          </div>
          <div className="rounded-lg bg-slate-800/80 p-1.5">
            {isEn ? 'Ant. trunk:' : 'الجذع أمام:'} <strong className="text-cyan-300">18%</strong>
          </div>
          <div className="rounded-lg bg-slate-800/80 p-1.5">
            {isEn ? 'Post. trunk:' : 'الجذع خلف:'} <strong className="text-cyan-300">18%</strong>
          </div>
          <div className="rounded-lg bg-slate-800/80 p-1.5">
            {isEn ? 'Each leg:' : 'كل ساق:'} <strong className="text-cyan-300">18%</strong>
          </div>
          <div className="rounded-lg bg-slate-800/80 p-1.5">
            {isEn ? "Patient's palm:" : 'كف المريض:'} <strong className="text-amber-300">1%</strong>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export const ProceduresLibraryView: React.FC = () => {
  const {
    openGlossaryTerm,
    completedProcedureIds,
    toggleProcedureDone,
    favorites,
    toggleFavorite,
    personalNotes,
    setPersonalNote,
    selectedProcedureId,
    setSelectedProcedureId,
  } = useApp();
  const { lang, isEn, t } = useLanguage();
  const procedures = useMemo(() => getLocalizedProcedures(lang), [lang]);

  const [openId, setOpenId] = useState<string | null>(procedures[0]?.id ?? null);
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>({});
  const [openNoteIds, setOpenNoteIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (selectedProcedureId) {
      setOpenId(selectedProcedureId);
      setSelectedProcedureId(null);
    }
  }, [selectedProcedureId, setSelectedProcedureId]);

  const toggleStep = (procId: string, idx: number) => {
    const key = `${procId}-${idx}`;
    setCheckedSteps((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-3 animate-fade-in">
      <div className="rounded-2xl bg-indigo-500/10 border border-indigo-400/25 px-3.5 py-2.5 flex items-center justify-between text-xs">
        <span className="font-bold text-indigo-800 dark:text-indigo-200 flex items-center gap-1.5">
          <ClipboardCheck className="w-4 h-4 text-indigo-500" />
          <span>
            {t(
              `مكتبة مهارات الإيد العملية (${procedures.length})`,
              `Clinical Procedures Library (${procedures.length})`
            )}
          </span>
        </span>
        <span className="text-[11px] font-bold text-indigo-700 dark:text-indigo-300">
          {t(
            `تم إتقان ${completedProcedureIds.length}/${procedures.length}`,
            `Mastered ${completedProcedureIds.length}/${procedures.length}`
          )}
        </span>
      </div>

      {procedures.map((proc) => {
        const isOpen = openId === proc.id;
        const isMastered = completedProcedureIds.includes(proc.id);
        const starred = favorites.procedures.includes(proc.id);
        const noteKey = `proc:${proc.id}`;
        const savedNote = personalNotes[noteKey] || '';
        const showNote = Boolean(openNoteIds[proc.id] || savedNote.trim());

        return (
          <div key={proc.id} className="ios-card-quiet overflow-hidden">
            <div
              role="button"
              tabIndex={0}
              aria-expanded={isOpen}
              data-sound="card-nav"
              onClick={() => setOpenId(isOpen ? null : proc.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setOpenId(isOpen ? null : proc.id);
                }
              }}
              className={`w-full p-4 flex items-start justify-between gap-2.5 cursor-pointer ${
                isEn ? 'text-left' : 'text-right'
              }`}
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                  <Stethoscope className="w-3.5 h-3.5 text-cyan-500 shrink-0" />
                  {isMastered && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                      {t('متقنة ✓', 'Mastered ✓')}
                    </span>
                  )}
                  {savedNote.trim() && (
                    <span className="text-[10px] font-bold text-amber-600 dark:text-amber-300 inline-flex items-center gap-0.5">
                      <StickyNote className="w-3 h-3" />
                      <span>{t('ملاحظة', 'Note')}</span>
                    </span>
                  )}
                </div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                  {proc.title}
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  {proc.subtitle}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0 mt-0.5">
                <button
                  type="button"
                  data-sound="soft-tap"
                  aria-label={
                    starred
                      ? t('إزالة من المفضلة', 'Remove from favorites')
                      : t('إضافة للمفضلة', 'Add to favorites')
                  }
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFavorite('procedures', proc.id);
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
              <div className="px-4 pb-4 pt-2 space-y-3 border-t border-slate-200/60 dark:border-slate-800/70 animate-fade-in">
                {/* Inline Offline Visual Diagram */}
                <ProcedureDiagram diagram={proc.diagram} />

                {/* Quick Table (for Sutures / Cannulas) */}
                {proc.quickTable && (
                  <div className="rounded-xl overflow-hidden border border-slate-200/80 dark:border-slate-700/70 text-[11px]">
                    {proc.quickTable.map((row, idx) => (
                      <div
                        key={idx}
                        className="grid grid-cols-3 gap-2 px-3 py-2 bg-white/80 dark:bg-slate-900/60 odd:bg-slate-50/90 odd:dark:bg-slate-800/60 border-b last:border-b-0 border-slate-200/60 dark:border-slate-800"
                      >
                        <span className="font-bold text-slate-900 dark:text-white">
                          <MedicalText text={row.col1} onSelectTerm={openGlossaryTerm} plainInline highlightDrugs={false} />
                        </span>
                        <span className="text-cyan-700 dark:text-cyan-300 font-medium">
                          <MedicalText text={row.col2} onSelectTerm={openGlossaryTerm} plainInline highlightDrugs={false} />
                        </span>
                        <span className="text-slate-600 dark:text-slate-300">
                          <MedicalText text={row.col3} onSelectTerm={openGlossaryTerm} plainInline highlightDrugs={false} />
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Interactive Checklist Steps */}
                <div className="space-y-2">
                  <div className="text-[11px] font-bold text-slate-600 dark:text-slate-300">
                    {t('خطوات التنفيذ (اضغط لتحديد ما نفذته):', 'Step-by-step checklist (tap to check off):')}
                  </div>
                  {proc.steps.map((step, idx) => {
                    const checked = Boolean(checkedSteps[`${proc.id}-${idx}`]);
                    return (
                      <div
                        key={idx}
                        role="button"
                        tabIndex={0}
                        onClick={() => toggleStep(proc.id, idx)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            toggleStep(proc.id, idx);
                          }
                        }}
                        className={`rounded-xl border p-3 text-xs leading-6 flex items-start gap-2.5 cursor-pointer transition ${
                          checked
                            ? 'bg-emerald-500/10 border-emerald-400/40 text-slate-500 dark:text-slate-400 line-through'
                            : 'bg-white/85 dark:bg-slate-900/65 border-slate-200/70 dark:border-slate-800 text-slate-800 dark:text-slate-100'
                        }`}
                      >
                        {checked ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-1" />
                        ) : (
                          <Circle className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
                        )}
                        <span className="flex-1">
                          <MedicalText text={step} onSelectTerm={openGlossaryTerm} />
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Pitfalls */}
                <div className="rounded-xl bg-amber-50/85 dark:bg-amber-950/30 border border-amber-200/70 dark:border-amber-800/40 p-3 space-y-1">
                  <div className="text-[11px] font-bold text-amber-800 dark:text-amber-200 flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>{t('مطبّات انتبه لها:', 'Key Pitfalls to Watch Out For:')}</span>
                  </div>
                  <ul className="list-disc list-inside space-y-1 text-[11px] text-slate-700 dark:text-slate-200 leading-5">
                    {proc.pitfalls.map((p, idx) => (
                      <li key={idx}>
                        <MedicalText text={p} onSelectTerm={openGlossaryTerm} />
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  data-sound="correct"
                  onClick={() => toggleProcedureDone(proc.id)}
                  className={`w-full py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition active:scale-[0.98] ${
                    isMastered
                      ? 'bg-emerald-600 text-white'
                      : 'bg-cyan-500/15 text-cyan-800 dark:text-cyan-200 border border-cyan-400/35'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    {isMastered
                      ? t('تمت مراجعة المهارة ✓ (اضغط للإلغاء)', 'Procedure Reviewed ✓ (Tap to undo)')
                      : t('أتممت مراجعة المهارة ✓', 'Mark Procedure Reviewed ✓')}
                  </span>
                </button>

                {/* Personal Shift Note */}
                <div>
                  {!showNote ? (
                    <button
                      type="button"
                      data-sound="soft-tap"
                      onClick={() => setOpenNoteIds((p) => ({ ...p, [proc.id]: true }))}
                      className="inline-flex items-center gap-1.5 text-[11px] font-bold text-amber-700 dark:text-amber-300 px-2.5 py-1.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/15 transition"
                    >
                      <StickyNote className="w-3.5 h-3.5" />
                      <span>{t('إضافة ملاحظتي من الشفت', 'Add Personal Shift Note')}</span>
                    </button>
                  ) : (
                    <div className="rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/70 dark:border-amber-800/40 p-2.5 space-y-1.5">
                      <div className="text-[10px] font-bold text-amber-800 dark:text-amber-200 flex items-center gap-1">
                        <StickyNote className="w-3 h-3" />
                        <span>
                          {t(
                            'ملاحظتي من الشفت (تحفظ تلقائياً في شنطة الشفت)',
                            'Personal shift note (auto-saved to Shift Bag)'
                          )}
                        </span>
                      </div>
                      <textarea
                        rows={2}
                        value={savedNote}
                        onChange={(e) => setPersonalNote(noteKey, e.target.value)}
                        placeholder={t(
                          'اكتب ملاحظة عملية من الاستقبال هنا...',
                          'Write a practical ER pearl from your shift here...'
                        )}
                        className="w-full rounded-lg bg-white/90 dark:bg-slate-900/70 border border-amber-200/80 dark:border-amber-700/50 px-2.5 py-1.5 text-[11px] text-slate-800 dark:text-slate-100 focus:outline-none"
                      />
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
