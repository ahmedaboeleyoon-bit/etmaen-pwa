import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Activity,
  AlertCircle,
  Baby,
  BadgeCheck,
  Building2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Coins,
  Droplets,
  FileText,
  HeartHandshake,
  Layers,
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
import { useLanguage } from '../i18n';
import { localizeFormularyEntry } from '../data/egyptianDrugFormularyEn';
import {
  extractCanonicalStrength,
  formatEgpPrice,
  formatStrengthDisplay,
  getCachedEgyptianDrugsIndex,
  getMarketAlternatives,
  getRouteSubtypeLabel,
  getSameBrandVariants,
  matchCuratedFormularyForMarketDrug,
} from '../lib/egyptianDrugsDb';

interface DrugSafetyBottomSheetProps {
  drug: DrugFormularyEntry | null;
  contextText?: string;
  onClose: () => void;
}

function getSafetyBadge(level: SafetyLevel, t: (ar: string, en: string) => string) {
  switch (level) {
    case 'safe':
      return {
        label: t('آمن', 'Safe'),
        cls: 'bg-emerald-500/15 border-emerald-400/35 text-emerald-800 dark:text-emerald-200',
        pill: 'bg-emerald-500 text-white',
      };
    case 'caution':
      return {
        label: t('بحذر', 'Caution'),
        cls: 'bg-amber-500/15 border-amber-400/35 text-amber-900 dark:text-amber-200',
        pill: 'bg-amber-500 text-slate-950',
      };
    case 'avoid':
      return {
        label: t('ممنوع / تجنب', 'Avoid'),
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
    favorites,
    toggleFavorite,
    personalNotes,
    setPersonalNote,
    openMarketDrugById,
    askGeminiWithPrompt,
  } = useApp();
  const { lang, isEn, isAr, dir, t } = useLanguage();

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

  const sheetData = useMemo(() => {
    if (!drug) return null;
    const cachedIndex = getCachedEgyptianDrugsIndex();
    const marketDrug =
      drug.marketId && cachedIndex ? cachedIndex.byId.get(drug.marketId) ?? null : null;

    const curatedMatch = marketDrug ? matchCuratedFormularyForMarketDrug(marketDrug) : null;
    const curatedId = curatedMatch?.id ?? (drug.id.startsWith('drug-') ? drug.id : null);
    const localizedDrug = localizeFormularyEntry(drug, lang, curatedId);

    const canonicalStrength = marketDrug
      ? marketDrug.canonicalStrength
      : extractCanonicalStrength(drug.name, drug.arabicName);
    const strengthLabel = formatStrengthDisplay(canonicalStrength);

    const routeLabel = marketDrug
      ? getRouteSubtypeLabel(marketDrug.routeSubtype, lang)
      : isEn && drug.dosageFormLabel && /[\u0600-\u06FF]/.test(drug.dosageFormLabel)
        ? undefined
        : drug.dosageFormLabel;

    // Enforce strict same-active + same-strength + compatible-form alternatives directly from live index
    const strictLiveAlts =
      marketDrug && cachedIndex
        ? getMarketAlternatives(cachedIndex, marketDrug, 15)
        : (drug.liveAlternatives || []).filter((a) => a.sameForm);

    const sameBrandVariants =
      marketDrug && cachedIndex ? getSameBrandVariants(cachedIndex, marketDrug, 10) : [];

    return {
      marketDrug,
      localizedDrug,
      canonicalStrength,
      strengthLabel,
      routeLabel,
      strictLiveAlts,
      sameBrandVariants,
    };
  }, [drug, lang, isEn]);

  if (!drug || !sheetData) return null;

  const {
    marketDrug,
    localizedDrug,
    strengthLabel,
    routeLabel,
    strictLiveAlts,
    sameBrandVariants,
  } = sheetData;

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
  const currencyLabel = t('ج.م', 'EGP');
  const AltChevron = isEn ? ChevronRight : ChevronLeft;

  const safetyCards = [
    { key: 'pregnancy', label: t('الحمل', 'Pregnancy'), Icon: Baby, item: localizedDrug.safety.pregnancy },
    { key: 'lactation', label: t('الرضاعة', 'Lactation'), Icon: HeartHandshake, item: localizedDrug.safety.lactation },
    { key: 'renal', label: t('القصور الكلوي', 'Renal'), Icon: Droplets, item: localizedDrug.safety.renal },
    { key: 'hypertension', label: t('الضغط', 'Hypertension'), Icon: Activity, item: localizedDrug.safety.hypertension },
  ];

  const hasLongUses = Boolean(isAr && localizedDrug.usesArabic && localizedDrug.usesArabic.length > 260);
  const showAlternativesCard = Boolean(marketDrug || strictLiveAlts.length > 0);

  return createPortal(
    <div
      style={{ backgroundColor: `rgba(2, 6, 23, ${0.52 * backdropOpacity})` }}
      className="fixed inset-0 z-50 flex items-end justify-center backdrop-blur-md lg-backdrop transition-colors"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={t(
        `دليل الأمان والبدائل لدواء ${localizedDrug.name}`,
        `Drug safety and exact alternatives for ${localizedDrug.name}`
      )}
    >
      <div
        dir={dir}
        onClick={(e) => e.stopPropagation()}
        style={{
          transform: dragY > 0 ? `translate3d(0, ${dragY}px, 0)` : undefined,
          transition: dragging ? 'none' : 'transform 180ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className="w-full max-w-md max-h-[90dvh] flex flex-col rounded-t-[34px] lg-sheet px-5 pt-3 pb-6 safe-bottom animate-sheet-up"
      >
        {/* Drag Handle */}
        <div
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          className="py-2 -mt-1 mb-2 cursor-grab active:cursor-grabbing shrink-0 touch-none"
        >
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
                  {localizedDrug.name}
                </span>
                {localizedDrug.priceEgp && localizedDrug.priceEgp > 0 ? (
                  <span className="inline-flex items-center text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-400/30 tabular-nums">
                    {formatEgpPrice(localizedDrug.priceEgp, lang)} {currencyLabel}
                  </span>
                ) : (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                    {t('Rx دليل الأمان', 'Rx Safety Guide')}
                  </span>
                )}
              </div>

              {isAr && localizedDrug.arabicName && (
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-200 leading-snug">
                  {localizedDrug.arabicName}
                </p>
              )}

              <p
                dir="ltr"
                style={{ unicodeBidi: 'isolate' }}
                className="text-[11px] font-medium text-emerald-700 dark:text-emerald-300 break-words"
              >
                {localizedDrug.activeIngredient}
              </p>

              {(strengthLabel ||
                routeLabel ||
                localizedDrug.company ||
                (localizedDrug.oldPriceEgp && localizedDrug.oldPriceEgp > 0) ||
                (localizedDrug.units && localizedDrug.units > 1 && localizedDrug.priceEgp)) && (
                <div className="flex items-center gap-1.5 flex-wrap pt-0.5 text-[10px] text-slate-500 dark:text-slate-400">
                  {strengthLabel && (
                    <span
                      dir="ltr"
                      style={{ unicodeBidi: 'isolate' }}
                      className="px-2 py-0.5 rounded-full bg-teal-500/15 text-teal-800 dark:text-teal-200 font-bold tabular-nums"
                    >
                      {strengthLabel}
                    </span>
                  )}
                  {routeLabel && (
                    <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800/80 font-semibold">
                      {routeLabel}
                    </span>
                  )}
                  {localizedDrug.oldPriceEgp && localizedDrug.oldPriceEgp > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-slate-100/90 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400 font-semibold tabular-nums">
                      {t('السعر السابق:', 'Prev:')}{' '}
                      {formatEgpPrice(localizedDrug.oldPriceEgp, lang)} {currencyLabel}
                    </span>
                  )}
                  {localizedDrug.units &&
                    localizedDrug.units > 1 &&
                    localizedDrug.priceEgp &&
                    localizedDrug.priceEgp > 0 && (
                      <span className="px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 font-semibold tabular-nums">
                        {localizedDrug.units} {t('وحدات', 'units')} · ~
                        {formatEgpPrice(localizedDrug.priceEgp / localizedDrug.units, lang)}{' '}
                        {t('ج.م/وحدة', 'EGP/unit')}
                      </span>
                    )}
                  {localizedDrug.company && (
                    <span
                      dir="ltr"
                      style={{ unicodeBidi: 'isolate' }}
                      className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400 truncate max-w-[180px]"
                    >
                      <Building2 className="w-3 h-3 shrink-0" aria-hidden="true" />
                      <span className="truncate">{localizedDrug.company}</span>
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {!localizedDrug.id.startsWith('fallback-') && (
              <button
                type="button"
                data-sound="soft-tap"
                aria-label={
                  favorites.drugs.includes(localizedDrug.id)
                    ? t('إزالة من المفضلة', 'Remove from favorites')
                    : t('إضافة للمفضلة', 'Add to favorites')
                }
                onClick={() => toggleFavorite('drugs', localizedDrug.id)}
                className={`w-10 h-10 rounded-full lg-orb-btn flex items-center justify-center transition ${
                  favorites.drugs.includes(localizedDrug.id)
                    ? 'text-amber-500'
                    : 'text-slate-400 hover:text-amber-500'
                }`}
              >
                <Star
                  aria-hidden="true"
                  className={`w-4 h-4 ${
                    favorites.drugs.includes(localizedDrug.id) ? 'fill-amber-400' : ''
                  }`}
                />
              </button>
            )}
            <button
              type="button"
              data-sound="soft-tap"
              onClick={onClose}
              aria-label={t('إغلاق', 'Close')}
              className="w-10 h-10 rounded-full lg-orb-btn flex items-center justify-center text-slate-600 dark:text-slate-200 shrink-0"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div ref={scrollBodyRef} className="flex-1 overflow-y-auto space-y-3.5 px-0.5">
          {/* Same-Brand Other Strengths & Forms Switcher */}
          {marketDrug && sameBrandVariants.length > 0 && (
            <div className="rounded-2xl bg-slate-50/90 dark:bg-slate-800/45 border border-slate-200/75 dark:border-slate-700/55 p-3 space-y-2">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-600 dark:text-slate-300">
                <Layers className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 shrink-0" />
                <span>
                  {t(
                    'تركيزات وأشكال أخرى لنفس الاسم التجاري',
                    'Other strengths & forms of this brand'
                  )}
                </span>
              </div>
              <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar">
                <span
                  dir="ltr"
                  style={{ unicodeBidi: 'isolate' }}
                  className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-600 text-white shrink-0"
                >
                  {strengthLabel || getRouteSubtypeLabel(marketDrug.routeSubtype, lang)}
                  {marketDrug.routeSubtype === 'injectable' && marketDrug.injectableRoute === 'iv_only'
                    ? ' IV'
                    : marketDrug.routeSubtype === 'injectable' && marketDrug.injectableRoute === 'im_only'
                      ? ' IM'
                      : ''}
                </span>
                {sameBrandVariants.map((variant) => {
                  const vStr = formatStrengthDisplay(variant.canonicalStrength);
                  const vRouteTag =
                    variant.routeSubtype === 'injectable'
                      ? variant.injectableRoute === 'iv_only'
                        ? 'IV'
                        : variant.injectableRoute === 'im_only'
                          ? 'IM'
                          : t('حقن', 'Inj')
                      : variant.routeSubtype === 'oral_liquid'
                        ? t('شراب', 'Susp')
                        : variant.routeSubtype === 'oral_drops'
                          ? t('نقط', 'Drops')
                          : variant.routeSubtype === 'rectal'
                            ? t('لبوس', 'Supp')
                            : variant.routeSubtype === 'vaginal'
                              ? t('مهبلي', 'Vag')
                              : variant.routeSubtype === 'eye_drops'
                                ? t('عين', 'Eye')
                                : variant.routeSubtype === 'eye_oint'
                                  ? t('مرهم عين', 'Eye Oint')
                                  : variant.routeSubtype === 'oral_sachet'
                                    ? t('فوار', 'Sachet')
                                    : variant.routeSubtype === 'dermal_topical'
                                      ? t('موضعي', 'Topical')
                                      : variant.routeSubtype === 'inhaled_neb'
                                        ? t('نيبولايزر', 'Neb')
                                        : variant.routeSubtype === 'inhaled_mdi'
                                          ? t('بخاخ', 'Inhaler')
                                          : t('أقراص', 'Tab');

                  return (
                    <button
                      key={variant.id}
                      type="button"
                      data-sound="soft-tap"
                      onClick={() => openMarketDrugById(variant.id)}
                      className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white dark:bg-slate-900/75 text-slate-700 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700/70 hover:border-emerald-400/60 shrink-0 transition cursor-pointer"
                    >
                      <span dir="ltr" style={{ unicodeBidi: 'isolate' }}>
                        {vStr ? `${vStr} · ` : ''}
                      </span>
                      <span>{vRouteTag}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Standard Dose */}
          <div className="rounded-2xl bg-slate-50/95 dark:bg-slate-800/60 border border-slate-200/75 dark:border-slate-700/60 p-3.5 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                {t('الجرعة السريعة في الاستقبال والعيادة', 'Quick ER & Clinic Dosing')}
              </div>
            </div>
            <p className="text-xs font-semibold text-slate-800 dark:text-slate-100 leading-6">
              {localizedDrug.standardDose}
            </p>
          </div>

          {/* Uses in Arabic (Arabic UI only so English mode stays 100% clean) */}
          {isAr && localizedDrug.usesArabic && (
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
                {localizedDrug.usesArabic}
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
          {localizedDrug.isSafetyCurated === false ? (
            <div className="rounded-2xl bg-amber-50/90 dark:bg-amber-950/25 border border-amber-300/60 dark:border-amber-700/45 p-3.5 space-y-2.5">
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <p className="text-xs text-amber-950 dark:text-amber-100 leading-6">
                  {t(
                    'فحص الأمان التفصيلي (حمل / رضاعة / كلى / ضغط) لهذه المادة غير مسجل أوفلاين بعد — راجع النشرة الدوائية أو اسأل المساعد السريري.',
                    'Detailed offline safety grid (Pregnancy / Lactation / Renal / HTN) is not yet curated for this ingredient — check the package insert or ask Clinical AI.'
                  )}
                </p>
              </div>
              <button
                type="button"
                data-sound="soft-tap"
                onClick={() =>
                  askGeminiWithPrompt(
                    t(
                      `ما أمان وجرعة دواء ${localizedDrug.name}${localizedDrug.activeIngredient ? ` (${localizedDrug.activeIngredient})` : ''} في الحمل والرضاعة والقصور الكلوي والأطفال؟`,
                      `What are the clinical dosing and safety profile of ${localizedDrug.name}${localizedDrug.activeIngredient ? ` (${localizedDrug.activeIngredient})` : ''} in pregnancy, lactation, renal impairment, and pediatrics?`
                    )
                  )
                }
                className="w-full py-2.5 px-3 rounded-full bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/40 text-cyan-900 dark:text-cyan-200 font-bold text-xs flex items-center justify-center gap-1.5 active:scale-[0.98] transition-transform duration-150 ease-out"
              >
                <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>
                  {t('اسألني عن الأمان والجرعة (بحث موثّق)', 'Ask Clinical AI for Safety & Dosing')}
                </span>
              </button>
            </div>
          ) : (
            <div>
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-white mb-2">
                {localizedDrug.safety.pregnancy.level === 'avoid' ||
                localizedDrug.safety.renal.level === 'avoid' ? (
                  <ShieldAlert className="w-4 h-4 text-rose-500 shrink-0" />
                ) : (
                  <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                )}
                <span>
                  {t(
                    'فحص الأمان السريع (حمل • رضاعة • كلى • ضغط)',
                    'Rapid Safety Grid (Pregnancy • Lactation • Renal • HTN)'
                  )}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {safetyCards.map(({ key, label, Icon, item }) => {
                  const badge = getSafetyBadge(item.level, t);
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

          {/* STRICT Same-Active + Same-Strength + Compatible-Form Egyptian Market Alternatives */}
          {showAlternativesCard && (
            <div className="rounded-2xl bg-gradient-to-l from-amber-50/90 to-emerald-50/75 dark:from-amber-950/35 dark:to-emerald-950/25 border border-amber-200/75 dark:border-amber-700/40 p-3.5 space-y-2.5">
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900 dark:text-amber-200">
                    <Coins className="w-4 h-4 text-amber-500 shrink-0" />
                    <span>
                      {strengthLabel
                        ? t(
                            `البدائل (نفس المادة الفعالة ونفس التركيز: ${strengthLabel})`,
                            `Alternatives (Same Active & Exact Strength: ${strengthLabel})`
                          )
                        : t(
                            'البدائل (نفس المادة الفعالة والشكل الدوائي)',
                            'Alternatives (Same Active & Dosage Form)'
                          )}
                    </span>
                  </div>
                  <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-900 dark:text-amber-200 tabular-nums shrink-0">
                    {strictLiveAlts.length}
                  </span>
                </div>
              </div>

              {strictLiveAlts.length === 0 ? (
                <div className="rounded-xl bg-white/75 dark:bg-slate-900/55 px-3 py-2.5 text-xs text-slate-600 dark:text-slate-300 leading-5">
                  {strengthLabel
                    ? t(
                        `لا توجد مثائل أخرى مسعّرة في السوق المصري بنفس المادة الفعالة ونفس التركيز (${strengthLabel}) ونفس الشكل الدوائي.`,
                        `No other priced products in Egypt share this exact active ingredient, strength (${strengthLabel}), and dosage form.`
                      )
                    : t(
                        'لا توجد مثائل أخرى مسعّرة في السوق المصري بنفس المادة الفعالة والشكل الدوائي.',
                        'No other priced products in Egypt share this exact active ingredient and dosage form.'
                      )}
                </div>
              ) : (
                <div className="space-y-1.5">
                  {strictLiveAlts.map((alt) => {
                    const savings =
                      localizedDrug.priceEgp && localizedDrug.priceEgp > alt.priceEgp
                        ? Math.round((localizedDrug.priceEgp - alt.priceEgp) * 100) / 100
                        : 0;
                    const altMarket = getCachedEgyptianDrugsIndex()?.byId.get(alt.marketId);
                    const altRouteLabel = altMarket
                      ? getRouteSubtypeLabel(altMarket.routeSubtype, lang)
                      : t('نفس الشكل والتركيز', 'Exact Form & Strength');
                    return (
                      <button
                        key={alt.marketId}
                        type="button"
                        data-sound="term"
                        onClick={() => openMarketDrugById(alt.marketId)}
                        className={`w-full ${
                          isEn ? 'text-left' : 'text-right'
                        } rounded-xl bg-white/85 dark:bg-slate-900/65 hover:bg-white dark:hover:bg-slate-900 border border-transparent hover:border-emerald-400/50 px-3 py-2 text-xs flex items-center justify-between gap-2 transition active:scale-[0.99] cursor-pointer`}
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
                            <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                              {strengthLabel
                                ? t(`نفس التركيز · ${strengthLabel}`, `Exact · ${strengthLabel}`)
                                : altRouteLabel}
                            </span>
                          </div>
                          {isAr && alt.arabicName && (
                            <div className="text-[11px] text-slate-600 dark:text-slate-300 truncate mt-0.5">
                              {alt.arabicName}
                            </div>
                          )}
                          {isEn && alt.company && (
                            <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                              {alt.company} · {altRouteLabel}
                            </div>
                          )}
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <div className={isEn ? 'text-right' : 'text-left'}>
                            <div className="font-extrabold text-emerald-700 dark:text-emerald-300 text-xs tabular-nums">
                              {formatEgpPrice(alt.priceEgp, lang)} {currencyLabel}
                            </div>
                            {savings >= 1 && (
                              <div className="text-[9px] font-bold text-amber-700 dark:text-amber-300 tabular-nums">
                                {t(
                                  `أوفر ${formatEgpPrice(savings, lang)} ج.م`,
                                  `Save ${formatEgpPrice(savings, lang)} EGP`
                                )}
                              </div>
                            )}
                          </div>
                          <AltChevron className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* Curated Hospital Notes & Clinical Alternatives */}
          {localizedDrug.economicAlternatives.length > 0 && (
            <div className="rounded-2xl bg-slate-50/90 dark:bg-slate-800/45 border border-slate-200/75 dark:border-slate-700/50 p-3.5 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-100">
                <BadgeCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>
                  {t('ملاحظات وبدائل الاستقبال والمستشفى', 'ER & Hospital Formulary Notes')}
                </span>
              </div>
              <div className="space-y-1.5">
                {localizedDrug.economicAlternatives.map((alt, idx) => (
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
          {!localizedDrug.id.startsWith('fallback-') && (
            <div>
              {!noteOpen ? (
                <button
                  type="button"
                  data-sound="soft-tap"
                  onClick={() => setNoteOpen(true)}
                  className="inline-flex items-center gap-1.5 text-[11px] font-bold text-amber-700 dark:text-amber-300 px-2.5 py-1.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/15 transition cursor-pointer"
                >
                  <StickyNote className="w-3.5 h-3.5" />
                  <span>{t('إضافة ملاحظتي عن الدواء', 'Add personal drug note')}</span>
                </button>
              ) : (
                <div className="rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/70 dark:border-amber-800/40 p-2.5 space-y-1.5">
                  <div className="text-[10px] font-bold text-amber-800 dark:text-amber-200 flex items-center gap-1">
                    <StickyNote className="w-3 h-3" />
                    <span>
                      {t(
                        'ملاحظتي عن الدواء (تحفظ في شنطة الشفت)',
                        'My drug note (saved to Shift Bag)'
                      )}
                    </span>
                  </div>
                  <textarea
                    rows={2}
                    value={personalNotes[`drug:${localizedDrug.id}`] || ''}
                    onChange={(e) => setPersonalNote(`drug:${localizedDrug.id}`, e.target.value)}
                    placeholder={t(
                      'اكتب جرعة أو ملاحظة سعر أو بديل متوفر...',
                      'Write a dosing pearl, ward stock note, or preferred brand...'
                    )}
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
          className="mt-4 w-full py-3.5 rounded-full bg-gradient-to-l from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-sm border border-emerald-300/35 shadow-[inset_0_1.5px_0_rgba(255,255,255,0.35),0_10px_24px_-8px_rgba(16,185,129,0.52)] active:scale-[0.98] transition shrink-0 cursor-pointer"
        >
          {t('تمام، اطمئنيت ✓', 'Got it ✓')}
        </button>
      </div>
    </div>,
    document.body
  );
};
