import React, { useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  Baby,
  Calculator,
  Droplets,
  Flame,
  ShieldAlert,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { GlassTabs } from '@/components/liquid-glass';
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider';

export const CalculatorsView: React.FC = () => {
  const { prefs, openTool } = useApp();
  const liquidEnabled = prefs.liquidGlass !== false;
  const [calcTab, setCalcTab] = useState<'peds' | 'er'>('peds');

  // 1) Pediatrics weight-based calculator
  const [weightKg, setWeightKg] = useState<number>(12);

  const pedsDoses = useMemo(() => {
    const w = Math.max(3, Math.min(45, Number.isFinite(weightKg) ? weightKg : 12));

    // Paracetamol: 15 mg/kg/dose q6h (cap single dose at 500mg for child < 45kg)
    const paraMg = Math.min(500, Math.round(w * 15));
    const para120Ml = (paraMg / 24).toFixed(1);
    const para250Ml = (paraMg / 50).toFixed(1);

    // Ibuprofen: 10 mg/kg/dose q8h (cap single dose at 400mg)
    const ibuMg = Math.min(400, Math.round(w * 10));
    const ibuMl = (ibuMg / 20).toFixed(1);

    // Augmentin / Hibiotic:
    // Standard 45 mg/kg/d ÷ 2 = 22.5 mg/kg/dose amox (max 875mg) using 457mg/5ml (80 mg/ml amox)
    const augStdMg = Math.min(875, Math.round(w * 22.5));
    const aug457Ml = (augStdMg / 80).toFixed(1);

    // High dose 90 mg/kg/d ÷ 2 = 45 mg/kg/dose amox (max 1000mg) using ES 600mg/5ml (120 mg/ml amox)
    const augHighMg = Math.min(1000, Math.round(w * 45));
    const aug600Ml = (augHighMg / 120).toFixed(1);

    // Azithromycin (Zithromax/Xithrone 200mg/5ml = 40mg/ml): 10 mg/kg once daily (max 500mg)
    const aziMg = Math.min(500, Math.round(w * 10));
    const aziMl = (aziMg / 40).toFixed(1);

    // Holliday-Segar maintenance IV fluids (4-2-1 rule)
    let maintPerHr = 0;
    let maintPerDay = 0;
    if (w <= 10) {
      maintPerHr = w * 4;
      maintPerDay = w * 100;
    } else if (w <= 20) {
      maintPerHr = 40 + (w - 10) * 2;
      maintPerDay = 1000 + (w - 10) * 50;
    } else {
      maintPerHr = 60 + (w - 20) * 1;
      maintPerDay = 1500 + (w - 20) * 20;
    }

    return {
      w,
      paraMg,
      para120Ml,
      para250Ml,
      ibuMg,
      ibuMl,
      augStdMg,
      aug457Ml,
      augHighMg,
      aug600Ml,
      aziMg,
      aziMl,
      maintPerHr: Math.round(maintPerHr),
      maintPerDay: Math.round(maintPerDay),
    };
  }, [weightKg]);

  // 2) Emergency / Internal Calculators
  // Corrected Na
  const [measuredNa, setMeasuredNa] = useState(130);
  const [rbs, setRbs] = useState(480);

  const correctedNa = useMemo(() => {
    const na = Number.isFinite(measuredNa) ? measuredNa : 130;
    const glucose = Number.isFinite(rbs) ? rbs : 100;
    const factor = glucose > 400 ? 0.024 : 0.016;
    const delta = Math.max(0, glucose - 100) * factor;
    return {
      val: (na + delta).toFixed(1),
      factor: glucose > 400 ? '0.024 (RBS > 400)' : '0.016',
    };
  }, [measuredNa, rbs]);

  // Anion Gap
  const [agNa, setAgNa] = useState(138);
  const [agCl, setAgCl] = useState(100);
  const [agHco3, setAgHco3] = useState(14);
  const anionGap = useMemo(() => {
    const val = (Number(agNa) || 0) - ((Number(agCl) || 0) + (Number(agHco3) || 0));
    return Math.round(val * 10) / 10;
  }, [agNa, agCl, agHco3]);

  // Cockcroft-Gault CrCl
  const [cgAge, setCgAge] = useState(55);
  const [cgWeight, setCgWeight] = useState(75);
  const [cgCr, setCgCr] = useState(1.6);
  const [cgSex, setCgSex] = useState<'male' | 'female'>('male');
  const crCl = useMemo(() => {
    const cr = Math.max(0.2, Number(cgCr) || 1);
    const raw = ((140 - (Number(cgAge) || 50)) * (Number(cgWeight) || 70)) / (72 * cr);
    const adjusted = cgSex === 'female' ? raw * 0.85 : raw;
    return Math.max(0, Math.round(adjusted));
  }, [cgAge, cgWeight, cgCr, cgSex]);

  // GCS
  const [gcsE, setGcsE] = useState(4);
  const [gcsV, setGcsV] = useState(5);
  const [gcsM, setGcsM] = useState(6);
  const gcsTotal = gcsE + gcsV + gcsM;

  // Parkland Burn
  const [burnWt, setBurnWt] = useState(70);
  const [burnTbsa, setBurnTbsa] = useState(25);
  const parkland = useMemo(() => {
    const wt = Math.max(1, Number(burnWt) || 70);
    const pct = Math.max(1, Math.min(100, Number(burnTbsa) || 20));
    const total24h = Math.round(4 * wt * pct);
    const first8h = Math.round(total24h / 2);
    return {
      total24h,
      first8h,
      first8Rate: Math.round(first8h / 8),
      next16Rate: Math.round(first8h / 16),
    };
  }, [burnWt, burnTbsa]);

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Segmented Switcher: Pediatrics vs Emergency/Internal */}
      {liquidEnabled ? (
        <GlassTabs
          aria-label="نوع الحاسبة الطبية"
          size="md"
          value={calcTab}
          onValueChange={setCalcTab}
          highlightClassName={
            calcTab === 'peds'
              ? 'bg-amber-500/22 dark:bg-amber-500/32 ring-1 ring-inset ring-amber-500/45'
              : 'bg-cyan-500/22 dark:bg-cyan-500/32 ring-1 ring-inset ring-cyan-500/45'
          }
          className="w-full [&_button]:flex-1"
          options={[
            {
              value: 'peds',
              label: (
                <span className={calcTab === 'peds' ? 'text-amber-900 dark:text-amber-100' : ''}>
                  جرعات الأطفال بالوزن
                </span>
              ),
              icon: <Baby className="text-amber-600 dark:text-amber-300" aria-hidden="true" />,
            },
            {
              value: 'er',
              label: (
                <span className={calcTab === 'er' ? 'text-cyan-800 dark:text-cyan-100' : ''}>
                  الطوارئ والباطنة
                </span>
              ),
              icon: <Calculator className="text-cyan-600 dark:text-cyan-300" aria-hidden="true" />,
            },
          ]}
        />
      ) : (
        <div className="ios-card-quiet p-1 grid grid-cols-2 gap-1 rounded-full">
          <button
            type="button"
            data-sound="soft-tap"
            onClick={() => setCalcTab('peds')}
            className={`py-2.5 px-3 rounded-full text-xs font-bold flex items-center justify-center gap-1.5 transition ${
              calcTab === 'peds'
                ? 'bg-gradient-to-l from-amber-500 to-orange-500 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <Baby className="w-4 h-4 shrink-0" />
            <span>جرعات الأطفال بالوزن</span>
          </button>

          <button
            type="button"
            data-sound="soft-tap"
            onClick={() => setCalcTab('er')}
            className={`py-2.5 px-3 rounded-full text-xs font-bold flex items-center justify-center gap-1.5 transition ${
              calcTab === 'er'
                ? 'bg-gradient-to-l from-cyan-600 to-sky-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <Calculator className="w-4 h-4 shrink-0" />
            <span>الطوارئ والباطنة</span>
          </button>
        </div>
      )}

      {calcTab === 'peds' ? (
        <div className="space-y-3">
          {/* Weight Selector (Official WebGL2 Liquid Glass RangeSlider) */}
          <section className="ios-card ios-card-amber p-4 space-y-3 overflow-visible">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-xs font-bold text-slate-900 dark:text-white">
                  وزن الطفل (كجم)
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  تتحسب الجرعات بالملي فوراً وأوفلاين
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <input
                  type="number"
                  min={3}
                  max={45}
                  step={0.5}
                  aria-label="وزن الطفل بالكيلوجرام"
                  value={weightKg}
                  onChange={(e) => setWeightKg(Number(e.target.value))}
                  className="w-20 text-center rounded-2xl bg-amber-500/15 border border-amber-400/35 px-2 py-2 text-sm font-extrabold text-amber-800 dark:text-amber-200 tabular-nums"
                />
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400">كجم</span>
              </div>
            </div>

            {liquidEnabled ? (
              <div dir="ltr" className="w-full py-1" aria-label="شريط وزن الطفل">
                <RangeSlider
                  value={pedsDoses.w}
                  onChange={(v) => setWeightKg(v)}
                  min={3}
                  max={45}
                  step={0.5}
                  size="sm"
                  color="#f59e0b"
                  label=""
                  showValue={false}
                />
              </div>
            ) : (
              <input
                type="range"
                min={3}
                max={45}
                step={0.5}
                aria-label="شريط وزن الطفل"
                value={pedsDoses.w}
                onChange={(e) => setWeightKg(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            )}
            <div className="flex justify-between text-[10px] text-slate-400 font-semibold">
              <span>3 كجم (حديث ولادة)</span>
              <span>12 كجم (~سنتين)</span>
              <span>25 كجم (~8 سنوات)</span>
              <span>45 كجم</span>
            </div>
          </section>

          {/* Computed Syrup Cards */}
          <div className="space-y-2.5">
            {/* Paracetamol */}
            <div className="ios-card-quiet p-4 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    Paracetamol (<span dir="ltr">Cetal / Abimol</span>)
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    15 mg/kg/dose كل 6 ساعات (آمن من عمر يوم)
                  </p>
                </div>
                <span className="text-xs font-extrabold px-2.5 py-1 rounded-xl bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                  {pedsDoses.paraMg} mg
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="rounded-xl bg-white/85 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800 p-2.5">
                  <div className="text-[10px] text-slate-400">شراب عادي 120mg/5ml</div>
                  <div className="font-extrabold text-emerald-700 dark:text-emerald-300 mt-0.5">
                    {pedsDoses.para120Ml} مل / جرعة
                  </div>
                </div>
                <div className="rounded-xl bg-white/85 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800 p-2.5">
                  <div className="text-[10px] text-slate-400">فورت 250mg/5ml</div>
                  <div className="font-extrabold text-emerald-700 dark:text-emerald-300 mt-0.5">
                    {pedsDoses.para250Ml} مل / جرعة
                  </div>
                </div>
              </div>
            </div>

            {/* Ibuprofen */}
            <div className="ios-card-quiet p-4 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    Ibuprofen (<span dir="ltr">Brufen 100mg/5ml</span>)
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    10 mg/kg/dose كل 8 ساعات
                  </p>
                </div>
                <span className="text-xs font-extrabold px-2.5 py-1 rounded-xl bg-amber-500/15 text-amber-800 dark:text-amber-300">
                  {pedsDoses.ibuMl} مل ({pedsDoses.ibuMg} mg)
                </span>
              </div>
              <p className="text-[10px] text-amber-700 dark:text-amber-300 flex items-center gap-1">
                <AlertTriangle className="w-3 h-3 shrink-0" />
                <span>تجنب تحت عمر 6 أشهر أو في حالات الجفاف الشديد لحماية الكلى.</span>
              </p>
            </div>

            {/* Amox/Clav */}
            <div className="ios-card-quiet p-4 space-y-2">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Amoxicillin/Clav (<span dir="ltr">Augmentin / Hibiotic</span>)
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  الجرعة كل 12 ساعة (مضبوطة على مكون الأموكسيسيلين)
                </p>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="rounded-xl bg-white/85 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800 p-2.5">
                  <div className="text-[10px] text-slate-400">تركيز 457 (45 mg/kg/d)</div>
                  <div className="font-extrabold text-cyan-700 dark:text-cyan-300 mt-0.5">
                    {pedsDoses.aug457Ml} مل كل 12 ساعة
                  </div>
                </div>
                <div className="rounded-xl bg-white/85 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800 p-2.5">
                  <div className="text-[10px] text-slate-400">تركيز ES 600 (90 mg/kg/d)</div>
                  <div className="font-extrabold text-cyan-700 dark:text-cyan-300 mt-0.5">
                    {pedsDoses.aug600Ml} مل كل 12 ساعة
                  </div>
                </div>
              </div>
            </div>

            {/* Azithromycin & Fluids */}
            <div className="grid grid-cols-2 gap-2.5">
              <div className="ios-card-quiet p-3.5 space-y-1">
                <div className="text-xs font-bold text-slate-900 dark:text-white">
                  Zithromax / Xithrone
                </div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400">
                  200mg/5ml · مرة يومياً × 3 أيام
                </div>
                <div className="text-sm font-extrabold text-violet-700 dark:text-violet-300 pt-1">
                  {pedsDoses.aziMl} مل ({pedsDoses.aziMg} mg)
                </div>
              </div>

              <div className="ios-card-quiet p-3.5 space-y-1">
                <div className="text-xs font-bold text-slate-900 dark:text-white">
                  محاليل الصيانة (4-2-1)
                </div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400">
                  Holliday-Segar اليومية
                </div>
                <div className="text-sm font-extrabold text-sky-700 dark:text-sky-300 pt-1">
                  {pedsDoses.maintPerHr} مل/ساعة
                </div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400">
                  ({pedsDoses.maintPerDay} مل / 24 ساعة)
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {/* 1. Cockcroft-Gault CrCl (Connected to Drug Directory!) */}
          <section className="ios-card-quiet p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-white">
                <Droplets className="w-4 h-4 text-cyan-500" />
                <span>تصفية الكلى (Cockcroft-Gault CrCl)</span>
              </div>
              <span
                className={`text-xs font-extrabold px-2.5 py-0.5 rounded-full ${
                  crCl >= 60
                    ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                    : crCl >= 30
                      ? 'bg-amber-500/15 text-amber-800 dark:text-amber-300'
                      : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                }`}
              >
                {crCl} mL/min
              </span>
            </div>

            <div className="grid grid-cols-4 gap-2 text-xs">
              <div>
                <label className="block text-[10px] text-slate-400 mb-1">السن</label>
                <input
                  type="number"
                  value={cgAge}
                  onChange={(e) => setCgAge(Number(e.target.value))}
                  className="w-full rounded-xl bg-white/85 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 px-2 py-1.5 text-center font-bold"
                />
              </div>
              <div>
                <label className="block text-[10px] text-slate-400 mb-1">الوزن kg</label>
                <input
                  type="number"
                  value={cgWeight}
                  onChange={(e) => setCgWeight(Number(e.target.value))}
                  className="w-full rounded-xl bg-white/85 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 px-2 py-1.5 text-center font-bold"
                />
              </div>
              <div>
                <label className="block text-[10px] text-slate-400 mb-1">Creatinine</label>
                <input
                  type="number"
                  step={0.1}
                  min={0.2}
                  value={cgCr}
                  onChange={(e) => setCgCr(Number(e.target.value))}
                  className="w-full rounded-xl bg-white/85 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 px-2 py-1.5 text-center font-bold"
                />
              </div>
              <div>
                <label className="block text-[10px] text-slate-400 mb-1">النوع</label>
                <button
                  type="button"
                  onClick={() => setCgSex((s) => (s === 'male' ? 'female' : 'male'))}
                  className="w-full rounded-xl bg-cyan-500/15 text-cyan-800 dark:text-cyan-200 py-1.5 font-bold"
                >
                  {cgSex === 'male' ? 'ذكر' : 'أنثى ×0.85'}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 text-[11px]">
              <span className="text-slate-600 dark:text-slate-300">
                {crCl >= 60
                  ? 'وظائف كلى مطمئنة غالباً.'
                  : crCl >= 30
                    ? 'قصور متوسط: تجنّب NSAIDs واضبط جرعات المضادات.'
                    : 'قصور شديد (<30): أوقف Metformin واضبط كل الأدوية الكلوية!'}
              </span>
              <button
                type="button"
                data-sound="soft-tap"
                onClick={() => openTool('drugs')}
                className="text-emerald-700 dark:text-emerald-300 font-bold inline-flex items-center gap-1 shrink-0"
              >
                <span>فحص أمان الأدوية</span>
                <ArrowLeft className="w-3 h-3" />
              </button>
            </div>
          </section>

          {/* 2. Corrected Na & Anion Gap */}
          <div className="grid grid-cols-1 gap-3">
            <section className="ios-card-quiet p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-white">
                  <Activity className="w-4 h-4 text-violet-500" />
                  <span>الصوديوم المصحح في DKA (Corrected Na)</span>
                </div>
                <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-violet-500/15 text-violet-700 dark:text-violet-300">
                  {correctedNa.val} mEq/L
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <label className="block text-[10px] text-slate-400 mb-1">Na المقاس بالمعمل</label>
                  <input
                    type="number"
                    value={measuredNa}
                    onChange={(e) => setMeasuredNa(Number(e.target.value))}
                    className="w-full rounded-xl bg-white/85 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 px-2 py-1.5 text-center font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-slate-400 mb-1">السكر RBS (mg/dL)</label>
                  <input
                    type="number"
                    value={rbs}
                    onChange={(e) => setRbs(Number(e.target.value))}
                    className="w-full rounded-xl bg-white/85 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 px-2 py-1.5 text-center font-bold"
                  />
                </div>
              </div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400">
                معامل التصحيح المستخدم: {correctedNa.factor} لكل 100 فوق 100 mg/dL.
              </div>
            </section>

            <section className="ios-card-quiet p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-white">
                  <ShieldAlert className="w-4 h-4 text-rose-500" />
                  <span>الفجوة الأنيونية (Anion Gap)</span>
                </div>
                <span
                  className={`text-xs font-extrabold px-2.5 py-0.5 rounded-full ${
                    anionGap > 12
                      ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                      : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                  }`}
                >
                  {anionGap} mEq/L {anionGap > 12 ? '(مرتفعة)' : '(طبيعي)'}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-xs">
                <div>
                  <label className="block text-[10px] text-slate-400 mb-1">Na</label>
                  <input
                    type="number"
                    value={agNa}
                    onChange={(e) => setAgNa(Number(e.target.value))}
                    className="w-full rounded-xl bg-white/85 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 px-2 py-1.5 text-center font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-slate-400 mb-1">Cl</label>
                  <input
                    type="number"
                    value={agCl}
                    onChange={(e) => setAgCl(Number(e.target.value))}
                    className="w-full rounded-xl bg-white/85 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 px-2 py-1.5 text-center font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-slate-400 mb-1">HCO3</label>
                  <input
                    type="number"
                    value={agHco3}
                    onChange={(e) => setAgHco3(Number(e.target.value))}
                    className="w-full rounded-xl bg-white/85 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 px-2 py-1.5 text-center font-bold"
                  />
                </div>
              </div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400">
                الطبيعي 8–12 · إذا {'>'} 12 فكّر في DKA, Lactic Acidosis, Uremia, Toxins.
              </div>
            </section>
          </div>

          {/* 3. Glasgow Coma Scale (GCS) */}
          <section className="ios-card-quiet p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs font-bold text-slate-900 dark:text-white">
                مقياس غلاسكو للوعي (GCS)
              </div>
              <span
                className={`text-xs font-extrabold px-2.5 py-0.5 rounded-full ${
                  gcsTotal <= 8
                    ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                    : gcsTotal <= 12
                      ? 'bg-amber-500/15 text-amber-800 dark:text-amber-300'
                      : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                }`}
              >
                {gcsTotal} / 15 {gcsTotal <= 8 ? '· GCS ≤ 8 Intubate!' : ''}
              </span>
            </div>

            <div className="space-y-2 text-[11px]">
              <div>
                <div className="text-[10px] font-bold text-slate-500 dark:text-slate-400 mb-1">
                  فتح العين (E: {gcsE}/4)
                </div>
                <div className="grid grid-cols-4 gap-1">
                  {[
                    { v: 4, l: '4 تلقائي' },
                    { v: 3, l: '3 بالنداء' },
                    { v: 2, l: '2 بالألم' },
                    { v: 1, l: '1 لا يفتح' },
                  ].map((o) => (
                    <button
                      key={o.v}
                      type="button"
                      onClick={() => setGcsE(o.v)}
                      className={`py-1.5 rounded-xl font-bold transition ${
                        gcsE === o.v
                          ? 'bg-cyan-600 text-white'
                          : 'bg-white/80 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {o.l}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-[10px] font-bold text-slate-500 dark:text-slate-400 mb-1">
                  الكلام (V: {gcsV}/5)
                </div>
                <div className="grid grid-cols-5 gap-1">
                  {[
                    { v: 5, l: '5 مدرك' },
                    { v: 4, l: '4 مشوش' },
                    { v: 3, l: '3 كلمات' },
                    { v: 2, l: '2 أنين' },
                    { v: 1, l: '1 صامت' },
                  ].map((o) => (
                    <button
                      key={o.v}
                      type="button"
                      onClick={() => setGcsV(o.v)}
                      className={`py-1.5 rounded-xl font-bold transition ${
                        gcsV === o.v
                          ? 'bg-cyan-600 text-white'
                          : 'bg-white/80 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {o.l}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-[10px] font-bold text-slate-500 dark:text-slate-400 mb-1">
                  الحركة (M: {gcsM}/6)
                </div>
                <div className="grid grid-cols-3 gap-1">
                  {[
                    { v: 6, l: '6 يطيع الأوامر' },
                    { v: 5, l: '5 يحدد الألم' },
                    { v: 4, l: '4 ينسحب' },
                    { v: 3, l: '3 ثني مرضي' },
                    { v: 2, l: '2 بسط مرضي' },
                    { v: 1, l: '1 لا حركة' },
                  ].map((o) => (
                    <button
                      key={o.v}
                      type="button"
                      onClick={() => setGcsM(o.v)}
                      className={`py-1.5 rounded-xl font-bold transition ${
                        gcsM === o.v
                          ? 'bg-cyan-600 text-white'
                          : 'bg-white/80 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {o.l}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 4. Parkland Burn Fluid Formula */}
          <section className="ios-card-quiet p-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-white">
                <Flame className="w-4 h-4 text-amber-500" />
                <span>سوائل الحروق (Parkland: 4 × kg × TBSA%)</span>
              </div>
              <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-800 dark:text-amber-300">
                {parkland.total24h} ml / 24h
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div>
                <label className="block text-[10px] text-slate-400 mb-1">الوزن (kg)</label>
                <input
                  type="number"
                  value={burnWt}
                  onChange={(e) => setBurnWt(Number(e.target.value))}
                  className="w-full rounded-xl bg-white/85 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 px-2 py-1.5 text-center font-bold"
                />
              </div>
              <div>
                <label className="block text-[10px] text-slate-400 mb-1">مساحة الحرق (TBSA %)</label>
                <input
                  type="number"
                  min={1}
                  max={100}
                  value={burnTbsa}
                  onChange={(e) => setBurnTbsa(Number(e.target.value))}
                  className="w-full rounded-xl bg-white/85 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 px-2 py-1.5 text-center font-bold"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[11px]">
              <div className="rounded-xl bg-amber-500/10 border border-amber-400/25 p-2.5">
                <div className="text-[10px] text-slate-500 dark:text-slate-400">
                  النصف الأول (أول 8 ساعات من الحرق)
                </div>
                <div className="font-extrabold text-amber-800 dark:text-amber-200 mt-0.5">
                  {parkland.first8h} مل ({parkland.first8Rate} مل/ساعة)
                </div>
              </div>
              <div className="rounded-xl bg-white/85 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800 p-2.5">
                <div className="text-[10px] text-slate-500 dark:text-slate-400">
                  النصف الثاني (الـ 16 ساعة التالية)
                </div>
                <div className="font-extrabold text-slate-800 dark:text-slate-100 mt-0.5">
                  {parkland.first8h} مل ({parkland.next16Rate} مل/ساعة)
                </div>
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
