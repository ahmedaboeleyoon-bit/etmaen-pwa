// Clinical Safety Engine: PHI identifier scrubber + 42 hard Egyptian ER/Clinic fatal trap guardrails.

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
  const phoneRe = /(?<!\d)(?:\+?20)?01[0125]\d{8}(?!\d)/g;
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
      /metoclopramide|primperan|plasil|ميتوكلوبراميد|بريمبيران|بلازيل|ترجيع|قيء/i.test(combined),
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
      (params.isPediatric && /عسل|honey/i.test(combined)) ||
      (/كيروسين|جاز|كلور|بطاس|كوستيك|بطارية|بطاريه|battery|غسيل\s*معد[ةه]|lavage/i.test(combined)) ||
      (params.isPediatric &&
        /سموم|تسمم(?!\s*(?:دم|الدم|حمل|الحمل))/i.test(combined)),
  },
  {
    id: 'trap-sublingual-nifedipine',
    severity: 'critical',
    title: 'ممنوع تماماً إعطاء Epilat (Nifedipine) تحت اللسان!',
    detail:
      'وضع كبسولة Epilat 10mg تحت اللسان يسبب هبوطاً حاداً غير متحكم فيه للضغط وجلطات دماغية وقلبية قاتلة. يُستخدم Nifedipine Immediate-Release بالبلع الفموي فقط (PO) عند الحاجة، وفي طوارئ الضغط بأعضاء مستهدفة يُفضّل خفض تدريجي 15–25% بأدوية وريدية.',
    matches: ({ combined }) =>
      /epilat|إيبيلات|ايبيلات|nifedipine|نيفيديبين|تحت\s*اللسان.*ضغط|ضغط\s*عالي|ارتفاع\s*ضغط|hypertensive\s*(?:urgency|emergency)|preeclamp|تسمم\s*حمل/i.test(
        combined
      ),
  },
  {
    id: 'trap-stroke-bp-lowering',
    severity: 'critical',
    title: 'فخ خفض الضغط في الجلطة الدماغية الإقفارية (Ischemic Stroke)',
    detail:
      'ممنوع خفض الضغط بسرعة في السكتة الدماغية الإقفارية! لا نبدأ خافض ضغط إلا إذا كان BP ≥ 220/120 mmHg (أو < 185/110 فقط للمرشّح لحقنة إذابة الجلطة tPA خلال 4.5 ساعة) لأن الضغط العالي يحمي تروية منطقة المخ المصابة (Penumbra).',
    matches: ({ combined }) =>
      /ischemic\s*stroke|سكتة\s*دماغية|جلطة\s*مخ|جلطة\s*دماغ|شلل\s*نصفي|تلعثم|stroke/i.test(combined),
  },
  {
    id: 'trap-anticoag-thrombolysis-stroke',
    severity: 'critical',
    title: 'ممنوع الأسبرين أو Clexane قبل الأشعة المقطعية على المخ (CT Brain)!',
    detail:
      'في أي اشتباه جلطة مخ حادة: ممنوع تماماً إعطاء Aspirin أو Plavix أو Clexane أو مذيبات الجلطة قبل عمل Non-Contrast CT Brain فوري لاستبعاد النزيف المخي (Hemorrhagic Stroke).',
    matches: ({ combined }) =>
      /stroke|سكتة\s*دماغية|جلطة\s*مخ|جلطة\s*دماغ|شلل\s*نصفي|نزيف\s*مخ/i.test(combined),
  },
  {
    id: 'trap-nitrate-rvmi-pde5',
    severity: 'critical',
    title: 'تحذير قاتل مع Dinitra / Nitroglycerin (جلطة البطين الأيمن والمنشطات الجنسية)',
    detail:
      'ممنوع إعطاء النيترات (Dinitra / Tridil) في جلطة الجدار السفلي مع إصابة البطين الأيمن (Inferior/RV MI) أو مع ضغط انقباضي < 90 mmHg أو إذا تناول المريض Sildenafil (Viagra) خلال 24 ساعة أو Tadalafil (Cialis) خلال 48 ساعة — يسبب هبوط ضغط قاتل!',
    matches: ({ combined }) =>
      /dinitra|دينيترا|tridil|تريديل|nitroglycerin|isosorbide|stemi|nstemi|\bacs\b|جلطة\s*قلب|ذبحة\s*صدرية|inferior\s*mi|rv\s*mi|sildenafil|viagra|فياجرا/i.test(
        combined
      ),
  },
  {
    id: 'trap-ceftriaxone-im-iv-ringer',
    severity: 'critical',
    title: 'فخ فيال Ceftriaxone في مصر (IV vs IM وممنوع خلطه مع Ringer Lactate)',
    detail:
      'فيال السيفترياكسون العضلي (IM) يحتوي على Lidocaine وممنوع حقنه وريدياً نهائياً! كما يُمنع خلط Ceftriaxone مع Ringer Lactate أو أي محلول يحتوي على كالسيوم في نفس الكانيولا أو الكيس لتجنّب تكوّن رواسب كالسيوم خطيرة.',
    matches: ({ combined }) =>
      /ceftriaxone|cefaxone|xoraxon|wintriaxone|rocephin|سيفترياكسون|سيفاكسون|زوراكسون/i.test(combined),
  },
  {
    id: 'trap-g6pd-egypt-drugs',
    severity: 'critical',
    title: 'قائمة ممنوعات أنيميا الفول (G6PD) الشائعة في مصر',
    detail:
      'ممنوع تماماً في مرضى أنيميا الفول: Septrin (Cotrimoxazole/Sulfa)، Nitrofurantoin (Uvamin/Macrofuran)، Ciprofloxacin/Quinolones، Aspirin بجرعات عالية، Novalgin/Metamizole، Chloramphenicol، Methylene Blue، والفول والبقوليات.',
    matches: ({ combined }) =>
      /g6pd|[أا]نيميا\s*(?:ال)?فول|تكسير\s*دم|فول.*انيميا|فوال/i.test(combined),
  },
  {
    id: 'trap-beta-blocker-asthma-block',
    severity: 'critical',
    title: 'ممنوع حاصرات بيتا غير الانتقائية (Inderal) في الربو والـ AV Block',
    detail:
      'ممنوع Propranolol (Inderal) في مرضى الربو الشعبي (يسبب تشنجاً شعبياً حاداً قاتلاً)، وممنوع جميع حاصرات بيتا في الصدمة القلبية، فشل القلب الحاد غير المعاوض، و 2nd/3rd Degree AV Block.',
    matches: ({ combined }) =>
      /(?:inderal|propranolol|concor|bisoprolol|metoprolol|beta-?blocker|إنديرال|كونكور).*?(?:asthma|ربو|صفير|av\s*block|shock|صدمة|pulmonary\s*edema)|(?:asthma|ربو).*?(?:inderal|propranolol|beta-?blocker|إنديرال)/i.test(
        combined
      ),
  },
  {
    id: 'trap-nsaid-renal-gi-preg',
    severity: 'critical',
    title: 'تحذير NSAIDs (Ketolac / Voltaren / Cataflam / Brufen) في الكلى والمعدة والحمل',
    detail:
      'تُمنع مضادات الالتهاب غير الستيرويدية (Ketolac / Voltaren / Brufen) في القصور الكلوي (AKI/CKD)، النزيف الهضمي أو القرحة النشطة، فشل القلب، كبار السن مع الجفاف، والثلث الثالث من الحمل؛ كما يُحظر استمرار Ketolac لأكثر من 5 أيام.',
    matches: ({ params, combined }) =>
      /ketolac|ketorolac|adolor|كيتولاك|أدولور|voltaren|declophen|cataflam|diclofenac|فولتارين|كتافلام|ديكلوفيناك|ibuprofen|brufen|بروفين|nsaid/i.test(
        combined
      ) &&
      (params.hasRenalImpairment ||
        params.isPregnant ||
        /قرحة|نزيف\s*هضمي|قيء\s*دموي|melena|hematemesis|aki\b|ckd\b|قصور\s*كلوي|فشل\s*كلوي|فشل\s*قلب/i.test(
          combined
        )),
  },
  {
    id: 'trap-clexane-renal-bleed',
    severity: 'critical',
    title: 'فخ Clexane (Enoxaparin) في القصور الكلوي الشديد (CrCl < 30)',
    detail:
      'في القصور الكلوي الشديد (CrCl < 30 ml/min) يتراكم Clexane ويسبب نزيفاً قاتلاً: تُخفض الجرعة العلاجية إلى 1 mg/kg مرة واحدة يومياً (أو يُستبدل بـ Unfractionated Heparin IV)، وممنوع مع النزيف النشط أو الصفائح < 50,000.',
    matches: ({ params, combined }) =>
      /clexane|enoxaparin|كليكسان|إنوكسابارين|انوكسابارين|lmwh/i.test(combined) &&
      (params.hasRenalImpairment || /dvt|pulmonary\s*embolism|جلطة\s*ساق|جلطة\s*رئة|نزيف|صفائح/i.test(combined)),
  },
  {
    id: 'trap-metformin-aki-contrast-dka',
    severity: 'critical',
    title: 'أوقف Metformin (Cidophage / Glucophage) فوراً في الطوارئ والقصور الكلوي',
    detail:
      'يجب إيقاف الميتفورمين فوراً عند eGFR < 30 أو AKI أو DKA أو الصدمة/تسمم الدم أو نقص الأكسجين الشديد أو قبل صبغة الأشعة بالوريد لتجنّب الحماض اللاكتيكي القاتل (Lactic Acidosis).',
    matches: ({ params, combined }) =>
      /metformin|cidophage|glucophage|ميتفورمين|سيدوفاج|جلوكوفاج/i.test(combined) &&
      (params.hasRenalImpairment || /dka|aki|ckd|sepsis|تسمم\s*دم|صدمة|صبغة|contrast|قصور\s*كلوي/i.test(combined)),
  },
  {
    id: 'trap-nitrofurantoin-term-g6pd-renal',
    severity: 'critical',
    title: 'موانع Nitrofurantoin (Uvamin / Macrofuran) في الكلى والتهاب الكلى وآخر الحمل',
    detail:
      'ممنوع صرف Nitrofurantoin في التهاب حوض الكلية (Pyelonephritis — لا يصل لنسيج الكلى!)، أو مع CrCl < 30، أو في الشهر التاسع من الحمل (≥ 38 أسبوعاً / عند الولادة لخطر تكسير دم الوليد)، أو مع أنيميا الفول G6PD.',
    matches: ({ params, combined }) =>
      /nitrofurantoin|uvamin|macrofuran|يوفامين|ماكروفيوران|نيتروفيورانتوين/i.test(combined) &&
      (params.hasRenalImpairment ||
        params.isPregnant ||
        /pyelonephritis|التهاب\s*كلوي\s*علوي|خاصر[ةه]|g6pd|[أا]نيميا\s*(?:ال)?فول/i.test(combined)),
  },
  {
    id: 'trap-mgso4-egypt-conc',
    severity: 'critical',
    title: 'فخ تركيز أمبول MgSO4 في مصر (10% وليس 50%!) ومراقبة التسمم',
    detail:
      'أمبولات الماغنيسيوم في مصر تركيزها 10% (1 جم / 10 سم): جرعة التحميل 4 جم = 4 أمبولات (40 سم) تُعطى بالتنقيط البطيء خلال 15–20 دقيقة (ممنوع IV Push السريع!)، مع جاهزية أمبول Calcium Gluconate 10% (10 سم) بجانب السرير ومراقبة Patellar Reflex والتنفس والبول.',
    matches: ({ combined }) =>
      /preeclamp|eclamps|تسمم\s*حمل|ارتعاج|mgso4|magnesium\s*sulfate|كبريتات\s*الماغنيسيوم/i.test(combined),
  },
  {
    id: 'trap-digoxin-hypokalemia-renal',
    severity: 'critical',
    title: 'فخ Lanoxin (Digoxin) مع هبوط البوتاسيوم (K+ < 3.5) أو القصور الكلوي',
    detail:
      'هبوط البوتاسيوم أو الماغنيسيوم أو القصور الكلوي يضاعف خطر تسمم الديجوكسين واضطرابات النظم القاتلة (Bidirectional VT / Complete Heart Block)؛ افحص K+ والكرياتينين دائماً قبل الجرعة.',
    matches: ({ combined }) => /digoxin|lanoxin|ديجوكسين|لانوكسين/i.test(combined),
  },
  {
    id: 'trap-hyperkalemia-insulin-no-glucose',
    severity: 'critical',
    title: 'فخ Actrapid في فرط البوتاسيوم: لا إنسولين بدون جلوكوز ومتابعة السكر 4 ساعات!',
    detail:
      'في علاج Hyperkalemia: لا تعطِ 10 وحدات Actrapid وريدياً بدون 25 جم جلوكوز (50 سم D50% أو 250 سم D10%) إلا لو السكر > 250 mg/dL، وتابع RBS كل ساعة لـ 4 ساعات لأن مرضى الكلى عرضة لهبوط سكر حاد متأخر.',
    matches: ({ params, combined }) =>
      (params.serumK !== null && params.serumK >= 5.5) ||
      /hyperkalemia|فرط\s*بوتاسيوم|ارتفاع\s*بوتاسيوم|بوتاسيوم\s*عالي/i.test(combined),
  },
  {
    id: 'trap-doxy-fluoro-peds-preg',
    severity: 'critical',
    title: 'موانع Ciprofloxacin / Levofloxacin و Doxycycline في الأطفال والحمل',
    detail:
      'تُمنع الكينولونات (Ciprofloxacin / Levofloxacin) في الحمل والرضاعة والأطفال < 18 سنة إلا لضرورة قصوى لا بديل لها، كما يُمنع Doxycycline في الحمل وتحت 8 سنوات (إلا في حالات خاصة مثل حمى الجبال الصخرية).',
    matches: ({ params, combined }) =>
      (params.isPediatric || params.isPregnant || params.isLactating) &&
      /cipro|levofloxacin|moxifloxacin|fluoroquinolone|سيبرو|ليفوفلوكساسين|تافانيك|doxycycline|vibramycin|دوكسيسيكلين|فيبراميسين/i.test(
        combined
      ),
  },
  {
    id: 'trap-aminoglycoside-preg-renal',
    severity: 'critical',
    title: 'تحذير Garamycin (Gentamicin) / Amikin (Amikacin) في الحمل والكلى',
    detail:
      'الأمينوجليكوزيدات ممنوعة في الحمل (تسمم سمعي وكلوي للجنين) وتحتاج ضبطاً دقيقاً بالوزن وتصفية الكرياتينين في القصور الكلوي مع متابعة الكرياتينين يومياً.',
    matches: ({ params, combined }) =>
      /gentamicin|garamycin|amikacin|amikin|جنتاميسين|جاراميسين|أميكاسين|اميكاسين/i.test(combined) &&
      (params.isPregnant || params.hasRenalImpairment),
  },
  {
    id: 'trap-ccb-hfref-wpw',
    severity: 'critical',
    title: 'ممنوع Isoptin (Verapamil) / Altiazem (Diltiazem) في HFrEF و WPW مع AF',
    detail:
      'حاصرات الكالسيوم غير الديهيدروبيريدينية ممنوعة في فشل القلب الانقباضي (HFrEF) وممنوعة قاتلة في Atrial Fibrillation المصحوب بمتلازمة WPW (تسرّع التوصيل عبر المسار الإضافي وقد تؤدي لـ VF!).',
    matches: ({ combined }) =>
      /verapamil|isoptin|diltiazem|altiazem|فيراباميل|أيزوبتين|ديلتيازيم|wpw\b|wolff-?parkinson/i.test(combined),
  },
  {
    id: 'trap-adenosine-wpw-asthma',
    severity: 'warning',
    title: 'فخ إعطاء Adenosine في SVT (طريقة الحقن وموانع WPW والربو الشديد)',
    detail:
      'يُحقن Adenosine كدفعة سريعة جداً (Rapid IV Push خلال 1–2 ثانية) في وريد كبير يتبعها فوراً 20 سم Saline Flush؛ ويُمنع في Irregular Wide-Complex Tachycardia (اشتباه AF+WPW) ويُتجنب في نوبة الربو الحادة.',
    matches: ({ combined }) => /adenosine|أدينوزين|ادينوزين|\bsvt\b|تسرع\s*فوق\s*بطيني/i.test(combined),
  },
  {
    id: 'trap-tramadol-codeine-peds-seizure',
    severity: 'critical',
    title: 'ممنوع Tramadol / Codeine في الأطفال والمراهقين ومرضى الصرع',
    detail:
      'الكودايين والترامادول ممنوعان في الأطفال < 12 سنة (و < 18 سنة بعد استئصال اللوز لخطر تثبيط التنفس القاتل)، والترامادول يخفض عتبة التشنجات ويتداخل مع SSRIs (متلازمة السيروتونين).',
    matches: ({ params, combined }) =>
      /tramadol|ترامادول|codeine|كودايين/i.test(combined) &&
      (params.isPediatric || /صرع|تشنج|seizure|ssri/i.test(combined)),
  },
  {
    id: 'trap-steroid-eye-herpes',
    severity: 'critical',
    title: 'ممنوع قطرات الكورتيزون (Tobradex / Maxitrol) لاحمرار العين بدون Slit Lamp!',
    detail:
      'وصف قطرات كورتيزون لحالة احمرار عين في الاستقبال بدون استبعاد قرحة القرنية الهربسية (Herpetic Keratitis) بالصبغة والفحص قد يؤدي لتآكل وثقب القرنية وفقدان البصر!',
    matches: ({ combined }) =>
      /(?:tobradex|maxitrol|توبرادكس|قطرة\s*كورتيزون|احمرار\s*العين|رمد|قرحة\s*قرنية|corneal)/i.test(combined),
  },
  {
    id: 'trap-hypoglycemia-thiamine',
    severity: 'warning',
    title: 'لا تنسَ Thiamine 100mg IV قبل الجلوكوز في الهزال الشديد أو قيء الحمل الشديد',
    detail:
      'إعطاء محاليل جلوكوز بدون Thiamine (فيتامين B1) في مرضى القيء الحملي المستعصي (Hyperemesis Gravidarum) أو سوء التغذية الشديد أو الكحوليين قد يُحفز اعتلال فيرنيك الدماغي (Wernicke Encephalopathy)!',
    matches: ({ combined }) =>
      /hyperemesis|قيء\s*حمل|هبوط\s*سكر|hypoglycemia|سوء\s*تغذية|كحول|wernicke/i.test(combined),
  },
  {
    id: 'trap-organophosphate-atropine',
    severity: 'critical',
    title: 'فخ التسمم بالمبيدات الحشرية (Organophosphate): هدف الأتروبين جفاف الصدر!',
    detail:
      'في التسمم بالمبيدات الزراعية في مصر: هدف جرعات الأتروبين المتضاعفة هو جفاف إفرازات الصدر والشعب الهوائية (Clear Lungs) وليس اتساع حدقة العين! ولا تنسَ نزع الملابس وغسل الجلد وحماية الفريق الطبي، وممنوع Succinylcholine للتنبيب.',
    matches: ({ combined }) =>
      /organophosphate|مبيد|مبيدات|فوسفور|atropine.*تسمم|تسمم.*مبيد/i.test(combined),
  },
  {
    id: 'trap-aluminum-phosphide-egypt',
    severity: 'critical',
    title: 'تحذير قاتل لحبة الغلة (Aluminum Phosphide): ممنوع الماء أو غسيل المعدة بالماء!',
    detail:
      'ملامسة حبة الغلة للماء أو محلول الملح تحرر غاز الفوسفين القاتل فوراً! ممنوع إعطاء ماء أو لبن أو غسيل معدة بالماء — يُستخدم زيت البرافين / جوز الهند إن وُجد مع نقل فوري للرعاية المركزة (ICU) ودعم الضغط والماغنيسيوم.',
    matches: ({ combined }) => /حبة\s*الغلة|حبه\s*الغله|قرص\s*الغلة|aluminum\s*phosphide|فوسفين/i.test(combined),
  },
  {
    id: 'trap-button-battery-emergency',
    severity: 'critical',
    title: 'طوارئ بلع البطارية (Button Battery): منظار خلال ساعتين بدون انتظار صيام!',
    detail:
      'البطارية العالقة بالمريء تسبب حرقاً كهربائياً وثقباً قاتلاً خلال ساعتين: استخراج بالمنظار فوراً دون انتظار صيام! لو البلع خلال < 12 ساعة وعمر الطفل > سنة: 10 سم عسل كل 10 دقائق في الطريق (ممنوع العسل < سنة)، وممنوع إحداث قيء.',
    matches: ({ combined }) => /بطارية|بطاريه|button\s*battery|حجر\s*ساعة/i.test(combined),
  },
  {
    id: 'trap-hyponatremia-ods',
    severity: 'critical',
    title: 'سقف تصحيح هبوط الصوديوم الشديد (Na+ < 120): حد أقصى 6–8 mEq/L خلال 24 ساعة!',
    detail:
      'رفع الصوديوم بسرعة (> 8–10 mEq/L في 24 ساعة) يسبب تحلل المايلين الجسري القاتل (Osmotic Demyelination Syndrome)؛ في التشنجات أو الغيبوبة فقط يُعطى 100–150 سم NaCl 3% خلال 20 دقيقة لرفع Na+ بـ 4–6 mEq ثم إبطاء التصحيح.',
    matches: ({ params, combined }) =>
      (params.serumNa !== null && params.serumNa < 125) ||
      /hyponatremia|هبوط\s*صوديوم|نقص\s*صوديوم|صوديوم\s*منخفض/i.test(combined),
  },
  {
    id: 'trap-copd-oxygen-target',
    severity: 'warning',
    title: 'هدف الأكسجين في مريض COPD: استهدف SpO2 بين 88%–92% فقط!',
    detail:
      'الأكسجين عالي التدفق العشوائي في مريض السدة الرئوية المزمنة (COPD) يرفع ثاني أكسيد الكربون ويسبب غيبوبة CO2 Narcosis — استخدم Venturi Mask (24%–28%) أو Nasal Cannula 1–2 L/min واستهدف 88%–92%.',
    matches: ({ combined }) => /\bcopd\b|سدة\s*رئوية|سده\s*رئويه|احتباس\s*ثاني\s*أكسيد/i.test(combined),
  },
  {
    id: 'trap-gout-allopurinol',
    severity: 'warning',
    title: 'فخ النقرس الحاد (Acute Gout): لا تبدأ ولا توقف Zyloric (Allopurinol) أثناء النوبة!',
    detail:
      'بدء أو إيقاف Allopurinol (Zyloric / No-Uric) أثناء نوبة النقرس الحادة يطيل النوبة ويزيد الألم سوءاً؛ عالج الالتهاب الحاد أولاً بـ Colchicine أو NSAID أو Prednisolone، ثم ابدأ خافض اليوريك بعد هدوء النوبة.',
    matches: ({ combined }) => /gout|نقرس|allopurinol|zyloric|زيلوريك|كولشيسين|colchicine/i.test(combined),
  },
  {
    id: 'trap-varicella-nsaid',
    severity: 'critical',
    title: 'ممنوع Ibuprofen / Aspirin في الجديري المائي (Chickenpox / Varicella)',
    detail:
      'الإيبوبروفين في الجديري المائي يرفع خطر التهاب اللفافة الناخر القاتل (Necrotizing Fasciitis) والأسبرين يسبب متلازمة راي — استخدم Paracetamol فقط لخفض الحرارة.',
    matches: ({ combined }) => /جديري|جدرى|varicella|chickenpox/i.test(combined),
  },
  {
    id: 'trap-hepatic-sedatives',
    severity: 'critical',
    title: 'ممنوع المهدئات (Benzodiazepines) و NSAIDs في مرضى تليف الكبد وغيبوبة الكبد',
    detail:
      'في مرضى تليف الكبد (شائع جداً في مصر): المهدئات تُفاقم غيبوبة الكبد وتُوقف التنفس، و NSAIDs تسبب نزيف دوالي وفشل كلوي كبدي (Hepatorenal Syndrome) — ابحث دائماً عن السبب المحفز للغيبوبة (نزيف، SBP، إمساك، هبوط K+).',
    matches: ({ combined }) =>
      /غيبوبة\s*كبد|hepatic\s*encephalopathy|تليف\s*كبد|cirrhosis|استسقاء|دوالي\s*مريء|variceal|\bsbp\b/i.test(combined),
  },
  {
    id: 'trap-testicular-torsion-delay',
    severity: 'critical',
    title: 'طوارئ التواء الخصية (Testicular Torsion): لا تؤخر الجراحة بانتظار الدوبلر!',
    detail:
      'النافذة الذهبية لإنقاذ الخصية هي أول 6 ساعات؛ إذا كان الاشتباه السريري قوياً (ألم مفاجئ حاد، خصية مرتفعة أفقياً، غياب Cremasteric reflex) استدعِ المسالك للعمليات فوراً دون تأخير!',
    matches: ({ combined }) => /التواء\s*خصية|التواء\s*الخصية|testicular\s*torsion|ألم\s*خصية|وجع\s*خصية/i.test(combined),
  },
  {
    id: 'trap-ectopic-reproductive-age',
    severity: 'critical',
    title: 'قاعدة الاستقبال الذهبية: أي سيدة بسن الإنجاب بألم بطن أو نزيف = اختبار حمل β-hCG فوراً!',
    detail:
      'لا تخرج سيدة في سن الإنجاب بألم أسفل البطن أو دوخة/هبوط ضغط قبل استبعاد الحمل خارج الرحم المنفجر (Ruptured Ectopic Pregnancy) باختبار حمل فوري وسونار، ولا تنسَ حقنة Anti-D لو فصيلتها Rh سالب.',
    matches: ({ combined }) =>
      /ectopic|حمل\s*خارج\s*الرحم|نزيف\s*مهبلي|ألم\s*حوض|التواء\s*مبيض|ovarian\s*torsion/i.test(combined),
  },
  {
    id: 'trap-pprom-no-pv',
    severity: 'critical',
    title: 'ممنوع الفحص المهبلي اليدوي المتكرر (Digital PV) في نزول ماء الجنين (PPROM) أو النزيف!',
    detail:
      'الفحص المهبلي اليدوي في PPROM يرفع خطر التهاب السائل الأمنيوسي القاتل (Chorioamnionitis) ويُقصّر مدة الحمل؛ وفي النزيف بالثلث الثاني/الثالث ممنوع PV قبل استبعاد المشيمة المتقدمة (Placenta Previa) بالسونار! استخدم Sterile Speculum فقط.',
    matches: ({ combined }) => /pprom|prom\b|نزول\s*ماء\s*الجنين|مشيمة\s*متقدمة|placenta\s*previa/i.test(combined),
  },
  {
    id: 'trap-scorpion-snake-tourniquet',
    severity: 'warning',
    title: 'فخ لدغة العقرب والثعبان في مصر: ممنوع التشريط أو المص أو الربط الخانق!',
    detail:
      'تشريط مكان اللدغة أو مص السم أو ربط الطرف بعنف (Tourniquet) يسبب غرغرينا ونزيفاً وعدوى شديدة؛ ثبّت الطرف على مستوى القلب، قيّم العلامات الحيوية وأعطِ المصل المصري المناسب في المستشفى.',
    matches: ({ combined }) => /عقرب|ثعبان|لدغة\s*عقرب|لدغة\s*ثعبان|scorpion|snake\s*bite/i.test(combined),
  },
  {
    id: 'trap-typhoid-widal-trap',
    severity: 'warning',
    title: 'الفخ المصري الشهير: تحليل Widal وحده لا يُشخّص التيفود!',
    detail:
      'تحليل Widal يعطي نتائج إيجابية كاذبة كثيرة في مصر لارتفاع الأجسام المضادة المتوطنة؛ التشخيص يعتمد على الصورة السريرية ومزرعة الدم (Blood Culture) أو البراز، وتجنّب صرف مضادات عشوائية بناءً على Widal 1/160 فقط.',
    matches: ({ combined }) => /widal|فيدال|تيفود|typhoid|enteric\s*fever/i.test(combined),
  },
  {
    id: 'trap-bronchiolitis-no-routine-meds',
    severity: 'warning',
    title: 'فخ التهاب الشعيبات الهوائية (Bronchiolitis / RSV): لا كورتيزون ولا مضادات روتينية!',
    detail:
      'العلاج الأساسي في التهاب الشعيبات الفيروسي (< سنتين) داعم فقط (شفط الأنف بمحلول ملح، أكسجين عند SpO2 < 90–92%، ترطيب/رضاعة) — الكورتيزون والمضادات الحيوية والموسعات الروتينية غير فعالة وتُتجنب إلا بشروط محددة.',
    matches: ({ combined }) => /bronchiolitis|شعيبات\s*هوائية|التهاب\s*شعيبات|\brsv\b/i.test(combined),
  },
  {
    id: 'trap-pancreatitis-no-routine-abx',
    severity: 'warning',
    title: 'فخ التهاب البنكرياس الحاد (Acute Pancreatitis): محاليل معتدلة ولا مضاد حيوي روتيني!',
    detail:
      'أثبتت تجربة WATERFALL أن المحاليل المعتدلة (Ringer Lactate 1.5 ml/kg/hr) أكثر أماناً من الضخ العنيف؛ ولا يُعطى مضاد حيوي وقائي روتيني إلا مع عدوى مثبتة (Infected Necrosis أو Cholangitis).',
    matches: ({ combined }) => /pancreatitis|التهاب\s*بنكرياس|بنكرياس\s*حاد/i.test(combined),
  },
  {
    id: 'trap-renal-colic-obstructed-infected',
    severity: 'critical',
    title: 'طوارئ المغص الكلوي: حصوة سادة + سخونية/عدوى = تحويل عاجل لتركيب دعامة (DJ / PCN)!',
    detail:
      'وجود ارتفاع حرارة أو رعشة مع انسداد حصوة بالكلية (Obstructed Infected Kidney) حالة طارئة تهدد الحياة بتسمم دموي (Urosepsis): ابدأ مضاداً وريدياً فورياً واستدعِ المسالك لتصريف الكلية العاجل ولا تكتفِ بالمسكنات!',
    matches: ({ combined }) =>
      /(?:مغص\s*كلوي|حصو(?:ة|ات)\s*(?:حالب|كل[ىي]|كلوية|مسالك)|renal\s*colic|ureteral\s*stone|kidney\s*stone)/i.test(
        combined
      ),
  },
  {
    id: 'trap-diabetic-foot-vascular',
    severity: 'warning',
    title: 'فخ القدم السكري: لا تفتح أو تصف مضاداً فقط بدون فحص النبض (Dorsalis Pedis / Posterior Tibial)!',
    detail:
      'تقييم التروية الشريانية وعمق القرحة (Probe-to-Bone لاستبعاد Osteomyelitis) وتصوير الأشعة أساسي قبل القرار؛ القصور الشرياني الحاد مع عدوى يتطلب جراحة أوعية عاجلة.',
    matches: ({ combined }) => /قدم\s*سكري|diabetic\s*foot/i.test(combined),
  },
  {
    id: 'trap-pph-txa-window',
    severity: 'warning',
    title: 'قاعدة Kapron (Tranexamic Acid) في نزيف ما بعد الولادة (PPH): خلال أول 3 ساعات!',
    detail:
      'إعطاء Tranexamic Acid 1g IV (Kapron) خلال أول 3 ساعات من الولادة يخفض الوفيات بشكل كبير؛ كما يُمنع Methergine (Methylergometrine) في مريضات ارتفاع الضغط وتسمم الحمل!',
    matches: ({ combined }) => /\bpph\b|نزيف\s*ما\s*بعد\s*الولادة|نزيف\s*بعد\s*الولادة|postpartum\s*hemorrhage/i.test(combined),
  },
  {
    id: 'trap-paracetamol-nac-window',
    severity: 'critical',
    title: 'توقيت مستوى الباراسيتامول والترياق NAC في التسمم الحاد',
    detail:
      'في التسمم بجرعة حادة من الباراسيتامول (> 150 mg/kg أو > 7.5–10 جم للبالغ): يُقاس مستوى الباراسيتامول بعد 4 ساعات من البلع (Rumack-Matthew) وفعالية N-Acetylcysteine (NAC) قصوى خلال أول 8 ساعات!',
    matches: ({ combined }) => /تسمم.*(?:باراسيتامول|سيتال|paracetamol|acetaminophen)|(?:باراسيتامول|paracetamol).*(?:تسمم|overdose|جرعة\s*زائدة)/i.test(combined),
  },
  {
    id: 'trap-peds-otc-cough-antitussives',
    severity: 'critical',
    title: 'ممنوع كاتمات السعال وأدوية الكحة OTC للأطفال الصغار (< 4–6 سنوات)!',
    detail:
      'تُمنع أدوية السعال والبرد التي تُصرف بدون وصفة (خاصة Dextromethorphan مثل Codiphan / Tussilar / Tussivan و Codeine و Selgon ومضادات الهيستامين من الجيل الأول ومزيلات الاحتقان) في الأطفال أقل من 4–6 سنوات وفق إرشادات AAP/FDA/NICE لعدم فعاليتها وخطر تثبيط التنفس والتسمم! العلاج الآمن داعم: سوائل دافئة، نقط/بخاخ محلول ملح للأنف (Saline)، وملعقة عسل أبيض فقط لعمر أكبر من سنة (ممنوع العسل نهائياً تحت عمر سنة لخطر التسمم الوشيقي Infant Botulism!).',
    matches: ({ params, combined }) => {
      const hasCoughOrAntitussive =
        /(?:كح[ةه]|سعال|cough|antitussive|dextromethorphan|codiphan|tussilar|tussivan|selgon|notussil|كوديفان|توسيلار|توسيفان|سيلجون|نوتوسيل)/i.test(
          combined
        );
      const isYoungOrPeds =
        params.isPediatric ||
        (params.ageMonths !== null && params.ageMonths < 72) ||
        /طفل|رضيع|أطفال|اطفال|pediatric|child|infant|toddler/i.test(combined);
      return hasCoughOrAntitussive && isYoungOrPeds;
    },
  },
];

function normalizeArabicForSafety(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/[\u064B-\u065F\u0670]/g, '');
}

/**
 * Evaluates all high-stakes clinical trap guardrails against query, extracted patient context,
 * identified generics, and draft answer text (matching both raw and Arabic-normalized forms).
 * @returns {Array<{id: string, severity: 'critical' | 'warning', title: string, detail: string}>}
 */
export function runClinicalSafetyGuardrails({ question, params, drugGenerics = [], answerText = '' }) {
  const rawQuery = `${question || ''} ${(drugGenerics || []).join(' ')}`.toLowerCase();
  const normQuery = normalizeArabicForSafety(rawQuery);
  const queryAndGenerics = `${rawQuery} ${normQuery}`;
  const rawFull = `${rawQuery} ${answerText || ''}`.toLowerCase();
  const fullContext = `${rawFull} ${normalizeArabicForSafety(rawFull)}`;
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
