import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Activity,
  AlertCircle,
  Baby,
  BadgeCheck,
  Building2,
  ChevronDown,
  ChevronLeft,
  ChevronUp,
  Coins,
  Droplets,
  FileText,
  HeartHandshake,
  Pill,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Star,
  StickyNote,
  X,
} from 'lucide-react';
import type { DrugFormularyEntry, SafetyLevel } from '../types';
import { soundEngine } from '../lib/soundEngine';
import { useApp } from '../context/AppContext';
import { formatEgpPrice } from '../lib/egyptianDrugsDb';
import { GlassButton } from '@/components/liquid-glass';

interface DrugSafetyBottomSheetProps {
  drug: DrugFormularyEntry | null;
  onClose: () => void;
}

function getSafetyBadge(level: SafetyLevel) {
  switch (level) {
    case 'safe':
      return {
        label: 'آمن',
        cls: 'bg-emerald-500/15 border-emerald-400/35 text-emerald-800 dark:text-emerald-200',
        pill: 'bg-emerald-500 text-white',
      };
    case 'caution':
      return {
        label: 'بحذر',
        cls: 'bg-amber-500/15 border-amber-400/35 text-amber-900 dark:text-amber-200',
        pill: 'bg-amber-500 text-slate-950',
      };
    case 'avoid':
      return {
        label: 'ممنوع / تجنب',
        cls: 'bg-rose-500/15 border-rose-400/35 text-rose-900 dark:text-rose-200',
        pill: 'bg-rose-500 text-white',
      };
  }
}

export const DrugSafetyBottomSheet: React.FC<DrugSafetyBottomSheetProps> = ({
  drug,
  onClose,
}) => {
  const {
    prefs,
    favorites,
    toggleFavorite,
    personalNotes,
    setPersonalNote,
    openMarketDrugById,
    askGeminiWithPrompt,
  } = useApp();
  const liquidEnabled = prefs.liquidGlass !== false;
  const [dragY, setDragY] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [noteOpen, setNoteOpen] = useState(false);
  const [usesExpanded, setUsesExpanded] = useState(false);
  const startYRef = useRef<number | null>(null);
  const scrollBodyRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setDragY(0);
    setDragging(false);
    setUsesExpanded(false);
    setNoteOpen(Boolean(drug && personalNotes[`drug:${drug.id}`]?.trim()));
    if (scrollBodyRef.current) {
      scrollBodyRef.current.scrollTop = 0;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [drug?.id]);

  useEffect(() => {
    if (!drug) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drug, onClose]);

  if (!drug) return null;

  const onTouchStart = (e: React.TouchEvent) => {
    startYRef.current = e.touches[0].clientY;
    setDragging(true);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    if (startYRef.current === null) return;
    const dy = e.touches[0].clientY - startYRef.current;
    if (dy > 0) setDragY(dy);
  };

  const onTouchEnd = () => {
    if (dragY > 85) {
      soundEngine.play('soft-tap');
      onClose();
    } else {
      setDragY(0);
    }
    startYRef.current = null;
    setDragging(false);
  };

  const backdropOpacity = Math.max(0.15, 1 - dragY / 360);

  const safetyCards = [
    { key: 'pregnancy', label: 'الحمل', Icon: Baby, item: drug.safety.pregnancy },
    { key: 'lactation', label: 'الرضاعة', Icon: HeartHandshake, item: drug.safety.lactation },
    { key: 'renal', label: 'القصور الكلوي', Icon: Droplets, item: drug.safety.renal },
    { key: 'hypertension', label: 'الضغط', Icon: Activity, item: drug.safety.hypertension },
  ];

  const liveAlts = drug.liveAlternatives || [];
  const sameFormAlts = liveAlts.filter((a) => a.sameForm);
  const otherFormAlts = liveAlts.filter((a) => !a.sameForm);
  const geminiSafetyPrompt = `ما هي الجرعة المعتادة والأمان في الحمل والرضاعة والقصور الكلوي ومرضى الضغط وأهم التفاعلات لدواء "${drug.name}" (المادة الفعالة: ${drug.activeIngredient}) في السوق المصري؟`;

  const hasLongUses = Boolean(drug.usesArabic && drug.usesArabic.length > 260);

  return createPortal(
    <div
      style={{ backgroundColor: `rgba(2, 6, 23, ${0.52 * backdropOpacity})` }}
      className="fixed inset-0 z-50 flex items-end justify-center backdrop-blur-md lg-backdrop transition-colors"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`دليل الأمان والبدائل لدواء ${drug.name}`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        style={{
          transform: dragY > 0 ? `translateY(${dragY}px)` : undefined,
          transition: dragging ? 'none' : 'transform 240ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className="w-full max-w-md max-h-[90vh] flex flex-col rounded-t-[34px] lg-sheet px-5 pt-3 pb-6 safe-bottom animate-sheet-up touch-pan-x"
      >
        {/* Drag Handle */}
        <div className="py-1 -mt-1 mb-3 cursor-grab active:cursor-grabbing shrink-0">
          <div className="w-12 h-1.5 rounded-full bg-slate-300/90 dark:bg-slate-600/80 mx-auto" />
        </div>

        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-3 shrink-0">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-teal-500/25 border border-emerald-400/35 flex items-center justify-center text-emerald-700 dark:text-emerald-300 shrink-0 mt-0.5">
              <Pill className="w-5 h-5" />
            </div>
            <div className="min-w-0 space-y-1">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span
                  dir="ltr"
                  style={{ unicodeBidi: 'isolate' }}
                  className="text-base font-bold tracking-tight text-slate-900 dark:text-white leading-snug"
                >
                  {drug.name}
                </span>
                {drug.priceEgp && drug.priceEgp > 0 ? (
                  <span className="inline-flex items-center text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-400/30 tabular-nums">
                    {formatEgpPrice(drug.priceEgp)} ج.م
                  </span>
                ) : (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                    Rx دليل الأمان
                  </span>
                )}
              </div>

              {drug.arabicName && (
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-200 leading-snug">
                  {drug.arabicName}
                </p>
              )}

              <p
                dir="ltr"
                style={{ unicodeBidi: 'isolate' }}
                className="text-[11px] font-medium text-emerald-700 dark:text-emerald-300 break-words"
              >
                {drug.activeIngredient}
              </p>

              {(drug.dosageFormLabel ||
                drug.company ||
                (drug.oldPriceEgp && drug.oldPriceEgp > 0) ||
                (drug.units && drug.units > 1 && drug.priceEgp)) && (
                <div className="flex items-center gap-1.5 flex-wrap pt-0.5 text-[10px] text-slate-500 dark:text-slate-400">
                  {drug.dosageFormLabel && (
                    <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800/80 font-semibold">
                      {drug.dosageFormLabel}
                    </span>
                  )}
                  {drug.oldPriceEgp && drug.oldPriceEgp > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-slate-100/90 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400 font-semibold tabular-nums">
                      السعر السابق: {formatEgpPrice(drug.oldPriceEgp)} ج.م
                    </span>
                  )}
                  {drug.units && drug.units > 1 && drug.priceEgp && drug.priceEgp > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 font-semibold tabular-nums">
                      {drug.units} وحدات · ~{formatEgpPrice(drug.priceEgp / drug.units)} ج.م/وحدة
                    </span>
                  )}
                  {drug.company && (
                    <span
                      dir="ltr"
                      style={{ unicodeBidi: 'isolate' }}
                      className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400 truncate max-w-[180px]"
                    >
                      <Building2 className="w-3 h-3 shrink-0" aria-hidden="true" />
                      <span className="truncate">{drug.company}</span>
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {!drug.id.startsWith('fallback-') && (
              <button
                type="button"
                data-sound="soft-tap"
                aria-label={favorites.drugs.includes(drug.id) ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
                onClick={() => toggleFavorite('drugs', drug.id)}
                className={`w-10 h-10 rounded-full lg-orb-btn flex items-center justify-center transition ${
                  favorites.drugs.includes(drug.id)
                    ? 'text-amber-500'
                    : 'text-slate-400 hover:text-amber-500'
                }`}
              >
                <Star
                  aria-hidden="true"
                  className={`w-4 h-4 ${
                    favorites.drugs.includes(drug.id) ? 'fill-amber-400' : ''
                  }`}
                />
              </button>
            )}
            <button
              type="button"
              data-sound="soft-tap"
              onClick={onClose}
              aria-label="إغلاق"
              className="w-10 h-10 rounded-full lg-orb-btn flex items-center justify-center text-slate-600 dark:text-slate-200 shrink-0"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div ref={scrollBodyRef} className="flex-1 overflow-y-auto space-y-3.5 pl-0.5">
          {/* Standard Dose */}
          <div className="rounded-2xl bg-slate-50/95 dark:bg-slate-800/60 border border-slate-200/75 dark:border-slate-700/60 p-3.5 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                الجرعة السريعة في الاستقبال والعيادة
              </div>
              <button
                type="button"
                data-sound="soft-tap"
                onClick={() => askGeminiWithPrompt(geminiSafetyPrompt)}
                className="inline-flex items-center gap-1 text-[10px] font-bold text-cyan-700 dark:text-cyan-300 hover:underline"
              >
                <Sparkles className="w-3 h-3" />
                <span>اسأل Gemini عن الجرعة</span>
              </button>
            </div>
            <p className="text-xs font-semibold text-slate-800 dark:text-slate-100 leading-6">
              {drug.standardDose}
            </p>
          </div>

          {/* Uses in Arabic (from Egyptian Drugs sidecar) */}
          {drug.usesArabic && (
            <div className="rounded-2xl bg-sky-50/85 dark:bg-sky-950/25 border border-sky-200/75 dark:border-sky-800/40 p-3.5 space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-sky-900 dark:text-sky-200">
                <FileText className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                <span>دواعي الاستعمال</span>
              </div>
              <p
                className={`text-xs text-slate-700 dark:text-slate-200 leading-6 ${
                  !usesExpanded && hasLongUses ? 'line-clamp-4' : ''
                }`}
              >
                {drug.usesArabic}
              </p>
              {hasLongUses && (
                <button
                  type="button"
                  data-sound="soft-tap"
                  onClick={() => setUsesExpanded((v) => !v)}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-sky-700 dark:text-sky-300"
                >
                  {usesExpanded ? (
                    <>
                      <span>إخفاء التفاصيل</span>
                      <ChevronUp className="w-3.5 h-3.5" />
                    </>
                  ) : (
                    <>
                      <span>قراءة دواعي الاستعمال بالكامل</span>
                      <ChevronDown className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              )}
            </div>
          )}

          {/* 4-Card Rapid Safety Grid OR Uncurated Caution Banner */}
          {drug.isSafetyCurated === false ? (
            <div className="rounded-2xl bg-amber-50/90 dark:bg-amber-950/25 border border-amber-300/60 dark:border-amber-700/45 p-3.5 space-y-2.5">
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <p className="text-xs text-amber-950 dark:text-amber-100 leading-6">
                  فحص الأمان التفصيلي (حمل / رضاعة / كلى / ضغط) لهذه المادة غير مسجل أوفلاين بعد — راجع النشرة أو اسأل Gemini فوراً.
                </p>
              </div>
              {liquidEnabled ? (
                <GlassButton
                  material="tinted"
                  size="md"
                  icon={<Sparkles aria-hidden="true" />}
                  iconPosition="start"
                  data-sound="soft-tap"
                  onClick={() => askGeminiWithPrompt(geminiSafetyPrompt)}
                  className="w-full rounded-xl bg-amber-500 text-slate-950 font-bold text-xs"
                >
                  اسأل Gemini عن الأمان والجرعة
                </GlassButton>
              ) : (
                <button
                  type="button"
                  data-sound="soft-tap"
                  onClick={() => askGeminiWithPrompt(geminiSafetyPrompt)}
                  className="w-full py-2.5 px-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 transition active:scale-[0.98]"
                >
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>اسأل Gemini عن الأمان والجرعة</span>
                </button>
              )}
            </div>
          ) : (
            <div>
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-white mb-2">
                {drug.safety.pregnancy.level === 'avoid' || drug.safety.renal.level === 'avoid' ? (
                  <ShieldAlert className="w-4 h-4 text-rose-500" />
                ) : (
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                )}
                <span>فحص الأمان السريع (حمل • رضاعة • كلى • ضغط)</span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {safetyCards.map(({ key, label, Icon, item }) => {
                  const badge = getSafetyBadge(item.level);
                  return (
                    <div
                      key={key}
                      className={`rounded-2xl border p-3 space-y-1.5 ${badge.cls}`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold">
                          <Icon className="w-3.5 h-3.5 shrink-0" />
                          <span>{label}</span>
                        </span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${badge.pill}`}>
                          {badge.label}
                        </span>
                      </div>
                      <p className="text-[11px] leading-5 opacity-95">{item.note}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Live Egyptian Market Same-Active Alternatives */}
          {liveAlts.length > 0 && (
            <div className="rounded-2xl bg-gradient-to-l from-amber-50/90 to-emerald-50/75 dark:from-amber-950/35 dark:to-emerald-950/25 border border-amber-200/75 dark:border-amber-700/40 p-3.5 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900 dark:text-amber-200">
                  <Coins className="w-4 h-4 text-amber-500" />
                  <span>المثائل والبدائل الاقتصادية في السوق المصري ({liveAlts.length})</span>
                </div>
              </div>

              <div className="space-y-1.5">
                {[...sameFormAlts, ...otherFormAlts].map((alt) => {
                  const savings =
                    drug.priceEgp && drug.priceEgp > alt.priceEgp
                      ? Math.round((drug.priceEgp - alt.priceEgp) * 100) / 100
                      : 0;
                  return (
                    <button
                      key={alt.marketId}
                      type="button"
                      data-sound="term"
                      onClick={() => openMarketDrugById(alt.marketId)}
                      className="w-full text-right rounded-xl bg-white/85 dark:bg-slate-900/65 hover:bg-white dark:hover:bg-slate-900 border border-transparent hover:border-emerald-400/50 px-3 py-2 text-xs flex items-center justify-between gap-2 transition active:scale-[0.99]"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span
                            dir="ltr"
                            style={{ unicodeBidi: 'isolate' }}
                            className="font-bold text-slate-900 dark:text-white text-xs"
                          >
                            {alt.name}
                          </span>
                          <span
                            className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${
                              alt.sameForm
                                ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                                : 'bg-slate-200/80 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                            }`}
                          >
                            {alt.sameForm ? 'نفس الشكل' : alt.formLabel}
                          </span>
                        </div>
                        {alt.arabicName && (
                          <div className="text-[11px] text-slate-600 dark:text-slate-300 truncate mt-0.5">
                            {alt.arabicName}
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <div className="text-left">
                          <div className="font-extrabold text-emerald-700 dark:text-emerald-300 text-xs">
                            {formatEgpPrice(alt.priceEgp)} ج.م
                          </div>
                          {savings >= 1 && (
                            <div className="text-[9px] font-bold text-amber-700 dark:text-amber-300">
                              أوفر {formatEgpPrice(savings)} ج.م
                            </div>
                          )}
                        </div>
                        <ChevronLeft className="w-3.5 h-3.5 text-slate-400" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Curated Economic Alternatives & Hospital Notes */}
          {drug.economicAlternatives.length > 0 && (
            <div className="rounded-2xl bg-slate-50/90 dark:bg-slate-800/45 border border-slate-200/75 dark:border-slate-700/50 p-3.5 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-100">
                <BadgeCheck className="w-4 h-4 text-emerald-500" />
                <span>بدائل وملاحظات الاستقبال والمستشفى</span>
              </div>
              <div className="space-y-1.5">
                {drug.economicAlternatives.map((alt, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl bg-white/85 dark:bg-slate-900/55 px-3 py-2 text-xs flex items-start gap-2"
                  >
                    <BadgeCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white">{alt.name}</div>
                      <div className="text-[11px] text-slate-600 dark:text-slate-300 leading-5">
                        {alt.note}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Personal Note on this Drug */}
          {!drug.id.startsWith('fallback-') && (
            <div>
              {!noteOpen ? (
                <button
                  type="button"
                  data-sound="soft-tap"
                  onClick={() => setNoteOpen(true)}
                  className="inline-flex items-center gap-1.5 text-[11px] font-bold text-amber-700 dark:text-amber-300 px-2.5 py-1.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/15 transition"
                >
                  <StickyNote className="w-3.5 h-3.5" />
                  <span>إضافة ملاحظتي عن الدواء</span>
                </button>
              ) : (
                <div className="rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/70 dark:border-amber-800/40 p-2.5 space-y-1.5">
                  <div className="text-[10px] font-bold text-amber-800 dark:text-amber-200 flex items-center gap-1">
                    <StickyNote className="w-3 h-3" />
                    <span>ملاحظتي عن الدواء (تحفظ في شنطة الشفت)</span>
                  </div>
                  <textarea
                    rows={2}
                    value={personalNotes[`drug:${drug.id}`] || ''}
                    onChange={(e) => setPersonalNote(`drug:${drug.id}`, e.target.value)}
                    placeholder="اكتب جرعة أو ملاحظة سعر أو بديل متوفر..."
                    className="w-full rounded-lg bg-white/90 dark:bg-slate-900/70 border border-amber-200/80 dark:border-amber-700/50 px-2.5 py-1.5 text-[11px] text-slate-800 dark:text-slate-100 focus:outline-none"
                  />
                </div>
              )}
            </div>
          )}
        </div>

        {liquidEnabled ? (
          <GlassButton
            material="tinted"
            size="lg"
            data-sound="soft-tap"
            onClick={onClose}
            className="mt-4 w-full rounded-2xl bg-slate-900 dark:bg-emerald-600 text-white font-semibold shrink-0"
          >
            تمام، اطمئنيت ✓
          </GlassButton>
        ) : (
          <button
            type="button"
            data-sound="soft-tap"
            onClick={onClose}
            className="mt-4 w-full py-3 rounded-2xl bg-slate-900 dark:bg-emerald-600 text-white font-semibold text-sm active:scale-[0.98] transition shrink-0"
          >
            تمام، اطمئنيت ✓
          </button>
        )}
      </div>
    </div>,
    document.body
  );
};
