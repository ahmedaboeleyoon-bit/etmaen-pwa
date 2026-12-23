import React, { useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Baby,
  Calculator,
  Droplets,
  Flame,
  ShieldAlert,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../i18n';
import { Ltr } from './MedicalText';
import { GlassTabs } from '@/components/liquid-glass';
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider';

function parsePosNum(raw: string): number | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const n = Number(trimmed);
  return Number.isFinite(n) && n > 0 ? n : null;
}

function parseNonNegNum(raw: string): number | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const n = Number(trimmed);
  return Number.isFinite(n) && n >= 0 ? n : null;
}

export const CalculatorsView: React.FC = () => {
  const { prefs, openTool } = useApp();
  const { isEn, dir, t } = useLanguage();
  const liquidEnabled = prefs.liquidGlass !== false;
  const [calcTab, setCalcTab] = useState<'peds' | 'er'>('peds');

  // 1) Pediatrics weight-based calculator (string state prevents silent "" -> 0 -> 3kg clamping overdose)
  const [weightInput, setWeightInput] = useState<string>('12');
  const parsedWeight = parsePosNum(weightInput);
  const weightOutOfRange = parsedWeight !== null && (parsedWeight < 3 || parsedWeight > 45);
  const weightValid = parsedWeight !== null && parsedWeight >= 3 && parsedWeight <= 45;

  const pedsDoses = useMemo(() => {
    if (!weightValid || parsedWeight === null) return null;
    const w = parsedWeight;

    // Paracetamol: 15 mg/kg/dose q6h (cap single dose at 500mg for child <= 45kg)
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
  }, [weightValid, parsedWeight]);

  const sliderWeight = parsedWeight !== null ? Math.max(3, Math.min(45, parsedWeight)) : 12;

  // 2) Emergency / Internal Calculators (explicit string state -> zero silent fallback)
  // Corrected Na
  const [measuredNaInput, setMeasuredNaInput] = useState('130');
  const [rbsInput, setRbsInput] = useState('480');

  const correctedNa = useMemo(() => {
    const na = parsePosNum(measuredNaInput);
    const glucose = parseNonNegNum(rbsInput);
    if (na === null || glucose === null || na < 80 || na > 200 || glucose > 2500) return null;
    const isHigh = glucose > 400;
    const factorPer100 = isHigh ? 2.4 : 1.6;
    const delta = (Math.max(0, glucose - 100) / 100) * factorPer100;
    return {
      val: (na + delta).toFixed(1),
      factorLabel: isHigh
        ? isEn
          ? '2.4 (for RBS > 400)'
          : '2.4 (لـ RBS > 400)'
        : '1.6',
    };
  }, [measuredNaInput, rbsInput, isEn]);

  // Anion Gap
  const [agNaInput, setAgNaInput] = useState('138');
  const [agClInput, setAgClInput] = useState('100');
  const [agHco3Input, setAgHco3Input] = useState('14');
  const anionGap = useMemo(() => {
    const na = parsePosNum(agNaInput);
    const cl = parsePosNum(agClInput);
    const hco3 = parseNonNegNum(agHco3Input);
    if (na === null || cl === null || hco3 === null || na < 80 || na > 200) return null;
    return Math.round((na - (cl + hco3)) * 10) / 10;
  }, [agNaInput, agClInput, agHco3Input]);

  // Cockcroft-Gault CrCl
  const [cgAgeInput, setCgAgeInput] = useState('55');
  const [cgWeightInput, setCgWeightInput] = useState('75');
  const [cgCrInput, setCgCrInput] = useState('1.6');
  const [cgSex, setCgSex] = useState<'male' | 'female'>('male');
  const crCl = useMemo(() => {
    const age = parsePosNum(cgAgeInput);
    const weight = parsePosNum(cgWeightInput);
    const cr = parsePosNum(cgCrInput);
    if (
      age === null ||
      weight === null ||
      cr === null ||
      age < 1 ||
      age > 120 ||
      weight < 10 ||
      weight > 300 ||
      cr < 0.2 ||
      cr > 30
    ) {
      return null;
    }
    const raw = ((140 - age) * weight) / (72 * cr);
    const adjusted = cgSex === 'female' ? raw * 0.85 : raw;
    return Math.max(0, Math.round(adjusted));
  }, [cgAgeInput, cgWeightInput, cgCrInput, cgSex]);

  // GCS
  const [gcsE, setGcsE] = useState(4);
  const [gcsV, setGcsV] = useState(5);
  const [gcsM, setGcsM] = useState(6);
  const gcsTotal = gcsE + gcsV + gcsM;

  // Parkland Burn
  const [burnWtInput, setBurnWtInput] = useState('70');
  const [burnTbsaInput, setBurnTbsaInput] = useState('25');
  const parkland = useMemo(() => {
    const wt = parsePosNum(burnWtInput);
    const pct = parsePosNum(burnTbsaInput);
    if (wt === null || pct === null || wt < 2 || wt > 250 || pct < 1 || pct > 100) return null;
    const total24h = Math.round(4 * wt * pct);
    const first8h = Math.round(total24h / 2);
    const second16h = total24h - first8h;
    return {
      total24h,
      first8h,
      second16h,
      first8Rate: Math.round(first8h / 8),
      next16Rate: Math.round(second16h / 16),
    };
  }, [burnWtInput, burnTbsaInput]);

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Segmented Switcher: Pediatrics vs Emergency/Internal */}
      {liquidEnabled ? (
        <GlassTabs
          key={dir}
          aria-label={t('نوع الحاسبة الطبية', 'Medical calculator category')}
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
                  {t('جرعات الأطفال بالوزن', 'Pediatric Dosing')}
                </span>
              ),
              icon: <Baby className="text-amber-600 dark:text-amber-300" aria-hidden="true" />,
            },
            {
              value: 'er',
              label: (
                <span className={calcTab === 'er' ? 'text-cyan-800 dark:text-cyan-100' : ''}>
                  {t('الطوارئ والباطنة', 'ER & Internal Med')}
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
            <span>{t('جرعات الأطفال بالوزن', 'Pediatric Dosing')}</span>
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
            <span>{t('الطوارئ والباطنة', 'ER & Internal Med')}</span>
          </button>
        </div>
      )}

      {calcTab === 'peds' ? (
        <div className="space-y-3">
          {/* Weight Selector */}
          <section className="ios-card ios-card-amber p-4 space-y-3 overflow-visible">
            <div className="flex items-center justify-between gap-3">
              <div>
                <label
                  htmlFor="calc-peds-weight"
                  className="text-xs font-bold text-slate-900 dark:text-white block"
                >
                  {t('وزن الطفل (كجم)', 'Child Weight (kg)')}
                </label>
                <div className="text-[11px] text-slate-600 dark:text-slate-400">
                  {t('النطاق المدعوم: 3 – 45 كجم (أوفلاين)', 'Supported range: 3 – 45 kg (Offline)')}
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <input
                  id="calc-peds-weight"
                  type="number"
                  inputMode="decimal"
                  min={3}
                  max={45}
                  step={0.5}
                  aria-label={t('وزن الطفل بالكيلوجرام', 'Child weight in kilograms')}
                  value={weightInput}
                  onChange={(e) => setWeightInput(e.target.value)}
                  className="w-20 text-center rounded-2xl bg-amber-500/15 border border-amber-400/35 px-2 py-2 text-sm font-extrabold text-amber-800 dark:text-amber-200 tabular-nums"
                />
                <span className="text-xs font-bold text-slate-600 dark:text-slate-400">
                  {t('كجم', 'kg')}
                </span>
              </div>
            </div>

            {liquidEnabled ? (
              <div dir="ltr" className="w-full py-1" aria-label={t('شريط وزن الطفل', 'Child weight slider')}>
                <RangeSlider
                  value={sliderWeight}
                  onChange={(v) => setWeightInput(String(v))}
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
                aria-label={t('شريط وزن الطفل', 'Child weight slider')}
                value={sliderWeight}
                onChange={(e) => setWeightInput(e.target.value)}
                className="w-full accent-amber-500 cursor-pointer"
              />
            )}
            <div
              dir={liquidEnabled ? 'ltr' : dir}
              className="flex justify-between text-[10px] text-slate-600 dark:text-slate-400 font-semibold"
            >
              <span>{t('3 كجم (مولود)', '3 kg (Newborn)')}</span>
              <span>{t('12 كجم (~سنتين)', '12 kg (~2 yr)')}</span>
              <span>{t('25 كجم (~8س)', '25 kg (~8 yr)')}</span>
              <span>{t('45 كجم', '45 kg')}</span>
            </div>

            {(weightOutOfRange || parsedWeight === null) && (
              <div className="rounded-xl bg-rose-50 dark:bg-rose-950/35 border border-rose-200 dark:border-rose-500/30 px-3 py-2 text-[11px] font-semibold text-rose-700 dark:text-rose-300 flex items-start gap-2">
                <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {parsedWeight === null
                    ? t(
                        'أدخل وزناً صحيحاً بين 3 و 45 كجم لحساب الجرعات بدقة.',
                        'Enter a valid weight between 3 and 45 kg to calculate doses accurately.'
                      )
                    : parsedWeight < 3
                      ? t(
                          'الوزن أقل من 3 كجم (خديج / NICU) — لا تُستخدم حاسبة الأطفال العامة؛ راجع بروتوكول الحضّانة (Neofax).',
                          'Weight < 3 kg (Preterm / NICU) — Do not use general pediatric dosing; follow NICU protocol (Neofax).'
                        )
                      : t(
                          'الوزن أكبر من 45 كجم — استخدم جرعات البالغين القصوى بدلاً من حاسبة الأطفال.',
                          'Weight > 45 kg — Use standard adult dosing caps instead of the pediatric weight calculator.'
                        )}
                </span>
              </div>
            )}
          </section>

          {/* Computed Syrup Cards */}
          {pedsDoses && (
            <div className="space-y-2.5">
              {/* Paracetamol */}
              <div className="ios-card-quiet p-4 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      <Ltr>Paracetamol (Cetal / Abimol)</Ltr>
                    </h3>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400">
                      {isEn ? (
                        '15 mg/kg/dose q6h (Safe from day 1)'
                      ) : (
                        <>
                          <Ltr>15 mg/kg/dose</Ltr> كل 6 ساعات (آمن من عمر يوم)
                        </>
                      )}
                    </p>
                  </div>
                  <span className="text-xs font-extrabold px-2.5 py-1 rounded-xl bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                    <Ltr>{pedsDoses.paraMg} mg</Ltr>
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="rounded-xl bg-white/85 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800 p-2.5">
                    <div className="text-[10.5px] text-slate-600 dark:text-slate-400">
                      {isEn ? (
                        'Regular Syrup 120mg/5mL'
                      ) : (
                        <>
                          شراب عادي <Ltr>120mg/5ml</Ltr>
                        </>
                      )}
                    </div>
                    <div className="font-extrabold text-emerald-700 dark:text-emerald-300 mt-0.5">
                      {pedsDoses.para120Ml} {t('مل / جرعة', 'mL / dose')}
                    </div>
                  </div>
                  <div className="rounded-xl bg-white/85 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800 p-2.5">
                    <div className="text-[10.5px] text-slate-600 dark:text-slate-400">
                      {isEn ? (
                        'Forte 250mg/5mL'
                      ) : (
                        <>
                          فورت <Ltr>250mg/5ml</Ltr>
                        </>
                      )}
                    </div>
                    <div className="font-extrabold text-emerald-700 dark:text-emerald-300 mt-0.5">
                      {pedsDoses.para250Ml} {t('مل / جرعة', 'mL / dose')}
                    </div>
                  </div>
                </div>
              </div>

              {/* Ibuprofen */}
              <div className="ios-card-quiet p-4 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      <Ltr>Ibuprofen (Brufen 100mg/5ml)</Ltr>
                    </h3>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400">
                      {isEn ? (
                        '10 mg/kg/dose q8h'
                      ) : (
                        <>
                          <Ltr>10 mg/kg/dose</Ltr> كل 8 ساعات
                        </>
                      )}
                    </p>
                  </div>
                  <span className="text-xs font-extrabold px-2.5 py-1 rounded-xl bg-amber-500/15 text-amber-800 dark:text-amber-300">
                    {pedsDoses.ibuMl} {t('مل', 'mL')} (<Ltr>{pedsDoses.ibuMg} mg</Ltr>)
                  </span>
                </div>
                <p className="text-[10.5px] text-amber-800 dark:text-amber-300 flex items-center gap-1">
                  <AlertTriangle className="w-3 h-3 shrink-0" />
                  <span>
                    {t(
                      'تجنب تحت عمر 6 أشهر أو في حالات الجفاف الشديد أو الجديري المائي.',
                      'Avoid under 6 months of age, severe dehydration, or varicella (chickenpox).'
                    )}
                  </span>
                </p>
              </div>

              {/* Amox/Clav */}
              <div className="ios-card-quiet p-4 space-y-2">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    <Ltr>Amoxicillin/Clav (Augmentin / Hibiotic)</Ltr>
                  </h3>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400">
                    {t(
                      'الجرعة كل 12 ساعة (مضبوطة على مكون الأموكسيسيلين)',
                      'Dose q12h (calculated on amoxicillin component)'
                    )}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="rounded-xl bg-white/85 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800 p-2.5">
                    <div className="text-[10.5px] text-slate-600 dark:text-slate-400">
                      {isEn ? (
                        '457mg/5mL (45 mg/kg/d)'
                      ) : (
                        <>
                          تركيز <Ltr>457 (45 mg/kg/d)</Ltr>
                        </>
                      )}
                    </div>
                    <div className="font-extrabold text-cyan-700 dark:text-cyan-300 mt-0.5">
                      {pedsDoses.aug457Ml} {t('مل كل 12 ساعة', 'mL q12h')}
                    </div>
                  </div>
                  <div className="rounded-xl bg-white/85 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800 p-2.5">
                    <div className="text-[10.5px] text-slate-600 dark:text-slate-400">
                      {isEn ? (
                        'ES 600mg/5mL (90 mg/kg/d)'
                      ) : (
                        <>
                          تركيز <Ltr>ES 600 (90 mg/kg/d)</Ltr>
                        </>
                      )}
                    </div>
                    <div className="font-extrabold text-cyan-700 dark:text-cyan-300 mt-0.5">
                      {pedsDoses.aug600Ml} {t('مل كل 12 ساعة', 'mL q12h')}
                    </div>
                  </div>
                </div>
              </div>

              {/* Azithromycin & Fluids */}
              <div className="grid grid-cols-2 gap-2.5">
                <div className="ios-card-quiet p-3.5 space-y-1">
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    <Ltr>Zithromax / Xithrone</Ltr>
                  </div>
                  <div className="text-[10.5px] text-slate-600 dark:text-slate-400">
                    {isEn ? (
                      '200mg/5mL · OD × 3d'
                    ) : (
                      <>
                        <Ltr>200mg/5ml</Ltr> · مرة يومياً × 3 أيام
                      </>
                    )}
                  </div>
                  <div className="text-sm font-extrabold text-violet-700 dark:text-violet-300 pt-1">
                    {pedsDoses.aziMl} {t('مل', 'mL')} (<Ltr>{pedsDoses.aziMg} mg</Ltr>)
                  </div>
                </div>

                <div className="ios-card-quiet p-3.5 space-y-1">
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    {isEn ? (
                      'Maintenance IV Fluids (4-2-1)'
                    ) : (
                      <>
                        محاليل الصيانة (<Ltr>4-2-1</Ltr>)
                      </>
                    )}
                  </div>
                  <div className="text-[10.5px] text-slate-600 dark:text-slate-400">
                    {isEn ? (
                      'Holliday-Segar daily'
                    ) : (
                      <>
                        <Ltr>Holliday-Segar</Ltr> اليومية
                      </>
                    )}
                  </div>
                  <div className="text-sm font-extrabold text-sky-700 dark:text-sky-300 pt-1">
                    {pedsDoses.maintPerHr} {t('مل/ساعة', 'mL/hr')}
                  </div>
                  <div className="text-[10.5px] text-slate-600 dark:text-slate-400">
                    ({pedsDoses.maintPerDay} {t('مل / 24 ساعة', 'mL / 24h')})
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          {/* 1. Cockcroft-Gault CrCl */}
          <section className="ios-card-quiet p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-white">
                <Droplets className="w-4 h-4 text-cyan-500" />
                <span>
                  {isEn ? (
                    'Renal Clearance (Cockcroft-Gault CrCl)'
                  ) : (
                    <>
                      تصفية الكلى (<Ltr>Cockcroft-Gault CrCl</Ltr>)
                    </>
                  )}
                </span>
              </div>
              <span
                className={`text-xs font-extrabold px-2.5 py-0.5 rounded-full ${
                  crCl === null
                    ? 'bg-slate-200/80 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                    : crCl >= 60
                      ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                      : crCl >= 30
                        ? 'bg-amber-500/15 text-amber-800 dark:text-amber-300'
                        : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                }`}
              >
                {crCl === null ? t('أدخل القيم', 'Enter values') : <Ltr>{crCl} mL/min</Ltr>}
              </span>
            </div>

            <div className="grid grid-cols-4 gap-2 text-xs">
              <div>
                <label htmlFor="cg-age" className="block text-[10.5px] text-slate-600 dark:text-slate-400 mb-1">
                  {t('السن', 'Age')}
                </label>
                <input
                  id="cg-age"
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={120}
                  value={cgAgeInput}
                  onChange={(e) => setCgAgeInput(e.target.value)}
                  className="w-full rounded-xl bg-white/85 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 px-2 py-1.5 text-center font-bold"
                />
              </div>
              <div>
                <label htmlFor="cg-weight" className="block text-[10.5px] text-slate-600 dark:text-slate-400 mb-1">
                  {isEn ? (
                    'Weight (kg)'
                  ) : (
                    <>
                      الوزن <Ltr>kg</Ltr>
                    </>
                  )}
                </label>
                <input
                  id="cg-weight"
                  type="number"
                  inputMode="decimal"
                  min={10}
                  max={300}
                  value={cgWeightInput}
                  onChange={(e) => setCgWeightInput(e.target.value)}
                  className="w-full rounded-xl bg-white/85 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 px-2 py-1.5 text-center font-bold"
                />
              </div>
              <div>
                <label htmlFor="cg-cr" className="block text-[10.5px] text-slate-600 dark:text-slate-400 mb-1">
                  <Ltr>Creatinine</Ltr>
                </label>
                <input
                  id="cg-cr"
                  type="number"
                  inputMode="decimal"
                  step={0.1}
                  min={0.2}
                  max={30}
                  value={cgCrInput}
                  onChange={(e) => setCgCrInput(e.target.value)}
                  className="w-full rounded-xl bg-white/85 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 px-2 py-1.5 text-center font-bold"
                />
              </div>
              <div>
                <span className="block text-[10.5px] text-slate-600 dark:text-slate-400 mb-1">
                  {t('النوع', 'Sex')}
                </span>
                <button
                  type="button"
                  onClick={() => setCgSex((s) => (s === 'male' ? 'female' : 'male'))}
                  className="w-full rounded-xl bg-cyan-500/15 text-cyan-800 dark:text-cyan-200 py-1.5 font-bold"
                >
                  {cgSex === 'male' ? t('ذكر', 'Male') : t('أنثى ×0.85', 'Female ×0.85')}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 text-[11px]">
              <span className="text-slate-600 dark:text-slate-300">
                {crCl === null ? (
                  t(
                    'أدخل السن (1–120)، الوزن (10–300 كجم)، والكرياتينين (≥ 0.2).',
                    'Enter age (1–120), weight (10–300 kg), and creatinine (≥ 0.2).'
                  )
                ) : crCl >= 60 ? (
                  t('وظائف كلى مطمئنة غالباً.', 'Generally reassuring renal function.')
                ) : crCl >= 30 ? (
                  t(
                    'قصور متوسط: تجنّب NSAIDs واضبط جرعات المضادات.',
                    'Moderate impairment: avoid NSAIDs & renally adjust antibiotics.'
                  )
                ) : isEn ? (
                  'Severe impairment (< 30): hold Metformin & renally adjust all drugs!'
                ) : (
                  <>
                    قصور شديد (<Ltr>{'< 30'}</Ltr>): أوقف <Ltr>Metformin</Ltr> واضبط كل الأدوية الكلوية!
                  </>
                )}
              </span>
              <button
                type="button"
                data-sound="soft-tap"
                onClick={() => openTool('drugs')}
                className="text-emerald-700 dark:text-emerald-300 font-bold inline-flex items-center gap-1 shrink-0"
              >
                <span>{t('فحص أمان الأدوية', 'Check Drug Safety')}</span>
                {isEn ? (
                  <ArrowRight className="w-3 h-3" aria-hidden="true" />
                ) : (
                  <ArrowLeft className="w-3 h-3" aria-hidden="true" />
                )}
              </button>
            </div>
          </section>

          {/* 2. Corrected Na & Anion Gap */}
          <div className="grid grid-cols-1 gap-3">
            <section className="ios-card-quiet p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-white">
                  <Activity className="w-4 h-4 text-violet-500" />
                  <span>
                    {isEn ? (
                      'Corrected Sodium in DKA'
                    ) : (
                      <>
                        الصوديوم المصحح في <Ltr>DKA (Corrected Na)</Ltr>
                      </>
                    )}
                  </span>
                </div>
                <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-violet-500/15 text-violet-700 dark:text-violet-300">
                  {correctedNa ? <Ltr>{correctedNa.val} mEq/L</Ltr> : t('أدخل القيم', 'Enter values')}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <label htmlFor="cna-na" className="block text-[10.5px] text-slate-600 dark:text-slate-400 mb-1">
                    {isEn ? (
                      'Measured Lab Na'
                    ) : (
                      <>
                        <Ltr>Na</Ltr> المقاس بالمعمل
                      </>
                    )}
                  </label>
                  <input
                    id="cna-na"
                    type="number"
                    inputMode="decimal"
                    min={80}
                    max={200}
                    value={measuredNaInput}
                    onChange={(e) => setMeasuredNaInput(e.target.value)}
                    className="w-full rounded-xl bg-white/85 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 px-2 py-1.5 text-center font-bold"
                  />
                </div>
                <div>
                  <label htmlFor="cna-rbs" className="block text-[10.5px] text-slate-600 dark:text-slate-400 mb-1">
                    {isEn ? (
                      'Glucose RBS (mg/dL)'
                    ) : (
                      <>
                        السكر <Ltr>RBS (mg/dL)</Ltr>
                      </>
                    )}
                  </label>
                  <input
                    id="cna-rbs"
                    type="number"
                    inputMode="decimal"
                    min={0}
                    max={2500}
                    value={rbsInput}
                    onChange={(e) => setRbsInput(e.target.value)}
                    className="w-full rounded-xl bg-white/85 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 px-2 py-1.5 text-center font-bold"
                  />
                </div>
              </div>
              <div className="text-[10.5px] text-slate-600 dark:text-slate-400">
                {correctedNa ? (
                  isEn ? (
                    `Correction factor: ${correctedNa.factorLabel} mEq/L per 100 mg/dL glucose above 100.`
                  ) : (
                    <>
                      معامل التصحيح: <Ltr>{correctedNa.factorLabel} mEq/L</Ltr> لكل <Ltr>100 mg/dL</Ltr> سكر فوق 100.
                    </>
                  )
                ) : (
                  t(
                    'أدخل صوديوم (80–200) وسكر عشوائي صالح للحساب.',
                    'Enter valid Na (80–200) and glucose values.'
                  )
                )}
              </div>
            </section>

            <section className="ios-card-quiet p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-white">
                  <ShieldAlert className="w-4 h-4 text-rose-500" />
                  <span>
                    {isEn ? (
                      'Anion Gap'
                    ) : (
                      <>
                        الفجوة الأنيونية (<Ltr>Anion Gap</Ltr>)
                      </>
                    )}
                  </span>
                </div>
                <span
                  className={`text-xs font-extrabold px-2.5 py-0.5 rounded-full ${
                    anionGap === null
                      ? 'bg-slate-200/80 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                      : anionGap > 12
                        ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                        : anionGap < 8
                          ? 'bg-amber-500/15 text-amber-800 dark:text-amber-300'
                          : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                  }`}
                >
                  {anionGap === null ? (
                    t('أدخل القيم', 'Enter values')
                  ) : (
                    <>
                      <Ltr>{anionGap} mEq/L</Ltr>{' '}
                      {anionGap > 12
                        ? t('(مرتفعة)', '(High)')
                        : anionGap < 8
                          ? t('(منخفضة)', '(Low)')
                          : t('(طبيعي)', '(Normal)')}
                    </>
                  )}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-xs">
                <div>
                  <label htmlFor="ag-na" className="block text-[10.5px] text-slate-600 dark:text-slate-400 mb-1">
                    <Ltr>Na</Ltr>
                  </label>
                  <input
                    id="ag-na"
                    type="number"
                    inputMode="decimal"
                    min={80}
                    max={200}
                    value={agNaInput}
                    onChange={(e) => setAgNaInput(e.target.value)}
                    className="w-full rounded-xl bg-white/85 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 px-2 py-1.5 text-center font-bold"
                  />
                </div>
                <div>
                  <label htmlFor="ag-cl" className="block text-[10.5px] text-slate-600 dark:text-slate-400 mb-1">
                    <Ltr>Cl</Ltr>
                  </label>
                  <input
                    id="ag-cl"
                    type="number"
                    inputMode="decimal"
                    min={50}
                    max={160}
                    value={agClInput}
                    onChange={(e) => setAgClInput(e.target.value)}
                    className="w-full rounded-xl bg-white/85 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 px-2 py-1.5 text-center font-bold"
                  />
                </div>
                <div>
                  <label htmlFor="ag-hco3" className="block text-[10.5px] text-slate-600 dark:text-slate-400 mb-1">
                    <Ltr>HCO3</Ltr>
                  </label>
                  <input
                    id="ag-hco3"
                    type="number"
                    inputMode="decimal"
                    min={0}
                    max={60}
                    value={agHco3Input}
                    onChange={(e) => setAgHco3Input(e.target.value)}
                    className="w-full rounded-xl bg-white/85 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 px-2 py-1.5 text-center font-bold"
                  />
                </div>
              </div>
              <div className="text-[10.5px] text-slate-600 dark:text-slate-400">
                {anionGap !== null && anionGap < 8 ? (
                  t(
                    'فجوة منخفضة (< 8): راجع نقص الألبومين (Hypoalbuminemia) أو دقة العينة.',
                    'Low AG (< 8): check for hypoalbuminemia or specimen accuracy.'
                  )
                ) : isEn ? (
                  'Normal 8–12 · If AG > 12, consider DKA, Lactic Acidosis, Uremia, Toxins.'
                ) : (
                  <>
                    الطبيعي <Ltr>8–12</Ltr> · إذا <Ltr>AG &gt; 12</Ltr> فكّر في{' '}
                    <Ltr>DKA, Lactic Acidosis, Uremia, Toxins</Ltr>.
                  </>
                )}
              </div>
            </section>
          </div>

          {/* 3. Glasgow Coma Scale (GCS) */}
          <section className="ios-card-quiet p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs font-bold text-slate-900 dark:text-white">
                {isEn ? (
                  'Glasgow Coma Scale (GCS)'
                ) : (
                  <>
                    مقياس غلاسكو للوعي (<Ltr>GCS</Ltr>)
                  </>
                )}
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
                <Ltr>
                  {gcsTotal}/15{gcsTotal <= 8 ? ' · GCS ≤ 8 Intubate!' : ''}
                </Ltr>
              </span>
            </div>

            <div className="space-y-2 text-[11px]">
              <div>
                <div className="text-[10.5px] font-bold text-slate-600 dark:text-slate-400 mb-1">
                  {isEn ? (
                    `Eye Opening (E: ${gcsE}/4)`
                  ) : (
                    <>
                      فتح العين <Ltr>(E: {gcsE}/4)</Ltr>
                    </>
                  )}
                </div>
                <div className="grid grid-cols-4 gap-1">
                  {[
                    { v: 4, l: t('4 تلقائي', '4 Spont.') },
                    { v: 3, l: t('3 بالنداء', '3 Voice') },
                    { v: 2, l: t('2 بالألم', '2 Pain') },
                    { v: 1, l: t('1 لا يفتح', '1 None') },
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
                <div className="text-[10.5px] font-bold text-slate-600 dark:text-slate-400 mb-1">
                  {isEn ? (
                    `Verbal Response (V: ${gcsV}/5)`
                  ) : (
                    <>
                      الكلام <Ltr>(V: {gcsV}/5)</Ltr>
                    </>
                  )}
                </div>
                <div className="grid grid-cols-5 gap-1">
                  {[
                    { v: 5, l: t('5 مدرك', '5 Orient.') },
                    { v: 4, l: t('4 مشوش', '4 Conf.') },
                    { v: 3, l: t('3 كلمات', '3 Words') },
                    { v: 2, l: t('2 أنين', '2 Sounds') },
                    { v: 1, l: t('1 صامت', '1 None') },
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
                <div className="text-[10.5px] font-bold text-slate-600 dark:text-slate-400 mb-1">
                  {isEn ? (
                    `Motor Response (M: ${gcsM}/6)`
                  ) : (
                    <>
                      الحركة <Ltr>(M: {gcsM}/6)</Ltr>
                    </>
                  )}
                </div>
                <div className="grid grid-cols-3 gap-1">
                  {[
                    { v: 6, l: t('6 يطيع الأوامر', '6 Obeys') },
                    { v: 5, l: t('5 يحدد الألم', '5 Localizes') },
                    { v: 4, l: t('4 ينسحب', '4 Withdraws') },
                    { v: 3, l: t('3 ثني مرضي', '3 Flexion') },
                    { v: 2, l: t('2 بسط مرضي', '2 Extension') },
                    { v: 1, l: t('1 لا حركة', '1 None') },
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
                <span>
                  {isEn ? (
                    'Burn Fluids (Parkland: 4 × kg × TBSA%)'
                  ) : (
                    <>
                      سوائل الحروق <Ltr>(Parkland: 4 × kg × TBSA%)</Ltr>
                    </>
                  )}
                </span>
              </div>
              <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-800 dark:text-amber-300">
                {parkland ? <Ltr>{parkland.total24h} mL / 24h</Ltr> : t('أدخل القيم', 'Enter values')}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div>
                <label htmlFor="burn-wt" className="block text-[10.5px] text-slate-600 dark:text-slate-400 mb-1">
                  {isEn ? (
                    'Weight (kg)'
                  ) : (
                    <>
                      الوزن (<Ltr>kg</Ltr>)
                    </>
                  )}
                </label>
                <input
                  id="burn-wt"
                  type="number"
                  inputMode="decimal"
                  min={2}
                  max={250}
                  value={burnWtInput}
                  onChange={(e) => setBurnWtInput(e.target.value)}
                  className="w-full rounded-xl bg-white/85 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 px-2 py-1.5 text-center font-bold"
                />
              </div>
              <div>
                <label htmlFor="burn-tbsa" className="block text-[10.5px] text-slate-600 dark:text-slate-400 mb-1">
                  {isEn ? (
                    'Burn Area (TBSA %)'
                  ) : (
                    <>
                      مساحة الحرق (<Ltr>TBSA %</Ltr>)
                    </>
                  )}
                </label>
                <input
                  id="burn-tbsa"
                  type="number"
                  inputMode="decimal"
                  min={1}
                  max={100}
                  value={burnTbsaInput}
                  onChange={(e) => setBurnTbsaInput(e.target.value)}
                  className="w-full rounded-xl bg-white/85 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 px-2 py-1.5 text-center font-bold"
                />
              </div>
            </div>

            {parkland ? (
              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <div className="rounded-xl bg-amber-500/10 border border-amber-400/25 p-2.5">
                  <div className="text-[10.5px] text-slate-600 dark:text-slate-400">
                    {t('النصف الأول (أول 8 ساعات من الحرق)', 'First half (first 8h from burn)')}
                  </div>
                  <div className="font-extrabold text-amber-800 dark:text-amber-200 mt-0.5">
                    {parkland.first8h} {t('مل', 'mL')} ({parkland.first8Rate} {t('مل/ساعة', 'mL/hr')})
                  </div>
                </div>
                <div className="rounded-xl bg-white/85 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800 p-2.5">
                  <div className="text-[10.5px] text-slate-600 dark:text-slate-400">
                    {t('النصف الثاني (الـ 16 ساعة التالية)', 'Second half (next 16h)')}
                  </div>
                  <div className="font-extrabold text-slate-800 dark:text-slate-100 mt-0.5">
                    {parkland.second16h} {t('مل', 'mL')} ({parkland.next16Rate} {t('مل/ساعة', 'mL/hr')})
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-[11px] text-rose-600 dark:text-rose-300 font-semibold">
                {t(
                  'أدخل وزناً (2–250 كجم) ونسبة حرق صالحة (1% – 100%).',
                  'Enter valid weight (2–250 kg) and burn area (1% – 100%).'
                )}
              </p>
            )}
          </section>
        </div>
      )}
    </div>
  );
};
