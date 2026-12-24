import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  Languages,
  Repeat2,
  Search,
  ShieldAlert,
  Sparkles,
  Star,
  Stethoscope,
  StickyNote,
  X,
} from 'lucide-react';
import { RX_CATEGORIES, RX_TEMPLATES } from '../data/rxTemplates';
import {
  getLocalizedRxTemplate,
  RX_CATEGORY_EN,
  RX_TEMPLATES_EN,
} from '../data/rxTemplatesEn';
import { useLanguage, type AppLanguage } from '../i18n';
import { useApp } from '../context/AppContext';
import { normalizeQuery } from '../lib/storage';
import { useDebouncedValue } from '../hooks/useDebouncedValue';
import { MedicalText } from './MedicalText';
import type { GlossaryTerm, RxDrugRole, RxSetting, RxTemplate } from '../types';

type SettingFilter = 'all' | 'er' | 'clinic' | 'favorites';

export interface RxTemplatesViewProps {
  onBack?: () => void;
  onDrugClick?: (drugName: string, contextText?: string) => void;
}

const SETTING_META: Record<
  RxSetting,
  {
    shortLabelAr: string;
    shortLabelEn: string;
    labelAr: string;
    labelEn: string;
    dotCls: string;
    badgeCls: string;
  }
> = {
  er: {
    shortLabelAr: 'استقبال',
    shortLabelEn: 'ER',
    labelAr: 'طوارئ واستقبال',
    labelEn: 'Emergency / ER',
    dotCls: 'bg-rose-500',
    badgeCls:
      'bg-rose-50 text-rose-700 border-rose-200/80 dark:bg-rose-500/12 dark:text-rose-300 dark:border-rose-400/25',
  },
  clinic: {
    shortLabelAr: 'عيادة',
    shortLabelEn: 'Clinic',
    labelAr: 'عيادة وخروج',
    labelEn: 'Outpatient Clinic',
    dotCls: 'bg-teal-600 dark:bg-teal-400',
    badgeCls:
      'bg-teal-50/80 text-teal-800 border-teal-200/80 dark:bg-teal-500/12 dark:text-teal-300 dark:border-teal-400/25',
  },
  both: {
    shortLabelAr: 'استقبال ← بيت',
    shortLabelEn: 'ER → Home',
    labelAr: 'استقبال ← بيت',
    labelEn: 'ER → Home',
    dotCls: 'bg-sky-500',
    badgeCls:
      'bg-sky-50/90 text-sky-800 border-sky-200/80 dark:bg-sky-500/12 dark:text-sky-300 dark:border-sky-400/25',
  },
};

const ROLE_META: Record<
  RxDrugRole,
  { labelAr: string; labelEn: string; cls: string }
> = {
  er_stat: {
    labelAr: 'أمر فوري STAT',
    labelEn: 'ER STAT Order',
    cls: 'bg-rose-50 text-rose-700 border-rose-200/80 dark:bg-rose-500/12 dark:text-rose-300 dark:border-rose-400/25',
  },
  first_line: {
    labelAr: 'خط أول',
    labelEn: 'First-Line',
    cls: 'bg-teal-50 text-teal-800 border-teal-200/80 dark:bg-teal-500/15 dark:text-teal-200 dark:border-teal-400/25',
  },
  alternative: {
    labelAr: 'بديل (اختر واحداً)',
    labelEn: 'Alternative (Pick One)',
    cls: 'bg-slate-100/90 text-slate-700 border-slate-200/80 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
  },
  adjunct: {
    labelAr: 'داعم / مسكن',
    labelEn: 'Adjunct / Supportive',
    cls: 'bg-slate-50 text-slate-600 border-slate-200/70 dark:bg-slate-800/70 dark:text-slate-400 dark:border-slate-700/70',
  },
};

const RX_SEARCH_SYNONYMS: Record<string, string[]> = {
  كروب: ['croup', 'خناق'],
  لوز: ['tonsillitis', 'لوزتين'],
  زايده: ['appendicitis', 'زائده'],
  الزايده: ['appendicitis', 'زائده'],
  ضغط: ['hypertension', 'preeclampsia'],
  سكر: ['diabetes', 'dka', 'hypoglycemia'],
  سخونيه: ['fever', 'حراره'],
  حراره: ['fever', 'سخونيه'],
  جلطه: ['stemi', 'dvt', 'stroke'],
  ربو: ['asthma'],
  دوالي: ['variceal', 'ugib'],
  مسالك: ['uti', 'cystitis', 'pyelonephritis'],
  نزله: ['gastroenteritis', 'اسهال'],
  حساسيه: ['anaphylaxis', 'allergic', 'urticaria'],
  مغص: ['colic', 'ibs'],
  انيميا: ['anemia', 'ida', 'g6pd'],
  فول: ['g6pd'],
  حمل: ['pregnancy', 'preeclampsia', 'hyperemesis', 'pph'],
  صفراء: ['jaundice'],
  اذن: ['otitis', 'aom'],
  جيوب: ['sinusitis'],
  قرحه: ['gerd', 'pylori', 'ulcer'],
  معده: ['gerd', 'pylori', 'gastritis'],
  نقرس: ['gout'],
  صداع: ['migraine', 'tension headache', 'trigeminal'],
  دوخه: ['bppv', 'vertigo', 'دوار'],
  ديدان: ['pinworms', 'enterobius'],
  جديري: ['varicella'],
  جرب: ['scabies'],
  حرق: ['burn'],
  خراج: ['abscess'],
  بواسير: ['hemorrhoids', 'fissure'],
  عين: ['conjunctivitis', 'dry eye', 'stye', 'corneal'],
  غله: ['aluminum phosphide', 'حبه الغله'],
  مبيد: ['organophosphate', 'atropine'],
  مبيدات: ['organophosphate', 'atropine'],
  عقرب: ['scorpion', 'prazosin'],
  ثعبان: ['snake', 'antivenom'],
  سعار: ['rabies', 'erig'],
  كلب: ['rabies', 'dog bite'],
  عقره: ['rabies', 'dog bite'],
  سحايا: ['meningitis'],
  صوديوم: ['hyponatremia'],
  غده: ['thyroid', 'adrenal'],
  درقيه: ['thyroid'],
  كظريه: ['adrenal'],
  انعاش: ['acls', 'cardiac arrest'],
  توقف: ['cardiac arrest', 'acls'],
  رعاف: ['epistaxis'],
  انسداد: ['obstruction', 'ischemia'],
  خصيه: ['torsion'],
  مشيمه: ['previa', 'abruption'],
  تشنج: ['seizure', 'epilepticus', 'eclampsia', 'tetany'],
  نزيف: ['hemorrhage', 'ugib', 'pph', 'epistaxis', 'ectopic'],
  تسمم: ['sepsis', 'preeclampsia', 'poison', 'phosphide', 'organophosphate', 'naloxone'],
  تينيا: ['tinea', 'pityriasis'],
  فطريات: ['tinea', 'candida', 'thrush'],
  اكزيما: ['eczema', 'dermatitis'],
  حزام: ['zoster', 'shingles'],
  سابع: ['bell', 'palsy'],
  عصب: ['bell', 'palsy', 'zoster'],
  حفاض: ['diaper', 'zinc oxide'],
  تسلخات: ['diaper', 'candida'],
  كساح: ['rickets', 'vitamin d'],
  عظام: ['rickets', 'osteoarthritis'],
  خشونه: ['osteoarthritis'],
  ركبه: ['osteoarthritis', 'knee'],
  ترامادول: ['naloxone', 'opioid', 'tramadol'],
  سخان: ['cohb', 'carbon monoxide'],
  كربون: ['cohb', 'carbon monoxide'],
  تباطؤ: ['bradycardia', 'av block'],
  بطء: ['bradycardia', 'av block'],
  تكزز: ['tetany', 'hypocalcemia'],
  كالسيوم: ['hypocalcemia', 'tetany'],
  بوتاسيوم: ['hyperkalemia', 'hypokalemia', 'kcl'],
  قرنيه: ['corneal', 'chemical eye'],
  كلور: ['corrosives', 'chemical eye'],
  كوليسترول: ['dyslipidemia', 'statin'],
  دهون: ['dyslipidemia', 'masld', 'fatty liver'],
  فيتامين: ['vitamin d', 'b12'],
  اعصاب: ['neuropathy', 'trigeminal', 'carpal'],
  تنميل: ['neuropathy', 'carpal', 'b12'],
  خامس: ['trigeminal'],
  قلب: ['hfref', 'stemi', 'pulmonary edema', 'bradycardia'],
  قلق: ['gad', 'ssri'],
  اكتئاب: ['depression', 'ssri'],
  ارق: ['insomnia', 'melatonin'],
  شباب: ['acne', 'adapalene'],
  قشره: ['seborrheic', 'dandruff'],
  سمكه: ['warts', 'verruca', 'collomak'],
  ثؤلول: ['warts', 'verruca'],
  شوكه: ['plantar fasciitis'],
  كعب: ['plantar fasciitis'],
  رسغي: ['carpal tunnel'],
  شعيره: ['stye', 'blepharitis'],
  طمث: ['dysmenorrhea', 'aub'],
  دوره: ['dysmenorrhea', 'aub', 'pcos'],
  تكيس: ['pcos'],
  منع: ['contraception', 'cerazette'],
  هشاشه: ['osteoporosis', 'alendronate'],
  بروستاتا: ['prostatitis', 'bph'],
  بربخ: ['epididymo'],
  شمع: ['ear wax', 'cerumen'],
  بحه: ['laryngitis'],
  كبد: ['masld', 'fatty liver', 'cirrhosis', 'encephalopathy'],
  تبول: ['enuresis', 'minirin'],
  تطعيم: ['vaccination', 'moh'],
  تطعيمات: ['vaccination', 'moh'],
  فطام: ['weaning'],
  appendisitis: ['appendicitis'],
  cholesystitis: ['cholecystitis'],
  مراره: ['cholecystitis', 'biliary', 'cholangitis'],
  ماريفان: ['marevan', 'warfarin', 'inr'],
  سيوله: ['marevan', 'warfarin', 'inr', 'clexane'],
  جريفز: ['graves', 'hyperthyroidism'],
  ضرس: ['dental abscess'],
  اسنان: ['dental abscess'],
  هربس: ['herpes', 'zoster'],
  قسطره: ['cauti', 'foley'],
  كتف: ['rotator cuff', 'frozen shoulder'],
  كوع: ['tennis elbow'],
  رقبه: ['cervical'],
  اظافر: ['onychomycosis'],
  صدفيه: ['psoriasis'],
  شعر: ['alopecia', 'minoxidil', 'dandruff'],
  منجليه: ['sickle cell'],
  رضاعه: ['breastfeeding', 'mastitis'],
  حلمات: ['breastfeeding', 'nipples'],
  انغلاف: ['intussusception'],
  بواب: ['pyloric stenosis'],
  شمس: ['heat stroke'],
  غرق: ['drowning'],
  مزمار: ['epiglottitis'],
  شرقه: ['choking', 'heimlich'],
  هياج: ['agitation', 'haloperidol'],
  ذهان: ['agitation', 'haloperidol'],
  htn: ['hypertension', 'preeclampsia', 'amlodipine'],
  bp: ['hypertension', 'preeclampsia'],
  hf: ['hfref', 'pulmonary edema', 'heart failure'],
  mi: ['stemi', 'acs', 'aspirin'],
  sob: ['asthma', 'copd', 'pulmonary edema', 'pe'],
  uti: ['cystitis', 'pyelonephritis', 'cauti'],
  pe: ['pulmonary embolism', 'massive pe', 'alteplase'],
  dvt: ['deep vein thrombosis', 'clexane', 'rivaroxaban'],
};

const PAGE_SIZE = 36;

function stripBoldMarkers(text: string): string {
  return text.replace(/\*\*/g, '').replace(/`/g, '');
}

function stripLeadingOrderNumber(text: string): string {
  return text.replace(/^\s*\d+\)\s*/, '');
}

function getCategoryLabel(category: string, lang: AppLanguage): string {
  if (lang === 'en') {
    return RX_CATEGORY_EN[category] || category;
  }
  return category;
}

// Bilingual search haystacks (matches Arabic AND English terms regardless of active UI language)
const RX_SEARCH_HAYSTACKS = new Map<string, string>(
  RX_TEMPLATES.map((item) => {
    const en = RX_TEMPLATES_EN[item.id];
    const enCat = RX_CATEGORY_EN[item.category] || '';
    const enPart = en
      ? `${en.title} ${en.complaint} ${enCat} ${en.prescription
          .map((p) => `${p.drug} ${p.dose} ${p.egpNote || ''}`)
          .join(' ')} ${(en.alternatives || []).join(' ')} ${(en.neverDo || []).join(' ')}`
      : enCat;
    const arPart = `${item.title} ${normalizeQuery(item.title)} ${item.complaint} ${normalizeQuery(item.complaint)} ${item.category} ${item.prescription
      .map((p) => `${p.drug} ${normalizeQuery(p.drug)} ${p.dose} ${p.egpNote || ''}`)
      .join(' ')} ${(item.alternatives || []).join(' ')} ${(item.neverDo || []).join(' ')}`;
    return [item.id, `${arPart} ${enPart}`.toLowerCase()];
  })
);

function buildLocalContextSnippet(fullPlainText: string, centerOffset: number, radius = 65): string {
  const start = Math.max(0, centerOffset - radius);
  const end = Math.min(fullPlainText.length, centerOffset + radius);
  return fullPlainText.slice(start, end).trim();
}

const FormattedRxText: React.FC<{
  text: string;
  fallbackContext?: string;
  onSelectTerm: (term: GlossaryTerm) => void;
  onSelectDrug: (drugName: string, contextText?: string) => void;
}> = ({ text, fallbackContext, onSelectTerm, onSelectDrug }) => {
  const cleaned = text.replace(/`([^`]+)`/g, '$1');
  const fullPlain = stripBoldMarkers(cleaned);
  const parts = cleaned.split(/(\*\*[^*]+\*\*)/g);

  // Track plain-text offset of each bold/plain segment so clicking a drug inside **Brand**
  // still sees adjacent strength/route cues (e.g. "500mg", "15mg/5ml", "IV") right outside **...**
  let runningPlainOffset = 0;

  return (
    <>
      {parts.map((part, i) => {
        const isBold = part.startsWith('**') && part.endsWith('**') && part.length > 4;
        const inner = isBold ? part.slice(2, -2) : part;
        const segmentStart = runningPlainOffset;
        runningPlainOffset += inner.length;

        const handleDrugWithContext = (drugName: string, localCtx?: string) => {
          const trimmedLocal = (localCtx || '').trim();
          const strengthCueRe =
            /\d|%|mg|mcg|ml|iu|iv|im|po|sc|sl|neb|شراب|قرص|أمبول|نقط|كريم|مرهم|بخاخ/i;
          // Preserve MedicalText's exact token-centered snippet when it already includes surrounding cues;
          // expand into the surrounding line snippet when **bold** isolated just the brand name
          const hasSurroundingCues =
            trimmedLocal.length > drugName.length + 12 && strengthCueRe.test(trimmedLocal);
          let ctx = hasSurroundingCues
            ? trimmedLocal
            : buildLocalContextSnippet(fullPlain, segmentStart + Math.floor(inner.length / 2));
          if (!strengthCueRe.test(ctx) && fallbackContext) {
            ctx = `${ctx} ${fallbackContext}`.trim();
          }
          onSelectDrug(drugName, ctx);
        };

        if (isBold) {
          return (
            <strong key={i} className="font-bold text-[#0F172A] dark:text-[#F8FAFC]">
              <MedicalText
                text={inner}
                onSelectTerm={onSelectTerm}
                onSelectDrug={handleDrugWithContext}
                plainInline
              />
            </strong>
          );
        }
        return (
          <MedicalText
            key={i}
            text={part}
            onSelectTerm={onSelectTerm}
            onSelectDrug={handleDrugWithContext}
            plainInline
          />
        );
      })}
    </>
  );
};

function formatRxForClipboard(rx: RxTemplate, activeLang: AppLanguage): string {
  const isEnglish = activeLang === 'en';
  const lines: string[] = [];
  lines.push(`℞ ${rx.title}`);
  lines.push(
    `${isEnglish ? 'Complaint / Presentation' : 'التشخيص/الشكوى'}: ${stripBoldMarkers(rx.complaint)}`
  );
  lines.push('');
  lines.push(isEnglish ? 'Prescription Orders:' : 'الأدوية والجرعات:');
  rx.prescription.forEach((p, idx) => {
    const roleMeta = p.role ? ROLE_META[p.role] : null;
    const roleTxt = roleMeta
      ? ` [${isEnglish ? roleMeta.labelEn : roleMeta.labelAr}]`
      : '';
    lines.push(`${idx + 1}. ${stripLeadingOrderNumber(stripBoldMarkers(p.drug))}${roleTxt}`);
    lines.push(
      isEnglish
        ? `   • Dose: ${stripBoldMarkers(p.dose)} | Duration: ${p.duration}`
        : `   • الجرعة: ${stripBoldMarkers(p.dose)} | المدة: ${p.duration}`
    );
  });
  if (rx.alternatives && rx.alternatives.length > 0) {
    lines.push('');
    lines.push(
      isEnglish
        ? 'Alternatives (Allergy / Pregnancy / Renal):'
        : 'بدائل الحساسية / الحمل / الكلى:'
    );
    rx.alternatives.forEach((alt) => lines.push(`• ${stripBoldMarkers(alt)}`));
  }
  if (rx.neverDo && rx.neverDo.length > 0) {
    lines.push('');
    lines.push(isEnglish ? '⚠️ Never Do (Fatal Traps):' : '⚠️ ممنوعات قاتلة:');
    rx.neverDo.forEach((n) => lines.push(`• ${stripBoldMarkers(n)}`));
  }
  if (rx.disposition) {
    lines.push('');
    lines.push(`${isEnglish ? 'Disposition' : 'القرار'}: ${stripBoldMarkers(rx.disposition)}`);
  }
  if (rx.patientAdvice.length > 0) {
    lines.push('');
    lines.push(isEnglish ? 'Patient Advice:' : 'نصائح للمريض:');
    rx.patientAdvice.forEach((a) => lines.push(`• ${stripBoldMarkers(a)}`));
  }
  if (rx.redFlags.length > 0) {
    lines.push('');
    lines.push(
      isEnglish
        ? 'Red Flags (Return to ER Immediately):'
        : 'علامات العودة الفورية للاستقبال:'
    );
    rx.redFlags.forEach((rf) => lines.push(`• ${stripBoldMarkers(rf)}`));
  }
  if (rx.evidenceSource) {
    lines.push('');
    lines.push(`${isEnglish ? 'Evidence' : 'الدليل'}: ${rx.evidenceSource}`);
  }
  lines.push('');
  lines.push(
    isEnglish
      ? '— Etmaen Audited Clinical Rx Archive (For medical education & clinical decision support only).'
      : '— أرشيف روشتات «اِطْمَئِنّ» المُدقّق طبياً (للتعليم ودعم القرار السريري فقط).'
  );
  return lines.join('\n');
}

export const RxTemplatesView: React.FC<RxTemplatesViewProps> = ({ onBack, onDrugClick }) => {
  const { lang, isEn, dir, t } = useLanguage();
  const {
    openGlossaryTerm,
    openDrugByName,
    askGeminiWithPrompt,
    favorites,
    toggleFavorite,
    personalNotes,
    setPersonalNote,
    selectedRxId,
    setSelectedRxId,
    showToast,
  } = useApp();

  const [search, setSearch] = useState('');
  const debouncedSearch = useDebouncedValue(search, 120);
  const [settingFilter, setSettingFilter] = useState<SettingFilter>('all');
  const [selectedCat, setSelectedCat] = useState<string>('الكل');
  const [activeRxId, setActiveRxId] = useState<string | null>(null);
  const [rxLang, setRxLang] = useState<AppLanguage>(lang);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Per-detail collapsible reference panels (keep initial prescription view ultra-clean)
  const [openPanels, setOpenPanels] = useState<{
    alternatives: boolean;
    advice: boolean;
    redFlags: boolean;
    note: boolean;
  }>({
    alternatives: false,
    advice: false,
    redFlags: false,
    note: false,
  });

  const savedScrollYRef = useRef(0);
  const copyTimerRef = useRef<number | null>(null);

  const handleDrugClick = useCallback(
    (drugName: string, contextText?: string) => {
      if (onDrugClick) {
        onDrugClick(drugName, contextText);
        return;
      }
      (openDrugByName as (name: string, contextText?: string) => void)(drugName, contextText);
    },
    [onDrugClick, openDrugByName]
  );

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  // Sync in-Rx language override whenever global app language changes or a new Rx is opened
  useEffect(() => {
    setRxLang(lang);
  }, [lang, activeRxId]);

  // Handle deep-linking from Global Search or Shift Bag directly into the full-focus Reader View
  useEffect(() => {
    if (selectedRxId) {
      savedScrollYRef.current = window.scrollY;
      setActiveRxId(selectedRxId);
      setSettingFilter('all');
      setSelectedCat('الكل');
      setSelectedRxId(null);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [selectedRxId, setSelectedRxId]);

  // Reset pagination when filter or search changes
  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [debouncedSearch, settingFilter, selectedCat]);

  const activeRx = useMemo(
    () => (activeRxId ? RX_TEMPLATES.find((r) => r.id === activeRxId) ?? null : null),
    [activeRxId]
  );

  const localizedActiveRx = useMemo(
    () => (activeRx ? getLocalizedRxTemplate(activeRx, rxLang) : null),
    [activeRx, rxLang]
  );

  // Reset collapsible secondary panels whenever a new Rx is opened (auto-open note only if user saved one)
  useEffect(() => {
    if (!activeRx) return;
    const hasSavedNote = Boolean((personalNotes[`rx:${activeRx.id}`] || '').trim());
    setOpenPanels({
      alternatives: false,
      advice: false,
      redFlags: false,
      note: hasSavedNote,
    });
  }, [activeRx?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const openRxDetail = (rxId: string) => {
    savedScrollYRef.current = window.scrollY;
    setRxLang(lang);
    setActiveRxId(rxId);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const closeRxDetail = () => {
    setActiveRxId(null);
    window.requestAnimationFrame(() => {
      window.scrollTo({ top: savedScrollYRef.current, behavior: 'instant' as ScrollBehavior });
    });
  };

  const settingFilteredBase = useMemo(() => {
    return RX_TEMPLATES.filter((item) => {
      if (settingFilter === 'favorites') return favorites.rx.includes(item.id);
      if (settingFilter === 'er') return item.setting === 'er' || item.setting === 'both';
      if (settingFilter === 'clinic') return item.setting === 'clinic' || item.setting === 'both';
      return true;
    });
  }, [settingFilter, favorites.rx]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { الكل: settingFilteredBase.length };
    for (const c of RX_CATEGORIES) counts[c] = 0;
    for (const item of settingFilteredBase) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    }
    return counts;
  }, [settingFilteredBase]);

  const filteredRx = useMemo(() => {
    const rawQ = debouncedSearch.trim().toLowerCase();
    const normQ = normalizeQuery(rawQ);
    const expandedTerms = [rawQ, normQ];
    if (normQ) {
      for (const [key, syns] of Object.entries(RX_SEARCH_SYNONYMS)) {
        if (normQ.includes(key)) {
          expandedTerms.push(...syns);
        }
      }
    }
    const uniqueTerms = Array.from(new Set(expandedTerms.filter(Boolean)));

    return settingFilteredBase.filter((item) => {
      if (selectedCat !== 'الكل' && item.category !== selectedCat) return false;
      if (!rawQ) return true;
      const haystack = RX_SEARCH_HAYSTACKS.get(item.id) || '';
      return uniqueTerms.some((term) => haystack.includes(term));
    });
  }, [settingFilteredBase, selectedCat, debouncedSearch]);

  const erCount = useMemo(
    () => RX_TEMPLATES.filter((r) => r.setting === 'er' || r.setting === 'both').length,
    []
  );
  const clinicCount = useMemo(
    () => RX_TEMPLATES.filter((r) => r.setting === 'clinic' || r.setting === 'both').length,
    []
  );

  const handleCopyRx = (rx: RxTemplate, targetLang: AppLanguage) => {
    void navigator.clipboard?.writeText(formatRxForClipboard(rx, targetLang));
    showToast(targetLang === 'en' ? 'Prescription copied' : 'تم نسخ الروشتة', 'success');
    setCopiedId(rx.id);
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedId((prev) => (prev === rx.id ? null : prev));
      copyTimerRef.current = null;
    }, 1800);
  };

  // ============================================================================
  // VIEW B: DEDICATED FULL-FOCUS CLINICAL PRESCRIPTION READER (Distraction-Free)
  // ============================================================================
  if (activeRx && localizedActiveRx) {
    const isRxEn = rxLang === 'en';
    const rxDir: 'ltr' | 'rtl' = isRxEn ? 'ltr' : 'rtl';
    const tRx = (ar: string, en: string) => (isRxEn ? en : ar);
    const starred = favorites.rx.includes(activeRx.id);
    const noteKey = `rx:${activeRx.id}`;
    const savedNote = personalNotes[noteKey] || '';
    const settingMeta = localizedActiveRx.setting ? SETTING_META[localizedActiveRx.setting] : null;
    const isCopied = copiedId === activeRx.id;
    const BackIcon = isRxEn ? ArrowLeft : ArrowRight;

    return (
      <div dir={rxDir} className="space-y-4 animate-fade-in">
        {/* Clean Single Sticky Reader Toolbar with Compact Inline EN / عربي Toggle */}
        <div className="sticky top-[calc(max(env(safe-area-inset-top),0.65rem)+64px)] z-20 flex items-center justify-between gap-1.5 rounded-full bg-white/95 dark:bg-[#1E293B]/95 backdrop-blur-md border border-slate-200/80 dark:border-slate-700/80 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.08)] px-2 py-1.5">
          <button
            type="button"
            data-sound="soft-tap"
            onClick={closeRxDetail}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-[13px] font-semibold text-[#0F172A] dark:text-[#F1F5F9] hover:bg-slate-100 dark:hover:bg-slate-800 active:scale-[0.98] transition-colors cursor-pointer shrink-0"
          >
            <BackIcon className="w-4 h-4 text-[#475569] dark:text-[#94A3B8]" aria-hidden="true" />
            <span>{tRx('كل الروشتات', 'All Rx')}</span>
          </button>

          <div className="flex items-center gap-1 shrink-0">
            {/* Compact Inline In-Rx Language Switcher Pill (عربي | EN) */}
            <button
              type="button"
              data-sound="soft-tap"
              onClick={() => setRxLang((prev) => (prev === 'ar' ? 'en' : 'ar'))}
              aria-label={
                isRxEn ? 'تبديل لغة الروشتة إلى العربية' : 'Switch prescription language to English'
              }
              title={isRxEn ? 'عرض الروشتة بالعربية' : 'View Rx in English'}
              dir="ltr"
              className="inline-flex items-center gap-0.5 px-1.5 py-1 rounded-full bg-slate-100/95 dark:bg-slate-800/95 border border-slate-200/80 dark:border-slate-700/80 text-[11px] font-bold hover:border-teal-400/70 dark:hover:border-teal-400/50 active:scale-[0.97] transition-all cursor-pointer shrink-0"
            >
              <Languages
                className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 ml-0.5 mr-0.5 shrink-0"
                aria-hidden="true"
              />
              <span
                className={`px-1.5 py-0.5 rounded-full leading-none transition-colors ${
                  !isRxEn
                    ? 'bg-white dark:bg-slate-700 text-teal-700 dark:text-teal-300 shadow-[0_1px_2px_rgba(15,23,42,0.1)]'
                    : 'text-[#64748B] dark:text-[#94A3B8]'
                }`}
              >
                عربي
              </span>
              <span
                className={`px-1.5 py-0.5 rounded-full leading-none transition-colors ${
                  isRxEn
                    ? 'bg-white dark:bg-slate-700 text-teal-700 dark:text-teal-300 shadow-[0_1px_2px_rgba(15,23,42,0.1)]'
                    : 'text-[#64748B] dark:text-[#94A3B8]'
                }`}
              >
                EN
              </span>
            </button>

            <button
              type="button"
              data-sound="soft-tap"
              onClick={() => handleCopyRx(localizedActiveRx, rxLang)}
              aria-label={tRx('نسخ الروشتة', 'Copy Prescription')}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-[12.5px] font-semibold text-[#334155] dark:text-[#CBD5E1] hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              {isCopied ? (
                <Check className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" aria-hidden="true" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-[#64748B] dark:text-[#94A3B8]" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">
                {isCopied ? tRx('تم النسخ', 'Copied') : tRx('نسخ', 'Copy')}
              </span>
            </button>

            <button
              type="button"
              data-sound="soft-tap"
              aria-label={
                starred
                  ? tRx('إزالة من المفضلة', 'Remove from Favorites')
                  : tRx('حفظ في شنطة الشفت', 'Save to Shift Bag')
              }
              onClick={() => toggleFavorite('rx', activeRx.id)}
              className={`w-8 h-8 rounded-full flex items-center justify-center transition active:scale-90 cursor-pointer ${
                starred
                  ? 'bg-amber-400/15 text-amber-500'
                  : 'text-[#64748B] dark:text-[#94A3B8] hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-amber-500'
              }`}
            >
              <Star className={`w-4 h-4 ${starred ? 'fill-amber-400' : ''}`} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Spacious Paper-Like Prescription Sheet (Zero Box-Inside-Box Clutter) */}
        <article
          dir={rxDir}
          className={`rounded-[24px] bg-white dark:bg-[#1E293B] border border-slate-200/80 dark:border-slate-800 shadow-[0_4px_24px_-10px_rgba(15,23,42,0.06)] px-5 py-5 sm:px-7 sm:py-6 space-y-6 ${
            isRxEn ? 'text-left' : 'text-right'
          }`}
        >
          {/* 1. Calm Header & Clinical Trigger */}
          <header className="space-y-2.5 pb-4 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2 flex-wrap text-[12px]">
              {settingMeta && (
                <span
                  className={`inline-flex items-center gap-1.5 font-semibold px-2.5 py-0.5 rounded-full border ${settingMeta.badgeCls}`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${settingMeta.dotCls}`} aria-hidden="true" />
                  <span>{isRxEn ? settingMeta.labelEn : settingMeta.labelAr}</span>
                </span>
              )}
              <span className="font-medium text-[#64748B] dark:text-[#94A3B8]">
                {getCategoryLabel(localizedActiveRx.category, rxLang)}
              </span>
              {localizedActiveRx.evidenceSource && (
                <span className="text-[#64748B] dark:text-[#94A3B8]">
                  · {tRx('الدليل:', 'Evidence:')} {localizedActiveRx.evidenceSource}
                </span>
              )}
            </div>

            <h2 className="text-[19px] font-bold text-[#0F172A] dark:text-[#F8FAFC] leading-[1.45]">
              <MedicalText
                text={localizedActiveRx.title}
                onSelectTerm={openGlossaryTerm}
                onSelectDrug={handleDrugClick}
                plainInline
                highlightDrugs={false}
              />
            </h2>

            <p className="text-[14px] text-[#475569] dark:text-[#94A3B8] leading-[1.85]">
              <span className={`font-semibold text-[#334155] dark:text-[#CBD5E1] ${isRxEn ? 'mr-1.5' : 'ml-1.5'}`}>
                {tRx('الشكوى:', 'Complaint:')}
              </span>
              <MedicalText
                text={localizedActiveRx.complaint}
                onSelectTerm={openGlossaryTerm}
                onSelectDrug={handleDrugClick}
                plainInline
              />
            </p>
          </header>

          {/* 2. Prescription Orders — Clean Numbered Flow with Hairline Dividers */}
          <section className="space-y-1">
            <div className="flex items-baseline justify-between gap-2 pb-1 flex-wrap">
              <h3 className="text-[13px] font-bold text-[#0F172A] dark:text-[#F1F5F9] tracking-tight">
                {tRx('℞ الأوامر والروشتة المعتمدة', '℞ Prescription Orders')}
              </h3>
              <span className="text-[11.5px] text-[#64748B] dark:text-[#94A3B8]">
                {tRx('اضغط أي دواء للأمان والأسعار', 'Tap any drug for safety & EGP prices')}
              </span>
            </div>

            <ol className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {localizedActiveRx.prescription.map((p, idx) => {
                const roleMeta = p.role ? ROLE_META[p.role] : null;
                return (
                  <li key={idx} className="py-4 first:pt-2 last:pb-0 space-y-2">
                    {/* Meta line: step number + calm role tag + duration */}
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-800 text-[#334155] dark:text-[#CBD5E1] text-[12px] font-bold flex items-center justify-center shrink-0 tabular-nums">
                        {idx + 1}
                      </span>
                      {roleMeta && (
                        <span
                          className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${roleMeta.cls}`}
                        >
                          {isRxEn ? roleMeta.labelEn : roleMeta.labelAr}
                        </span>
                      )}
                      {p.duration && (
                        <span className="text-[12px] text-[#64748B] dark:text-[#94A3B8]">
                          ·{' '}
                          <MedicalText
                            text={p.duration}
                            onSelectTerm={openGlossaryTerm}
                            plainInline
                            highlightDrugs={false}
                          />
                        </span>
                      )}
                    </div>

                    {/* Drug name */}
                    <div
                      className={`text-[15px] font-bold text-[#0F172A] dark:text-[#F8FAFC] leading-[1.65] ${
                        isRxEn ? 'pl-1' : 'pr-1'
                      }`}
                    >
                      <FormattedRxText
                        text={stripLeadingOrderNumber(p.drug)}
                        fallbackContext={stripBoldMarkers(p.dose).slice(0, 110)}
                        onSelectTerm={openGlossaryTerm}
                        onSelectDrug={handleDrugClick}
                      />
                    </div>

                    {/* Dose & administration */}
                    <div
                      className={`text-[14px] text-[#334155] dark:text-[#CBD5E1] leading-[1.85] ${
                        isRxEn ? 'pl-1' : 'pr-1'
                      }`}
                    >
                      <FormattedRxText
                        text={p.dose}
                        onSelectTerm={openGlossaryTerm}
                        onSelectDrug={handleDrugClick}
                      />
                    </div>

                    {/* Quiet bedside pearl */}
                    {p.egpNote && (
                      <div
                        className={`mt-1 border-slate-200 dark:border-slate-700 text-[13px] text-[#64748B] dark:text-[#94A3B8] leading-[1.75] ${
                          isRxEn ? 'ml-1 border-l-2 pl-3' : 'mr-1 border-r-2 pr-3'
                        }`}
                      >
                        <FormattedRxText
                          text={p.egpNote}
                          onSelectTerm={openGlossaryTerm}
                          onSelectDrug={handleDrugClick}
                        />
                      </div>
                    )}
                  </li>
                );
              })}
            </ol>
          </section>

          {/* 3. Fatal Traps / Never Do — The ONLY Crimson Callout on the Sheet */}
          {localizedActiveRx.neverDo && localizedActiveRx.neverDo.length > 0 && (
            <section
              className={`border-[#DC2626] bg-[#FEF2F2]/70 dark:bg-rose-950/20 px-4 py-3.5 space-y-2 ${
                isRxEn ? 'border-l-[3px] rounded-r-2xl' : 'border-r-[3px] rounded-l-2xl'
              }`}
            >
              <div className="text-[13.5px] font-bold text-[#B91C1C] dark:text-rose-400 flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{tRx('ممنوعات قاتلة (إوعى تعمل كده)', 'Never Do (Fatal Traps)')}</span>
              </div>
              <ul className="space-y-1.5 text-[13.5px] text-[#1E293B] dark:text-[#F1F5F9] leading-[1.8]">
                {localizedActiveRx.neverDo.map((nd, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[#DC2626] font-bold select-none mt-0.5">•</span>
                    <span>
                      <FormattedRxText
                        text={nd}
                        onSelectTerm={openGlossaryTerm}
                        onSelectDrug={handleDrugClick}
                      />
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* 4. Clinical Disposition (Admit vs Discharge) */}
          {localizedActiveRx.disposition && (
            <section className="rounded-2xl bg-[#F8FAFC] dark:bg-[#0F172A]/60 px-4 py-3.5 flex items-start gap-2.5 text-[13.5px] text-[#334155] dark:text-[#CBD5E1] leading-[1.8]">
              <Building2
                className="w-4 h-4 text-[#64748B] dark:text-[#94A3B8] shrink-0 mt-1"
                aria-hidden="true"
              />
              <div>
                <span
                  className={`font-bold text-[#0F172A] dark:text-[#F8FAFC] ${
                    isRxEn ? 'mr-1.5' : 'ml-1.5'
                  }`}
                >
                  {tRx('القرار:', 'Disposition:')}
                </span>
                <FormattedRxText
                  text={localizedActiveRx.disposition}
                  onSelectTerm={openGlossaryTerm}
                  onSelectDrug={handleDrugClick}
                />
              </div>
            </section>
          )}

          {/* 5. Clean Borderless Expandable Reference Sections (Arrow right next to label) */}
          <div className="border-t border-slate-100 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800">
            {/* Alternatives (Allergy / Pregnancy / Renal) */}
            {localizedActiveRx.alternatives && localizedActiveRx.alternatives.length > 0 && (
              <div className="py-3">
                <button
                  type="button"
                  data-sound="soft-tap"
                  aria-expanded={openPanels.alternatives}
                  onClick={() =>
                    setOpenPanels((p) => ({ ...p, alternatives: !p.alternatives }))
                  }
                  className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#334155] dark:text-[#E2E8F0] hover:text-[#0F172A] dark:hover:text-white transition-colors cursor-pointer"
                >
                  <Repeat2 className="w-4 h-4 text-[#64748B] dark:text-[#94A3B8]" aria-hidden="true" />
                  <span>
                    {tRx(
                      `بدائل الحساسية والحمل والكلى (${localizedActiveRx.alternatives.length})`,
                      `Alternatives — Allergy / Pregnancy / Renal (${localizedActiveRx.alternatives.length})`
                    )}
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`w-4 h-4 text-[#94A3B8] transition-transform duration-150 ${
                      openPanels.alternatives ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openPanels.alternatives && (
                  <ul
                    className={`mt-3 space-y-2 text-[13.5px] text-[#334155] dark:text-[#CBD5E1] leading-[1.8] animate-fade-in ${
                      isRxEn ? 'pl-1' : 'pr-1'
                    }`}
                  >
                    {localizedActiveRx.alternatives.map((alt, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-[#94A3B8] select-none mt-0.5">•</span>
                        <span>
                          <FormattedRxText
                            text={alt}
                            onSelectTerm={openGlossaryTerm}
                            onSelectDrug={handleDrugClick}
                          />
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            {/* Red Flags */}
            {localizedActiveRx.redFlags.length > 0 && (
              <div className="py-3">
                <button
                  type="button"
                  data-sound="soft-tap"
                  aria-expanded={openPanels.redFlags}
                  onClick={() => setOpenPanels((p) => ({ ...p, redFlags: !p.redFlags }))}
                  className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#B91C1C] dark:text-rose-400 hover:opacity-85 transition-opacity cursor-pointer"
                >
                  <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    {tRx(
                      `علامات العودة الفورية للاستقبال (${localizedActiveRx.redFlags.length})`,
                      `Red Flags — Return Immediately (${localizedActiveRx.redFlags.length})`
                    )}
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`w-4 h-4 text-rose-400 transition-transform duration-150 ${
                      openPanels.redFlags ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openPanels.redFlags && (
                  <ul
                    className={`mt-3 space-y-2 text-[13.5px] text-[#334155] dark:text-[#CBD5E1] leading-[1.8] animate-fade-in ${
                      isRxEn ? 'pl-1' : 'pr-1'
                    }`}
                  >
                    {localizedActiveRx.redFlags.map((rf, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-[#DC2626] select-none mt-0.5">•</span>
                        <span>
                          <MedicalText
                            text={rf}
                            onSelectTerm={openGlossaryTerm}
                            onSelectDrug={handleDrugClick}
                            plainInline
                          />
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            {/* Patient Advice */}
            {localizedActiveRx.patientAdvice.length > 0 && (
              <div className="py-3">
                <button
                  type="button"
                  data-sound="soft-tap"
                  aria-expanded={openPanels.advice}
                  onClick={() => setOpenPanels((p) => ({ ...p, advice: !p.advice }))}
                  className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#334155] dark:text-[#E2E8F0] hover:text-[#0F172A] dark:hover:text-white transition-colors cursor-pointer"
                >
                  <Stethoscope
                    className="w-4 h-4 text-[#64748B] dark:text-[#94A3B8]"
                    aria-hidden="true"
                  />
                  <span>
                    {tRx(
                      `نصائح مهمة للمريض (${localizedActiveRx.patientAdvice.length})`,
                      `Patient Advice (${localizedActiveRx.patientAdvice.length})`
                    )}
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`w-4 h-4 text-[#94A3B8] transition-transform duration-150 ${
                      openPanels.advice ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openPanels.advice && (
                  <ul
                    className={`mt-3 space-y-2 text-[13.5px] text-[#475569] dark:text-[#94A3B8] leading-[1.8] animate-fade-in ${
                      isRxEn ? 'pl-1' : 'pr-1'
                    }`}
                  >
                    {localizedActiveRx.patientAdvice.map((adv, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-[#94A3B8] select-none mt-0.5">•</span>
                        <span>
                          <MedicalText
                            text={adv}
                            onSelectTerm={openGlossaryTerm}
                            onSelectDrug={handleDrugClick}
                            plainInline
                          />
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            {/* Shift Note */}
            <div className="pt-3">
              <button
                type="button"
                data-sound="soft-tap"
                aria-expanded={openPanels.note}
                onClick={() => setOpenPanels((p) => ({ ...p, note: !p.note }))}
                className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#475569] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-white transition-colors cursor-pointer"
              >
                <StickyNote className="w-4 h-4" aria-hidden="true" />
                <span>
                  {savedNote.trim()
                    ? tRx('ملاحظتي المحفوظة من الشفت', 'My Saved Shift Note')
                    : tRx('إضافة ملاحظة خاصة للشفت', 'Add Personal Shift Note')}
                </span>
                <ChevronDown
                  aria-hidden="true"
                  className={`w-4 h-4 text-[#94A3B8] transition-transform duration-150 ${
                    openPanels.note ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openPanels.note && (
                <div className="mt-2.5 animate-fade-in">
                  <textarea
                    rows={3}
                    value={savedNote}
                    onChange={(e) => setPersonalNote(noteKey, e.target.value)}
                    placeholder={tRx(
                      'اكتب ملاحظة النايب أو بروتوكول مستشفاك هنا (تُحفظ تلقائياً في شنطة الشفت)...',
                      'Write your senior resident note or hospital protocol here (auto-saved to Shift Bag)...'
                    )}
                    className="w-full rounded-2xl bg-[#F8FAFC] dark:bg-[#0F172A] border border-slate-200 dark:border-slate-700 px-3.5 py-2.5 text-[13.5px] leading-[1.7] text-[#0F172A] dark:text-[#F1F5F9] placeholder:text-[#94A3B8] focus:outline-none focus:border-teal-500/60"
                  />
                </div>
              )}
            </div>
          </div>

          {/* 6. Clean Footer Actions */}
          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <button
              type="button"
              data-sound="soft-tap"
              onClick={() => handleCopyRx(localizedActiveRx, rxLang)}
              className="flex-1 py-2.5 px-4 rounded-2xl bg-[#F1F5F9] dark:bg-slate-800 hover:bg-[#E2E8F0] dark:hover:bg-slate-700 text-[#0F172A] dark:text-[#F8FAFC] text-[13.5px] font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              {isCopied ? (
                <Check className="w-4 h-4 text-teal-600 dark:text-teal-400" aria-hidden="true" />
              ) : (
                <Copy className="w-4 h-4 text-[#64748B] dark:text-[#94A3B8]" aria-hidden="true" />
              )}
              <span>
                {isCopied
                  ? tRx('تم نسخ الروشتة', 'Prescription Copied')
                  : tRx('نسخ الروشتة كاملة', 'Copy Full Prescription')}
              </span>
            </button>

            <button
              type="button"
              data-sound="soft-tap"
              onClick={() =>
                askGeminiWithPrompt(
                  isRxEn
                    ? `Help me tailor the "${localizedActiveRx.title}" prescription to a specific patient case (weight, pregnancy, renal CrCl, or allergy adjustment).`
                    : `أحتاج تخصيص روشتة "${localizedActiveRx.title}" لحالة مريض محددة (تعديل الوزن/الحمل/الكلى/الحساسية)`
                )
              }
              className="flex-1 py-2.5 px-4 rounded-2xl bg-teal-50/90 dark:bg-teal-500/12 hover:bg-teal-100/80 dark:hover:bg-teal-500/20 border border-teal-200/80 dark:border-teal-400/25 text-teal-800 dark:text-teal-200 text-[13.5px] font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                {tRx('تخصيص لحالة مريض في اسألني', 'Tailor to Patient in Ask Me')}
              </span>
            </button>
          </div>
        </article>
      </div>
    );
  }

  // ============================================================================
  // VIEW A: CALM, AIRY INDEX BROWSE VIEW (Apple-Health-Style Single Paper List)
  // ============================================================================
  const displayedRx = filteredRx.slice(0, visibleCount);
  const remainingCount = filteredRx.length - displayedRx.length;
  const IndexBackIcon = isEn ? ArrowLeft : ArrowRight;
  const RowChevronIcon = isEn ? ChevronRight : ChevronLeft;

  return (
    <div dir={dir} className="space-y-4 animate-fade-in">
      {/* Compact Top Bar (only when embedded as focused Rx tool) */}
      {onBack && (
        <div className="flex items-center justify-between gap-2 pt-0.5">
          <button
            type="button"
            data-sound="soft-tap"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white dark:bg-[#1E293B] border border-slate-200/80 dark:border-slate-700/80 text-[12.5px] font-semibold text-[#334155] dark:text-[#E2E8F0] hover:bg-slate-50 dark:hover:bg-slate-800 active:scale-[0.98] transition-colors cursor-pointer"
          >
            <IndexBackIcon className="w-3.5 h-3.5 text-[#64748B]" aria-hidden="true" />
            <span>{t('أدواتي', 'My Tools')}</span>
          </button>

          <span className="text-[12px] font-semibold text-[#64748B] dark:text-[#94A3B8] tabular-nums">
            {t(`${RX_TEMPLATES.length} بروتوكولاً مُدقّقاً`, `${RX_TEMPLATES.length} Audited Protocols`)}
          </span>
        </div>
      )}

      {/* Calm Title Block */}
      <div className="space-y-1 px-0.5">
        <h2 className="text-[20px] font-bold text-[#0F172A] dark:text-[#F8FAFC] leading-tight">
          {t('الاستقبال والروشتات', 'ER & Clinical Prescriptions')}
        </h2>
        <p className="text-[13px] text-[#64748B] dark:text-[#94A3B8] leading-relaxed">
          {t(
            'اختر أي حالة لعرض الروشتة بتركيزات مصر والبدائل والممنوعات بوضوح وهدوء.',
            'Select any condition to view Egyptian-strength orders, alternatives, and fatal traps.'
          )}
        </p>
      </div>

      {/* Spacious Bilingual Search Input */}
      <div className="relative">
        <Search
          className={`w-4 h-4 text-[#94A3B8] absolute top-1/2 -translate-y-1/2 pointer-events-none ${
            isEn ? 'left-4' : 'right-4'
          }`}
          aria-hidden="true"
        />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={t(
            'ابحث بشكوى أو دواء (كروب، ماريفان، زائدة، تسمم الحمل، DKA)...',
            'Search complaint or drug (Croup, Warfarin, Appendicitis, Preeclampsia, DKA)...'
          )}
          className={`w-full rounded-2xl bg-white dark:bg-[#1E293B] border border-slate-200/90 dark:border-slate-700/80 shadow-[0_1px_4px_rgba(15,23,42,0.03)] py-3 text-[14px] text-[#0F172A] dark:text-[#F1F5F9] placeholder:text-[#94A3B8] focus:outline-none focus:border-teal-500/60 dark:focus:border-teal-400/50 transition-colors ${
            isEn ? 'pl-11 pr-10' : 'pr-11 pl-10'
          }`}
        />
        {search && (
          <button
            type="button"
            aria-label={t('مسح البحث', 'Clear search')}
            onClick={() => setSearch('')}
            className={`w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-700 text-[#64748B] dark:text-slate-200 flex items-center justify-center absolute top-1/2 -translate-y-1/2 cursor-pointer ${
              isEn ? 'right-3' : 'left-3'
            }`}
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Calm iOS-Style Segmented Control */}
      <div
        role="tablist"
        aria-label={t('تصفية مكان الحالة', 'Filter by clinical setting')}
        className="rounded-2xl bg-slate-200/60 dark:bg-slate-800/80 p-1 grid grid-cols-4 gap-1"
      >
        {(
          [
            { id: 'all', label: t('الكل', 'All'), count: RX_TEMPLATES.length },
            { id: 'er', label: t('استقبال', 'ER'), count: erCount },
            { id: 'clinic', label: t('عيادة', 'Clinic'), count: clinicCount },
            { id: 'favorites', label: '★', count: favorites.rx.length },
          ] as Array<{ id: SettingFilter; label: string; count: number }>
        ).map((tab) => {
          const active = settingFilter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              data-sound="soft-tap"
              onClick={() => setSettingFilter(tab.id)}
              className={`py-2 px-1 rounded-xl text-[12px] transition-all cursor-pointer tabular-nums ${
                active
                  ? 'bg-white dark:bg-slate-700 text-[#0F172A] dark:text-white font-bold shadow-[0_1px_3px_rgba(15,23,42,0.08)]'
                  : 'text-[#64748B] dark:text-[#94A3B8] font-medium hover:text-[#0F172A] dark:hover:text-slate-200'
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`${isEn ? 'ml-1' : 'mr-1'} text-[11px] ${
                  active ? 'text-[#64748B] dark:text-slate-300' : 'text-[#94A3B8] dark:text-slate-500'
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Quiet Horizontal Specialty Filter Strip */}
      <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
        {(['الكل', ...RX_CATEGORIES] as const).map((cat) => {
          const count = categoryCounts[cat] ?? 0;
          const active = selectedCat === cat;
          const label = cat === 'الكل' ? t('الكل', 'All') : getCategoryLabel(cat, lang);
          return (
            <button
              key={cat}
              type="button"
              data-sound="soft-tap"
              onClick={() => setSelectedCat(cat)}
              className={`px-3.5 py-1.5 rounded-full text-[12.5px] shrink-0 border transition-colors cursor-pointer tabular-nums ${
                active
                  ? 'bg-teal-50 dark:bg-teal-500/15 text-teal-800 dark:text-teal-200 border-teal-200 dark:border-teal-400/30 font-bold'
                  : 'bg-white dark:bg-[#1E293B] text-[#475569] dark:text-[#94A3B8] border-slate-200/80 dark:border-slate-800 font-medium hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              {label} <span className="opacity-70">({count})</span>
            </button>
          );
        })}
      </div>

      {/* Clean Single-Surface Apple-Health-Style Index List */}
      {filteredRx.length === 0 ? (
        <div className="rounded-[22px] bg-white dark:bg-[#1E293B] border border-slate-200/80 dark:border-slate-800 px-6 py-10 text-center space-y-2">
          <p className="text-[14px] font-semibold text-[#334155] dark:text-[#E2E8F0]">
            {settingFilter === 'favorites'
              ? t('لا توجد روشتات مفضلة بعد', 'No favorite prescriptions yet')
              : t('لا توجد روشتات مطابقة للبحث', 'No prescriptions match your search')}
          </p>
          <p className="text-[12.5px] text-[#64748B] dark:text-[#94A3B8]">
            {settingFilter === 'favorites'
              ? t(
                  'اضغط ★ بجانب أي روشتة لحفظها والوصول إليها فوراً أثناء الشفت.',
                  'Tap ★ next to any Rx to save it for instant bedside access during shifts.'
                )
              : t(
                  'جرّب كلمة أبسط مثل «كروب» أو «ضغط» أو امسح الفلتر.',
                  'Try a simpler keyword like "Croup", "DKA", or clear the active filters.'
                )}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="rounded-[22px] bg-white dark:bg-[#1E293B] border border-slate-200/80 dark:border-slate-800 shadow-[0_2px_14px_-6px_rgba(15,23,42,0.05)] divide-y divide-slate-100 dark:divide-slate-800/80 overflow-hidden">
            {displayedRx.map((rx) => {
              const localizedRx = getLocalizedRxTemplate(rx, lang);
              const starred = favorites.rx.includes(rx.id);
              const hasNote = Boolean((personalNotes[`rx:${rx.id}`] || '').trim());
              const settingMeta = rx.setting ? SETTING_META[rx.setting] : null;

              return (
                <div
                  key={rx.id}
                  className="flex items-center justify-between gap-2 px-4 py-3.5 hover:bg-slate-50/90 dark:hover:bg-slate-800/40 active:bg-slate-100/80 dark:active:bg-slate-800/70 transition-colors"
                >
                  <button
                    type="button"
                    data-sound="card-nav"
                    onClick={() => openRxDetail(rx.id)}
                    className={`min-w-0 flex-1 space-y-1 cursor-pointer ${
                      isEn ? 'text-left' : 'text-right'
                    }`}
                  >
                    <h3 className="text-[14.5px] font-semibold text-[#0F172A] dark:text-[#F1F5F9] leading-[1.45]">
                      {localizedRx.title}
                    </h3>

                    <div className="flex items-center gap-2 flex-wrap text-[12px] text-[#64748B] dark:text-[#94A3B8]">
                      {settingMeta && (
                        <span className="inline-flex items-center gap-1.5 font-medium">
                          <span
                            className={`w-1.5 h-1.5 rounded-full shrink-0 ${settingMeta.dotCls}`}
                            aria-hidden="true"
                          />
                          <span>
                            {isEn ? settingMeta.shortLabelEn : settingMeta.shortLabelAr}
                          </span>
                        </span>
                      )}
                      <span aria-hidden="true" className="text-slate-400 dark:text-slate-600">
                        ·
                      </span>
                      <span className="truncate">{getCategoryLabel(rx.category, lang)}</span>
                      <span aria-hidden="true" className="text-slate-400 dark:text-slate-600">
                        ·
                      </span>
                      <span className="tabular-nums">
                        {t(
                          `${rx.prescription.length} أدوية`,
                          `${rx.prescription.length} ${
                            rx.prescription.length === 1 ? 'drug' : 'drugs'
                          }`
                        )}
                      </span>
                      {hasNote && (
                        <StickyNote
                          className="w-3 h-3 text-amber-500 shrink-0"
                          aria-label={t('تحتوي على ملاحظة شفت', 'Has saved shift note')}
                        />
                      )}
                    </div>
                  </button>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      data-sound="soft-tap"
                      aria-label={
                        starred
                          ? t('إزالة من المفضلة', 'Remove from favorites')
                          : t('إضافة للمفضلة', 'Add to favorites')
                      }
                      onClick={() => toggleFavorite('rx', rx.id)}
                      className={`w-8 h-8 rounded-full flex items-center justify-center transition active:scale-90 cursor-pointer ${
                        starred
                          ? 'text-amber-500 bg-amber-400/12'
                          : 'text-slate-400 dark:text-slate-500 hover:text-amber-500 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      <Star
                        className={`w-4 h-4 ${starred ? 'fill-amber-400' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                    <button
                      type="button"
                      data-sound="card-nav"
                      aria-label={t(`فتح روشتة ${localizedRx.title}`, `Open ${localizedRx.title}`)}
                      onClick={() => openRxDetail(rx.id)}
                      className="w-6 h-8 flex items-center justify-center text-slate-400 dark:text-slate-500 cursor-pointer"
                    >
                      <RowChevronIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {remainingCount > 0 && (
            <button
              type="button"
              data-sound="soft-tap"
              onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
              className="w-full py-3 rounded-2xl bg-white dark:bg-[#1E293B] border border-slate-200/80 dark:border-slate-800 text-[13px] font-semibold text-[#334155] dark:text-[#CBD5E1] hover:bg-slate-50 dark:hover:bg-slate-800/70 transition-colors cursor-pointer tabular-nums"
            >
              {t(
                `عرض المزيد (متبقي ${remainingCount} روشتة)`,
                `Show More (${remainingCount} remaining)`
              )}
            </button>
          )}
        </div>
      )}
    </div>
  );
};
