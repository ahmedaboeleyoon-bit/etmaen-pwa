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

  // Prefer age explicitly written in the active clinical case text over optional UI sidebar context.
  // Strip symptom durations ("من 3 أيام", "لمدة 5 أيام", "من شهرين"), gestational age ("حامل في 7 شهور"),
  // and range chips ("2 – 5 سنوات") before scanning so durations never hijack patient age!
  let ageMonths = null;
  let ageDays = null;

  const ageScanText = raw
    .replace(
      /(?:من|منذ|لمد[ةه]|بقال[هها]?|خلال|قبل|بعد|for|since)\s+(?:حوالي\s+)?(?:\d+(?:\.\d+)?\s*(?:يوم|أيام|ايام|أسبوع|اسبوع|أسابيع|اسابيع|شهر|شهور|أشهر|اشهر|ساعة|ساعات|days?|weeks?|months?|hours?)|يومين|يومان|شهرين|شهران|أسبوعين|اسبوعين)/gi,
      ' '
    )
    .replace(
      /حامل\s*(?:في|بـ?)?\s*(?:الشهر\s*)?\d+(?:\.\d+)?\s*(?:أسبوع|اسبوع|أسابيع|اسابيع|شهر|شهور|أشهر|اشهر|weeks?|months?)/gi,
      'حامل'
    )
    .replace(/\d+\s*[–-]\s*\d+\s*(?:سنة|سنه|سنوات|سنين|شهر|شهور|أشهر|يوم|أيام|years?|months?|days?)/gi, ' ');

  const yearsMatch = ageScanText.match(
    /(\d+(?:\.\d+)?)\s*(?:سنة|سنه|سنين|سنوات|عام|أعوام|years?|yrs?|y\/?o\b)/i
  );
  const monthsMatch = ageScanText.match(
    /(\d+(?:\.\d+)?)\s*(?:شهر|شهور|أشهر|اشهر|months?|mos?\b)/i
  );
  const weeksMatch = ageScanText.match(/(\d+(?:\.\d+)?)\s*(?:أسبوع|اسبوع|أسابيع|اسابيع|weeks?)/i);
  const daysMatch = ageScanText.match(
    /(\d+(?:\.\d+)?)\s*(?:يوم|أيام|ايام|days?|d\b(?=\s|$))/i
  );

  if (yearsMatch) {
    const yrs = parseFloat(yearsMatch[1]);
    if (Number.isFinite(yrs) && yrs > 0 && yrs <= 120) {
      ageMonths = roundClean(yrs * 12, 1);
    }
  } else if (/سنتين|سنتان|عامين|عامان/i.test(ageScanText)) {
    ageMonths = 24;
  } else if (
    daysMatch &&
    /(?:وليد|رضيع|حديث\s*الولادة|عمر[هها]?\s*\d|سن[هها]?\s*\d|neonate|newborn|old)/i.test(
      ageScanText
    )
  ) {
    const d = parseFloat(daysMatch[1]);
    if (Number.isFinite(d) && d >= 0 && d <= 365) {
      ageDays = d;
      ageMonths = roundClean(d / 30, 2);
    }
  } else if (/شهرين|شهران/i.test(ageScanText)) {
    ageMonths = 2;
  } else if (monthsMatch) {
    const m = parseFloat(monthsMatch[1]);
    if (Number.isFinite(m) && m >= 0 && m <= 240) {
      ageMonths = m;
    }
  } else if (weeksMatch && /رضيع|وليد|عمر|neonate|infant/i.test(ageScanText)) {
    const wVal = parseFloat(weeksMatch[1]);
    if (Number.isFinite(wVal) && wVal >= 0 && wVal <= 104) {
      ageDays = wVal * 7;
      ageMonths = roundClean(ageDays / 30, 2);
    }
  } else if (/وليد|حديث\s*الولادة|حديثي\s*الولادة|حضانة|neonate|newborn/i.test(lower)) {
    ageDays = 7;
    ageMonths = 0.25;
  }

  if (
    ageMonths === null &&
    typeof explicitContext?.ageMonths === 'number' &&
    Number.isFinite(explicitContext.ageMonths) &&
    explicitContext.ageMonths >= 0 &&
    explicitContext.ageMonths <= 1440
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
    (ageMonths !== null
      ? ageMonths < 216
      : !/(?:بالغ|شاب|راجل|رجل|مسن|مُسن|سيدة|سيده|امرأة|امراه|adult)/i.test(lower) &&
        /طفل|طفلة|طفله|أطفال|اطفال|رضيع|رضيعة|رضيعه|مولود|وليد|pediatric|child|infant|toddler/i.test(
          lower
        ));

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

  const sex =
    /مريضة|مريضه|بنت|ست|امرأة|امراه|سيدة|سيده|أنثى|انثى|شابة|شابه|فتاة|حامل|female|woman|she\b/i.test(
      lower
    )
      ? 'female'
      : 'male';

  const naMatch = raw.match(/(?:\bna\+?|(?<![\u0600-\u06FF])(?:و|ف|ب)?(?:ال)?صوديوم)\s*[:=]?\s*(\d{3}(?:\.\d+)?)/i);
  const kCleaned = raw.replace(/vit(?:amin)?\s*k\b/gi, ' ');
  const kMatch = kCleaned.match(/(?:\bk\+?|(?<![\u0600-\u06FF])(?:و|ف|ب)?(?:ال)?بوتاسيوم)\s*[:=]?\s*(\d{1,2}(?:\.\d+)?)/i);
  const clMatch = raw.match(/(?:\bcl-?|(?<![\u0600-\u06FF])(?:و|ف|ب)?(?:ال)?كلوريد)\s*[:=]?\s*(\d{2,3}(?:\.\d+)?)/i);
  const hco3Match = raw.match(/(?:\bhco3-?|(?<![\u0600-\u06FF])(?:و|ف|ب)?(?:ال)?بيكربونات)\s*[:=]?\s*(\d{1,2}(?:\.\d+)?)/i);
  const rbsMatch = raw.match(
    /(?:\brbs\b|\bglucose\b|(?<![\u0600-\u06FF])(?:و|ف|ب)?(?:ال)?سكر)\s*[:=]?\s*(\d{2,4})(?!\s*(?:سنة|سنه|سنوات|سنين|عام|أعوام|شهر|شهور|%|كجم|كيلو|kg|years?|yrs?))/i
  );
  const crMatch = raw.match(/(?:\bcr\b|\bcreatinine\b|(?<![\u0600-\u06FF])(?:و|ف|ب)?(?:ال)?كرياتينين)\s*[:=]?\s*(\d+(?:\.\d+)?)/i);

  const parsedNa = naMatch ? parseFloat(naMatch[1]) : null;
  const parsedK = kMatch ? parseFloat(kMatch[1]) : null;
  const parsedCr = crMatch ? parseFloat(crMatch[1]) : null;
  const parsedRbs = rbsMatch ? parseFloat(rbsMatch[1]) : null;

  const serumNa = parsedNa !== null && parsedNa >= 90 && parsedNa <= 200 ? parsedNa : null;
  const serumK = parsedK !== null && parsedK >= 1.5 && parsedK <= 10.5 ? parsedK : null;
  const serumCr = parsedCr !== null && parsedCr >= 0.2 && parsedCr <= 30 ? parsedCr : null;
  const rbs = parsedRbs !== null && parsedRbs >= 15 && parsedRbs <= 2500 ? parsedRbs : null;

  let burnTbsa = null;
  if (/حرق|حروق|burn|tbsa/i.test(raw)) {
    const cleanedBurn = raw.replace(
      /(?:spo2|o2|d50|d25|d10|d5|nacl|saline|mgso4|kcl|glucose|جلوكوز|أكسجين|اكسجين)\s*[:=]?\s*\d+(?:\.\d+)?\s*%/gi,
      ' '
    );
    const tbsaMatch =
      cleanedBurn.match(/(?:tbsa|حرق|حروق|مساح[ةه]|سطح)\s*[:=]?\s*(\d{1,3})\s*%/i) ||
      cleanedBurn.match(/(\d{1,3})\s*%\s*(?:tbsa|حرق|حروق|burn)/i) ||
      cleanedBurn.match(/\b(\d{1,3})\s*%/);
    if (tbsaMatch) {
      const pct = parseFloat(tbsaMatch[1]);
      if (Number.isFinite(pct) && pct >= 1 && pct <= 100) burnTbsa = pct;
    }
  }

  const lowerNoNegRenal = lower.replace(
    /(?:وظائف\s*الكلى\s*طبيعية|الكلى\s*طبيعية|كلى\s*طبيعية|بدون\s*قصور\s*كلوي|لا\s*يوجد\s*قصور\s*كلوي|لا\s*كلى|ولا\s*كلى|normal\s*renal)/gi,
    ' '
  );
  const hasRenalImpairment =
    Boolean(explicitContext?.hasRenalImpairment) ||
    (serumCr !== null && serumCr > 1.5) ||
    /قصور\s*كلوي|فشل\s*كلوي|غسيل\s*كلوي|اعتلال\s*كلوي|renal\s*impair|renal\s*failure|ckd\b|aki\b/i.test(
      lowerNoNegRenal
    );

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
    serumNa,
    serumK,
    serumCl: clMatch ? parseFloat(clMatch[1]) : null,
    serumHco3: hco3Match ? parseFloat(hco3Match[1]) : null,
    rbs,
    serumCr,
    burnTbsa,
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
    const poMaxDay = Math.min(4000, ageM !== null && ageM < 24 ? w * 60 : w * 75);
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
      const cefoDose = Math.min(2000, w * 50);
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
      const stdRange =
        std === stdHigh ? `${fmtNum(std, 0)}` : `${fmtNum(std, 0)}–${fmtNum(stdHigh, 0)}`;
      calcs.push({
        id: 'calc-ceftriaxone',
        title: `سيفترياكسون (Cefaxone / Xoraxon) لوزن ${fmtNum(w)} كجم`,
        formula: 'قياسي: 50–75 mg/kg/day مرة يومياً | التهاب السحايا: 100 mg/kg/day مقسمة 50 mg/kg كل 12 ساعة',
        result: `قياسي: ${stdRange} مجم/يوم | سحايا: ${fmtNum(men, 0)} مجم كل 12 ساعة`,
        egyptianPractical: 'حدّد فيال IV للوريد وفيال IM للعضل (فيال العضل به ليدوكايين وممنوع للوريد)',
        maxCap: 'الحد الأقصى: 2 جم/جرعة (وحتى 4 جم/يوم في التهاب السحايا)',
      });
    }
  }

  // 6) Croup: Dexamethasone + Nebulized Epinephrine (strictly croup/stridor context — never OB PPROM or angina!)
  if (
    w &&
    !/خناق\s*صدري|pprom|تسمم\s*حمل/i.test(combined) &&
    hasAny(combined, [/croup|كروب|خناق(?!\s*صدري)|خناق\s*حنجري|laryngotracheobronchitis|stridor|صرير|نباحي/i])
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

  // 8) Acute Asthma: Farcolin + Atrovent + Predsol + MgSO4 (pediatric weight-based bundle)
  if (
    w &&
    params.isPediatric &&
    matchesDrug([/asthma|ربو|حساسية\s*صدر|نوبة\s*ربو|farcolin|فاركولين|salbutamol|atrovent|أتروفنت|predsol|بريدسول/i])
  ) {
    const salbMg = Math.min(5, Math.max(2.5, w * 0.15));
    const salbMl = salbMg / 5; // Farcolin 0.5% = 5 mg/ml
    const atroventMcg = w < 20 ? 250 : 500;
    const predLow = Math.min(40, w * 1);
    const predHigh = Math.min(40, w * 2);
    const predMlText =
      predLow === predHigh
        ? `${fmtNum(predHigh / 3, 1)} سم`
        : `${fmtNum(predLow / 3, 1)}–${fmtNum(predHigh / 3, 1)} سم`;
    const mgMg = Math.min(2000, w * 50);

    calcs.push({
      id: 'calc-asthma-bundle',
      title: `حزمة نوبة الربو الحادة لوزن ${fmtNum(w)} كجم`,
      formula: 'Farcolin 0.15 mg/kg (أدنى 2.5، أقصى 5 مجم) + Atrovent (250/500 mcg أول ساعة) + Prednisolone 1–2 mg/kg',
      result: `Farcolin: ${fmtNum(salbMg, 1)} مجم (${fmtNum(salbMl, 2)} سم) + Atrovent: ${atroventMcg} mcg كل 20 د × 3 جلسات`,
      egyptianPractical: `Predsol Forte (15mg/5ml): ${predMlText} فموياً لمدة 3–5 أيام | وفي المقاومة: MgSO4 10% (${fmtNum(mgMg, 0)} مجم = ${fmtNum(mgMg / 100, 1)} سم وريدي ببطء خلال 20 د)`,
      maxCap: 'Prednisolone Max: 40 مجم (<12 سنة) · MgSO4 Max: 2 جم (20 سم)',
    });
  }

  // 9) Status Epilepticus: Midazolam + Tiratam + Phenytoin
  if (
    w &&
    matchesDrug([/status\s*epilepticus|صرع|تشنج\s*مستمر|tiratam|تيراتام|levetiracetam|phenytoin|phenytin|فينيتوين|فينيتين|midazolam|ميدازولام|dormicum/i])
  ) {
    const midIm = Math.min(10, w * 0.2);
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
          ? 'قصور كلوي شديد (CrCl < 30): أوقف Metformin و NSAIDs و Nitrofurantoin، خفّض Clexane لنصف الجرعة (1 mg/kg مرة يومياً) وعدّل جرعات المضادات (Augmentin / Cipro / Meropenem).'
          : crCl < 50
            ? 'قصور كلوي متوسط (CrCl 30–50): راجع تعديل جرعات المضادات الكلوية (Ciprofloxacin، Levofloxacin، Augmentin، Meropenem) وتجنّب NSAIDs.'
            : 'تصفية كلوية مقبولة (> 50 ml/min).',
      maxCap: 'في الأطفال < 16 سنة يُستخدم Bedside Schwartz وليس Cockcroft-Gault.',
    });
  }

  // 14) Plain Amoxicillin (E-Mox / Biomox) Pediatric Calculator (Tonsillitis vs AOM/CAP)
  if (
    w &&
    params.isPediatric &&
    !matchesDrug([/augmentin|أوجمنتين|اوجمنتين|hibiotic|هايبيوتك|curam|كيورام|clavulan/i]) &&
    matchesDrug([/amoxicillin|e-?mox|biomox|ibiamox|أموكسيسيل|اموكسيسيل|إيموكس|ايموكس|لوز|حلق|أذن\s*وسطى|اذن\s*وسطي|التهاب\s*رئوي/i])
  ) {
    const gasDaily = Math.min(1000, w * 50);
    const gasDose = gasDaily / 2;
    const gasMl = (gasDose / 250) * 5;
    const highDaily = Math.min(4000, w * 85);
    const highDose = Math.min(2000, highDaily / 2);
    const highMl = (highDose / 250) * 5;
    calcs.push({
      id: 'calc-amoxicillin-plain',
      title: `أموكسيسيللين (E-Mox / Biomox 250mg/5ml) لوزن ${fmtNum(w)} كجم`,
      formula: 'للوز (GAS): 50 mg/kg/day ÷ 2 لمدة 10 أيام (أقصى 1 جم/يوم) | للأذن الوسطى أو الالتهاب الرئوي: 80–90 mg/kg/day ÷ 2',
      result: `للوز: ${fmtNum(gasDose, 0)} مجم كل 12 ساعة (= ${fmtNum(gasMl, 1)} سم) | للأذن/الصدر: ${fmtNum(highDose, 0)} مجم كل 12 ساعة (= ${fmtNum(highMl, 1)} سم)`,
      egyptianPractical: `E-Mox / Biomox شراب 250mg/5ml: للوز ${fmtNum(gasMl, 1)} سم كل 12 ساعة × 10 أيام | للأذن/الصدر ${fmtNum(highMl, 1)} سم كل 12 ساعة`,
      maxCap: 'الحد الأقصى للوز: 1000 مجم/يوم · وللأذن/الصدر: 4000 مجم/يوم (2 جم/جرعة)',
    });
  }

  // 15) Cefixime (Suprax / Ximacef 100mg/5ml) Pediatric Calculator (approved >= 6 months ONLY)
  if (
    w &&
    params.isPediatric &&
    !params.isNeonate &&
    !params.isInfantUnder6m &&
    matchesDrug([/cefixime|suprax|ximacef|magnacef|سيفيكسيم|سوبراكس|زيماسيف|ماجناسيف/i])
  ) {
    const daily = Math.min(400, w * 8);
    const mlOnce = (daily / 100) * 5;
    calcs.push({
      id: 'calc-cefixime',
      title: `سيفيكسيم (Suprax / Ximacef 100mg/5ml) لوزن ${fmtNum(w)} كجم`,
      formula: '8 mg/kg/day مرة واحدة يومياً (أو مقسمة كل 12 ساعة) لـ UTI أو التهابات بكتيرية (عمر ≥ 6 شهور)',
      result: `${fmtNum(daily, 0)} مجم/يوم (= ${fmtNum(mlOnce, 1)} سم مرة واحدة يومياً من 100mg/5ml)`,
      egyptianPractical: `Suprax / Ximacef شراب 100mg/5ml: ${fmtNum(mlOnce, 1)} سم مرة يومياً (أو ${fmtNum(mlOnce / 2, 1)} سم كل 12 ساعة)`,
      maxCap: 'الحد الأقصى: 400 مجم/يوم (غير معتمد تحت عمر 6 شهور)',
    });
  }

  // 16) Ondansetron (Danset / Zofran) Anti-emetic Pediatric Calculator (approved >= 6 months ONLY)
  if (
    w &&
    params.isPediatric &&
    !params.isNeonate &&
    !params.isInfantUnder6m &&
    matchesDrug([/ondansetron|danset|zofran|emeset|أوندانسيترون|دانسيت|زوفران|قيء|ترجيع/i])
  ) {
    const cap = w >= 40 ? 8 : 4;
    const doseMg = Math.min(cap, w * 0.15);
    const syrMl = (doseMg / 4) * 5; // 4mg/5ml
    const ampMl = doseMg / 2; // 4mg/2ml = 2mg/ml
    calcs.push({
      id: 'calc-ondansetron',
      title: `أوندانسيترون (Danset / Zofran) لوزن ${fmtNum(w)} كجم`,
      formula: '0.15 mg/kg/dose (جرعة واحدة قبل بدء الإماهة الفموية لعمر ≥ 6 شهور)',
      result: `${fmtNum(doseMg, 1)} مجم/جرعة (= ${fmtNum(syrMl, 1)} سم شراب 4mg/5ml أو ${fmtNum(ampMl, 2)} سم من أمبول 4mg/2ml)`,
      egyptianPractical: `Danset شراب 4mg/5ml: ${fmtNum(syrMl, 1)} سم فموياً (أو نصف قرص ODT 4mg لوزن 8–15 كجم) وانتظر 15–30 دقيقة قبل ORS`,
      maxCap: 'الحد الأقصى: 4 مجم (< 40 كجم) أو 8 مجم (≥ 40 كجم) — بديل آمن لـ Primperan في الأطفال',
    });
  }

  // 17) Egyptian MgSO4 10% Protocol for Severe Preeclampsia / Eclampsia
  if (
    hasAny(combined, [/preeclamp|eclamps|تسمم\s*حمل|تشنج.*حامل|mgso4.*حمل|مغنيسيوم.*حمل|كبريتات\s*الماغنيسيوم/i]) ||
    (params.isPregnant && matchesDrug([/mgso4|magnesium\s*sul(?:f|ph)ate|مغنيسيوم|ماغنيسيوم/i]))
  ) {
    calcs.push({
      id: 'calc-mgso4-egypt',
      title: 'بروتوكول MgSO4 10% المصري لتسمم الحمل والارتعاج (Preeclampsia / Eclampsia)',
      formula: 'أمبول مصر 10% = 1 جم / 10 سم (وليس 50% الأمريكي!): تحميل 4 جم ببطء 15–20 د ← صيانة 1–2 جم/ساعة',
      result: 'التحميل: 4 أمبولات MgSO4 10% (= 40 سم = 4 جم) في 100 سم محلول ملح خلال 20 دقيقة | الصيانة: 10–20 سم/ساعة (1–2 جم/ساعة)',
      egyptianPractical: 'راقب كل ساعة: Patellar Reflex موجود + RR ≥ 16 + إدرار البول ≥ 30 سم/ساعة | الترياق الجاهز بجانب السرير: 1 أمبول Calcium Gluconate 10% (10 سم) وريدي بطيء',
      maxCap: 'ممنوع الحقن الوريدي السريع (يوقف التنفس والقلب!) · خفّض الصيانة في القصور الكلوي أو قلة البول',
      warning: 'انتبه لتركيز مصر: أمبول MgSO4 في المستشفيات المصرية 10% (1 جم/10 سم) — 4 جم تساوي 4 أمبولات (40 سم) بالتنقيط البطيء.',
    });
  }

  // 18) Adult DKA Protocol (strictly adult: NOT pediatric, OR explicit age >= 16, never triggered by obese child weight alone)
  if (
    (!params.isPediatric || (ageY !== null && ageY >= 16)) &&
    hasAny(combined, [/\bdka\b|حماض\s*كيتوني|غيبوبة\s*كيتونية/i])
  ) {
    const wt = w || 70;
    const insulinRate = roundClean(wt * 0.1, 1);
    calcs.push({
      id: 'calc-adult-dka-egypt',
      title: `بروتوكول DKA للبالغين في الاستقبال المصري${w ? ` (${fmtNum(w)} كجم)` : ' (مرجع 70 كجم)'}`,
      formula: 'محاليل 0.9% NaCl أولاً ← فحص K+ قبل الإنسولين ← Actrapid 0.1 unit/kg/hr تسريب مستمر (50 وحدة في 50 سم = 1 وحدة/سم)',
      result: `الساعة 1: 1 لتر Saline 0.9% | تسريب Actrapid: ${fmtNum(insulinRate, 1)} وحدة/ساعة (= ${fmtNum(insulinRate, 1)} سم/ساعة على سرنجة بمب 50u/50ml)`,
      egyptianPractical: 'تحضير KCl 15% (2 mEq/ml) في مصر: لو K+ < 3.3 أجّل الإنسولين وأعطِ 10–20 سم KCl 15% في لتر ملح/ساعة | لو K+ 3.3–5.2 أضف 10–15 سم KCl 15% لكل لتر | عند هبوط السكر < 250 أضف D5%',
      maxCap: 'ممنوع حقن KCl وريدي مباشر (IV Push) وممنوع بدء الإنسولين قبل التأكد من K+ ≥ 3.3 mEq/L!',
      warning: 'راقب البوتاسيوم والسكر كل 1–2 ساعة، وتابع حتى انغلاق الفجوة الأنيونية (AG < 12 و HCO3 ≥ 15–18) قبل وقف تسريب الإنسولين.',
    });
  }

  // 19) Acute Hyperkalemia Egyptian ER Bundle
  if (
    (params.serumK !== null && params.serumK >= 5.5) ||
    hasAny(combined, [/hyperkalemia|فرط\s*بوتاسيوم|ارتفاع\s*بوتاسيوم|بوتاسيوم\s*عالي|peaked\s*t/i])
  ) {
    calcs.push({
      id: 'calc-hyperkalemia-egypt',
      title: `حزمة طوارئ فرط البوتاسيوم (Hyperkalemia)${params.serumK ? ` — K+ = ${params.serumK}` : ''}`,
      formula: '1) حماية القلب Ca Gluconate 10% ← 2) إدخال K+ للخلايا (Actrapid + جلوكوز + Farcolin) ← 3) التخلص من K+ (Lasix / غسيل)',
      result: '1 أمبول Calcium Gluconate 10% (10 سم) IV بطيء 3–5 د تحت ECG ← ثم 10 وحدات Actrapid IV + 50 سم D50% (أو 250 سم D10%)',
      egyptianPractical: 'أضف جلسة Farcolin 10–20 مجم نيبولايزر + Lasix 40–80 مجم IV لو في إدرار بول (أو تجهيز غسيل كلوي طارئ لو انقطاع بول / فشل كلوي نهائي)',
      maxCap: 'راقب السكر كل ساعة لمدة 4 ساعات بعد Actrapid (خطر هبوط سكر متأخر في مرضى الكلى!)',
      warning: 'ممنوع إعطاء 10 وحدات Actrapid بدون جلوكوز إلا لو RBS > 250 mg/dL!',
    });
  }

  // 20) Acute Burn Resuscitation (ATLS 10th Ed / Parkland Formula)
  if (w && params.burnTbsa !== null && params.burnTbsa >= 10) {
    const mult = params.isPediatric ? 3 : 2; // ATLS 10th ed: 2 ml adults, 3 ml children; Parkland classic = 4 ml
    const atls24 = mult * w * params.burnTbsa;
    const parkland24 = 4 * w * params.burnTbsa;
    const first8Atls = atls24 / 2;
    const first8Parkland = parkland24 / 2;
    calcs.push({
      id: 'calc-burn-fluids',
      title: `محاليل الحروق (${params.burnTbsa}% TBSA · وزن ${fmtNum(w)} كجم)`,
      formula: `ATLS (${mult} ml × الوزن × %TBSA) أو Parkland (4 ml × الوزن × %TBSA) من Ringer Lactate: النصف أول 8 ساعات من وقت الحرق`,
      result: `ATLS: ${fmtNum(atls24, 0)} مل/24س (أول 8س: ${fmtNum(first8Atls, 0)} مل = ${fmtNum(first8Atls / 8, 0)} مل/س) | Parkland: ${fmtNum(parkland24, 0)} مل/24س (${fmtNum(first8Parkland / 8, 0)} مل/س)`,
      egyptianPractical: 'استخدم Ringer Lactate وعدّل المعدل كل ساعة حسب إدرار البول (هدف البالغين 0.5 ml/kg/hr = ~35–50 سم/س · الأطفال 1 ml/kg/hr)',
      maxCap: 'تُحسب الـ 8 ساعات الأولى من لحظة الحرق وليس من لحظة الوصول للاستقبال!',
    });
  }

  // 21) Acute Hypoglycemia (Pediatric D10% vs Adult D25%/D10%)
  if (
    (params.rbs !== null && params.rbs < 70) ||
    hasAny(combined, [/hypoglycemia|هبوط\s*سكر|نقص\s*سكر|غيبوبة\s*نقص\s*سكر/i])
  ) {
    if (params.isPediatric && w) {
      const d10Ml = Math.min(250, w * 2);
      calcs.push({
        id: 'calc-peds-hypoglycemia',
        title: `طوارئ هبوط السكر للأطفال — وزن ${fmtNum(w)} كجم (D10% فقط!)`,
        formula: '2 ml/kg من Dextrose 10% (D10W) وريدي ببطء (= 0.2 g/kg) — ممنوع D50% المباشر في الأطفال الصغار!',
        result: `${fmtNum(d10Ml, 0)} سم من Dextrose 10% وريدي ببطء ← أعد قياس RBS بعد 15 دقيقة`,
        egyptianPractical: `اسحب ${fmtNum(d10Ml, 0)} سم جلوكوز 10% وريدي ببطء + ابدأ تسريب صيانة يحتوي جلوكوز (GIR 6–8 mg/kg/min في حديثي الولادة)`,
        maxCap: 'لا تستخدم Dextrose 50% في الأطفال الصغار (يسبب نخراً وريدياً واضطراب أسمولية شديد)',
      });
    } else if (!params.isPediatric) {
      calcs.push({
        id: 'calc-adult-hypoglycemia',
        title: 'طوارئ هبوط السكر للبالغين (الاستقبال المصري)',
        formula: '25 جم جلوكوز وريدي: 100 سم D25% أو 250 سم D10% أو 50 سم D50% ← إعادة RBS بعد 15 دقيقة',
        result: 'أعطِ 100 سم D25% (أو 250 سم D10% المتاح بالاستقبال الحكومي) وريدي فوري ← لو مفيش كانيولا: Glucagon 1mg IM',
        egyptianPractical: 'في مرضى السلفونيل يوريا (Amaryl / Diamicron / Daonil) أو الإنسولين طويل المفعول: احجز المريض للملاحظة 24 ساعة مع محاليل جلوكوز لمنع انتكاس الهبوط!',
        maxCap: 'أعطِ Thiamine 100mg IV قبل الجلوكوز في سوء التغذية الشديد أو الكحوليين لمنع Wernicke.',
      });
    }
  }

  // 22) Metabolic Acidosis: Anion Gap & Winter's Formula (when Na+, Cl-, HCO3- given)
  if (params.serumNa !== null && params.serumCl !== null && params.serumHco3 !== null) {
    const ag = params.serumNa - (params.serumCl + params.serumHco3);
    const winterMin = roundClean(1.5 * params.serumHco3 + 8 - 2, 1);
    const winterMax = roundClean(1.5 * params.serumHco3 + 8 + 2, 1);
    calcs.push({
      id: 'calc-ag-winters',
      title: 'الفجوة الأنيونية (Anion Gap) ومعادلة Winter للحماض الأيضي',
      formula: 'AG = Na − (Cl + HCO3) | Expected PaCO2 = (1.5 × HCO3) + 8 ± 2',
      result: `Anion Gap = ${fmtNum(ag, 1)} mEq/L (${ag > 12 ? 'مرتفع HAGMA' : 'طبيعي NAGMA'}) | PaCO2 المتوقع: ${winterMin}–${winterMax} mmHg`,
      egyptianPractical:
        ag > 12
          ? 'HAGMA (فكر في DKA، Lactic acidosis، فشل كلوي، أو تسمم) — قارن PaCO2 الفعلي في ABG بالمدى المتوقع لاكتشاف اضطراب تنفسي مصاحب.'
          : 'NAGMA (فكر في إسهال شديد أو حُماض أنبوبي كلوي RTA أو محاليل Saline زائدة).',
      maxCap: 'صحّح الفجوة الأنيونية للألبومين المنخفض: أضف 2.5 لكل نقص 1 g/dL في الألبومين عن 4.',
    });
  }

  return calcs.slice(0, 4);
}
