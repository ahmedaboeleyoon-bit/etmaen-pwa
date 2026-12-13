import type { RxTemplate } from '../types';

export const RX_CATEGORIES = [
  'طوارئ وإنعاش',
  'صدر وأنف وأذن',
  'جهاز هضمي وكبد',
  'باطنة وقلب وغدد',
  'مسالك وكلى',
  'أطفال وحديثي الولادة',
  'جراحة وعظام وجلدية',
  'نساء وتوليد',
] as const;

export const RX_TEMPLATES: RxTemplate[] = [
  // =========================================================================
  // PART 1: AUDITED & UPGRADED CORE 40 RX TEMPLATES (rx-01 .. rx-40)
  // =========================================================================

  // --- صدر وأنف وأذن (rx-01 .. rx-08) ---
  {
    id: 'rx-01',
    title: 'التهاب اللوزتين البكتيري الحاد للبالغين (Acute GAS Tonsillopharyngitis)',
    category: 'صدر وأنف وأذن',
    rotation: 'internal',
    setting: 'clinic',
    complaint: 'حرارة ≥ 38°م + صديد على اللوزتين + تضخم غدد عنقية أمامية + غياب الكحة (Centor ≥ 3)',
    prescription: [
      {
        drug: 'E-Mox 500mg أو Biomox 500mg (Amoxicillin)',
        dose: '500mg (كبسولة) كل 12 ساعة — أو 1g مرة واحدة يومياً (الخط الأول العالمي لـ GAS)',
        duration: '10 أيام كاملة',
        role: 'first_line',
        egpNote: 'بديل الجرعة الواحدة عند صعوبة الالتزام: Retarpen / Pencitard 1.2M IU IM عضل',
      },
      {
        drug: 'Cetal 500mg أو Panadol (Paracetamol)',
        dose: '1g (قرصان) كل 6–8 ساعات عند الحرارة أو الألم (أقصى 4g/يوم)',
        duration: '3–5 أيام',
        role: 'adjunct',
      },
      {
        drug: 'Brufen 400mg أو Cataflam 50mg (فقط لو لا موانع كلى/قرحة/ربو/حمل)',
        dose: 'قرص بعد الأكل كل 8–12 ساعة لتخفيف التورم وألم البلع',
        duration: '3 أيام',
        role: 'adjunct',
      },
    ],
    alternatives: [
      'حساسية بنسلين غير شديدة (طفح فقط): Cephalexin (Ceporex 500mg q12h × 10 أيام).',
      'حساسية بنسلين شديدة (Anaphylaxis): Azithromycin (Zithromax 500mg يوم 1 ثم 250mg × 4 أيام) أو Clindamycin 300mg q8h × 10 أيام.',
      'التهاب لوز متكرر أو فشل Amoxicillin: Augmentin / Hibiotic 1g q12h × 10 أيام.',
    ],
    neverDo: [
      'لا تختصر مدة Amoxicillin لـ 5 أو 7 أيام في التهاب اللوز البكتيري — إتمام 10 أيام إلزامي في مصر للوقاية من الحمى الروماتيزمية!',
      'ممنوع صرف مضاد حيوي لالتهاب الحلق المصحوب بكحة ورشح (Centor 0–1 — فيروسي).',
    ],
    disposition: 'علاج منزلي مع متابعة خلال 48–72 ساعة؛ حجز ENT عاجل عند اشتباه خراج حول اللوزة (Quinsy).',
    patientAdvice: [
      'التزم بالـ 10 أيام كاملة للمضاد الحيوي حتى لو اختفت الحرارة بعد 48 ساعة لحماية صمامات القلب.',
      'غرغرة بماء دافئ وملح وشرب سوائل دافئة وتبديل فرشاة الأسنان بعد 48 ساعة من المضاد.',
    ],
    redFlags: ['صعوبة فتح الفم (Trismus) أو انحراف اللهاة (Peritonsillar Abscess)', 'صوت مكتوم وسيلان لعاب أو صعوبة تنفس', 'عدم هبوط الحرارة بعد 48–72 ساعة من المضاد'],
    evidenceSource: 'IDSA Pharyngitis / NICE',
  },
  {
    id: 'rx-02',
    title: 'نزلة البرد الفيروسية الحادة (Common Cold / Viral URTI)',
    category: 'صدر وأنف وأذن',
    rotation: 'internal',
    setting: 'clinic',
    complaint: 'رشح مائي، عطس، احتقان أنف وحلق خفيف، وتكسير بسيط بالجسم بدون ضيق نفس أو علامات التهاب رئوي',
    prescription: [
      {
        drug: 'Cetal 500mg أو Abimol (Paracetamol)',
        dose: '500–1000mg كل 6–8 ساعات عند الحرارة أو الصداع (أقصى 4g/يوم)',
        duration: '3–5 أيام',
        role: 'first_line',
      },
      {
        drug: 'Normal Saline نقط / بخاخ أنف (Physiomer / Otrivin Baby)',
        dose: 'غسيل وشطف الأنف 3–4 مرات يومياً',
        duration: '7 أيام',
        role: 'first_line',
      },
      {
        drug: 'Otrivin 0.1% بخاخ (Xylometazoline) — اختياري للانسداد الشديد',
        dose: 'بخة لكل فتحة كل 8–12 ساعة لمدة قصيرة جداً فقط',
        duration: '3–5 أيام بحد أقصى',
        role: 'adjunct',
      },
      {
        drug: 'Telfast 120mg أو Zyrtec 10mg (لو الرشح والعطس شديد)',
        dose: 'قرص مرة واحدة مساءً',
        duration: '5 أيام',
        role: 'adjunct',
      },
    ],
    alternatives: [
      'للحامل والمرضعة ومرضى الضغط: Paracetamol + Normal Saline غسيل أنف + عسل وليمون دافئ فقط.',
    ],
    neverDo: [
      'ممنوع تماماً صرف مضاد حيوي (لا Augmentin ولا Azithromycin) لنزلة البرد الفيروسية — يرفع المقاومة البكتيرية ولا يسرّع الشفاء!',
      'ممنوع Congestal / Comtrex / Pseudoephedrine في مرضى الضغط المرتفع أو القلب أو الحامل، وممنوع Otrivin أكثر من 5 أيام (Rhinitis Medicamentosa).',
      'ممنوع تماماً حقنة البرد الشعبية (مضاد + ديكساميثازون + مسكن)!',
    ],
    disposition: 'علاج منزلي داعم؛ الأعراض تتحسن تلقائياً خلال 7–10 أيام.',
    patientAdvice: [
      'الراحة وشرب السوائل الدافئة وعسل النحل (للبالغين والأطفال > سنة) هم الأساس.',
      'تغير لون المخاط للأصفر أو الأخضر بعد عدة أيام لا يعني وحده احتياجاً لمضاد حيوي.',
    ],
    redFlags: ['حرارة > 39°م مستمرة > 3 أيام أو عودة الحرارة بعد تحسن', 'ضيق تنفس أو SpO2 < 94%', 'ألم صدر مع النفس أو بلغم مدمم'],
    evidenceSource: 'NICE / CDC URTI',
  },
  {
    id: 'rx-03',
    title: 'الالتهاب الشعبي الحاد (Acute Bronchitis)',
    category: 'صدر وأنف وأذن',
    rotation: 'internal',
    setting: 'clinic',
    complaint: 'سعال حاد مستمر 1–3 أسابيع (جاف ثم ببلغم) مع فحص صدر طبيعي بدون علامات التهاب رئوي (حرارة طبيعية، نبض < 100، RR < 24)',
    prescription: [
      {
        drug: 'Cetal 500mg (Paracetamol)',
        dose: '1g كل 6–8 ساعات عند الصداع أو ألم عضلات الصدر من الكحة',
        duration: '3–5 أيام',
        role: 'first_line',
      },
      {
        drug: 'Guava / Bronchicum / Ivypront شراب داعم',
        dose: '5–10ml ثلاث مرات يومياً لتهدئة السعال',
        duration: '5–7 أيام',
        role: 'adjunct',
      },
      {
        drug: 'Farcolin / Ventolin بخاخة (فقط لو وُجد تزييق Wheezing واضح)',
        dose: 'بختان عند ضيق الشعب كل 6 ساعات',
        duration: 'عند اللزوم',
        role: 'adjunct',
      },
    ],
    alternatives: [
      'لو المريض لديه COPD مزمن وزاد البلغم الصديدي: اتبع روشتة تفاقم COPD (rx-48).',
    ],
    neverDo: [
      'لا تصرف مضاداً حيوياً روتينياً للالتهاب الشعبي الحاد (90% فيروسي!) طالما العلامات الحيوية طبيعية ولا يوجد التهاب رئوي.',
      'تجنّب كاتمات السعال القوية (Codeine/Dextromethorphan) مع البلغم الغزير.',
    ],
    disposition: 'علاج منزلي؛ اطلب CXR فقط لو HR > 100 أو RR > 24 أو حرارة > 38°م أو كراكلز موضعية أو عمر > 75 سنة.',
    patientAdvice: [
      'السعال يستمر طبيعياً 2–3 أسابيع بعد شفاء الفيروس؛ اشرب ماءً دافئاً وعسلاً وابتعد تماماً عن التدخين.',
    ],
    redFlags: ['هبوط الأكسجين SpO2 < 94% أو نهجان', 'سعال مدمم (Hemoptysis)', 'استمرار السعال > 3 أسابيع أو حرارة مستمرة'],
    evidenceSource: 'CHEST / NICE Cough',
  },
  {
    id: 'rx-04',
    title: 'الالتهاب الرئوي المكتسب من المجتمع — منزلي (Adult CAP, CURB-65 = 0–1)',
    category: 'صدر وأنف وأذن',
    rotation: 'internal',
    setting: 'clinic',
    complaint: 'حمى + كحة ببلغم صديدي + كراكلز موضعية/CXR إيجابي، والمريض مستقر تماماً (CURB-65 = 0–1 و SpO2 ≥ 94%)',
    prescription: [
      {
        drug: 'سليم بدون أمراض مزمنة: E-Mox 1g (Amoxicillin) أو Doxycycline 100mg',
        dose: 'Amoxicillin 1g كل 8 ساعات (أو Doxycycline 100mg كل 12 ساعة)',
        duration: '5–7 أيام',
        role: 'first_line',
      },
      {
        drug: 'مع أمراض مزمنة (سكر/قلب/COPD): Augmentin / Hibiotic 1g + Zithromax 500mg',
        dose: 'Augmentin 1g كل 12 ساعة + Azithromycin 500mg يوم 1 ثم 250mg × 4 أيام',
        duration: '5–7 أيام',
        role: 'alternative',
        egpNote: 'بديل وحيد عند حساسية البنسلين الشديدة: Tavanic / Levofloxacin 750mg مرة يومياً × 5 أيام',
      },
      {
        drug: 'Cetal 500mg (Paracetamol)',
        dose: '1g كل 6–8 ساعات للحرارة وألم الجنب',
        duration: '5 أيام',
        role: 'adjunct',
      },
    ],
    alternatives: [
      'للحامل: Augmentin 1g q12h + Azithromycin 500mg (ممنوع Doxycycline و Levofloxacin!).',
      'حجز القسم (CURB-65 ≥ 2 أو SpO2 < 92%): Ceftriaxone 1–2g IV q24h + Azithromycin 500mg IV/PO.',
    ],
    neverDo: [
      'ممنوع ترويح مريض التهاب رئوي بأكسجين < 92% أو RR ≥ 30 أو ضغط < 90/60 أو تشوش وعي.',
      'تجنب Levofloxacin في مرضى اشتباه الدرن (TB) قبل استبعاده لأنه يخفي الأعراض ويؤخر التشخيص!',
    ],
    disposition: 'علاج منزلي لـ CURB-65 = 0–1 مع مراجعة إجبارية بعد 48 ساعة؛ حجز فوري من ≥ 2 أو نقص أكسجين.',
    patientAdvice: [
      'المتابعة بعد 48 ساعة إلزامية؛ يجب أن تبدأ الحرارة في الانخفاض خلال 48–72 ساعة.',
      'أكثر من السوائل والراحة التامة وتجنب كاتمات الكحة.',
    ],
    redFlags: ['تشوش وعي أو نهجان RR ≥ 30', 'هبوط ضغط BP < 90/60', 'زرقة أو SpO2 < 92% أو عدم تحسن بعد 48 ساعة'],
    evidenceSource: 'ATS / IDSA CAP',
  },
  {
    id: 'rx-05',
    title: 'التهاب الجيوب الأنفية البكتيري الحاد (Acute Bacterial Rhinosinusitis)',
    category: 'صدر وأنف وأذن',
    rotation: 'internal',
    setting: 'clinic',
    complaint: 'ألم وثقل بالوجه يزيد بالركوع + إفرازات صديدية مستمرة > 10 أيام، أو تدهور مزدوج بعد تحسن (Double Sickening)، أو حرارة ≥ 39°م مع ألم وجه شديد ≥ 3 أيام',
    prescription: [
      {
        drug: 'Augmentin / Hibiotic 1g (Amoxicillin-Clavulanate)',
        dose: 'قرص 1g كل 12 ساعة (فقط عند تحقق معايير البكتيري أعلاه)',
        duration: '5–7 أيام (بالغين)',
        role: 'first_line',
      },
      {
        drug: 'Normal Saline غسول أنف + Nasonex / Flixonase بخاخ كورتيزون أنفي',
        dose: 'غسيل بالملح 3 مرات + بختان بكل فتحة مرة صباحاً من البخاخ',
        duration: '10–14 يوم',
        role: 'first_line',
      },
      {
        drug: 'Cetal 500mg أو Brufen 400mg',
        dose: 'عند اللزوم لصداع الوجه والحرارة',
        duration: '3–5 أيام',
        role: 'adjunct',
      },
    ],
    alternatives: [
      'حساسية بنسلين (بالغين غير حوامل): Doxycycline 100mg كل 12 ساعة × 5–7 أيام (أو Levofloxacin 500mg كخط ثانٍ).',
    ],
    neverDo: [
      'لا تصرف مضاداً حيوياً في أول 7 أيام من احتقان الأنف البسيط بدون حرارة عالية أو تدهور مزدوج.',
      'ممنوع بخاخات Otrivin الموضعية أكثر من 5 أيام.',
    ],
    disposition: 'علاج منزلي؛ تحويل عاجل ENT/طوارئ عند أي علامة حول العين أو الجهاز العصبي.',
    patientAdvice: [
      'غسول الأنف بالمحلول الملحي الدافئ يفتح تصريف الجيوب ويقلل الألم بسرعة.',
    ],
    redFlags: ['تورم واحمرار حول العين أو ألم بحركة العين (Orbital Cellulitis)', 'صداع عنيف وتصلب رقبة', 'ازدواج الرؤية أو تورم الجبهة'],
    evidenceSource: 'IDSA Rhinosinusitis',
  },
  {
    id: 'rx-06',
    title: 'التهاب الأذن الوسطى الحاد في البالغين (Adult Acute Otitis Media)',
    category: 'صدر وأنف وأذن',
    rotation: 'internal',
    setting: 'clinic',
    complaint: 'ألم حاد بالأذن + ضعف سمع مؤقت + احمرار وبروز واضح بطبلة الأذن في بالغ (لروشتة الأطفال بالوزن انظر قسم الأطفال rx-61)',
    prescription: [
      {
        drug: 'E-Mox 500mg (Amoxicillin) — أو Augmentin 1g لو أخذ مضاد آخر 30 يوم',
        dose: 'Amoxicillin 500mg كل 8 ساعات (أو 1g كل 12 ساعة) — أو Augmentin 1g كل 12 ساعة',
        duration: '5–7 أيام',
        role: 'first_line',
      },
      {
        drug: 'Brufen 400mg أو Cetal 1g',
        dose: 'كل 6–8 ساعات لتسكين ألم الأذن الحاد (التسكين أهم أول 24 ساعة)',
        duration: '3–5 أيام',
        role: 'adjunct',
      },
      {
        drug: 'Normal Saline بخاخ أنف (أو Otrivin ≤ 3 أيام)',
        dose: 'للمساعدة في تقليل احتقان قناة استاكيوس',
        duration: '3–5 أيام',
        role: 'adjunct',
      },
    ],
    alternatives: [
      'حساسية بنسلين غير شديدة: Cefuroxime (Zinnat 500mg q12h × 5–7 أيام).',
      'حساسية بنسلين شديدة: Azithromycin 500mg يوم 1 ثم 250mg × 4 أيام.',
    ],
    neverDo: [
      'ممنوع وضع قطرات أذن تحتوي على مخدر أو كحول أو مضادات سامة للأذن (مثل Gentamicin) لو طبلة الأذن مثقوبة أو بها صديد (استخدم Ciprofloxacin ear drops فقط عند الثقب!).',
    ],
    disposition: 'علاج منزلي مع متابعة ENT لو لم يتحسن خلال 48–72 ساعة أو استمر الصديد.',
    patientAdvice: [
      'تجنّب دخول الماء داخل الأذن أثناء الاستحمام ولا تستخدم أعواد القطن أو الزيوت المنزلية.',
    ],
    redFlags: ['تورم واحمرار وألم خلف صيوان الأذن (Mastoiditis)', 'شلل بعصب الوجه أو دوار شديد', 'صداع حاد وتيبس رقبة'],
    evidenceSource: 'NICE / AAO-HNS',
  },
  {
    id: 'rx-07',
    title: 'حساسية الأنف الموسمية والمزمنة (Allergic Rhinitis)',
    category: 'صدر وأنف وأذن',
    rotation: 'internal',
    setting: 'clinic',
    complaint: 'عطس متكرر صباحاً + حكة بالأنف والعين + رشح مائي مزمن وانسداد أنف بدون سخونية',
    prescription: [
      {
        drug: 'Nasonex / Flixonase / Avamys (بخاخ كورتيزون أنفي — Mometasone / Fluticasone)',
        dose: 'بختان بكل فتحة أنف مرة واحدة صباحاً (الأقوى للانسداد والحكة)',
        duration: 'شهر إلى 3 شهور',
        role: 'first_line',
        egpNote: 'التوجيه الصح: وجّه طرف البخاخ قليلاً للخارج نحو طرف العين وليس للحاجز الأنفي لتجنب النزيف!',
      },
      {
        drug: 'Telfast 180mg أو Zyrtec 10mg أو Claritine 10mg (مضاد هيستامين غير مُنعّس)',
        dose: 'قرص مرة واحدة يومياً',
        duration: '14–30 يوم',
        role: 'first_line',
      },
      {
        drug: 'Normal Saline غسول أنف',
        dose: 'قبل استخدام بخاخ الكورتيزون يومياً',
        duration: 'يومي',
        role: 'adjunct',
      },
    ],
    alternatives: [
      'للحامل: Rhinocort (Budesonide nasal spray) + Loratadine (Claritine) أو Cetirizine (Zyrtec).',
      'لو معها حساسية عين شديدة: قطرة Olopatadine (Patanol / Conjyclear) نقطة كل 12 ساعة.',
    ],
    neverDo: [
      'ممنوع استخدام Pulmicort (جلسات صدر) كبخاخ للأنف، وممنوع حقن الديبروفوس (Betamethasone Depot) العشوائية لحساسية الأنف!',
      'ممنوع استخدام Otrivin يومياً لفترات طويلة.',
    ],
    disposition: 'متابعة عيادة؛ استشر ENT لو استمر الانسداد رغم الانتظام لشهر (احتمال لحمية أو انحراف حاجز).',
    patientAdvice: [
      'بخاخة الكورتيزون الأنفية آمنة تماماً، لا ترفع الضغط ولا السكر، ويظهر مفعولها الكامل بعد 7–14 يوماً من الانتظام.',
    ],
    redFlags: ['نزيف أنفي متكرر من فتحة واحدة فقط', 'انسداد أنفي من جانب واحد مع تورم بالوجه'],
    evidenceSource: 'ARIA / AAO-HNS',
  },
  {
    id: 'rx-08',
    title: 'خروج مريض الربو بعد استقرار النوبة (Adult Asthma Step-up Home Rx)',
    category: 'صدر وأنف وأذن',
    rotation: 'internal',
    setting: 'both',
    complaint: 'خروج مريض ربو بعد استقراره بالاستقبال (SpO2 ≥ 94%، يتكلم جمل كاملة، تحسن الـ PEFR > 70%)',
    prescription: [
      {
        drug: 'Solupred 20mg أو Prednisolone (Hostacortin 5mg)',
        dose: '40–50mg فموياً مرة واحدة صباحاً بعد الفطار (لا يحتاج تدريجاً لـ 5 أيام!)',
        duration: '5 أيام فقط',
        role: 'first_line',
      },
      {
        drug: 'Symbicort Turbuhaler 160/4.5 (Budesonide + Formoterol — خيار GINA MART المفضّل)',
        dose: 'بخة إلى بختين مرتين يومياً + بخة عند اللزوم (ICS-Formoterol يقلل النوبات بشدة!)',
        duration: 'مستمر (مراجعة صدر)',
        role: 'first_line',
        egpNote: 'البديل الاقتصادي: Pulmicort / Flixotide بخاخ يومي + Farcolin / Ventolin بخاخ عند اللزوم',
      },
      {
        drug: 'Ventolin / Farcolin بخاخة (لو لا يستخدم Symbicort MART)',
        dose: 'بختان عند النهجان (بحد أقصى كل 4 ساعات)',
        duration: 'عند اللزوم PRN',
        role: 'alternative',
      },
    ],
    alternatives: [
      'للحامل: Budesonide (Pulmicort / Symbicort) و Salbutamol آمنان تماماً — عدم ضبط الربو أخطر بكثير على الجنين!',
    ],
    neverDo: [
      'ممنوع تماماً وصف SABA وحده (Farcolin/Ventolin فقط) بدون بخاخ كورتيزون واقٍ (ICS) وفق GINA 2024–2025!',
      'ممنوع Inderal (Propranolol) وتجنّب NSAIDs (Voltaren/Brufen) لو للمريض حساسية منها.',
    ],
    disposition: 'خروج مع مراجعة عيادة الصدر خلال 48–72 ساعة؛ حجز فوري لو لم يتحسن بعد 3 جلسات أو SpO2 < 92%.',
    patientAdvice: [
      'تمضمض بالماء وابصقه بعد كل استخدام للبخاخة لمنع فطريات الفم وبحة الصوت.',
      'تعلّم طريقة الشهيق الصحيحة مع الصيدلي أو باستخدام Spacer.',
    ],
    redFlags: ['الحاجة للبخاخة كل أقل من 4 ساعات', 'عدم القدرة على إكمال جملة في نفس واحد', 'زرقة أو صمت بالصدر (Silent Chest)'],
    evidenceSource: 'GINA 2024 / 2025',
  },

  // --- جهاز هضمي وكبد (rx-09 .. rx-16) ---
  {
    id: 'rx-09',
    title: 'ارتجاع المريء وحموضة المعدة (GERD)',
    category: 'جهاز هضمي وكبد',
    rotation: 'internal',
    setting: 'clinic',
    complaint: 'حرقان فم المعدة وصعود حمض للحلق يزيد بعد الأكل وعند الاستلقاء (بعد استبعاد ECG فوق 40 سنة أو مع عوامل خطورة قلبية!)',
    prescription: [
      {
        drug: 'Controloc 40mg أو Nexium 40mg أو Zurcal 40mg (PPI)',
        dose: 'قرص واحد قبل الفطار بـ 30–60 دقيقة',
        duration: '4–8 أسابيع',
        role: 'first_line',
        egpNote: 'Controloc (Pantoprazole) هو الأقل تداخلاً مع Plavix في مرضى القلب!',
      },
      {
        drug: 'Gaviscon Advance شراب / أكياس (Alginate)',
        dose: '10ml بعد الأكل وعند النوم (آمن تماماً للحامل!)',
        duration: 'عند اللزوم',
        role: 'adjunct',
      },
    ],
    alternatives: [
      'للحامل: تعديل النمط الغذائي + Gaviscon أولاً ← ثم Omeprazole / Pantoprazole عند عدم التحسن.',
      'ارتجاع ليلي مستمر: يمكن إضافة Famotidine (Antodine 20–40mg) قبل النوم مؤقتاً.',
    ],
    neverDo: [
      'ممنوع تشخيص ألم فم المعدة كـ GERD في مريض > 40 سنة أو مريض سكر/ضغط/مدخن قبل عمل ECG لاستبعاد Inferior MI!',
      'تجنّب الاستخدام العشوائي لـ Motilium (Domperidone) في > 60 سنة أو مرضى القلب (خطر تطاول QT وتوقف القلب).',
    ],
    disposition: 'علاج منزلي 4–8 أسابيع؛ تحويل لمنظار علوي (EGD) فوراً عند وجود أي علامة إنذار أو عدم تحسن.',
    patientAdvice: [
      'تجنب الاستلقاء خلال 3 ساعات بعد العشاء وارفع رأس السرير 15 سم.',
      'قلل القهوة والمقليات والشطة والمشروبات الغازية والوزن الزائد.',
    ],
    redFlags: ['صعوبة أو ألم بالبلع (Dysphagia / Odynophagia)', 'قيء دموي أو براز أسود زفتي (Melena)', 'أنيميا أو فقدان وزن غير مبرر أو بداية الأعراض > 55 سنة'],
    evidenceSource: 'ACG GERD Guideline',
  },
  {
    id: 'rx-10',
    title: 'علاج جرثومة المعدة المعتمد لمصر (H. pylori 14-Day Quadruple Therapy)',
    category: 'جهاز هضمي وكبد',
    rotation: 'internal',
    setting: 'clinic',
    complaint: 'تأكيد الإصابة بـ H. pylori (تحليل براز H. pylori Ag أو منظار) مع قرحة أو التهاب معدة مزمن أو عسر هضم',
    prescription: [
      {
        drug: 'الخيار الأول بمصر (رباعي بالبزموت): Controloc/Nexium 40mg + Bismuth + Doxycycline 100mg + Flagyl 500mg',
        dose: 'PPI كل 12س + Bismuth قُبيل الأكل 4 مرات + Doxycycline 100mg كل 12س + Flagyl 500mg كل 8س',
        duration: '14 يوماً كاملة',
        role: 'first_line',
        egpNote: 'نسبة مقاومة Clarithromycin في مصر > 40% لذلك البروتوكول الرباعي 14 يوم هو الأدق!',
      },
      {
        drug: 'البديل عند غياب Bismuth (رباعي متزامن Concomitant): Nexium 40mg + Amoxil 1g + Klacid 500mg + Flagyl 500mg',
        dose: 'كل دواء قرص كل 12 ساعة (الأربعة معاً بالتزامن)',
        duration: '14 يوماً كاملة',
        role: 'alternative',
      },
    ],
    alternatives: [
      'حساسية بنسلين: البروتوكول الرباعي بالبزموت (أعلاه) هو الخيار المثالي لأنه لا يحتوي بنسلين.',
      'الحامل والمرضعة: يُؤجّل علاج H. pylori لبعد الولادة والرضاعة وتُعالج الأعراض بـ PPI/Gaviscon فقط!',
    ],
    neverDo: [
      'ممنوع العلاج الثلاثي القديم لـ 7 أيام فقط (نسبة فشله في مصر عالية جداً!).',
      'ممنوع عمل تحليل الدم (H. pylori Antibodies) لمتابعة الشفاء لأنه يبقى موجباً شهوراً وسنوات!',
    ],
    disposition: 'علاج منزلي 14 يوماً؛ إعادة فحص H. pylori Stool Antigen بعد إيقاف المضاد بـ 4 أسابيع والـ PPI بأسبوعين.',
    patientAdvice: [
      'الالتزام التام الـ 14 يوم بدون تفويت جرعات هو مفتاح الشفاء من أول مرة.',
      'ممنوع الكحوليات مع Flagyl؛ والبزموت يُغمّق لون البراز مؤقتاً وهذا طبيعي.',
    ],
    redFlags: ['براز أسود زفتي (Melena) أو قيء كـ تفل القهوة', 'ألم بطني مفاجئ حاد كالطعنة (Perforated Ulcer)'],
    evidenceSource: 'ACG 2024 / Maastricht VI',
  },
  {
    id: 'rx-11',
    title: 'التهاب المعدة الحاد والقيء بدون جفاف (Acute Gastritis — ER to Home)',
    category: 'جهاز هضمي وكبد',
    rotation: 'emergency',
    setting: 'both',
    complaint: 'ألم حارق بفم المعدة مع غثيان أو قيء حاد بعد مسكنات أو أكل دسم، مع ECG طبيعي وبطن لينة بدون علامات مرارة أو بنكرياس',
    prescription: [
      {
        drug: 'في الاستقبال: Controloc 40mg IV + Danset 4mg IV (Ondansetron)',
        dose: 'Controloc 40mg وريدي بطيء + Danset 4mg وريدي للقيء',
        duration: 'جرعة استقبال STAT',
        role: 'er_stat',
      },
      {
        drug: 'للبيت: Controloc 40mg أو Nexium 40mg',
        dose: 'قرص قبل الفطار بـ 30 دقيقة',
        duration: '14–28 يوم',
        role: 'first_line',
      },
      {
        drug: 'Visceralgine أو Buscopan (فقط عند وجود مغص واضح)',
        dose: 'قرص كل 8 ساعات عند اللزوم',
        duration: '3 أيام',
        role: 'adjunct',
      },
    ],
    alternatives: [
      'مرضى القرحة الناتجة عن NSAIDs: أوقف المسكنات فوراً واستبدلها بـ Paracetamol + استكمل PPI لمدة 4–8 أسابيع.',
    ],
    neverDo: [
      'ممنوع صرف Ketolac أو Voltaren لتسكين ألم فم المعدة (يضاعف خطر القرحة والنزيف!).',
      'لا تنسَ عمل ECG لأي ألم بفم المعدة في مريض > 40 سنة أو سكري!',
    ],
    disposition: 'خروج بعد تحسن القيء وتقبّل السوائل الفموية؛ حجز لو قيء مستعصٍ أو اشتباه نزيف/مرارة/بنكرياس.',
    patientAdvice: [
      'أوقف مسكنات Voltaren / Cataflam / Brufen والقهوة والتدخين فوراً، وتناول وجبات خفيفة مسلوقة 48 ساعة.',
    ],
    redFlags: ['قيء دموي أو براز أسود', 'اصفرار العينين (Jaundice)', 'ألم حزامي يمتد للظهر مع قيء عنيف (Acute Pancreatitis)'],
    evidenceSource: 'ACG Dyspepsia / NICE',
  },
  {
    id: 'rx-12',
    title: 'النزلة المعوية البسيطة للبالغين (Adult Acute Watery Gastroenteritis)',
    category: 'جهاز هضمي وكبد',
    rotation: 'emergency',
    setting: 'both',
    complaint: 'إسهال مائي حاد + مغص بطن بسيط بدون دم بالبراز وبدون سخونية ≥ 38.5°م وبدون جفاف شديد',
    prescription: [
      {
        drug: 'Lohidran / Rehydran (ORS محلول إماهة فموي)',
        dose: 'كيس على 200ml ماء بعد كل مرة إسهال (أو 1 لتر Ringer Lactate IV بالاستقبال عند الجفاف)',
        duration: 'حتى توقف الإسهال',
        role: 'first_line',
      },
      {
        drug: 'Danset 4mg (Ondansetron) — عند القيء فقط',
        dose: 'قرص أو أمبول 4mg كل 8 ساعات عند اللزوم',
        duration: '1–2 يوم',
        role: 'adjunct',
      },
      {
        drug: 'Buscopan 10mg أو Visceralgine — عند المغص الشديد فقط',
        dose: 'قرص كل 8 ساعات عند اللزوم',
        duration: '2–3 أيام',
        role: 'adjunct',
      },
    ],
    alternatives: [
      'مضاد حيوي فقط عند الإسهال المدمم أو سخونية ≥ 38.5°م أو مناعة ضعيفة: Azithromycin 500mg مرة يومياً × 3 أيام (أو Ciprofloxacin 500mg q12h × 3 أيام).',
    ],
    neverDo: [
      'ممنوع صرف Antinal (Nifuroxazide) أو Flagyl أو Ciprofloxacin روتينياً في الإسهال المائي الفيروسي البسيط — الإماهة وحدها كافية!',
      'ممنوع تماماً Loperamide (Imodium) عند وجود دم بالبراز أو حرارة عالية (يحبس السموم ويسبب Toxic Megacolon).',
    ],
    disposition: 'خروج بعد التأكد من العلامات الحيوية والقدرة على الشرب؛ حجز لمحاليل وريدية عند الجفاف الشديد أو هبوط الضغط أو قصور الكلى.',
    patientAdvice: [
      'شرب السوائل ومحلول الجفاف هو العلاج الأساسي؛ تناول وجبات خفيفة (أرز، بطاطس، موز، تفاح) وتجنب الدسم والألبان يومين.',
    ],
    redFlags: ['دم أو مخاط بالبراز مع حرارة > 38.5°م', 'دوخة عند الوقوف أو قلة بول أو جفاف شديد', 'استمرار الإسهال > 72 ساعة أو ألم بطن متمركز باليمين'],
    evidenceSource: 'IDSA Diarrhea / WHO',
  },
  {
    id: 'rx-13',
    title: 'الدوسنتاريا الأميبية والجيارديا (Amoebic Dysentery & Giardiasis)',
    category: 'جهاز هضمي وكبد',
    rotation: 'internal',
    setting: 'clinic',
    complaint: 'أميبا: إسهال بمخاط ودم + تعنّية (Tenesmus) وثبوت Entamoeba histolytica بالبراز · جيارديا: إسهال دهني كريه وانتفاخ',
    prescription: [
      {
        drug: 'Flagyl 500mg أو Amrizole 500mg (Metronidazole)',
        dose: 'للأميبا: 500–750mg كل 8 ساعات (7–10 أيام) · للجيارديا: 250–500mg كل 8 ساعات (5–7 أيام)',
        duration: '7–10 أيام',
        role: 'first_line',
      },
      {
        drug: 'Lohidran (ORS) + Buscopan 10mg عند المغص',
        dose: 'تعويض السوائل بانتظام + مسكن مغص عند اللزوم',
        duration: '3–5 أيام',
        role: 'adjunct',
      },
      {
        drug: 'بديل الجيارديا: Nanazoxid 500mg (Nitazoxanide)',
        dose: 'قرص 500mg كل 12 ساعة مع الأكل',
        duration: '3 أيام',
        role: 'alternative',
      },
    ],
    alternatives: [
      'بعد علاج الأميبا النسيجية: يُنصح بعامل معوي للقضاء على الأكياس (Luminal agent مثل Diloxanide / Furazol) لمنع الانتكاس.',
    ],
    neverDo: [
      'ممنوع تماماً Loperamide (Imodium) في الدوسنتاريا الأميبية!',
      'لا تشخّص الأميبا لمجرد وجود أكياس بدون أعراض في كل إسهال مائي عادي.',
    ],
    disposition: 'علاج منزلي؛ حجز فوري عند جفاف شديد أو ألم RUQ مع حرارة عالية (اشتباه خراج كبدي أميبي ← سونار كبد!).',
    patientAdvice: [
      'أكمل مدة Flagyl بالكامل وتناوله بعد الأكل لتقليل الطعم المعدني والغثيان؛ اغسل الخضروات جيداً.',
    ],
    redFlags: ['ألم بالربع العلوي الأيمن مع حمى عالية (Amoebic Liver Abscess)', 'جفاف شديد أو نزيف شرجي غزير'],
    evidenceSource: 'CDC / WHO Parasites',
  },
  {
    id: 'rx-14',
    title: 'متلازمة القولون العصبي (IBS — مع مغص أو إمساك)',
    category: 'جهاز هضمي وكبد',
    rotation: 'internal',
    setting: 'clinic',
    complaint: 'ألم بطني متكرر يرتبط بالتبرز والتوتر وتغيّر طبيعة البراز (> 3 شهور) بدون أي علامات إنذار (Rome IV)',
    prescription: [
      {
        drug: 'Spasmomen 40mg (Otilonium) أو Coloverin / Duspatalin (Mebeverine)',
        dose: 'قرص قبل الأكل بـ 20 دقيقة مرتين إلى 3 مرات يومياً',
        duration: '2–4 أسابيع',
        role: 'first_line',
      },
      {
        drug: 'Lactulose (Sedalac) أو Agiolax / Psyllium (ألياف قابلة للذوبان) — لـ IBS-C',
        dose: '15–30ml مساءً أو كيس ألياف مع كوب ماء كبير',
        duration: '2–4 أسابيع',
        role: 'adjunct',
      },
    ],
    alternatives: [
      'القولون المصحوب بإسهال شديد (IBS-D): Loperamide 2mg عند اللزوم القصير أو Rifaximin تحت إشراف باطنة.',
      'الألم المزمن المستعصي: Amitriptyline (Tryptizol 10mg مساءً) بجرعة منخفضة جداً لـ 4–8 أسابيع.',
    ],
    neverDo: [
      'ممنوع تشخيص IBS لأول مرة فوق سن 50 سنة أو مع أنيميا أو دم بالبراز قبل عمل منظار قولوني!',
    ],
    disposition: 'متابعة عيادة؛ لا يحتاج فحوصات عنيفة في شاب بدون Red Flags (يكفي CBC و CRP و Stool Calprotectin لو إسهال).',
    patientAdvice: [
      'نظّم مواعيد الوجبات، قلل البقوليات والثوم والبصل والمشروبات الغازية (Low-FODMAP)، ومارس المشي اليومي.',
    ],
    redFlags: ['ظهور الأعراض لأول مرة فوق سن 50 سنة', 'دم بالبراز أو أنيميا نقص حديد', 'نقص وزن غير مبرر أو ألم يوقظ المريض من النوم'],
    evidenceSource: 'ACG IBS / NICE',
  },
  {
    id: 'rx-15',
    title: 'الإمساك الوظيفي المزمن أو في الحوامل (Functional Constipation)',
    category: 'جهاز هضمي وكبد',
    rotation: 'obgyn',
    setting: 'clinic',
    complaint: 'صعوبة وتباعد الإخراج (< 3 مرات أسبوعياً) مع براز صلب بدون انسداد معوي أو ألم بطن حاد',
    prescription: [
      {
        drug: 'Lactulose شراب (Sedalac / Duphalac) أو PEG (Macrogol / Movicol)',
        dose: 'Lactulose 15–30ml مرة أو مرتين يومياً مع كوب ماء كبير (ملين أسموزي آمن 100%)',
        duration: '2–4 أسابيع',
        role: 'first_line',
        egpNote: 'آمن تماماً للحامل والمرضعة ومرضى الكلى والكبد!',
      },
      {
        drug: 'Glycerin لبوس شرجي (للإمساك الشديد المؤقت فقط)',
        dose: 'لبوسة عند اللزوم لتسهيل التفريغ المستقيمي',
        duration: 'عند اللزوم القصير',
        role: 'adjunct',
      },
    ],
    alternatives: [
      'ألياف قابلة للذوبان (Psyllium / Agiolax) مع 2 لتر ماء يومياً (ممنوع الألياف بدون ماء لأنها تزيد الانسداد!).',
    ],
    neverDo: [
      'ممنوع تماماً زيت الخروع (Castor Oil) أو الملينات المنبهة القوية في الحامل (تحفّز انقباضات الرحم!).',
      'ممنوع صرف ملين قبل استبعاد الانسداد المعوي (SBO: قيء، انتفاخ شديد، عدم خروج ريح).',
    ],
    disposition: 'علاج منزلي مع تقييم السبب (نقص غدة درقية، أقراص الحديد، قلة سوائل) ومنظار قولون لو > 50 سنة بإمساك جديد.',
    patientAdvice: [
      'اشرب 2–2.5 لتر ماء يومياً مع خضروات وفاكهة ومشي 20 دقيقة يومياً؛ مفعول Lactulose يظهر خلال 24–48 ساعة.',
    ],
    redFlags: ['عدم خروج براز أو ريح مع قيء وانتفاخ (Intestinal Obstruction)', 'دم بالبراز أو نقص وزن غير مبرر'],
    evidenceSource: 'AGA Constipation / ACOG',
  },
  {
    id: 'rx-16',
    title: 'غيبوبة الكبد الحادة والوقاية منها (Hepatic Encephalopathy Grade 1–2)',
    category: 'جهاز هضمي وكبد',
    rotation: 'internal',
    setting: 'both',
    complaint: 'مريض تليف كبدي باضطراب نوم/تركيز ورعشة رفرفية (Asterixis) — بعد البحث عن المحفز (نزيف، SBP، إمساك، هبوط K+)',
    prescription: [
      {
        drug: 'Lactulose شراب (Sedalac / Duphalac)',
        dose: '20–30ml كل 6–8 ساعات (تُضبط الجرعة لتحقيق 2–3 مرات براز لين يومياً؛ وفي الدرجة 3–4 حقنة شرجية 300ml في 700ml ماء)',
        duration: 'مستمر',
        role: 'first_line',
      },
      {
        drug: 'Rifaximin 550mg (Trencidia / Gastrobiotic)',
        dose: 'قرص 550mg كل 12 ساعة (للوقاية الثانوية ومنع تكرار الغيبوبة)',
        duration: 'مستمر',
        role: 'first_line',
      },
    ],
    alternatives: [
      'علاج السبب المحفز هو الأهم: فحص PR لاستبعاد Melena، بزل استسقاء لاستبعاد SBP، تصحيح K+ وإيقاف المدرات مؤقتاً.',
    ],
    neverDo: [
      'ممنوع تماماً المهدئات والمنومات (Benzodiazepines) و NSAIDs في مريض تليف الكبد!',
      'لا تحرم مريض الكبد من البروتين (يسبب ضموراً عضلياً ويفاقم الأمونيا!) — بروتين نباتي وألبان بمعدل 1.2–1.5 g/kg/day.',
    ],
    disposition: 'حجز فوري لدرجة ≥ 2 أو لأول نوبة غيبوبة؛ ICU لدرجة 3–4 لحماية مجرى الهواء.',
    patientAdvice: [
      'الهدف اليومي 2–3 مرات إخراج لين — الإمساك هو أسرع بوابة لرجوع الغيبوبة الكبدية.',
    ],
    redFlags: ['براز أسود Melena أو قيء دموي', 'سخونية وألم بطن (SBP)', 'تدهور الوعي إلى نعاس عميق (Grade 3–4)'],
    evidenceSource: 'EASL / AASLD HE',
  },

  // --- مسالك وكلى (rx-17 .. rx-20) ---
  {
    id: 'rx-17',
    title: 'التهاب المثانة البسيط في السيدات غير الحوامل (Uncomplicated Cystitis)',
    category: 'مسالك وكلى',
    rotation: 'internal',
    setting: 'clinic',
    complaint: 'حرقان وتكرار البول وألم فوق العانة في سيدة غير حامل بدون سخونية وبدون ألم بالخاصرة',
    prescription: [
      {
        drug: 'Uvamin Retard / Macrofuran 100mg (Nitrofurantoin) — الخط الأول العالمي',
        dose: 'كبسولة 100mg كل 12 ساعة بعد الأكل (فقط لو CrCl ≥ 30 وبدون G6PD)',
        duration: '5 أيام',
        role: 'first_line',
      },
      {
        drug: 'البديل الأول (جرعة واحدة): Monurol 3g كيس (Fosfomycin)',
        dose: 'كيس واحد 3g يُذاب في نصف كوب ماء مساءً قبل النوم بعد تفريغ المثانة',
        duration: 'جرعة واحدة فقط',
        role: 'alternative',
      },
      {
        drug: 'Cetal 500mg + فوار أملاح (Epimag / Urivin حسب نوع الأملاح)',
        dose: 'لتخفيف الحرقان أول 48 ساعة مع الإكثار من الماء',
        duration: '3–5 أيام',
        role: 'adjunct',
      },
    ],
    alternatives: [
      'بديل ثانٍ عند موانع Nitrofurantoin: Cephalexin (Ceporex 500mg q12h × 5–7 أيام) أو Cefixime 400mg/day × 5 أيام.',
      'لو حامل: انظر روشتة عدوى المسالك في الحمل (rx-18) فوراً.',
    ],
    neverDo: [
      'ممنوع صرف Ciprofloxacin / Levofloxacin (Ciprofar/Tavanic) كخط أول لالتهاب المثانة البسيط (تحذير FDA بسبب تمزق الأوتار والمقاومة البكتيرية)!',
      'ممنوع Nitrofurantoin في مرضى أنيميا الفول (G6PD) أو القصور الكلوي (CrCl < 30) أو التهاب حوض الكلية (Pyelonephritis).',
    ],
    disposition: 'علاج منزلي؛ لا داعي لمزرعة بول روتينية في أول نوبة بسيطة (تُطلب عند الفشل أو التكرار أو الحمل).',
    patientAdvice: [
      'اشربي 2–3 لتر ماء يومياً ولا تحبسي البول؛ يبدأ الحرقان بالتحسن خلال 24–48 ساعة.',
    ],
    redFlags: ['ارتفاع حرارة ورعشة وألم بالخاصرة (Pyelonephritis)', 'قيء مستمر', 'تأخر الدورة أو احتمال حمل'],
    evidenceSource: 'IDSA / EAU UTI',
  },
  {
    id: 'rx-18',
    title: 'عدوى المسالك البولية في الحامل (UTI & Asymptomatic Bacteriuria in Pregnancy)',
    category: 'نساء وتوليد',
    rotation: 'obgyn',
    setting: 'clinic',
    complaint: 'حرقان وتكرار بول أو بكتيريا/صديد بالبول في سيدة حامل بدون حمى أو ألم بالخاصرة (تُعالج إجبارياً حتى بدون أعراض!)',
    prescription: [
      {
        drug: 'Ceporex 500mg (Cephalexin) — أو Augmentin 625mg / 1g',
        dose: 'Ceporex 500mg كل 6–8 ساعات — أو Augmentin 625mg كل 8 ساعات (آمن بكل شهور الحمل)',
        duration: '5–7 أيام',
        role: 'first_line',
      },
      {
        drug: 'البديل: Suprax / Ximacef 400mg (Cefixime) أو Uvamin 100mg (قبل الأسبوع 38 فقط!)',
        dose: 'Suprax قرص يومياً × 5–7 أيام · أو Nitrofurantoin 100mg كل 12س × 5 أيام (ممنوع بالشهر التاسع ≥ 38 أسبوعاً!)',
        duration: '5–7 أيام',
        role: 'alternative',
      },
      {
        drug: 'Cetal 500mg',
        dose: 'قرصان عند اللزوم للألم (آمن في الحمل)',
        duration: 'عند اللزوم',
        role: 'adjunct',
      },
    ],
    alternatives: [
      'التهاب حوض الكلى في الحمل (سخونية وألم خاصرة): حجز إجباري فوري بالمستشفى + Ceftriaxone 1–2g IV q24h!',
    ],
    neverDo: [
      'ممنوع تماماً Ciprofloxacin / Levofloxacin و Doxycycline و Septrin (بالثلث الأول وآخر شهر) و Gentamicin في الحمل!',
      'ممنوع Nitrofurantoin في الأسبوع ≥ 38 / عند الولادة (خطر تكسير دم الوليد).',
    ],
    disposition: 'علاج منزلي مع سحب مزرعة بول قبل البدء وإعادة مزرعة بعد أسبوع من الانتهاء؛ حجز فوري لو سخونية أو ألم خاصرة.',
    patientAdvice: [
      'علاج التهاب البول في الحمل يحمي الجنين من الولادة المبكرة؛ أكثري من شرب الماء وأعيدي التحليل بعد انتهاء الكورس.',
    ],
    redFlags: ['حمى ورعشة وألم بالجنب (Pyelonephritis — حجز فوري)', 'انقباضات رحمية أو نزول سوائل'],
    evidenceSource: 'ACOG / IDSA',
  },
  {
    id: 'rx-19',
    title: 'التهاب حوض الكلية الحاد البسيط (Acute Uncomplicated Pyelonephritis)',
    category: 'مسالك وكلى',
    rotation: 'emergency',
    setting: 'both',
    complaint: 'سخونية عالية + رعشة + ألم حاد بالخاصرة (CVA Tenderness) في مريض مستقر غير حامل يتحمل السوائل الفموية (بعد سونار كلى لاستبعاد الانسداد)',
    prescription: [
      {
        drug: 'في الاستقبال: Cefaxone / Xoraxon 1g IV جرعة أولى STAT (بعد سحب مزرعة البول!)',
        dose: '1g وريدي (فيال IV فقط) بالاستقبال',
        duration: 'جرعة تحميل STAT',
        role: 'er_stat',
      },
      {
        drug: 'استكمال منزلي: Ciprofar / Ciprocin 500mg (أو Tavanic 750mg) — غير حامل',
        dose: 'Ciprofloxacin 500mg كل 12 ساعة (7 أيام) أو Levofloxacin 750mg يومياً (5 أيام)',
        duration: '5–7 أيام',
        role: 'first_line',
      },
      {
        drug: 'Perfalgan 1g IV ثم Cetal 500mg',
        dose: '1g كل 6–8 ساعات للحرارة والألم',
        duration: '5 أيام',
        role: 'adjunct',
      },
    ],
    alternatives: [
      'لو موانع كينولونات (أو مزرعة حساسة): Augmentin 1g q12h أو Cefixime 400mg/day لمدة 10–14 يوماً بعد جرعة Ceftriaxone IV.',
      'حجز القسم (قيء مستمر، حمل، سكر غير منتظم، مُسن، أو علامات تسمم): Ceftriaxone 1–2g IV q24h.',
    ],
    neverDo: [
      'ممنوع تماماً صرف Nitrofurantoin (Uvamin) أو Fosfomycin في Pyelonephritis لأنهما لا يصلان لنسيج الكلى!',
      'لا تخرج مريض Pyelonephritis بدون سونار كلى إذا كان لديه تاريخ حصوات أو ألم شديد (خطر Obstructed Infected Kidney!).',
    ],
    disposition: 'خروج فقط للمستقر غير الحامل الذي يبلع ولا يعاني انسداداً مع مراجعة بعد 48س؛ حجز لأي حمل أو قيء أو Urosepsis.',
    patientAdvice: [
      'أكمل المضاد بالكامل وتابع نتيجة مزرعة البول بعد 48 ساعة لتعديل المضاد إن لزم.',
    ],
    redFlags: ['هبوط ضغط أو تسرع نبض (Urosepsis)', 'حصوة سادة للحالب مع سخونية (طوارئ دعامة DJ/PCN فوراً!)', 'قيء مستمر وعدم تحمل الفموي'],
    evidenceSource: 'IDSA / EAU Pyelonephritis',
  },
  {
    id: 'rx-20',
    title: 'المغص الكلوي الحاد وحصوات الحالب (Acute Renal Colic)',
    category: 'مسالك وكلى',
    rotation: 'emergency',
    setting: 'both',
    complaint: 'ألم مفاجئ حاد بالخاصرة يمتد للمغبن مع غثيان وبول مدمم (تأكد من الكرياتينين وسونار الكلى وغياب السخونية!)',
    prescription: [
      {
        drug: 'في الاستقبال: Voltaren / Declophen 75mg IM أو Ketolac 30mg IV/IM (فقط لو الكلى سليمة وبدون قرحة/حمل!)',
        dose: 'أمبول واحد STAT — أقوى مسكن نوعي للمغص الكلوي',
        duration: 'جرعة استقبال STAT',
        role: 'er_stat',
      },
      {
        drug: 'البديل الآمن لمرضى الكلى/الحمل/القرحة: Perfalgan / Injectmol 1g IV',
        dose: '1g وريدي خلال 15 دقيقة كل 6–8 ساعات',
        duration: 'عند اللزوم',
        role: 'alternative',
      },
      {
        drug: 'للبيت (حصوة أسفل الحالب 5–10mm): Tamsulin / Omnic 0.4mg (Tamsulosin) + Danset 4mg عند القيء',
        dose: 'Tamsulosin كبسولة مساءً بعد العشاء (Medical Expulsive Therapy)',
        duration: '14–28 يوم',
        role: 'first_line',
      },
    ],
    alternatives: [
      'مسكن منزلي: Cataflam 50mg بعد الأكل عند الألم (إن الكلى طبيعية) أو Cetal 1g + فوار Epimag/Urosolvine حسب نوع الأملاح.',
    ],
    neverDo: [
      'لا تضخ ليترات من المحاليل الوريدية لمريض مغص كلوي بدون جفاف (زيادة الضغط داخل الحالب تزيد الألم!).',
      'ممنوع تماماً ترويح مريض مغص كلوي ومعه سخونية أو رعشة (Obstructed Infected Kidney = طوارئ مسالك قاتلة!).',
    ],
    disposition: 'خروج للحصوة البسيطة (< 10mm) بعد سكون الألم والكلى طبيعية؛ حجز عاجل مع سخونية، كلية وحيدة، AKI، أو ألم مقاوم.',
    patientAdvice: [
      'اشرب ماءً معتدلاً وصفي البول لملاحظة نزول الحصوة، وتابع بعيادة المسالك مع السونار أو CT KUB.',
    ],
    redFlags: ['حمى أو رعشة مع ألم الكلية (Urosepsis — دعامة فورية!)', 'انقطاع البول أو كلية وحيدة', 'ألم أو قيء لا يهدأ بالمسكنات'],
    evidenceSource: 'EAU / AUA Urolithiasis',
  },

  // --- باطنة وقلب وغدد (rx-21 .. rx-27) ---
  {
    id: 'rx-21',
    title: 'نوبة النقرس الحادة (Acute Gout Flare — اختر دواءً واحداً فقط!)',
    category: 'باطنة وقلب وغدد',
    rotation: 'internal',
    setting: 'clinic',
    complaint: 'تورم واحمرار وسخونة وألم مبرح مفاجئ بإبهام القدم أو الركبة (بعد استبعاد Septic Arthritis!)',
    prescription: [
      {
        drug: 'الخيار 1 (خلال أول 36 ساعة بدون قصور كلوي شديد): Colchicine 0.5mg',
        dose: 'قرصان (1mg) فوراً ثم قرص (0.5mg) بعد ساعة واحدة (حد أقصى 1.5mg اليوم الأول، ثم 0.5mg كل 12س حتى الهدوء)',
        duration: '3–5 أيام',
        role: 'first_line',
      },
      {
        drug: 'الخيار 2 (بديل — كلى ومعدة سليمتين): Naproxen 500mg أو Cataflam 50mg',
        dose: 'Naproxen 500mg كل 12 ساعة أو Cataflam 50mg كل 8–12 ساعة بعد الأكل (مع PPI)',
        duration: '5–7 أيام',
        role: 'alternative',
      },
      {
        drug: 'الخيار 3 (الأكثر أماناً لمرضى الكلى أو القرحة!): Solupred / Prednisolone 30–40mg',
        dose: '30–40mg صباحاً بعد الفطار مرة واحدة يومياً',
        duration: '5 أيام',
        role: 'alternative',
      },
    ],
    alternatives: [
      'مهم جداً: اختر خياراً واحداً فقط من الخيارات الثلاثة أعلاه حسب الكلى والمعدة (ولا تجمع أبداً NSAID مع Prednisolone!).',
    ],
    neverDo: [
      'ممنوع تماماً بدء Zyloric (Allopurinol) أو إيقافه لو كان المريض يأخذه بالفعل أثناء النوبة الحادة!',
      'ممنوع جمع Cataflam + Solupred معاً (خطر نزيف معدة حاد!).',
    ],
    disposition: 'علاج منزلي مع كمادات ثلج وراحة المفصل؛ بزل مفصل طارئ فوراً لو سخونية عالية أو اشتباه Septic Arthritis.',
    patientAdvice: [
      'ارفع القدم وضع كمادات ثلج وأكثر من شرب الماء؛ يُبدأ Zyloric فقط بعد هدوء النوبة بـ 2–4 أسابيع.',
    ],
    redFlags: ['حمى عالية ورعشة وعدم قدرة مطلقة على تحريك المفصل (Septic Arthritis)', 'إسهال شديد مع Colchicine (أوقفه فوراً!)'],
    evidenceSource: 'ACR / EULAR Gout',
  },
  {
    id: 'rx-22',
    title: 'الوقاية المزمنة من النقرس وفرط اليوريك (Chronic Gout — ULT)',
    category: 'باطنة وقلب وغدد',
    rotation: 'internal',
    setting: 'clinic',
    complaint: 'نوبات نقرس متكررة (≥ مرتين/سنة) أو حصوات يوريك أو Tophi — تُبدأ فقط بعد هدوء النوبة الحادة',
    prescription: [
      {
        drug: 'Zyloric / No-Uric 100mg ثم 300mg (Allopurinol)',
        dose: 'ابدأ 100mg يومياً (50mg لو CKD) وارفعها تدريجياً كل 2–4 أسابيع حتى يصل Serum Uric Acid < 6 mg/dL',
        duration: 'مستمر',
        role: 'first_line',
      },
      {
        drug: 'Colchicine 0.5mg (وقاية إلزامية عند بدء خافض اليوريك)',
        dose: 'قرص 0.5mg مرة واحدة يومياً لمنع استثارة نوبات جديدة أثناء التعديل',
        duration: 'أول 3–6 شهور',
        role: 'adjunct',
      },
    ],
    alternatives: [
      'عند عدم تحمل Allopurinol أو قصور كلوي: Febuxostat (Feburic / Donifoxate 40–80mg يومياً — بحذر في مرضى القلب).',
    ],
    neverDo: [
      'ممنوع البدء بـ Allopurinol 300mg مباشرةً (ابدأ 100mg تدريجياً لمنع الطفح الجلدي القاتل DRESS/SJS واستثارة النوبات).',
    ],
    disposition: 'متابعة عيادة باطنة/روماتيزم مع تحليل Uric Acid وكلى كل 4 أسابيع حتى بلوغ الهدف (< 6 mg/dL).',
    patientAdvice: [
      'لا توقف Zyloric لو جاءت نوبة حادة لاحقاً! قلل اللحوم الحمراء والكبدة والمشروبات المحلاة بالفركتوز.',
    ],
    redFlags: ['ظهور أي طفح جلدي أو تقرحات فم بعد بدء Zyloric ← أوقفه فوراً وتوجه للطوارئ!'],
    evidenceSource: 'ACR Gout',
  },
  {
    id: 'rx-23',
    title: 'ارتفاع الضغط المستقر بدون إصابة أعضاء (Hypertensive Urgency)',
    category: 'طوارئ وإنعاش',
    rotation: 'emergency',
    setting: 'er',
    complaint: 'ضغط ≥ 180/110 بصداع خفيف أو بدون أعراض، بعد استبعاد إصابة الأعضاء المستهدفة (لا ألم صدر، لا نهجان، لا ضعف عصبي، لا حمل)',
    prescription: [
      {
        drug: 'الخطوة الأولى: راحة في غرفة هادئة 30 دقيقة + إعادة قياس الضغط + استعادة دواء المريض المعتاد',
        dose: 'أكثر من 30% ينخفض ضغطهم بالراحة واستعادة القرص المنسي فقط!',
        duration: 'فوري (30 دقيقة)',
        role: 'er_stat',
      },
      {
        drug: 'Amlodipine (Norvasc / Alkapress 5–10mg PO) أو Captopril (Capoten 25mg PO بلعاً)',
        dose: 'قرص واحد بالبلع الفموي (تجنب Capoten في الحامل أو القصور الكلوي الحاد/فرط K+)',
        duration: 'خفض تدريجي 24–48س',
        role: 'first_line',
      },
    ],
    alternatives: [
      'لو المريضة حامل وضغطها ≥ 160/110: انظر بروتوكول تسمم الحمل الشديد (rx-73) فوراً!',
      'لو وُجدت إصابة أعضاء مستهدفة (Hypertensive Emergency): حجز ICU وخفض تدريجي 15–25% بأدوية وريدية.',
    ],
    neverDo: [
      'ممنوع تماماً كبسولة Epilat (Nifedipine) تحت اللسان أو حتى Nifedipine سريع المفعول في الضغط المستقر غير الحملي (يسبب جلطات مخ وقلب من الهبوط المفاجئ)!',
      'ممنوع محاولة تنزيل الضغط إلى 120/80 داخل الاستقبال — الهدف خفض هادئ خلال 24–48 ساعة!',
    ],
    disposition: 'خروج بعد استقرار القراءة بدون أعراض مع ضبط دواء الضغط المزمن ومتابعة عيادة خلال 48–72 ساعة.',
    patientAdvice: [
      'انتظم على دواء الضغط يومياً ولا توقفه عند تحسن القراءة؛ قلل الملح والمخللات.',
    ],
    redFlags: ['ألم صدر أو نهجان (ACS / Pulmonary Edema)', 'صداع عنيف أو زغللة أو ضعف نصف الجسم (Stroke)', 'حمل ≥ 20 أسبوعاً (Preeclampsia)'],
    evidenceSource: 'ESC / ACC Hypertension',
  },
  {
    id: 'rx-24',
    title: 'روشتة الخروج بعد جلطة القلب والدعامات (Post-ACS / PCI Discharge)',
    category: 'باطنة وقلب وغدد',
    rotation: 'internal',
    setting: 'clinic',
    complaint: 'مريض خرج من العناية بعد قسطرة قلبية ودعامة دوائية (DES) للوقاية الثانوية',
    prescription: [
      {
        drug: 'Aspocid 75mg أو Jusprin 81mg (Aspirin)',
        dose: 'قرص مرة واحدة يومياً بعد الغداء',
        duration: 'مدى الحياة',
        role: 'first_line',
      },
      {
        drug: 'Brilique 90mg (Ticagrelor) أو Plavix 75mg (Clopidogrel)',
        dose: 'Brilique كل 12 ساعة (مفضّل بعد ACS) أو Plavix 75mg يومياً',
        duration: '12 شهراً إلزامي',
        role: 'first_line',
      },
      {
        drug: 'Ator / Lipitor 40–80mg + Concor 2.5–5mg (Bisoprolol) + Tritace / Capoten (ACEi)',
        dose: 'Ator مساءً (High-intensity Statin) + Concor و ACEi حسب النبض والضغط',
        duration: 'مستمر',
        role: 'first_line',
      },
      {
        drug: 'Controloc 40mg (Pantoprazole — لحماية المعدة مع DAPT)',
        dose: 'قرص قبل الفطار بـ 30 دقيقة (ممنوع Omeprazole مع Plavix!)',
        duration: 'طوال فترة DAPT',
        role: 'adjunct',
      },
    ],
    alternatives: [
      'مرضى Dinitra 5mg تحت اللسان عند الطوارئ فقط (مع تحذير منع Viagra/Cialis تماماً!).',
    ],
    neverDo: [
      'ممنوع تماماً إيقاف Plavix أو Brilique قبل 12 شهراً (يسبب جلطة فورية قاتلة داخل الدعامة Stent Thrombosis!).',
      'ممنوع Omeprazole / Esomeprazole مع Clopidogrel (Plavix) — استخدم Pantoprazole (Controloc)!',
      'ممنوع NSAIDs (Voltaren / Cataflam / Brufen) بعد جلطة القلب.',
    ],
    disposition: 'متابعة دورية بعيادة القلب وإعادة تحليل الدهون (هدف LDL < 55 mg/dL) بعد 4–8 أسابيع.',
    patientAdvice: [
      'التوقف عن التدخين تماماً، عدم إيقاف مسيّلات الدعامة أبداً بدون استشاري القلب، وحمل كارت الدعامة.',
    ],
    redFlags: ['رجوع ألم الصدر > 15 دقيقة', 'نزيف هضمي أو براز أسود (Melena)', 'نهجان شديد وتورم ساقين'],
    evidenceSource: 'ESC ACS 2023 / AHA',
  },
  {
    id: 'rx-25',
    title: 'أنيميا نقص الحديد للبالغين والحوامل (Iron Deficiency Anemia — IDA)',
    category: 'باطنة وقلب وغدد',
    rotation: 'internal',
    setting: 'clinic',
    complaint: 'إجهاد وشحوب مع Microcytic Hypochromic Anemia (MCV < 80) و Ferritin منخفض — مع ضرورة تحديد السبب!',
    prescription: [
      {
        drug: 'Ferose / Haemojet / Ferrotron / Ferrous Sulfate (60–100mg حديد عنصري)',
        dose: 'قرص واحد مرة يومياً أو **يوماً بعد يوم** (الجرعة المتقطعة ترفع الامتصاص وتقلل المغص والإمساك للنصف!)',
        duration: '3 شهور بعد تصحيح Hb',
        role: 'first_line',
        egpNote: 'تحسن Hb المتوقع: ~1–2 g/dL كل 3–4 أسابيع؛ استمر 3 شهور إضافية لملء مخزون Ferritin',
      },
      {
        drug: 'بديل وريدي (عدم تحمل الفموي / سوء امتصاص / حمل متأخر بـ Hb < 9): Sacrofer (Iron Sucrose) أو Ferinject',
        dose: 'يُحسب عجز الحديد بمعادلة Ganzoni ويُعطى بالتنقيط في Saline بالمستشفى تحت مراقبة الحساسية',
        duration: 'حسب العجز المحسوب',
        role: 'alternative',
      },
    ],
    alternatives: [
      'دواعي نقل الدم (PRBCs): فقط لو Hb < 7 g/dL (أو < 8 في مرضى القلب أو نزيف نشط غير مستقر).',
    ],
    neverDo: [
      'لا تصف الحديد بجرعات ضخمة 3 مرات يومياً (ترفع Hepcidin فتمنع الامتصاص وتسبب إمساكاً وغثياناً!).',
      'لا تعالج أنيميا نقص حديد في رجل بالغ أو سيدة بعد انقطاع الطمث بالحديد فقط دون طلب منظار هضمي لاستبعاد نزيف صامت/ورم!',
    ],
    disposition: 'متابعة CBC بعد 4 أسابيع للتأكد من ارتفاع الهيموجلوبين؛ حجز لنقل دم لو Hb < 7 أو عدم استقرار.',
    patientAdvice: [
      'تناول الحديد مع عصير برتقال/ليمون؛ افصله عن الشاي والقهوة والألبان والكالسيوم وأقراص المعدة بساعتين على الأقل.',
      'تلوّن البراز باللون الداكن طبيعي تماماً مع أقراص الحديد.',
    ],
    redFlags: ['براز زفتي أسود (Melena) أو نزيف شرجي/رحمي غزير', 'نهجان مع أقل مجهود أو ألم صدر', 'عدم ارتفاع Hb بعد 4 أسابيع من الالتزام'],
    evidenceSource: 'AGA 2024 / BSH IDA',
  },
  {
    id: 'rx-26',
    title: 'طوارئ هبوط السكر الحاد للبالغين والأطفال (Acute Hypoglycemia)',
    category: 'طوارئ وإنعاش',
    rotation: 'emergency',
    setting: 'er',
    complaint: 'عرق بارد، رعشة، خفقان، تشوش وعي أو غيبوبة مع RBS < 70 mg/dL (أو < 54 خطر)',
    prescription: [
      {
        drug: 'مريض واعٍ ويبلع: قاعدة 15–15',
        dose: '15–20 جم سكر سريع (نصف كوب عصير محلى أو 3 ملاعق سكر) ← أعد قياس RBS بعد 15 دقيقة ثم وجبة نشوية',
        duration: 'فوري STAT',
        role: 'first_line',
      },
      {
        drug: 'بالغ فاقد الوعي: Dextrose 25% (100ml) أو Dextrose 10% (250ml) أو D50% (50ml) IV',
        dose: '25 جم جلوكوز وريدي فوري (D10% و D25% متوفران بالاستقبال الحكومي المصري!) + أعد RBS بعد 15 د',
        duration: 'طوارئ STAT',
        role: 'er_stat',
      },
      {
        drug: 'طفل فاقد الوعي: Dextrose 10% فقط (D10W)',
        dose: '2 ml/kg وريدي ببطء (= 0.2 g/kg) ← أعد RBS بعد 15 دقيقة (مثلاً 10 كجم = 20 سم D10%)',
        duration: 'طوارئ STAT',
        role: 'er_stat',
      },
      {
        drug: 'Thiamine 100mg IV (في سوء التغذية الشديد أو الكحوليين قبل الجلوكوز) · أو Glucagon 1mg IM لو مفيش كانيولا',
        dose: 'يمنع اعتلال فيرنيك الدماغي (Wernicke Encephalopathy)',
        duration: 'جرعة STAT',
        role: 'adjunct',
      },
    ],
    alternatives: [
      'في هبوط السكر الناتج عن السلفونيل يوريا (Amaryl / Diamicron / Daonil): حجز 24 ساعة + تسريب D10% (و Octreotide 50mcg SC للهبوط المقاوم).',
    ],
    neverDo: [
      'ممنوع تماماً إعطاء Dextrose 50% مباشرةً للأطفال الصغار (يسبب نخراً وريدياً واضطراب أسمولية)!',
      'ممنوع ترويح مريض السلفونيل يوريا (Amaryl / Diamicron / Daonil) أو الإنسولين طويل المفعول بمجرد إفاقته (ينتكس الهبوط بعد ساعات في البيت!).',
    ],
    disposition: 'حجز 24 ساعة لمستخدمي Amaryl/السلفونيل يوريا أو القصور الكلوي أو تكرار الهبوط؛ خروج بعد استقرار RBS وأكل وجبة لو السبب إنسولين قصير.',
    patientAdvice: [
      'احمل دائماً سكر أو عصير معك وراجع طبيبك لتخفيض جرعة دواء السكر المسببة للهبوط.',
    ],
    redFlags: ['عدم عودة الوعي رغم ارتفاع السكر > 100 (استبعد Stroke / تسمم)', 'تكرار الهبوط خلال ساعات'],
    evidenceSource: 'ADA / NICE Hypoglycemia',
  },
  {
    id: 'rx-27',
    title: 'قصور الغدة الدرقية الأولي (Primary Hypothyroidism)',
    category: 'باطنة وقلب وغدد',
    rotation: 'internal',
    setting: 'clinic',
    complaint: 'خمول، زيادة وزن، برودة، إمساك، وجفاف جلد مع ارتفاع TSH وانخفاض Free T4',
    prescription: [
      {
        drug: 'Eltroxin / Euthyrox (Levothyroxine)',
        dose: 'شاب سليم: 1.6 mcg/kg/day (عادة 50–100mcg صباحاً) · كبار السن > 60 سنة أو مرضى قلب: ابدأ 25mcg فقط وارفع تدريجياً!',
        duration: 'مستمر مدى الحياة',
        role: 'first_line',
        egpNote: 'قرص صباحاً على معدة فارغة بالماء فقط قبل الفطار بـ 30–60 دقيقة',
      },
    ],
    alternatives: [
      'الحامل المصابة بقصور غدة: تُرفع جرعة Levothyroxine فوراً بـ ~25–30% عند إيجابية الحمل وتُتابع TSH كل 4 أسابيع (هدف < 2.5 بالثلث الأول)!',
    ],
    neverDo: [
      'ممنوع البدء بجرعة كاملة 100mcg في مريض قلب أو مسن > 60 سنة (يُحفّز ذبحة صدرية أو جلطة قلب!).',
      'ممنوع إيقاف Eltroxin أثناء الحمل (خطير جداً على نمو مخ الجنين!).',
    ],
    disposition: 'متابعة عيادة وإعادة TSH بعد 6–8 أسابيع من كل تعديل جرعة؛ حجز ICU لو اشتباه Myxedema Coma (برودة + غيبوبة).',
    patientAdvice: [
      'افصل Eltroxin عن أقراص الحديد والكالسيوم و Controloc بـ 4 ساعات على الأقل.',
    ],
    redFlags: ['ألم صدر أو خفقان بعد بدء الدواء', 'انخفاض حرارة شديد وتشوش وعي (Myxedema Coma)'],
    evidenceSource: 'ATA Hypothyroidism',
  },

  // --- نساء وتوليد (rx-28) ---
  {
    id: 'rx-28',
    title: 'ارتفاع الضغط المزمن والحملي المستقر (Gestational / Chronic HTN in Pregnancy)',
    category: 'نساء وتوليد',
    rotation: 'obgyn',
    setting: 'clinic',
    complaint: 'ضغط 140/90 – 159/109 في حامل بدون أعراض خطورة وبدون زلال/خلل تحاليل HELLP (هدف BP < 140/90)',
    prescription: [
      {
        drug: 'Aldomet 250mg (Methyldopa — الأشهر والأكثر توفراً بمصر)',
        dose: 'قرص 250mg كل 8–12 ساعة (تُرفع تدريجياً حتى 2–3 جم/يوم مقسمة)',
        duration: 'طوال الحمل',
        role: 'first_line',
      },
      {
        drug: 'Epilat Retard 20mg (Nifedipine Extended-Release) — أو Labetalol',
        dose: 'Epilat Retard قرص كل 12 ساعة (أقصى 120mg/يوم) إذا لم ينضبط الضغط',
        duration: 'طوال الحمل',
        role: 'alternative',
      },
      {
        drug: 'Aspocid 75–150mg (وقاية تسمم الحمل للحوامل عاليات الخطورة)',
        dose: 'قرص مساءً بدءاً من الأسبوع 12 حتى الأسبوع 36–الولادة',
        duration: 'أسبوع 12 ← الولادة',
        role: 'adjunct',
      },
    ],
    alternatives: [
      'عند وصول الضغط ≥ 160/110 أو ظهور صداع/زغللة: حجز فوري وبروتوكول Severe Preeclampsia (rx-73)!',
    ],
    neverDo: [
      'ممنوع تماماً ACE inhibitors (Capoten / Tritace / Ezapril) و ARBs (Tareg / Atacand) و Atenolol في الحمل (تشوهات وفشل كلوي للجنين)!',
    ],
    disposition: 'متابعة أسبوعية لضغط الدم وزلال البول ونمو الجنين مع تحاليل CBC/ALT/AST/Creatinine.',
    patientAdvice: [
      'قيسي الضغط بانتظام وتوجهي للاستقبال فوراً لو وصل 160/110 أو ظهر صداع شديد أو زغللة أو ألم أعلى البطن.',
    ],
    redFlags: ['BP ≥ 160/110', 'صداع شديد لا يستجيب لـ Paracetamol أو ومضات ضوء', 'ألم أعلى البطن أو نقص حركة الجنين'],
    evidenceSource: 'ACOG / NICE Pregnancy HTN',
  },

  // --- أطفال وحديثي الولادة (rx-29 .. rx-34) ---
  {
    id: 'rx-29',
    title: 'النزلة المعوية في الأطفال وبروتوكول الإماهة (Pediatric GE — WHO Plans A/B)',
    category: 'أطفال وحديثي الولادة',
    rotation: 'pediatrics',
    setting: 'both',
    complaint: 'طفل بإسهال مائي (مثال لوزن 10 كجم) بدون جفاف أو بجفاف خفيف–متوسط بدون صدمة',
    prescription: [
      {
        drug: 'Rehydran / Lohidran (ORS منخفض الأسمولية — كيس على 200ml ماء)',
        dose: 'Plan A: 50–100ml بعد كل إسهال (< سنتين) أو 100–200ml (≥ سنتين) · Plan B (متوسط): 75 ml/kg خلال 4 ساعات (= 750ml لوزن 10 كجم)',
        duration: 'حتى توقف الإسهال',
        role: 'first_line',
      },
      {
        drug: 'Sulfozinc / Zinc Origin شراب (Zinc 20mg/5ml)',
        dose: '10mg (2.5ml) يومياً لعمر < 6 شهور · 20mg (5ml) يومياً لعمر ≥ 6 شهور',
        duration: '10–14 يوماً كاملة',
        role: 'first_line',
      },
      {
        drug: 'Danset شراب 4mg/5ml (Ondansetron — فقط للقيء الذي يعوق الشرب لعمر ≥ 6 شهور)',
        dose: '0.15 mg/kg جرعة واحدة (لوزن 10 كجم = 1.5mg = ~2ml) وانتظر 20 د قبل بدء ORS',
        duration: 'جرعة واحدة عند اللزوم',
        role: 'adjunct',
      },
    ],
    alternatives: [
      'جفاف شديد/صدمة (Plan C): حجز فوري وبولس Ringer Lactate / 0.9% NaCl 20 ml/kg.',
    ],
    neverDo: [
      'ممنوع تماماً Primperan (Metoclopramide) في الأطفال (يسبب Acute Dystonia!) وممنوع Imodium!',
      'ممنوع صرف Antinal أو Flagyl أو مضادات حيوية روتينياً في الإسهال المائي الفيروسي!',
      'ممنوع Ibuprofen (Brufen) أو Voltaren في طفل لديه جفاف أو قيء (خطر فشل كلوي حاد AKI!).',
    ],
    disposition: 'خروج في Plan A أو بعد نجاح Plan B؛ حجز فوري في الجفاف الشديد، فشل الإماهة الفموية، أو عمر < 3 شهور.',
    patientAdvice: [
      'استمري في الرضاعة الطبيعية والغذاء المعتاد؛ أعطي ORS برشفات صغيرة متكررة بالسرنجة أو الملعقة.',
    ],
    redFlags: ['خمول شديد وصعوبة إيقاظ أو بكاء بدون دموع', 'دم في البراز أو سخونية عالية مستمرة', 'عدم التبول لأكثر من 6–8 ساعات أو قيء أخضر صفراوي'],
    evidenceSource: 'WHO / ESPGHAN GE',
  },
  {
    id: 'rx-30',
    title: 'خافض الحرارة الآمن في الأطفال (Pediatric Fever Dosing by Weight)',
    category: 'أطفال وحديثي الولادة',
    rotation: 'pediatrics',
    setting: 'clinic',
    complaint: 'ارتفاع حرارة ≥ 38°م يسبب إجهاداً أو ألماً للطفل (عالج انزعاج الطفل وليس الرقم فقط!)',
    prescription: [
      {
        drug: 'Cetal شراب 250mg/5ml (أو Cetal نقط 100mg/ml للرضع · أو Paramol 120mg/5ml)',
        dose: '15 mg/kg/dose كل 4–6 ساعات (مثال 10 كجم = 150mg = **3ml من Cetal 250mg/5ml** أو **1.5ml نقط** أو **6.25ml من 120mg/5ml**)',
        duration: 'عند اللزوم',
        role: 'first_line',
        egpNote: 'انتبه للتركيز! Cetal شراب 250mg/5ml يساوي ضعف تركيز Paramol 120mg/5ml!',
      },
      {
        drug: 'Brufen شراب 100mg/5ml (فقط لعمر ≥ 6 شهور وبشرط غياب الجفاف والجديري والربو الشديد!)',
        dose: '10 mg/kg/dose كل 6–8 ساعات بعد الأكل (مثال 10 كجم = 100mg = **5ml**)',
        duration: 'عند اللزوم',
        role: 'alternative',
      },
    ],
    alternatives: [
      'الرضع < 6 شهور أو حالات الجفاف أو الجديري المائي: Paracetamol فقط (ممنوع Brufen تماماً!).',
    ],
    neverDo: [
      'ممنوع تماماً لبوس أو حقن Diclofenac (Voltaren / Declophen) لخفض حرارة الأطفال (< سنة قاتل، ومرفوض روتينياً)!',
      'ممنوع الأسبرين للأطفال (< 16 سنة: Reye Syndrome) وممنوع Brufen تحت 6 شهور أو مع الجفاف أو الجديري المائي (Varicella)!',
      'ممنوع كمادات الثلج أو الكحول (ماء فاتر من الحنفية فقط).',
    ],
    disposition: 'أي رضيع عمره < 3 شهور (وخاصة ≤ 28 يوماً) وحرارته ≥ 38°م = طوارئ حجز وفحوصات Sepsis فوراً!',
    patientAdvice: [
      'احسبي الجرعة بالوزن وبالسرنجة المدرجة وليس بالملعقة؛ الهدف راحة الطفل وليس هبوط الحرارة لـ 37 بالضبط.',
    ],
    redFlags: ['عمر الطفل < 3 شهور وحرارة ≥ 38°م (طوارئ فوراً!)', 'طفح نزفي لا يختفي بالضغط (Petechiae)', 'خمول، تشنج، تيبس رقبة، أو صعوبة تنفس'],
    evidenceSource: 'AAP / NICE Fever <5y',
  },
  {
    id: 'rx-31',
    title: 'الخناق الحنجري الفيروسي — الكروب في الأطفال (Pediatric Croup)',
    category: 'أطفال وحديثي الولادة',
    rotation: 'pediatrics',
    setting: 'er',
    complaint: 'طفل 6 شهور – 5 سنوات بكحة نباحية (Barking Cough) وبحة صوت و Stridor (مثال لوزن 12 كجم)',
    prescription: [
      {
        drug: 'Epidron / Dexamethasone أمبول 8mg/2ml (= 4 mg/ml)',
        dose: '**0.6 mg/kg جرعة واحدة فموية** (أقصى 10–16mg) — مثال 12 كجم = **7.2mg = 1.8 سم** من أمبول 8mg/2ml فموياً مع عصير (أو IM عند القيء)',
        duration: 'جرعة واحدة فقط',
        role: 'first_line',
        egpNote: 'الديكساميثازون هو حجر الأساس لكل درجات الكروب (خفيف، متوسط، شديد)!',
      },
      {
        drug: 'فقط مع Stridor أثناء الراحة: L-Epinephrine 1:1000 (1mg/ml) نيبولايزر بالأكسجين',
        dose: '**0.5 ml/kg (بحد أقصى 5 ml)** بجهاز النيبولايزر (مثال 12 كجم = **5 ml** مسقّف) + مراقبة إلزامية 2–4 ساعات',
        duration: 'طوارئ بالاستقبال',
        role: 'er_stat',
        egpNote: 'راجع ملصق الأمبول في مصر: 1mg/ml وليس أمبول النيل 0.25mg/ml!',
      },
    ],
    alternatives: [
      'بديل الديكساميثازون لو قيء شديد وبدون حقن: Pulmicort (Budesonide) 2mg نيبولايزر جرعة واحدة.',
    ],
    neverDo: [
      'ممنوع استخدام Solu-Cortef (Hydrocortisone) بجرعة 0.6 mg/kg كبديل لـ Dexamethasone (أضعف بـ 25 مرة!).',
      'ممنوع تماماً حقن جرعة النيبولايزر (5 ml Epinephrine) عضلياً أو وريدياً!',
      'ممنوع فحص الحلق قسرياً بخافض اللسان أو فصل الطفل عن أمه (يثير البكاء ويسد مجرى الهواء!).',
    ],
    disposition: 'خروج بعد Dexamethasone في الخفيف؛ بعد جلسة Epinephrine إلزامي مراقبة 2–4 ساعات بالاستقبال للتأكد من عدم ارتداد الـ Stridor.',
    patientAdvice: [
      'أبقي الطفل هادئاً في حضنك — البكاء يضيّق الحنجرة؛ لو ظهر صوت صفير أثناء الهدوء أو سحب ضلوع توجهي للطوارئ فوراً.',
    ],
    redFlags: ['Stridor مسموع والطفل ساكن أو سحب ضلوع شديد', 'زرقة أو SpO2 < 92%', 'سيلان لعاب وعدم قدرة على البلع ووضعية Tripod (Epiglottitis!)'],
    evidenceSource: 'AAP / CPS Croup',
  },
  {
    id: 'rx-32',
    title: 'التهاب الشعيبات الهوائية الفيروسي في الرضّع (Acute Bronchiolitis — RSV)',
    category: 'أطفال وحديثي الولادة',
    rotation: 'pediatrics',
    setting: 'both',
    complaint: 'رضيع < سنتين بأول نوبة رشح يتبعها نهجان و Wheezing وكراكلز ناعمة (غالباً RSV في الشتاء)',
    prescription: [
      {
        drug: 'Normal Saline نقط وتشفيط لطيف للأنف',
        dose: 'قبل كل رضعة وقبل النوم (أهم تدخل يحسّن التنفس والرضاعة!)',
        duration: 'يومي حتى التحسن',
        role: 'first_line',
      },
      {
        drug: 'بالاستقبال/القسم: أكسجين رطب (فقط لو SpO2 < 90–92%) + رضاعة صغيرة متكررة / محاليل متعادلة',
        dose: 'الحفاظ على SpO2 ≥ 90–92% ومنع الجفاف',
        duration: 'أثناء الحجز',
        role: 'er_stat',
      },
    ],
    alternatives: [
      'لو استمر التدهور التنفسي بالمستشفى: HFNC (High-Flow Nasal Cannula) أو CPAP في العناية.',
    ],
    neverDo: [
      'ممنوع صرف Farcolin (Salbutamol) أو كورتيزون (Dexamethasone/Predsol) أو مضادات حيوية روتينياً في التهاب الشعيبات الفيروسي — غير فعالة وتضر الرضيع!',
    ],
    disposition: 'حجز فوري لعمر < 3 شهور (أو مبتسر)، SpO2 < 90–92%، RR > 60 أو سحب ضلوع شديد/Apnea، أو رضاعة < 50% من المعتاد.',
    patientAdvice: [
      'الأعراض تبلغ ذروتها اليوم 3–5 ثم تتحسن تدريجياً خلال أسبوعين؛ نظّفي الأنف بالملح ورضّعي كميات صغيرة متكررة.',
    ],
    redFlags: ['توقف نفس (Apnea) أو زرقة', 'نهجان شديد RR > 60 أو سحب ضلوع واضح', 'رفض الرضاعة أو جفاف الحفاضات > 6 ساعات'],
    evidenceSource: 'AAP / NICE Bronchiolitis',
  },
  {
    id: 'rx-33',
    title: 'الديدان الدبوسية في الأطفال والأسرة (Enterobius / Pinworms)',
    category: 'أطفال وحديثي الولادة',
    rotation: 'pediatrics',
    setting: 'clinic',
    complaint: 'حكة شرجية شديدة ليلاً وأرق، مع رؤية ديدان بيضاء دقيقة كالفتلة حول الشرج',
    prescription: [
      {
        drug: 'Fluvermal شراب أو أقراص 100mg (Flubendazole) — أو Alzental 400mg (> سنتين)',
        dose: 'Fluvermal 5ml (100mg) جرعة واحدة فموية **لجميع أفراد الأسرة في نفس اليوم وتُكرر بعد 14 يوماً بالضبط!**',
        duration: 'جرعة يوم 1 + إعادة يوم 14',
        role: 'first_line',
        egpNote: 'جرعة Fluvermal 100mg موحّدة للأطفال (> سنة) والبالغين!',
      },
    ],
    alternatives: [
      'للحامل أو الرضيع < سنة: الإجراءات الصحية المشددة (غسل وملاءات وأظافر) أو Pyrantel Pamoate تحت إشراف.',
    ],
    neverDo: [
      'علاج الطفل وحده بدون باقي أفراد الأسرة أو نسيان جرعة اليوم 14 يؤدي لعودة العدوى بنسبة شبه مؤكدة!',
    ],
    disposition: 'علاج منزلي بسيط؛ لا داعي لتحليل براز متكرر (البيض يوضع خارج الشرج وليس داخل البراز!).',
    patientAdvice: [
      'استحمام صباحي لإزالة البيض، قص الأظافر، وغسل الملابس الداخلية والملاءات بماء ساخن في يوم الجرعة.',
    ],
    redFlags: ['ألم بطن حاد شديد أو قيء مستمر أو فقر دم (ابحث عن سبب آخر)'],
    evidenceSource: 'CDC / AAP Red Book',
  },
  {
    id: 'rx-34',
    title: 'القُلاع الفموي الفطري في الرضّع (Oral Thrush / Candidiasis)',
    category: 'أطفال وحديثي الولادة',
    rotation: 'pediatrics',
    setting: 'clinic',
    complaint: 'بقع بيضاء متماسكة على اللسان وباطن الخد لا تنمسح بسهولة بقطنة مبللة (وتترك سطحاً أحمر عند الكشط)',
    prescription: [
      {
        drug: 'Mycostatin / Fungistatin نقط (Nystatin 100,000 IU/ml) — الآمن من يوم الولادة!',
        dose: '1ml (نصف مل لكل جانب من الفم) بعد الرضاعة 4 مرات يومياً',
        duration: '7–14 يوم (استمر يومين بعد الاختفاء)',
        role: 'first_line',
      },
      {
        drug: 'بديل لعمر ≥ 4 شهور فقط: Daktarin Oral Gel (Miconazole)',
        dose: 'ربع ملعقة صغيرة (1.25ml) تُدهن على الفم بلطف بعد الرضاعة 4 مرات يومياً',
        duration: '7 أيام',
        role: 'alternative',
      },
    ],
    alternatives: [
      'علاج حلمة الأم المرضعة في نفس الوقت بكريم Miconazole / Nystatin بعد كل رضعة لمنع تبادل العدوى (Ping-Pong)!',
    ],
    neverDo: [
      'ممنوع تماماً Daktarin Oral Gel تحت عمر 4 شهور أو في المبتسرين (خطر الاختناق Choking بسبب قوام الجل اللزج!).',
    ],
    disposition: 'علاج منزلي؛ قيّم المناعة لو القُلاع شديد ومتكرر بعد عمر 6 شهور بدون مضاد حيوي.',
    patientAdvice: [
      'اغلي حلمات الببرونات واللهايات يومياً، وعالجي ثدي الأم بالتوازي مع فم الرضيع.',
    ],
    redFlags: ['رفض الرضاعة تماماً والجفاف', 'عدم التحسن خلال أسبوع أو تكرار مستمر > 6 شهور'],
    evidenceSource: 'NICE / AAP',
  },

  // --- طوارئ وجراحة ونساء (rx-35 .. rx-40) ---
  {
    id: 'rx-35',
    title: 'صدمة الحساسية المفرطة vs الارتيكاريا الحادة (Anaphylaxis vs Urticaria)',
    category: 'طوارئ وإنعاش',
    rotation: 'emergency',
    setting: 'er',
    complaint: 'طفح جلدي مفاجئ وحكة؛ مع ضيق تنفس/صفير/تورم شفتين/هبوط ضغط/قيء حاد = Anaphylaxis قاتلة!',
    prescription: [
      {
        drug: 'في Anaphylaxis فوراً: Adrenaline (Epinephrine) 1:1000 (1mg/ml) IM في الفخذ',
        dose: 'بالغين: **0.5 ml (0.5 mg) IM** · أطفال: **0.01 ml/kg IM** (أقصى 0.3 ml) بالعضلة الجانبية للفخذ — تُكرر كل 5–15 د!',
        duration: 'طوارئ فورية STAT',
        role: 'er_stat',
        egpNote: 'افحص ملصق الأمبول: 1mg/ml وليس 0.25mg/ml! + أكسجين + استلقاء ورفع الساقين + بولس Saline 20ml/kg',
      },
      {
        drug: 'في الارتيكاريا الجلدية البسيطة فقط (بدون نفس/ضغط): Telfast 180mg أو Zyrtec 10mg',
        dose: 'قرص يومياً (يمكن رفع الجرعة لـ مرتين يومياً في الحالات الشديدة) + Prednisolone 40mg × 3 أيام للشديدة فقط',
        duration: '5–7 أيام',
        role: 'first_line',
      },
    ],
    alternatives: [
      'داعم ثانٍ بعد الأدرينالين في Anaphylaxis: Farcolin نيبولايزر للصفير، ومضاد هيستامين غير مهدئ للحكة الجلدية.',
    ],
    neverDo: [
      'ممنوع تماماً البدء بأمبول Avil و Dexamethasone قبل الأدرينالين العضلي في صدمة الحساسية (لا يفتحان مجرى الهواء ولا يرفعان الضغط)!',
      'ممنوع حقن Epinephrine 1:1000 وريدياً مباشرة (IV Push)، وممنوع إجلاس المريض فجأة (Empty Ventricle Syndrome)!',
    ],
    disposition: 'في Anaphylaxis: مراقبة إلزامية 4–8 ساعات بالاستقبال (وللمصابين بجرعتين أو ربو: حجز 12–24 ساعة لاحتمال Biphasic Reaction).',
    patientAdvice: [
      'سجّل اسم الدواء أو الطعام المسبب للحساسية في كارت يحمله المريض دائماً وتجنبه مدى الحياة.',
    ],
    redFlags: ['بحة صوت أو Stridor أو تورم اللسان', 'صفير بالصدر أو هبوط ضغط أو دوخة', 'تجدد الأعراض خلال 4–12 ساعة (Biphasic)'],
    evidenceSource: 'WAO / Resuscitation Council UK',
  },
  {
    id: 'rx-36',
    title: 'الخرّاج الجلدي والدمّل الصديدي (Skin Abscess / Boil)',
    category: 'جراحة وعظام وجلدية',
    rotation: 'surgery',
    setting: 'er',
    complaint: 'تورم مؤلم ساخن ومموج (Fluctuant) ممتلئ بالصديد تحت الجلد',
    prescription: [
      {
        drug: 'الإجراء الأساسي: الشق والتصريف الجراحي (Incision & Drainage — I&D)',
        dose: 'تحت تخدير موضعي وتكسير الفواصل الداخلية وغسل بـ Normal Saline وترك الجرح مفتوحاً للتصريف',
        duration: 'إجراء استقبالي أساسي',
        role: 'er_stat',
      },
      {
        drug: 'مضاد حيوي (فقط مع Cellulitis محيط أو سخونية أو سكر/مناعة ضعيفة): Clindamycin 300–450mg أو Augmentin 1g',
        dose: 'Clindamycin كل 8 ساعات (يغطي MRSA!) — أو Augmentin 1g كل 12 ساعة',
        duration: '5–7 أيام',
        role: 'adjunct',
      },
      {
        drug: 'Cetal 500mg أو Brufen 400mg + غيار يومي نظيف',
        dose: 'تسكين للألم + فحص RBS عشوائي لكل مريض بخراريج متكررة!',
        duration: '3–5 أيام',
        role: 'adjunct',
      },
    ],
    alternatives: [
      'بديل مضاد MRSA الفموي (غير حامل/بدون G6PD): Septrin DS (Trimethoprim-Sulfamethoxazole) قرص كل 12 ساعة × 5–7 أيام أو Doxycycline 100mg q12h.',
    ],
    neverDo: [
      'ممنوع الاعتماد على المضاد الحيوي وحده بدون فتح الخرّاج (الصديد المحبوس لا يُشفى بالمضاد!).',
      'ممنوع عصر الخراريج في مثلث الخطر بالوجه (الأنف والشفة العليا — خطر Cavernous Sinus Thrombosis!).',
    ],
    disposition: 'خروج بعد I&D مع غيار ومراجعة بعد 48 ساعة؛ حجز عند سخونية عالية أو سكر غير منضبط أو خراج وجه/عميق.',
    patientAdvice: [
      'حافظ على الغيار اليومي وافحص السكر العشوائي والتراكمي لو الخراريج تتكرر.',
    ],
    redFlags: ['احمرار ينتشر بسرعة أو ألم مبالغ فيه (Necrotizing Fasciitis)', 'سخونية عالية ورعشة', 'خراج بمثلث الخطر بالوجه أو حول الشرج'],
    evidenceSource: 'IDSA SSTI',
  },
  {
    id: 'rx-37',
    title: 'الجروح القطعية وبروتوكول التيتانوس في الاستقبال (Lacerated Wound & Tetanus)',
    category: 'جراحة وعظام وجلدية',
    rotation: 'surgery',
    setting: 'er',
    complaint: 'جرح قطعي باليد أو الوجه أو الساق يحتاج تقييم الأوتار والأعصاب، غسيل، خياطة، ووقاية التيتانوس',
    prescription: [
      {
        drug: 'غسيل غزير بـ Normal Saline + فحص الإحساس والحركة والنبض قبل التخدير!',
        dose: 'أهم خطوة لمنع عدوى الجرح (Betadine حول الجلد فقط وليس داخل الأنسجة المكشوفة!)',
        duration: 'إجراء فوري',
        role: 'er_stat',
      },
      {
        drug: 'تطعيم التيتانوس (TT / Tdap 0.5ml IM) + مصل التيتانوس (TIG 250–500 IU IM)',
        dose: 'جرح نظيف: TT لو > 10 سنوات · جرح ملوث/تراب/مسمار: TT لو > 5 سنوات **+ TIG في عضلة أخرى لو أقل من 3 جرعات سابقة أو تاريخ غير معروف!**',
        duration: 'جرعة واحدة',
        role: 'first_line',
      },
      {
        drug: 'مضاد حيوي (فقط للجروح الملوثة بشدة أو العضّات أو اليد/القدم/السكر): Augmentin 1g',
        dose: 'قرص 1g كل 12 ساعة (الاختيار الذهبي لعضّات الحيوانات والبشر!)',
        duration: '5 أيام',
        role: 'adjunct',
      },
    ],
    alternatives: [
      'مواعيد فك الغرز التقريبية: الوجه 4–5 أيام، فروة الرأس 7–10 أيام، الجذع والأطراف 10–12 يوماً، المفاصل/الظهر 14 يوماً.',
    ],
    neverDo: [
      'ممنوع خياطة جروح العضّات الملوثة أو الجروح المتسخة المتأخرة (> 12–24 ساعة) إغلاقاً محكماً!',
      'ممنوع استخدام مخدر بأدرينالين بدون تقييم التروية، وممنوع إغفال فحص الأوتار والأعصاب قبل التخدير.',
    ],
    disposition: 'خروج مع تعليمات الجفاف وموعد فك الغرز؛ تحويل جراحة يد/تجميل عند قطع وتر أو عصب أو جرح عميق بالوجه.',
    patientAdvice: [
      'حافظ على الجرح جافاً ونظيفاً أول 48 ساعة، وراجع الاستقبال فوراً لو ظهر صديد أو سخونية.',
    ],
    redFlags: ['فقدان إحساس أو حركة بالأصابع (قطع عصب/وتر)', 'ألم نابض واحمرار وصديد بعد 48–72 ساعة', 'تورم مفاجئ أو نزيف مستمر'],
    evidenceSource: 'CDC Tetanus / ATLS',
  },
  {
    id: 'rx-38',
    title: 'ألم أسفل الظهر الحاد والتواء الكاحل البسيط (Acute Low Back Pain & Ankle Sprain)',
    category: 'جراحة وعظام وجلدية',
    rotation: 'surgery',
    setting: 'clinic',
    complaint: 'شد عضلي حاد بأسفل الظهر أو التواء كاحل بسيط بدون تنميل سرجي أو كسر (مع تطبيق Ottawa Ankle Rules!)',
    prescription: [
      {
        drug: 'Brufen 400mg أو Cataflam 50mg (أو Naproxen 500mg — لو الكلى والمعدة والضغط سليمة)',
        dose: 'قرص بعد الأكل كل 8–12 ساعة مع Controloc لو فيه عوامل خطورة للمعدة',
        duration: '5 أيام فقط',
        role: 'first_line',
      },
      {
        drug: 'البديل الآمن لمرضى الكلى/الضغط/الحمل: Cetal 1g + كمادات موضعية',
        dose: '1g كل 6–8 ساعات + ثلج أول 48س للكاحل أو دافئ لشد الظهر',
        duration: '5 أيام',
        role: 'alternative',
      },
      {
        drug: 'باسط عضلات لشد الظهر الحاد (اختياري قصير): Multi-Relax 5mg (Cyclobenzaprine) أو Myolgin',
        dose: 'قرص مساءً قبل النوم (يسبب نعاساً — حذّر من القيادة!)',
        duration: '3–5 أيام فقط',
        role: 'adjunct',
      },
    ],
    alternatives: [
      'للكاحل: بروتوكول RICE (راحة، ثلج 15 د، رباط ضاغط، رفع الساق) + أشعة X-ray فوراً لو لم يستطع المشي 4 خطوات أو ألم على العظام الجانبية (Ottawa Rules).',
    ],
    neverDo: [
      'ممنوع الراحة التامة بالسرير لأكثر من يومين في ألم الظهر الحاد (تُبطئ الشفاء!) — الحركة الخفيفة أفضل.',
      'ممنوع ترويح ألم ظهر مصحوب باحتباس بول أو تنميل السرج (Cauda Equina — طوارئ MRI وجراحة مخ وأعصاب فوراً!).',
    ],
    disposition: 'علاج منزلي وعلاج طبيعي عند الاستمرار > أسبوعين؛ MRI عاجل لأي علامة Cauda Equina أو ضعف ساق متصاعد.',
    patientAdvice: [
      'تجنّب حمل الأثقال والانحناء المفاجئ، واستمر في المشي الخفيف يومياً.',
    ],
    redFlags: ['احتباس بول أو سلس أو تنميل منطقة السرج (Cauda Equina Syndrome)', 'ضعف مفاجئ بالقدم (Foot Drop)', 'سخونية أو تاريخ أورام أو سقوط عنيف'],
    evidenceSource: 'ACP Low Back Pain / Ottawa Rules',
  },
  {
    id: 'rx-39',
    title: 'الالتهابات المهبلية الفطرية والبكتيرية والمشعرات (Vaginitis: Candida, BV, Trichomonas)',
    category: 'نساء وتوليد',
    rotation: 'obgyn',
    setting: 'clinic',
    complaint: 'فطرية: إفرازات بيضاء متجبنة وحكة شديدة · بكتيرية (BV): رائحة سمك · Trichomonas: إفراز أصفر/أخضر رغوي',
    prescription: [
      {
        drug: 'الفطريات (غير حامل): Diflucan / Fungican 150mg (Fluconazole) أو Gyno-Canesten (Clotrimazole)',
        dose: 'Fluconazole 150mg كبسولة واحدة فموية — أو Clotrimazole لبوس مهبلي (في الحمل: Clotrimazole موضعي 7 أيام فقط!)',
        duration: 'جرعة واحدة (أو 7 أيام للحامل)',
        role: 'first_line',
      },
      {
        drug: 'الالتهاب البكتيري (BV) أو Trichomonas: Flagyl / Amrizole 500mg (Metronidazole)',
        dose: 'قرص 500mg كل 12 ساعة بعد الأكل (مع علاج الزوج في Trichomonas فقط!)',
        duration: '7 أيام',
        role: 'first_line',
      },
    ],
    alternatives: [
      'في الحمل: Clotrimazole / Miconazole (Gyno-Daktarin) موضعي لمدة 7 أيام للفطريات؛ و Metronidazole آمن لـ BV/Trichomonas العرضي.',
    ],
    neverDo: [
      'ممنوع تماماً Fluconazole (Diflucan) الفموي في الحامل (يزيد خطر الإجهاض والتشوهات) — استخدم الموضعي 7 أيام فقط!',
      'ممنوع الدش المهبلي والصابون المعطر (يقتل البكتيريا النافعة ويكرر الالتهاب!).',
    ],
    disposition: 'علاج منزلي؛ قيّم لـ PID عند وجود سخونية أو ألم أسفل البطن وعند تحريك عنق الرحم (rx-76).',
    patientAdvice: [
      'ارتدي ملابس داخلية قطنية وتجنّبي الدش المهبلي؛ وفي Trichomonas يُمنع الجماع حتى انتهاء علاج الزوجين.',
    ],
    redFlags: ['سخونية وألم أسفل البطن (PID)', 'نزيف مهبلي غير طبيعي', 'عدوى فطرية متكررة > 4 مرات/سنة (افحص السكر التراكمي!)'],
    evidenceSource: 'CDC STI Guidelines',
  },
  {
    id: 'rx-40',
    title: 'نزيف ما بعد الولادة الحاد (Postpartum Hemorrhage — PPH Bundle)',
    category: 'نساء وتوليد',
    rotation: 'obgyn',
    setting: 'er',
    complaint: 'نزيف مهبلي ≥ 500ml بعد ولادة طبيعية أو ≥ 1000ml بعد قيصرية أو هبوط ضغط وتسارع نبض (4 Ts: Tone 70%)',
    prescription: [
      {
        drug: 'Syntocinon (Oxytocin) 10 IU IM أو 20–40 IU في لتر Saline/Ringer',
        dose: 'تنقيط وريدي سريع + مساج رحم قوي (Bimanual Massage) + تفريغ المثانة بقسطرة فولي',
        duration: 'طوارئ فورية STAT',
        role: 'er_stat',
      },
      {
        drug: 'Kapron (Tranexamic Acid) 1g IV — خلال أول 3 ساعات من الولادة!',
        dose: '1g وريدي ببطء خلال 10 دقائق (يمكن تكرار 1g بعد 30 د لو استمر النزيف)',
        duration: 'طوارئ STAT',
        role: 'er_stat',
      },
      {
        drug: 'Misotac (Misoprostol) 800mcg تحت اللسان/شرجياً + Methergin 0.2mg IM (فقط لو لا يوجد ارتفاع ضغط!)',
        dose: '4 أقراص Misotac 200mcg + فحص التمزقات وبقايا المشيمة',
        duration: 'طوارئ STAT',
        role: 'first_line',
      },
    ],
    alternatives: [
      'عند فشل الأدوية: بالون Bakri داخل الرحم / نقل دم متوازن (1:1:1 PRBCs:FFP) / عمليات فورية.',
    ],
    neverDo: [
      'ممنوع تماماً Methergin (Methylergometrine) في مريضات ارتفاع الضغط أو تسمم الحمل (يرفع الضغط بجنون ويسبب نزيف مخ)!',
      'لا تؤخر Kapron (TXA) بعد 3 ساعات — فعاليته القصوى في أول 3 ساعات.',
    ],
    disposition: 'طوارئ كشك الولادة / عمليات نسا وتخدير + كانيولتين 16G وحجز دم وتجلط فوري.',
    patientAdvice: [
      'متابعة لصيقة للعلامات الحيوية وكمية النزيف وانقباض الرحم والهيموجلوبين بعد السيطرة على النزيف.',
    ],
    redFlags: ['Shock Index (HR ÷ SBP) ≥ 0.9 أو هبوط ضغط', 'استمرار النزيف رغم انقباض الرحم (تمزق عنق/مهبل أو DIC)', 'قلة إدرار البول'],
    evidenceSource: 'WHO / RCOG PPH',
  },

  // =========================================================================
  // PART 2: 36 ESSENTIAL EGYPTIAN ER & CLINIC RX TEMPLATES (rx-41 .. rx-76)
  // =========================================================================

  // --- طوارئ وإنعاش (+7 -> 10 total) ---
  {
    id: 'rx-41',
    title: 'جلطة القلب الحادة (ACS / STEMI — حزمة أول 10 دقائق بالاستقبال)',
    category: 'طوارئ وإنعاش',
    rotation: 'emergency',
    setting: 'er',
    complaint: 'ألم صدر ضاغط > 20 دقيقة أو ارتفاع ST بـ 12-Lead ECG (يُجرى خلال 10 دقائق من الوصول!)',
    prescription: [
      {
        drug: 'Aspocid 75mg × 4 أقراص (300mg مضغاً) + Plavix 300–600mg (أو Brilique 180mg)',
        dose: 'Aspirin 300mg مضغاً فوراً + Clopidogrel 600mg (قبل القسطرة) أو 300mg (مع مذيب الجلطة؛ و 75mg فقط لعمر ≥ 75 سنة مع مذيب!)',
        duration: 'تحميل فوري STAT',
        role: 'er_stat',
      },
      {
        drug: 'Ator 80mg + Clexane (Enoxaparin) 1mg/kg SC (أو 30mg IV bolus + 1mg/kg SC مع مذيب لـ < 75 سنة)',
        dose: 'في ≥ 75 سنة مع مذيب الجلطة: 0.75mg/kg SC بدون بولس IV! وفي CrCl < 30: مرة واحدة يومياً',
        duration: 'أثناء الحجز',
        role: 'er_stat',
      },
      {
        drug: 'إعادة التروية لـ STEMI: Primary PCI (خلال ≤ 120 د) أو Streptokinase 1.5M IU IV',
        dose: 'لو القسطرة غير متاحة خلال 120 دقيقة وأقل من 12 ساعة من الألم: Streptokinase 1.5 مليون وحدة في 100ml Saline خلال 60 د بعد استبعاد موانع النزيف',
        duration: 'طوارئ إعادة التروية',
        role: 'first_line',
      },
    ],
    alternatives: [
      'أكسجين فقط لو SpO2 < 90%؛ وتسكين بـ Morphine IV بجرعات صغيرة عند الألم الشديد المقاوم.',
    ],
    neverDo: [
      'ممنوع تماماً Dinitra / Nitroglycerin في جلطة البطين الأيمن (Inferior/RV MI) أو SBP < 90 أو تناول Viagra/Cialis خلال 24–48 ساعة!',
      'ممنوع تماماً إعطاء مذيب الجلطة في NSTEMI (مخصص لـ STEMI فقط!).',
    ],
    disposition: 'حجز فوري CCU أو تحويل طارئ لمركز قسطرة قلبية.',
    patientAdvice: [
      'راحة تامة على السرير ومراقبة ECG مستمرة لأن أخطر اضطرابات النظم (VF) تحدث في الساعات الأولى.',
    ],
    redFlags: ['هبوط ضغط < 90/60 (Cardiogenic Shock)', 'ارتشاح رئوي حاد', 'اضطراب نظم بطيني (VT/VF) أو Heart Block'],
    evidenceSource: 'ESC ACS 2023 / AHA',
  },
  {
    id: 'rx-42',
    title: 'الوذمة الرئوية الحادة وفشل القلب الحاد (Acute Cardiogenic Pulmonary Edema)',
    category: 'طوارئ وإنعاش',
    rotation: 'emergency',
    setting: 'er',
    complaint: 'نهجان شديد مفاجئ مع عدم القدرة على الاستلقاء (Orthopnea) وكراكلز بكلتا الرئتين وهبوط SpO2',
    prescription: [
      {
        drug: 'جلوس 90° + أكسجين (SpO2 ≥ 94%) + CPAP / BiPAP مبكراً + ECG فوري',
        dose: 'NIV (CPAP/BiPAP) يقلل الحاجة للتنبيب والوفيات بشكل حاسم!',
        duration: 'فوري STAT',
        role: 'er_stat',
      },
      {
        drug: 'Lasix (Furosemide) 40–80mg IV STAT',
        dose: '40mg IV لو لا يأخذ مدرات يومياً، أو ضعف جرعته اليومية المعتادة + قسطرة بولية لحساب الخارج',
        duration: 'جرعة STAT + متابعة',
        role: 'first_line',
      },
      {
        drug: 'عند SBP > 110: Tridil (Nitroglycerin) IV infusion (أو Dinitra 5mg تحت اللسان مؤقتاً بالاستقبال)',
        dose: 'Tridil يبدأ 10–20 mcg/min ويرفع تدريجياً حسب الضغط والنهجان',
        duration: 'تسريب تحت المراقبة',
        role: 'first_line',
      },
    ],
    alternatives: [
      'لو المريض في صدمة قلبية (SBP < 90): لا تعطِ نيترات! استدعِ CCU لـ Dobutamine / Noradrenaline.',
    ],
    neverDo: [
      'تجنّب Morphine روتينياً في الوذمة الرئوية (يرفع خطر تثبيط التنفس والحاجة للتنبيب!).',
      'ممنوع Beta-blockers IV أو Verapamil في الارتشاح الرئوي الحاد.',
    ],
    disposition: 'حجز CCU / ICU وعلاج السبب المحفز (ACS، ضغط عالي، AF سريع، عدوى، أو عدم التزام بالعلاج).',
    patientAdvice: [
      'بعد الاستقرار: تقليل الملح والسوائل والالتزام اليومي بأدوية فشل القلب وقياس الوزن يومياً.',
    ],
    redFlags: ['تدهور الوعي أو إرهاق التنفس (تنبيب فوري)', 'SBP < 90 وبرودة أطراف', 'ارتفاع ST في ECG (STEMI)'],
    evidenceSource: 'ESC Heart Failure',
  },
  {
    id: 'rx-43',
    title: 'طوارئ فرط البوتاسيوم الحاد (Acute Hyperkalemia — K+ ≥ 6.0 أو تغيرات ECG)',
    category: 'طوارئ وإنعاش',
    rotation: 'emergency',
    setting: 'er',
    complaint: 'ارتفاع K+ ≥ 6.0 mEq/L أو ظهور Peaked T / تطاول PR / Wide QRS في ECG (طوارئ توقف قلب!)',
    prescription: [
      {
        drug: '1) حماية القلب: Calcium Gluconate 10% (أمبول مصري 1g / 10ml)',
        dose: '**1 أمبول (10 سم) وريدي ببطء خلال 3–5 دقائق** تحت ECG (يُكرر بعد 5–10 د لو تغيرات ECG مستمرة)',
        duration: 'فوري STAT (يبدأ خلال دقائق)',
        role: 'er_stat',
      },
      {
        drug: '2) إدخال K+ للخلايا: Actrapid 10 units IV + 50ml D50% (أو 250ml D10%) + Farcolin نيبولايزر',
        dose: '10 وحدات Actrapid + 25 جم جلوكوز خلال 15–30 د (بدون جلوكوز فقط لو RBS > 250!) + Farcolin 10–20mg نيبولايزر',
        duration: 'طوارئ STAT',
        role: 'er_stat',
      },
      {
        drug: '3) إخراج K+: Lasix 40–80mg IV (لو يُدر بولاً) أو غسيل كلوي طارئ (لو انقطاع بول / ESRD)',
        dose: 'مع وقف كل أدوية رفع K+ (ACEi / ARBs / Spironolactone / NSAIDs / KCl)',
        duration: 'حسب الإدرار',
        role: 'first_line',
      },
    ],
    alternatives: [
      'لو الحماض شديد (HCO3 < 18): يمكن إضافة NaHCO3 بحذر؛ وللمتابعة المزمنة Sodium Zirconium / Resonium.',
    ],
    neverDo: [
      'ممنوع تماماً إعطاء 10 وحدات Actrapid بدون جلوكوز إلا لو RBS > 250 mg/dL — وراقب السكر كل ساعة لمدة 4 ساعات!',
      'لا تنتظر نتيجة المعمل المكرر قبل إعطاء Calcium Gluconate لو وجدت Wide QRS أو Peaked T في ECG!',
    ],
    disposition: 'حجز ومونيتور ECG مستمر وإعادة K+ بعد 1–2 ساعة وتنسيق وحدة الغسيل الكلوي.',
    patientAdvice: [
      'تجنّب الأطعمة عالية البوتاسيوم (الموز، التمر، المانجو، عصير البرتقال، بدائل الملح) والانتظام على جلسات الغسيل.',
    ],
    redFlags: ['اتساع QRS أو Sine-wave Pattern (توقف قلب وشيك!)', 'ضعف عضلي صاعد', 'هبوط سكر متأخر بعد الإنسولين'],
    evidenceSource: 'UKKA / KDIGO Hyperkalemia',
  },
  {
    id: 'rx-44',
    title: 'الحماض الكيتوني السكري للبالغين (Adult DKA — تحضير الاستقبال المصري)',
    category: 'طوارئ وإنعاش',
    rotation: 'emergency',
    setting: 'er',
    complaint: 'RBS > 250 + كيتونات بالبول/الدم + حماض أيضي (pH < 7.30 أو HCO3 < 15–18) مع جفاف وقيء وتنفس Kussmaul',
    prescription: [
      {
        drug: '1) محاليل أولاً: Normal Saline 0.9%',
        dose: '**1 لتر خلال الساعة الأولى** ثم 250–500 ml/hr؛ وعند هبوط RBS < 250 بدّل إلى D5% in 0.45% أو 0.9% NaCl',
        duration: 'مستمر',
        role: 'er_stat',
      },
      {
        drug: '2) البوتاسيوم قبل الإنسولين: KCl 15% أمبول مصري (= 2 mEq/ml)',
        dose: 'لو K+ < 3.3 **أجّل الإنسولين** وأعطِ 10–20 سم KCl مخففة في لتر ملح/ساعة · لو K+ 3.3–5.2 أضف 10–15 سم KCl لكل لتر · لو > 5.2 لا تضف K+',
        duration: 'مع المحاليل',
        role: 'er_stat',
        egpNote: 'تحضير مصر: 10 سم KCl 15% = 20 mEq · ممنوع IV Push نهائياً!',
      },
      {
        drug: '3) الإنسولين: Actrapid (Regular Insulin) تسريب وريدي 0.1 unit/kg/hr',
        dose: 'تحضير مصر: **50 وحدة Actrapid في 50 سم Saline (= 1 وحدة/سم)** على سرنجة بمب — مثال 70 كجم = **7 سم/ساعة**',
        duration: 'حتى انغلاق الفجوة الأنيونية',
        role: 'first_line',
      },
    ],
    alternatives: [
      'تداخل الإنسولين تحت الجلد 1–2 ساعة قبل وقف التسريب الوريدي بعد تحقق معايير الحل (pH > 7.3، HCO3 ≥ 15–18، AG ≤ 12).',
    ],
    neverDo: [
      'ممنوع تماماً بدء الإنسولين قبل معرفة K+ (لو K+ < 3.3 يسبب توقف قلب فوري!).',
      'ممنوع حقن KCl 15% وريدي مباشر (IV Push)، وممنوع NaHCO3 روتينياً إلا لو pH < 6.9!',
    ],
    disposition: 'حجز ICU / رعاية متوسطة مع قياس RBS كل ساعة و ABG/K+ كل 2–4 ساعات وعلاج السبب المحفز.',
    patientAdvice: [
      'لا توقف الإنسولين أبداً أثناء المرض أو القيء (قواعد أيام المرض Sick Day Rules) وتابع الكيتونات.',
    ],
    redFlags: ['اضطراب وعي شديد أو صداع مفاجئ (Cerebral Edema)', 'K+ < 3.3 أو انقطاع البول', 'صدمة إنتانية أو MI مصاحبة'],
    evidenceSource: 'ADA / JBDS DKA 2024',
  },
  {
    id: 'rx-45',
    title: 'تسرّع القلب فوق البطيني والرجفان الأذيني السريع (SVT & AF with RVR)',
    category: 'طوارئ وإنعاش',
    rotation: 'emergency',
    setting: 'er',
    complaint: 'خفقان مفاجئ ونبض > 150–180/د مع ECG يظهر SVT منتظم ضيق أو AF غير منتظم سريع',
    prescription: [
      {
        drug: 'مريض غير مستقر (ضغط < 90 / ألم صدر / ارتشاح رئوي / اضطراب وعي): صدمة كهربائية متزامنة STAT',
        dose: 'Synchronized Cardioversion: 50–100J لـ SVT · و 120–200J لـ AF بعد تسكين/تهدئة سريعة',
        duration: 'طوارئ STAT',
        role: 'er_stat',
      },
      {
        drug: 'SVT مستقر: مناورة Modified Valsalva ← ثم Adenosine 6mg ← 12mg Rapid IV Push',
        dose: 'Modified Valsalva أولاً (تنجح في ~43%)؛ لو فشلت: **Adenosine 6mg دفعة سريعة خلال ثانية واحدة يتبعها فوراً 20ml Saline Flush** (ثم 12mg بعد 1–2 د عند اللزوم)',
        duration: 'تحت مونيتور ECG مستمر',
        role: 'first_line',
      },
      {
        drug: 'AF with RVR مستقر: Concor / Metoprolol أو Diltiazem (في غياب HFrEF) أو Cordarone 150mg IV',
        dose: 'عالج السبب أولاً (حرارة، جفاف، أنيميا، غدة) ثم تحكم بالمعدل (هدف HR < 110) وقيّم السيولة بـ CHA2DS2-VASc',
        duration: 'حسب الاستجابة',
        role: 'alternative',
      },
    ],
    alternatives: [
      'في فشل القلب (HFrEF) مع AF سريع: Digoxin IV أو Amiodarone (Cordarone) وتجنّب Verapamil/Diltiazem!',
    ],
    neverDo: [
      'ممنوع تماماً Adenosine أو Verapamil أو Digoxin في Irregular Wide-Complex Tachycardia (اشتباه AF + WPW — قد يقلب إلى VF قاتل!).',
      'تجنّب Adenosine في نوبة الربو الحادة الشديدة.',
    ],
    disposition: 'خروج بعد عودة SVT للطبيعي مع تحويل قلب؛ حجز لأي عدم استقرار أو AF جديد غير مضبوط.',
    patientAdvice: [
      'قلل الكافيين والمنبهات وتدرّب على مناورة Valsalva وراجع عيادة كهربية القلب للكيّ إن تكررت SVT.',
    ],
    redFlags: ['إغماء أو ألم صدر أو هبوط ضغط', 'توسع QRS غير منتظم (AF + WPW)', 'ضعف نصف الجسم (جلطة مخية من AF)'],
    evidenceSource: 'ESC Arrhythmias / ACLS',
  },
  {
    id: 'rx-46',
    title: 'الصرع المستمر في الاستقبال (Status Epilepticus — أول 5 و10 و20 دقيقة)',
    category: 'طوارئ وإنعاش',
    rotation: 'emergency',
    setting: 'er',
    complaint: 'تشنجات مستمرة ≥ 5 دقائق أو نوبتان متتاليتان دون استعادة الوعي (ABC + أكسجين + RBS فوري أولاً!)',
    prescription: [
      {
        drug: '0–5 دقائق (خط أول — حد أقصى جرعتين): Dormicum (Midazolam) أو Valium (Diazepam)',
        dose: 'بدون كانيولا: **Midazolam IM 0.2 mg/kg (أقصى 10mg)** أو شدقي 0.3–0.5 mg/kg · مع كانيولا: **Diazepam 0.15–0.2 mg/kg IV (بالغين 10mg)** ببطء',
        duration: 'تُكرر مرة واحدة بعد 5 د فقط',
        role: 'er_stat',
      },
      {
        drug: '10–20 دقيقة (خط ثانٍ): Tiratam (Levetiracetam) 60 mg/kg IV (أقصى 4500mg)',
        dose: 'خلال 10–15 دقيقة — الأكثر أماناً للضغط والكبد والقلب (متوفر بكثرة في مصر!)',
        duration: 'جرعة تحميل STAT',
        role: 'first_line',
      },
      {
        drug: 'بديل الخط الثاني: Phenytin (Phenytoin) 20 mg/kg IV (أقصى 1500mg) في Normal Saline فقط!',
        dose: 'بمعدل ≤ 1 mg/kg/min (أقصى 50 mg/min) تحت مونيتور ECG وضغط!',
        duration: 'جرعة تحميل STAT',
        role: 'alternative',
      },
    ],
    alternatives: [
      'لو المريضة حامل ≥ 20 أسبوعاً بتشنجات: اشتبه Eclampsia وابدأ MgSO4 10% (4 أمبولات = 40 سم) فوراً (rx-73)!',
      'تشنجات حديثي الولادة: Phenobarbital 20 mg/kg IV بعد استبعاد هبوط السكر (D10%) والكالسيوم!',
    ],
    neverDo: [
      'ممنوع تماماً تذويب Phenytoin (Phenytin) في جلوكوز D5W (يترسب فوراً!) وممنوع حقنه عضلياً أو بسرعة > 50mg/min!',
      'ممنوع أكثر من جرعتين بنزوديازيبينات (يوقف التنفس!)، وممنوع وضع أي شيء في فم المتشنج!',
      'ممنوع Valproate (Depakine) في الحوامل أو الأطفال < سنتين أو اشتباه مرض كبدي.',
    ],
    disposition: 'حجز ICU / رعاية أعصاب أو PICU فوراً + فحص شوارد (Na+/Ca++/Mg++) و CT Brain.',
    patientAdvice: [
      'تُعالج النوبة بالوضع الجانبي الآمن وعدم التقييد، مع ضرورة الانتظام على أدوية الصرع وعدم إيقافها فجأة.',
    ],
    redFlags: ['استمرار التشنج > 30 دقيقة (Refractory SE ← تخدير وتنبيب)', 'هبوط سكر أو حمى وتيبّس رقبة (Meningitis)', 'إصابة رأس أو حمل'],
    evidenceSource: 'AES / ILAE Status Epilepticus',
  },
  {
    id: 'rx-47',
    title: 'السكتة الدماغية الحادة بالاستقبال (Acute Stroke — Code Stroke Bundle)',
    category: 'طوارئ وإنعاش',
    rotation: 'emergency',
    setting: 'er',
    complaint: 'ضعف مفاجئ في نصف الجسم أو الوجه أو تلعثم بالكلام (FAST) — تحديد آخر وقت كان فيه طبيعياً (Last Known Well)',
    prescription: [
      {
        drug: '1) قياس RBS فوراً + Non-Contrast CT Brain خلال 25 دقيقة (قبل أي دواء سيولة!)',
        dose: 'استبعاد Hypoglycemia (مقلّد Stroke) واستبعاد النزيف المخي (Hemorrhagic Stroke)',
        duration: 'فوري STAT',
        role: 'er_stat',
      },
      {
        drug: '2) لو CT بدون نزيف + خلال 4.5 ساعة: تحويل فوري لوحدة السكتة لإعطاء Alteplase (tPA 0.9 mg/kg)',
        dose: 'مع خفض الضغط < 185/110 فقط قبل الـ tPA واستبعاد موانع النزيف',
        duration: 'طوارئ نافذة 4.5س',
        role: 'er_stat',
      },
      {
        drug: '3) بعد استبعاد النزيف بالـ CT (وخارج الـ tPA): Aspocid 150–300mg PO/PR + صيام NPO لتقييم البلع',
        dose: 'لا يأكل ولا يشرب شيئاً قبل اختبار البلع (Dysphagia Screen) لمنع الالتهاب الرئوي الاستنشاقي!',
        duration: 'بدء خلال 24–48س',
        role: 'first_line',
      },
    ],
    alternatives: [
      'لو نزيف مخي في الـ CT: أوقف كل أدوية السيولة وعكسها، خفّض SBP تدريجياً نحو 140، واستشارة مخ وأعصاب/جراحة أعصاب.',
    ],
    neverDo: [
      'ممنوع تماماً إعطاء Aspirin أو Plavix أو Clexane قبل عمل CT Brain لاستبعاد النزيف!',
      'ممنوع تماماً خفض الضغط في الجلطة الإقفارية (بدون tPA) إلا إذا وصل BP ≥ 220/120 mmHg (الضغط العالي يحمي تروية المخ)!',
    ],
    disposition: 'حجز فوري بوحدة السكتة الدماغية (Stroke Unit) أو ICU.',
    patientAdvice: [
      'كل دقيقة تأخير تعني فقدان ملايين الخلايا العصبية؛ الوصول السريع لأقرب مستشفى بها CT ووحدة سكتة ينقذ الحركة والكلام.',
    ],
    redFlags: ['تدهور الوعي أو اتساع حدقة', 'صداع رعدي مفاجئ (SAH)', 'صعوبة تنفس أو شرقة'],
    evidenceSource: 'AHA / ASA Stroke',
  },

  // --- صدر وأنف وأذن (+2 -> 10 total) ---
  {
    id: 'rx-48',
    title: 'التفاقم الحاد للسدة الرئوية المزمنة (Acute COPD Exacerbation)',
    category: 'صدر وأنف وأذن',
    rotation: 'emergency',
    setting: 'both',
    complaint: 'مريض COPD (مدخن مزمن) بزيادة مفاجئة في النهجان وكمية البلغم أو تحوله لصديدي',
    prescription: [
      {
        drug: '1) أكسجين مُعاير (Venturi 24–28% أو Nasal 1–2 L/min) — استهدف SpO2 = 88%–92% فقط!',
        dose: 'مع سحب ABG فوراً لتقييم pH و PaCO2 (وابدأ BiPAP لو pH 7.25–7.35 مع PaCO2 > 45)',
        duration: 'أثناء الطوارئ',
        role: 'er_stat',
      },
      {
        drug: '2) جلسات: Farcolin (2.5–5mg) + Atrovent (500mcg) نيبولايزر بالهواء المضغوط',
        dose: 'كل 20–30 دقيقة أول ساعة ثم كل 4–6 ساعات',
        duration: 'أثناء التفاقم',
        role: 'first_line',
      },
      {
        drug: '3) كورتيزون 5 أيام فقط: Solupred / Prednisolone 40mg PO (أو Solu-Medrol 40mg IV)',
        dose: '40mg يومياً صباحاً لمدة 5 أيام فقط (أطول من 5 أيام لا يفيد ويزيد المضاعفات!)',
        duration: '5 أيام',
        role: 'first_line',
      },
      {
        drug: '4) مضاد حيوي (فقط مع زيادة البلغم الصديدي أو حاجة لـ NIV): Augmentin 1g أو Azithromycin 500mg أو Doxycycline 100mg',
        dose: 'Augmentin 1g كل 12 ساعة × 5 أيام (أو Doxycycline 100mg q12h × 5 أيام)',
        duration: '5 أيام',
        role: 'adjunct',
      },
    ],
    alternatives: [
      'مرضى التفاقمات المتكررة أو اشتباه Pseudomonas: Tavanic / Levofloxacin 750mg يومياً أو استشارة صدر.',
    ],
    neverDo: [
      'ممنوع تماماً إعطاء أكسجين عالي التدفق العشوائي (10–15 L/min) لمريض COPD المستقر — يسبب حبس CO2 وغيبوبة CO2 Narcosis!',
      'ممنوع المهدئات والمنومات (تثبّط مركز التنفس).',
    ],
    disposition: 'حجز مع pH < 7.35، SpO2 < 88%، إرهاق تنفسي، أو فشل تحسن بعد الجلسات؛ خروج للمستقر مع مراجعة صدر.',
    patientAdvice: [
      'الإقلاع عن التدخين هو التدخل الوحيد الذي يوقف تدهور الرئة؛ التزم ببخاخات الصيانة وتطعيم الإنفلونزا السنوي.',
    ],
    redFlags: ['نعاس وتشوش وعي (CO2 Narcosis)', 'زرقة ونهجان شديد', 'تورم ساقين وألم صدر'],
    evidenceSource: 'GOLD 2025 COPD',
  },
  {
    id: 'rx-49',
    title: 'التهاب الأذن الخارجية الحاد (Acute Otitis Externa / Swimmer\'s Ear)',
    category: 'صدر وأنف وأذن',
    rotation: 'internal',
    setting: 'clinic',
    complaint: 'ألم شديد بالأذن يزيد بشدة عند الضغط على الـ Tragus أو شد الصيوان + حكة وإفرازات وتورم القناة الخارجية',
    prescription: [
      {
        drug: 'Ciprocin / Ciloxan / Ciprodex نقط أذن (Ciprofloxacin ± Dexamethasone)',
        dose: '3–4 نقط بالأذن المصابة كل 12 ساعة (تُغطي Pseudomonas و Staph وآمنة حتى لو الطبلة مثقوبة!)',
        duration: '7 أيام',
        role: 'first_line',
      },
      {
        drug: 'Brufen 400mg أو Cetal 1g',
        dose: 'كل 6–8 ساعات (ألم الأذن الخارجية شديد جداً ويحتاج تسكيناً قوياً أول 48 ساعة!)',
        duration: '3–5 أيام',
        role: 'adjunct',
      },
    ],
    alternatives: [
      'لو القناة مسدودة تماماً بالتورم: يضع طبيب ENT فتيل أذن (Ear Wick) لإيصال النقط للداخل.',
      'لو إفرازات سوداء/بيضاء قطنية وحكة شديدة (فطريات الأذن Otomycosis): شفط بعيادة ENT + Clotrimazole نقط أذن (وليس مضاد بكتيري!).',
    ],
    neverDo: [
      'ممنوع صرف مضادات حيوية فموية (مثل Augmentin) لالتهاب الأذن الخارجية البسيط بدون سكر أو انتشار (الموضعي أقوى بـ 1000 مرة ولا يغطي Augmentin بكتيريا Pseudomonas!).',
      'ممنوع قطرات Neomycin/Gentamicin لو الطبلة مثقوبة (سامة للأذن الداخلية!).',
    ],
    disposition: 'علاج منزلي؛ حجز عاجل ENT لمريض السكر المسن بألم ليلي رهيب وإفرازات (اشتباه Malignant Otitis Externa ← Ciprofloxacin IV / Ceftazidime!).',
    patientAdvice: [
      'امنع دخول الماء للأذن تماماً أثناء الاستحمام (قطنة بفازلين) ولا تستخدم أعواد القطن.',
    ],
    redFlags: ['مريض سكر/مناعة ضعيفة بألم ليلي عنيف وشلل عصب الوجه (Malignant Otitis Externa!)', 'انتشار احمرار للوجه والرقبة'],
    evidenceSource: 'AAO-HNS Otitis Externa',
  },

  // --- جهاز هضمي وكبد (+2 -> 10 total) ---
  {
    id: 'rx-50',
    title: 'النزيف الهضمي العلوي الحاد ودوالي المريء في مصر (Acute UGIB — Variceal vs Ulcer)',
    category: 'جهاز هضمي وكبد',
    rotation: 'emergency',
    setting: 'er',
    complaint: 'قيء دموي أحمر أو كـ تفل القهوة (Hematemesis) أو براز أسود زفتي (Melena) — افترض دوالي المريء في أي مريض كبد بمصر!',
    prescription: [
      {
        drug: '1) إنعاش: كانيولتين 16–18G + صيام NPO + سحب CBC/INR/توافق وحجز دم (نقل عند Hb < 7 فقط!)',
        dose: 'لا تفرط في المحاليل أو الدم بمريض دوالي المريء (الهدف Hb 7–8 g/dL فقط حتى لا يرتفع ضغط الوريد البابي!)',
        duration: 'فوري STAT',
        role: 'er_stat',
      },
      {
        drug: '2) Controloc (Pantoprazole) 80mg IV Bolus ثم 40mg IV كل 12 ساعة',
        dose: 'يقلل عودة النزيف القرحي ويهيّئ للمنظار',
        duration: 'حتى المنظار وبعده',
        role: 'first_line',
      },
      {
        drug: '3) لاشتباه دوالي المريء (تليف كبد بمصر): Sandostatin (Octreotide) + Cefaxone 1g IV إلزامي!',
        dose: '**Octreotide 50mcg IV bolus ثم 50mcg/hr** (أو Terlipressin 2mg q4h) + **Ceftriaxone 1g IV q24h × 5–7 أيام** (يخفض الوفيات والعدوى!)',
        duration: '2–5 أيام للدوالي',
        role: 'er_stat',
      },
    ],
    alternatives: [
      'منظار علوي عاجل (EGD): خلال 12 ساعة لدوالي المريء (ربط دوالي Band Ligation) وخلال 24 ساعة لقرحة المعدة.',
    ],
    neverDo: [
      'ممنوع تماماً نسيان المضاد الحيوي الوريدي (Ceftriaxone 1g/day) في مريض تليف الكبد النازف!',
      'ممنوع الإفراط في نقل الدم لـ Hb > 9 في دوالي المريء (يرفع الضغط البابي ويعيد النزيف فوراً!).',
    ],
    disposition: 'حجز فوري ICU / وحدة مناظير طوارئ.',
    patientAdvice: [
      'بعد السيطرة على الدوالي: الانتظام على حاصر بيتا غير انتقائي (Carvedilol / Propranolol) وجلسات الربط الوقائية.',
    ],
    redFlags: ['هبوط ضغط < 90/60 أو تسارع نبض > 110', 'استمرار القيء الدموي الغزير أو اضطراب الوعي (حماية مجرى الهواء!)'],
    evidenceSource: 'Baveno VII / ESGE UGIB',
  },
  {
    id: 'rx-51',
    title: 'التهاب البريتون البكتيري التلقائي (Spontaneous Bacterial Peritonitis — SBP)',
    category: 'جهاز هضمي وكبد',
    rotation: 'internal',
    setting: 'er',
    complaint: 'مريض تليف كبد واستسقاء بسخونية أو ألم بطن أو غيبوبة كبد أو تدهور كلى — وثبوت PMN ≥ 250 ببزل الاستسقاء!',
    prescription: [
      {
        drug: '1) بزل استسقاء تشخيصي فوري (قبل المضاد!) ← التشخيص: PMN ≥ 250 cells/mm3',
        dose: 'أرسل عينة لعدّ الخلايا ومزرعة سائل الاستسقاء في زجاجات مزرعة دم (Blood Culture Bottles)',
        duration: 'إجراء فوري STAT',
        role: 'er_stat',
      },
      {
        drug: '2) Cefotaxime 2g IV كل 8 ساعات — أو Cefaxone (Ceftriaxone) 2g IV كل 24 ساعة',
        dose: 'لمدة 5 أيام كاملة (في حالات المستشفيات/الصدمة: Meropenem 1g q8h أو Tazocin)',
        duration: '5 أيام',
        role: 'first_line',
      },
      {
        drug: '3) Human Albumin 20% IV (إلزامي لحماية الكلى وخفض الوفيات!)',
        dose: '**1.5 g/kg يوم 1** (خلال 6 ساعات من التشخيص) ثم **1 g/kg يوم 3**',
        duration: 'يوم 1 ويوم 3',
        role: 'first_line',
      },
    ],
    alternatives: [
      'بعد الشفاء: وقاية ثانوية مستمرة (Norfloxacin / Ciprofloxacin أو Rifaximin تحت متابعة استشاري الكبد).',
    ],
    neverDo: [
      'ممنوع تأخير بزل الاستسقاء بسبب تطاول INR المعتاد في مرضى تليف الكبد (لا يحتاج بلازما FFP قبل البزل!).',
      'ممنوع NSAIDs أو Aminoglycosides، وأوقف Beta-blockers مؤقتاً لو SBP < 90 أو Cr مرتفع.',
    ],
    disposition: 'حجز كامل بقسم الكبد/الباطنة وإعادة البزل بعد 48 ساعة لو لم تتحسن الأعراض (يجب هبوط PMN ≥ 25%).',
    patientAdvice: [
      'التوجه للاستقبال فوراً عند أي سخونية أو ألم بطن أو تغير بالتركيز لمريض الاستسقاء.',
    ],
    redFlags: ['هبوط ضغط أو ارتفاع الكرياتينين (Hepatorenal Syndrome)', 'عدم انخفاض PMN بعد 48 ساعة (استبعد Secondary Peritonitis!)'],
    evidenceSource: 'EASL / AASLD Ascites',
  },

  // --- باطنة وقلب وغدد (+6 -> 11 total) ---
  {
    id: 'rx-52',
    title: 'نوبة الصداع النصفي الحادة — الاستقبال والمنزل (Acute Migraine)',
    category: 'باطنة وقلب وغدد',
    rotation: 'internal',
    setting: 'both',
    complaint: 'صداع نابض نصف الرأس مع غثيان وحساسية للضوء والصوت (فقط بعد استبعاد SNOOP Red Flags كالصداع الرعدي SAH!)',
    prescription: [
      {
        drug: 'في الاستقبال: 500ml Saline + Primperan (Metoclopramide) 10mg IV ببطء + Ketolac 30mg IV (أو Perfalgan 1g IV)',
        dose: 'Metoclopramide فعّال جداً كمسكن للصداع النصفي نفسه وليس للقيء فقط!',
        duration: 'جرعة استقبال STAT',
        role: 'er_stat',
      },
      {
        drug: 'للعيادة والمنزل (عند أول دقيقة لبداية النوبة): Imigran / Sumatriptan 50–100mg (أو Zomig)',
        dose: 'قرص واحد عند بداية الألم (يمكن تكراره مرة بعد ساعتين؛ حد أقصى 200mg/يوم و ≤ يومين/أسبوع لمنع صداع الإفراط!)',
        duration: 'عند النوبة فقط',
        role: 'first_line',
      },
      {
        drug: 'بديل آمن أو مصاحب: Naproxen 500mg أو Brufen 400–600mg (أو Cetal 1g للحامل!)',
        dose: 'قرص عند بداية النوبة (تجنب Triptans في أمراض القلب والضغط غير المنضبط!)',
        duration: 'عند النوبة فقط',
        role: 'alternative',
      },
    ],
    alternatives: [
      'وقاية للصداع المتكرر (≥ 4 أيام/شهر): Propranolol (Inderal) أو Amitriptyline (Tryptizol) أو Topiramate تحت إشراف أعصاب.',
    ],
    neverDo: [
      'ممنوع استخدام Opioids (Tramadol / Pethidine) للصداع النصفي (تسبب صداعاً ارتدادياً وإدماناً ولا تفيد!).',
      'ممنوع Sumatriptan في مرضى الشريان التاجي، الجلطات، أو الضغط المرتفع غير المنضبط.',
      'ممنوع تشخيص "صداع رعدي مفاجئ" وصل ذروته في ثوانٍ كشقيقة قبل عمل CT Brain (استبعاد SAH!).',
    ],
    disposition: 'خروج بعد هدوء الألم في غرفة هادئة؛ CT Brain عاجل لأي علامة SNOOP.',
    patientAdvice: [
      'خذ الدواء في أول 15 دقيقة من بداية النوبة وتجنّب الإفراط في المسكنات أكثر من يومين أسبوعياً.',
    ],
    redFlags: ['صداع رعدي مفاجئ (Thunderclap — SAH)', 'سخونية وتيبّس رقبة', 'زغللة/ضعف عصبي أو حامل بضغط مرتفع'],
    evidenceSource: 'AHS / NICE Migraine',
  },
  {
    id: 'rx-53',
    title: 'الدوار الحاد (BPPV و Vestibular Neuritis — مع فحص HINTS)',
    category: 'باطنة وقلب وغدد',
    rotation: 'internal',
    setting: 'both',
    complaint: 'دوار دوراني مفاجئ مع غثيان — بعد التأكد من غياب علامات جلطة المخيخ (5 Ds + اختبار المشي + HINTS!)',
    prescription: [
      {
        drug: 'في BPPV (نوبات ثوانٍ مع تقليب الرأس بالسرير): مناورة Epley Maneuver بالعيادة',
        dose: 'أنجح وأسرع من أي دواء (أكثر من 80% تحسن من أول جلسة!)',
        duration: 'إجراء بالعيادة',
        role: 'first_line',
      },
      {
        drug: 'في الدوار الحاد الشديد مع قيء: Danset 4mg IV/PO أو Dramamine (Dimenhydrinate) 50mg',
        dose: 'لمدة **3 أيام فقط** خلال المرحلة الحادة (الإطالة تمنع تعافي المخ الدهليزي!)',
        duration: '2–3 أيام بحد أقصى',
        role: 'er_stat',
      },
      {
        drug: 'Betaserc / Verserc 16mg (Betahistine) — اختياري للـ Vestibular / Meniere',
        dose: 'قرص 16mg كل 8 ساعات بعد الأكل لفترة قصيرة (تجنبه في قرحة المعدة والربو الشديد)',
        duration: '7–14 يوم',
        role: 'adjunct',
      },
    ],
    alternatives: [
      'في التهاب العصب الدهليزي الحاد (Vestibular Neuritis — دوار مستمر أيام بدون ضعف سمع): Prednisolone 60mg تدريجياً خلال 7–10 أيام في أول 72 ساعة.',
    ],
    neverDo: [
      'ممنوع ترويح مريض دوار غير قادر على الوقوف أو المشي لوحده بدون استبعاد جلطة الحفرة الخلفية (Posterior Circulation Stroke ← MRI)!',
      'لا تكتب Dramamine أو Stugeron لشهور متصلة (يؤخر التعويض المركزي ويسبب دوخة مزمنة!).',
    ],
    disposition: 'خروج فقط إذا استطاع المشي بثبات دون علامات عصبية؛ حجز وتصوير MRI عاجل لأي علامة مركزية.',
    patientAdvice: [
      'انهض من السرير ببطء وتجنّب القيادة أثناء الدوار الحاد؛ أوقف المهدئ الدهليزي بمجرد هدوء القيء.',
    ],
    redFlags: ['ازدواج رؤية، تلعثم، صعوبة بلع، أو عدم توازن يمنع المشي تماماً (5 Ds)', 'صداع حاد برقبة/مؤخرة الرأس', 'ضعف سمع مفاجئ من جانب واحد'],
    evidenceSource: 'GRACE-3 / AAO-HNS BPPV',
  },
  {
    id: 'rx-54',
    title: 'جلطة الساق العميقة والجلطة الرئوية المستقرة (DVT & Stable PE)',
    category: 'باطنة وقلب وغدد',
    rotation: 'internal',
    setting: 'both',
    complaint: 'تورم وألم وسخونة بساق واحدة (DVT مؤكد بـ Duplex) أو نهجان وألم جنب وتسرع نبض (PE مؤكد بـ CTPA)',
    prescription: [
      {
        drug: 'البدء الفوري بالمستشفى أو في الحمل: Clexane (Enoxaparin) 1 mg/kg SC كل 12 ساعة',
        dose: '1 mg/kg كل 12 ساعة (أو 1.5 mg/kg مرة يومياً) — **وفي CrCl < 30: يُخفض لـ 1 mg/kg مرة واحدة يومياً فقط!**',
        duration: 'بدء فوري / طوال الحمل',
        role: 'er_stat',
      },
      {
        drug: 'للخروج والمنزل (غير حامل، CrCl ≥ 30): Xarelto / Rivarospire (Rivaroxaban) أو Eliquis (Apixaban)',
        dose: 'Rivaroxaban: **15mg كل 12 ساعة × 21 يوم ثم 20mg يومياً مع الأكل** · أو Apixaban: **10mg كل 12س × 7 أيام ثم 5mg كل 12س**',
        duration: '3 شهور على الأقل',
        role: 'first_line',
      },
    ],
    alternatives: [
      'في Massive PE مع هبوط ضغط/صدمة: حجز ICU ومذيب جلطة (Alteplase 100mg IV خلال ساعتين).',
      'في الفشل الكلوي الشديد (CrCl < 15) أو متلازمة APS الثلاثية: Unfractionated Heparin ثم Warfarin (Marevan) بمتابعة INR 2–3.',
    ],
    neverDo: [
      'ممنوع تماماً DOACs (Rivaroxaban / Apixaban) أو Warfarin في الحامل — Clexane فقط طوال الحمل!',
      'لا تطلب D-dimer في الاحتمال المرتفع (Wells مرتفع) — اذهب مباشرةً للـ Duplex أو CTPA!',
    ],
    disposition: 'حجز لجميع حالات PE والـ DVT الواسع أو المصحوب بنقص أكسجين/ضغط؛ خروج للـ DVT البسيط المستقر بمتابعة قريبة.',
    patientAdvice: [
      'الالتزام التام بموعد قرص السيولة؛ توجه للطوارئ فوراً عند أي نزيف غير طبيعي أو نهجان مفاجئ.',
    ],
    redFlags: ['ضيق نفس مفاجئ وهبوط ضغط (Massive PE)', 'نزيف هضمي أو بولي أو صداع عنيف مع أدوية السيولة'],
    evidenceSource: 'ESC PE / CHEST VTE',
  },
  {
    id: 'rx-55',
    title: 'ضبط السكري من النوع الثاني في العيادة (Type 2 Diabetes — Modern ADA)',
    category: 'باطنة وقلب وغدد',
    rotation: 'internal',
    setting: 'clinic',
    complaint: 'تشخيص جديد أو متابعة لـ T2DM (HbA1c ≥ 6.5%، صائم ≥ 126) بدون DKA أو هزال شديد',
    prescription: [
      {
        drug: 'Cidophage / Glucophage XR (Metformin) — الخط الأول (لو eGFR ≥ 30)',
        dose: 'ابدأ 500mg مساءً مع العشاء وارفع تدريجياً إلى 1000mg كل 12 ساعة (الـ XR أقل مغصاً وإسهالاً!)',
        duration: 'مستمر',
        role: 'first_line',
      },
      {
        drug: 'لمرضى القلب أو فشل القلب أو الكلى (eGFR ≥ 20): Jardiance / Empacoza 10mg أو Forxiga 10mg (SGLT2i)',
        dose: 'قرص 10mg مرة واحدة صباحاً (يحمي القلب والكلى بشكل مذهل حتى بصرف النظر عن HbA1c!)',
        duration: 'مستمر',
        role: 'first_line',
        egpNote: 'بدائل مصرية اقتصادية متوفرة بنفس المادة: Empacoza / Mellitofix / Dapagliflozin',
      },
      {
        drug: 'بديل اقتصادي إضافي (بحذر من هبوط السكر): Diamicron MR 30–60mg أو Janumet/Galvus Met (DPP-4i)',
        dose: 'تُضبط حسب HbA1c بعد 3 شهور (هدف عام HbA1c < 7%، وللمسنين < 7.5–8%)',
        duration: 'مستمر',
        role: 'alternative',
      },
    ],
    alternatives: [
      'لو HbA1c > 10% أو RBS ≥ 300 مع نقص وزن وعطش شديد: ابدأ إنسولين قاعدي (Lantus / Toujeo) مباشرةً!',
    ],
    neverDo: [
      'ممنوع تماماً Metformin مع eGFR < 30 أو AKI أو DKA أو قبل صبغة الأشعة!',
      'أوقف SGLT2i (Forxiga/Jardiance) مؤقتاً أثناء المرض الشديد/القيء/الجراحة لمنع Euglycemic DKA!',
    ],
    disposition: 'متابعة HbA1c كل 3 شهور + فحص سنوي لقاع العين وزلال البول (UACR) والقدمين والدهون (Statin لـ ≥ 40 سنة!).',
    patientAdvice: [
      'المشي 150 دقيقة أسبوعياً وتقليل السكريات والعيش الأبيض أهم من مضاعفة الأقراص؛ افحص قدميك يومياً.',
    ],
    redFlags: ['RBS > 300 مع قيء أو أسيتون (DKA/HHS)', 'قرحة أو جرح بالقدم', 'هبوط سكر متكرر < 70'],
    evidenceSource: 'ADA Standards of Care 2025',
  },
  {
    id: 'rx-56',
    title: 'أزمة تكسير أنيميا الفول الحادة في مصر (G6PD Hemolytic Crisis)',
    category: 'باطنة وقلب وغدد',
    rotation: 'emergency',
    setting: 'er',
    complaint: 'شحوب مفاجئ + صفراء + بول غامق كلون الشاي خلال 24–72 ساعة من أكل الفول/الطعمية أو دواء محفز',
    prescription: [
      {
        drug: '1) وقف المحفز فوراً + محاليل وريدية (Normal Saline / Ringer) لحماية الكلى وإدرار البول',
        dose: 'سحب CBC + Retics + Bilirubin + LDH + فصيلة وتوافق (ملاحظة: تحليل إنزيم G6PD يؤجّل 3 شهور بعد الأزمة!)',
        duration: 'طوارئ STAT',
        role: 'er_stat',
      },
      {
        drug: '2) نقل كرات دم مكدسة (PRBCs): لو Hb < 7 (أو < 9 مع تكسير مستمر / تسرع نبض / خمول)',
        dose: 'أطفال: 10–15 ml/kg ببطء خلال 3–4 ساعات · بالغين: كيس إلى كيسين حسب Hb والاستجابة',
        duration: 'بالمستشفى',
        role: 'first_line',
      },
      {
        drug: '3) Folic Acid 1–5mg يومياً لدعم نخاع العظم في تكوين كرات دم جديدة',
        dose: 'قرص يومياً بعد استقرار الأزمة',
        duration: '2–4 أسابيع',
        role: 'adjunct',
      },
    ],
    alternatives: [
      'البدائل الآمنة لمرضى G6PD: Paracetamol (بالجرعة العادية)، Amoxicillin / Augmentin / Cephalosporins / Azithromycin.',
    ],
    neverDo: [
      'قائمة الممنوعات القاتلة في مصر: الفول والبقوليات، Septrin (Sulfa)، Nitrofurantoin (Uvamin)، Ciprofloxacin، Aspirin جرعة عالية، Novalgin، وأقراص النفتالين!',
      'لا تعتمد على نتيجة إنزيم G6PD الطبيعية أثناء الأزمة الحادة (تظهر طبيعية كاذباً بسبب ارتفاع Reticulocytes!).',
    ],
    disposition: 'حجز ومتابعة Hb كل 6–12 ساعة ولون البول حتى ثبات الهيموجلوبين وتسليم قائمة الممنوعات مكتوبة للأسرة.',
    patientAdvice: [
      'سلّم الأسرة كارتاً مكتوباً بالأدوية والأطعمة الممنوعة لإظهاره لأي طبيب أو صيدلي مستقبلاً.',
    ],
    redFlags: ['هبوط سريع بـ Hb أو نهجان وتسرع نبض شديد', 'قلة إدرار البول (AKI من الهيموجلوبين الحر)', 'خمول أو هبوط ضغط'],
    evidenceSource: 'BSH / WHO G6PD',
  },
  {
    id: 'rx-57',
    title: 'التيفود والبروسيلا في مصر وفخ تحليل Widal (Enteric Fever & Brucellosis)',
    category: 'باطنة وقلب وغدد',
    rotation: 'internal',
    setting: 'clinic',
    complaint: 'تيفود: سخونية متدرجة > 5–7 أيام + ألم بطن + مزرعة دم إيجابية · بروسيلا: حمى متموجة وتعرق ليلي وآلام مفاصل + تعرض للبن غير مبستر',
    prescription: [
      {
        drug: 'التيفود غير المضاعف: Zithromax / Zisrocin (Azithromycin)',
        dose: 'بالغين: 1g يوم 1 ثم 500mg يومياً × 6 أيام · أطفال: 20 mg/kg/day × 7 أيام (أقصى 1g/يوم)',
        duration: '7 أيام',
        role: 'first_line',
      },
      {
        drug: 'التيفود الشديد (حجز): Cefaxone (Ceftriaxone) 2g IV كل 24 ساعة',
        dose: 'للأطفال 75–100 mg/kg/day IV (أقصى 2–4g)',
        duration: '10–14 يوم',
        role: 'alternative',
      },
      {
        drug: 'البروسيلا (الحمى المالطية): Doxycycline 100mg كل 12س + Rifampicin 600–900mg يومياً (أو Gentamicin أول 7–14 يوم)',
        dose: 'كورس مزدوج إلزامي لـ 6 أسابيع لمنع الانتكاس! (في الحمل والأطفال < 8 سنوات: Septrin + Rifampicin)',
        duration: '6 أسابيع كاملة',
        role: 'first_line',
      },
    ],
    alternatives: [
      'في التيفود المقاوم (XDR): Meropenem IV في المستشفى حسب المزرعة.',
    ],
    neverDo: [
      'ممنوع تماماً صرف مضادات تيفود لمجرد تحليل Widal 1/160 بدون صورة سريرية أو مزرعة دم (أكبر فخ شائع في مصر!).',
      'ممنوع علاج البروسيلا بدواء واحد فقط (نسبة الانتكاس تفوق 40%!).',
    ],
    disposition: 'حجز فوري في التيفود عند هذيان، نزيف معوي، ألم بطن حاد (ثقب معوي!)، أو عدم تحمل فموي.',
    patientAdvice: [
      'غلي اللبن تماماً والابتعاد عن الجبن القريش غير المبستر وغسل اليدين جيداً يمنعان البروسيلا والتيفود.',
    ],
    redFlags: ['ألم بطن حاد مفاجئ وتحجر (ثقب معوي بالتيفود)', 'نزيف شرجي أو تشوش وعي', 'التهاب مفاصل فقري أو صمام قلب بالبروسيلا'],
    evidenceSource: 'WHO / CDC Enteric & Brucella',
  },

  // --- مسالك وكلى (+2 -> 5 total) ---
  {
    id: 'rx-58',
    title: 'القصور الكلوي الحاد في الاستقبال (Acute Kidney Injury — AKI Bundle)',
    category: 'مسالك وكلى',
    rotation: 'emergency',
    setting: 'er',
    complaint: 'ارتفاع حاد في الكرياتينين (≥ 0.3 خلال 48س أو ≥ 1.5 ضعف القاعدة) أو قلة بول < 0.5 ml/kg/hr لمدة ≥ 6 ساعات',
    prescription: [
      {
        drug: '1) أوقف فوراً كل الأدوية السامة للكلى: NSAIDs، ACEi/ARBs، Metformin، Aminoglycosides، والصبغات!',
        dose: 'مع سحب K+ و ABG و ECG فوري (استبعاد Hyperkalemia) + سونار كلى ومثانة لاستبعاد الانسداد!',
        duration: 'فوري STAT',
        role: 'er_stat',
      },
      {
        drug: '2) لو Pre-renal (جفاف/نزيف/إسهال): محاليل متوازنة (Ringer Lactate / Saline) مع متابعة إدرار البول',
        dose: 'ولو Post-renal (احتباس بول/تضخم بروستاتا): تركيب قسطرة فولي فوراً ومراقبة Post-obstructive Diuresis!',
        duration: 'حسب الحالة الحجمية',
        role: 'first_line',
      },
      {
        drug: '3) دواعي الغسيل الكلوي الطارئ (AEIOU): Acidosis < 7.1 · K+ > 6.5 مقاوم · Overload مقاوم · Uremia (التهاب تامور/غيبوبة)',
        dose: 'تنسيق فوري مع استشاري الكلى ووحدة الغسيل الطارئ',
        duration: 'طوارئ',
        role: 'er_stat',
      },
    ],
    alternatives: [
      'عدل جرعات كل المضادات الحيوية ومضادات التجلط (Clexane) وفق تصفية الكرياتينين الحالية!',
    ],
    neverDo: [
      'ممنوع إعطاء Lasix روتينياً لمريض AKI جاف (يفاقم تلف الكلى!) — Lasix فقط لو في زيادة سوائل/ارتشاح رئوي!',
      'ممنوع إعطاء سوائل غزيرة لمريض AKI يعاني ارتشاحاً رئوياً أو انقطاع بول تام.',
    ],
    disposition: 'حجز باطنة/كلى لكل AKI مرحلة 2–3 أو انسداد بولي أو ارتفاع K+ أو حماض.',
    patientAdvice: [
      'ممنوع المسكنات (Voltaren / Cataflam / Ketolac / Brufen) نهائياً لمرضى الكلى — استخدم Paracetamol فقط.',
    ],
    redFlags: ['K+ ≥ 6.0 أو تغيرات ECG', 'نهجان وارتشاح رئوي لا يستجيب لـ Lasix', 'احتكاك تاموري أو تشوش وعي يوريمي'],
    evidenceSource: 'KDIGO AKI Guideline',
  },
  {
    id: 'rx-59',
    title: 'احتباس البول الحاد وتضخم البروستاتا الحميد (Acute Urinary Retention & BPH)',
    category: 'مسالك وكلى',
    rotation: 'surgery',
    setting: 'both',
    complaint: 'رجل مسن بألم حاد فوق العانة وعدم قدرة على التبول مع مثانة ممتلئة محسوسة بالبطن',
    prescription: [
      {
        drug: '1) في الاستقبال: تركيب قسطرة بولية معقمة (Foley Catheter 16–18 Fr) بلطف وتفريغ المثانة',
        dose: 'سجّل حجم البول الخارج أول 15 دقيقة وافحص الكرياتينين (مراقبة Post-obstructive Diuresis لو خرج > 200 ml/hr لعدة ساعات!)',
        duration: 'إجراء فوري STAT',
        role: 'er_stat',
      },
      {
        drug: '2) Tamsulin / Omnic OCAS 0.4mg (Tamsulosin — Alpha-1 Blocker)',
        dose: 'كبسولة 0.4mg مرة واحدة مساءً بعد العشاء (يرفع نسبة نجاح محاولة إزالة القسطرة TWOC بعد 3 أيام!)',
        duration: 'مستمر (متابعة مسالك)',
        role: 'first_line',
      },
      {
        drug: 'للبروستاتا الكبيرة > 40g بالعيادة: إضافة Proscar / Finasteride 5mg (أو Duodart مركّب)',
        dose: 'قرص يومياً (يقلص حجم البروستاتا خلال 3–6 شهور)',
        duration: 'مستمر',
        role: 'adjunct',
      },
    ],
    alternatives: [
      'لو فشلت القسطرة العادية أو وجود نزيف من فتحة البول بعد حادث (اشتباه قطع مجرى البول): استدعِ المسالك فوراً لتركيب قسطرة فوق العانة (Suprapubic)!',
    ],
    neverDo: [
      'ممنوع تماماً دفع القسطرة بالقوة عند وجود مقاومة شديدة أو دم بفتحة البول بعد حادث حوض!',
      'أوقف الأدوية المسببة لاحتباس البول (Congestal / Antihistamines / Buscopan / مضادات الكولين).',
    ],
    disposition: 'خروج مع القسطرة و Tamsulosin لو الكلى طبيعية بدون عدوى وموعد عيادة مسالك بعد 3 أيام لـ TWOC؛ حجز لو AKI أو Urosepsis.',
    patientAdvice: [
      'تجنّب أدوية البرد المزيلة للاحتقان (Congestal) واحرص على تثبيت كيس البول أسفل مستوى المثانة.',
    ],
    redFlags: ['سخونية ورعشة (Urosepsis)', 'ارتفاع الكرياتينين أو إدرار بول غزير جداً > 200 ml/hr', 'نزيف دموي غزير بجلطات بالبول'],
    evidenceSource: 'EAU / AUA BPH',
  },

  // --- أطفال وحديثي الولادة (+6 -> 12 total) ---
  {
    id: 'rx-60',
    title: 'التهاب اللوزتين البكتيري في الأطفال بالوزن (Pediatric GAS Tonsillitis)',
    category: 'أطفال وحديثي الولادة',
    rotation: 'pediatrics',
    setting: 'clinic',
    complaint: 'طفل ≥ 3 سنوات بحرارة عالية + صديد على اللوزتين + تضخم غدد عنقية بدون كحة أو رشح (مثال لوزن 12 كجم)',
    prescription: [
      {
        drug: 'E-Mox / Biomox شراب 250mg/5ml (Amoxicillin — الخط الأول العالمي!)',
        dose: '**50 mg/kg/day مقسمة كل 12 ساعة** (أقصى 1g/يوم) — مثال 12 كجم = **300mg (= 6 سم) كل 12 ساعة**',
        duration: '10 أيام كاملة إلزامي',
        role: 'first_line',
        egpNote: 'بديل الجرعة الواحدة عند صعوبة الالتزام: Retarpen / Benzathine Penicillin IM (600,000u < 27 كجم · 1.2M ≥ 27 كجم)',
      },
      {
        drug: 'Cetal شراب 250mg/5ml (أو Brufen 100mg/5ml لعمر ≥ 6 شهور بدون جفاف)',
        dose: 'Cetal 15 mg/kg/dose كل 6 ساعات (لوزن 12 كجم = 180mg = **3.6 سم**)',
        duration: '3–5 أيام',
        role: 'adjunct',
      },
    ],
    alternatives: [
      'حساسية بنسلين غير شديدة: Cephalexin (Ceporex 250mg/5ml: 40 mg/kg/day ÷ 2 × 10 أيام).',
      'حساسية بنسلين شديدة: Azithromycin (Zithromax / Zithrokan 200mg/5ml: **12 mg/kg/day × 5 أيام** — مثال 12 كجم = 144mg = 3.6 سم يومياً).',
    ],
    neverDo: [
      'ممنوع اختصار كورس Amoxicillin إلى 5 أو 7 أيام في أطفال مصر (خطر الحمى الروماتيزمية لا يزال قائماً!).',
      'التهاب الحلق في طفل < 3 سنوات مع رشح وكحة غالباً فيروسي ولا يحتاج مضاداً حيوياً.',
    ],
    disposition: 'علاج منزلي مع تحسن متوقع خلال 24–48 ساعة؛ تحويل ENT عاجل عند خراج حول اللوزة أو عدم بلع اللعاب.',
    patientAdvice: [
      'أكملي الـ 10 أيام كاملة بالسرنجة المدرجة حتى لو نزل السخونية والطفل بقى كويس بعد يومين.',
    ],
    redFlags: ['صعوبة تنفس أو سيلان لعاب أو عدم قدرة على فتح الفم', 'جفاف ورفض السوائل تماماً', 'عدم هبوط الحرارة بعد 48 ساعة'],
    evidenceSource: 'AAP / IDSA GAS Pharyngitis',
  },
  {
    id: 'rx-61',
    title: 'التهاب الأذن الوسطى الحاد في الأطفال بالوزن (Pediatric AOM)',
    category: 'أطفال وحديثي الولادة',
    rotation: 'pediatrics',
    setting: 'clinic',
    complaint: 'طفل بألم حاد بالأذن وبكاء وحمى وبروز واحمرار بطبلة الأذن (مثال لوزن 12 كجم)',
    prescription: [
      {
        drug: 'E-Mox / Biomox شراب 250mg/5ml (High-Dose Amoxicillin — الخط الأول!)',
        dose: '**80–90 mg/kg/day مقسمة كل 12 ساعة** — مثال 12 كجم = ~500mg (**10 سم كل 12 ساعة**؛ أو 500mg قرص مضغ/شراب عالي)',
        duration: '10 أيام (< سنتين) · 5–7 أيام (≥ سنتين)',
        role: 'first_line',
      },
      {
        drug: 'لو أخذ Amoxicillin آخر 30 يوماً أو مع التهاب عين صديدي: Augmentin ES-600 (وليس 457!)',
        dose: '**90 mg/kg/day من تركيز ES-600 (600mg/5ml — نسبة 14:1)** — مثال 12 كجم = **4.5 سم كل 12 ساعة**',
        duration: '7–10 أيام',
        role: 'alternative',
        egpNote: 'تحذير مهم: تركيز 457mg/5ml لا يصلح لجرعة 90 mg/kg/day لأنه يضاعف الكلافولانيك ويسبب إسهالاً شديداً!',
      },
      {
        drug: 'Cetal 250mg/5ml أو Brufen 100mg/5ml (≥ 6 شهور)',
        dose: 'تسكين الألم بانتظام أول 48 ساعة (أهم خطوة لإراحة الطفل!)',
        duration: '3–5 أيام',
        role: 'adjunct',
      },
    ],
    alternatives: [
      'حساسية بنسلين غير شديدة: Cefdinir / Cefuroxime (Zinnat) · حساسية شديدة: Ceftriaxone 50mg/kg IM × 1–3 أيام أو Azithromycin.',
    ],
    neverDo: [
      'ممنوع حساب جرعة 90 mg/kg/day من Augmentin 457 (استخدم ES-600 فقط للجرعة العالية!).',
      'ممنوع تقطير زيوت دافئة أو أعشاب داخل أذن الطفل.',
    ],
    disposition: 'علاج منزلي مع متابعة بعد 48–72 ساعة لو استمر الألم أو الحرارة؛ حجز ENT لو اشتباه Mastoiditis.',
    patientAdvice: [
      'الألم يبدأ في التحسن خلال 24–48 ساعة؛ حافظي على أنف الطفل نظيفاً بالمحلول الملحي.',
    ],
    redFlags: ['تورم واحمرار وبروز خلف الأذن (Mastoiditis)', 'خمول شديد أو تيبس رقبة', 'قيء متكرر ورفض الشرب'],
    evidenceSource: 'AAP AOM Guideline',
  },
  {
    id: 'rx-62',
    title: 'الالتهاب الرئوي في الأطفال — منزلي vs حجز (Pediatric Pneumonia — WHO)',
    category: 'أطفال وحديثي الولادة',
    rotation: 'pediatrics',
    setting: 'both',
    complaint: 'سخونية + كحة + سرعة تنفس حسب السن (< شهرين ≥ 60، 2–12م ≥ 50، 1–5س ≥ 40) — مثال لوزن 12 كجم',
    prescription: [
      {
        drug: 'علاج منزلي (مصحصح، يرضع، SpO2 ≥ 92%، بدون سحب ضلوع شديد): E-Mox / Biomox (Amoxicillin)',
        dose: '**80–90 mg/kg/day مقسمة كل 12 ساعة** لمدة 5 أيام (مثال 12 كجم = ~500mg كل 12 ساعة)',
        duration: '5 أيام',
        role: 'first_line',
      },
      {
        drug: 'أطفال ≥ 5 سنوات مع اشتباه Atypical (Mycoplasma): إضافة Zithromax / Zithrokan 200mg/5ml',
        dose: '10 mg/kg يوم 1 ثم 5 mg/kg أيام 2–5 (أقصى 500mg يوم 1 ثم 250mg)',
        duration: '5 أيام',
        role: 'adjunct',
      },
      {
        drug: 'حجز القسم (SpO2 < 90–92% أو سحب ضلوع شديد أو عمر < 3–6 شهور): أكسجين + Ampicillin أو Cefaxone IV',
        dose: 'Ceftriaxone 50–75 mg/kg/day IV (أو **Cefotaxime + Ampicillin** لو حديث ولادة ≤ 28 يوماً!)',
        duration: 'أثناء الحجز ثم فموي',
        role: 'er_stat',
      },
    ],
    alternatives: [
      'لو الطفل غير مطعّم أو اشتباه Staph/Empyema: أضف Augmentin (منزلي) أو Vancomycin/Clindamycin (بالمستشفى).',
    ],
    neverDo: [
      'ممنوع تماماً Ceftriaxone في حديثي الولادة ≤ 28 يوماً (استخدم Cefotaxime + Ampicillin!).',
      'لا تؤجل حجز طفل عنده Grunting أو سحب ضلوع شديد أو SpO2 < 92% أو قيء مستمر.',
    ],
    disposition: 'متابعة إلزامية خلال 48 ساعة في المنزلي؛ حجز فوري عند نقص الأكسجين أو سن < 3–6 شهور أو صعوبة رضاعة.',
    patientAdvice: [
      'احسبي سرعة تنفس الطفل وهو هادئ، وأعطيه سوائل دافئة وخافض حرارة Paracetamol وراجعي فوراً لو زاد النهجان.',
    ],
    redFlags: ['SpO2 < 92% أو زرقة حول الفم', 'سحب ضلوع شديد أو صوت أنة (Grunting)', 'خمول أو عدم قدرة على الشرب والرضاعة'],
    evidenceSource: 'WHO / PIDS Pneumonia',
  },
  {
    id: 'rx-63',
    title: 'نوبة الربو الحادة في الأطفال (Pediatric Acute Asthma Exacerbation)',
    category: 'أطفال وحديثي الولادة',
    rotation: 'pediatrics',
    setting: 'er',
    complaint: 'طفل > سنتين بنهجان وتزييق بالصدر (Wheezing) وضيق نفس (مثال لوزن 15 كجم)',
    prescription: [
      {
        drug: '1) جلسات بالاستقبال: Farcolin (Salbutamol 5mg/ml) + Atrovent (Ipratropium) بالأكسجين',
        dose: '**Farcolin 0.15 mg/kg (أدنى 2.5mg = 0.5 سم، أقصى 5mg = 1 سم)** + **Atrovent (250mcg < 20 كجم · 500mcg ≥ 20 كجم)** كل 20 د × 3 جلسات أول ساعة!',
        duration: 'أول ساعة بالاستقبال',
        role: 'er_stat',
      },
      {
        drug: '2) كورتيزون فموي مبكر: Predsol Forte شراب 15mg/5ml (Prednisolone)',
        dose: '**1–2 mg/kg/day** مرة صباحاً (أقصى 40mg < 12 سنة) — مثال 15 كجم = 22.5–30mg (= **7.5–10 سم**)',
        duration: '3–5 أيام فقط',
        role: 'first_line',
      },
      {
        drug: '3) في النوبة الشديدة المقاومة: MgSO4 10% IV (أمبول مصري 1g/10ml)',
        dose: '**50 mg/kg (= 0.5 ml/kg من تركيز 10%، أقصى 2g = 20 سم)** بالتنقيط البطيء خلال 20 دقيقة تحت مونيتور',
        duration: 'جرعة إنقاذ STAT',
        role: 'er_stat',
      },
    ],
    alternatives: [
      'عند الخروج المستقر: بخاخ Ventolin/Farcolin عبر Spacer + بدء/رفع بخاخ كورتيزون واقٍ (Flixotide/Pulmicort) حسب GINA.',
    ],
    neverDo: [
      'لا تؤخر الكورتيزون الفموي في النوبة المتوسطة والشديدة (يحتاج 4 ساعات ليبدأ مفعوله ويمنع الحجز!).',
      'ممنوع تماماً المهدئات وممنوع المضادات الحيوية الروتينية في نوبة الربو بدون دليل التهاب رئوي بكتيري.',
    ],
    disposition: 'حجز إذا بقي SpO2 < 92–94% أو سحب ضلوع أو حاجة لجلسات كل < 3–4 ساعات بعد أول ساعة؛ PICU مع Silent Chest أو نعاس.',
    patientAdvice: [
      'استخدمي Spacer (أيرو تشامبر) مع البخاخة في البيت؛ مفعولها يعادل النيبولايزر في النوبات البسيطة.',
    ],
    redFlags: ['صمت الصدر (Silent Chest) أو عدم القدرة على الكلام/البكاء', 'SpO2 < 92% أو زرقة', 'خمول أو إرهاق عضلات التنفس'],
    evidenceSource: 'GINA 2024 / PALS Asthma',
  },
  {
    id: 'rx-64',
    title: 'التهاب مجرى البول في الأطفال بالوزن (Pediatric UTI)',
    category: 'أطفال وحديثي الولادة',
    rotation: 'pediatrics',
    setting: 'both',
    complaint: 'حرارة غير مفسرة أو حرقان بول وتكرار مع عينة بول نظيفة (Clean Catch / Catheterization — وليس عينة كيس للمزرعة!)',
    prescription: [
      {
        drug: 'علاج منزلي (> 3 شهور، مستقر، يتحمل الفموي): Suprax / Ximacef شراب 100mg/5ml (Cefixime)',
        dose: '**8 mg/kg/day مرة واحدة يومياً** (مثال 15 كجم = 120mg = **6 سم مرة يومياً** — لعمر ≥ 6 شهور)',
        duration: '7–10 أيام (مع حرارة) · 3–5 (مثانة)',
        role: 'first_line',
      },
      {
        drug: 'البديل الأول (< 6 شهور أو بديل اقتصادي): Augmentin 457mg/5ml أو Ceporex 250mg/5ml',
        dose: 'Augmentin 45 mg/kg/day ÷ 2 (مثال 15 كجم = 4.2 سم كل 12س) · أو Ceporex 50 mg/kg/day ÷ 3',
        duration: '7–10 أيام',
        role: 'alternative',
      },
      {
        drug: 'حجز القسم (< 3 شهور أو قيء مستمر أو طفل مجهد): Cefaxone 50–75 mg/kg/day IV',
        dose: 'وفي حديثي الولادة ≤ 28 يوماً: **Cefotaxime + Ampicillin** (وممنوع Ceftriaxone!)',
        duration: 'حتى زوال الحرارة 24–48س ثم فموي',
        role: 'er_stat',
      },
    ],
    alternatives: [
      'أطلب سونار على الكلى والمثانة (RBUS) بعد أول UTI مصحوب بسخونية في الأطفال < سنتين!',
    ],
    neverDo: [
      'ممنوع تشخيص UTI وتأكيد مزرعة البول من كيس جمع البول (Urine Bag — نسبة التلوث > 80%!).',
      'ممنوع Nitrofurantoin في التهاب البول المصحوب بحرارة في الأطفال (لا يصل للكلية!).',
    ],
    disposition: 'حجز إجباري لعمر < 3 شهور أو قيء مستمر أو علامات تسمم؛ خروج مع مراجعة نتيجة المزرعة بعد 48 ساعة للباقي.',
    patientAdvice: [
      'أكثري من السوائل وعالجي الإمساك إن وجد (الإمساك أكبر سبب لتكرار عدوى البول في الأطفال!).',
    ],
    redFlags: ['عمر < 3 شهور وسخونية', 'قيء متكرر ورفض الشرب', 'عدم نزول الحرارة خلال 48 ساعة من المضاد'],
    evidenceSource: 'AAP / NICE Pediatric UTI',
  },
  {
    id: 'rx-65',
    title: 'الجديري المائي، الحصف الجلدي، والجرب في الأطفال (Varicella, Impetigo & Scabies)',
    category: 'أطفال وحديثي الولادة',
    rotation: 'pediatrics',
    setting: 'clinic',
    complaint: 'أشهر 3 أمراض جلدية يومية في عيادة الأطفال بمصر',
    prescription: [
      {
        drug: '1) الجديري المائي (Chickenpox): Cetal (Paracetamol) فقط + Calamine غسول + مضاد هيستامين للحكة',
        dose: 'Cetal 15 mg/kg كل 6س + Zyrtec/Claritine للحكة (و Acyclovir فموي خلال 24س فقط لـ > 12 سنة أو إكزيما/مناعة ضعيفة)',
        duration: 'حتى جفاف الحويصلات (7–10 أيام)',
        role: 'first_line',
      },
      {
        drug: '2) الحصف الجلدي (Impetigo — قشور عسلية): Fucidin (Fusidic Acid) أو Bactroban كريم',
        dose: 'دهان 3 مرات يومياً (لو واسع الانتشار: Ceporex أو Augmentin فموياً × 7 أيام)',
        duration: '5–7 أيام',
        role: 'first_line',
      },
      {
        drug: '3) الجرب (Scabies — حكة ليلية بالأسرة): Ectomethrin / Permethrin 5% كريم',
        dose: 'دهان كامل الجسم من الرقبة للقدمين (ومن الرأس للرضّع) لـ 8–12 ساعة مساءً **لكل الأسرة مع تكرار بعد 7 أيام!**',
        duration: 'دهان يوم 1 + إعادة يوم 7',
        role: 'first_line',
      },
    ],
    alternatives: [
      'التهاب الحفاضات (Napkin Dermatitis): كريم Zinc Oxide سميك (Sudocrem / Sanosan) + كريم Miconazole لو فطريات بالثنايا (لون أحمر لامع مع نقاط جانبية Satellite lesions).',
    ],
    neverDo: [
      'ممنوع تماماً Brufen (Ibuprofen) أو Aspirin في الجديري المائي (خطر Necrotizing Fasciitis و Reye Syndrome قاتل!) — Paracetamol فقط!',
      'ممنوع دهان الكورتيزون القوي على الحصف الجلدي أو الجرب أو الحفاضات.',
    ],
    disposition: 'علاج منزلي مع عزل طفل الجديري عن الحوامل والمواليد وضعاف المناعة حتى جفاف جميع الحويصلات.',
    patientAdvice: [
      'قص أظافر الطفل لمنع تلوث حبوب الجديري بالبكتيريا؛ وفي الجرب اغسل كل المفروشات والملابس بماء ساخن.',
    ],
    redFlags: ['احمرار وتورم متصاعد حول حبوب الجديري مع حرارة جديدة (عدوى بكتيرية ثانوية)', 'نهجان أو عدم توازن ومشي (Cerebellar Ataxia)'],
    evidenceSource: 'AAP / NICE Pediatric Derm',
  },

  // --- جراحة وعظام وجلدية (+7 -> 10 total) ---
  {
    id: 'rx-66',
    title: 'التهاب الزائدة الدودية الحاد بالاستقبال (Acute Appendicitis — Pre-op Orders)',
    category: 'جراحة وعظام وجلدية',
    rotation: 'surgery',
    setting: 'er',
    complaint: 'ألم ينتقل من حول السرة إلى الربع السفلي الأيمن (McBurney) مع غثيان وفقدان شهية وحرارة خفيفة وتأكيد بالسونار/CT',
    prescription: [
      {
        drug: '1) تحضير فوري: صيام NPO + كانيولا + Ringer Lactate (100–150 ml/hr) + Perfalgan 1g IV + اختبار حمل β-hCG لأي أنثى بسن الإنجاب!',
        dose: 'التسكين الآمن بـ Paracetamol لا يُخفي علامات البطن الحادة ولا يؤخر الجراحة!',
        duration: 'قبل العمليات STAT',
        role: 'er_stat',
      },
      {
        drug: '2) غير المضاعفة (Uncomplicated): جرعة مضاد وقائية وحيدة فقط قبل الشق بـ 30–60 د',
        dose: '**Cefaxone 1–2g IV + Flagyl 500mg IV** (أو Cefoxitin 2g IV) — **ولا يُستكمل المضاد بعد العملية!**',
        duration: 'جرعة واحدة فقط قبل الشق',
        role: 'first_line',
      },
      {
        drug: '3) المضاعفة (مثقوبة/خراج): استكمال المضاد الوريدي 3–5 أيام بعد التنظيف الجراحي',
        dose: 'Ceftriaxone 1–2g IV **مرة كل 24 ساعة** (وليس كل 12 ساعة!) + Metronidazole 500mg IV كل 8 ساعات',
        duration: '3–5 أيام بعد السيطرة',
        role: 'alternative',
      },
    ],
    alternatives: [
      'حساسية بنسلين/سيفالوسبورين شديدة: Ciprofloxacin 400mg IV + Metronidazole 500mg IV.',
    ],
    neverDo: [
      'ممنوع إغفال اختبار الحمل (β-hCG) لأي أنثى في سن الإنجاب بألم أسفل البطن الأيمن (استبعاد Ectopic Pregnancy!).',
      'ممنوع استمرار المضادات الحيوية بعد العملية في الزائدة غير المضاعفة، وممنوع وصف Ceftriaxone كل 12 ساعة للزائدة!',
    ],
    disposition: 'حجز جراحة عامة فوري لإجراء Laparoscopic Appendectomy خلال 24 ساعة.',
    patientAdvice: [
      'ممنوع الأكل أو الشرب أو تناول ملينات حتى يقيّم أخصائي الجراحة الحالة.',
    ],
    redFlags: ['تحجر كامل للبطن (Generalized Rigidity)', 'سخونية > 39°م وتسرع نبض وهبوط ضغط (Perforation / Sepsis)'],
    evidenceSource: 'WSES 2020 Appendicitis',
  },
  {
    id: 'rx-67',
    title: 'التهاب المرارة الحاد (Acute Calculous Cholecystitis)',
    category: 'جراحة وعظام وجلدية',
    rotation: 'surgery',
    setting: 'er',
    complaint: 'ألم مستمر > 6 ساعات بالربع العلوي الأيمن (RUQ) + Murphy Sign إيجابية + سخونية وارتفاع WBCs + سونار إيجابي',
    prescription: [
      {
        drug: '1) صيام NPO + كانيولا + محاليل متوازنة + تسكين: Ketolac 30mg IV/IM (أو Perfalgan 1g IV) + Danset 4mg للقيء',
        dose: 'اسحب CBC، ALT/AST، Bilirubin (Direct/Total)، ALP، و Lipase لاستبعاد حصوة القناة المرارية والبنكرياس',
        duration: 'أوامر استقبال STAT',
        role: 'er_stat',
      },
      {
        drug: '2) مضاد حيوي وريدي: Cefaxone 1–2g IV كل 24س + Flagyl 500mg IV كل 8س (أو Unasyn 3g IV كل 6س)',
        dose: 'يغطي بكتيريا الأمعاء واللاهوائيات (وفي الشديد/المستشفيات: Tazocin أو Meropenem)',
        duration: 'حتى الجراحة / 4–5 أيام',
        role: 'first_line',
      },
    ],
    alternatives: [
      'استئصال المرارة بالمنظار مبكراً (Early Laparoscopic Cholecystectomy) خلال أول 72 ساعة هو الخيار الذهبي.',
    ],
    neverDo: [
      'لا تؤخر ERCP العاجل إذا وجد ثالوث Charcot (سخونية + صفراء + ألم RUQ = Acute Cholangitis قاتل!).',
    ],
    disposition: 'حجز جراحة عامة؛ المغص المراري البسيط (< 6س بدون سخونية أو التهاب بالسونار) يخرج بمسكن لعيادة الجراحة.',
    patientAdvice: [
      'تجنّب الأطعمة الدسمة والمقلية تماماً لحين إجراء الجراحة.',
    ],
    redFlags: ['صفراء بالعين مع سخونية ورعشة (Acute Cholangitis)', 'هبوط ضغط وتشوش وعي (Reynolds Pentad)', 'ألم يمتد للظهر وارتفاع Lipase'],
    evidenceSource: 'Tokyo Guidelines 2018',
  },
  {
    id: 'rx-68',
    title: 'التهاب البنكرياس الحاد بالاستقبال (Acute Pancreatitis — WATERFALL Protocol)',
    category: 'جراحة وعظام وجلدية',
    rotation: 'surgery',
    setting: 'er',
    complaint: 'ألم حاد بأعلى البطن يمتد للظهر مع قيء عنيف وارتفاع Lipase ≥ 3 أضعاف الطبيعي (اعمل سونار مرارة فوراً!)',
    prescription: [
      {
        drug: '1) محاليل معتدلة (تجربة WATERFALL): Ringer Lactate بمعدل 1.5 ml/kg/hr فقط!',
        dose: 'مع بولس 10 ml/kg فقط لو في نقص سوائل واضح (تجنّب الضخ العنيف لأنه يسبب ارتشاحاً رئوياً!)',
        duration: 'أول 24–48 ساعة',
        role: 'er_stat',
      },
      {
        drug: '2) تسكين قوي: Perfalgan 1g IV + Opioids بالاستقبال عند اللزوم (Morphine / Fentanyl / Pethidine) + Danset 4mg IV',
        dose: 'تقييم متكرر للتنفس وإدرار البول (≥ 0.5 ml/kg/hr) والـ BUN/Hct',
        duration: 'أثناء الحجز',
        role: 'first_line',
      },
    ],
    alternatives: [
      'ابدأ التغذية الفموية الخفيفة مبكراً خلال 24–48 ساعة بمجرد تحمل الألم والقيء (لا تطيل الصيام!).',
    ],
    neverDo: [
      'ممنوع تماماً صرف مضاد حيوي وقائي روتيني في التهاب البنكرياس الحاد (يُعطى فقط عند إثبات Infected Necrosis أو Cholangitis!).',
      'تجنب ضخ 5–6 لتر محاليل عشوائياً في أول 24 ساعة.',
    ],
    disposition: 'حجز جراحة/باطنة للجميع؛ ICU فوراً لو فشل أعضاء (هبوط ضغط، SpO2 منخفض، Cr مرتفع) أو BISAP ≥ 3.',
    patientAdvice: [
      'في البنكرياس الناتج عن حصوات مرارة: استئصال المرارة في نفس الحجز بعد التحسن يمنع تكرار النوبة القاتلة.',
    ],
    redFlags: ['ضيق تنفس (ARDS) أو هبوط ضغط', 'ارتفاع الكرياتينين أو قلة البول', 'ارتفاع حرارة متأخر مع تدهور (Infected Necrosis)'],
    evidenceSource: 'ACG 2024 Acute Pancreatitis',
  },
  {
    id: 'rx-69',
    title: 'التهاب الجلد الخلوي غير الصديدي (Non-Purulent Cellulitis)',
    category: 'جراحة وعظام وجلدية',
    rotation: 'surgery',
    setting: 'clinic',
    complaint: 'احمرار وسخونة وتورم مؤلم بالساق أو الذراع بدون صديد أو خراج، والمريض مستقر بدون تسمم دموي',
    prescription: [
      {
        drug: 'Ceporex 500mg (Cephalexin) — أو Augmentin / Hibiotic 1g',
        dose: 'Cephalexin 500mg كل 6 ساعات — أو Augmentin 1g كل 12 ساعة (ارسم حدود الاحمرار بقلم لمتابعة الانتشار!)',
        duration: '5–7 أيام',
        role: 'first_line',
      },
      {
        drug: 'حساسية بنسلين أو اشتباه MRSA: Dalacin C / Clindamycin 300–450mg',
        dose: 'كبسولة كل 8 ساعات',
        duration: '5–7 أيام',
        role: 'alternative',
      },
      {
        drug: 'رفع الطرف المصاب + Cetal 1g للألم + علاج فطريات بين الأصابع (Tinea Pedis) إن وجدت!',
        dose: 'علاج تشققات بين الأصابع بكريم Terbinafine (Lamisil) يمنع تكرار Cellulitis الساق!',
        duration: 'يومي',
        role: 'adjunct',
      },
    ],
    alternatives: [
      'حجز ومضاد وريدي (سخونية عالية، سرعة انتشار، سكر غير منضبط): Unasyn 3g IV q6h أو Cefazolin / Ceftriaxone (+ Vancomycin لو MRSA).',
    ],
    neverDo: [
      'لا تخلط بين Cellulitis وبين DVT (افحص الوريد لو تورم بالساق بدون احمرار جلدي واضح!) أو Necrotizing Fasciitis (ألم مبرح يفوق شكل الجلد + فقاعات/فرقعات غاز ← جراحة فورية!).',
    ],
    disposition: 'علاج منزلي مع مراجعة بعد 48 ساعة للتأكد من تراجع الاحمرار عن الخط المرسوم؛ حجز عند السخونية الشديدة أو التدهور.',
    patientAdvice: [
      'ارفع الساق على مخدات قدر الإمكان، راقب الخط المرسوم، وجفف بين أصابع القدمين جيداً.',
    ],
    redFlags: ['ألم شديد لا يتناسب مع شكل الجلد أو فقاعات داكنة (Necrotizing Fasciitis!)', 'سخونية عالية ورعشة وهبوط ضغط', 'تمدد سريع للاحمرار خلال ساعات'],
    evidenceSource: 'IDSA SSTI',
  },
  {
    id: 'rx-70',
    title: 'عدوى القدم السكري بالاستقبال والعيادة (Diabetic Foot Infection)',
    category: 'جراحة وعظام وجلدية',
    rotation: 'surgery',
    setting: 'both',
    complaint: 'قرحة أو جرح ملتهب بقدم مريض سكري — فحص النبض (DP/PT) وعمق القرحة (Probe-to-Bone) وأشعة X-ray إلزامي أولاً!',
    prescription: [
      {
        drug: 'عدوى خفيفة سطحية (نبض سليم، احمرار < 2 سم، بدون سخونية): Augmentin 1g أو Clindamycin 300mg',
        dose: 'Augmentin 1g كل 12 ساعة (أو Clindamycin 300–450mg كل 8 ساعات) + تنظيف وغيار يومي وتفريغ الضغط عن القدم (Offloading)!',
        duration: '7–14 يوم',
        role: 'first_line',
      },
      {
        drug: 'عدوى متوسطة/شديدة (حجز وتنظيف جراحي): Unasyn 3g IV كل 6س (أو Tazocin / Meropenem + Vancomycin)',
        dose: 'أخذ مسحة عميقة/عينة نسيج للمزرعة (وليس مسحة سطحية!) + ضبط السكر بالإنسولين',
        duration: 'أثناء الحجز (2–6 أسابيع لو عظم)',
        role: 'er_stat',
      },
    ],
    alternatives: [
      'لو غياب النبض أو برودة القدم أو اسوداد الأصابع: استشارة جراحة أوعية دموية عاجلة (Duplex / Angiography)!',
    ],
    neverDo: [
      'ممنوع تماماً كتابة مضاد حيوي لقدم سكري دون فحص نبض الشرايين وعمل X-ray لاستبعاد الغاز أو التهاب العظم (Osteomyelitis)!',
      'ممنوع أخذ مزرعة بمسحة قطنية سطحية من على الجلد (نتيجتها ملوثة وغير دقيقة!).',
    ],
    disposition: 'حجز فوري جراحة/أوعية في العدوى العميقة أو وجود غرغرينا/صديد عميق/غياب نبض/سخونية/DKA.',
    patientAdvice: [
      'ممنوع المشي حافياً أو الضغط على القدم المصابة، واضبط السكر بدقة يومياً.',
    ],
    redFlags: ['رائحة كريهة وصديد عميق أو فرقعات غاز بالقدم', 'اسوداد أصابع أو برودة القدم وغياب النبض', 'سخونية عالية أو ارتفاع شديد بالسكر'],
    evidenceSource: 'IWGDF / IDSA Diabetic Foot',
  },
  {
    id: 'rx-71',
    title: 'الشرخ الشرجي الحاد والبواسير (Anal Fissure & Hemorrhoids)',
    category: 'جراحة وعظام وجلدية',
    rotation: 'surgery',
    setting: 'clinic',
    complaint: 'شرخ: ألم حاد كالزجاج مع التبرز ونقط دم فاتح · بواسير: دم فاتح بدون ألم أو كتلة مؤلمة متجلطة (بعد استبعاد الخراج!)',
    prescription: [
      {
        drug: '1) الأساس للاثنين: مغطس ماء دافئ 15 د 2–3 مرات/يوم + ملين Lactulose (15–30ml) وألياف وماء',
        dose: 'منع الإمساك والحزق هو 70% من الشفاء!',
        duration: '4–6 أسابيع',
        role: 'first_line',
      },
      {
        drug: '2) للشرخ الشرجي: مرهم GTN 0.2% (أو Diltiazem 2% موضعي) + Lignocaine Gel قبل التبرز',
        dose: 'دهان موضعي كل 12 ساعة لإرخاء العضلة العاصرة وزيادة التروية (ملاحظة: GTN قد يسبب صداعاً خفيفاً)',
        duration: '6 أسابيع',
        role: 'first_line',
      },
      {
        drug: '3) للبواسير الحادة: Daflon 500mg (Diosmin) + كريم موضعي قصير (Procto-Glyvenol / Factu ≤ 7 أيام)',
        dose: 'Daflon في النوبة الحادة: 6 أقراص/يوم (4 أيام) ← 4 أقراص/يوم (3 أيام) ← قرصين/يوم',
        duration: '7–14 يوم',
        role: 'adjunct',
      },
    ],
    alternatives: [
      'الباسور الخارجي المتجلط المؤلم جداً خلال أول 72 ساعة: استئصال كامل للكتلة المتجلطة تحت مخدر موضعي بالعيادة/الجراحة.',
    ],
    neverDo: [
      'ممنوع علاج الخراج حول الشرج (ألم نابض مستمر وسخونية وتورم) بمراهم ومضادات فقط — الخراج يحتاج شق وتصريف جراحي فوري!',
      'لا تستخدم كريمات الكورتيزون الشرجية لأكثر من 7 أيام (تُرقّق الجلد!).',
      'ممنوع عزو نزيف شرجي في مريض > 45–50 سنة للبواسير دون منظار قولون!',
    ],
    disposition: 'علاج منزلي؛ تحويل جراحة عاجل للخراج حول الشرج، أو لعدم تحسن الشرخ خلال 6–8 أسابيع.',
    patientAdvice: [
      'لا تطيل الجلوس في الحمام، أكثر من الخضروات والماء، وحافظ على المغطس الدافئ يومياً.',
    ],
    redFlags: ['ألم نابض متصاعد يمنع الجلوس وسخونية (Perianal Abscess)', 'نزيف غزير أو دم غامق مخلوط بالبراز', 'عمر > 45–50 سنة بنزيف جديد'],
    evidenceSource: 'ASCRS Anorectal Guidelines',
  },
  {
    id: 'rx-72',
    title: 'التهاب ملتحمة العين الحاد — البكتيري vs التحسسي (Acute Conjunctivitis)',
    category: 'جراحة وعظام وجلدية',
    rotation: 'internal',
    setting: 'clinic',
    complaint: 'احمرار العين مع إفرازات صديدية تلصق الجفون صباحاً (بكتيري) أو حكة شديدة ودموع (تحسسي) — مع حدة إبصار طبيعية وقرنية صافية!',
    prescription: [
      {
        drug: 'البكتيري (إفرازات صديدية): Tobrex (Tobramycin) أو Vigamox / Moxifloxacin نقط عين',
        dose: 'نقطة كل 4–6 ساعات بالنهار (وفي مستخدمي العدسات اللاصقة: **Ciprofloxacin / Vigamox إلزامياً** لتغطية Pseudomonas!)',
        duration: '5–7 أيام',
        role: 'first_line',
      },
      {
        drug: 'التحسسي (حكة ودموع بدون صديد): Patanol / Conjyclear (Olopatadine) + قطرة مرطبة (Tears Naturale)',
        dose: 'نقطة كل 12 ساعة + كمادات باردة',
        duration: '7–14 يوم',
        role: 'first_line',
      },
    ],
    alternatives: [
      'التهاب الملتحمة الفيروسي (إفراز مائي مع دور برد): كمادات باردة وقطرات مرطبة خالية من المواد الحافظة فقط + عزل المنشفة!',
    ],
    neverDo: [
      'ممنوع تماماً صرف قطرات الكورتيزون (Tobradex / Maxitrol / Pred Forte) في الاستقبال بدون فحص رمد ومصباح شقي (قد تُثقب القرنية وتسبب العمى لو كانت قرحة هربسية!).',
      'ممنوع تماماً ارتداء العدسات اللاصقة أثناء أي احمرار بالعين!',
    ],
    disposition: 'علاج منزلي؛ تحويل رمد طارئ نفس اليوم عند أي ألم عميق بالعين أو ضعف إبصار أو فوتوفوبيا أو عدسات لاصقة مع عتامة!',
    patientAdvice: [
      'غسل اليدين جيداً وعدم مشاركة الفوط أو المخدات، وتنظيف الإفرازات بشاش مبلل بماء دافئ من الداخل للخارج.',
    ],
    redFlags: ['ألم عميق بالعين أو صداع وقيء (Acute Glaucoma!)', 'زغللة أو انخفاض حدة الإبصار أو حساسية شديدة للضوء (Keratitis / Uveitis)', 'بقعة بيضاء على القرنية خاصة مع العدسات اللاصقة'],
    evidenceSource: 'AAO Conjunctivitis Preferred Practice',
  },

  // --- نساء وتوليد (+4 -> 8 total) ---
  {
    id: 'rx-73',
    title: 'تسمم الحمل الشديد والارتعاج ببروتوكول MgSO4 10% المصري (Severe Preeclampsia)',
    category: 'نساء وتوليد',
    rotation: 'obgyn',
    setting: 'er',
    complaint: 'حامل ≥ 20 أسبوعاً بضغط ≥ 160/110 أو أعراض خطورة (صداع شديد، زغللة، ألم أعلى البطن، قلة صفائح/خلل كبد، أو تشنجات)',
    prescription: [
      {
        drug: '1) حماية من التشنجات: MgSO4 10% أمبول مصري (1g / 10ml — وليس 50%!)',
        dose: 'تحميل: **4 أمبولات MgSO4 10% (= 40 سم = 4g)** في 100ml Saline خلال **15–20 د ببطء** ← صيانة: **1–2 g/hr (= 10–20 سم/ساعة)** حتى 24س بعد الولادة',
        duration: 'حتى 24س بعد الولادة',
        role: 'er_stat',
        egpNote: 'الترياق الجاهز بجانب السرير دائماً: 1 أمبول Calcium Gluconate 10% (10 سم) IV بطيء!',
      },
      {
        drug: '2) خفض الضغط السريع لـ ≥ 160/110 (هدف 140–150/90–100): Epilat 10mg PO بلعاً أو Labetalol 20mg IV أو Hydralazine 5mg IV',
        dose: '**Nifedipine (Epilat) 10mg فموياً بالبلع** (يُكرر بعد 20 د عند اللزوم) أو Labetalol/Hydralazine IV حسب المتوفر بالمستشفى',
        duration: 'طوارئ حتى استقرار الضغط',
        role: 'er_stat',
      },
      {
        drug: '3) تحاليل HELLP (CBC/صفائح، ALT/AST، LDH، Cr، بروتين بول) + Dexamethasone للرئة (< 34 أسبوع) + تجهيز الولادة!',
        dose: 'الولادة هي العلاج الشافي الوحيد لتسمم الحمل!',
        duration: 'حجز عناية نسا',
        role: 'first_line',
      },
    ],
    alternatives: [
      'متابعة سمية MgSO4 كل ساعة: Patellar Reflex موجود + RR ≥ 16 + إدرار بول ≥ 30 ml/hr.',
    ],
    neverDo: [
      'ممنوع تماماً كبسولة Epilat تحت اللسان (بالبلع الفموي فقط!).',
      'ممنوع الخلط مع بروتوكول أمريكا (MgSO4 50%) — أمبول مصر 10% وممنوع حقنه IV Push سريعاً!',
      'ممنوع Methergin بعد الولادة لمريضة تسمم الحمل!',
    ],
    disposition: 'حجز فوري عناية نساء وتوليد وتقييم عاجل للولادة.',
    patientAdvice: [
      'يستمر خطر التشنجات وارتفاع الضغط خلال أول 48–72 ساعة بعد الولادة؛ المتابعة اللصيقة إلزامية.',
    ],
    redFlags: ['تشنجات (Eclampsia) أو فقدان وعي', 'غياب Patellar Reflex أو RR < 12 (تسمم MgSO4 ← أوقف وأعطِ Calcium Gluconate فوراً!)', 'صفائح < 100,000 أو ألم كبد حاد (HELLP)'],
    evidenceSource: 'ACOG / NICE OB Emergency',
  },
  {
    id: 'rx-74',
    title: 'القيء الحملي المستعصي (Hyperemesis Gravidarum)',
    category: 'نساء وتوليد',
    rotation: 'obgyn',
    setting: 'both',
    complaint: 'قيء شديد مستمر بالحمل مع فقدان وزن > 5% وكيتونات بالبول (+2/+3) وجفاف (بعد سونار لاستبعاد الحمل العنقودي/التوأم)',
    prescription: [
      {
        drug: '1) بالاستقبال (إلزامي قبل أي جلوكوز!): Thiamine (Vitamin B1) 100mg IV + محاليل Saline/Ringer + تعويض K+',
        dose: 'Thiamine 100mg IV يومياً × 3 أيام (يمنع اعتلال فيرنيك الدماغي!) + محاليل Normal Saline/Ringer',
        duration: 'أثناء المحاليل الوريدية',
        role: 'er_stat',
      },
      {
        drug: '2) خط أول للعيادة: Navidoxine / Vomibreak (Pyridoxine B6 + Meclizine/Doxylamine)',
        dose: 'قرص مساءً (يمكن رفعها حتى 2–3 مرات يومياً) + Controloc/Omeprazole للحموضة',
        duration: 'حسب الأعراض',
        role: 'first_line',
      },
      {
        drug: '3) خط ثانٍ للقيء الشديد: Primperan (Metoclopramide) 10mg IV/PO أو Danset (Ondansetron) 4mg IV/PO',
        dose: 'كل 8 ساعات عند اللزوم (يُفضّل Ondansetron بعد الأسبوع 10 عند الإمكان)',
        duration: 'حتى توقف القيء',
        role: 'alternative',
      },
    ],
    alternatives: [
      'للحالات المقاومة المحجوزة: Hydrocortisone 100mg IV q12h تحت إشراف استشاري نسا + وقاية جلطات (Clexane) عند الحجز!',
    ],
    neverDo: [
      'ممنوع تماماً إعطاء محاليل جلوكوز (D5%/D10%) لمريضة قيء حملي مستعصي قبل إعطاء Thiamine 100mg IV (يُحفّز Wernicke Encephalopathy القاتل!).',
    ],
    disposition: 'حجز عند كيتونات عالية +2/+3 أو هبوط K+ أو عدم تحمل السوائل الفموية؛ خروج عند تحسن القيء والشوارد.',
    patientAdvice: [
      'تناولي وجبات صغيرة جافة متكررة (بسكويت مالح صباحاً) وافصلي السوائل عن الطعام وتجنبي الروائح القوية.',
    ],
    redFlags: ['زغللة أو ترنح بالمشي أو تشوش وعي (Wernicke!)', 'صفراء أو قيء دموي', 'قلة البول وهبوط ضغط'],
    evidenceSource: 'RCOG / ACOG NVP',
  },
  {
    id: 'rx-75',
    title: 'التهاب الثدي أثناء الرضاعة (Lactational Mastitis)',
    category: 'نساء وتوليد',
    rotation: 'obgyn',
    setting: 'clinic',
    complaint: 'منطقة حمراء ساخنة مؤلمة ومثلثة الشكل بالثدي في أم مرضعة مع سخونية وتكسير بالجسم (دون كتلة متموجة كالخرّاج)',
    prescription: [
      {
        drug: '1) الاستمرار في الرضاعة وتفريغ الثدي + كمادات باردة بعد الرضاعة + Brufen 400mg أو Cetal 1g',
        dose: 'Brufen 400mg كل 8س و Paracetamol آمنان 100% مع الرضاعة ويخففان التورم والألم بسرعة!',
        duration: '5–7 أيام',
        role: 'first_line',
      },
      {
        drug: '2) المضاد الحيوي (عند حرارة ≥ 38.5°م أو عدم تحسن خلال 24–48 ساعة): Ceporex 500mg أو Flumox 500mg أو Augmentin 1g',
        dose: 'Cephalexin / Flucloxacillin 500mg كل 6 ساعات — أو Augmentin 1g كل 12 ساعة (آمنان تماماً للرضيع!)',
        duration: '10 أيام',
        role: 'first_line',
      },
    ],
    alternatives: [
      'حساسية بنسلين أو اشتباه MRSA: Clindamycin 300mg كل 8 ساعات × 10 أيام.',
      'لو ظهرت كتلة محددة متموجة أو لم تتحسن خلال 48 ساعة: سونار ثدي لاستبعاد Breast Abscess (سحب بالإبرة تحت السونار مع استمرار الرضاعة!).',
    ],
    neverDo: [
      'ممنوع تماماً نصح الأم بإيقاف الرضاعة الطبيعية أثناء التهاب الثدي (ركود اللبن يحوّله لخرّاج فوراً!).',
      'ممنوع التدليك العنيف والضغط القاسي على الثدي الملتهب (يزيد الالتهاب والتورم وفق ABM 2022!).',
    ],
    disposition: 'علاج منزلي مع مراجعة بعد 48 ساعة؛ سونار ثدي وجراحة عند اشتباه خراج.',
    patientAdvice: [
      'استمري في إرضاع طفلك بانتظام من الثدي المصاب بوضعية مريحة، وضعي كمادات باردة لتقليل التورم.',
    ],
    redFlags: ['تورم محدد ومتموج (Breast Abscess)', 'عدم هبوط الحرارة بعد 48 ساعة من المضاد', 'رعشة وهبوط ضغط (Sepsis)'],
    evidenceSource: 'ABM Clinical Protocol #36 (2022)',
  },
  {
    id: 'rx-76',
    title: 'التهاب الحوض الحاد والولادة المبكرة / PPROM (Acute PID & PPROM Guardrails)',
    category: 'نساء وتوليد',
    rotation: 'obgyn',
    setting: 'both',
    complaint: 'PID (غير حامل): ألم أسفل البطن + ألم تحريك عنق الرحم + إفراز صديدي/حرارة · PPROM (حامل < 34 أسبوع): نزول ماء الجنين',
    prescription: [
      {
        drug: 'علاج PID (بعد التأكد من سلبية اختبار الحمل!): Cefaxone 500mg IM جرعة واحدة + Doxycycline 100mg + Flagyl 500mg',
        dose: 'Ceftriaxone 500mg عضلي STAT + **Doxycycline 100mg كل 12س + Metronidazole 500mg كل 12س لمدة 14 يوماً**',
        duration: '14 يوماً كاملة',
        role: 'first_line',
      },
      {
        drug: 'في PPROM (< 34 أسبوع بدون التهاب): فحص Sterile Speculum فقط + Dexamethasone 6mg IM كل 12س × 4 جرعات + Erythromycin 250mg q6h × 10 أيام',
        dose: 'تحضير حقنة الرئة بمصر: **1.5 سم من أمبول Dexamethasone 8mg/2ml** عضلي كل 12 ساعة × 4 جرعات!',
        duration: 'حجز نسا ومراقبة',
        role: 'er_stat',
      },
    ],
    alternatives: [
      'حجز PID بمضادات وريدية: عند الحمل، السخونية العالية/القيء، خراج مبيضي (TOA)، أو فشل التحسن بعد 72 ساعة.',
    ],
    neverDo: [
      'ممنوع تماماً الفحص المهبلي اليدوي المتكرر (Digital PV) في PPROM (يسبب التهاب السائل الأمنيوسي القاتل!) — استخدم Sterile Speculum فقط!',
      'تجنب Augmentin في PPROM (يرفع خطر NEC بالوليد)؛ وممنوع Doxycycline في الحامل!',
    ],
    disposition: 'في PID: مراجعة إلزامية بعد 72 ساعة وعلاج الزوج؛ في PPROM: حجز فوري بقسم النساء والتوليد.',
    patientAdvice: [
      'في PID: يجب علاج الزوج بالتوازي والامتناع عن الجماع حتى انتهاء العلاج بالكامل لحماية الخصوبة والأنابيب.',
    ],
    redFlags: ['اختبار حمل إيجابي (Ectopic Pregnancy!)', 'في PPROM: سخونية أو تسرع نبض الأم/الجنين أو إفراز كريه (Chorioamnionitis — ولادة عاجلة!)'],
    evidenceSource: 'CDC STI / ACOG PPROM',
  },
];

