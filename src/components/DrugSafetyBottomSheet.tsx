import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Activity,
  Baby,
  BadgeCheck,
  Coins,
  Droplets,
  HeartHandshake,
  Pill,
  ShieldAlert,
  ShieldCheck,
  Star,
  StickyNote,
  X,
} from 'lucide-react';
import type { DrugFormularyEntry, SafetyLevel } from '../types';
import { soundEngine } from '../lib/soundEngine';
import { useApp } from '../context/AppContext';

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
  const { favorites, toggleFavorite, personalNotes, setPersonalNote } = useApp();
  const [dragY, setDragY] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [noteOpen, setNoteOpen] = useState(false);
  const startYRef = useRef<number | null>(null);

  useEffect(() => {
    setDragY(0);
    setDragging(false);
    setNoteOpen(Boolean(drug && personalNotes[`drug:${drug.id}`]?.trim()));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [drug]);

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

  return createPortal(
    <div
      style={{ backgroundColor: `rgba(2, 6, 23, ${0.52 * backdropOpacity})` }}
      className="fixed inset-0 z-50 flex items-end justify-center backdrop-blur-sm transition-colors"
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
        className="w-full max-w-md max-h-[88vh] flex flex-col rounded-t-[32px] bg-white/95 dark:bg-[#0c1b30]/95 backdrop-blur-2xl border-t border-x border-white/80 dark:border-emerald-300/20 shadow-2xl px-5 pt-3 pb-6 safe-bottom animate-sheet-up touch-pan-x"
      >
        {/* Drag Handle */}
        <div className="py-1 -mt-1 mb-3 cursor-grab active:cursor-grabbing shrink-0">
          <div className="w-12 h-1.5 rounded-full bg-slate-300/90 dark:bg-slate-600/80 mx-auto" />
        </div>

        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-teal-500/25 border border-emerald-400/35 flex items-center justify-center text-emerald-700 dark:text-emerald-300 shrink-0">
              <Pill className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span
                  dir="ltr"
                  className="text-lg font-bold tracking-tight text-slate-900 dark:text-white"
                >
                  {drug.name}
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                  Rx دليل الأمان
                </span>
              </div>
              <p className="text-xs font-medium text-emerald-700 dark:text-emerald-300 truncate mt-0.5">
                {drug.activeIngredient}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {!drug.id.startsWith('fallback-') && (
              <button
                type="button"
                data-sound="soft-tap"
                aria-label={favorites.drugs.includes(drug.id) ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
                onClick={() => toggleFavorite('drugs', drug.id)}
                className={`w-9 h-9 rounded-full flex items-center justify-center transition active:scale-95 ${
                  favorites.drugs.includes(drug.id)
                    ? 'bg-amber-400/20 text-amber-500'
                    : 'bg-slate-100 dark:bg-slate-800/90 text-slate-400 hover:text-amber-500'
                }`}
              >
                <Star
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
              className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800/90 flex items-center justify-center text-slate-500 dark:text-slate-300 shrink-0 active:scale-95 transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto space-y-3.5 pl-0.5">
          {/* Standard Dose */}
          <div className="rounded-2xl bg-slate-50/95 dark:bg-slate-800/60 border border-slate-200/75 dark:border-slate-700/60 p-3.5">
            <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1">
              الجرعة السريعة في الاستقبال والعيادة
            </div>
            <p className="text-xs font-semibold text-slate-800 dark:text-slate-100 leading-6">
              {drug.standardDose}
            </p>
          </div>

          {/* 4-Card Rapid Safety Grid */}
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

          {/* Egyptian Economic Alternatives */}
          <div className="rounded-2xl bg-gradient-to-l from-amber-50/90 to-emerald-50/75 dark:from-amber-950/35 dark:to-emerald-950/25 border border-amber-200/75 dark:border-amber-700/40 p-3.5 space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900 dark:text-amber-200">
              <Coins className="w-4 h-4 text-amber-500" />
              <span>البدائل الاقتصادية في السوق المصري</span>
            </div>
            <div className="space-y-1.5">
              {drug.economicAlternatives.map((alt, idx) => (
                <div
                  key={idx}
                  className="rounded-xl bg-white/80 dark:bg-slate-900/60 px-3 py-2 text-xs flex items-start gap-2"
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

        <button
          type="button"
          data-sound="soft-tap"
          onClick={onClose}
          className="mt-4 w-full py-3 rounded-2xl bg-slate-900 dark:bg-emerald-600 text-white font-semibold text-sm active:scale-[0.98] transition shrink-0"
        >
          تمام، اطمئنيت ✓
        </button>
      </div>
    </div>,
    document.body
  );
};
