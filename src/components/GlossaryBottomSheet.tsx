import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { BookOpen, Stethoscope, X } from 'lucide-react';
import type { GlossaryTerm } from '../types';
import { soundEngine } from '../lib/soundEngine';
import { useApp } from '../context/AppContext';
import { GlassButton } from '@/components/liquid-glass';

interface GlossaryBottomSheetProps {
  term: GlossaryTerm | null;
  onClose: () => void;
}

export const GlossaryBottomSheet: React.FC<GlossaryBottomSheetProps> = ({ term, onClose }) => {
  const { prefs } = useApp();
  const liquidEnabled = prefs.liquidGlass !== false;
  const [dragY, setDragY] = useState(0);
  const [dragging, setDragging] = useState(false);
  const startYRef = useRef<number | null>(null);

  useEffect(() => {
    setDragY(0);
    setDragging(false);
  }, [term]);

  useEffect(() => {
    if (!term) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [term, onClose]);

  if (!term) return null;

  const onTouchStart = (e: React.TouchEvent) => {
    startYRef.current = e.touches[0].clientY;
    setDragging(true);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    if (startYRef.current === null) return;
    const dy = e.touches[0].clientY - startYRef.current;
    if (dy > 0) {
      setDragY(dy);
    }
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

  return createPortal(
    <div
      style={{ backgroundColor: `rgba(2, 6, 23, ${0.5 * backdropOpacity})` }}
      className="fixed inset-0 z-50 flex items-end justify-center backdrop-blur-md lg-backdrop transition-colors"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`شرح المصطلح الطبي ${term.term}`}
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
        className="w-full max-w-md rounded-t-[34px] lg-sheet px-6 pt-3 pb-7 safe-bottom animate-sheet-up touch-pan-x"
      >
        {/* iOS Drag-to-Dismiss Handle */}
        <div className="py-1 -mt-1 mb-4 cursor-grab active:cursor-grabbing">
          <div className="w-12 h-1.5 rounded-full bg-slate-300/90 dark:bg-slate-600/80 mx-auto" />
        </div>

        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-sky-500/25 border border-cyan-400/30 flex items-center justify-center text-cyan-700 dark:text-cyan-300 shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span
                  dir="ltr"
                  className="text-xl font-bold tracking-tight text-slate-900 dark:text-white"
                >
                  {term.term}
                </span>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-700 dark:text-cyan-300">
                  قاموس اطمئن
                </span>
              </div>
              {term.fullExpansion && (
                <p
                  dir="ltr"
                  className="text-sm font-medium text-cyan-700 dark:text-cyan-300 mt-0.5 text-right"
                >
                  {term.fullExpansion}
                </p>
              )}
            </div>
          </div>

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

        {/* Arabic Meaning */}
        <div className="rounded-2xl bg-slate-50/90 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/60 p-4 mb-3">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
            المعنى بالعربي
          </div>
          <p className="text-base font-bold text-slate-900 dark:text-white leading-relaxed">
            {term.arabicMeaning}
          </p>
        </div>

        {/* Quick Clinical Note */}
        <div className="rounded-2xl bg-gradient-to-l from-cyan-50/90 to-sky-50/80 dark:from-cyan-950/45 dark:to-sky-950/35 border border-cyan-200/70 dark:border-cyan-800/50 p-4">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-cyan-700 dark:text-cyan-300 mb-1.5">
            <Stethoscope className="w-3.5 h-3.5" />
            <span>شرح إكلينيكي سريع في الاستقبال</span>
          </div>
          <p className="text-sm text-slate-700 dark:text-slate-200 leading-7">
            {term.clinicalNote}
          </p>
        </div>

        {liquidEnabled ? (
          <GlassButton
            material="tinted"
            size="lg"
            data-sound="soft-tap"
            onClick={onClose}
            className="mt-5 w-full rounded-full bg-slate-900 dark:bg-cyan-600 text-white font-semibold"
          >
            فهمت، كمّل مذاكرة
          </GlassButton>
        ) : (
          <button
            type="button"
            data-sound="soft-tap"
            onClick={onClose}
            className="mt-5 w-full py-3 rounded-full bg-slate-900 dark:bg-cyan-600 text-white font-semibold text-sm active:scale-[0.98] transition"
          >
            فهمت، كمّل مذاكرة
          </button>
        )}
      </div>
    </div>,
    document.body
  );
};
