// Deterministic clinical dosing, fluids, vitals & metabolic calculators.
// Computed 100% in code — never delegated to LLM arithmetic.

function roundClean(num, decimals = 1) {
  const f = 10 ** decimals;
  return Math.round(num * f) / f;
}

function fmtNum(num, decimals = 1) {
  const r = roundClean(num, decimals);
  return Number.isInteger(r) ? String(r) : r.toFixed(decimals).replace(/\.?0+$/, '');
}

/**
 * Extracts clinical patient parameters (weightKg, ageMonths, ageDays, isNeonate,
 * isPregnant, isLactating, hasRenalImpairment, serumNa, rbs, serumCr, sex)
 * from Arabic + English query text and optional explicit patientContext.
 */
export function extractPatientParamsFromText(text, explicitContext = {}) {
  const raw = String(text || '');
  const lower = raw.toLowerCase();

  // Always prefer exact weight explicitly written in the active clinical case text over optional UI sidebar context.
  // Strip range phrases ("10 – 15 كجم", "أقل من 10 كجم", "أكثر من 25 كجم") so approximate ranges never falsely trigger exact mg/kg math!
  const textWithoutWeightRanges = raw
    .replace(/\d+(?:[.,]\d+)?\s*[–-]\s*\d+(?:[.,]\d+)?\s*(?:كيلو(?:\s*جرام)?|كجم|كغ|kgs?\b)/gi, ' ')
    .replace(/(?:أقل|اقل|أكثر|اكثر|أكتر|اكتر)\s*من\s*\d+(?:[.,]\d+)?\s*(?:كيلو(?:\s*جرام)?|كجم|كغ|kgs?\b)/gi, ' ');

  let weightKg = null;
  const wMatch = textWithoutWeightRanges.match(
    /(?:وزن[هها]?\s*(?:حوالي|تقريبا|تقريباً)?\s*[:=]?\s*|weight\s*[:=]?\s*)?(\d+(?:[.,]\d+)?)\s*(?:كيلو(?:\s*جرام)?|كجم|كغ|kgs?\b)/i
  );
  if (wMatch) {
    const parsed = parseFloat(wMatch[1].replace(',', '.'));
    if (Number.isFinite(parsed) && parsed > 0.4 && parsed <= 250) {
      weightKg = parsed;
    }
  }
  if (
    weightKg === null &&
    typeof explicitContext?.weightKg === 'number' &&
    explicitContext.weightKg > 0 &&
    explicitContext.weightKg <= 250
  ) {
    weightKg = explicitContext.weightKg;
  }

  // Prefer age explicitly written in the active clinical case text over optional UI sidebar context
  let ageMonths = null;
  let ageDays = null;

  // Days (neonates)
  const daysMatch = raw.match(
    /(\d+(?:\.\d+)?)\s*(?:يوم|أيام|ايام|days?|d\b(?=\s|$))/i
  );
  const weeksMatch = raw.match(/(\d+)\s*(?:أسبوع|اسبوع|أسابيع|اسابيع|weeks?)/i);
  const monthsMatch = raw.match(/(\d+(?:\.\d+)?)\s*(?:شهر|شهور|أشهر|اشهر|months?|mos?\b)/i);
  const yearsMatch = raw.match(/(\d+(?:\.\d+)?)\s*(?:سنة|سنه|سنين|سنوات|عام|أعوام|years?|yrs?|yo\b)/i);

  if (daysMatch && /وليد|رضيع|حديث\s*الولادة|عمر|neonate|newborn|old/i.test(raw)) {
    ageDays = parseFloat(daysMatch[1]);
    ageMonths = roundClean(ageDays / 30, 2);
  } else if (/شهرين|شهران/i.test(raw)) {
    ageMonths = 2;
  } else if (monthsMatch) {
    ageMonths = parseFloat(monthsMatch[1]);
  } else if (/سنتين|سنتان|عامين|عامان/i.test(raw)) {
    ageMonths = 24;
  } else if (weeksMatch && /رضيع|وليد|عمر|neonate|infant/i.test(raw)) {
    const w = parseFloat(weeksMatch[1]);
    ageDays = w * 7;
    ageMonths = roundClean(ageDays / 30, 2);
  } else if (yearsMatch) {
    ageMonths = parseFloat(yearsMatch[1]) * 12;
  } else if (/وليد|حديث\s*الولادة|حديثي\s*الولادة|حضانة|neonate|newborn/i.test(lower)) {
    ageDays = 7;
    ageMonths = 0.25;
  }

  if (
    ageMonths === null &&
    typeof explicitContext?.ageMonths === 'number' &&
    explicitContext.ageMonths >= 0
  ) {
    ageMonths = explicitContext.ageMonths;
    ageDays = ageMonths <= 1 ? Math.round(ageMonths * 30) : null;
  }

  const isNeonate =
    Boolean(explicitContext?.isNeonate) ||
    (ageDays !== null && ageDays <= 28) ||
    (ageMonths !== null && ageMonths < 1) ||
    /حديث\s*الولادة|حديثي\s*الولادة|وليد\s*(?:عمره)?|مواليد|neonate|newborn|nic[u]/i.test(lower);

  const isInfantUnder6m = ageMonths !== null && ageMonths < 6;

  const isPediatric =
    isNeonate ||
    (ageMonths !== null && ageMonths < 216) ||
    /طفل|طفلة|أطفال|رضيع|رضيعة|مولود|وليد|عمره\s*\d|pediatric|child|infant|toddler/i.test(lower);

  const lowerNoNegPreg = lower.replace(
    /(?:غير\s*حامل|ليست\s*حامل|لا\s*حمل|لا\s*يوجد\s*حمل|بدون\s*حمل|احتمال\s*حمل|not\s*pregnant)/gi,
    ' '
  );
  const isPregnant =
    Boolean(explicitContext?.isPregnant) ||
    /حامل|الحمل|pregnan|trimester|gestation|obstetric/i.test(lowerNoNegPreg);

  const lowerNoNegLact = lower.replace(/(?:غير\s*مرضع|لا\s*رضاعة|بدون\s*رضاعة|not\s*lactating)/gi, ' ');
  const isLactating =
    Boolean(explicitContext?.isLactating) ||
    /ترضع|بترضع|مرضع|رضاعة|lactat|breastfeed/i.test(lowerNoNegLact);

  const lowerNoNegRenal = lower.replace(
    /(?:وظائف\s*الكلى\s*طبيعية|الكلى\s*طبيعية|كلى\s*طبيعية|بدون\s*قصور\s*كلوي|لا\s*يوجد\s*قصور\s*كلوي|لا\s*كلى|ولا\s*كلى|normal\s*renal)/gi,
    ' '
  );
  const hasRenalImpairment =
    Boolean(explicitContext?.hasRenalImpairment) ||
    /قصور\s*كلوي|فشل\s*كلوي|غسيل\s*كلوي|اعتلال\s*كلوي|renal\s*impair|ckd\b|aki\b|creatinine|egfr|crcl/i.test(
      lowerNoNegRenal
    );

  const sex = /مريضة|بنت|ست|امرأة|حامل|female|woman|she\b/i.test(lower)
    ? 'female'
    : 'male';

  const naMatch = raw.match(/(?:na\+?|\bصوديوم)\s*[:=]?\s*(\d{3}(?:\.\d+)?)/i);
  const rbsMatch = raw.match(/(?:rbs|glucose|سكر)\s*[:=]?\s*(\d{2,4})/i);
  const crMatch = raw.match(/(?:cr|creatinine|كرياتينين)\s*[:=]?\s*(\d+(?:\.\d+)?)/i);

  return {
    weightKg,
    ageMonths,
    ageDays,
    isNeonate,
    isInfantUnder6m,
    isPediatric,
    isPregnant,
    isLactating,
    hasRenalImpairment,
    sex,
    serumNa: naMatch ? parseFloat(naMatch[1]) : null,
    rbs: rbsMatch ? parseFloat(rbsMatch[1]) : null,
    serumCr: crMatch ? parseFloat(crMatch[1]) : null,
  };
}

function hasAny(text, patterns) {
  return patterns.some((re) => re.test(text));
}

/**
 * Computes deterministic, guideline-verified calculations relevant to the query.
 * @returns {Array<{id: string, title: string, formula: string, result: string, egyptianPractical: string, maxCap: string, warning?: string}>}
 */
export function runDeterministicCalculations({ question, drugGenerics = [], params = {} }) {
  const combined = `${question || ''} ${(drugGenerics || []).join(' ')}`.toLowerCase();
  const calcs = [];
  const w = params.weightKg;
  const ageM = params.ageMonths;
  const ageY = ageM !== null ? ageM / 12 : null;

  const matchesDrug = (pats) =>
    pats.some(
      (p) =>
        p.test(combined) ||
        drugGenerics.some((g) => p.test(String(g || '').toLowerCase()))
    );

  // 1) Paracetamol (Cetal / Perfalgan / Abimol)
  if (
    w &&
    matchesDrug([
      /paracetamol|acetaminophen|cetal|سيتال|abimol|ابيمول|perfalgan|بيرفالجان|injectmol|انجكتمول|باراسيتامول|خافض/i,
    ])
  ) {
    const rawDose = w * 15;
    const poDose = Math.min(1000, rawDose);
    const poCapHit = rawDose > 1000;
    const poMaxDay = ageM !== null && ageM < 24 ? w * 60 : Math.min(4000, w * 75);
    const syr250Ml = poDose / 50; // 250mg/5ml = 50 mg/ml
    const dropsMl = poDose / 100; // Cetal drops 100mg/ml
    const ivMgPerKg = w <= 10 ? 7.5 : 15;
    const ivDose = Math.min(1000, w * ivMgPerKg);

    calcs.push({
      id: 'calc-paracetamol',
      title: `باراسيتامول (Cetal / Perfalgan) لوزن ${fmtNum(w)} كجم`,
      formula: 'فموي: 15 mg/kg/dose كل 4–6 ساعات | وريدي Perfalgan: 7.5 mg/kg لوزن ≤10 كجم و 15 mg/kg لوزن >10–33 كجم',
      result: `فموي: ${fmtNum(poDose, 0)} مجم/جرعة${poCapHit ? ' (مُسقّف للحد الأقصى)' : ''} · وريدي: ${fmtNum(ivDose, 1)} مجم (${fmtNum(ivDose / 10, 1)} سم من 10mg/ml)`,
      egyptianPractical: `سيتال شراب (250mg/5ml): ${fmtNum(syr250Ml)} سم كل 6 ساعات${w <= 15 ? ` | سيتال نقط (100mg/ml): ${fmtNum(dropsMl)} سم` : ''}`,
      maxCap: `الحد اليومي: ${fmtNum(poMaxDay, 0)} مجم/يوم (${ageM !== null && ageM < 24 ? '60 mg/kg/day < سنتين' : '75 mg/kg/day بحد أقصى 4 جم/يوم'})`,
    });
  }

  // 2) Ibuprofen (Brufen)
  if (
    w &&
    matchesDrug([/ibuprofen|brufen|بروفين|ايبوبروفين|إيبوبروفين|خافض/i])
  ) {
    const rawDose = w * 10;
    const dose = Math.min(400, rawDose);
    const syrMl = dose / 20; // 100mg/5ml = 20 mg/ml
    const isUnder6m = params.isInfantUnder6m || params.isNeonate;
    calcs.push({
      id: 'calc-ibuprofen',
      title: `إيبوبروفين (Brufen 100mg/5ml) لوزن ${fmtNum(w)} كجم`,
      formula: '10 mg/kg/dose كل 6–8 ساعات بعد الأكل (لعمر ≥ 6 شهور فقط)',
      result: isUnder6m
        ? 'ممنوع تماماً تحت عمر 6 شهور!'
        : `${fmtNum(dose, 0)} مجم/جرعة = ${fmtNum(syrMl)} سم كل 6–8 ساعات`,
      egyptianPractical: isUnder6m
        ? 'استخدم Paracetamol (Cetal) بدلاً من Brufen في هذا العمر.'
        : `Brufen 100mg/5ml: ${fmtNum(syrMl)} سم بالسرنجة كل 8 ساعات بعد الأكل`,
      maxCap: 'الحد الأقصى: 40 mg/kg/day أو 400 مجم/جرعة (حتى 1200–2400 مجم/يوم)',
      warning: isUnder6m
        ? 'يُمنع الإيبوبروفين في أقل من 6 شهور وفي حالات الجفاف أو القيء أو الجديري المائي.'
        : undefined,
    });
  }

  // 3) Amoxicillin-Clavulanate (Augmentin / Hibiotic / Curam)
  if (
    w &&
    matchesDrug([
      /augmentin|أوجمنتين|اوجمنتين|hibiotic|هايبيوتك|هاي بيوتك|curam|كيورام|megamox|ميجاموكس|amoxicillin.*clav|co-?amoxiclav/i,
    ])
  ) {
    const stdPerDose = Math.min(875, (w * 45) / 2);
    const stdMl = (stdPerDose / 400) * 5; // 457mg/5ml contains 400mg amox/5ml
    const highPerDose = Math.min(2000, (w * 90) / 2);
    const es600Ml = (highPerDose / 600) * 5; // ES-600 contains 600mg amox/5ml
    calcs.push({
      id: 'calc-augmentin',
      title: `أموكسيسيللين/كلافولانيك (Augmentin / Hibiotic) لوزن ${fmtNum(w)} كجم`,
      formula: 'قياسي: 45 mg/kg/day ÷ 2 (بتركيز 457 = 400mg amox/5ml) | جرعة عالية للأذن/الجيوب: 90 mg/kg/day ÷ 2 (بتركيز ES 600)',
      result: `القياسي: ${fmtNum(stdPerDose, 0)} مجم كل 12 ساعة | العالي: ${fmtNum(highPerDose, 0)} مجم كل 12 ساعة`,
      egyptianPractical: `تركيز 457mg/5ml: ${fmtNum(stdMl)} سم كل 12 ساعة | تركيز ES-600: ${fmtNum(es600Ml)} سم كل 12 ساعة`,
      maxCap: 'الحد الأقصى: 875 مجم/جرعة للتركيز العادي (457)، و 2 جم/جرعة لتركيز ES (14:1 فقط تحت 40 كجم)',
    });
  }

  // 4) Azithromycin (Zithromax / Zithrokan / Zisrocin)
  if (
    w &&
    matchesDrug([/azithromycin|zithromax|zithrokan|zisrocin|xithrone|زيثروماكس|زيثروكان|زيسروسين|ازيثرومايسين/i])
  ) {
    const day1 = Math.min(500, w * 10);
    const day2to5 = Math.min(250, w * 5);
    const gas = Math.min(500, w * 12);
    calcs.push({
      id: 'calc-azithro',
      title: `أزيثرومايسين (200mg/5ml) لوزن ${fmtNum(w)} كجم`,
      formula: 'للصدر اللانمطي: 10 mg/kg يوم 1 ثم 5 mg/kg أيام 2–5 | لالتهاب اللوز GAS (حساسية بنسلين): 12 mg/kg/day × 5 أيام',
      result: `Atypical: ${fmtNum(day1, 0)} مجم (يوم 1) ← ${fmtNum(day2to5, 0)} مجم | GAS: ${fmtNum(gas, 0)} مجم/يوم`,
      egyptianPractical: `من تركيز 200mg/5ml (Zithromax / Zithrokan): ${fmtNum(day1 / 40)} سم يوم 1 ثم ${fmtNum(day2to5 / 40)} سم × 4 أيام (أو ${fmtNum(gas / 40)} سم لـ GAS) — انتبه: Zisrocin 100mg/5ml يضاعف الحجم!`,
      maxCap: 'الحد الأقصى: 500 مجم/يوم (اليوم الأول أو GAS) و 250 مجم/يوم (أيام 2–5)',
    });
  }

  // 5) Ceftriaxone vs Cefotaxime (Neonate block!)
  if (
    w &&
    matchesDrug([/ceftriaxone|cefaxone|xoraxon|wintriaxone|rocephin|سيفاكسون|زوراكسون|سيفترياكسون/i])
  ) {
    if (params.isNeonate) {
      const cefoDose = w * 50;
      calcs.push({
        id: 'calc-ceftriaxone-neonate',
        title: `تعديل مضاد الجيل الثالث لحديث الولادة (${fmtNum(w)} كجم)`,
        formula: 'Ceftriaxone ممنوع في ≤ 28 يوماً ← البديل الآمن Cefotaxime 50 mg/kg/dose IV',
        result: `Cefotaxime: ${fmtNum(cefoDose, 0)} مجم وريدي كل 12 ساعة (عمر ≤7 أيام) أو كل 8 ساعات (أكبر من 7 أيام)`,
        egyptianPractical: 'ممنوع صرف Ceftriaxone (Cefaxone / Xoraxon) تماماً؛ استخدم Cefotaxime IV.',
        maxCap: 'في التهاب السحايا لحديثي الولادة: Cefotaxime 50 mg/kg كل 6–8 ساعات',
        warning: 'ممنوع Ceftriaxone في حديثي الولادة ≤ 28 يوماً: يزيح البيليروبين (Kernicterus) ويرسّب أملاح كالسيوم قاتلة بالرئة والكلى!',
      });
    } else {
      const std = Math.min(2000, w * 50);
      const stdHigh = Math.min(2000, w * 75);
      const men = Math.min(2000, w * 50); // 50 mg/kg q12h
      calcs.push({
        id: 'calc-ceftriaxone',
        title: `سيفترياكسون (Cefaxone / Xoraxon) لوزن ${fmtNum(w)} كجم`,
        formula: 'قياسي: 50–75 mg/kg/day مرة يومياً | التهاب السحايا: 100 mg/kg/day مقسمة 50 mg/kg كل 12 ساعة',
        result: `قياسي: ${fmtNum(std, 0)}–${fmtNum(stdHigh, 0)} مجم/يوم | سحايا: ${fmtNum(men, 0)} مجم كل 12 ساعة`,
        egyptianPractical: 'حدّد فيال IV للوريد وفيال IM للعضل (فيال العضل به ليدوكايين وممنوع للوريد)',
        maxCap: 'الحد الأقصى: 2 جم/جرعة (وحتى 4 جم/يوم في التهاب السحايا)',
      });
    }
  }

  // 6) Croup: Dexamethasone + Nebulized Epinephrine
  if (
    w &&
    matchesDrug([/croup|كروب|خناق|خناق\s*حنجري|laryngotracheobronchitis|dexamethasone|ديكساميثازون|ديكسا|epidron/i])
  ) {
    const dexaMg = Math.min(16, w * 0.6);
    const dexaMl = dexaMg / 4; // 8mg/2ml = 4 mg/ml
    const nebEpiMl = Math.min(5, w * 0.5);
    calcs.push({
      id: 'calc-croup-dexa',
      title: `ديكساميثازون للخناق (Croup) لوزن ${fmtNum(w)} كجم`,
      formula: '0.6 mg/kg جرعة واحدة (المدى 0.15–0.6 mg/kg؛ يُفضّل فموياً أو عضلياً/وريدياً)',
      result: `${fmtNum(dexaMg, 1)} مجم جرعة واحدة (= ${fmtNum(dexaMl, 2)} سم من أمبول 8mg/2ml)`,
      egyptianPractical: `Epidron / Dexamethasone 8mg/2ml: اسحب ${fmtNum(dexaMl, 2)} سم وأعطها فموياً مع عصير (أو IM عند القيء)`,
      maxCap: 'الحد الأقصى: 10–16 مجم للجرعة الواحدة',
    });

    if (hasAny(combined, [/croup|كروب|خناق|stridor|صرير|أدرينالين|إبينفرين|epinephrine|adrenaline/i])) {
      calcs.push({
        id: 'calc-croup-epi',
        title: `جلسة أدرينالين مستنشق (Croup + Stridor) لوزن ${fmtNum(w)} كجم`,
        formula: '0.5 ml/kg من L-Epinephrine 1:1000 (1mg/ml) عبر الاستنشاق بالأكسجين (فقط مع Stridor أثناء الراحة)',
        result: `${fmtNum(nebEpiMl, 1)} مل (${fmtNum(nebEpiMl, 1)} مجم) في جهاز الاستنشاق${w * 0.5 > 5 ? ' (مُسقّف للحد الأقصى 5 مل)' : ''}`,
        egyptianPractical: `أمبول Epinephrine 1mg/ml: ضع ${fmtNum(nebEpiMl, 1)} مل بجهاز النيبولايزر + مراقبة إلزامية 2–4 ساعات (وليس حقناً عضلياً!)`,
        maxCap: 'الحد الأقصى للاستنشاق: 5 مل (5 مجم) — راجع الملصق (1 mg/ml وليس 0.25 mg/ml)',
        warning: 'ممنوع حقن هذه الجرعة (5 مل) عضلياً أو وريدياً — تُعطى بالاستنشاق عبر جهاز النيبولايزر فقط.',
      });
    }
  }

  // 7) Anaphylaxis: Epinephrine IM (only when anaphylaxis/allergy context is present)
  if (
    w &&
    matchesDrug([/anaphylaxis|حساسية\s*مفرطة|صدمة\s*تحسسية|تأق|ارتيكاريا.*صفير|ادريالين.*فخذ|epinephrine.*im/i])
  ) {
    const capMl = w >= 50 ? 0.5 : 0.3;
    const rawMl = w * 0.01;
    const doseMl = Math.min(capMl, rawMl);
    calcs.push({
      id: 'calc-anaphylaxis-epi',
      title: `إبينفرين عضلي (1:1000) لصدمة الحساسية — وزن ${fmtNum(w)} كجم`,
      formula: '0.01 mg/kg (= 0.01 ml/kg من تركيز 1:1000 = 1mg/ml) في عضلة الفخذ الأمامي الجانبي (Vastus Lateralis)',
      result: `${fmtNum(doseMl, 2)} مل (= ${fmtNum(doseMl, 2)} مجم) عضلياً فوراً وتُكرر كل 5–15 دقيقة عند اللزوم`,
      egyptianPractical: `اسحب ${fmtNum(doseMl, 2)} مل من أمبول 1mg/ml بسرنجة 1 مل مدرّجة (Tuberculin) + سن عضلي 16–25 مم`,
      maxCap: w >= 50 ? 'الحد الأقصى للجرعة: 0.5 مل (0.5 مجم) لوزن ≥50 كجم' : 'الحد الأقصى للأطفال قبل البلوغ: 0.3 مل (0.3 مجم)',
      warning: 'ممنوع حقن 1:1000 وريدياً مباشرة (IV Push)، وتأكد من أن الأمبول 1 mg/ml وليس 0.25 mg/ml!',
    });
  }

  // 8) Acute Asthma: Farcolin + Atrovent + Predsol + MgSO4
  if (
    w &&
    matchesDrug([/asthma|ربو|حساسية\s*صدر|نوبة\s*ربو|farcolin|فاركولين|salbutamol|atrovent|أتروفنت|predsol|بريدسول|mgso4|ماغنيسيوم/i])
  ) {
    const salbMg = Math.min(5, Math.max(2.5, w * 0.15));
    const salbMl = salbMg / 5; // Farcolin 0.5% = 5 mg/ml
    const atroventMcg = w < 20 ? 250 : 500;
    const predMg = Math.min(40, w * 1.5);
    const predRangeMax = Math.min(40, w * 2);
    const mgMg = Math.min(2000, w * 50);

    calcs.push({
      id: 'calc-asthma-bundle',
      title: `حزمة نوبة الربو الحادة لوزن ${fmtNum(w)} كجم`,
      formula: 'Farcolin 0.15 mg/kg (أدنى 2.5، أقصى 5 مجم) + Atrovent (250/500 mcg أول ساعة) + Prednisolone 1–2 mg/kg',
      result: `Farcolin: ${fmtNum(salbMg, 1)} مجم (${fmtNum(salbMl, 2)} سم) + Atrovent: ${atroventMcg} mcg كل 20 د × 3 جلسات`,
      egyptianPractical: `Predsol Forte (15mg/5ml): ${fmtNum(predMg / 3, 1)}–${fmtNum(predRangeMax / 3, 1)} سم فموياً لمدة 3–5 أيام | وفي المقاومة: MgSO4 10% (${fmtNum(mgMg, 0)} مجم = ${fmtNum(mgMg / 100, 1)} سم وريدي ببطء خلال 20 د)`,
      maxCap: 'Prednisolone Max: 40 مجم (<12 سنة) · MgSO4 Max: 2 جم (20 سم)',
    });
  }

  // 9) Status Epilepticus: Midazolam + Tiratam + Phenytoin
  if (
    w &&
    matchesDrug([/status\s*epilepticus|صرع|تشنج\s*مستمر|tiratam|تيراتام|levetiracetam|phenytoin|phenytin|فينيتوين|فينيتين|midazolam|ميدازولام|dormicum/i])
  ) {
    const midIm = Math.min(10, w * 0.2);
    const midBuc = Math.min(10, w * 0.3);
    const tirMg = Math.min(4500, w * 60);
    const phenMg = Math.min(1500, w * 20);
    const rate = Math.min(50, w * 1);

    calcs.push({
      id: 'calc-se-bundle',
      title: `بروتوكول الحالة الصرعية لوزن ${fmtNum(w)} كجم`,
      formula: 'خط 1: Midazolam (IM 0.2 / شدقي 0.3–0.5 mg/kg) | خط 2: Levetiracetam 60 mg/kg أو Phenytoin 20 mg/kg',
      result: `Midazolam IM: ${fmtNum(midIm, 1)} مجم (${fmtNum(midIm / 5, 2)} سم) | Tiratam: ${fmtNum(tirMg, 0)} مجم (${fmtNum(tirMg / 100, 1)} سم)`,
      egyptianPractical: `أو Phenytin IV: ${fmtNum(phenMg, 0)} مجم (${fmtNum(phenMg / 50, 1)} سم) في Normal Saline فقط بمعدل ≤ ${fmtNum(rate, 0)} مجم/دقيقة تحت ECG`,
      maxCap: `Midazolam Max: 10 مجم · Tiratam Max: 4500 مجم · Phenytoin Max: 1500 مجم`,
      warning: 'بحد أقصى جرعتان من البنزوديازيبينات فقط، وممنوع حل الفينيتوين في جلوكوز D5W!',
    });
  }

  // 10) Pediatric Fluids / Shock Bolus / WHO Plan B (when weight is known + fluids/shock/dehydration/DKA context)
  if (
    w &&
    hasAny(combined, [/محلول|محاليل|صيانة|سوائل|جفاف|صدمة|نزلة\s*معوية|بولس|bolus|fluid|holliday|segar|dehydrat|shock|dka|حماض/i])
  ) {
    const daily =
      w <= 10 ? w * 100 : w <= 20 ? 1000 + (w - 10) * 50 : 1500 + (w - 20) * 20;
    const hourly =
      w <= 10 ? w * 4 : w <= 20 ? 40 + (w - 10) * 2 : 60 + (w - 20) * 1;
    const bolusLow = Math.min(1000, w * 10);
    const bolusHigh = Math.min(1000, w * 20);
    const ors4h = w * 75;

    calcs.push({
      id: 'calc-fluids',
      title: `حساب المحاليل والسوائل لوزن ${fmtNum(w)} كجم`,
      formula: 'صيانة Holliday-Segar (100/50/20 يومي · 4-2-1 ساعي) | Bolus صدمة (10–20 ml/kg) | جفاف متوسط Plan B (75 ml/kg / 4h)',
      result: `الصيانة: ${fmtNum(daily, 0)} مل/يوم (${fmtNum(hourly, 0)} مل/ساعة) | Bolus: ${fmtNum(bolusLow, 0)}–${fmtNum(bolusHigh, 0)} سم`,
      egyptianPractical: `صيانة متعادلة (28 يوم–18 سنة): D5% in 0.9% NaCl بمعدل ${fmtNum(hourly, 0)} سم/ساعة | ORS Plan B (4 ساعات): ${fmtNum(ors4h, 0)} سم (${roundClean(ors4h / 200, 1)} كوب 200مل)`,
      maxCap: 'أقصى Bolus مفرد 1000 مل (وفي صدمة إنتانية بدون PICU: بحد أقصى 40 ml/kg فقط مع وجود هبوط ضغط)',
    });
  }

  // 11) Age-based Pediatric Min SBP & Cuffed ETT (when age is known + emergency/vitals/ett/pat context)
  if (
    ageY !== null &&
    params.isPediatric &&
    hasAny(combined, [/ضغط|علامات\s*حيوية|أنبوبة|تنبيب|إنعاش|vitals|bp|sbp|ett|intubat|pat\b|pals|shock|صدمة/i])
  ) {
    let minSbp = '90 mmHg';
    if (params.isNeonate) minSbp = '60 mmHg';
    else if (ageM < 12) minSbp = '70 mmHg';
    else if (ageY <= 10) minSbp = `${fmtNum(70 + 2 * ageY, 0)} mmHg (70 + 2 × العمر)`;

    let ettSize = '3.5–4.0 mm';
    if (params.isNeonate || ageM < 12) ettSize = '3.0 mm (Cuffed لرضيع كامل النمو > 3 كجم)';
    else if (ageY < 2) ettSize = '3.5 mm (Cuffed)';
    else ettSize = `${fmtNum(ageY / 4 + 3.5, 1)} mm (Cuffed: العمر÷4 + 3.5)`;

    calcs.push({
      id: 'calc-age-vitals',
      title: `مرجع الطوارئ لعمر ${ageY >= 1 ? `${fmtNum(ageY)} سنة` : `${fmtNum(ageM)} شهر`}`,
      formula: 'أدنى ضغط انقباضي PALS: 70 + (2 × العمر بالسنوات) | مقاس أنبوبة Cuffed ETT: (العمر ÷ 4) + 3.5',
      result: `أدنى SBP طبيعي: ${minSbp} | مقاس الأنبوبة Cuffed ETT: ${ettSize}`,
      egyptianPractical: 'جهّز دائماً مقاساً أصغر وأكبر بـ 0.5 مم، وحافظ على ضغط البالون < 20–25 cmH2O.',
      maxCap: 'هبوط الضغط في الأطفال علامة متأخرة جداً تسبق توقف القلب بدقائق!',
    });
  }

  // 12) Metabolic / DKA: Corrected Na+
  if (params.serumNa !== null && params.rbs !== null && params.rbs > 100) {
    const corrNa = params.serumNa + 1.6 * ((params.rbs - 100) / 100);
    calcs.push({
      id: 'calc-corrected-na',
      title: 'الصوديوم المصحّح للسكر (Corrected Na+)',
      formula: 'Na المقاس + 1.6 × ((RBS − 100) ÷ 100)',
      result: `${fmtNum(corrNa, 1)} mEq/L (بدلاً من المقاس ظاهرياً ${fmtNum(params.serumNa, 1)} mEq/L)`,
      egyptianPractical: 'راقب الصوديوم المصحّح أثناء علاج الـ DKA؛ هبوطه المفاجئ ينذر بتورم المخ.',
      maxCap: 'الطبيعي: 135–145 mEq/L',
    });
  }

  // 13) Renal: Cockcroft-Gault CrCl if adult Cr + weight + age given
  if (
    params.serumCr !== null &&
    params.serumCr > 0 &&
    w &&
    ageY !== null &&
    ageY >= 16
  ) {
    const factor = params.sex === 'female' ? 0.85 : 1;
    const crCl = (((140 - ageY) * w) / (72 * params.serumCr)) * factor;
    calcs.push({
      id: 'calc-crcl',
      title: 'تصفية الكرياتينين (Cockcroft-Gault CrCl)',
      formula: '((140 − العمر) × الوزن) ÷ (72 × Cr) × (0.85 للإناث)',
      result: `${fmtNum(crCl, 1)} ml/min`,
      egyptianPractical:
        crCl < 30
          ? 'قصور كلوي شديد (CrCl < 30): يلزم تعديل جرعات أغلب المضادات وتجنب NSAIDs و Metformin تماماً.'
          : crCl < 60
            ? 'قصور كلوي متوسط (CrCl 30–60): راجع تعديل جرعات الأدوية الكلوية.'
            : 'تصفية كلوية مقبولة (> 60 ml/min).',
      maxCap: 'في الأطفال < 16 سنة يُستخدم Bedside Schwartz وليس Cockcroft-Gault.',
    });
  }

  return calcs.slice(0, 4);
}
