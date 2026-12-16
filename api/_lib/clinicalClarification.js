// Server-side Clinical Completeness Gate (Vera-Health-style pre-answer triage).
// Evaluates whether a NEW clinical question is missing critical decision-changing parameters
// (pediatric weight/age, pregnancy/lactation, drug allergies, renal status, severity/red flags, onset).
// - Complete cases: 0ms pass-through directly to the 4-layer Hybrid Evidence Pipeline.
// - Underspecified cases: <5ms deterministic high-impact triage cards (or fast LLM fallback <1.5-2.5s),
//   strictly capped at 2-3 questions with 2-4 concise Arabic options each.

import { callMuseEmberJson, PRIMARY_MUSE_MODEL } from './museEmberClient.js';

function normalizeAr(text) {
  return String(text || '')
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/\s+/g, ' ')
    .trim();
}

const PURE_EDUCATIONAL_OR_PRICE_RE =
  /^(?:يعني\s*ايه|يعني\s*اي|ما\s*(?:هو|هي)\s*(?:تعريف|معني|الفرق|اسباب|اعراض|معايير|مضاعفات)|ايه\s*(?:هو|هي|الفرق|معايير|ميكانيزم)|ازاي\s*(?:بيشتغل|يعمل|اقرا|نحسب)|شرح\s+|كم\s*سعر|بكام\s+|سعر\s+)/i;

const EXPLICIT_BINARY_SAFETY_QUESTION_RE =
  /(?:هل\s*(?:ادي|اعطي|اكتب|ابدا|ينفع|آمن|امن|مسموح|ممنوع)|ايه\s*المضاد\s*الحيوي\s*الامن\s*والممنوع|ادي\s+\S+\s+الاول\s+ولا)/i;

function hasExactBp(text) {
  return /\b\d{2,3}\s*\/\s*\d{2,3}\b/.test(String(text || ''));
}

function hasExplicitAllergyInfo(norm) {
  return /حساسيه\s*(?:من\s*)?(?:بنسلين|سيفالو|سلفا|ادويه|دواء)|بدون\s*حساسيه|لا\s*توجد\s*حساسيه|مفيش\s*حساسيه|allergy/i.test(
    norm
  );
}

function hasExplicitDuration(norm) {
  return /(?:من|منذ|بقال[هها]|لمده|خلال)\s*(?:\d+|ساعه|ساعتين|ساعات|يوم|يومين|ايام|اسبوع|اسبوعين|شهر)|(?:\d+|ساعتين|يومين)\s*(?:ساعه|ساعات|يوم|ايام|دقيقه|دقائق)|مفاجئ|فجاه|حاد\s*من/i.test(
    norm
  );
}

function hasExplicitSeverityOrRedFlags(norm) {
  return /stridor|صرير|زرقه|زرقان|سحب\s*ضلوع|خمول|غيبوبه|تشنج|صدمه|هبوط\s*ضغط|صداع\s*وزغلله|زغلله|تحجر|rigidity|صفير\s*وشفاه\s*متورمه|متورمه|k\+\s*=|بوتاسيوم\s*=|spo2\s*<?\s*\d|تشبع\s*اكسجين|بدون\s*علامات\s*خطر|مستقر|بدون\s*صديد|لا\s*توجد\s*علامات/i.test(
    norm
  );
}

function buildCuratedClarificationCard(cleanQuestion, params) {
  const norm = normalizeAr(cleanQuestion);
  const questions = [];

  const isPediatricCue =
    Boolean(params.isPediatric || params.isNeonate) ||
    /(?:^|\s)(?:طفل|طفله|رضيع|وليد|ابني|بنتي|اطفال)(?:\s|$)/i.test(norm);

  // 1) Pediatric Croup (exclude adult angina "خناق صدري")
  if (!/خناق\s*صدري/i.test(norm) && /كروب|خناق(?!\s*صدري)|صوت\s*نباحي|croup/i.test(norm)) {
    if (!params.weightKg) {
      questions.push({
        id: 'q_weight',
        label: 'وزن الطفل التقريبي؟',
        type: 'pills_with_input',
        input_placeholder: 'أو اكتب الوزن بالكجم...',
        options: ['أقل من 10 كجم', '10 – 15 كجم', '16 – 25 كجم', 'أكثر من 25 كجم'],
      });
    }
    if (!/stridor|صرير|سحب|زرقه|خفيف|متوسط|شديد/i.test(norm)) {
      questions.push({
        id: 'q_croup_severity',
        label: 'هل يوجد صرير تنفسي (Stridor) أثناء الراحة؟',
        type: 'single_select',
        options: ['لا (مع البكاء فقط — خفيف)', 'نعم (أثناء الراحة — متوسط)', 'شديد مع سحب ضلوع أو زرقة'],
      });
    }
    if (!/قيء|ترجيع|بلع|لعاب|فموي/i.test(norm) && questions.length < 3) {
      questions.push({
        id: 'q_croup_oral',
        label: 'حالة البلع والقيء حالياً؟',
        type: 'single_select',
        options: ['يتحمل الشراب فموياً', 'قيء متكرر / رافض للفموي', 'سيلان لعاب وصعوبة بلع (Red Flag)'],
      });
    }
    if (questions.length >= 1) {
      return {
        intro: 'لتدقيق جرعة الديكساميثازون وقرار جلسة الأدرينالين، حدد التالي:',
        questions: questions.slice(0, 3),
      };
    }
    return null;
  }

  // 2) Pediatric Asthma / Bronchiolitis / Wheezing
  if (isPediatricCue && /ربو|ازمه\s*صدر|صفير|نهجان|شعيبات|bronchiolitis|asthma|فاركولين/i.test(norm)) {
    if (!params.weightKg) {
      questions.push({
        id: 'q_weight',
        label: 'وزن الطفل التقريبي؟',
        type: 'pills_with_input',
        input_placeholder: 'أو اكتب الوزن بالكجم...',
        options: ['أقل من 10 كجم', '10 – 15 كجم', '16 – 25 كجم', 'أكثر من 25 كجم'],
      });
    }
    if (params.ageMonths === null) {
      questions.push({
        id: 'q_age',
        label: 'عمر الطفل؟',
        type: 'pills_with_input',
        input_placeholder: 'أو اكتب العمر (شهور/سنوات)...',
        options: ['أقل من سنتين', '2 – 5 سنوات', 'أكثر من 5 سنوات'],
      });
    }
    if (!hasExplicitSeverityOrRedFlags(norm)) {
      questions.push({
        id: 'q_resp_rf',
        label: 'علامات الشدة التنفسية الحالية؟',
        type: 'multi_select',
        options: ['لا توجد (مستقر)', 'SpO2 أقل من 92%', 'سحب ضلوع شديد / نهجان', 'خمول أو صعوبة كلام'],
      });
    }
    if (questions.length >= 1) {
      return {
        intro: 'لتحديد جرعة الجلسات والكورتيزون وقرار الحجز بدقة، حدد التالي:',
        questions: questions.slice(0, 3),
      };
    }
    return null;
  }

  // 3) Pediatric Gastroenteritis / Diarrhea / Vomiting / Dehydration
  if (isPediatricCue && /نزله\s*معويه|اسهال|ترجيع|قيء|جفاف/i.test(norm)) {
    if (!params.weightKg) {
      questions.push({
        id: 'q_weight',
        label: 'وزن الطفل التقريبي؟',
        type: 'pills_with_input',
        input_placeholder: 'أو اكتب الوزن بالكجم...',
        options: ['أقل من 10 كجم', '10 – 15 كجم', '16 – 25 كجم', 'أكثر من 25 كجم'],
      });
    }
    if (!/جفاف\s*(?:بسيط|متوسط|شديد)|خمول|عين\s*غائره/i.test(norm)) {
      questions.push({
        id: 'q_dehydration',
        label: 'درجة الجفاف السريرية؟',
        type: 'single_select',
        options: ['بدون جفاف / بسيط (يشرب طبيعي)', 'متوسط (عطشان / عين غائرة)', 'شديد (خمول / لا يشرب)'],
      });
    }
    if (!hasExplicitSeverityOrRedFlags(norm)) {
      questions.push({
        id: 'q_ge_rf',
        label: 'هل توجد علامات خطرة حالياً؟',
        type: 'multi_select',
        options: ['لا توجد', 'قيء مستمر لكل سائل', 'دم في البراز', 'سخونية عالية مستمرة'],
      });
    }
    if (questions.length >= 1) {
      return {
        intro: 'لتحديد خطة الإماهة (WHO A/B/C) والجرعات الدقيقة بالوزن، حدد التالي:',
        questions: questions.slice(0, 3),
      };
    }
    return null;
  }

  // 4) Pediatric Bacterial Infection / Antibiotic Dosing (Tonsillitis, Otitis, Pneumonia, UTI, Cellulitis)
  if (
    isPediatricCue &&
    /لوز|حلق|اذن|التهاب\s*رئوي|نيمونيا|pneumonia|مسالك|بول|uti\b|مضاد|اوجمنتين|اموكسيسيل|cellulitis|خراج/i.test(
      norm
    )
  ) {
    if (!params.weightKg) {
      questions.push({
        id: 'q_weight',
        label: 'وزن الطفل التقريبي؟',
        type: 'pills_with_input',
        input_placeholder: 'أو اكتب الوزن بالكجم...',
        options: ['أقل من 10 كجم', '10 – 15 كجم', '16 – 25 كجم', 'أكثر من 25 كجم'],
      });
    }
    if (!hasExplicitAllergyInfo(norm)) {
      questions.push({
        id: 'q_allergy',
        label: 'هل توجد حساسية من البنسلين؟',
        type: 'single_select',
        options: ['لا توجد حساسية', 'نعم (طفح جلدي)', 'نعم (حساسية شديدة / Anaphylaxis)'],
      });
    }
    if (!hasExplicitSeverityOrRedFlags(norm)) {
      questions.push({
        id: 'q_peds_rf',
        label: 'هل توجد علامات خطرة حالياً؟',
        type: 'multi_select',
        options: ['لا توجد', 'سخونية عالية مستمرة', 'قيء متكرر', 'صعوبة تنفس / خمول'],
      });
    }
    if (questions.length >= 1) {
      return {
        intro: 'لتدقيق الجرعة واختيار المضاد الحيوي الأنسب، حدد التالي:',
        questions: questions.slice(0, 3),
      };
    }
    return null;
  }

  // 5) Generic Pediatric Case missing weight or age (e.g. "طفل سخن وبيكح", "طفل عنده طفح جلدي")
  if (isPediatricCue && (!params.weightKg || params.ageMonths === null)) {
    if (!params.weightKg) {
      questions.push({
        id: 'q_weight',
        label: 'وزن الطفل التقريبي؟',
        type: 'pills_with_input',
        input_placeholder: 'أو اكتب الوزن بالكجم...',
        options: ['أقل من 10 كجم', '10 – 15 كجم', '16 – 25 كجم', 'أكثر من 25 كجم'],
      });
    }
    if (params.ageMonths === null) {
      questions.push({
        id: 'q_age',
        label: 'عمر الطفل؟',
        type: 'pills_with_input',
        input_placeholder: 'أو اكتب العمر (شهور/سنوات)...',
        options: ['أقل من 3 شهور', '3 – 12 شهراً', '1 – 5 سنوات', 'أكثر من 5 سنوات'],
      });
    }
    if (!hasExplicitSeverityOrRedFlags(norm)) {
      questions.push({
        id: 'q_peds_rf',
        label: 'هل توجد علامات خطرة حالياً؟',
        type: 'multi_select',
        options: ['لا توجد', 'خمول شديد / صعوبة إفاقة', 'صعوبة تنفس', 'قيء مستمر أو رفض رضاعة'],
      });
    }
    if (questions.length >= 1) {
      return {
        intro: 'لتدقيق التقييم والجرعات المناسبة لعمر ووزن الطفل، حدد التالي:',
        questions: questions.slice(0, 3),
      };
    }
  }

  // 6) Adult / Unspecified UTI / Dysuria
  if (!isPediatricCue && /مسالك\s*بوليه|التهاب\s*بول|حرقان\s*بول|uti\b/i.test(norm)) {
    if (!params.isPregnant && !params.isLactating && !/(?:^|\s)(?:ذكر|راجل|رجل|شاب)(?:\s|$)/i.test(norm)) {
      questions.push({
        id: 'q_uti_status',
        label: 'حالة المريض / الحمل والرضاعة؟',
        type: 'single_select',
        options: ['أنثى غير حامل', 'حامل', 'مرضعة', 'ذكر بالغ'],
      });
    }
    if (!hasExplicitSeverityOrRedFlags(norm)) {
      questions.push({
        id: 'q_uti_rf',
        label: 'هل توجد علامات التهاب كلوي علوي (Pyelonephritis)؟',
        type: 'multi_select',
        options: ['لا توجد (حرقان بول فقط)', 'سخونية ورعشة', 'ألم بالخاصرة', 'قيء مستمر'],
      });
    }
    if (!hasExplicitAllergyInfo(norm) && !params.hasRenalImpairment && questions.length < 3) {
      questions.push({
        id: 'q_uti_safety',
        label: 'حساسية أدوية أو قصور كلوي؟',
        type: 'single_select',
        options: ['لا توجد حساسية والكلى طبيعية', 'حساسية مضادات / أنيميا فول', 'قصور كلوي مزمن'],
      });
    }
    if (questions.length >= 2) {
      return {
        intro: 'لتحديد المضاد الآمن والمدة المناسبة بدقة، حدد التالي:',
        questions: questions.slice(0, 3),
      };
    }
    return null;
  }

  // 7) Adult RLQ / Abdominal / Flank Pain (undiagnosed presentation)
  if (
    !isPediatricCue &&
    !/التهاب\s*زائده.*غير\s*مضاعف|uncomplicated\s*appendic/i.test(norm) &&
    /جنب[هها]?\s*اليمين|الجانب\s*الايمن|اسفل\s*البطن|خاصره|مغص\s*كلوي|الم\s*بطن|وجع\s*بطن/i.test(norm)
  ) {
    if (params.ageMonths === null && !params.isPregnant && !/(?:^|\s)(?:ذكر|راجل|شاب|انثي|سيده|بنت)(?:\s|$)/i.test(norm)) {
      questions.push({
        id: 'q_demo',
        label: 'عمر ونوع المريض؟',
        type: 'pills_with_input',
        input_placeholder: 'مثال: شاب 24 سنة...',
        options: ['ذكر بالغ', 'أنثى (غير حامل)', 'أنثى في سن الإنجاب / احتمال حمل', 'مُسن (أكبر من 60 سنة)'],
      });
    }
    if (!hasExplicitDuration(norm)) {
      questions.push({
        id: 'q_onset',
        label: 'مدة بداية الألم؟',
        type: 'single_select',
        options: ['مفاجئ (أقل من 6 ساعات)', 'خلال 6 – 24 ساعة', 'أكثر من 24 ساعة'],
      });
    }
    if (!hasExplicitSeverityOrRedFlags(norm)) {
      questions.push({
        id: 'q_abd_rf',
        label: 'هل توجد علامات مصاحبة أو خطرة؟',
        type: 'multi_select',
        options: ['لا توجد', 'سخونية أو قيء متكرر', 'تحجر بالبطن (Rigidity)', 'حرقان أو دم بالبول'],
      });
    }
    if (questions.length >= 2) {
      return {
        intro: 'لتضييق التشخيص وتحديد الفحص والخطوة الأولى بدقة، حدد التالي:',
        questions: questions.slice(0, 3),
      };
    }
    return null;
  }

  // 8) Hypertension Urgency / Emergency
  if (!isPediatricCue && /ضغط\s*(?:عالي|مرتفع)|ارتفاع\s*ضغط|ضغط[هها]\s*(?:عالي|\d)/i.test(norm)) {
    if (!hasExactBp(cleanQuestion)) {
      questions.push({
        id: 'q_bp',
        label: 'قراءة الضغط الحالية؟',
        type: 'pills_with_input',
        input_placeholder: 'مثال: 180/110...',
        options: ['140/90 – 159/99', '160/100 – 179/109', '≥ 180/120'],
      });
    }
    if (!hasExplicitSeverityOrRedFlags(norm)) {
      questions.push({
        id: 'q_htn_rf',
        label: 'هل توجد علامات إصابة أعضاء مستهدفة؟',
        type: 'multi_select',
        options: ['لا توجد (بدون أعراض)', 'ألم صدر أو ضيق نفس', 'صداع شديد / زغللة / ضعف عصبي', 'المريضة حامل'],
      });
    }
    if (!params.isPregnant && !params.hasRenalImpairment && questions.length < 3) {
      questions.push({
        id: 'q_htn_comorbid',
        label: 'هل توجد أمراض مزمنة أو حمل؟',
        type: 'single_select',
        options: ['ضغط فقط بدون أمراض أخرى', 'سكري أو قصور كلوي', 'حامل / نفاس'],
      });
    }
    if (questions.length >= 2) {
      return {
        intro: 'للتمييز بين طوارئ الضغط وارتفاع الضغط المستقر وتحديد الدواء الآمن، حدد التالي:',
        questions: questions.slice(0, 3),
      };
    }
    return null;
  }

  // 9) Adult Chest Pain (undiagnosed)
  if (!isPediatricCue && /(?:الم|وجع)\s*(?:في\s*)?(?:الصدر|صدر)|صدر[هها]\s*بيوجع/i.test(norm) && !/stemi|nstemi|ecg/i.test(norm)) {
    if (!hasExplicitDuration(norm)) {
      questions.push({
        id: 'q_cp_char',
        label: 'طبيعة الألم ومدته؟',
        type: 'single_select',
        options: ['ضاغط منتصف الصدر (< 20 دقيقة)', 'ضاغط مستمر (> 20 دقيقة)', 'طعني يزيد مع النفس أو الحركة'],
      });
    }
    if (!hasExplicitSeverityOrRedFlags(norm)) {
      questions.push({
        id: 'q_cp_rf',
        label: 'هل توجد علامات خطورة مصاحبة؟',
        type: 'multi_select',
        options: ['لا توجد', 'عرق غزير وغثيان', 'ضيق تنفس أو هبوط ضغط', 'تسميع للذراع أو الفك'],
      });
    }
    if (questions.length >= 1) {
      return {
        intro: 'لتقييم خطورة ألم الصدر وتحديد خطوات الطوارئ الفورية، حدد التالي:',
        questions: questions.slice(0, 3),
      };
    }
    return null;
  }

  // 10) Adult Bacterial Infection / Antibiotic choice (Tonsillitis, Cellulitis, Pneumonia, Abscess)
  if (
    !isPediatricCue &&
    /لوز|حلق|التهاب\s*رئوي|نيمونيا|pneumonia|cellulitis|التهاب\s*جلد|خلوي|خراج|مضاد\s*حيوي/i.test(norm)
  ) {
    if (!hasExplicitAllergyInfo(norm)) {
      questions.push({
        id: 'q_allergy',
        label: 'هل توجد حساسية من البنسلين؟',
        type: 'single_select',
        options: ['لا توجد حساسية', 'نعم (طفح جلدي)', 'نعم (حساسية شديدة / Anaphylaxis)'],
      });
    }
    if (!params.isPregnant && !params.isLactating && !params.hasRenalImpairment && !/(?:^|\s)(?:ذكر|راجل|شاب|رجل)(?:\s|$)/i.test(norm)) {
      questions.push({
        id: 'q_adult_safety',
        label: 'حمل / رضاعة أو قصور كلوي؟',
        type: 'single_select',
        options: ['بالغ سليم (لا حمل ولا كلى)', 'حامل أو مرضعة', 'قصور كلوي مزمن'],
      });
    }
    if (!hasExplicitSeverityOrRedFlags(norm) && questions.length < 3) {
      questions.push({
        id: 'q_inf_rf',
        label: 'هل توجد علامات شدة أو خطورة حالياً؟',
        type: 'multi_select',
        options: ['لا توجد (حالة مستقرة)', 'سخونية عالية ورعشة', 'تجمع صديدي / خراج', 'هبوط ضغط أو نهجان'],
      });
    }
    if (questions.length >= 2) {
      return {
        intro: 'لاختيار المضاد الحيوي الأنسب والأكثر أماناً، حدد التالي:',
        questions: questions.slice(0, 3),
      };
    }
  }

  return null;
}

function sanitizeLlmQuestions(rawQuestions) {
  if (!Array.isArray(rawQuestions)) return [];
  const validTypes = new Set(['single_select', 'multi_select', 'pills_with_input']);
  const out = [];
  for (let i = 0; i < rawQuestions.length && out.length < 3; i++) {
    const q = rawQuestions[i];
    if (!q || typeof q !== 'object') continue;
    const label = String(q.label || '').trim().slice(0, 90);
    const type = validTypes.has(q.type) ? q.type : 'single_select';
    const options = Array.isArray(q.options)
      ? q.options
          .map((o) => String(o || '').trim().slice(0, 48))
          .filter(Boolean)
          .slice(0, 4)
      : [];
    if (!label || options.length < 2) continue;
    const item = {
      id: String(q.id || `q${out.length + 1}`).replace(/[^a-zA-Z0-9_-]/g, '') || `q${out.length + 1}`,
      label,
      type,
      options,
    };
    if (type === 'pills_with_input') {
      item.input_placeholder = String(q.input_placeholder || 'أو اكتب القيمة الدقيقة...').trim().slice(0, 60);
    }
    out.push(item);
  }
  return out;
}

/**
 * Evaluates clinical completeness for a NEW clinical question BEFORE running heavy RAG.
 * Returns { needsClarification: false } if complete (0ms fast-pass on complete/safety/educational queries),
 * or { needsClarification: true, intro, questions, source } (<5ms curated or fast LLM fallback).
 */
export async function evaluateClinicalCompleteness({
  cleanQuestion,
  params,
  hasImage = false,
  skipClarification = false,
  isFollowUp = false,
  museApiKey = '',
}) {
  if (skipClarification || hasImage || isFollowUp) {
    return { needsClarification: false, reason: 'bypassed' };
  }

  const norm = normalizeAr(cleanQuestion);

  // 1) Pure educational / definition / drug-price-only questions -> COMPLETE (0ms)
  if (PURE_EDUCATIONAL_OR_PRICE_RE.test(norm)) {
    return { needsClarification: false, reason: 'educational_or_price' };
  }

  // 2) Explicit binary safety/contraindication trap questions with key patient factor already stated -> COMPLETE (0ms)
  const hasCorePatientFactor =
    Boolean(params.weightKg) ||
    params.ageMonths !== null ||
    Boolean(params.isNeonate || params.isPregnant || params.isLactating || params.hasRenalImpairment);
  if (EXPLICIT_BINARY_SAFETY_QUESTION_RE.test(norm) && hasCorePatientFactor) {
    return { needsClarification: false, reason: 'explicit_safety_complete' };
  }

  // 3) Complete pediatric case (weight + age already provided, or weight + explicit drug/dose target) -> COMPLETE (0ms)
  if (params.weightKg && (params.ageMonths !== null || /جرعه|سعر|كام\s*مل|كم\s*مل/i.test(norm))) {
    return { needsClarification: false, reason: 'pediatric_params_complete' };
  }

  // 4) Complete pregnancy/OB emergency case with exact vitals & red flags -> COMPLETE (0ms)
  if (params.isPregnant && (hasExactBp(cleanQuestion) || hasExplicitSeverityOrRedFlags(norm))) {
    return { needsClarification: false, reason: 'ob_params_complete' };
  }

  // 5) Fast <3ms curated clinical triage cards for high-frequency Egyptian ER/clinic scenarios
  const curated = buildCuratedClarificationCard(cleanQuestion, params);
  if (curated && curated.questions.length > 0) {
    return {
      needsClarification: true,
      intro: curated.intro,
      questions: curated.questions,
      source: 'curated_triage',
    };
  }

  // 6) If question is already rich/detailed (>110 chars with explicit vitals/labs/demographics), treat as COMPLETE (0ms)
  if (
    cleanQuestion.length >= 110 &&
    (hasCorePatientFactor || hasExactBp(cleanQuestion) || hasExplicitSeverityOrRedFlags(norm))
  ) {
    return { needsClarification: false, reason: 'detailed_case_complete' };
  }

  // 7) Fast LLM fallback gate ONLY for short/ambiguous clinical questions not covered by curated rules
  if (museApiKey && cleanQuestion.length <= 130 && !hasCorePatientFactor) {
    const gatePrompt = `You are a fast Egyptian ER triage completeness checker.
Doctor's question: "${cleanQuestion}"

Decide if CRITICAL decision-changing patient info is missing (weight/age for kids, pregnancy/lactation, drug allergy, renal impairment, severity/red flags, or onset duration).
- If the question is already answerable accurately without risking wrong dosing/management, return: {"status":"COMPLETE"}
- ONLY if missing 2-3 critical parameters that materially change drug choice or dose, return:
{
  "status": "NEEDS_CLARIFICATION",
  "intro": "لتدقيق الجرعة والخطة بأعلى دقة، حدد التالي:",
  "questions": [
    {
      "id": "q1",
      "label": "سؤال قصير بالعربية؟",
      "type": "single_select | multi_select | pills_with_input",
      "input_placeholder": "اختياري لنوع pills_with_input فقط",
      "options": ["خيار 1", "خيار 2", "خيار 3"]
    }
  ]
}
Strict rules: max 3 questions, 2-4 very short Arabic options each, NEVER ask anything already stated in the question. Return ONLY valid JSON.`;

    const res = await callMuseEmberJson({
      apiKey: museApiKey,
      model: PRIMARY_MUSE_MODEL,
      userPrompt: gatePrompt,
      temperature: 0.0,
      maxTokens: 480,
      reasoningEffort: 'minimal',
      timeoutMs: 2800,
    });

    if (res.ok && String(res.parsed?.status || '').toUpperCase() === 'NEEDS_CLARIFICATION') {
      const sanitized = sanitizeLlmQuestions(res.parsed.questions);
      if (sanitized.length >= 1) {
        return {
          needsClarification: true,
          intro:
            typeof res.parsed.intro === 'string' && res.parsed.intro.trim()
              ? res.parsed.intro.trim().slice(0, 120)
              : 'لتدقيق الجرعة والخطة بأعلى دقة، حدد التالي:',
          questions: sanitized,
          source: `${res.modelUsed || PRIMARY_MUSE_MODEL}:triage`,
        };
      }
    }
  }

  return { needsClarification: false, reason: 'complete_default' };
}

/**
 * Formats structured clarification answers from the frontend into a clean, self-contained clinical string
 * WITHOUT injecting raw question-label words (like "الحمل" or "قصور كلوي" or "قيء") that could falsely
 * trigger regex calculators or safety guardrails when the doctor chose a negative answer ("غير حامل", "لا توجد").
 */
export function formatClarificationAnswersForClinicalText(clarificationAnswers) {
  if (!Array.isArray(clarificationAnswers) || clarificationAnswers.length === 0) return '';
  const parts = [];
  for (const item of clarificationAnswers) {
    if (!item || typeof item !== 'object') continue;
    const label = String(item.label || '').trim();
    const rawVal = Array.isArray(item.values)
      ? item.values.map((v) => String(v || '').trim()).filter(Boolean).join('، ')
      : String(item.value || '').trim();
    if (!rawVal) continue;

    // 1) Weight question -> normalized exact weight or range
    if (/وزن/i.test(label)) {
      const val = /^\d+(?:[.,]\d+)?$/.test(rawVal) ? `${rawVal.replace(',', '.')} كجم` : rawVal;
      parts.push(`وزن المريض: ${val}`);
      continue;
    }
    // 2) Age question
    if (/عمر/i.test(label) && !/نوع/i.test(label)) {
      const val = /^\d+(?:[.,]\d+)?$/.test(rawVal) ? `${rawVal.replace(',', '.')} سنوات` : rawVal;
      parts.push(`عمر المريض: ${val}`);
      continue;
    }
    // 3) BP question
    if (/ضغط/i.test(label)) {
      parts.push(`قراءة الضغط: ${rawVal}`);
      continue;
    }
    // 4) Duration question
    if (/مد[ةه]/i.test(label)) {
      parts.push(`المدة: ${rawVal}`);
      continue;
    }
    // 5) Stridor question -> turn bare "نعم/لا" into explicit self-contained clinical fact
    if (/stridor|صرير/i.test(label)) {
      if (/^نعم|^شديد/i.test(rawVal)) {
        parts.push(`يوجد Stridor أثناء الراحة (${rawVal})`);
      } else {
        parts.push(`بدون Stridor أثناء الراحة (${rawVal})`);
      }
      continue;
    }
    // 6) Penicillin allergy question
    if (/بنسلين|حساسي[ةه]/i.test(label) && !/كل[ىي]/i.test(label)) {
      if (/^نعم/i.test(rawVal)) {
        parts.push(`توجد حساسية بنسلين (${rawVal})`);
      } else {
        parts.push(rawVal);
      }
      continue;
    }
    // 7) Red flags / severity multi-select
    if (/علامات|خطر|شد[ةه]/i.test(label)) {
      if (/^لا\s*توجد$/i.test(rawVal)) {
        parts.push('لا توجد علامات خطرة');
      } else {
        parts.push(rawVal);
      }
      continue;
    }
    // 8) All other self-descriptive options (e.g. "أنثى غير حامل", "لا توجد حساسية والكلى طبيعية", "يتحمل الشراب فموياً")
    // Emit ONLY the doctor's chosen value — never leak negative words from the question label!
    parts.push(rawVal);
  }
  return parts.join(' | ');
}
