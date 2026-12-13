import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Building2,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  FileText,
  Pill,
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
import { useApp } from '../context/AppContext';
import { normalizeQuery } from '../lib/storage';
import { useDebouncedValue } from '../hooks/useDebouncedValue';
import { MedicalText } from './MedicalText';
import type { GlossaryTerm, RxDrugRole, RxSetting, RxTemplate } from '../types';

type SettingFilter = 'all' | 'er' | 'clinic' | 'favorites';

const SETTING_META: Record<RxSetting, { label: string; cls: string }> = {
  er: {
    label: 'طوارئ واستقبال',
    cls: 'bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-400/25',
  },
  clinic: {
    label: 'عيادة وخروج',
    cls: 'bg-slate-200/80 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300/70 dark:border-slate-700',
  },
  both: {
    label: 'استقبال ← بيت',
    cls: 'bg-sky-500/10 text-sky-800 dark:text-sky-300 border-sky-400/25',
  },
};

const ROLE_META: Record<RxDrugRole, { label: string; cls: string }> = {
  er_stat: {
    label: 'أمر فوري STAT',
    cls: 'bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-400/25',
  },
  first_line: {
    label: 'خط أول',
    cls: 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 border-transparent',
  },
  alternative: {
    label: 'بديل (اختر واحداً)',
    cls: 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300/80 dark:border-slate-600',
  },
  adjunct: {
    label: 'داعم / مسكن',
    cls: 'bg-slate-100/70 dark:bg-slate-800/70 text-slate-600 dark:text-slate-400 border-slate-200/80 dark:border-slate-700',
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
};

function stripBoldMarkers(text: string): string {
  return text.replace(/\*\*/g, '');
}

const FormattedRxText: React.FC<{
  text: string;
  onSelectTerm: (term: GlossaryTerm) => void;
}> = ({ text, onSelectTerm }) => {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
          const inner = part.slice(2, -2);
          return (
            <strong key={i} className="font-extrabold text-[#0F172A] dark:text-[#F8FAFC]">
              <MedicalText text={inner} onSelectTerm={onSelectTerm} plainInline />
            </strong>
          );
        }
        return <MedicalText key={i} text={part} onSelectTerm={onSelectTerm} plainInline />;
      })}
    </>
  );
};

function formatRxForClipboard(rx: RxTemplate): string {
  const lines: string[] = [];
  lines.push(`℞ ${rx.title}`);
  lines.push(`التشخيص/الشكوى: ${stripBoldMarkers(rx.complaint)}`);
  lines.push('');
  lines.push('الأدوية والجرعات:');
  rx.prescription.forEach((p, idx) => {
    const roleTxt = p.role ? ` [${ROLE_META[p.role].label}]` : '';
    lines.push(`${idx + 1}. ${stripBoldMarkers(p.drug)}${roleTxt}`);
    lines.push(`   • الجرعة: ${stripBoldMarkers(p.dose)} | المدة: ${p.duration}`);
  });
  if (rx.alternatives && rx.alternatives.length > 0) {
    lines.push('');
    lines.push('بدائل الحساسية / الحمل / الكلى:');
    rx.alternatives.forEach((alt) => lines.push(`• ${stripBoldMarkers(alt)}`));
  }
  if (rx.neverDo && rx.neverDo.length > 0) {
    lines.push('');
    lines.push('⚠️ ممنوعات قاتلة:');
    rx.neverDo.forEach((n) => lines.push(`• ${stripBoldMarkers(n)}`));
  }
  if (rx.disposition) {
    lines.push('');
    lines.push(`القرار (حجز vs خروج): ${stripBoldMarkers(rx.disposition)}`);
  }
  if (rx.patientAdvice.length > 0) {
    lines.push('');
    lines.push('نصائح للمريض:');
    rx.patientAdvice.forEach((a) => lines.push(`• ${stripBoldMarkers(a)}`));
  }
  if (rx.redFlags.length > 0) {
    lines.push('');
    lines.push('علامات العودة الفورية للاستقبال:');
    rx.redFlags.forEach((rf) => lines.push(`• ${stripBoldMarkers(rf)}`));
  }
  lines.push('');
  lines.push('— أرشيف روشتات «اطمئن» المُدقّق طبياً (للتعليم ودعم القرار السريري فقط).');
  return lines.join('\n');
}

export const RxTemplatesView: React.FC = () => {
  const {
    openGlossaryTerm,
    askGeminiWithPrompt,
    favorites,
    toggleFavorite,
    personalNotes,
    setPersonalNote,
    selectedRxId,
    setSelectedRxId,
  } = useApp();

  const [search, setSearch] = useState('');
  const debouncedSearch = useDebouncedValue(search, 120);
  const [settingFilter, setSettingFilter] = useState<SettingFilter>('all');
  const [selectedCat, setSelectedCat] = useState<string>('الكل');
  const [expandedId, setExpandedId] = useState<string | null>(RX_TEMPLATES[0]?.id ?? null);
  const [openNoteIds, setOpenNoteIds] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (selectedRxId) {
      setExpandedId(selectedRxId);
      setSettingFilter('all');
      setSelectedCat('الكل');
      setSelectedRxId(null);
    }
  }, [selectedRxId, setSelectedRxId]);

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
      const haystack = `${item.title} ${normalizeQuery(item.title)} ${item.complaint} ${normalizeQuery(item.complaint)} ${item.category} ${item.prescription.map((p) => `${p.drug} ${normalizeQuery(p.drug)} ${p.dose} ${p.egpNote || ''}`).join(' ')} ${(item.alternatives || []).join(' ')} ${(item.neverDo || []).join(' ')}`.toLowerCase();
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

  const handleCopyRx = (rx: RxTemplate) => {
    void navigator.clipboard?.writeText(formatRxForClipboard(rx));
    setCopiedId(rx.id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === rx.id ? null : prev));
    }, 1800);
  };

  return (
    <div className="space-y-3.5 animate-fade-in">
      {/* Clean Header Summary */}
      <div className="rounded-2xl bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] px-4 py-3 flex items-center justify-between gap-2">
        <div className="min-w-0">
          <div className="font-bold text-sm text-[#0F172A] dark:text-[#F1F5F9] flex items-center gap-1.5">
            <FileText className="w-4 h-4 text-[#475569] dark:text-[#94A3B8] shrink-0" aria-hidden="true" />
            <span>أرشيف الروشتات المصرية المُدقّق ({RX_TEMPLATES.length})</span>
          </div>
          <p className="text-[11px] text-[#64748B] dark:text-[#94A3B8] mt-0.5">
            8 تخصصات منظمة · تركيزات مصر الحقيقية · بدائل الحساسية والحمل والكلى · ممنوعات قاتلة
          </p>
        </div>
        <span className="text-[11px] font-bold text-amber-600 dark:text-amber-300 shrink-0 tabular-nums">
          ★ {favorites.rx.length}
        </span>
      </div>

      {/* Smart Search Bar */}
      <div className="relative">
        <Search className="w-4 h-4 text-[#64748B] dark:text-[#94A3B8] absolute right-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="ابحث بـ شكوى أو دواء أو طوارئ (كروب، حبة الغلة، عقرب، سعار، MgSO4، DKA)..."
          className="w-full rounded-2xl bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] pr-10 pl-9 py-2.5 text-xs text-[#0F172A] dark:text-[#F1F5F9] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#64748B] dark:focus:border-[#94A3B8]"
        />
        {search && (
          <button
            type="button"
            aria-label="مسح البحث"
            onClick={() => setSearch('')}
            className="w-6 h-6 rounded-full bg-slate-200/80 dark:bg-slate-700 text-slate-600 dark:text-slate-200 flex items-center justify-center absolute left-2.5 top-1/2 -translate-y-1/2 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Row 1: Setting Segmented Filter (All / ER / Clinic / Favorites) */}
      <div className="grid grid-cols-4 gap-1.5">
        {(
          [
            { id: 'all', label: `الكل (${RX_TEMPLATES.length})` },
            { id: 'er', label: `استقبال (${erCount})` },
            { id: 'clinic', label: `عيادة (${clinicCount})` },
            { id: 'favorites', label: `★ (${favorites.rx.length})` },
          ] as Array<{ id: SettingFilter; label: string }>
        ).map((tab) => {
          const active = settingFilter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              data-sound="soft-tap"
              onClick={() => setSettingFilter(tab.id)}
              className={`py-2 px-1.5 rounded-xl text-[11px] font-bold border transition-colors cursor-pointer tabular-nums ${
                active
                  ? 'bg-[#0F172A] dark:bg-[#F1F5F9] text-white dark:text-[#0F172A] border-[#0F172A] dark:border-[#F1F5F9]'
                  : 'bg-white dark:bg-[#1E293B] text-[#475569] dark:text-[#CBD5E1] border-[#E2E8F0] dark:border-[#334155] hover:border-[#94A3B8]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Row 2: 8 Clean Structured Specialties with Live Counters */}
      <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
        {(['الكل', ...RX_CATEGORIES] as const).map((cat) => {
          const count = categoryCounts[cat] ?? 0;
          const active = selectedCat === cat;
          return (
            <button
              key={cat}
              type="button"
              data-sound="soft-tap"
              onClick={() => setSelectedCat(cat)}
              className={`px-3 py-1.5 rounded-full text-[11.5px] font-semibold shrink-0 border transition-colors cursor-pointer tabular-nums ${
                active
                  ? 'bg-[#334155] dark:bg-[#E2E8F0] text-white dark:text-[#0F172A] border-[#334155] dark:border-[#E2E8F0]'
                  : 'bg-[#F8FAFC] dark:bg-[#0F172A] text-[#475569] dark:text-[#94A3B8] border-[#E2E8F0] dark:border-[#334155] hover:text-[#0F172A] dark:hover:text-[#F1F5F9]'
              }`}
            >
              {cat} ({count})
            </button>
          );
        })}
      </div>

      {/* Rx Templates Accordion List */}
      <div className="space-y-2.5">
        {filteredRx.length === 0 ? (
          <div className="rounded-2xl bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] p-6 text-center text-xs text-[#64748B] dark:text-[#94A3B8]">
            {settingFilter === 'favorites'
              ? 'لا توجد روشتات مفضلة بعد — اضغط ★ بجانب أي روشتة لحفظها في شنطة الشفت.'
              : 'لا توجد روشتات مطابقة لهذا الفلتر أو البحث.'}
          </div>
        ) : (
          filteredRx.map((rx) => {
            const isOpen = expandedId === rx.id;
            const starred = favorites.rx.includes(rx.id);
            const noteKey = `rx:${rx.id}`;
            const savedNote = personalNotes[noteKey] || '';
            const showNote = Boolean(openNoteIds[rx.id] || savedNote.trim());
            const settingMeta = rx.setting ? SETTING_META[rx.setting] : null;
            const isCopied = copiedId === rx.id;

            return (
              <div
                key={rx.id}
                className="rounded-2xl bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] overflow-hidden"
              >
                <div
                  role="button"
                  tabIndex={0}
                  data-sound="card-nav"
                  onClick={() => setExpandedId(isOpen ? null : rx.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setExpandedId(isOpen ? null : rx.id);
                    }
                  }}
                  className="w-full text-right p-4 flex items-start justify-between gap-2.5 cursor-pointer"
                >
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-[10.5px] font-semibold text-[#475569] dark:text-[#94A3B8]">
                        {rx.category}
                      </span>
                      {settingMeta && (
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${settingMeta.cls}`}
                        >
                          {settingMeta.label}
                        </span>
                      )}
                      {rx.evidenceSource && (
                        <span className="text-[10px] font-medium text-[#64748B] dark:text-[#94A3B8]">
                          · {rx.evidenceSource}
                        </span>
                      )}
                      {savedNote.trim() && (
                        <span className="text-[10px] font-bold text-amber-600 dark:text-amber-300 inline-flex items-center gap-0.5">
                          <StickyNote className="w-3 h-3" aria-hidden="true" />
                          <span>ملاحظة</span>
                        </span>
                      )}
                    </div>
                    <h3 className="text-[14px] font-bold text-[#0F172A] dark:text-[#F1F5F9] leading-snug">
                      {rx.title}
                    </h3>
                    <p className="text-[12px] text-[#475569] dark:text-[#94A3B8] leading-[1.6] line-clamp-2">
                      <MedicalText text={rx.complaint} onSelectTerm={openGlossaryTerm} plainInline />
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0 mt-0.5">
                    <button
                      type="button"
                      data-sound="soft-tap"
                      aria-label={starred ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite('rx', rx.id);
                      }}
                      className={`w-8 h-8 rounded-full flex items-center justify-center transition active:scale-90 cursor-pointer ${
                        starred
                          ? 'bg-amber-400/20 text-amber-500'
                          : 'bg-[#F1F5F9] dark:bg-[#0F172A] text-[#64748B] hover:text-amber-500'
                      }`}
                    >
                      <Star className={`w-4 h-4 ${starred ? 'fill-amber-400' : ''}`} aria-hidden="true" />
                    </button>
                    <span className="w-8 h-8 rounded-full bg-[#F1F5F9] dark:bg-[#0F172A] flex items-center justify-center text-[#64748B] dark:text-[#94A3B8]">
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="w-4 h-4" aria-hidden="true" />
                      )}
                    </span>
                  </div>
                </div>

                {isOpen && (
                  <div className="px-4 pb-4 pt-3 space-y-3.5 border-t border-[#E2E8F0] dark:border-[#334155] animate-fade-in">
                    {/* Prescription Rows */}
                    <div className="space-y-2">
                      <div className="text-[11.5px] font-bold text-[#334155] dark:text-[#CBD5E1] flex items-center gap-1.5">
                        <Pill className="w-3.5 h-3.5 text-[#64748B] dark:text-[#94A3B8]" aria-hidden="true" />
                        <span>الأوامر والروشتة المعتمدة (اضغط أي دواء Rx لبطاقة الأمان والأسعار)</span>
                      </div>

                      <div className="space-y-2">
                        {rx.prescription.map((p, idx) => {
                          const roleMeta = p.role ? ROLE_META[p.role] : null;
                          return (
                            <div
                              key={idx}
                              className="rounded-xl bg-[#F8FAFC] dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#334155] p-3 text-xs space-y-2"
                            >
                              <div className="flex items-center justify-between gap-1.5 flex-wrap">
                                {roleMeta ? (
                                  <span
                                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${roleMeta.cls}`}
                                  >
                                    {roleMeta.label}
                                  </span>
                                ) : (
                                  <span />
                                )}
                                <span className="text-[10.5px] font-semibold px-2 py-0.5 rounded-full bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] text-[#475569] dark:text-[#CBD5E1]">
                                  {p.duration}
                                </span>
                              </div>

                              <div className="font-bold text-[13px] text-[#0F172A] dark:text-[#F1F5F9] leading-[1.6]">
                                <FormattedRxText text={p.drug} onSelectTerm={openGlossaryTerm} />
                              </div>

                              <div className="text-[12.5px] text-[#334155] dark:text-[#CBD5E1] leading-[1.75]">
                                <FormattedRxText text={p.dose} onSelectTerm={openGlossaryTerm} />
                              </div>

                              {p.egpNote && (
                                <div className="text-[11.5px] text-[#64748B] dark:text-[#94A3B8] border-r-2 border-[#CBD5E1] dark:border-[#475569] pr-2.5 leading-[1.65]">
                                  <FormattedRxText text={p.egpNote} onSelectTerm={openGlossaryTerm} />
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Alternatives (Allergy / Pregnancy / Renal / Economic) */}
                    {rx.alternatives && rx.alternatives.length > 0 && (
                      <div className="rounded-xl bg-[#F8FAFC] dark:bg-[#0F172A]/80 border border-[#E2E8F0] dark:border-[#334155] p-3 space-y-1.5">
                        <div className="text-[11.5px] font-bold text-[#0F172A] dark:text-[#F1F5F9] flex items-center gap-1.5">
                          <Repeat2 className="w-3.5 h-3.5 text-[#64748B] dark:text-[#94A3B8]" aria-hidden="true" />
                          <span>بدائل الحساسية / الحمل / الكلى</span>
                        </div>
                        <ul className="space-y-1 text-[12px] text-[#475569] dark:text-[#CBD5E1] leading-[1.7]">
                          {rx.alternatives.map((alt, idx) => (
                            <li key={idx} className="flex items-start gap-1.5">
                              <span className="text-[#94A3B8] select-none">•</span>
                              <span>
                                <FormattedRxText text={alt} onSelectTerm={openGlossaryTerm} />
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Fatal Traps / Never Do (Calm Crimson Right Border ONLY) */}
                    {rx.neverDo && rx.neverDo.length > 0 && (
                      <div className="border-r-[3px] border-[#DC2626] pr-3 py-0.5 space-y-1.5">
                        <div className="text-[12px] font-bold text-[#DC2626] flex items-center gap-1.5">
                          <ShieldAlert className="w-3.5 h-3.5 text-[#DC2626] shrink-0" aria-hidden="true" />
                          <span>ممنوعات قاتلة (إوعى تعمل كده)</span>
                        </div>
                        <ul className="space-y-1 text-[12px] text-[#0F172A] dark:text-[#F1F5F9] leading-[1.7]">
                          {rx.neverDo.map((nd, idx) => (
                            <li key={idx} className="flex items-start gap-1.5">
                              <span className="text-[#DC2626] font-bold select-none">•</span>
                              <span>
                                <FormattedRxText text={nd} onSelectTerm={openGlossaryTerm} />
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Clinical Disposition (Admit vs Discharge) */}
                    {rx.disposition && (
                      <div className="rounded-xl bg-[#F8FAFC] dark:bg-[#0F172A]/80 border border-[#E2E8F0] dark:border-[#334155] px-3 py-2.5 text-[12px] text-[#334155] dark:text-[#CBD5E1] leading-[1.65] flex items-start gap-2">
                        <Building2 className="w-3.5 h-3.5 text-[#64748B] dark:text-[#94A3B8] shrink-0 mt-1" aria-hidden="true" />
                        <div>
                          <span className="font-bold text-[#0F172A] dark:text-[#F1F5F9] ml-1">
                            القرار (حجز vs خروج):
                          </span>
                          <span>{rx.disposition}</span>
                        </div>
                      </div>
                    )}

                    {/* Patient Advice */}
                    <div className="space-y-1">
                      <div className="text-[11.5px] font-bold text-[#334155] dark:text-[#CBD5E1] flex items-center gap-1.5">
                        <Stethoscope className="w-3.5 h-3.5 text-[#64748B] dark:text-[#94A3B8]" aria-hidden="true" />
                        <span>نصائح مهمة للمريض:</span>
                      </div>
                      <ul className="space-y-1 pr-1 text-[12px] text-[#475569] dark:text-[#94A3B8] leading-[1.7]">
                        {rx.patientAdvice.map((adv, idx) => (
                          <li key={idx} className="flex items-start gap-1.5">
                            <span className="text-[#94A3B8] select-none">•</span>
                            <span>
                              <MedicalText text={adv} onSelectTerm={openGlossaryTerm} plainInline />
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Red Flags */}
                    <div className="border-r-[3px] border-[#DC2626]/70 pr-3 py-0.5 space-y-1">
                      <div className="text-[11.5px] font-bold text-[#DC2626] flex items-center gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>متى يعود للاستقبال فوراً (Red Flags)</span>
                      </div>
                      <ul className="space-y-1 text-[12px] text-[#334155] dark:text-[#CBD5E1] leading-[1.7]">
                        {rx.redFlags.map((rf, idx) => (
                          <li key={idx} className="flex items-start gap-1.5">
                            <span className="text-[#DC2626] select-none">•</span>
                            <span>
                              <MedicalText text={rf} onSelectTerm={openGlossaryTerm} plainInline />
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Action Bar: Copy Rx · Customize in Ask AI · Shift Note */}
                    <div className="pt-2 border-t border-[#E2E8F0] dark:border-[#334155] flex items-center gap-2 flex-wrap">
                      <button
                        type="button"
                        data-sound="soft-tap"
                        onClick={() => handleCopyRx(rx)}
                        className="px-3 py-1.5 rounded-full bg-[#F1F5F9] dark:bg-[#0F172A] hover:bg-[#E2E8F0] dark:hover:bg-[#334155] border border-[#E2E8F0] dark:border-[#334155] text-[11.5px] font-semibold text-[#0F172A] dark:text-[#F1F5F9] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        {isCopied ? (
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        <span>{isCopied ? 'تم النسخ' : 'نسخ الروشتة'}</span>
                      </button>

                      <button
                        type="button"
                        data-sound="soft-tap"
                        onClick={() =>
                          askGeminiWithPrompt(
                            `أحتاج تخصيص روشتة "${rx.title}" لحالة مريض محددة (تعديل الوزن/الحمل/الكلى/الحساسية)`
                          )
                        }
                        className="px-3 py-1.5 rounded-full bg-[#F1F5F9] dark:bg-[#0F172A] hover:bg-[#E2E8F0] dark:hover:bg-[#334155] border border-[#E2E8F0] dark:border-[#334155] text-[11.5px] font-semibold text-[#334155] dark:text-[#CBD5E1] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>تخصيص لحالة مريض</span>
                      </button>

                      {!showNote && (
                        <button
                          type="button"
                          data-sound="soft-tap"
                          onClick={() => setOpenNoteIds((p) => ({ ...p, [rx.id]: true }))}
                          className="px-3 py-1.5 rounded-full bg-[#F1F5F9] dark:bg-[#0F172A] hover:bg-[#E2E8F0] dark:hover:bg-[#334155] border border-[#E2E8F0] dark:border-[#334155] text-[11.5px] font-semibold text-[#475569] dark:text-[#94A3B8] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <StickyNote className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>ملاحظة شفت</span>
                        </button>
                      )}
                    </div>

                    {showNote && (
                      <div className="rounded-xl bg-[#F8FAFC] dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#334155] p-2.5 space-y-1.5">
                        <div className="text-[10.5px] font-bold text-[#475569] dark:text-[#94A3B8] flex items-center gap-1">
                          <StickyNote className="w-3 h-3" aria-hidden="true" />
                          <span>ملاحظتي من الشفت (تحفظ تلقائياً في شنطة الشفت)</span>
                        </div>
                        <textarea
                          rows={2}
                          value={savedNote}
                          onChange={(e) => setPersonalNote(noteKey, e.target.value)}
                          placeholder="اكتب ملاحظة النايب أو بروتوكول مستشفاك هنا..."
                          className="w-full rounded-lg bg-white dark:bg-[#1E293B] border border-[#CBD5E1] dark:border-[#475569] px-2.5 py-1.5 text-[11.5px] text-[#0F172A] dark:text-[#F1F5F9] focus:outline-none"
                        />
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
