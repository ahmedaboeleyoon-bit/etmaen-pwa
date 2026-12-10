import React from 'react';
import { createPortal } from 'react-dom';
import { BellOff, BellRing, Clock, Sparkles } from 'lucide-react';

interface AlarmRingingModalProps {
  open: boolean;
  alarmTime: string;
  onStopAndStudy: () => void;
  onSnooze: () => void;
}

export const AlarmRingingModal: React.FC<AlarmRingingModalProps> = ({
  open,
  alarmTime,
  onStopAndStudy,
  onSnooze,
}) => {
  if (!open) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[60] bg-[#040c18]/90 backdrop-blur-md lg-backdrop flex items-center justify-center p-5 animate-fade-in"
      role="alertdialog"
      aria-modal="true"
      aria-label="منبه المذاكرة اليومي"
    >
      <div className="w-full max-w-sm rounded-[34px] bg-gradient-to-b from-[#0d223d]/96 to-[#081527]/98 border border-cyan-200/30 shadow-[inset_0_1.5px_0_rgba(255,255,255,0.26),0_26px_60px_-14px_rgba(0,0,0,0.8)] p-6 text-center space-y-6 animate-glass-pop will-change-transform">
        {/* Pulsing Loud Alarm Icon */}
        <div className="relative mx-auto w-24 h-24 flex items-center justify-center">
          <span className="absolute inset-0 rounded-full bg-teal-400/25 animate-ping" />
          <span className="absolute inset-2 rounded-full bg-cyan-400/20 animate-pulse" />
          <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-teal-500 to-cyan-600 text-white flex items-center justify-center shadow-lg shadow-cyan-900/40">
            <BellRing className="w-10 h-10 animate-bounce" />
          </div>
        </div>

        <div className="space-y-2">
          <div
            dir="ltr"
            className="text-4xl font-bold tracking-wider text-white tabular-nums"
          >
            {alarmTime}
          </div>
          <h2 className="text-xl font-bold text-teal-200 flex items-center justify-center gap-1.5">
            <Sparkles className="w-5 h-5 text-cyan-300" />
            <span>حان وقت جرعة اطمئن!</span>
          </h2>
          <p className="text-xs text-slate-300 leading-6">
            ليطمئن قلبك — 10 دقائق هادئة تثبّت بها أهم حالات الاستقبال اليوم.
          </p>
        </div>

        <div className="space-y-3 pt-1">
          <button
            type="button"
            onClick={onStopAndStudy}
            className="w-full py-4 rounded-2xl bg-gradient-to-l from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400 text-slate-950 font-extrabold text-sm shadow-lg shadow-cyan-900/30 flex items-center justify-center gap-2 active:scale-[0.98] transition"
          >
            <BellOff className="w-5 h-5" />
            <span>إيقاف المنبه وبدء الجرعة</span>
          </button>

          <button
            type="button"
            onClick={onSnooze}
            className="w-full py-3.5 rounded-2xl bg-white/10 hover:bg-white/15 text-slate-100 border border-white/15 font-semibold text-xs flex items-center justify-center gap-2 active:scale-[0.98] transition"
          >
            <Clock className="w-4 h-4 text-cyan-300" />
            <span>غفوة 5 دقائق</span>
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};
