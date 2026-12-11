// Clinical Safety Engine: PHI identifier scrubber + 15 hard clinical trap guardrails.

/**
 * Strips inadvertent Protected Health Information (PHI) before any external LLM or API call.
 */
export function stripPHI(rawText) {
  let clean = String(rawText || '').trim();
  let stripped = false;

  // 1) Egyptian 14-digit National ID
  const natIdRe = /\b[23]\d{13}\b/g;
  if (natIdRe.test(clean)) {
    clean = clean.replace(natIdRe, '[رقم_قومي_محذوف]');
    stripped = true;
  }

  // 2) Egyptian mobile phone numbers (010 / 011 / 012 / 015 + optional +20)
  const phoneRe = /(?:\+?2)?0?1[0125]\d{8}\b/g;
  if (phoneRe.test(clean)) {
    clean = clean.replace(phoneRe, '[هاتف_محذوف]');
    stripped = true;
  }

  // 3) Email addresses
  const emailRe = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi;
  if (emailRe.test(clean)) {
    clean = clean.replace(emailRe, '[بريد_محذوف]');
    stripped = true;
  }

  // 4) Explicit patient name prefixes in Arabic or English (stop cleanly after 2–3 name words or before ID/clinical words)
  const nameRe = /(?:اسم\s*(?:المريض|الطفل|الحالة)|patient\s*name)\s*[:：]?\s*(?:(?!الرقم|رقم|عنده|عندها|مصاب|مصابة|يعاني|تعاني|يشتكي|تشتكي|وزن|عمر|[\n،,.!?])\S+(?:\s+(?!الرقم|رقم|عنده|عندها|مصاب|مصابة|يعاني|تعاني|يشتكي|تشتكي|وزن|عمر|[\n،,.!?])\S+){0,2})/gi;
  if (nameRe.test(clean)) {
    clean = clean.replace(nameRe, '[اسم_المريض_محذوف] ');
    stripped = true;
  }

  return { cleanText: clean, phiStripped: stripped };
}

const GUARDRAIL_RULES = [
  {
    id: 'trap-ceftriaxone-neonate',
    severity: 'critical',
    title: 'تحذير قاتل: ممنوع Ceftriaxone في حديثي الولادة (≤ 28 يوماً)',
    detail:
      'السيفترياكسون (Cefaxone / Xoraxon) يزيح البيليروبين من الألبومين مسبباً Kernicterus كما يتفاعل مع الكالسيوم مكوناً رواسب قاتلة بالرئة والكلى. استخدم Cefotaxime 50 mg/kg/dose بدلاً منه.',
    matches: ({ params, combined }) =>
      params.isNeonate &&
      /ceftriaxone|cefaxone|xoraxon|wintriaxone|rocephin|سيفترياكسون|سيفاكسون|زوراكسون|sepsis|تسمم|صفراء|وليد|حديث\s*الولادة|حضانة/i.test(
        combined
      ),
  },
  {
    id: 'trap-aspirin-peds',
    severity: 'critical',
    title: 'تحذير قاتل: ممنوع الأسبرين للأطفال والمراهقين (< 16 سنة)',
    detail:
      'استخدام الأسبرين كخافض حرارة أو مع عدوى فيروسية في الأطفال يعرّض الطفل لمتلازمة راي القاتلة (Reye Syndrome: فشل كبدي وتورّم دماغي)، ويُستثنى فقط بروتوكول Kawasaki بمتابعة استشاري.',
    matches: ({ params, combined }) =>
      params.isPediatric &&
      (params.ageMonths === null || params.ageMonths < 192) &&
      /aspirin|aspocid|jusprin|اسبرين|أسبرين|اسبوسيد/i.test(combined) &&
      !/kawasaki|كاواساكي/i.test(combined),
  },
  {
    id: 'trap-ibuprofen-infant-dehyd-varicella',
    severity: 'critical',
    title: 'تنبيه أمان الإيبوبروفين (Brufen) في الرضّع والجفاف والجديري',
    detail:
      'يُمنع الإيبوبروفين تماماً تحت عمر 6 شهور، وفي حالات الجفاف/القيء المستمر (خطر القصور الكلوي الحاد AKI)، ومع الجديري المائي (Varicella لخطر Necrotizing Fasciitis). البديل الآمن: Paracetamol.',
    matches: ({ params, combined }) =>
      (params.isInfantUnder6m &&
        /ibuprofen|brufen|بروفين|ايبوبروفين|إيبوبروفين|خافض|حرارة|سخونية/i.test(combined)) ||
      (params.isPediatric &&
        /ibuprofen|brufen|بروفين|nsaid/i.test(combined) &&
        /جفاف|قيء|ترجيع|نزلة\s*معوية|جديري|varicella|chickenpox|dehydrat/i.test(combined)),
  },
  {
    id: 'trap-diclofenac-peds',
    severity: 'critical',
    title: 'ممنوع حقن أو لبوس ديكلوفيناك (Voltaren / Declophen) لحرارة الأطفال',
    detail:
      'الديكلوفيناك غير معتمد لخفض الحرارة في الأطفال (< سنة ممنوع نهائياً) ويرفع خطر الفشل الكلوي وقرحة المعدة خاصة مع الجفاف. اعتمد Paracetamol (و Ibuprofen ≥ 6 شهور بدون جفاف).',
    matches: ({ params, combined }) =>
      params.isPediatric &&
      /diclofenac|voltaren|declophen|cataflam|ديكلوفيناك|فولتارين|ديكلوفين|كتافلام/i.test(combined),
  },
  {
    id: 'trap-hypotonic-maintenance',
    severity: 'critical',
    title: 'تنبيه محاليل الصيانة: تجنّب D5W أو ربع/خمس ملح كصيانة روتينية',
    detail:
      'وفق AAP 2018، يُعطى الأطفال (28 يوماً–18 سنة) محاليل متعادلة (D5% in 0.9% NaCl) لمنع هبوط الصوديوم القاتل وتورّم المخ (وتُستثنى حالات حديثي الولادة أقل من 28 يوماً أو أمراض القلب والكلى والكبد).',
    matches: ({ params, combined }) =>
      params.isPediatric &&
      /صيانة|محاليل|holliday|segar|d5w|جلوكوز\s*5|0\.18%|0\.2%|0\.45%|ربع\s*ملح|خمس\s*ملح/i.test(combined),
  },
  {
    id: 'trap-kcl-safety',
    severity: 'critical',
    title: 'تحذير قاتل مع البوتاسيوم (KCl): لا IV Push ولا KCl قبل البول!',
    detail:
      'ممنوع حقن أمبولات KCl 15% وريدياً مباشراً أبداً (يوقف القلب فوراً)، ولا تُضف KCl للمحاليل قبل التأكد من إدرار البول. وفي DKA: لو K+ < 3.3 أجّل الإنسولين وعوّض البوتاسيوم أولاً!',
    matches: ({ combined }) =>
      /dka|حماض|كيتوني|potassium|بوتاسيوم|\bkcl\b|\bk\+|أمبول\s*بوتاسيوم/i.test(combined),
  },
  {
    id: 'trap-dka-bolus-nahco3',
    severity: 'critical',
    title: 'فخ DKA الأطفال: لا Insulin IV Bolus ولا بيكربونات روتينية',
    detail:
      'في أطفال DKA: ابدأ بـ 0.9% NaCl تدريجياً أول ساعة، وأجّل الإنسولين ساعة ثم ابدأ تسريب 0.05–0.1 unit/kg/hr بدون Bolus لتجنب تورّم المخ (Cerebral Edema). ولا تُعطِ NaHCO3 روتينياً.',
    matches: ({ params, combined }) =>
      params.isPediatric && /dka|حماض\s*كيتوني|كيتوني|أسيتون/i.test(combined),
  },
  {
    id: 'trap-phenytoin-d5w',
    severity: 'critical',
    title: 'قاعدة تحضير الفينيتوين (Phenytin): Normal Saline 0.9% فقط!',
    detail:
      'الفينيتوين يترسب في محاليل الجلوكوز (D5W) وممنوع حقنه عضلياً أو بمعدل أسرع من 1 mg/kg/min (أقصى 50 مجم/دقيقة) لتجنب توقف القلب ومتلازمة القفاز الأرجواني.',
    matches: ({ combined }) => /phenytoin|phenytin|epilog|فينيتوين|فينيتين|ابيلوج/i.test(combined),
  },
  {
    id: 'trap-valproate-age-preg',
    severity: 'critical',
    title: 'تحذير قاتل لـ Valproic Acid (Depakine / Depalept)',
    detail:
      'الفالبروات ممنوعة في الأطفال أقل من سنتين أو الاشتباه بمرض أيضي/كبدي (تسمم كبدي صاعق)، وممنوعة في الحمل والفتيات بسن الإنجاب (تشوهات جنينية شديدة).',
    matches: ({ params, combined }) =>
      /valpro|depakine|depalept|ديباكين|ديباليبت|فالبروات/i.test(combined) &&
      (params.isPediatric || params.isPregnant),
  },
  {
    id: 'trap-epinephrine-conc-route',
    severity: 'warning',
    title: 'تنبيه تركيز ومسار الأدرينالين في السوق المصري',
    detail: ({ combined }) => {
      const isCroup = /كروب|croup|خناق/i.test(combined);
      const isAnaph = /anaphylaxis|حساسية\s*مفرطة|صدمة\s*تحسسية|تأق/i.test(combined);
      if (isCroup && !isAnaph) {
        return 'تأكد من ملصق الأمبول: يتوفر في مصر تركيز 1 mg/ml (1:1000) وتركيز 0.25 mg/ml (1:4000). لجلسة الكروب يُستخدم تركيز 1 mg/ml بالاستنشاق (Nebulizer) فقط بجرعة 0.5 ml/kg وبحد أقصى 5 مل ولا تُحقن هذه الجرعة أبداً.';
      }
      if (isAnaph && !isCroup) {
        return 'تأكد من ملصق الأمبول: يتوفر في مصر تركيز 1 mg/ml (1:1000) وتركيز 0.25 mg/ml (1:4000). في الصدمة التحسسية يُحقن 0.01 ml/kg من تركيز 1:1000 عضلياً في الفخذ (IM) فقط، وتجنّب الحقن الوريدي المباشر (IV Push).';
      }
      return 'تأكد من ملصق أمبول الأدرينالين قبل السحب: يوجد في مصر تركيز 1 mg/ml (1:1000) وتركيز 0.25 mg/ml (1:4000) — راجع التركيز والمسار المناسب للحالة الحالية.';
    },
    matches: ({ combined }) =>
      /epinephrine|adrenaline|أدرينالين|إبينفرين|ادرينالين|anaphylaxis|حساسية\s*مفرطة|كروب|croup/i.test(
        combined
      ),
  },
  {
    id: 'trap-anaphylaxis-avil-first',
    severity: 'critical',
    title: 'لا تنتظر Avil أو الكورتيزون في الحساسية المفرطة (Anaphylaxis)',
    detail:
      'مضادات الهيستامين والكورتيزون لا تفتح مجرى الهواء ولا ترفع الضغط! حقنة Epinephrine العضلي في الفخذ هي خط الدفاع الأول والوحيد المنقذ للحياة، وتجنّب Avil وريدياً في الأطفال < 12 سنة.',
    matches: ({ combined }) =>
      /anaphylaxis|حساسية\s*مفرطة|صدمة\s*تحسسية|تأق|\bavil\b|أفيل/i.test(combined),
  },
  {
    id: 'trap-epiglottitis-throat',
    severity: 'critical',
    title: 'ممنوع خافض اللسان أو إرغام الطفل على الاستلقاء في اشتباه Epiglottitis',
    detail:
      'عند وجود سيلان لعاب وصعوبة بلع وصوت مكتوم (Hot-potato voice) ووضعية Tripod: لا تفحص الحلق ولا تسحب دماً بالاستقبال؛ أبقِ الطفل هادئاً بحضن أمه واستدعِ التخدير و ENT للعمليات فوراً.',
    matches: ({ combined }) =>
      /epiglottitis|لسان\s*المزمار|سيلان\s*لعاب|drooling|tripod|صرير|stridor/i.test(combined),
  },
  {
    id: 'trap-metoclopramide-peds',
    severity: 'critical',
    title: 'تجنّب Metoclopramide (Primperan / Plasil) في الرضّع والأطفال الصغار',
    detail:
      'البريمبيران يسبب أعراضاً خارج هرمية وتشنجات عضلية حادة (Acute Dystonia / Oculogyric Crisis) في الأطفال وممنوع تماماً تحت سنة؛ البديل المفضّل عند اللزوم Ondansetron (Danset) بجرعة 0.15 mg/kg.',
    matches: ({ params, combined }) =>
      params.isPediatric &&
      /metoclopramide|primperan|plasil|ميتوكلوبراميد|بريمبيران|برازول|ترجيع|قيء/i.test(combined),
  },
  {
    id: 'trap-pregnancy-teratogens',
    severity: 'critical',
    title: 'تحذير أدوية الحمل عالية الخطورة (Teratogenicity Alert)',
    detail:
      'ممنوعة تماماً في الحمل: ACE inhibitors / ARBs (فشل كلوي للجنين)، Warfarin، Isotretinoin، Doxycycline/Tetracyclines (تلوّن العظام والأسنان)، Fluoroquinolones، و NSAIDs في الثلث الثالث (غلق القناة الشريانية المبكر).',
    matches: ({ params, combined }) =>
      params.isPregnant &&
      /acei|captopril|enalapril|ramipril|valsartan|losartan|warfarin|marevan|doxycycline|vibramycin|cipro|levofloxacin|isotretinoin|netlook|nsaid|brufen|cataflam|voltaren|(?:ال)?مضاد(?:ات)?\s*(?:ال)?حيوي(?:ة)?|(?:ال)?ضغط|(?:ال)?مسكن(?:ات)?|\buti\b|مسالك|التهاب|antibiotic/i.test(
        combined
      ),
  },
  {
    id: 'trap-honey-kerosene-poison',
    severity: 'critical',
    title: 'تحذير التسمم المنزلي والعسل (< سنة) في الأطفال',
    detail:
      'ممنوع العسل تحت عمر سنة (خطر Infant Botulism). وفي بلع الكيروسين/الجاز أو الكلور/البطاس (Corrosives): ممنوع تماماً إحداث قيء أو غسيل معدة أو فحم نشط لأنها تضاعف التهاب الرئة الكيميائي وحرق المريء!',
    matches: ({ params, combined }) =>
      (params.isPediatric &&
        /عسل|honey|سموم|تسمم|كيروسين|جاز|كلور|بطاس|كوستيك|بطارية|battery|غسيل\s*معدة|lavage/i.test(
          combined
        )),
  },
];

/**
 * Evaluates all 15 high-stakes clinical trap guardrails against query, extracted patient context,
 * identified generics, and draft answer text.
 * @returns {Array<{id: string, severity: 'critical' | 'warning', title: string, detail: string}>}
 */
export function runClinicalSafetyGuardrails({ question, params, drugGenerics = [], answerText = '' }) {
  // Primary matching focuses on question + extracted generics so safety alerts trigger on actual clinical scenario/drug intent
  // rather than negatively phrased warnings already inside the LLM output; keep answerText only for critical IV/drug-prep specifics.
  const queryAndGenerics = `${question || ''} ${(drugGenerics || []).join(' ')}`.toLowerCase();
  const fullContext = `${queryAndGenerics} ${answerText || ''}`.toLowerCase();
  const alerts = [];
  const seen = new Set();

  for (const rule of GUARDRAIL_RULES) {
    if (seen.has(rule.id)) continue;
    try {
      const targetText =
        rule.id === 'trap-phenytoin-d5w' ||
        rule.id === 'trap-kcl-safety' ||
        rule.id === 'trap-pregnancy-teratogens'
          ? fullContext
          : queryAndGenerics;
      if (rule.matches({ params, combined: targetText })) {
        seen.add(rule.id);
        alerts.push({
          id: rule.id,
          severity: rule.severity,
          title: rule.title,
          detail:
            typeof rule.detail === 'function'
              ? rule.detail({ params, combined: targetText })
              : rule.detail,
        });
      }
    } catch {
      // Ignore individual rule predicate errors
    }
  }

  return alerts;
}
