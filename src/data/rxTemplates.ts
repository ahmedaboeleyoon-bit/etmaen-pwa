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
    complaint: 'حرارة ≥ 38°م + صديد على اللوزتين + تضخم غدد عنقية أمامية + غياب الكحة (Centor ≥ 3 — يُفضَّل التأكيد بـ RADT أو مزرعة حلق متى توفّرا، وفي غيابهما يُتّخذ القرار وفق البروتوكول المحلي بعد استبعاد الأعراض الفيروسية)',
    prescription: [
      {
        drug: 'E-Mox 500mg أو Biomox 500mg (Amoxicillin — عند تأكيد GAS أو وفق بروتوكول محلي واضح)',
        dose: '500mg (كبسولة) كل 12 ساعة — أو 1g مرة واحدة يومياً (الخط الأول العالمي لـ GAS؛ تنبيه: استبعد EBV/Mononucleosis لأن Amoxicillin يسبب طفحاً جلدياً واسعاً معها!)',
        duration: '10 أيام كاملة',
        role: 'first_line',
        egpNote: 'بديل الجرعة الواحدة عند صعوبة الالتزام: Retarpen / Pencitard 1.2M IU IM عضل',
      },
      {
        drug: 'Cetal 500mg أو Panadol (Paracetamol)',
        dose: '500–1000mg كل 6–8 ساعات عند الحرارة أو الألم (أقصى 4g/يوم للبالغ السليم؛ يُخفّض ≤ 2–3g/يوم في أمراض الكبد أو سوء التغذية أو الكحول أو المستحضرات المركّبة)',
        duration: '3–5 أيام',
        role: 'adjunct',
      },
      {
        drug: 'Brufen 400mg أو Cataflam 50mg (فقط لو لا موانع كلى/قرحة/نزف/ربو/حمل/سيولة)',
        dose: 'قرص بعد الأكل كل 8–12 ساعة لتخفيف التورم وألم البلع',
        duration: '3 أيام',
        role: 'adjunct',
      },
    ],
    alternatives: [
      'حساسية بنسلين غير شديدة (طفح فقط): Cephalexin (Ceporex 500mg q12h × 10 أيام).',
      'حساسية بنسلين شديدة (Anaphylaxis): Azithromycin (Zithromax 500mg يوم 1 ثم 250mg × 4 أيام) أو Clindamycin 300mg q8h × 10 أيام (مع ملاحظة خطر C. difficile ومقاومة الماكروليد محلياً).',
      'عند عدم التحسن على Amoxicillin: لا تحوّل لـ Augmentin تلقائياً — أعد تقييم التشخيص (فيروسي/EBV/حامل مزمن) والالتزام والمضاعفات (Quinsy) أولاً؛ وعند الحاجة السريرية لـ beta-lactamase coverage يمكن التفكير في Augmentin 875/125mg (1g) q12h × 10 أيام.',
    ],
    neverDo: [
      'لا يكفي Centor ≥ 3 وحده لصرف مضاد تلقائياً متى توفّر اختبار RADT أو مزرعة الحلق؛ وممنوع صرف مضاد لالتهاب الحلق المصحوب بكحة ورشح (Centor 0–1 — فيروسي) أو مع اشتباه EBV Mononucleosis (طفح Amoxicillin!).',
      'عند تأكيد عدوى العقديات (GAS) لا تختصر مدة Amoxicillin لـ 5 أو 7 أيام — إتمام 10 أيام ضروري للوقاية من الحمى الروماتيزمية الحادة (Acute Rheumatic Fever).',
    ],
    disposition: 'علاج منزلي مع متابعة خلال 48–72 ساعة؛ حجز ENT عاجل عند اشتباه خراج حول اللوزة (Quinsy).',
    patientAdvice: [
      'عند تأكيد العدوى البكتيرية التزم بالـ 10 أيام كاملة للمضاد الحيوي حتى لو اختفت الحرارة بعد 48 ساعة للوقاية من الحمى الروماتيزمية الحادة.',
      'غرغرة بماء دافئ وملح وشرب سوائل دافئة وتبديل فرشاة الأسنان بعد 48 ساعة من بدء المضاد.',
    ],
    redFlags: ['صعوبة فتح الفم (Trismus) أو انحراف اللهاة (Peritonsillar Abscess)', 'صوت مكتوم وسيلان لعاب أو صعوبة تنفس', 'تضخم غدد عنقية خلفية وطحال وتعب شديد (اشتباه EBV Mononucleosis) أو عدم هبوط الحرارة بعد 48–72 ساعة'],
    evidenceSource: 'IDSA / ACP Pharyngitis / NICE',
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
        dose: '500–1000mg كل 6–8 ساعات عند الحرارة أو الصداع (الحد الأقصى فردي: حتى 4g/يوم للبالغ السليم، ويُخفّض ≤ 2–3g/يوم في أمراض الكبد، الكحول، سوء التغذية، أو عند استعمال مستحضرات مركّبة تحتوي Paracetamol)',
        duration: '3–5 أيام',
        role: 'first_line',
      },
      {
        drug: 'محلول ملح أنفي (Normal Saline نقط/بخاخ — مثل Physiomer أو Otrivin Baby "محلول ملح فقط وليس Xylometazoline")',
        dose: 'غسيل وشطف الأنف 3–4 مرات يومياً',
        duration: '7 أيام',
        role: 'first_line',
      },
      {
        drug: 'Otrivin 0.1% بخاخ (Xylometazoline) — اختياري للبالغين (≥ 12 سنة) في الانسداد الشديد فقط',
        dose: 'بخة لكل فتحة كل 8–12 ساعة لأقصر مدة ممكنة (مع الحذر وموانع ارتفاع الضغط غير المنضبط وأمراض القلب والأوعية)',
        duration: '3–5 أيام بحد أقصى',
        role: 'adjunct',
      },
      {
        drug: 'Telfast 120mg أو Zyrtec 10mg — اختياري (فائدته محدودة في نزلة البرد الفيروسية)',
        dose: 'قرص مرة يومياً فقط عند العطس والرشح المائي الشديد (ملاحظة: Zyrtec/Cetirizine قد يسبب نعاساً خفيفاً لبعض المرضى)',
        duration: '3–5 أيام',
        role: 'adjunct',
      },
    ],
    alternatives: [
      'للحامل والمرضعة ومرضى الضغط والقلب: Paracetamol (بالجرعة الفردية الآمنة) + محلول ملح غسيل أنف + سوائل دافئة وعسل وليمون.',
    ],
    neverDo: [
      'ممنوع تماماً صرف مضاد حيوي (لا Augmentin ولا Azithromycin) لنزلة البرد الفيروسية — يرفع المقاومة البكتيرية ولا يسرّع الشفاء!',
      'تجنّب مزيلات الاحتقان الفموية (Congestal / Comtrex / Pseudoephedrine) خصوصاً في ارتفاع الضغط غير المنضبط وأمراض القلب والحمل مع التحذير من التداخلات وتكرار Paracetamol؛ ولا تستخدم Otrivin > 3–5 أيام (Rhinitis Medicamentosa).',
      'ممنوع تماماً حقنة البرد الشعبية (مضاد + ديكساميثازون + مسكن)!',
    ],
    disposition: 'علاج منزلي داعم؛ الأعراض تتحسن تلقائياً خلال 7–10 أيام.',
    patientAdvice: [
      'الراحة وشرب السوائل الدافئة وعسل النحل (للبالغين والأطفال > سنة) هم الأساس.',
      'تغير لون المخاط للأصفر أو الأخضر بعد عدة أيام لا يعني وحده احتياجاً لمضاد حيوي.',
    ],
    redFlags: ['حرارة > 39°م مستمرة > 3 أيام أو عودة الحرارة بعد تحسن', 'ضيق تنفس أو SpO2 < 94%', 'ألم صدر مع النفس أو بلغم مدمم'],
    evidenceSource: 'NICE / ACP / CDC URTI',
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
        drug: 'العلاج الداعم الأساسي: سوائل دافئة + عسل نحل (للبالغين والأطفال > سنة) + راحة وترطيب الجو',
        dose: 'العلاج الداعم هو الأساس — لا يُنصح روتينياً بالأشربة العشبية أو المقشعات أو مضادات السعال لضعف الدليل (CHEST)',
        duration: 'طوال فترة الأعراض',
        role: 'first_line',
      },
      {
        drug: 'Cetal 500mg (Paracetamol) — عند الحاجة فقط',
        dose: '500–1000mg كل 6–8 ساعات عند الصداع أو ألم عضلات الصدر (الحد الأقصى فردي: حتى 4g/يوم للبالغ السليم؛ يُخفّض في أمراض الكبد وسوء التغذية)',
        duration: '3–5 أيام',
        role: 'adjunct',
      },
      {
        drug: 'Farcolin / Ventolin بخاخة (ليس روتينياً — تجربة فقط عند تزييق Wheezing / Bronchospasm واضح)',
        dose: 'بختان عند ضيق الشعب مع إعادة تقييم الاستجابة وإيقافه إذا لم يحقق تحسناً واضحاً',
        duration: 'تجربة قصيرة عند اللزوم',
        role: 'adjunct',
      },
    ],
    alternatives: [
      'لو المريض لديه COPD مزمن وزاد البلغم الصديدي: اتبع روشتة تفاقم COPD (rx-48).',
      'لو السعال يأتي في نوبات متتابعة شديدة أو يصاحبه شهقة (Whoop) أو قيء بعد الكحة ← فكّر في السعال الديكي (Pertussis) وعالجه بالماكروليد مبكراً!',
    ],
    neverDo: [
      'لا تصرف مضاداً حيوياً روتينياً للالتهاب الشعبي الحاد (أغلبها فيروسي) طالما العلامات الحيوية طبيعية ولا يوجد التهاب رئوي أو اشتباه سعال ديكي (Pertussis).',
      'لا تُوصف الموسعات الشعبية أو المقشعات أو مضادات السعال روتينياً؛ وعند التفكير في مهدئ للسعال الشديد المرهق يُقيّم القرار فردياً حسب شدة السعال والنعاس وقدرة المريض على إخراج الإفرازات.',
    ],
    disposition: 'علاج منزلي؛ اطلب CXR فقط لو HR > 100 أو RR > 24 أو حرارة > 38°م أو كراكلز موضعية أو عمر > 75 سنة.',
    patientAdvice: [
      'السعال يستمر طبيعياً 2–3 أسابيع بعد شفاء الفيروس؛ اشرب ماءً دافئاً وعسلاً وابتعد تماماً عن التدخين.',
    ],
    redFlags: ['هبوط الأكسجين SpO2 < 94% أو نهجان', 'سعال مدمم (Hemoptysis) أو نوبات سعال شديدة مع قيء (اشتباه Pertussis)', 'استمرار السعال > 3 أسابيع أو حرارة مستمرة'],
    evidenceSource: 'CHEST 2020 Cough / NICE',
  },
  {
    id: 'rx-04',
    title: 'الالتهاب الرئوي المكتسب من المجتمع — منزلي (Adult CAP, Outpatient)',
    category: 'صدر وأنف وأذن',
    rotation: 'internal',
    setting: 'clinic',
    complaint: 'حمى + كحة ببلغم صديدي + كراكلز موضعية/CXR إيجابي في بالغ مستقر سريرياً (دمج CURB-65 / PSI مع التقييم السريري: استقرار الأكسجة، RR، BP، الوعي، والقدرة على البلع)',
    prescription: [
      {
        drug: 'سليم بدون أمراض مزمنة: E-Mox 1g (Amoxicillin) أو Doxycycline 100mg',
        dose: 'Amoxicillin 1g كل 8 ساعات — أو Doxycycline 100mg كل 12 ساعة (مراجعة الكلى والحساسية والتداخلات)',
        duration: '5 أيام (تحديث ATS 2025 يجيز 3–5 أيام للمستقر سريعاً بلا عوامل خطورة/حمل؛ بينما IDSA توصي بـ ≥ 5 أيام)',
        role: 'first_line',
      },
      {
        drug: 'مع أمراض مزمنة (سكر/قلب/كلى/COPD): Augmentin / Hibiotic 875/125mg (1g) + Azithromycin أو Doxycycline',
        dose: 'Amoxicillin-Clavulanate 875/125mg (قرص 1g) كل 12 ساعة + Azithromycin 500mg يوم 1 ثم 250mg × 4 أيام (راجع QT والتداخلات!) أو Doxycycline 100mg q12h',
        duration: '5 أيام (أو 5–7 أيام حسب الاستقرار السريري)',
        role: 'alternative',
        egpNote: 'بديل وحيد عند تعذّر البيتا-لاكتام فقط: Tavanic / Levofloxacin 750mg مرة يومياً × 5 أيام (تحذير FDA: الأوتار، الأعصاب، اضطراب السكر، تمدد الأورطى، تطاول QT، تعديل الكلى، وممنوع بالحمل!)',
      },
      {
        drug: 'Cetal 500mg (Paracetamol)',
        dose: '500–1000mg كل 6–8 ساعات للحرارة وألم الجنب (الحد الأقصى فردي: حتى 4g/يوم للبالغ السليم؛ يُخفّض في أمراض الكبد)',
        duration: '5 أيام',
        role: 'adjunct',
      },
    ],
    alternatives: [
      'للحامل: قيّم الحاجة للحجز أولاً (CURB-65 غير مُعتمد في الحمل!) — وعند العلاج المنزلي المستقر: Augmentin 875/125mg (1g) q12h + Azithromycin 500mg يوم 1 ثم 250mg × 4 أيام (ممنوع Doxycycline و Levofloxacin!).',
      'حجز القسم (بناءً على دمج CURB-65 / PSI + التقييم السريري الشامل): عادةً Ceftriaxone 1–2g IV q24h + Azithromycin 500mg IV/PO (أو Doxycycline) مع تعديل حسب الكلى والحساسية وQT وخطر MRSA/Pseudomonas.',
    ],
    neverDo: [
      'لا تعتمد على CURB-65 أو رقم SpO2 أو BP منفرداً لترويح المريض — ادمجه مع PSI، الحاجة للأكسجين، سرعة التنفس، الضغط، الوعي، الأمراض المصاحبة، الإنتان، الحمل، والقدرة على البلع والمتابعة.',
      'تجنب Levofloxacin في اشتباه الدرن (TB) قبل استبعاده لأنه يخفي الأعراض ويؤخر التشخيص، وافحص QT والأوتار والسكر والأورطى والكلى قبل صرفه (وافحص QT وتداخلات Azithromycin).',
    ],
    disposition: 'علاج منزلي للمستقر سريرياً فقط مع مراجعة إلزامية بعد 48 ساعة؛ عتبة حجز منخفضة للحامل، نقص الأكسجين، عدم الاستقرار الهيموديناميكي، الإنتان، أو فشل البلع.',
    patientAdvice: [
      'المتابعة بعد 48 ساعة إلزامية؛ يجب أن تبدأ الحرارة في الانخفاض خلال 48–72 ساعة.',
      'أكثر من السوائل والراحة التامة وتجنب كاتمات الكحة الروتينية.',
    ],
    redFlags: ['تشوش وعي أو نهجان RR ≥ 30 أو علامات إنتان', 'هبوط ضغط أو دوخة أو عدم قدرة على تناول السوائل/الأقراص', 'زرقة أو حاجة للأكسجين (SpO2 < 92%) أو عدم تحسن بعد 48 ساعة'],
    evidenceSource: 'ATS 2025 / IDSA CAP Guideline',
  },
  {
    id: 'rx-05',
    title: 'التهاب الجيوب الأنفية البكتيري الحاد (Acute Bacterial Rhinosinusitis)',
    category: 'صدر وأنف وأذن',
    rotation: 'internal',
    setting: 'clinic',
    complaint: 'ألم وثقل بالوجه يزيد بالركوع + إفرازات صديدية مستمرة ≥ 10 أيام بلا تحسن، أو تدهور مزدوج بعد تحسن (Double Sickening)، أو حرارة ≥ 39°م مع ألم وجه شديد ≥ 3 أيام',
    prescription: [
      {
        drug: 'الخط الأول الداعم + خيار المراقبة الانتظارية (Watchful Waiting 3–5 أيام في ABRS غير المعقد مع ضمان المتابعة — AAO-HNS 2025)',
        dose: 'Normal Saline غسول أنف 3 مرات يومياً + Nasonex / Flixonase بختان بكل فتحة مرة صباحاً (ابدأ المضاد فوراً عند التدهور أو عدم التحسن)',
        duration: '10–14 يوم',
        role: 'first_line',
      },
      {
        drug: 'عند قرار المضاد الحيوي: Amoxicillin مع أو دون Clavulanate (E-Mox 500mg أو Augmentin / Hibiotic 875/125mg)',
        dose: 'Amoxicillin 500mg كل 8 ساعات — أو Amoxicillin-Clavulanate 875/125mg (قرص 1g) كل 12 ساعة (مراجعة قوة المستحضر ووظائف الكلى)',
        duration: '5–7 أيام (بالغين)',
        role: 'first_line',
      },
      {
        drug: 'Cetal 500mg أو Brufen 400mg (فقط لو لا موانع NSAIDs)',
        dose: 'عند اللزوم لصداع الوجه والحرارة (مراجعة الكبد لـ Paracetamol والكلى/القرحة/الحمل لـ Brufen)',
        duration: '3–5 أيام',
        role: 'adjunct',
      },
    ],
    alternatives: [
      'حساسية بنسلين (بالغين غير حوامل): Doxycycline 100mg كل 12 ساعة × 5–7 أيام.',
      'Levofloxacin 500mg مرة يومياً × 5–7 أيام: يُحجز فقط عند عدم ملاءمة أي بديل آخر (تحذير FDA: ممنوع في الحمل، ومراجعة QT، تمزق الأوتار، الاعتلال العصبي، السكر، تمدد الأورطى، ووظائف الكلى).',
    ],
    neverDo: [
      'لا تصرف مضاداً حيوياً في أول 10 أيام من احتقان الأنف البسيط بدون حرارة عالية ≥ 39°م لـ ≥ 3 أيام أو تدهور مزدوج (Double Sickening).',
      'ممنوع بخاخات Otrivin الموضعية أكثر من 3–5 أيام (Rhinitis Medicamentosa).',
    ],
    disposition: 'علاج منزلي (مراقبة انتظارية مع ضمان المتابعة أو مضاد حسب الشدة)؛ تحويل عاجل ENT/طوارئ عند أي علامة حول العين أو الجهاز العصبي.',
    patientAdvice: [
      'غسول الأنف بالمحلول الملحي الدافئ يفتح تصريف الجيوب ويقلل الألم بسرعة.',
    ],
    redFlags: ['تورم واحمرار حول العين أو ألم بحركة العين (Orbital Cellulitis)', 'صداع عنيف وتصلب رقبة', 'ازدواج الرؤية أو تورم الجبهة'],
    evidenceSource: 'AAO-HNS 2025 / IDSA Rhinosinusitis',
  },
  {
    id: 'rx-06',
    title: 'التهاب الأذن الوسطى الحاد في البالغين (Adult Acute Otitis Media)',
    category: 'صدر وأنف وأذن',
    rotation: 'internal',
    setting: 'clinic',
    complaint: 'ألم حاد بالأذن + ضعف سمع مؤقت + بروز متوسط/شديد بطبلة الأذن (Bulging TM) أو إفراز صديدي جديد (Otorrhea) — لا يكفي احمرار الطبلة وحده (للأطفال انظر rx-61)',
    prescription: [
      {
        drug: 'E-Mox 500mg (Amoxicillin) — أو Augmentin 875/125mg (1g) لو أخذ مضاد آخر 30 يوم',
        dose: 'Amoxicillin 500mg كل 8 ساعات (أو 1g كل 12 ساعة) — أو Augmentin 875/125mg كل 12 ساعة (ملاحظة: يمكن المراقبة 48–72 ساعة مع المسكنات في حالات مختارة غير شديدة مع متابعة قريبة)',
        duration: '5–7 أيام',
        role: 'first_line',
      },
      {
        drug: 'Brufen 400mg (فقط بدون موانع كلى/قرحة/نزف/حمل/سيولة) أو Cetal 500–1000mg',
        dose: 'كل 6–8 ساعات لتسكين ألم الأذن الحاد (التسكين أولوية قصوى أول 24 ساعة — مع ضبط الحد الأقصى الفردي لـ Paracetamol)',
        duration: '3–5 أيام',
        role: 'adjunct',
      },
    ],
    alternatives: [
      'حساسية بنسلين غير شديدة: Cefuroxime (Zinnat 500mg q12h × 5–7 أيام).',
      'حساسية بنسلين شديدة: لا يُفترض تكافؤ Azithromycin دائماً لارتفاع مقاومة S. pneumoniae للماكروليد — اختر البديل وفق شدة الحساسية والمقاومة المحلية (مثل Doxycycline 100mg q12h لغير الحوامل أو استشارة ENT).',
    ],
    neverDo: [
      'ممنوع تشخيص AOM وصرف مضاد بناءً على احمرار خفيف بالطبلة وحده بدون بروز (Bulging) أو صديد جديد (Otorrhea).',
      'لا توجد فائدة روتينية مثبتة لمزيلات الاحتقان أو بخاخات الأنف (Otrivin / Saline) في شفاء التهاب الأذن الوسطى الحاد.',
      'ممنوع وضع قطرات أذن تحتوي على مخدر أو كحول أو مضادات سامة للأذن (مثل Gentamicin) لو طبلة الأذن مثقوبة أو بها صديد (استخدم Ciprofloxacin ear drops فقط عند الثقب!).',
    ],
    disposition: 'علاج منزلي مع متابعة ENT لو لم يتحسن خلال 48–72 ساعة أو استمر الصديد.',
    patientAdvice: [
      'تجنّب دخول الماء داخل الأذن أثناء الاستحمام ولا تستخدم أعواد القطن أو الزيوت المنزلية.',
    ],
    redFlags: ['تورم واحمرار وألم خلف صيوان الأذن (Mastoiditis)', 'شلل بعصب الوجه أو دوار شديد', 'صداع حاد وتيبس رقبة'],
    evidenceSource: 'NICE / AAO-HNS / IDSA',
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
        dose: 'بختان بكل فتحة أنف مرة واحدة صباحاً (الخط الأول والأقوى للانسداد والأعراض الشاملة)',
        duration: 'شهر إلى 3 شهور',
        role: 'first_line',
        egpNote: 'التوجيه الصح: وجّه طرف البخاخ للخارج نحو طرف العين بعيداً عن الحاجز الأنفي لتقليل الرعاف وتهيّج الحاجز!',
      },
      {
        drug: 'مضاد هيستامين فموي (يُضاف حسب نمط الأعراض كالعطس والحكة وليس ضرورياً لكل مريض): Telfast 180mg أو Claritine 10mg أو Zyrtec 10mg',
        dose: 'قرص مرة واحدة يومياً (ملاحظة: Zyrtec/Cetirizine قد يسبب نعاساً خفيفاً لبعض المرضى مقارنة بـ Telfast)',
        duration: '14–30 يوم',
        role: 'adjunct',
      },
      {
        drug: 'Normal Saline غسول أنف',
        dose: 'قبل استخدام بخاخ الكورتيزون يومياً',
        duration: 'يومي',
        role: 'adjunct',
      },
    ],
    alternatives: [
      'للحامل: Rhinocort (Budesonide nasal spray) + Loratadine (Claritine) أو Cetirizine (Zyrtec) عند الحاجة السريرية.',
      'لو معها حساسية عين شديدة: قطرة Olopatadine (Patanol / Conjyclear) نقطة كل 12 ساعة.',
    ],
    neverDo: [
      'ممنوع استخدام Pulmicort (جلسات صدر) كبخاخ للأنف، وممنوع حقن الديبروفوس (Betamethasone Depot) العشوائية لحساسية الأنف!',
      'ممنوع استخدام Otrivin يومياً لفترات طويلة.',
    ],
    disposition: 'متابعة عيادة؛ استشر ENT لو استمر الانسداد رغم الانتظام لشهر (احتمال لحمية أو انحراف حاجز).',
    patientAdvice: [
      'امتصاص بخاخة الكورتيزون الأنفية الجهازي منخفض عادةً عند الجرعة الصحيحة، ويظهر مفعولها الكامل بعد 7–14 يوماً؛ وجّهها بعيداً عن الحاجز الأنفي لتقليل الرعاف، ومع الاستخدام المطوّل راقب صحة العين (احتمال نادر لارتفاع ضغط العين/الساد).',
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
    complaint: 'خروج مريض ربو بعد تحسن سريري مستمر بالاستقبال (استقرار الأكسجة SpO2 ≥ 94%، كلام بجمل كاملة ومشي مريح، PEF > 60–80%، مع خطة عمل مكتوبة وإتقان استخدام البخاخ)',
    prescription: [
      {
        drug: 'Solupred 20mg أو Prednisolone (Hostacortin 5mg)',
        dose: '40–50mg فموياً مرة واحدة صباحاً بعد الفطار (لا يحتاج تدريجاً لـ 5 أيام!)',
        duration: '5 أيام فقط',
        role: 'first_line',
      },
      {
        drug: 'Symbicort Turbuhaler 160/4.5 (Budesonide + Formoterol — خيار GINA Track 1 MART المفضّل)',
        dose: 'بخة إلى بختين مرتين يومياً + بخة عند اللزوم (راجع الطبيب فوراً في نفس اليوم لو احتجت > 12 بخة/يوم إجمالاً — وفي MART يكون هو المريح نفسه ولا يُضاف Ventolin بالتوازي!)',
        duration: 'مستمر (مراجعة صدر)',
        role: 'first_line',
        egpNote: 'البديل الاقتصادي (Track 2): Pulmicort / Flixotide بخاخ يومي منتظم + Farcolin / Ventolin عند اللزوم فقط',
      },
      {
        drug: 'Ventolin / Farcolin بخاخة (فقط ضمن Track 2 لمن لا يستخدم MART)',
        dose: 'بختان عند النهجان (بحد أقصى كل 4 ساعات — ولا يُجمع بالتوازي مع Symbicort MART)',
        duration: 'عند اللزوم PRN',
        role: 'alternative',
      },
    ],
    alternatives: [
      'للحامل: يُستمر على Budesonide (Pulmicort / Symbicort) و Salbutamol عند الحاجة السريرية بعد موازنة الفائدة والمخاطر (الفائدة تفوق المخاطر بكثير وعدم ضبط الربو أخطر على الأم والجنين!).',
    ],
    neverDo: [
      'ممنوع تماماً وصف SABA وحده (Farcolin/Ventolin فقط) بدون بخاخ كورتيزون واقٍ (ICS) وفق GINA 2025–2026!',
      'ممنوع Inderal (Propranolol) وتجنّب NSAIDs (Voltaren/Brufen) لو للمريض حساسية منها (AERD).',
    ],
    disposition: 'الخروج يتطلب تحسناً سريرياً مستمراً + استقرار الأكسجة + قدرة على الكلام والمشي + خطة مكتوبة + فحص تقنية البخاخ (وليس PEFR وحده)، مع متابعة عيادة الصدر خلال 2–7 أيام لمراجعة المحفزات والالتزام والتقنية.',
    patientAdvice: [
      'تمضمض بالماء وابصقه بعد كل استخدام للبخاخة لمنع فطريات الفم وبحة الصوت.',
      'تعلّم طريقة الشهيق الصحيحة مع الطبيب أو الصيدلي، واستخدم Spacer مع البخاخات المضغوطة (MDI).',
    ],
    redFlags: ['الحاجة > 12 بخة/يوم من Symbicort (أو SABA كل أقل من 4 ساعات)', 'عدم القدرة على إكمال جملة في نفس واحد', 'زرقة أو صمت بالصدر (Silent Chest)'],
    evidenceSource: 'GINA 2025 / 2026',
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
        drug: 'Lohydran / Rehydran-N / Hydro-Safe (ORS محلول إماهة فموي)',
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
        drug: 'Flagyl 500mg أو Amrizole 500mg (Metronidazole) — يتبعه قاتل أكياس الأميبا!',
        dose: 'للأميبا: **500–750mg كل 8 ساعات (7–10 أيام)** يتبعها **Furamebe 500mg أو Amoebyl 500mg (Diloxanide Furoate الصافي)** كل 8س × 10 أيام لقتل الأكياس (Cysts) ومنع الانتكاس! · للجيارديا: **250–500mg كل 8 ساعات (5–7 أيام)**',
        duration: '7–10 أيام (+10 قاتل أكياس)',
        role: 'first_line',
      },
      {
        drug: 'Lohydran / Rehydran-N (ORS) + Buscopan 10mg عند المغص',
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
      'بعد علاج الأميبا النسيجية: يُنصح بعامل معوي صافي للقضاء على الأكياس (Furamebe / Amoebyl — Diloxanide Furoate 500mg) لمنع الانتكاس.',
    ],
    neverDo: [
      'ممنوع تماماً Loperamide (Imodium) في الدوسنتاريا الأميبية!',
      'ممنوع تماماً إعطاء Furazole بعد كورس Flagyl مباشرة (لأن Furazole بمصر مركّب يحتوي أصلاً على Metronidazole — فيُضاعف مدة Flagyl لـ 20 يوماً! استخدم Furamebe أو Amoebyl الصافي فقط!).',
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
    title: 'الغيبوبة الكبدية الحادة في مصر والوقاية منها (Hepatic Encephalopathy Grade 1–4)',
    category: 'جهاز هضمي وكبد',
    rotation: 'internal',
    setting: 'both',
    complaint: 'مريض تليف كبدي باضطراب نوم/تركيز ورعشة رفرفية (Asterixis) أو نعاس/غيبوبة — ابحث عن المحفز أولاً (80% نزيف، SBP، إمساك، هبوط K+، مهدئات!)',
    prescription: [
      {
        drug: '1) بالاستقبال: حماية مجرى الهواء (تنبيب لو Grade 3–4 / GCS ≤ 8) + البحث عن المحفز وعلاجه فوراً!',
        dose: 'فحص PR لاستبعاد Melena، بزل استسقاء لاستبعاد SBP، تصحيح Hypokalemia وإيقاف المدرات مؤقتاً، وعلاج أي عدوى',
        duration: 'فوري STAT',
        role: 'er_stat',
      },
      {
        drug: '2) Lactulose شراب (Sedalac / Duphalac)',
        dose: 'في الاستقبال: **30–45 مل كل 1–2 ساعة** حتى التبرز ← ثم 20–30 مل كل 6–8س لتحقيق **2–3 مرات براز لين/يوم** (في Grade 3–4: **حقنة شرجية 300ml Lactulose في 700ml ماء**)',
        duration: 'مستمر',
        role: 'first_line',
      },
      {
        drug: '3) Rifaximin 550mg (Traviguard 550mg / Idibact 550mg)',
        dose: 'قرص **550mg كل 12 ساعة** (إضافة فعّالة للوقاية الثانوية ومنع تكرار نوبات الغيبوبة الكبدية)',
        duration: 'مستمر',
        role: 'first_line',
        egpNote: 'انتبه لتركيز السوق المصري: Gastrobiotic تركيزه 200mg فقط (للإسهال)، أما للغيبوبة الكبدية فالمعتمد هو تركيز 550mg (Traviguard / Idibact)!',
      },
    ],
    alternatives: [
      'قياس الأمونيا بالدم ليس ضرورياً لتشخيص الغيبوبة الكبدية (التشخيص سريري؛ لكن انخفاضها الطبيعي يوجّه للبحث عن سبب آخر للغيبوبة!).',
    ],
    neverDo: [
      'ممنوع تماماً المهدئات والمنومات (Dormicum / Valium / Neuril) و NSAIDs في مريض تليف الكبد (تُدخله في غيبوبة عميقة وتوقف تنفس!).',
      'ممنوع حرمان مريض التليف من البروتين (يسبب ضموراً عضلياً ويرفع الأمونيا!) — بروتين نباتي وألبان بمعدل 1.2–1.5 g/kg/day.',
    ],
    disposition: 'حجز فوري لدرجة ≥ 2 أو لأول نوبة غيبوبة؛ ICU لدرجة 3–4 لحماية مجرى الهواء.',
    patientAdvice: [
      'الهدف اليومي 2–3 مرات إخراج لين — الإمساك هو أسرع بوابة لرجوع الغيبوبة الكبدية.',
    ],
    redFlags: ['براز أسود Melena أو قيء دموي', 'سخونية وألم بطن (SBP)', 'تدهور الوعي إلى نعاس عميق أو GCS ≤ 8 (Grade 3–4)'],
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
        drug: 'البديل الأول (جرعة واحدة): Monuril / Fosforon 3g كيس (Fosfomycin)',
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
        drug: 'البديل: Suprax / Ximacef 400mg (Cefixime) أو Uvamin 100mg (بالثلث الثاني وأوائل الثالث فقط!)',
        dose: 'Suprax قرص يومياً × 5–7 أيام · أو Nitrofurantoin 100mg كل 12س × 5 أيام (تجنّبه بالثلث الأول عند توفر بديل، **وممنوع تماماً ≥ 38 أسبوعاً / الولادة!**)',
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
        drug: 'Rehydran-N / Lohydran / Hydro-Safe (ORS منخفض الأسمولية — كيس على 200ml ماء)',
        dose: 'Plan A: 50–100ml بعد كل إسهال (< سنتين) أو 100–200ml (≥ سنتين) · Plan B (متوسط): 75 ml/kg خلال 4 ساعات (= 750ml لوزن 10 كجم)',
        duration: 'حتى توقف الإسهال',
        role: 'first_line',
      },
      {
        drug: 'Sulfozinc / Zinc Origin شراب (Zinc 20mg/5ml — افحص التركيز!)',
        dose: '10mg (2.5ml من تركيز 20mg/5ml) يومياً لعمر < 6 شهور · 20mg (5ml) يومياً لعمر ≥ 6 شهور',
        duration: '10–14 يوماً كاملة',
        role: 'first_line',
        egpNote: 'انتبه: يتوفر بمصر Sulfozinc بتركيزين (20mg/5ml و 10mg/5ml) — راجع تركيز العبوة الفعلية قبل الحساب!',
      },
      {
        drug: 'Jonda / Nausicease شراب 4mg/5ml أو Emerest 4mg ODT (أو أمبول Danset بالاستقبال — فقط للقيء ≥ 6 شهور)',
        dose: '0.15 mg/kg جرعة واحدة (لوزن 10 كجم = 1.5mg = ~2ml شراب 4mg/5ml) وانتظر 20 د قبل بدء ORS',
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
        drug: 'الفطريات (غير حامل): Diflucan / Fungican 150mg (Fluconazole) أو Canesten 2% / Candistan (Clotrimazole)',
        dose: 'Fluconazole 150mg كبسولة واحدة فموية — أو Clotrimazole لبوس مهبلي (في الحمل: Clotrimazole موضعي 7 أيام فقط!)',
        duration: 'جرعة واحدة (أو 7 أيام للحامل)',
        role: 'first_line',
      },
      {
        drug: 'الالتهاب البكتيري (BV) أو Trichomonas: Flagyl / Amrizole 500mg (Metronidazole)',
        dose: 'للسيدة: **قرص 500mg كل 12 ساعة × 7 أيام** (تحديث CDC: أسبوع كامل للـ Trichomonas وليس جرعة واحدة! وللزوج في Trichomonas فقط: **2g جرعة واحدة**)',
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
      'ممنوع تماماً حقن Oxytocin (Syntocinon) كدفعة وريدية سريعة (Rapid IV Push) لأنه يسبب هبوط ضغط حاد واضطراب نظم — يُعطى عضلياً 10 IU أو بالتنقيط المخفف فقط!',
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
        drug: 'Aspocid 75mg × 4 أقراص (300mg مضغاً) + Plavix 300–600mg (أو Brilique 180mg للقسطرة فقط!)',
        dose: '**Aspirin 300mg مضغاً فوراً** + **Clopidogrel 600mg** (قبل القسطرة PCI) أو **300mg مع مذيب الجلطة** (و **75mg فقط لعمر ≥ 75 سنة** مع المذيب!)',
        duration: 'تحميل فوري STAT',
        role: 'er_stat',
        egpNote: 'تحذير قاتل: Brilique (Ticagrelor) مخصص للقسطرة PCI أو NSTEMI فقط — وممنوع إعطاؤه مع مذيب الجلطة Streptokinase!',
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
        drug: '2) إدخال K+ للخلايا: Actrapid 5–10 units IV + 50ml D50% (أو 250ml D10%) + Farcolin نيبولايزر',
        dose: '**5–10 وحدات Actrapid** (يُفضّل **5 وحدات في مرضى الفشل الكلوي** لخفض هبوط السكر المتأخر!) + 25 جم جلوكوز خلال 15–30 د (بدون جلوكوز فقط لو RBS > 250!) + **Farcolin 10–20mg** نيبولايزر',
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
        drug: '1) أكسجين مُعاير (Venturi 24–28% أو Nasal 1–2 L/min) — استهدف SpO2 = 88%–92% مع إعادة قياس ABG',
        dose: 'ابدأ NIV (BiPAP) عند الفشل التنفسي الحاد المصحوب باحتباس CO2 (pH ≤ 7.35 و PaCO2 ≥ 45 mmHg و/أو جهد تنفسي شديد دون موانع NIV) — وحتى لو pH < 7.25 أو تدهور الوعي يلزم تقييم ICU/مجرى الهواء الفوري ومراقبة لصيقة وجاهزية للتنبيب',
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
        drug: '4) مضاد حيوي (فقط مع زيادة صديد البلغم + عرض أساسٍ ثانٍ [نهجان أو كمية البلغم] أو الحاجة لـ NIV/تهوية): Augmentin 875/125mg أو Doxycycline أو Azithromycin',
        dose: 'Augmentin 875/125mg (1g) كل 12 ساعة × 5 أيام — أو Doxycycline 100mg q12h × 5 أيام — أو Azithromycin 500mg مرة يومياً × 3 أيام (أو 500mg يوم 1 ثم 250mg × 4 أيام؛ راجع الكلى وQT)',
        duration: '5 أيام (أو 3 أيام لـ Azithromycin)',
        role: 'adjunct',
      },
      {
        drug: '5) للمريض المحجوز: وقاية من الجلطات الوريدية (VTE Prophylaxis — Clexane / Enoxaparin)',
        dose: '40mg تحت الجلد مرة يومياً (تُعدّل في قصور الكلى أو الوزن الشديد ما لم يوجد مانع نزف — GOLD)',
        duration: 'طوال فترة الحجز',
        role: 'adjunct',
      },
    ],
    alternatives: [
      'لا يُوصف Levofloxacin تجريبياً لمجرد تكرر التفاقم؛ يُحجز فقط عند وجود عوامل خطورة موثّقة لـ Pseudomonas (أو عزل سابق) مع أخذ مزرعة بلغم، مراجعة الكلى وQT والأوتار، واستشارة الصدر.',
    ],
    neverDo: [
      'تجنّب الأكسجين عالي التدفق غير المُعاير في تفاقم COPD — استخدم أكسجيناً مضبوطاً (هدف 88–92%) مع إعادة قياس ABG لتجنّب تفاقم احتباس CO2 والحماض التنفسي.',
      'ممنوع المهدئات والمنومات (تثبّط مركز التنفس).',
    ],
    disposition: 'حجز مع pH ≤ 7.35، SpO2 < 88%، إرهاق تنفسي، فشل تحسن بعد الجلسات، أو أمراض مصاحبة غير مستقرة؛ خروج للمستقر مع مراجعة صدر.',
    patientAdvice: [
      'الإقلاع عن التدخين هو التدخل الوحيد الذي يوقف تدهور الرئة؛ التزم ببخاخات الصيانة وتطعيم الإنفلونزا والمكورات الرئوية.',
    ],
    redFlags: ['نعاس وتشوش وعي أو حماض تنفسي شديد (تقييم ICU/مجرى الهواء فوراً)', 'زرقة ونهجان شديد وإرهاق تنفسي', 'تورم ساقين وألم صدر (اشتباه PE/فشل قلب)'],
    evidenceSource: 'GOLD 2025 / 2026 COPD',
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
        drug: 'نقط أذن Ciprofloxacin 0.3% ± Dexamethasone 0.1% (مثل Ciprocin 0.3% / Ciloxan 0.3% / Ciprocort)',
        dose: 'تُحدّد عدد النقط وفق تركيز ونشرة المستحضر (غالباً 3–4 نقط كل 12 ساعة) بعد تنظيف القناة اللطيف (Aural Toilet) أو وضع فتيل أذن (Ear Wick) عند انسداد القناة — آمنة حتى لو الطبلة مثقوبة',
        duration: '7 أيام',
        role: 'first_line',
      },
      {
        drug: 'Brufen 400mg (فقط بدون موانع كلى/قرحة/حمل/سيولة) أو Cetal 500–1000mg',
        dose: 'كل 6–8 ساعات (ألم الأذن الخارجية شديد جداً ويحتاج تسكيناً كافياً أول 48 ساعة مع ضبط الجرعة الفردية)',
        duration: '3–5 أيام',
        role: 'adjunct',
      },
    ],
    alternatives: [
      'لو القناة مسدودة بالتورم أو الإفرازات: تنظيف القناة (Aural Toilet) ووضع فتيل أذن (Ear Wick) بعيادة ENT لإيصال النقط للداخل.',
      'لو إفرازات سوداء/بيضاء قطنية وحكة شديدة (فطريات الأذن Otomycosis): شفط جاف بعيادة ENT + Clotrimazole (تأكد من سلامة الطبلة أولاً — Clotrimazole غير سام للأذن لكن المذيب السائل قد يحرق الأذن الوسطى مع الثقب فيُفضّل الكريم أو Ear Wick بيد ENT!).',
    ],
    neverDo: [
      'ممنوع صرف مضادات حيوية فموية (مثل Augmentin) لالتهاب الأذن الخارجية البسيط بدون سكر أو ضعف مناعة أو انتشار خارج القناة (الموضعي أعلى تركيزاً ولا يغطي Augmentin بكتيريا Pseudomonas!).',
      'ممنوع قطرات Neomycin/Gentamicin لو الطبلة مثقوبة (سامة للأذن الداخلية!).',
    ],
    disposition: 'علاج منزلي للحالات البسيطة؛ أما اشتباه Malignant (Necrotizing) Otitis Externa (مريض سكر/ضعف مناعة بألم ليلي شديد أو نسيج حبيبي بالقناة) ← حجز مستشفى عاجل وتقييم ENT + تصوير (CT/MRI) + أخذ عينات/مزارع متى أمكن + علاج جهازي طويل المدة مضاد للـ Pseudomonas وضبط صارم للسكر ومتابعة موضوعية.',
    patientAdvice: [
      'امنع دخول الماء للأذن تماماً أثناء الاستحمام (قطنة بفازلين) ولا تستخدم أعواد القطن.',
    ],
    redFlags: ['مريض سكر/مناعة ضعيفة بألم ليلي عنيف أو نسيج حبيبي أو شلل عصب الوجه (Malignant Otitis Externa!)', 'انتشار احمرار وتورم للوجه والرقبة'],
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
        drug: 'في الدوار الحاد الشديد مع قيء: Danset 4mg IV/PO أو Dramenex (Dimenhydrinate) 50mg',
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
      'لا تكتب Dramenex أو Stugeron لشهور متصلة (يؤخر التعويض المركزي ويسبب دوخة مزمنة!).',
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
        dose: 'كورس مزدوج إلزامي لـ **6 أسابيع** لمنع الانتكاس! (للأطفال `< 8 سنوات`: Septrin + Rifampicin · **وفي الحامل**: Rifampicin مع تجنّب Septrin بالثلث الأول وبعد الأسبوع 36!)',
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
        egpNote: 'انتبه لفخ التركيز بمصر: Predsol العادي 5mg/5ml بينما Predsol Forte = 15mg/5ml (3 أضعاف التركيز — احسب على العبوة الفعلية!)',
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
      'التهاب الحفاضات (Napkin Dermatitis): كريم Zinc Oxide سميك (Sudocrem / Zinc Olive) + كريم Miconaz 2% لو فطريات بالثنايا (لون أحمر لامع مع نقاط جانبية Satellite lesions).',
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
    title: 'التهاب الزائدة الدودية الحاد — تحضير الاستقبال وخروج العملية (Acute Appendicitis)',
    category: 'جراحة وعظام وجلدية',
    rotation: 'surgery',
    setting: 'both',
    complaint: 'ألم ينتقل من حول السرة إلى الربع السفلي الأيمن (McBurney) مع غثيان وفقدان شهية وحرارة خفيفة (تقييم Alvarado/AIR + سونار/CT)',
    prescription: [
      {
        drug: '1) تحضير الاستقبال الفوري: صيام NPO + كانيولا + Ringer Lactate (100–150 ml/hr) + Perfalgan 1g IV + اختبار حمل β-hCG!',
        dose: 'التسكين الآمن بـ **Paracetamol 1g IV** (أو Fentanyl بجرعة صغيرة عند شدة الألم) لا يُخفي علامات البطن الحادة ولا يؤخر الجراحة + **اختبار حمل β-hCG إجباري لأي أنثى بسن الإنجاب!**',
        duration: 'قبل العمليات STAT',
        role: 'er_stat',
      },
      {
        drug: '2) الزائدة غير المضاعفة (Uncomplicated): جرعة مضاد وقائية وحيدة فقط قبل الشق بـ 30–60 د',
        dose: '**Cefaxone 1–2g IV + Flagyl 500mg IV** (أو Cefoxitin 2g IV) — **ولا يُستكمل أي مضاد حيوي بعد العملية نهائياً!**',
        duration: 'جرعة واحدة قبل الشق فقط',
        role: 'first_line',
      },
      {
        drug: '3) الزائدة المضاعفة (مثقوبة/غرغرينا/خراج): مضاد وريدي 3–5 أيام بعد التنظيف الجراحي',
        dose: '**Ceftriaxone 1–2g IV مرة واحدة كل 24 ساعة** (وليس كل 12 ساعة!) + **Metronidazole 500mg IV كل 8 ساعات** (ويمكن استكمال فموي بـ Augmentin 1g q12h عند زوال الحرارة لإكمال 4–5 أيام إجمالاً)',
        duration: '3–5 أيام بعد السيطرة الجراحية',
        role: 'alternative',
      },
      {
        drug: '4) روشتة الخروج بعد العملية (العيادة/المنزل): مسكن + غيار جاف + فك الغرز يوم 7–10',
        dose: '**Cetal 1g كل 6–8س** (أو **Brufen 400mg** بعد الأكل × 3–5 أيام لو الكلى سليمة) + مشي مبكر ومنع حمل الأثقال — **وبدون مضاد فموي في الزائدة غير المضاعفة!**',
        duration: '3–5 أيام تسكين',
        role: 'adjunct',
      },
    ],
    alternatives: [
      'حساسية بنسلين/سيفالوسبورين شديدة: Ciprofloxacin 400mg IV + Metronidazole 500mg IV.',
    ],
    neverDo: [
      'ممنوع تماماً إغفال اختبار الحمل (β-hCG) لأي أنثى في سن الإنجاب بألم أسفل البطن الأيمن (استبعاد Ectopic Pregnancy — rx-99!).',
      'ممنوع تماماً صرف مضادات حيوية فموية لمدة أسبوع بعد استئصال الزائدة غير المضاعفة (لا فائدة وتزيد المقاومة والإسهال)، وممنوع وصف Ceftriaxone كل 12 ساعة للزائدة!',
      'ممنوع خلط Ceftriaxone (Cefaxone) مع محلول Ringer Lactate في نفس الخط الوريدي بدون غسيل بالمحلول الملحي (يترسّب مع الكالسيوم!).',
      'ممنوع إعطاء ملينات أو حقن شرجية قبل العملية (تزيد خطر انفجار الزائدة!).',
    ],
    disposition: 'حجز جراحة عامة فوري لإجراء Laparoscopic Appendectomy خلال 24 ساعة؛ خروج بعد 24–48 ساعة للزائدة غير المضاعفة.',
    patientAdvice: [
      'ممنوع الأكل أو الشرب أو تناول ملينات قبل تقييم الجرّاح؛ وبعد العملية الحفاظ على الجرح جافاً ونظيفاً والعودة فوراً عند احمرار أو صديد أو سخونية.',
    ],
    redFlags: ['تحجر كامل للبطن (Generalized Rigidity)', 'سخونية > 39°م وتسرع نبض وهبوط ضغط (Perforation / Sepsis)', 'بعد العملية: حرارة أو تورم وصديد بالجرح أو قيء متكرر'],
    evidenceSource: 'WSES 2020 Jerusalem Appendicitis',
  },
  {
    id: 'rx-67',
    title: 'التهاب المرارة الحاد والمغص المراري (Acute Cholecystitis & Biliary Colic — Tokyo)',
    category: 'جراحة وعظام وجلدية',
    rotation: 'surgery',
    setting: 'both',
    complaint: 'مغص مراري بسيط: نوبة < 6س بدون حرارة · التهاب مرارة حاد: ألم مستمر > 6س بالربع العلوي الأيمن + Murphy Sign + سخونية/WBCs + سونار إيجابي',
    prescription: [
      {
        drug: '1) التهاب المرارة الحاد بالاستقبال: صيام NPO + محاليل + Ketolac 30mg IV/IM (أو Perfalgan 1g IV) + Danset 4mg للقيء',
        dose: 'اسحب **CBC، ALT/AST، Bilirubin (Direct/Total)، ALP، و Lipase** (لاستبعاد حصوة القناة المرارية والتهاب البنكرياس!) + **سونار بطن عاجل**',
        duration: 'أوامر استقبال STAT',
        role: 'er_stat',
      },
      {
        drug: '2) المضاد الوريدي (حسب شدة Tokyo Guidelines): Cefaxone 1–2g IV كل 24س (± Flagyl في الشديد/الغرغرينا!)',
        dose: 'درجة خفيفة/متوسطة (Grade I–II): **Cefaxone 1–2g IV كل 24س** (أو **Unasyn 3g IV q6h**) · درجة شديدة/مسنين/سكري/اشتباه غرغرينا: أضف **Flagyl 500mg IV q8h** (أو **Tazocin 4.5g / Meropenem**)!',
        duration: 'حتى الجراحة المبكرة (أو 4–5 أيام)',
        role: 'first_line',
      },
      {
        drug: '3) المغص المراري البسيط فقط بالعيادة (< 6 ساعات، بدون سخونية أو التهاب بالسونار): مسكن + حمية + حجز منظار مرارة',
        dose: '**Cataflam 50mg** أو **Ketolac / Brufen** (أقوى مسكن نوعي للمغص المراري لو الكلى سليمة؛ والبديل **Cetal 1g**) + حمية قليلة الدهون وحجز **Elective Laparoscopic Cholecystectomy** — **وبدون مضاد حيوي!**',
        duration: 'عند النوبة + إحالة جراحة',
        role: 'alternative',
      },
    ],
    alternatives: [
      'استئصال المرارة بالمنظار مبكراً (Early Laparoscopic Cholecystectomy خلال أول 72 ساعة من الأعراض) هو الخيار الذهبي لالتهاب المرارة الحاد؛ وفي المريض غير اللائق للجراحة بـ Grade III يُجرى Percutaneous Cholecystostomy.',
    ],
    neverDo: [
      'ممنوع تأخير ERCP العاجل إذا وُجد ثالوث Charcot (سخونية + صفراء + ألم RUQ = Acute Cholangitis القاتل — راجع rx-148!).',
      'ممنوع صرف مضادات حيوية لمغص مراري بسيط بدون حرارة أو علامات التهاب، وممنوع تأجيل الجراحة في التهاب المرارة الحاد لتكرار نوبات البنكرياس أو الانفجار!',
    ],
    disposition: 'التهاب المرارة الحاد: حجز جراحة عامة ومنظار مبكر خلال 72س؛ المغص المراري البسيط المستقر: خروج بمسكن وحمية لعيادة الجراحة.',
    patientAdvice: [
      'تجنّب الأطعمة الدسمة والمقلية والبيض والجبن كامل الدسم تماماً لحين إجراء استئصال المرارة بالمنظار.',
    ],
    redFlags: ['صفراء بالعين مع سخونية ورعشة (Acute Cholangitis — rx-148!)', 'هبوط ضغط وتشوش وعي (Reynolds Pentad)', 'ألم حزامي يمتد للظهر وارتفاع Lipase (Acute Pancreatitis — rx-68!)'],
    evidenceSource: 'Tokyo Guidelines 2018 / WSES',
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
        drug: '2) تسكين قوي: Perfalgan 1g IV + Fentanyl أو Morphine IV بالاستقبال عند اللزوم + Danset 4mg IV',
        dose: 'تقييم متكرر للتنفس وإدرار البول (≥ 0.5 ml/kg/hr) والـ BUN/Hct (تجنب Pethidine لسمّيته العصبية!)',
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
        drug: '3) للبواسير الحادة: Daflon 500mg (Diosmin) + كريم موضعي قصير (Procto-Glyvenol / Faktu / Sediproct ≤ 7 أيام)',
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

  // =========================================================================
  // PART 3: 24 ULTRA-STRICT EGYPTIAN ER RESUSCITATION & SPECIALTY BUNDLES (rx-77 .. rx-100)
  // =========================================================================

  // --- طوارئ وإنعاش وسموم (+14 -> 24 total in Emergency & Resuscitation) ---
  {
    id: 'rx-77',
    title: 'توقف القلب وإنعاش البالغين (Cardiac Arrest — ACLS & Post-ROSC)',
    category: 'طوارئ وإنعاش',
    rotation: 'emergency',
    setting: 'er',
    complaint: 'مريض فاقد الوعي، لا يتنفس طبيعياً، ولا يوجد نبض سُباتي (Carotid Pulse Check ≤ 10 ثوانٍ)',
    prescription: [
      {
        drug: '1) إنعاش قلبي رئوي عالي الجودة فوراً (High-Quality CPR) + توصيل جهاز الصدمات (Defibrillator)',
        dose: 'ضغطات صدرية **100–120/دقيقة** بعمق **5–6 سم** وارتداد كامل وتقليل التوقف **< 10 ثوانٍ** وتبديل المنقذ كل دقيقتين (30:2 قبل التنبيب · نفس كل 6 ثوانٍ بعد التنبيب)',
        duration: 'فوري ومستمر STAT',
        role: 'er_stat',
      },
      {
        drug: '2) نظم قابل للصدمة (VF / Pulseless VT): صدمة فورية 200J Biphasic + Adrenaline + Cordarone',
        dose: 'صدمة **200J** ← CPR دقيقتين ← **Adrenaline 1mg IV/IO (أمبول 1mg/1ml)** بعد الصدمة الثانية ثم كل **3–5 دقائق** ← **Amiodarone (Cordarone) 300mg IV** (أمبولان 150mg) بعد الصدمة الثالثة ثم **150mg** بعد الرابعة',
        duration: 'طوارئ ACLS',
        role: 'er_stat',
      },
      {
        drug: '3) نظم غير قابل للصدمة (Asystole / PEA): بدون صدمة! Adrenaline 1mg IV/IO فوراً + علاج 5Hs & 5Ts',
        dose: '**Adrenaline 1mg IV/IO فوراً** ثم كل **3–5 دقائق** + علاج الأسباب القابلة للعكس (**Hypoxia, Hypovolemia, H+ acidosis, Hypo/Hyperkalemia, Hypothermia · Tension PTX, Tamponade, Toxins, Thrombosis MI/PE**)',
        duration: 'طوارئ ACLS',
        role: 'er_stat',
      },
      {
        drug: '4) بعد عودة النبض (Post-ROSC): أكسجين مُعاير (SpO2 92–98%) + SBP ≥ 90 + ECG فوري خلال 10 دقائق',
        dose: 'تحويل فوري لـ ICU (أو قسطرة لو STEMI) + منع الحرارة (**< 37.5°م**) وتجنّب فرط التهوية (ETCO2 35–45)',
        duration: 'ما بعد الإنعاش',
        role: 'first_line',
      },
    ],
    alternatives: [
      'بديل Amiodarone في VF/pVT المقاوم: Lidocaine 1–1.5 mg/kg IV ثم 0.5–0.75 mg/kg؛ وفي Torsades de Pointes: MgSO4 10% (2g = 20 سم IV).',
    ],
    neverDo: [
      'ممنوع تماماً إعطاء صدمة كهربائية في Asystole أو PEA (لا تُرجع النبض وتضيّع الضغطات!).',
      'ممنوع إعطاء Atropine أو Calcium أو بيكربونات الصوديوم روتينياً في توقف القلب (فقط عند دواعٍ محددة مثل فرط البوتاسيوم أو تسمم TCA).',
      'ممنوع إيقاف الضغطات أكثر من 10 ثوانٍ للتنبيب أو فحص النبض!',
    ],
    disposition: 'حجز فوري ICU / CCU بعد عودة النبض (ROSC) مع ربط مباشر بمركز القسطرة لو السبب قلبي.',
    patientAdvice: [
      'تواصل واضح ومباشر مع أهل المريض وتوثيق أوقات الصدمات والأدوية بالساعة والدقيقة في التذكرة الطبية.',
    ],
    redFlags: ['استمرار عدم استجابة مع ETCO2 < 10 mmHg بعد 20 دقيقة CPR عالي الجودة', 'تكرار VF/VT بعد عودة النبض', 'اشتباه Tension Pneumothorax أو Hyperkalemia غير معالج'],
    evidenceSource: 'AHA ACLS 2025 / ERC',
  },
  {
    id: 'rx-78',
    title: 'تسمم الدم والصدمة الإنتانية للبالغين (Adult Sepsis & Septic Shock — Hour-1 Bundle)',
    category: 'طوارئ وإنعاش',
    rotation: 'emergency',
    setting: 'er',
    complaint: 'اشتباه عدوى + خلل أعضاء حاد (هبوط ضغط SBP < 90 أو MAP < 65، تسرع تنفس ≥ 22، تشوش وعي، قلة بول، أو Lactate > 2)',
    prescription: [
      {
        drug: '1) حزمة الساعة الأولى: سحب مزرعتي دم (2 Blood Cultures) + Lactate + تحاليل كاملة قبل المضاد!',
        dose: 'سحب من مكانين + CBC/CRP/كلى/كبد/تجلط/ABG — **لا تؤخر المضاد الحيوي أكثر من 45 دقيقة أبداً!**',
        duration: 'فوري خلال 15–30 د',
        role: 'er_stat',
      },
      {
        drug: '2) مضاد حيوي وريدي واسع الطيف خلال الساعة الأولى حسب المصدر',
        dose: 'مصدر مجتمعي (رئة/بطن): **Cefaxone 2g IV + Flagyl 500mg IV** (أو **Unasyn 3g IV q6h**) · صدمة إنتانية/مستشفيات: **Meropenem 1g IV q8h** (أو **Tazocin 4.5g q6–8h**) + **Vancomycin 15–20 mg/kg IV** لو اشتباه MRSA',
        duration: 'فوري STAT ثم مراجعة المزرعة',
        role: 'er_stat',
      },
      {
        drug: '3) محاليل متوازنة: Ringer Lactate أو Normal Saline بمعدل 30 ml/kg خلال أول 3 ساعات',
        dose: 'تُعطى على دفعات **500 ml** مع إعادة تقييم مستمرة للضغط والنبض والرئة وإدرار البول وتصريف Lactate',
        duration: 'أول 3 ساعات',
        role: 'er_stat',
      },
      {
        drug: '4) رافع الضغط الخط الأول: Noradrenaline (Levophrine 4mg/4ml أو Mylan 8mg/4ml) لاستهداف MAP ≥ 65 mmHg',
        dose: 'ابدأه مبكراً إذا بقي **MAP < 65** رغم المحاليل (يُسمح ببدئه مؤقتاً في كانيولا طرفية كبيرة لحين تركيب Central Line!)',
        duration: 'ICU مستمر',
        role: 'first_line',
        egpNote: 'انتبه لتركيز الأمبول بمصر: Levophrine (4mg/4ml = 1mg/ml) بينما Noradrenaline Mylan (8mg/4ml = 2mg/ml = الضعف!) · وفي الصدمة المقاومة أضف Hydrocortisone 50mg IV q6h.',
      },
    ],
    alternatives: [
      'السيطرة العاجلة على البؤرة (Source Control) خلال 6–12 ساعة: تصريف خراج، إزالة قسطرة ملوثة، دعامة حالب لانسداد صديدي، أو جراحة بطن.',
    ],
    neverDo: [
      'ممنوع تأخير المضاد الحيوي الوريدي لانتظار السونار أو الأشعة أو نتيجة المزرعة في الصدمة الإنتانية (كل ساعة تأخير ترفع الوفيات!).',
      'ممنوع استخدام Dopamine كخط أول بدل Noradrenaline (يرفع اضطرابات النظم والوفيات!).',
      'ممنوع خلط Ceftriaxone (Cefaxone) في نفس الخط الوريدي مع Ringer Lactate بدون غسيل بالمحلول الملحي (يترسّب مع الكالسيوم!).',
    ],
    disposition: 'حجز فوري ICU / رعاية متوسطة مع قسطرة بولية لحساب الخارج (هدف ≥ 0.5 ml/kg/hr) وإعادة Lactate بعد 2–4 ساعات.',
    patientAdvice: [
      'إعادة تقييم المضادات وتضييق طيفها (De-escalation) فور ظهور نتائج المزارع بعد 48–72 ساعة.',
    ],
    redFlags: ['MAP < 65 رغم المحاليل', 'Lactate ≥ 4 mmol/L أو عدم هبوطه', 'انقطاع بول أو هبوط وعي أو فشل تنفسي'],
    evidenceSource: 'Surviving Sepsis Campaign',
  },
  {
    id: 'rx-79',
    title: 'التسمم بالمبيدات الحشرية الفسفورية في مصر (Organophosphate — Atropinization)',
    category: 'طوارئ وإنعاش',
    rotation: 'emergency',
    setting: 'er',
    complaint: 'تعرض لمبيد زراعي/حشري + أعراض DUMBELS (إفرازات رئة غزيرة، عرق، لعاب، ضيق حدقة Pinpoint، بطء نبض، تشنجات، ارتعاش عضلي)',
    prescription: [
      {
        drug: '1) حماية الطاقم (PPE) + نزع الملابس وغسيل الجلد بالماء والصابون + أكسجين وتشفيط إفرازات الصدر',
        dose: 'نزع كل الملابس الملوثة في كيس مغلق فوراً لمنع استمرار الامتصاص الجلدي ومنع تسمم الطاقم الطبي!',
        duration: 'فوري STAT',
        role: 'er_stat',
      },
      {
        drug: '2) Atropine IV ببروتوكول مضاعفة الجرعة (Doubling Dose — أمبول مصر 1mg/1ml)',
        dose: 'ابدأ **1–2 mg IV** ثم **ضاعف الجرعة كل 3–5 دقائق** (2 ← 4 ← 8 ← 16 mg...) حتى **جفاف الصدر تماماً (Clear Chest) + HR > 80 + SBP > 80** ← ثم تسريب مستمر **10–20% من إجمالي جرعة التحميل/ساعة**!',
        duration: 'طوارئ STAT ثم 24–72س',
        role: 'er_stat',
        egpNote: 'المعيار الصحيح لإيقاف المضاعفة هو جفاف الرئة من الإفرازات وليس اتساع حدقة العين!',
      },
      {
        drug: '3) Pralidoxime (2-PAM) لتنشيط الإنزيم + Dormicum / Valium للتشنجات والهياج',
        dose: '**Pralidoxime 30 mg/kg IV** خلال 30 د ثم **8 mg/kg/hr** (بمركز السموم) + **Diazepam 10mg IV** أو **Midazolam** للتشنجات',
        duration: 'حسب شدة التسمم',
        role: 'first_line',
      },
    ],
    alternatives: [
      'تُؤجل محاولة التنبيب بعد الأتروبين والأكسجة الجيدة لتقليل خطر توقف القلب بسبب الهيبوكسيا، وبمراعاة استخدام Rocuronium بدل Succinylcholine.',
    ],
    neverDo: [
      'ممنوع تماماً استخدام Succinylcholine في التنبيب (يُطيل الشلل العضلي لساعات بسبب تثبيط إنزيم الكولين إستيريز!).',
      'ممنوع إيقاف Atropine بمجرد اتساع الحدقة بينما الصدر ما زال ممتلئاً بالإفرازات (Bronchorrhea هي سبب الوفاة الأول!).',
      'ممنوع لمس المريض أو ملابسه بدون قفازات (خطر التسمم الثانوي للطبيب والتمريض).',
    ],
    disposition: 'حجز فوري ICU / مركز سموم ومراقبة 48–72 ساعة لاحتمال الضعف العضلي الوسيط (Intermediate Syndrome).',
    patientAdvice: [
      'التقييم النفسي الإلزامي قبل الخروج لو كان التسمم مقصوداً، وإرشادات تخزين المبيدات بعيداً عن الأطفال.',
    ],
    redFlags: ['إفرازات صدرية غزيرة مع هبوط SpO2', 'ضعف عضلات الرقبة والتنفس (تنبيب عاجل)', 'تشنجات متكررة أو بطء قلب شديد'],
    evidenceSource: 'Egypt Poison Centers / WHO',
  },
  {
    id: 'rx-80',
    title: 'تسمم «حبة الغلة» القاتلة في مصر (Aluminum Phosphide — ER Emergency)',
    category: 'طوارئ وإنعاش',
    rotation: 'emergency',
    setting: 'er',
    complaint: 'بلع قرص حفظ الغلال (رائحة ثوم/سمك متعفن) + قيء عنيف، ألم بطن، هبوط ضغط حاد مقاوم، حماض شديد، أو اضطراب نظم قلبي',
    prescription: [
      {
        drug: '1) إزالة التلوث الجاف فقط: زيت برافين (Paraffin Oil) أو زيت جوز هند فموياً (خلال أول 1–2 ساعة مع وعي كامل)',
        dose: '**50–100 مل زيت برافين / جوز هند** فقط لتقليل تحرر غاز الفوسفين — **وممنوع قطرة ماء واحدة!**',
        duration: 'جرعة مبكرة STAT',
        role: 'er_stat',
      },
      {
        drug: '2) إنعاش الصدمة والقلب: كانيولتين + مونيتور ECG مستمر + Noradrenaline مبكراً + MgSO4 10% IV',
        dose: '**MgSO4 10% (أمبول مصري 1g/10ml): 1–2 جم (= 10–20 سم) IV ببطء** (مثبّت لغشاء القلب ومضاد للأكسدة) + **Noradrenaline** للضغط + **Hydrocortisone 100mg IV** للصدمة المقاومة',
        duration: 'ICU طارئ',
        role: 'er_stat',
      },
      {
        drug: '3) تصحيح الحماض الأيضي الشديد (pH < 7.1) + حماية مبكرة لمجرى الهواء وتنبيب عند اللزوم',
        dose: 'سحب ABG و K+ و ECG كل 1–2 ساعة؛ **NaHCO3** فقط لو pH < 7.1 مع تهوية كافية + مضاد قيء **Danset 4mg IV**',
        duration: 'ICU طارئ',
        role: 'first_line',
      },
    ],
    alternatives: [
      'أثبتت بروتوكولات مراكز السموم المصرية فائدة إضافة N-Acetylcysteine (NAC) و Vitamin C/E كعوامل مساعدة مضادة للأكسدة داخل الـ ICU.',
    ],
    neverDo: [
      'الممنوع القاتل رقم 1 في مصر: ممنوع تماماً شرب الماء أو اللبن أو العصير أو عمل غسيل معدة بالماء أو المحلول الملحي (الماء يطلق غاز الفوسفين PH3 القاتل فوراً!).',
      'ممنوع طمأنة المريض وصرفه للبيت حتى لو كانت علاماته الحيوية طبيعية في أول ساعة (الصدمة والـ VF تظهر فجأة خلال ساعات!).',
    ],
    disposition: 'حجز فوري وإلزامي ICU / مركز سموم على مونيتور ECG مستمر لمدة 48–72 ساعة على الأقل.',
    patientAdvice: [
      'توعية فورية للأسرة بعدم إعطاء أي ماء أو لبن لحالات بلع حبة الغلة والتوجه مباشرة لأقرب مركز سموم.',
    ],
    redFlags: ['هبوط ضغط SBP < 90 أو تسرع نبض', 'تغيرات ECG (VT/VF/ST elevation/Heart Block)', 'حماض استقلابي شديد (pH < 7.2) أو اضطراب وعي'],
    evidenceSource: 'Ain Shams & Cairo Poison Centers',
  },
  {
    id: 'rx-81',
    title: 'تسمم الباراسيتامول والكلور والكيروسين وبلع البطارية (Toxins & Button Battery)',
    category: 'طوارئ وإنعاش',
    rotation: 'emergency',
    setting: 'er',
    complaint: 'أشهر سموم الاستقبال المصري: جرعة زائدة باراسيتامول (> 150 mg/kg)، شرب كلور/بطاس أو كيروسين (جاز)، أو طفل بلع بطارية ساعة',
    prescription: [
      {
        drug: '1) تسمم الباراسيتامول (> 150 mg/kg أو > 7.5–10g): فحم نشط (خلال 1–4س) + ترياق N-Acetylcysteine (NAC)',
        dose: 'اسحب مستوى الباراسيتامول عند **4 ساعات** من البلع + ابدأ **NAC** (أقصى فعالية **خلال أول 8 ساعات**): **150 mg/kg** في ساعة ← **50 mg/kg** في 4س ← **100 mg/kg** في 16س (وإن لم يتوفر القياس بالمحافظة ابدأ NAC فوراً للجرعة السامة!)',
        duration: 'بروتوكول 21 ساعة',
        role: 'er_stat',
      },
      {
        drug: '2) الكلور/البطاس (Corrosives) والكيروسين (الجاز): تقييم مجرى الهواء + صيام NPO + متابعة رئة/منظار',
        dose: 'للكيروسين: مراقبة SpO2 و **CXR بعد 6 ساعات** (التهاب رئوي كيميائي) · للكلور/البطاس: **Controloc IV** + **منظار مريء خلال 12–24 ساعة** عند صعوبة البلع/سيلان اللعاب/حروق الفم',
        duration: 'ملاحظة 6–24 ساعة',
        role: 'first_line',
      },
      {
        drug: '3) بلع البطارية (Button Battery): أشعة CXR فورية (رقبة + صدر + بطن) ← منظار طارئ خلال ساعتين لو بالمريء!',
        dose: 'لو الطفل **> سنة** والبلع **< 12 ساعة**: أعطِ **ملعقتين صغيرتين عسل (10 مل) كل 10 دقائق** (حتى 6 جرعات) في الطريق للمنظار لتقليل حرق المريء!',
        duration: 'طوارئ منظار < 2 ساعة',
        role: 'er_stat',
        egpNote: 'تحذير حاسم: ممنوع العسل تماماً للطفل أقل من سنة (خطر Infant Botulism)!',
      },
    ],
    alternatives: [
      'لو البطارية وصلت للمعدة وبدون أعراض في طفل > 5 سنوات (< 20mm): متابعة بأشعة بعد 4–7 أيام؛ لكن أي بطارية بالمريء = منظار فوري خلال ساعتين!',
    ],
    neverDo: [
      'ممنوع تماماً إحداث قيء أو عمل غسيل معدة أو إعطاء فحم نشط أو تعادل بحمض/خل في حالات شرب الكلور/البطاس أو الكيروسين (يضاعف حروق المريء والالتهاب الرئوي الاستنشاقي!).',
      'ممنوع تأخير أشعة CXR أو انتظار خروج بطارية المريء بالبراز (تثقب المريء والأورطي خلال ساعتين!).',
    ],
    disposition: 'تسمم باراسيتامول/كاويات: حجز مركز سموم/باطنة؛ كيروسين بدون أعراض بعد 6س و CXR طبيعي: خروج بتعليمات؛ بطارية بالمريء: تحويل فوري لمنظار طارئ.',
    patientAdvice: [
      'ممنوع تماماً تخزين الكلور أو الجاز أو البطاس في زجاجات مياه أو عصير داخل المنزل.',
    ],
    redFlags: ['كحة شديدة أو نهجان أو هبوط SpO2 بعد الكيروسين', 'سيلان لعاب أو بحة صوت أو ألم صدر بعد الكلور أو البطارية', 'ألم أعلى البطن أو ارتفاع ALT/INR بعد الباراسيتامول'],
    evidenceSource: 'Poison Control / NASPGHAN / TOXBASE',
  },
  {
    id: 'rx-82',
    title: 'لدغة العقرب والثعبان في مصر (Scorpion Sting & Snake Bite — Egypt Antivenom)',
    category: 'طوارئ وإنعاش',
    rotation: 'emergency',
    setting: 'er',
    complaint: 'لدغة عقرب (ألم ناري، تعرق، قيء، ارتفاع ضغط، نهجان — خاصة بالصعيد والمحافظات) أو لدغة ثعبان (تورم متصاعد، نزيف، تدلي جفون)',
    prescription: [
      {
        drug: '1) الإسعاف الفوري: تهدئة وتثبيت الطرف على مستوى القلب + تنظيف الجرح + Paracetamol + Tetanus',
        dose: 'انزع الخواتم والساعة فوراً قبل التورّم + سحب **CBC، PT/INR، Fibrinogen، وظائف كلى، واختبار التجلط 20WBCT** للدغة الثعبان',
        duration: 'فوري STAT',
        role: 'er_stat',
      },
      {
        drug: '2) لدغة العقرب (الدرجة 2–3: أعراض جهازية أو أطفال): مصل العقرب المصري + Prazosin فموياً',
        dose: '**Scorpion Antivenom** بالتنقيط البطيء في Saline (مع تجهيز Adrenaline للحساسية!) + **Prazosin فموياً (30 mcg/kg للأطفال · 0.5–1 mg للبالغين)** لكسر عاصفة الكاتيكولامين ومنع الارتشاح الرئوي!',
        duration: 'حجز ICU / ملاحظة 24س',
        role: 'er_stat',
      },
      {
        drug: '3) لدغة الثعبان (تورم متصاعد / نزيف أو تطاول INR / تدلي جفون أو ضعف تنفس): مصل الثعبان متعدد التكافؤ',
        dose: '**Polyvalent Snake Antivenom** (أمبولات وزارة الصحة) بالتنقيط الوريدي البطيء في Saline خلال 30–60 د مع مراقبة الحساسية وتكرار INR بعد 6 ساعات',
        duration: 'حجز 24 ساعة على الأقل',
        role: 'er_stat',
      },
    ],
    alternatives: [
      'لدغة العقرب الدرجة 1 (ألم موضعي فقط في بالغ بدون أعراض جهازية): تسكين (Paracetamol / Lidocaine موضعي) وملاحظة 4–6 ساعات بالاستقبال.',
    ],
    neverDo: [
      'ممنوع تماماً تشريط مكان اللدغة بالموس أو مص السم بالفم أو كيّ الجرح أو وضع رباط خانق (Tourniquet — يسبب غرغرينا ويضاعف النزيف)!',
      'ممنوع حقن المصل عضلياً في لدغة الثعبان مع وجود سيولة/تطاول INR (يسبب تجمّعاً دموياً ضخماً — يُعطى وريدياً مخففاً فقط!).',
      'ممنوع صرف طفل لدغه عقرب قبل مراقبة لا تقل عن 6–12 ساعة.',
    ],
    disposition: 'أطفال لدغة العقرب والدرجة 2–3 أو أي لدغة ثعبان بأعراض: حجز ICU / قسم 24 ساعة؛ الدرجة 1 المستقرة: ملاحظة 4–6س ثم خروج بعلامات خطر.',
    patientAdvice: [
      'الهدوء وقلة الحركة يبطئان انتشار السم بالدم؛ وقياس محيط الطرف بالقلم كل ساعة يكشف تطور التورّم مبكراً.',
    ],
    redFlags: ['نهجان أو بلغم وردي (ارتشاح رئوي حاد من لدغة العقرب)', 'نزيف لثة/جرح أو بول دموي أو تطاول INR', 'تدلي جفون (Ptosis) أو صعوبة بلع أو تنفس'],
    evidenceSource: 'Egypt MOH / WHO Snakebite',
  },
  {
    id: 'rx-83',
    title: 'الحروق الحادة ومحسوبات السوائل بالاستقبال (Acute Burns — ATLS / Parkland)',
    category: 'طوارئ وإنعاش',
    rotation: 'emergency',
    setting: 'er',
    complaint: 'حرق حراري أو كهربائي أو كيميائي — تقييم مجرى الهواء أولاً وحساب نسبة الحرق (Rule of 9s) وبدء محاليل Ringer Lactate',
    prescription: [
      {
        drug: '1) تبريد فوري بالماء الفاتر 20 دقيقة + خلع الخواتم/الملابس غير الملتصقة + فحص مجرى الهواء',
        dose: 'أي علامة حرق استنشاقي (حرق شعر الأنف، سخام بالفم، بحة صوت، حرق بمكان مغلق) = **استدعاء تخدير لتنبيب مبكر فوراً قبل تورم الحنجرة!**',
        duration: 'فوري STAT',
        role: 'er_stat',
      },
      {
        drug: '2) محاليل الحروق (≥ 20% TBSA بالغين · ≥ 10% أطفال): Ringer Lactate حسب ATLS / Parkland',
        dose: 'ATLS: **2 ml × الوزن(كجم) × %TBSA** للبالغين (**3 ml** للأطفال؛ أو Parkland **4 ml**) ← **النصف خلال أول 8 ساعات من وقت الحرق** والنصف خلال 16 ساعة، مع ضبط المعدل على إدرار البول (**0.5 ml/kg/hr بالغ · 1 ml/kg/hr طفل**)',
        duration: 'أول 24 ساعة من وقت الحرق',
        role: 'er_stat',
      },
      {
        drug: '3) تسكين وريدي قوي + Tetanus + غيار معقم نظيف (Mebo / Dermazin للحروق العميقة غير الوجه)',
        dose: '**Morphine / Fentanyl IV** + **Perfalgan 1g IV** + تطعيم التيتانوس + تغطية الحرق بشاش معقم (ومنع انخفاض حرارة المريض!)',
        duration: 'طوارئ وتحويل',
        role: 'first_line',
      },
    ],
    alternatives: [
      'في الحروق الكهربائية: راقب ECG لمدة 24 ساعة، افحص CK ولون البول (Rhabdomyolysis)، وارفع هدف إدرار البول إلى 1–1.5 ml/kg/hr!',
    ],
    neverDo: [
      'ممنوع تماماً وضع ثلج مباشر أو معجون أسنان أو دقيق أو قهوة على الحرق (يعمّق الحرق ويسبب عدوى شديدة!).',
      'ممنوع حساب الـ 8 ساعات الأولى من وقت وصول المستشفى — تُحسب دائماً من **وقت حدوث الحرق الفعلي**!',
      'ممنوع صرف مضادات حيوية جهازية وقائية روتينية في أول يوم للحرق بدون علامات عدوى.',
    ],
    disposition: 'تحويل فوري لمركز حروق متخصص في: > 10% عميق، حروق الوجه/اليدين/القدمين/الأعضاء التناسلية/المفاصل، الحروق الدائرية (خطر Escharotomy)، الكهربائية/الكيميائية، أو الاستنشاق.',
    patientAdvice: [
      'الحفاظ على دفء المريض ومنع الجفاف والالتزام بغيارات معقمة ومتابعة مركز الحروق.',
    ],
    redFlags: ['بحة صوت أو Stridor أو سعال بسخام أسود (تورم مجرى هواء قاتل!)', 'برودة أو غياب نبض بطرف به حرق دائري', 'بول داكن بلون الشاي أو انخفاض إدرار البول'],
    evidenceSource: 'ATLS 10th Ed / ABA Burns',
  },
  {
    id: 'rx-84',
    title: 'هبوط الصوديوم الشديد وسقف التصحيح القاتل (Severe Hyponatremia — Na+ < 125)',
    category: 'طوارئ وإنعاش',
    rotation: 'emergency',
    setting: 'er',
    complaint: 'Na+ < 125 mEq/L مع أعراض عصبية حادة (تشنجات، غيبوبة، قيء شديد، توقف تنفس) أو هبوط مزمن مع خطر تحلل المايلين الجسري (ODS)',
    prescription: [
      {
        drug: '1) فقط مع تشنجات أو غيبوبة حادة: Hypertonic Saline 3% IV بجرعة بولس محسوبة',
        dose: '**100–150 سم NaCl 3% وريدياً خلال 20 دقيقة** (تُكرر مرة أو مرتين فقط حتى تتوقف التشنجات أو يرتفع Na+ بـ **4–6 mEq/L** فقط!)',
        duration: 'طوارئ STAT',
        role: 'er_stat',
      },
      {
        drug: '2) في غياب الأعراض العصبية الحادة: عالج حسب الحالة الحجمية وافحص Na+ كل 4–6 ساعات',
        dose: 'جفاف (Hypovolemic) ← Normal Saline بحذر · طبيعي الحجم (SIADH) ← تقييد سوائل · احتباس (قلب/كبد) ← تقييد سوائل ومدرات',
        duration: 'أثناء الحجز',
        role: 'first_line',
      },
      {
        drug: '3) مراقبة السقف القاتل وإدرار البول كل ساعة (حماية من ODS)',
        dose: 'السقف الصارم: **ممنوع رفع الصوديوم أكثر من 6–8 mEq/L خلال 24 ساعة**! (لو زاد إدرار البول > 100 ml/hr أو قفز Na+ أسرع ← أعطِ **D5W** أو **Desmopressin** فوراً!)',
        duration: 'أول 48 ساعة',
        role: 'first_line',
      },
    ],
    alternatives: [
      'استبعد دائماً هبوط الصوديوم الكاذب (Pseudohyponatremia) بحساب الصوديوم المُصحّح مع السكر العالي (أضف 1.6 لكل 100 mg/dL سكر فوق 100).',
    ],
    neverDo: [
      'ممنوع تماماً رفع الصوديوم > 8–10 mEq/L في 24 ساعة (يسبب شللاً دائماً وغيبوبة بسبب تحلل المايلين الجسري ODS، خصوصاً في مرضى الكبد ونقص K+ وسوء التغذية!).',
      'ممنوع إعطاء 3% NaCl سريعاً لمريض هبوط صوديوم مزمن بدون أعراض عصبية حادة.',
    ],
    disposition: 'حجز فوري ICU / رعاية متوسطة لكل Na+ < 120 أو أي مريض بأعراض عصبية لمتابعة المعمل كل 4 ساعات.',
    patientAdvice: [
      'مراجعة الأدوية المسببة (مدرات الثيازيد، SSRIs، Carbamazepine) وضبط كمية السوائل اليومية.',
    ],
    redFlags: ['تشنجات أو تدهور وعي', 'إدرار بول مفاجئ > 100–150 مل/ساعة (ينذر بارتفاع صوديوم سريع قاتل!)', 'ظهور صعوبة بلع أو ضعف أطراف بعد 2–6 أيام (ODS)'],
    evidenceSource: 'ESE / European Hyponatremia Guideline',
  },
  {
    id: 'rx-85',
    title: 'العاصفة الدرقية الحادة بالترتيب الإلزامي (Thyroid Storm — Exact Sequence)',
    category: 'طوارئ وإنعاش',
    rotation: 'emergency',
    setting: 'er',
    complaint: 'ارتفاع حرارة شديد > 39°م + تسرع نبض > 140 أو AF سريع + هياج/هذيان أو فشل قلب/صفراء في مريض فرط غدة درقية (Burch-Wartofsky ≥ 45)',
    prescription: [
      {
        drug: '1) تهدئة القلب وتثبيط تحول T4→T3: Propranolol (Inderal) PO/IV',
        dose: '**Propranolol 60–80mg فموياً كل 4–6 ساعات** (أو **1mg IV ببطء** تحت مونيتور — وفي الربو/فشل القلب الشديد: Esmolol IV بحذر بالـ ICU)',
        duration: 'فوري STAT',
        role: 'er_stat',
      },
      {
        drug: '2) منع تصنيع الهرمون أولاً (قبل اليود بساعة!): PTU أو Carbimazole (Neomercazole)',
        dose: '**PTU 500–1000mg تحميل** ثم **250mg كل 4 ساعات** (الأفضل لأنه يمنع أيضاً تحول T4→T3!) أو **Carbimazole 20mg كل 4–6 ساعات** عبر الفم أو الرايل',
        duration: 'فوري STAT',
        role: 'er_stat',
      },
      {
        drug: '3) بعد ساعة كاملة على الأقل من PTU/Carbimazole: محلول Lugol\'s Iodine لمنع تحرر الهرمون',
        dose: '**5–10 نقط Lugol\'s Iodine** كل 6–8 ساعات (تُعطى **بعد ≥ 60 دقيقة من دواء الغدة** لمنع تفاقم العاصفة!)',
        duration: 'بعد ساعة من الخطوة 2',
        role: 'first_line',
      },
      {
        drug: '4) Hydrocortisone (Solu-Cortef) 100mg IV q8h + خفض الحرارة بـ Paracetamol + علاج السبب المحفز',
        dose: '**Solu-Cortef 100mg IV كل 8 ساعات** + كمادات باردة و **Perfalgan 1g IV** + محاليل وعلاج العدوى المحفزة',
        duration: 'حجز ICU',
        role: 'first_line',
      },
    ],
    alternatives: [
      'يُضاف Cholestyramine 4g ق6س عند توفره لربط هرمونات الغدة بالأمعاء في الحالات المقاومة.',
    ],
    neverDo: [
      'ممنوع تماماً إعطاء Lugol\'s Iodine قبل إعطاء PTU/Carbimazole بساعة على الأقل (يُغذي الغدة باليود ويفاقم العاصفة الدرقية!).',
      'ممنوع تماماً Aspirin / Salicylates لخفض الحرارة في العاصفة الدرقية (يطرد T4 الحر من البروتينات ويزيد السمية!).',
    ],
    disposition: 'حجز فوري ICU على مونيتور ECG مستمر؛ الوفيات عالية بدون علاج فوري متعدد الخطوات.',
    patientAdvice: [
      'الالتزام الصارم بأدوية الغدة الدرقية بعد الاستقرار وعدم إيقافها فجأة أبداً.',
    ],
    redFlags: ['تدهور وعي أو غيبوبة', 'فشل قلب حاد أو صدمة قلبية', 'صفراء وارتفاع إنزيمات كبد شديد'],
    evidenceSource: 'ATA / JTA Thyroid Storm',
  },
  {
    id: 'rx-86',
    title: 'الأزمة الكظرية الحادة بالاستقبال (Acute Adrenal Crisis)',
    category: 'طوارئ وإنعاش',
    rotation: 'emergency',
    setting: 'er',
    complaint: 'هبوط ضغط مقاوم للمحاليل + ألم بطن وقيء وإجهاد شديد + هبوط Na+ وارتفاع K+ وهبوط RBS (خاصة مع إيقاف كورتيزون مفاجئ أو مرض Addison)',
    prescription: [
      {
        drug: '1) Hydrocortisone (Solu-Cortef) 100mg IV STAT فوراً (لا تنتظر تحليل Cortisol!)',
        dose: 'اسحب عينة دم سريعة (Cortisol / ACTH إن أمكن) ← ثم احقن فوراً **Solu-Cortef 100mg IV STAT** يتبعه **50mg IV كل 6 ساعات** (أو 200mg/24س بالتنقيط)',
        duration: 'فوري STAT ثم 24–48س',
        role: 'er_stat',
      },
      {
        drug: '2) إنعاش المحاليل والسكر: 1 لتر Normal Saline 0.9% خلال أول ساعة + Dextrose عند الهبوط',
        dose: '**1L Normal Saline 0.9%** أول ساعة ثم 2–3 لتر خلال 24 ساعة + **D25% / D10%** لو RBS < 70 + علاج العدوى المحفزة',
        duration: 'أول 24 ساعة',
        role: 'er_stat',
      },
    ],
    alternatives: [
      'إذا لم يتوفر Hydrocortisone لحظياً: أعطِ Dexamethasone 4mg IV STAT (لا يتداخل مع قياس Cortisol المعملي، ثم حوّل لـ Hydrocortisone).',
    ],
    neverDo: [
      'ممنوع تماماً تأجيل حقنة Hydrocortisone 100mg IV لانتظار نتيجة معمل Cortisol (التأخير قاتل!).',
      'لا تحتاج لإعطاء Fludrocortisone أثناء جرعة Hydrocortisone 200mg/day (له مفعول Mineralocorticoid كافٍ عند هذه الجرعة).',
    ],
    disposition: 'حجز فوري ICU / رعاية متوسطة ومتابعة الضغط والصوديوم والبوتاسيوم والسكر.',
    patientAdvice: [
      'قواعد الأيام المرضية (Sick Day Rules): مضاعفة جرعة الكورتيزون الفموي عند الحمى/العدوى، وحمل كارت تعريف طبي لحالة القصور الكظري.',
    ],
    redFlags: ['استمرار هبوط الضغط رغم المحاليل و Hydrocortisone (استدعاء ICU لـ Noradrenaline واستبعاد Sepsis)', 'فرط بوتاسيوم شديد مع تغيرات ECG', 'هبوط سكر متكرر أو تشوش وعي'],
    evidenceSource: 'Endocrine Society Adrenal Crisis',
  },
  {
    id: 'rx-87',
    title: 'التهاب السحايا البكتيري الحاد (Acute Bacterial Meningitis — Door-to-Antibiotic < 1h)',
    category: 'طوارئ وإنعاش',
    rotation: 'emergency',
    setting: 'er',
    complaint: 'حرارة عالية + صداع شديد + تيبس رقبة (Neck Stiffness) + تشوش وعي أو طفح نزفي Petechiae (طوارئ قاتلة بالساعة!)',
    prescription: [
      {
        drug: '1) عزل رذاذ (Droplet Isolation) + مزرعتا دم + Dexamethasone قبل أو مع أول جرعة مضاد مباشرة!',
        dose: '**Dexamethasone (Epidron) 10mg IV** للبالغ (**0.15 mg/kg** للطفل) تُعطى **قبل أو مع أول جرعة مضاد مباشرة** (تخفض الوفيات والمضاعفات العصبية في Pneumococcal Meningitis!)',
        duration: 'كل 6 ساعات × 4 أيام',
        role: 'er_stat',
      },
      {
        drug: '2) المضاد الوريدي بجرعة السحايا المضاعفة فوراً (< ساعة من الوصول — لا تنتظر CT أو LP!)',
        dose: '**Ceftriaxone (Cefaxone) 2g IV كل 12 ساعة** (للطفل: **100 mg/kg/day ÷ 2**) + **Vancomycin 15–20 mg/kg IV كل 8–12 ساعة**',
        duration: '10–14 يوماً بالـ IV',
        role: 'er_stat',
        egpNote: 'انتبه: جرعة السحايا من Ceftriaxone هي 2g كل 12 ساعة (4g/يوم) وليس 1g يومياً!',
      },
      {
        drug: '3) أضف Ampicillin 2g IV كل 4 ساعات لعمر > 50 سنة أو الحامل أو نقص المناعة أو الرضيع < 3 شهور!',
        dose: 'إلزامي لتغطية **Listeria monocytogenes**! (وأضف **Acyclovir 10 mg/kg IV q8h** لو اشتباه HSV Encephalitis مع تغير سلوك أو تشنجات بؤرية)',
        duration: '14–21 يوماً لو Listeria',
        role: 'first_line',
      },
    ],
    alternatives: [
      'متى نعمل CT Brain قبل البزل القطني (LP)؟ فقط لو: نقص مناعة، تاريخ مرض مخي، تشنجات حديثة، تورم عصب بصري (Papilledema)، اضطراب وعي، أو علامة عصبية بؤرية — وبكل الأحوال نبدأ المضاد والـ Dexamethasone قبل الـ CT!',
    ],
    neverDo: [
      'ممنوع تماماً تأجيل المضاد الحيوي الوريدي انتظاراً للـ CT أو الـ LP (ابدأ Dexamethasone + المضاد خلال أول ساعة فوراً!).',
      'ممنوع Ceftriaxone في حديثي الولادة ≤ 28 يوماً (استخدم Ampicillin + Cefotaxime فقط!).',
    ],
    disposition: 'حجز فوري ICU / حميات + وقاية المخالطين المباشرين في حالة Meningococcal (Ciprofloxacin 500mg جرعة واحدة للبالغ).',
    patientAdvice: [
      'إبلاغ المخالطين بالمنزل فوراً للحصول على الجرعة الوقائية عند إثبات الحمى الشوكية (Neisseria meningitidis).',
    ],
    redFlags: ['طفح نزفي Petechiae / Purpura يتسع سريعاً (Meningococcemia — صدمة قاتلة!)', 'تدهور GCS أو عدم تساوي الحدقتين (Herniation)', 'تشنجات مستمرة أو هبوط ضغط'],
    evidenceSource: 'ESCMID / IDSA Meningitis',
  },
  {
    id: 'rx-88',
    title: 'صدمة النزيف والإصابات الحادة واسترواح الصدر الضاغط (ATLS Trauma & Tension PTX)',
    category: 'طوارئ وإنعاش',
    rotation: 'emergency',
    setting: 'er',
    complaint: 'حادث طريق / طعنة / سقوط مع هبوط ضغط أو تسرع نبض أو ضيق تنفس حاد مع غياب صوت النفس بجانب واحد واحتقان أوردة الرقبة',
    prescription: [
      {
        drug: '1) مسح أولي ATLS (ABCDE) + إيقاف النزيف المباشر + كانيولتين 16G + سونار eFAST وحجز دم',
        dose: 'تثبيت الرقبة + ضغط مباشر على النزيف + **1L Ringer Lactate دافئ** ← ثم نقل دم متوازن (**1:1:1 PRBCs:FFP:Platelets**) في الصدمة النزفية المستمرة',
        duration: 'فوري STAT',
        role: 'er_stat',
      },
      {
        drug: '2) Kapron (Tranexamic Acid) 1g IV — إلزامي خلال أول 3 ساعات من الإصابة فقط!',
        dose: '**1g وريدي خلال 10 دقائق** (خلال ≤ 3 ساعات من الحادث) ثم **1g بالتنقيط خلال 8 ساعات** (يخفض وفيات النزيف بنسبة حاسمة!)',
        duration: 'خلال أول 3 ساعات فقط',
        role: 'er_stat',
      },
      {
        drug: '3) استرواح الصدر الضاغط (Tension Pneumothorax — تشخيص سريري بدون أشعة!): تفريغ فوري بالإبرة!',
        dose: '**Needle Decompression** فوراً (المسافة الضلعية الخامسة Mid-axillary للبالغ أو الثانية Mid-clavicular) يليه فوراً تركيب أنبوبة صدر (**Chest Tube — ICT**)!',
        duration: 'إجراء منقذ للحياة STAT',
        role: 'er_stat',
      },
    ],
    alternatives: [
      'في النزيف الشرياني القاتل بالطرف الذي لا يتوقف بالضغط المباشر: ضع Tourniquet طبي محكم فوق النزيف وسجّل ساعة الوضع بدقة!',
    ],
    neverDo: [
      'ممنوع تماماً انتظار أشعة CXR لتشخيص استرواح الصدر الضاغط (المريض سيتوقف قلبه قبل الأشعة — فرّغ بالإبرة فوراً!).',
      'ممنوع بدء Kapron (TXA) بعد مرور > 3 ساعات من الإصابة (يزيد الوفيات وفق دراسة CRASH-2!).',
      'ممنوع إغراق مريض النزيف بلترات من محلول الملح البارد (يسبب ثالوث الموت: انخفاض الحرارة، الحماض، وتخفيف التجلط!).',
    ],
    disposition: 'تفعيل فريق الجراحة والطوارئ فوراً ← عمليات طارئة / ICU حسب eFAST والاستجابة للإنعاش.',
    patientAdvice: [
      'متابعة لصيقة لحرارة المريض (تدفئة المحاليل والبطانية) وغازات الدم والهيموجلوبين.',
    ],
    redFlags: ['استمرار هبوط الضغط رغم المحاليل والدم (نزيف داخلي نشط — عمليات فوراً!)', 'تدهور GCS ≥ نقطتين أو تفاوت الحدقتين', 'تجمع سوائل بالبطن أو التامور في eFAST'],
    evidenceSource: 'ATLS 10th Ed / CRASH-2',
  },
  {
    id: 'rx-89',
    title: 'ارتفاع الضغط الطارئ مع إصابة عضو (Hypertensive Emergency — Target Organ Damage)',
    category: 'طوارئ وإنعاش',
    rotation: 'emergency',
    setting: 'er',
    complaint: 'ضغط ≥ 180/120 مع إصابة عضو حادة (تغيّر وعي/تشنجات، نزيف مخ، تسلّخ أورطي، ألم صدر، ارتشاح رئوي، أو قصور كلوي حاد)',
    prescription: [
      {
        drug: '1) القاعدة العامة (اعتلال دماغي / كلى): مخفّض وريدي قابل للمعايرة — خفض MAP بـ 15–25% فقط أول ساعة!',
        dose: '**Labetalol IV** (20mg bolus ثم 20–80mg كل 10 د أو تسريب 1–2 mg/min) أو **Nicardipine IV** (5 mg/hr) داخل الرعاية تحت مراقبة دقيقة',
        duration: 'أول ساعة ثم تدريجياً',
        role: 'er_stat',
      },
      {
        drug: '2) استثناء تسلّخ الأورطي (Aortic Dissection): خفض النبض أولاً ثم الضغط فوراً!',
        dose: 'خفض **HR < 60** أولاً بـ **Beta-blocker IV (Esmolol / Labetalol)** ← ثم خفض **SBP < 120** خلال **20 دقيقة** (ممنوع موسّع أوعية قبل حاصر بيتا!)',
        duration: 'طوارئ خلال 20 دقيقة',
        role: 'er_stat',
      },
      {
        drug: '3) استثناء الوذمة الرئوية / ACS: Nitroglycerin (Tridil) IV + Lasix IV (وفي تسمم الحمل انظر rx-73)',
        dose: '**Tridil IV infusion** يبدأ 10–20 mcg/min مع معايرة دقيقة (وفي جلطة المخ الإقفارية: لا نخفض الضغط إلا لو ≥ 220/120 أو ≥ 185/110 قبل tPA!)',
        duration: 'حجز ICU / CCU',
        role: 'first_line',
      },
    ],
    alternatives: [
      'في النزيف المخي الحاد (ICH): هدف خفض SBP بهدوء إلى ~140 mmHg (تجنب الهبوط الحاد > 60 mmHg خلال ساعة).',
    ],
    neverDo: [
      'ممنوع تماماً كبسولة Epilat تحت اللسان أو خفض الضغط فجأة إلى 120/80 (يدمّر تروية المخ والكلى ويسبب جلطة إقفارية!).',
      'ممنوع إعطاء موسعات الأوعية (Nitroprusside/Hydralazine) قبل Beta-blocker في تسلخ الأورطي (يرفع التسرع الانعكاسي ويمزق الشريان!).',
    ],
    disposition: 'حجز فوري ICU / CCU مع مراقبة ضغط دقيقة وعلاج العضو المصاب.',
    patientAdvice: [
      'التحويل التدريجي لأقراص الضغط الفموية بعد استقرار العضو المصاب خلال 24–48 ساعة.',
    ],
    redFlags: ['ألم صدر ممزق يمتد للظهر مع فرق ضغط بين الذراعين (Aortic Dissection)', 'شلل نصفي أو تلعثم أو تشنجات', 'نهجان شديد (Pulmonary Edema) أو انقطاع بول'],
    evidenceSource: 'ESC / AHA Hypertensive Emergency',
  },
  {
    id: 'rx-90',
    title: 'عقر الكلاب والحيوانات وبروتوكول السعار المصري (Dog Bite & Rabies PEP — Egypt MOH)',
    category: 'طوارئ وإنعاش',
    rotation: 'emergency',
    setting: 'er',
    complaint: 'عقرة كلب أو قطة أو حيوان ضال (خدش أو جرح نازف) — بروتوكول وزارة الصحة المصرية للوقاية من داء الكلب (السعار)',
    prescription: [
      {
        drug: '1) غسيل عميق ومستمر للجرح بماء جارٍ وصابون لمدة 15 دقيقة كاملة + مطهر بيتادين!',
        dose: 'أهم خطوة في العالم — **تُزيل ~90% من فيروس السعار موضعياً!** اترك الجرح مفتوحاً (لا تخيّط جروح العقر العميقة!)',
        duration: 'فوري 15 دقيقة كاملة',
        role: 'er_stat',
      },
      {
        drug: '2) لقاح السعار (Rabies Vaccine) عضلي بالكتف (Deltoid) + مصل الأجسام المضادة (ERIG/HRIG) لدرجة III',
        dose: 'اللقاح (الدرجة II و III): **أيام 0، 3، 7، 14، 28** بالعضلة الدالية (Deltoid) · والدرجة **III** (نزيف/جروح متعددة/وجه/يد/رقبة): **حقن مصل ERIG/HRIG حول وداخل الجرح في يوم 0!**',
        duration: 'جدول 5 جرعات (0–28)',
        role: 'er_stat',
        egpNote: 'لو المصل (ERIG/HRIG) غير متاح بالاستقبال: حوّل المريض فوراً لمركز عقر الكلاب / مستشفى الحميات في نفس اليوم!',
      },
      {
        drug: '3) مضاد وقائي ضد Pasteurella واللاهوائيات + تطعيم التيتانوس (TT/TIG)',
        dose: '**Augmentin 1g كل 12 ساعة × 5 أيام** للبالغ (وللأطفال 45 mg/kg/day) + تقييم التيتانوس (rx-37)',
        duration: '5 أيام',
        role: 'first_line',
      },
    ],
    alternatives: [
      'حساسية بنسلين لبالغ غير حامل: Doxycycline 100mg q12h + Metronidazole 500mg q8h (أو Clindamycin + Ciprofloxacin) × 5 أيام.',
    ],
    neverDo: [
      'ممنوع تماماً حقن لقاح السعار في عضلة الإلية (Gluteal Muscle — يفشل تكوين المناعة تماماً! يُحقن بالكتف Deltoid أو الفخذ الأمامي للرضع فقط!).',
      'ممنوع خياطة جروح عقر الحيوانات (خاصة اليد والقدم والجروح العميقة) لأنها تحبس الفيروس والبكتيريا؛ وجروح الوجه التجميلية لا تُخيّط إلا بعد حقن مصل السعار RIG موضعياً وتحت إشراف متخصص!',
    ],
    disposition: 'إحالة فورية ومنظمة لوحدة عقر الكلاب / الحميات بالمحافظة لاستكمال جدول اللقاح ومصل الدرجة III دون أي تأخير.',
    patientAdvice: [
      'الالتزام التام بمواعيد جرعات السعار الخمس (0، 3، 7، 14، 28) — مرض السعار قاتل 100% بمجرد ظهور أعراضه لكن الوقاية الفورية تحمي 100%!',
    ],
    redFlags: ['عقرة بالوجه أو الرقبة أو أطراف الأصابع (أقصر فترة حضانة — مصل RIG عاجل!)', 'احمرار وتورم متسارع وصديد خلال 24 ساعة (عدوى Pasteurella)', 'حرارة أو تنميل مكان الجرح'],
    evidenceSource: 'Egypt MOH / WHO Rabies PEP',
  },

  // --- استقبال التخصصات الحرجة (+10 -> إجمالي 100 روشتة مُدقّقة!) ---
  {
    id: 'rx-91',
    title: 'انثقاب القرحة الهضمية والتهاب البريتون الحاد (Perforated Viscus & Acute Peritonitis)',
    category: 'جهاز هضمي وكبد',
    rotation: 'surgery',
    setting: 'er',
    complaint: 'ألم بطن مفاجئ كالطعنة يعم البطن بسرعة + تيبّس بطن كاللوح الخشبي (Board-like Rigidity) + تسرع نبض (تاريخ NSAIDs أو قرحة)',
    prescription: [
      {
        drug: '1) تحضير عمليات طارئ: NPO صيام تام + كانيولتين + Ringer Lactate + تركيب رايل (NGT) + Erect CXR',
        dose: 'أشعة **Erect Chest X-ray** (تكشف هواء تحت الحجاب الحاجز Air under diaphragm!) + سحب CBC/كلى/شوارد/تجلط وحجز دم',
        duration: 'فوري STAT',
        role: 'er_stat',
      },
      {
        drug: '2) Controloc (Pantoprazole) 80mg IV Bolus + مضاد حيوي واسع الطيف لالتهاب البريتون',
        dose: '**Controloc 80mg IV** ثم 40mg كل 12س + **Cefaxone 2g IV + Flagyl 500mg IV** (وفي الصدمة/المستشفيات: **Tazocin 4.5g** أو **Meropenem 1g**)',
        duration: 'قبل العمليات STAT',
        role: 'er_stat',
      },
      {
        drug: '3) تسكين وريدي (Perfalgan 1g IV / Fentanyl) + استدعاء الجراحة العامة للعمليات العاجلة',
        dose: 'التسكين الوريدي المتزن لا يمنع الجرّاح من الفحص ويخفف صدمة الألم حتى دخول العمليات',
        duration: 'حتى العمليات',
        role: 'first_line',
      },
    ],
    alternatives: [
      'لو المريض غير قادر على الوقوف لأشعة Erect CXR: يُعمل Left Lateral Decubitus X-ray أو CT Abdomen بصبغة وريدية.',
    ],
    neverDo: [
      'ممنوع تماماً إعطاء أي طعام أو ماء أو دواء فموي أو حقنة شرجية لمريض بطن متخشبة!',
      'ممنوع خلط Ceftriaxone (Cefaxone) مع Ringer Lactate في نفس الخط الوريدي بدون غسيل بالمحلول الملحي (يترسّب مع الكالسيوم!).',
      'ممنوع تأخير استدعاء الجراحة أو الاكتفاء بمسكن وصرف مريض ألم بطن مفاجئ حاد.',
    ],
    disposition: 'حجز جراحة عاجل ← غرفة العمليات فوراً لإغلاق الثقب وغسل البريتون.',
    patientAdvice: [
      'بعد الجراحة والتعافي: القضاء على جرثومة المعدة H. pylori وإيقاف المسكنات NSAIDs تماماً.',
    ],
    redFlags: ['بطن متخشبة (Board-like Rigidity)', 'هبوط ضغط وتسرع نبض (Septic Shock)', 'هواء حر تحت الحجاب الحاجز في الأشعة'],
    evidenceSource: 'WSES Perforated Peptic Ulcer',
  },
  {
    id: 'rx-92',
    title: 'النزيف الأنفي الحاد — الرعاف بالاستقبال (Acute Epistaxis ER Protocol)',
    category: 'صدر وأنف وأذن',
    rotation: 'emergency',
    setting: 'er',
    complaint: 'نزيف أنفي نشط بالاستقبال — تقييم سريع للضغط وأدوية السيولة وتحديد النزيف الأمامي (90%) مقابل الخلفي',
    prescription: [
      {
        drug: '1) وضعية الجلوس والانحناء للأمام + ضغط مستمر على مقدمة الأنف الغضروفية 15 دقيقة (Trotter)',
        dose: 'اجلس المريض مائلاً **للأمام** + اضغط بقوة وثبات على الجزء الغضروفي الأمامي للأنف **15 دقيقة متواصلة بدون رفع اليد** + كمادة باردة + فحص BP و INR/CBC',
        duration: 'أول 15 دقيقة STAT',
        role: 'er_stat',
      },
      {
        drug: '2) لو استمر النزيف: قطنة مبللة بـ Afrin (Oxymetazoline) أو Otrivin (Xylometazoline) أو أمبول Kapron (TXA) موضعياً ± كي موضعي',
        dose: 'نظّف الجلطة بلطف ثم ضع قطنة مشبعة بـ **Afrin (Oxymetazoline)** أو **Otrivin (Xylometazoline)** (بحذر في الضغط الشديد وأمراض القلب) أو **أمبول Kapron (500mg/5ml)** مع الضغط **10–15 دقيقة**؛ ولو ظهر مصدر النزيف الأمامي بوضوح ← **الكي الكيميائي بـ Silver Nitrate** بيد ENT/المتمرّس!',
        duration: 'طوارئ بالاستقبال',
        role: 'first_line',
      },
      {
        drug: '3) لو استمر النزيف الأمامي: حشو أنفي أمامي (حشو قابل للامتصاص مع أدوية السيولة أو اضطرابات النزف!)',
        dose: 'في مرضى السيولة/اضطراب النزف استخدم **حشواً قابلاً للامتصاص** (Surgicel / Gelfoam / Nasopore) بدلاً من Merocel/الشاش؛ ولا تُصرف مضادات حيوية روتينياً لكل حشو أمامي (تُقرر حسب نوع الحشو وعوامل الخطورة والعدوى والبروتوكول المحلي) مع متابعة ENT خلال 48–72 ساعة لإزالة الحشو غير الممتص',
        duration: 'متابعة ENT 48–72 ساعة',
        role: 'alternative',
      },
    ],
    alternatives: [
      'عند النزيف الخلفي (دم ينزل للحلق بغزارة، نزيف من الفتحتين، أو فشل الحشو الأمامي): تحويل فوري لقسم ENT لحشو خلفي (Foley/Rapid Rhino) + حجز ومراقبة مجرى الهواء.',
    ],
    neverDo: [
      'ممنوع تماماً إرجاع الرأس للخلف (يجعل الدم ينزل للمعدة والقصبة الهوائية ويسبب قيئاً واختناقاً!).',
      'ممنوع خفض الضغط بعنف بـ Epilat تحت اللسان لمجرد ارتفاع الضغط التفاعلي أثناء الرعاف (السيطرة على النزيف والتوتر تخفض الضغط تلقائياً!).',
      'لا تصرف مضاداً حيوياً وقائياً روتينياً لكل حشو أنفي أمامي بدون استطباب أو بروتوكول محلي واضح.',
    ],
    disposition: 'خروج آمن بعد توقف النزيف التام وملاحظة 30 دقيقة؛ حجز ومراقبة مجرى الهواء وتحويل ENT للنزيف الخلفي أو هبوط الضغط أو تطاول INR الشديد مع نزف نشط.',
    patientAdvice: [
      'ممنوع التمخط أو تنظيف الأنف بالأصابع أو الاستحمام بماء ساخن أو حمل أشياء ثقيلة لمدة 48 ساعة، مع ترطيب الأنف بفازلين طبي.',
    ],
    redFlags: ['نزيف غزير ينزل للحلق من الفتحتين (Posterior Epistaxis — حجز ومراقبة مجرى الهواء!)', 'دوخة أو هبوط ضغط أو تسرع نبض', 'نزيف شديد/مهدد للحياة مع Warfarin و INR مرتفع ← بروتوكول عكس التخثر حسب شدة النزف (عادةً IV Vitamin K + 4-Factor PCC، ولا يُلجأ لـ FFP إلا عند غياب PCC) مع إدارة متخصصة'],
    evidenceSource: 'AAO-HNS 2020 Epistaxis / EM Guideline',
  },
  {
    id: 'rx-93',
    title: 'التشنجات الحرارية والصرع المستمر في الأطفال (Pediatric Febrile Seizures & Status)',
    category: 'أطفال وحديثي الولادة',
    rotation: 'pediatrics',
    setting: 'er',
    complaint: 'طفل يتشنج حالياً بالاستقبال أو أتى بعد تشنج مصاحب لحرارة — تأمين مجرى الهواء و RBS فوري ووقف التشنج > 5 دقائق بالوزن',
    prescription: [
      {
        drug: '1) الدقائق 0–5: ABC + أكسجين + قياس RBS فوري! (لو RBS < 60: أعطِ D10% 2 ml/kg IV فوراً)',
        dose: 'وضع الإفاقة على الجانب + حماية الرأس — **لا تضع أي شيء داخل فم الطفل أبداً!**',
        duration: 'فوري 0–5 دقائق',
        role: 'er_stat',
      },
      {
        drug: '2) الدقائق 5–10 (خط أول — أقصى جرعتين): Dormicum (Midazolam) أو Valium (Diazepam) بالوزن',
        dose: 'مع كانيولا: **Midazolam 0.15–0.2 mg/kg IV** (أو Diazepam **0.2–0.3 mg/kg IV** بطيء) · بدون كانيولا: **Midazolam 0.2 mg/kg عضلي/أنفي** أو **0.3–0.5 mg/kg شدقي (Buccal)** أو Diazepam **0.5 mg/kg شرجي** (أقصى 10mg)',
        duration: 'تُكرر مرة بعد 5 د فقط',
        role: 'er_stat',
      },
      {
        drug: '3) الدقائق 10–20 (خط ثانٍ عند استمرار التشنج): Tiratam (Levetiracetam) أو Epanutin (Phenytoin)',
        dose: '**Levetiracetam (Tiratam) 40–60 mg/kg IV** خلال 10–15 د (الأكثر أماناً للأطفال!) — أو **Phenytoin 20 mg/kg IV** في Normal Saline ببطء تحت مونيتور ECG',
        duration: 'جرعة تحميل STAT',
        role: 'first_line',
      },
    ],
    alternatives: [
      'التشنج الحراري البسيط (عمر 6 شهور – 5 سنوات، معمم، < 15 دقيقة، مرة واحدة بـ 24س، عاد طبيعياً تماماً): لا يحتاج EEG ولا CT ولا أدوية صرع مزمنة — عالج مصدر الحرارة (rx-30) وطمئن الأهل!',
    ],
    neverDo: [
      'ممنوع تماماً إعطاء أكثر من جرعتين من Benzodiazepines (يرفع خطر توقف التنفس بشكل حاد — انتقل فوراً للخط الثاني!).',
      'ممنوع إهمال بزل الظهر (LP) في طفل < 12 شهراً غير مُطعّم بالكامل أو لديه خمول/تيبس رقبة/يافوخ منتفخ (اشتباه سحايا!).',
      'ممنوع تقييد أطراف الطفل بالقوة أو فتح فمه بملعقة أثناء التشنج.',
    ],
    disposition: 'التشنج الحراري البسيط مع عودة كاملة للوعي ومعرفة مصدر الحرارة: خروج بعد الملاحظة وطمأنة الأهل؛ التشنج المعقد أو < 6 شهور أو Status: حجز أطفال / PICU.',
    patientAdvice: [
      'التشنج الحراري البسيط حميد تماماً ولا يسبب تلفاً للمخ؛ درّبي الأم على وضع الطفل على جانبه وحساب الوقت والتوجه للاستقبال لو زاد عن 5 دقائق.',
    ],
    redFlags: ['استمرار التشنج > 5 دقائق أو تكراره خلال 24 ساعة', 'تشنج نصفي/بؤري أو عدم عودة الطفل لوعيه الطبيعي', 'تيبس رقبة، يافوخ منتفخ، أو طفح نزفي Petechiae'],
    evidenceSource: 'AAP / NICE / AES Pediatric Status',
  },
  {
    id: 'rx-94',
    title: 'الحماض الكيتوني السكري في الأطفال (Pediatric DKA — Cerebral Edema Guardrails)',
    category: 'أطفال وحديثي الولادة',
    rotation: 'pediatrics',
    setting: 'er',
    complaint: 'طفل بقيء وألم بطن وتنفس سريع عميق (Kussmaul) ورائحة أسيتون مع RBS > 200 و pH < 7.3 / HCO3 < 15 (حماية المخ أولوية قصوى!)',
    prescription: [
      {
        drug: '1) محاليل أولية أبطأ من البالغين: Normal Saline 0.9% بمعدل 10 ml/kg خلال 30–60 دقيقة',
        dose: '**10 ml/kg Normal Saline** خلال 30–60 دقيقة (يُكرر فقط لو في صدمة واضحة!) ← ثم تعويض العجز + الصيانة **ببطء على 48 ساعة** لتجنّب الوذمة المخية!',
        duration: 'أول ساعة ثم 48 ساعة',
        role: 'er_stat',
      },
      {
        drug: '2) الإنسولين يبدأ بعد ساعة من المحاليل وبعد فحص K+ ≥ 3.3: Actrapid تسريب 0.05–0.1 unit/kg/hr',
        dose: '**0.05–0.1 unit/kg/hr تسريب وريدي مستمر** (ابدأ 0.05 للصغار < 5 سنوات؛ وأضف **KCl 15%** للمحلول بمجرد K+ < 5.5 وإدرار البول، وأضف **D5%** عند هبوط RBS ≤ 250–300!)',
        duration: 'حتى pH > 7.3 و HCO3 > 15',
        role: 'er_stat',
      },
      {
        drug: '3) ترياق الوذمة المخية جاهز بجانب سرير PICU دائماً: Hypertonic Saline 3% أو Mannitol',
        dose: 'عند صداع مفاجئ، بطء نبض (Bradycardia)، ارتفاع ضغط، أو تدهور وعي: ارفع الرأس 30° وأعطِ فوراً **3% NaCl (3–5 ml/kg IV)** أو **Mannitol (0.5–1 g/kg IV)**!',
        duration: 'إنقاذ فوري STAT',
        role: 'first_line',
      },
    ],
    alternatives: [
      'متابعة عصبية (GCS، حدقتين، نبض وضغط) كل ساعة + قياس RBS كل ساعة + شوارد/غازات دم كل 2–4 ساعات طوال أول 24 ساعة.',
    ],
    neverDo: [
      'ممنوع تماماً إعطاء IV Bolus Insulin في الأطفال (يرفع خطر الوذمة المخية القاتلة وهبوط البوتاسيوم!).',
      'ممنوع إعطاء بيكربونات الصوديوم (NaHCO3) في أطفال DKA (مرتبطة مباشرة بالوذمة المخية — فقط لو pH < 6.9 مع فشل قلبي وتحت إشراف PICU!).',
      'ممنوع ضخ محاليل 20–40 ml/kg سريعاً في طفل DKA غير مصاب بصدمة واضحة!',
    ],
    disposition: 'حجز فوري PICU لكل أطفال DKA مع تسجيل الوزن الدقيق ومراقبة عصبية ساعة بساعة.',
    patientAdvice: [
      'تثقيف الأهل بقواعد الأيام المرضية (عدم إيقاف الإنسولين القاعدي عند المرض، وفحص الأسيتون بالبول عند RBS > 250).',
    ],
    redFlags: ['صداع مفاجئ أو قيء متجدد بعد بدء العلاج', 'بطء نبض غير مبرر أو ارتفاع ضغط دم (Cushing Triad)', 'تهيّج، نعاس، أو هبوط GCS (وذمة مخية — ترياق فوري!)'],
    evidenceSource: 'ISPAD 2022 / BSPED Pediatric DKA',
  },
  {
    id: 'rx-95',
    title: 'تسمم الدم والصفراء المرضية في حديثي الولادة (Neonatal Sepsis & Jaundice — NICU ER)',
    category: 'أطفال وحديثي الولادة',
    rotation: 'pediatrics',
    setting: 'er',
    complaint: 'مولود ≤ 28 يوماً بحرارة ≥ 38°م أو < 36.5°م، خمول، رفض رضاعة، نهجان، أو صفراء مرضية خلال أول 24 ساعة / ممتدة للكفين والقدمين',
    prescription: [
      {
        drug: '1) تسمم الدم في حديثي الولادة (≤ 28 يوماً): Full Sepsis Workup + مضاد حيوي وريدي فوري بالحضّانة',
        dose: '**Ampicillin (50 mg/kg/dose IV)** + **Gentamicin (4–5 mg/kg IV q24–36h)** — أو **Ampicillin + Cefotaxime (50 mg/kg/dose IV)** + قياس **RBS** فوري ودعم حرارة/تنفس',
        duration: 'حجز NICU فوري',
        role: 'er_stat',
      },
      {
        drug: '2) الصفراء المرضية (أول 24 ساعة / ارتفاع > 5 mg/dL/day / Direct > 20%): علاج ضوئي فوري!',
        dose: 'سحب **TSB + Direct Bilirubin + CBC + Retics + فصيلة الأم والطفل + Coombs (DAT)** ← **علاج ضوئي مكثف (Intensive Phototherapy)** فوراً حسب منحنى AAP/Bhutani (وتغيير دم لو وصل مستوى التبادل أو أعراض Kernicterus!)',
        duration: 'حجز حضّانة NICU',
        role: 'er_stat',
      },
    ],
    alternatives: [
      'تأكّد من تشجيع الرضاعة الطبيعية المتكررة (8–12 مرة/يوم) تحت العلاج الضوئي وحماية العينين والأعضاء التناسلية.',
    ],
    neverDo: [
      'ممنوع تماماً إعطاء Ceftriaxone لأي مولود عمره ≤ 28 يوماً (يطرد البيليروبين ويسبب Kernicterus قاتل ويترسّب مع الكالسيوم بالرئة والكلى! استخدم Cefotaxime بدلاً منه!).',
      'ممنوع تماماً صرف مولود < 28 يوماً بحرارة ≥ 38°م على خافض حرارة للبيت (حجز وفحص Sepsis إلزامي!).',
      'ممنوع الاعتماد على «اللمبة النيون» بالمنزل لعلاج الصفراء المرضية!',
    ],
    disposition: 'حجز فوري NICU (حضّانة) لأي مولود ≤ 28 يوماً بسخونية أو علامات Sepsis أو صفراء فوق عتبة العلاج الضوئي.',
    patientAdvice: [
      'أي سخونية أو برودة أو رفض رضاعة أو اصفرار باليوم الأول في أول شهر من العمر هي طوارئ تستدعي التوجه للحضّانة فوراً.',
    ],
    redFlags: ['صفراء خلال أول 24 ساعة من الولادة', 'تصلب الرقبة والظهر للخلف (Opisthotonos) أو صرخة عالية (Kernicterus)', 'توقف نفس (Apnea)، زرقة، أو خمول شديد'],
    evidenceSource: 'AAP 2022 Jaundice & Neonatal Sepsis',
  },
  {
    id: 'rx-96',
    title: 'الانسداد المعوي الحاد بالاستقبال (Acute Intestinal Obstruction — ER Pre-op)',
    category: 'جراحة وعظام وجلدية',
    rotation: 'surgery',
    setting: 'er',
    complaint: 'ألم بطن مغصي + قيء أخضر/متكرر + انتفاخ بطن + انقطاع تام للغازات والبراز (إجباري: افحص جميع فتحات الفتق وندبات الجراحة السابقة!)',
    prescription: [
      {
        drug: '1) بروتوكول "Drip & Suck": صيام NPO تام + تركيب أنبوبة معدة رايل (NGT) + كانيولتين ومحاليل',
        dose: '**Ringer Lactate / Normal Saline** لتصحيح الجفاف وتعويض **K+** (مع سحب CBC، كلى، Na/K، و **Lactate** وتركيب قسطرة بولية للشديد)',
        duration: 'فوري STAT',
        role: 'er_stat',
      },
      {
        drug: '2) تشخيص وتحضير جراحي: Erect Abdominal X-ray / CT Abdomen + تسكين وريدي + استدعاء الجراحة',
        dose: '**Perfalgan 1g IV + Danset 4mg IV** (وأضف **Cefaxone 2g + Flagyl 500mg IV** عند اشتباه اختناق أمعاء أو قرار جراحة عاجلة!)',
        duration: 'حجز جراحة عاجل',
        role: 'first_line',
      },
    ],
    alternatives: [
      'في الانسداد البسيط بسبب التصاقات (بدون علامات اختناق): يُجرب العلاج التحفظي 24–48 ساعة تحت ملاحظة الجرّاح مع NGT ومحاليل.',
    ],
    neverDo: [
      'ممنوع تماماً إعطاء ملينات فموية (Lactulose / Senna) أو حقن شرجية لمريض انسداد معوي (يضاعف القيء وخطر الانفجار!).',
      'ممنوع تماماً نسيان فحص مناطق الفتق (Inguinal / Femoral / Umbilical) بالعين واليد — الفتق المختنق عملية طارئة فوراً!',
      'عند إعطاء Ceftriaxone مع Ringer Lactate: ممنوع خلطهما بنفس الخط الوريدي بدون غسيل بـ Saline (يترسّب مع الكالسيوم!).',
    ],
    disposition: 'حجز جراحة عامة للجميع ← عمليات طارئة فوراً عند أي فتق مختنق أو علامة اختناق أمعاء.',
    patientAdvice: [
      'متابعة كمية الخارج من الرايل ولونه وإدرار البول وخروج الريح كمؤشر للاستجابة.',
    ],
    redFlags: ['فتق إربي/فخذي/سُري مؤلم صلب لا يرتد (Strangulated Hernia — عمليات فوراً!)', 'ألم مستمر شديد، حرارة، تسرع نبض، أو Guarding', 'ارتفاع Lactate أو هواء حر بالأشعة'],
    evidenceSource: 'WSES Bologna SBO Guidelines',
  },
  {
    id: 'rx-97',
    title: 'الانسداد الشرياني الحاد بالطرف (Acute Limb Ischemia — 6Ps & Heparin STAT)',
    category: 'جراحة وعظام وجلدية',
    rotation: 'surgery',
    setting: 'er',
    complaint: 'ألم مفاجئ عنيف بالقدم/الساق + شحوب + برودة + غياب النبض + تنميل أو شلل (6Ps) — النافذة الذهبية لإنقاذ الطرف < 6 ساعات!',
    prescription: [
      {
        drug: '1) الأمر المنقذ للطرف فوراً: Unfractionated Heparin (هيبارين غير مجزأ) IV STAT!',
        dose: '**Heparin 5,000 units (80 IU/kg) IV Bolus STAT** ثم تسريب **18 IU/kg/hr** (بعد استبعاد نزيف نشط) لمنع امتداد الجلطة فوراً!',
        duration: 'فوري STAT قبل الأشعة',
        role: 'er_stat',
      },
      {
        drug: '2) صيام NPO + تسكين وريدي قوي + إبقاء الطرف بمستوى أفقي مائل للأسفل قليلاً + استدعاء أوعية دموية فوراً!',
        dose: '**Morphine / Fentanyl IV** + **ECG** (استبعاد AF كمصدر للجلطة!) + تحضير **CT Angiography / غرفة العمليات** (استئصال جلطة Embolectomy أو قسطرة)',
        duration: 'طوارئ أوعية < 6 ساعات',
        role: 'er_stat',
      },
    ],
    alternatives: [
      'فحص النبض بجهاز Handheld Doppler (شرياني ووريدي) وتصنيف Rutherford (الدرجة IIb مع ضعف حركي = عمليات فورية دون انتظار CTA!).',
    ],
    neverDo: [
      'ممنوع تماماً رفع الطرف المصاب للأعلى (يقطع ما تبقى من التروية الدموية!).',
      'ممنوع تماماً وضع كمادات ساخنة أو قربة ماء دافئ على الطرف البارد المخدّر (يسبب حروقاً عميقة قاتلة للطرف!).',
      'ممنوع تأخير جرعة الهيبارين الوريدية انتظاراً لعمل الدوبلر أو الأشعة المقطعية!',
    ],
    disposition: 'حجز فوري جراحة أوعية دموية ← عمليات استئصال جلطة / إعادة تروية خلال أول 6 ساعات.',
    patientAdvice: [
      'الالتزام التام بأدوية السيولة بعد العملية والبحث عن مصدر الجلطة (إيكو قلب وهولتر لـ AF).',
    ],
    redFlags: ['ظهور تنميل أو ضعف حركة الأصابع (تهديد مباشر ببتر الطرف — عمليات فوراً!)', 'تصلب عضلات السمانة أو بقع زرقاء لا تبهت (نخر متقدم)', 'ارتفاع K+ و CK بعد إعادة التروية (Reperfusion Injury)'],
    evidenceSource: 'ESVS Acute Limb Ischemia',
  },
  {
    id: 'rx-98',
    title: 'التواء الخصية الحاد بالاستقبال (Acute Testicular Torsion — 6-Hour Golden Window)',
    category: 'مسالك وكلى',
    rotation: 'surgery',
    setting: 'er',
    complaint: 'طفل أو شاب بألم مفاجئ عنيف بإحدى الخصيتين مع غثيان/قيء + خصية مرتفعة أفقية + غياب منعكس Cremasteric Reflex',
    prescription: [
      {
        drug: '1) صيام NPO فوري + استدعاء جراحة المسالك البولية للاستكشاف الجراحي الطارئ (< 6 ساعات!)',
        dose: 'نسبة إنقاذ الخصية **> 90% خلال أول 6 ساعات** وتهبط بشدة بعد 12 ساعة — الاستكشاف الجراحي وتثبيت الخصيتين (Bilateral Orchiopexy) هو العلاج الوحيد!',
        duration: 'طوارئ عمليات < 6 ساعات',
        role: 'er_stat',
      },
      {
        drug: '2) تسكين وريدي قوي + مضاد قيء بالاستقبال حتى دخول العمليات',
        dose: '**Perfalgan 1g IV** (للطفل 15 mg/kg IV) + **Morphine / Fentanyl IV** + **Danset 4mg IV**',
        duration: 'قبل العمليات STAT',
        role: 'first_line',
      },
    ],
    alternatives: [
      'الدوبلر الملون على الصفن (Scrotal Color Doppler) يُطلب فقط في الحالات المتوسطة الملتبسة بشرط ألا يؤخر الجراحة دقيقة واحدة في الحالات السريرية الواضحة (TWIST Score ≥ 5)!',
    ],
    neverDo: [
      'ممنوع تماماً تأخير دخول العمليات لانتظار طبيب الأشعة لعمل الدوبلر إذا كانت العلامات السريرية لالتواء الخصية واضحة!',
      'ممنوع صرف مراهق أو طفل بألم خصية مفاجئ بمضاد حيوي على أنه التهاب بربخ (Epididymo-orchitis) دون استبعاد الالتواء تماماً!',
    ],
    disposition: 'حجز فوري مسالك بولية ← غرفة العمليات خلال أسرع وقت ممكن.',
    patientAdvice: [
      'يتم تثبيت الخصية السليمة أيضاً في نفس العملية لحمايتها من الالتواء مستقبلاً.',
    ],
    redFlags: ['مرور أكثر من 4–6 ساعات منذ بداية الألم', 'غياب Cremasteric Reflex وارتفاع الخصية', 'تورم واحمرار متزايد بكيس الصفن'],
    evidenceSource: 'EAU / AUA Acute Scrotum',
  },
  {
    id: 'rx-99',
    title: 'الحمل خارج الرحم ونزيف الثلث الأول وحقنة Anti-D (Ectopic Pregnancy & Early Bleeding)',
    category: 'نساء وتوليد',
    rotation: 'obgyn',
    setting: 'er',
    complaint: 'سيدة في سن الإنجاب بألم أسفل البطن أو إغماء أو نزيف مهبلي أو ألم بالكتف — اختبار الحمل β-hCG فوري وإجباري قبل أي قرار!',
    prescription: [
      {
        drug: '1) مريضة غير مستقرة (هبوط ضغط / تسرع نبض / بطن متوترة — اشتباه انفجار حمل خارج الرحم): عمليات فوراً!',
        dose: 'كانيولتين واسعتين **16–18G** + حجز 2–4 أكياس دم (Cross-match) + صيام **NPO** + **دخول عمليات طارئ فوراً** (لا تنتظر سونار رسمي أو β-hCG رقمي في الصدمة!)',
        duration: 'فوري STAT',
        role: 'er_stat',
      },
      {
        drug: '2) فحص فصيلة الدم والـ Rh إجباري لكل نزيف حمل أو إجهاض أو حمل خارج الرحم + حقنة Rhogam!',
        dose: 'لو المريضة **Rh Negative**: أعطِ **Anti-D Immunoglobulin (Rhogam) 300 mcg IM** (أو 50 mcg < 12 أسبوعاً) **خلال 72 ساعة** لحماية الأحمال المستقبلية!',
        duration: 'خلال 72 ساعة',
        role: 'first_line',
      },
      {
        drug: '3) المريضة المستقرة: سونار مهبلي (TVS) + β-hCG كمي (ومتابعة نسا لتحديد علاج Methotrexate أو جراحة)',
        dose: 'غياب كيس حمل داخل الرحم مع β-hCG فوق العتبة التمييزية (≥ 1500–3500) = حمل خارج الرحم حتى يثبت العكس!',
        duration: 'تقييم نسا عاجل',
        role: 'first_line',
      },
    ],
    alternatives: [
      'في الإجهاض المهدد المستقر (عنق رحم مغلق ونبض جنين سليم): راحة، متابعة، وحقنة Anti-D للـ Rh-؛ وفي الإجهاض غير المكتمل مع نزيف: Syntocinon / Misotac وتفريغ تحت إشراف النسا.',
    ],
    neverDo: [
      'ممنوع تماماً صرف أي سيدة في سن الإنجاب بألم بطن أو إغماء بدون إجراء اختبار حمل β-hCG (تاريخ الدورة قد يكون خادعاً!).',
      'ممنوع نسيان حقنة Anti-D (Rhogam) لأي مريضة Rh Negative تتعرض لنزيف حمل أو إجهاض أو حمل خارج الرحم!',
    ],
    disposition: 'أي اشتباه حمل خارج الرحم: تقييم نسا عاجل؛ غير المستقرة: عمليات فورية؛ المستقرة المشكوك فيها: إعادة β-hCG بعد 48 ساعة مع تعليمات العودة الفورية.',
    patientAdvice: [
      'العودة الفورية للاستقبال عند أي دوخة، إغماء، ألم شديد مفاجئ بالبطن أو الكتف، أو زيادة النزيف.',
    ],
    redFlags: ['إغماء أو هبوط ضغط أو تسرع نبض > 100', 'ألم حاد برأس الكتف (تهيّج الحجاب الحاجز بالدم داخل البطن!)', 'نزيف مهبلي غزير يبلّل أكثر من فوطتين/ساعة'],
    evidenceSource: 'ACOG / NICE Ectopic Pregnancy',
  },
  {
    id: 'rx-100',
    title: 'نزيف النصف الثاني من الحمل (Antepartum Hemorrhage — Previa vs Abruption — NO PV!)',
    category: 'نساء وتوليد',
    rotation: 'obgyn',
    setting: 'er',
    complaint: 'نزيف مهبلي بحامل ≥ 20 أسبوعاً: غير مؤلم ودم أحمر فاتح (Placenta Previa) مقابل مؤلم ورحم متحجّر كالخشب (Placental Abruption)',
    prescription: [
      {
        drug: '1) إنعاش الأم ومراقبة الجنين فوراً: كانيولتين 16G + حجز 4 أكياس دم + تحاليل DIC + مونيتور CTG!',
        dose: 'سحب **CBC، فصيلة و Rh، PT/INR، و Fibrinogen** (لخطر **DIC** القاتل في انفصال المشيمة!) + **Ringer Lactate** + وضع المريضة على الجانب الأيسر + **CTG** مستمر لقلب الجنين',
        duration: 'فوري STAT',
        role: 'er_stat',
      },
      {
        drug: '2) سونار بطني (Transabdominal US) لتحديد مكان المشيمة — وممنوع الفحص المهبلي اليدوي تماماً!',
        dose: 'في الاستقرار وعمر الحمل **< 34 أسبوعاً**: أعطِ **Dexamethasone 6mg IM (= 1.5 سم من أمبول 8mg/2ml) كل 12س × 4 جرعات** + **Anti-D (Rhogam)** لو Rh Negative',
        duration: 'حجز نسا عاجل',
        role: 'first_line',
      },
      {
        drug: '3) تجهيز قيصرية طارئة (Emergency C-Section) عند نزيف غزير أو عدم استقرار الأم أو تدهور نبض الجنين',
        dose: 'في انفصال المشيمة قد يكون النزيف **مخفياً داخل الرحم (Concealed Abruption)** — قيّم بحالة الصدمة وصلابة الرحم وليس كمية الدم الخارجية فقط!',
        duration: 'طوارئ عمليات نسا',
        role: 'er_stat',
      },
    ],
    alternatives: [
      'يُجرى فحص بالمنظار المعقم بلطف (Gentle Speculum) فقط بعد استبعاد Placenta Previa بالسونار البطني!',
    ],
    neverDo: [
      'القاعدة القاتلة في استقبال النسا: ممنوع تماماً عمل فحص مهبلي يدوي (Digital PV Exam) لأي حامل تنزف ≥ 20 أسبوعاً قبل التأكد بالسونار من عدم وجود Placenta Previa (يسبب نزيفاً قاتلاً للأم والجنين في ثوانٍ!).',
      'ممنوع الاستهانة بكمية دم خارجية قليلة في مريضة رحمها صلب مؤلم وضغطها هابط (Concealed Abruption + DIC!).',
    ],
    disposition: 'حجز فوري وإلزامي بقسم النساء والتوليد / غرفة العمليات مع توفر بنك الدم وتخدير وحضّانة NICU.',
    patientAdvice: [
      'متابعة لصيقة لكل نزيف في النصف الثاني من الحمل داخل المستشفى تحت إشراف استشاري النساء.',
    ],
    redFlags: ['هبوط ضغط الأم أو تسرع نبضها (Shock Index ≥ 0.9)', 'رحم متحجر شديد الألم (Woody Hard Uterus) أو انخفاض Fibrinogen', 'هبوط نبض الجنين أو تباطؤ متكرر في CTG'],
    evidenceSource: 'RCOG / ACOG Antepartum Hemorrhage',
  },

  // =========================================================================
  // PART 4: 13 HIGH-YIELD EGYPTIAN ER & PRIMARY CARE PROTOCOLS (rx-101 .. rx-113)
  // =========================================================================

  // --- باطنة وقلب وغدد (+2 -> 13 total) ---
  {
    id: 'rx-101',
    title: 'ضبط ارتفاع الضغط المزمن بالعيادة (Chronic Essential Hypertension — ESC 2024)',
    category: 'باطنة وقلب وغدد',
    rotation: 'internal',
    setting: 'clinic',
    complaint: 'ارتفاع ضغط متكرر ≥ 140/90 في قياسين منفصلين بالعيادة (تأكيد بقياس منزلي/ABPM + تحاليل أساس: كلى، K+، سكر، دهون، بول، ECG)',
    prescription: [
      {
        drug: '1) الخط الأول الحديث (لغالبية البالغين): قرص مركّب ثنائي (ACEi/ARB + CCB أو Thiazide-like Diuretic)',
        dose: 'مثال مصري: **Exforge 5/160 (Amlodipine + Valsartan)** أو **Co-Tareg / Coveram / Tritace + Alkapress 5mg** قرص واحد يومياً صباحاً (القرص المركّب يضاعف الالتزام ويحقق الضبط أسرع!)',
        duration: 'مستمر مع متابعة كل 4 أسابيع',
        role: 'first_line',
        egpNote: 'الهدف العلاجي (ESC 2024): 120–129 / 70–79 mmHg ما دام المريض يتحملها بدون دوخة وقوف!',
      },
      {
        drug: '2) اختيار حسب الأمراض المصاحبة: السكري/الزلال ← ACEi/ARB · شرايين القلب/فشل القلب ← Beta-blocker + ACEi/ARB',
        dose: '**Ramipril (Tritace) 5–10mg** أو **Perindopril (Coversyl) 5–10mg** أو **Valsartan / Candesartan** — مع فحص الكرياتينين و K+ بعد 2–4 أسابيع من البدء!',
        duration: 'مستمر',
        role: 'first_line',
      },
      {
        drug: '3) الخط الثالث (ضغط غير مضبوط على ثنائي): ثلاثي (ACEi/ARB + CCB + Indapamide) ← ثم Spironolactone للمقاوم',
        dose: 'إضافة **Natrilix SR 1.5mg (Indapamide)** أو قرص ثلاثي (**Exforge HCT / Triplixam**)؛ وفي الضغط المقاوم الحقيقي: **Spironolactone 25mg** (لو K+ < 4.5 و eGFR ≥ 30)',
        duration: 'مستمر',
        role: 'alternative',
      },
    ],
    alternatives: [
      'في المسنين الضعفاء (> 80 سنة) أو الضغط الدرجة 1 منخفض الخطورة: ابدأ بدواء واحد (Amlodipine 5mg أو Indapamide) مع هدف مرن < 140/90؛ وفي الحامل راجع rx-28 (Aldomet / Labetalol / Epilat Retard).',
    ],
    neverDo: [
      'ممنوع تماماً الجمع بين ACEi + ARB معاً في نفس الروشتة (يرفع خطر الفشل الكلوي الحاد وفرط البوتاسيوم بدون أي فائدة إضافية!).',
      'ممنوع تماماً صرف ACEi أو ARB أو Spironolactone لسيدة حامل أو تخطط للحمل (تشوهات قاتلة لكلى الجنين!).',
      'لا تجعل Beta-blocker (Concor/Bisoprolol) خطاً أول وحيداً للضغط البسيط بدون سبب قلبي (شرايين تاجية، فشل قلب، AF، أو حمل).',
    ],
    disposition: 'متابعة بالعيادة بعد 4 أسابيع لتقييم الضغط المنزلي والكرياتينين و K+؛ وإحالة لاستبعاد الضغط الثانوي لو عمر < 40 سنة أو ضغط مقاوم على 3 أدوية.',
    patientAdvice: [
      'تقليل الملح (< 5 جم/يوم — ملعقة شاي)، خفض الوزن، مشي 30 دقيقة يومياً، وقف التدخين، والالتزام اليومي بالدواء حتى مع اعتدال القراءات.',
    ],
    redFlags: ['ضغط ≥ 180/120 مع صداع عنيف أو زغللة أو ألم صدر أو نهجان (Hypertensive Emergency — rx-89!)', 'ارتفاع الكرياتينين > 30% أو K+ > 5.5 بعد بدء ACEi/ARB', 'دوخة شديدة عند الوقوف أو إغماء'],
    evidenceSource: 'ESC 2024 / ESH Hypertension',
  },
  {
    id: 'rx-105',
    title: 'شلل العصب السابع المحيطي (Bell\'s Palsy — قاعدة أول 72 ساعة وحماية العين)',
    category: 'باطنة وقلب وغدد',
    rotation: 'internal',
    setting: 'both',
    complaint: 'ضعف مفاجئ بنصف الوجه بالكامل (مع عدم القدرة على رفع الحاجب أو غلق العين تماماً!) — بعد استبعاد الجلطة المخية وفحص صيوان الأذن!',
    prescription: [
      {
        drug: '1) حجر الأساس (إلزامي خلال أول 72 ساعة!): Prednisolone (Solupred 20mg أو Hostacortin 5mg)',
        dose: '**60mg (3 أقراص Solupred 20mg) مرة واحدة صباحاً بعد الفطار لمدة 5 أيام** ← ثم **تخفيض تدريجي 10mg يومياً خلال 5 أيام** (50، 40، 30، 20، 10mg — إجمالي 10 أيام)!',
        duration: '10 أيام (أول 72س ذهبية!)',
        role: 'first_line',
        egpNote: 'الكورتيزون الفموي المبكر خلال 72 ساعة هو العامل الأهم عالمياً للشفاء التام!',
      },
      {
        drug: '2) حماية القرنية الإلزامية (لمنع قرحة العين والعمى!): قطرة مرطبة نهاراً + مرهم وتغطية العين ليلاً',
        dose: 'قطرة دموع صناعية خالية من المواد الحافظة (**Refresh / Systane / Tears Guard**) كل **1–2 ساعة نهاراً** + **جل/مرهم مرطب للعين (Corneregel / مرهم مرطب خالٍ من المواد الحافظة) وإغلاق الجفن بشريط طبي لطيف أثناء النوم!**',
        duration: 'حتى عودة إغلاق الجفن كاملاً',
        role: 'er_stat',
      },
      {
        drug: '3) مضاد فيروسي (اختياري فقط مع الشلل الشديد التام أو Ramsay Hunt — ويُعطى مع الكورتيزون فقط!): Valacyclovir / Acyclovir',
        dose: '**Valacyclovir (Valtrex) 1000mg كل 8 ساعات × 7 أيام** (أو Acyclovir 400mg خمس مرات يومياً × 7 أيام؛ وفي Ramsay Hunt: **800mg خمس مرات يومياً!**)',
        duration: '7 أيام',
        role: 'adjunct',
      },
    ],
    alternatives: [
      'افحص صيوان الأذن وقناة الأذن دائماً لوجود حويصلات (Ramsay Hunt Syndrome — ألم أذن شديد وحويصلات ← يوجب إضافة مضاد فيروسي بجرعة الحزام الناري!).',
    ],
    neverDo: [
      'الخطأ القاتل رقم 1: إذا كان المريض يستطيع رفع حاجبه وتجعيد جبهته طبيعياً مع ضعف أسفل الوجه فقط ← هذه جلطة مخية مركزية (Central Stroke — rx-47) وليست شلل عصب سابع! اعمل CT Brain فوراً!',
      'ممنوع تماماً صرف مضاد فيروسي وحده بدون كورتيزون فموي (لا فائدة له وحده!).',
      'ممنوع نسيان قطرة ومرهم حماية العين ليلاً (قرحة القرنية الجفافية قد تُفقد المريض بصره!).',
    ],
    disposition: 'علاج منزلي مع متابعة بعد أسبوعين؛ تحويل عاجل للاستقبال لو الجبهة سليمة أو وجود ضعف بالأطراف/تلعثم/ازدواج رؤية، وتحويل رمد لو ألم أو احمرار بالعين.',
    patientAdvice: [
      'أكثر من 80% يُشفون تماماً خلال 3–8 أسابيع؛ ارتدِ نظارة شمسية بالخارج لحماية العين من الغبار والهواء، وابدأ تمارين الوجه اللطيفة وتجنّب الجلسات الكهربائية العنيفة المبكرة.',
    ],
    redFlags: ['الجبهة تتحرك طبيعياً (Upper Facial Sparing = جلطة مخية فورية!)', 'ضعف بالذراع/الساق أو تلعثم أو دوار شديد', 'احمرار وألم بالعين أو تشوش إبصار (قرحة قرنية — رمد فوراً!)', 'تطور بطيء تدريجي > أسبوعين أو عدم تحسن بعد 3 شهور (يحتاج MRI لاستبعاد ورم)'],
    evidenceSource: 'AAO-HNS / AAN Bell\'s Palsy',
  },

  // --- جراحة وعظام وجلدية (+4 -> 16 total) ---
  {
    id: 'rx-102',
    title: 'التينيا والفطريات الجلدية والتينيا الملونة (Tinea & Pityriasis Versicolor)',
    category: 'جراحة وعظام وجلدية',
    rotation: 'internal',
    setting: 'clinic',
    complaint: 'تينا الجسم/الفخذ/القدم (بقع دائرية بحافة مرتفعة متقشرة وحكة) أو تينيا ملونة بالصدر والظهر (بقع بيضاء/بنية بقشور ناعمة تزيد في الصيف)',
    prescription: [
      {
        drug: '1) تينيا الجسم والفخذ والقدم (Tinea Corporis / Cruris / Pedis): Terbinafine 1% كريم (Lamisil / Lamifen)',
        dose: 'دهان موضعي **مرتين يومياً** على البقعة وحولها بـ 2 سم لمدة **2–4 أسابيع** (الاستمرار **أسبوعاً إضافياً بعد اختفاء البقعة** لمنع الارتداد!)',
        duration: '2–4 أسابيع كاملة',
        role: 'first_line',
      },
      {
        drug: '2) التينيا الملونة (Pityriasis Versicolor — شائعة بصيف مصر): شامبو Ketoconazole 2% (Nizoral / Nizapex)',
        dose: 'يُرغى الشامبو على الجلد المصاب ويُترك **5–10 دقائق** قبل الشطف يومياً لمدة **5–7 أيام** (وللحالات المنتشرة: **Itraconazole 200mg يومياً × 5–7 أيام** أو **Fluconazole 300mg أسبوعياً × أسبوعين**)',
        duration: '5–7 أيام (واللون يعود تدريجياً)',
        role: 'first_line',
        egpNote: 'طمئن المريض: البقع الفاتحة بعد التينيا الملونة تستغرق شهوراً ليعود لون الجلد طبيعياً حتى بعد موت الفطر تماماً!',
      },
      {
        drug: '3) التينيا المنتشرة أو تينيا فروة الرأس (Tinea Capitis — لا تستجيب للكريم وحده!): Terbinafine أو Itraconazole فموياً',
        dose: 'للبالغ: **Terbinafine 250mg يومياً × 2–4 أسابيع** (أو Itraconazole 100–200mg يومياً؛ وتينيا الرأس بالأطفال 4–6 أسابيع مع شامبو Nizoral)',
        duration: '2–6 أسابيع حسب المكان',
        role: 'alternative',
      },
    ],
    alternatives: [
      'بدائل موضعية اقتصادية: Clotrimazole (Canesten / Dermatin) أو Miconazole كريم مرتين يومياً × 4 أسابيع (آمنة تماماً في الحمل!).',
    ],
    neverDo: [
      'أكبر خطأ شائع بالعيادات المصرية: ممنوع تماماً صرف كريمات الكورتيزون المركّبة (Kenacomb / Quadriderm / Pandermal / Dermovate) لعلاج التينيا! تُخفي الاحمرار مؤقتاً وتُغرق الفطر عميقاً بالجلد (Tinea Incognito) وتسبب ضمور الجلد!',
      'ممنوع صرف Fluconazole أو Itraconazole فموياً في الحمل؛ ولا تُطِل مضادات الفطريات الفموية بدون فحص إنزيمات الكبد (ALT/AST).',
    ],
    disposition: 'علاج منزلي بالعيادة؛ متابعة جلدية عند تينيا الرأس/الأظافر أو فشل الاستجابة بعد 4 أسابيع.',
    patientAdvice: [
      'تجفيف الثنيات وبين أصابع القدم تماماً بعد الوضوء والاستحمام، وارتداء ملابس قطنية فضفاضة، وعدم مشاركة المناشف أو الأمشاط.',
    ],
    redFlags: ['انتشار صديدي مؤلم متورم (Kerion أو عدوى بكتيرية ثانوية)', 'مريض سكري بتينيا قدم وتشققات (خطر Cellulitis — علاج مبكر!)'],
    evidenceSource: 'AAD / BAD Fungal Guidelines',
  },
  {
    id: 'rx-103',
    title: 'الإكزيما والتهاب الجلد التماسي (Eczema & Contact Dermatitis)',
    category: 'جراحة وعظام وجلدية',
    rotation: 'internal',
    setting: 'clinic',
    complaint: 'بقع حمراء شديدة الحكة مع جفاف وتشقق أو حويصلات ناتحة (إكزيما تأتبية بالثنيات أو تلامس مع منظفات/إكسسوارات/صبغة)',
    prescription: [
      {
        drug: '1) نصف العلاج الحقيقي (لجميع الحالات): مرطّب ثقيل خالٍ من العطور (Vaseline / Bepanthen / Panthenol / Cetaphil)',
        dose: 'دهان **3–4 مرات يومياً** وبشكل فوري خلال 3 دقائق بعد الاستحمام بماء فاتر (قاعدة Soak & Seal لإصلاح حاجز الجلد!)',
        duration: 'يومي ومستمر',
        role: 'first_line',
      },
      {
        drug: '2) كورتيزون موضعي متناسب مع مكان الجسم — للوجه والثنيات والرضّع: Hydrocortisone 1% فقط!',
        dose: 'الوجه/الرقبة/الثنيات/الرضّع: **Cortiderm / Hydrocort 1% كريم** مرتين يومياً × **5–7 أيام** · الجذع والأطراف (بالغين): **Elica / Borgasone (Mometasone 0.1%)** مرة يومياً أو **Betnovate** × **7–14 يوماً**',
        duration: '5–14 يوماً ثم إيقاف/تخفيض',
        role: 'first_line',
        egpNote: 'احسب الكمية بـ Finger-Tip Unit (FTU): خط كريم بطول عقلة الإصبع يكفي لمساحة كفين!',
      },
      {
        drug: '3) لتخفيف الحكة الليلية (خصوصاً مع الأرق): Zyrtec 10mg أو Atarax (Hydroxyzine) مساءً',
        dose: 'قرص مساءً (أو Telfast 180mg نهاراً بدون نعاس) + **Fucidin كريم فقط** لو ظهرت قشور عسلية/صديد (عدوى ثانوية)',
        duration: '5–7 أيام',
        role: 'adjunct',
      },
    ],
    alternatives: [
      'للإكزيما المتكررة بالوجه والجفون: بدائل غير ستيرويدية (Tacrolimus 0.03%–0.1% / Pimecrolimus) تمنع ضمور الجلد؛ وللإكزيما التماسية الشديدة المنتشرة > 20% من الجسم: كورس Prednisolone فموي 10–14 يوماً بتدريج.',
    ],
    neverDo: [
      'ممنوع تماماً دهان كورتيزون قوي (Dermovate / Clobetasol / Betnovate) على الوجه أو الجفون أو الإبطين أو منطقة الحفاض (يسبب ضمور الجلد، خطوطاً بيضاء، ماءً أزرق بالعين، وتثبيط الغدة الكظرية!).',
      'ممنوع تماماً صرف حقنة الكورتيزون طويلة المفعول (Diprofos / Depo-Medrol IM) روتينياً لحالات الإكزيما والحساسية بالعيادة!',
    ],
    disposition: 'علاج منزلي مع تحديد وإبعاد المادة المهيّجة (منظفات، نيكل، عطور، صوف)؛ تحويل جلدية للحالات المزمنة الشديدة.',
    patientAdvice: [
      'استحمام قصير بماء فاتر (وليس ساخناً!) بصابون لطيف خالٍ من العطور، ارتداء قفازات مبطنة بالقطن عند الغسيل، وتجنب الهرش لمنع العدوى.',
    ],
    redFlags: ['ظهور حويصلات مؤلمة منتشرة مع حرارة (Eczema Herpeticum — طوارئ Acyclovir فوراً!)', 'انتشار احمرار ساخن وصديد وحمى (Cellulitis)', 'تورم شديد بالوجه والشفتين أو ضيق نفس (Anaphylaxis)'],
    evidenceSource: 'AAD 2024 Atopic & Contact Dermatitis',
  },
  {
    id: 'rx-104',
    title: 'الحزام الناري — قاعدة أول 72 ساعة (Herpes Zoster / Shingles)',
    category: 'جراحة وعظام وجلدية',
    rotation: 'internal',
    setting: 'both',
    complaint: 'ألم حارق/لاذع شديد بجانب واحد من الجسم يليه حويصلات مجمّعة على قاعدة حمراء في نطاق عصبي واحد لا يعبر خط المنتصف (Dermatomal)',
    prescription: [
      {
        drug: '1) مضاد الفيروسات (أقصى فعالية خلال أول 72 ساعة من ظهور الطفح!): Valacyclovir أو Acyclovir',
        dose: 'الأفضل: **Valacyclovir (Valtrex / Valtrovir / Cicloherp) 1000mg كل 8 ساعات × 7 أيام** · البديل الاقتصادي: **Acyclovir (Zovirax / Acyclovir) 800mg خمس مرات يومياً × 7 أيام** (مع تعديل الجرعة إلزامياً لو CrCl < 50!)',
        duration: '7 أيام كاملة',
        role: 'first_line',
        egpNote: 'ابدأه حتى بعد 72 ساعة لو ما زالت تظهر حويصلات جديدة أو مع ضعف المناعة أو إصابة العين (Ophthalmic Zoster)!',
      },
      {
        drug: '2) تسكين الألم العصبي الحارق (يقلل خطر الألم المزمن PHN): Paracetamol/NSAID + Pregabalin أو Gabapentin',
        dose: '**Cetal 1g كل 6–8س** + للألم العصبي الشديد: **Pregabalin (Lyrica / Kemirica) 75mg مساءً** ثم كل 12س (أو Gabapentin 300mg تدريجياً) + كمادات باردة ولوشن Calamine',
        duration: '1–4 أسابيع حسب الألم',
        role: 'adjunct',
      },
    ],
    alternatives: [
      'إذا ظهرت حويصلات على طرف الأنف أو حول العين (علامة Hutchinson\'s Sign = Herpes Zoster Ophthalmicus!): تحويل طوارئ رمد في نفس اليوم لفحص القرنية (وإضافة Acyclovir 3% مرهم عين تحت إشراف الرمد!).',
    ],
    neverDo: [
      'ممنوع تماماً صرف Acyclovir 800mg × 5 أو Valacyclovir 1g × 3 لمسن أو مريض كلى دون فحص الكرياتينين وتعديل الجرعة والترطيب الجيد (يسبب تسمماً عصبياً وهلوسة وفشلاً كلوياً حاداً بالبلورات!).',
      'ممنوع تجاهل حويصلات الجبهة أو طرف الأنف (خطر التهاب القرنية وفقدان البصر — رمد عاجل في نفس اليوم!).',
      'ممنوع استخدام مضاد حيوي فموي روتينياً (العدوى فيروسية!) أو دهان كريمات كورتيزون على الحويصلات.',
    ],
    disposition: 'علاج منزلي مع عزل الحويصلات المكشوفة عن الحوامل والرضّع ومرضى المناعة؛ حجز لـ Acyclovir IV (10 mg/kg q8h) في المنتشر (> 20 حويصلة خارج النطاق) أو نقص المناعة الشديد.',
    patientAdvice: [
      'غطِّ الطفح بملابس قطنية نظيفة واغسل يديك باستمرار — الطفح قد ينقل الجديري المائي (Chickenpox) لمن لم يُصب به من قبل خاصة الحوامل والمواليد حتى تجف كل القشور!',
    ],
    redFlags: ['حويصلات حول العين أو على طرف الأنف (Hutchinson\'s Sign — طوارئ رمد!)', 'ضعف نصف الوجه وألم أذن وحويصلات بالأذن (Ramsay Hunt Syndrome)', 'طفح منتشر في الجسم أو صداع وتيبّس رقبة (Zoster Meningitis/Encephalitis)'],
    evidenceSource: 'CDC / European Herpes Zoster Guideline',
  },
  {
    id: 'rx-108',
    title: 'خشونة المفاصل والركبة بالعيادة (Knee & Joint Osteoarthritis — OARSI / ACR)',
    category: 'جراحة وعظام وجلدية',
    rotation: 'internal',
    setting: 'clinic',
    complaint: 'ألم ركبة/مفصل ميكانيكي يزيد بالمجهود وصعود السلم ويتحسن بالراحة + تيبس صباحي قصير < 30 دقيقة + طقطقة (Crepitus)',
    prescription: [
      {
        drug: '1) الخط الدوائي الأول الأكثر أماناً (خاصة للمسنين ومرضى الضغط والكلى والمعدة!): Diclofenac Gel موضعي',
        dose: '**Voltaren Emulgel / Olfen / Declophen Gel 1–2%** دهان وتدليك لطيف **3–4 مرات يومياً** (فعالية مقاربة للأقراص بأمان كُلوي ومعِدي أعلى بكثير!) + **Cetal / Panadol 500–1000mg** (أقصى 3g/يوم بالمسنين)',
        duration: 'حسب الألم (آمن للمدى الطويل)',
        role: 'first_line',
      },
      {
        drug: '2) الخط الثاني (عند اللزوم بأقل جرعة ولأقصر مدة وبعد استبعاد موانع الكلى/القلب/القرحة!): NSAID فموي + PPI',
        dose: '**Celebrex (Celecoxib) 200mg يومياً** أو **Mobic (Meloxicam) 7.5–15mg يومياً** أو **Naproxen 500mg q12h** + **إلزامي Controloc / Omeprazole 20–40mg** لحماية المعدة!',
        duration: '5–10 أيام عند النوبة فقط',
        role: 'alternative',
      },
      {
        drug: '3) حجر الأساس غير الدوائي (أهم من أي قرص!): خفض الوزن + تقوية العضلة الرباعية + علاج طبيعي',
        dose: 'خفض **5–10% من الوزن** يقلل ألم الركبة بشدة + تمارين تقوية الفخذ يومياً + كمادات دافئة/باردة (وحقن موضعي **Triamcinolone** بواسطة أخصائي عظام فقط في النوبة الشديدة مع ارتشاح بعد استبعاد الصديد!)',
        duration: 'نمط حياة مستمر',
        role: 'first_line',
      },
    ],
    alternatives: [
      'لمرضى الألم المزمن الذين لا يتحملون NSAIDs: Duloxetine 30–60mg يومياً (تحت متابعة الطبيب) أثبتت فعالية جيدة في خشونة الركبة المزمنة (أما Glucosamine ففائدته محدودة جداً).',
    ],
    neverDo: [
      'ممنوع تماماً صرف مسكنات NSAIDs فموية أو حقن (Cataflam / Voltaren / Ketolac) بشكل مزمن يومي لمسنين أو مرضى كلى أو ضغط أو فشل قلب أو قرحة معدة (أكبر سبب للفشل الكلوي الحاد ونزيف المعدة بمصر!).',
      'ممنوع تماماً حقن كورتيزون داخل مفصل ساخن متورم أحمر قبل عمل بزل واستبعاد التهاب المفصل الصديدي (Septic Arthritis)!',
    ],
    disposition: 'متابعة بالعيادة والعلاج الطبيعي؛ تحويل جراحة عظام لتقييم تغيير المفصل عند الألم الليلي المستمر أو العجز الوظيفي رغم العلاج التحفظي.',
    patientAdvice: [
      'تجنّب القرفصاء والجلوس على الأرض وصعود السلالم المتكرر، استخدم حذاءً طبياً مريحاً، وداوم على تمارين تقوية عضلة الفخذ.',
    ],
    redFlags: ['مفصل ساخن شديد الاحمرار والتورم مع سخونية وعجز عن تحريكه (Septic Arthritis — طوارئ عاجلة!)', 'قفل مفاجئ بالركبة (Locking) أو عدم ثبات بعد إصابة', 'تيبس صباحي > ساعة وتورم مفاصل اليدين المتماثل (Rheumatoid Arthritis)'],
    evidenceSource: 'OARSI / ACR Knee OA Guideline',
  },

  // --- أطفال وحديثي الولادة (+2 -> 17 total) ---
  {
    id: 'rx-106',
    title: 'التهاب الحفاض ومغص وارتجاع الرضّع (Diaper Dermatitis, Infantile Colic & GER)',
    category: 'أطفال وحديثي الولادة',
    rotation: 'pediatrics',
    setting: 'clinic',
    complaint: 'أكثر 3 شكاوى يومية للرضّع بالعيادة والوحدة الصحية: تسلخات الحفاض، بكاء المغص المسائي، أو القشط/الارتجاع البسيط في رضيع يزيد وزنه طبيعياً',
    prescription: [
      {
        drug: '1) تسلخات الحفاض التلامسية: غيار متكرر + تهوية + طبقة سميكة Zinc Oxide (Sudocrem / Zinc Olive)',
        dose: 'غسل بماء فاتر (بدون مناديل معطرة!) + تجفيف بالتربيت + **طبقة سميكة Zinc Oxide مع كل غيار حفاض** (تعمل كحاجز ضد البول والبراز!)',
        duration: 'مع كل غيار حتى الشفاء',
        role: 'first_line',
      },
      {
        drug: '2) لو التسلخ أحمر قاني بالثنيات مع حبوب متفرقة حوله (Candida): أضف كريم Nystatin أو Miconazole (Miconaz / Micoban 2%)',
        dose: 'دهان **Miconaz / Micoban 2% كريم** مرتين إلى 3 مرات يومياً لمدة **7–10 أيام** تحت طبقة Zinc Oxide (ومع التهاب شديد جداً فقط: **Hydrocortisone 1%** طبقة رقيقة جداً × 3–5 أيام فقط!)',
        duration: '7–10 أيام',
        role: 'alternative',
      },
      {
        drug: '3) مغص الرضّع (Colic) والارتجاع الفسيولوجي ("Happy Spitter"): طمأنة + وضعية التغذية + Simethicone عند اللزوم',
        dose: 'تكريع الرضيع + حمله بوضع شبه قائم **20–30 دقيقة بعد الرضعة** + تجنّب الإفراط بالرضاعة · **Simethicone نقط (Baby Rest 40mg/0.6ml)** قبل الرضعة عند اللزوم (و **Lactobacillus reuteri** للمغص في الرضاعة الطبيعية)',
        duration: 'يتحسن تلقائياً عند 3–4 شهور',
        role: 'adjunct',
      },
    ],
    alternatives: [
      'افصل دائماً الارتجاع الحميد (رضيع يضحك ويزيد وزنه طبيعياً) عن علامات الخطر: قيء نافوري غير مراري بعمر 3–6 أسابيع مع جوع شديد (Pyloric Stenosis)، أو قيء أخضر مراري (Malrotation/Volvulus — طوارئ جراحة!).',
    ],
    neverDo: [
      'ممنوع تماماً دهان Kenacomb أو Betnovate أو Dermovate أو بودرة التلك على منطقة الحفاض بالرضّع (امتصاص عالي وتسمم رئوي وضموُر جلدي!).',
      'ممنوع تماماً صرف مثبطات الحموضة (Nexium / Omeprazole) أو Motilium / Primperan لرضيع يقشط طبيعياً ووزنه يزيد جيداً!',
      'ممنوع تماماً إعطاء أدوية المغص المضادة للتقلصات أو المهدئة (Visceralgine / Spasmotal / أعشاب مجهولة) للرضّع أقل من 6 شهور (خطر توقف تنفس وتشنجات!).',
    ],
    disposition: 'علاج منزلي وطمأنة الأم ومتابعة منحنى الوزن بالوحدة الصحية؛ تحويل عاجل للاستقبال مع أي قيء أخضر أو نافوري أو دم بالبراز.',
    patientAdvice: [
      'البكاء المسائي (المغص) طبيعي ويبلغ ذروته عند 6 أسابيع ويختفي عند 3–4 شهور — الهدوء، التقميط الآمن على الظهر، والهز اللطيف يساعدون كثيراً؛ وممنوع هز الرضيع بعنف أبداً!',
    ],
    redFlags: ['قيء أخضر مراري (Bilious Vomiting = طوارئ انسداد معوي فوري!)', 'قيء نافوري بعد كل رضعة بعمر 3–6 أسابيع مع نقص وزن (Pyloric Stenosis)', 'دم بالبراز أو خمول أو سخونية أو توقف زيادة الوزن'],
    evidenceSource: 'AAP / NASPGHAN Infant Care',
  },
  {
    id: 'rx-107',
    title: 'أنيميا نقص الحديد ولين العظام في الأطفال (Pediatric IDA & Rickets — PHU / Clinic)',
    category: 'أطفال وحديثي الولادة',
    rotation: 'pediatrics',
    setting: 'clinic',
    complaint: 'شحوب وإجهاد مع Microcytic Anemia (MCV منخفض) — أو تأخر مشي/تسنين وتقوس ساقين وعرض الرسغ وارتفاع ALP (الكساح ولين العظام)',
    prescription: [
      {
        drug: '1) أنيميا نقص الحديد بالأطفال (IDA): Ferose / Haemojet / Hydroferrin (حديد عنصري بالوزن!)',
        dose: '**3–6 mg/kg/day حديد عنصري** — يُفضّل **3 mg/kg مرة واحدة يومياً** لأعلى امتصاص وأقل مغص (مثال 10 كجم = **30mg حديد عنصري/يوم** = **3 سم من شراب 50mg/5ml** أو **0.6 سم من نقط 50mg/ml**) لمدة **3 شهور بعد تصحيح Hb!**',
        duration: '3 شهور بعد تصحيح Hb',
        role: 'first_line',
      },
      {
        drug: '2) الوقاية اليومية من لين العظام (لكل طفل مصري): Vidrop نقط (Vitamin D3 — 2800 IU/ml ≈ 100 IU/نقطة)',
        dose: 'عمر **0–12 شهراً: 4 نقط (400 IU) يومياً** · عمر **≥ سنة: 6 نقط (600 IU) يومياً** طوال العام',
        duration: 'يومي وقائي',
        role: 'first_line',
      },
      {
        drug: '3) علاج الكساح النشط (Nutritional Rickets): Vitamin D3 علاجي + كالسيوم فموي إلزامي!',
        dose: '**Vitamin D3 يومياً × 8–12 أسبوعاً**: `< 12م` = **2,000 IU/يوم** (20 نقطة Vidrop) · `1–12س` = **3,000–6,000 IU/يوم** **+ كالسيوم عنصري فموي 50–75 mg/kg/day (شراب Osteocare Liquid / Caldin Zinc / Hi-Cal / Pedical)** لمنع هبوط الكالسيوم أثناء التئام العظم!',
        duration: '8–12 أسبوعاً ثم وقائي',
        role: 'first_line',
        egpNote: 'تحذير مصري: حقنة Devarol-S (200,000 IU) تُحفظ فقط لعدم الالتزام بالفموي وتحت متابعة معملية، وليست روتينية بدون تشخيص!',
      },
    ],
    alternatives: [
      'أعد فحص CBC + Retics بعد 4 أسابيع من الحديد (يجب أن يرتفع Hb ≥ 1 g/dL)؛ ولو لم يرتفع مع التزام الأم ← افحص Mentzer Index (MCV/RBC < 13) و Hb Electrophoresis لاستبعاد الثلاسيميا (Thalassemia Trait)!',
    ],
    neverDo: [
      'ممنوع تكرار حقن Devarol-S (200,000 IU) شهرياً أو عشوائياً لأي طفل يتأخر في المشي دون تأكيد الكساح (يسبب تسمم فيتامين د وترسب كالسيوم بالكلى Nephrocalcinosis!).',
      'ممنوع إعطاء Vitamin D العلاجي للكساح الشديد بدون كالسيوم فموي مصاحب (يسبب تشنجات هبوط الكالسيوم Hungry Bone Syndrome!).',
      'ممنوع شرب اللبن البقري قبل عمر سنة أو الإفراط فيه > 500 مل/يوم بعد السنة (أهم سبب خفي لأنيميا نقص الحديد بالأطفال!).',
    ],
    disposition: 'متابعة CBC/ALP/Ca/PO4 بالعيادة بعد 4–8 أسابيع؛ تحويل طوارئ لو Hb < 7 مع نهجان أو تشنجات هبوط كالسيوم (Tetany).',
    patientAdvice: [
      'أعطِ الحديد مع فيتامين C (عصير برتقال/ليمون) وبعيداً عن اللبن والشاي بساعتين، وعوّدي الطفل على اللحم والكبدة والعدس والبيض.',
    ],
    redFlags: ['شحوب شديد مع نهجان وتسرع نبض (Hb < 7 — نقل دم بالمستشفى!)', 'تشنجات أو تقلص يدين وقدمين أو Stridor (هبوط كالسيوم حاد — طوارئ Ca Gluconate!)', 'عدم التئام الكساح رغم العلاج (اشتباه كساح مقاوم لفيتامين د — تحويل غدد أطفال)'],
    evidenceSource: 'AAP / Global Consensus Rickets / WHO',
  },

  // --- صدر وأنف وأذن (+1 -> 12 total) ---
  {
    id: 'rx-109',
    title: 'نوبة الربو الحادة للبالغين بالاستقبال (Adult Acute Asthma Exacerbation — ER)',
    category: 'صدر وأنف وأذن',
    rotation: 'emergency',
    setting: 'er',
    complaint: 'نهجان شديد وتزييق (Wheezing) وتقطع الكلام وسرعة تنفس أو هبوط SpO2 في مريض ربو بالاستقبال (استبعد Anaphylaxis أولاً: لو مشتبهة ← Epinephrine IM أولاً!)',
    prescription: [
      {
        drug: '1) أكسجين مُعاير فقط لو SpO2 < 92% (هدف 92–95% — بحد أقصى 95%) + جلسات Farcolin + Atrovent أول ساعة!',
        dose: '**لو اشتباه Anaphylaxis مع الربو: Epinephrine IM أولاً!** — ثم **Farcolin (Salbutamol) 2.5–5mg (= 0.5–1 سم من 5mg/ml)** + **Atrovent (Ipratropium) 500mcg** في 3ml Saline بالنيبولايزر **كل 20 دقيقة × 3 جلسات** في أول ساعة (مع متابعة البوتاسيوم K+ عند الجلسات المكثفة!)',
        duration: 'أول ساعة بالاستقبال STAT',
        role: 'er_stat',
      },
      {
        drug: '2) كورتيزون جهازي مبكر خلال أول ساعة (الفموي = الوريدي في الفعالية إذا كان المريض يبلع!)',
        dose: '**Solupred / Prednisolone 40–50mg فموياً STAT** (أو **Hydrocortisone / Solu-Cortef 100–200mg IV** أو **Solu-Medrol 40–60mg IV** لو لا يستطيع البلع أو نوبة شديدة!) — مفعوله يبدأ بعد 4 ساعات فلا تؤخره!',
        duration: 'جرعة STAT ثم 5 أيام (rx-08)',
        role: 'er_stat',
      },
      {
        drug: '3) في النوبة الشديدة المقاومة (PEF < 50% أو عدم استجابة للجلسات): MgSO4 10% IV',
        dose: '**MgSO4 10% (أمبول مصري 1g/10ml): 2 أمبول (= 20 سم = 2g)** مخففة في 100ml Saline بالتنقيط الوريدي **خلال 20 دقيقة** جرعة واحدة **مع مراقبة القلب والضغط والشوارد (K+/Mg)**!',
        duration: 'جرعة إنقاذ واحدة STAT',
        role: 'er_stat',
      },
    ],
    alternatives: [
      'عند الاستقرار المستمر (مراقبة ≥ ساعة بعد آخر جلسة، كلام ومشي مريح، SpO2 ≥ 94%، PEF > 60–80%، واطمئنان على البوتاسيوم K+ عند الجلسات المكثفة): خروج على روشتة Step-up (rx-08) مع خطة عمل مكتوبة ومراجعة خلال 2–7 أيام.',
    ],
    neverDo: [
      'ممنوع تماماً إعطاء أي مهدئ (Dormicum / Valium) لمريض ربو متوتر أو يلهث (التوتر علامة نقص أكسجين والمهدئ يثبّط التنفس فوراً!).',
      'ممنوع صرف مضادات حيوية روتينية في نوبة الربو (أغلبها فيروسي أو تحسسي) وممنوع IV Aminophylline روتينياً (سمّية عالية بدون تفوق!).',
      'لا تنخدع بـ "الصدر الصامت" (Silent Chest) أو طبيعية/ارتفاع PaCO2 (≥ 42–45 mmHg) في مريض يلهث — هذه علامات شدة وفشل تهوية محتمل تستدعي تقييماً فورياً لفريق ICU ومجرى الهواء (الوعي، الإرهاق، الأكسجة، غازات الدم، والاستجابة للعلاج — وليس تنبيباً آلياً تلقائياً دون تقييم!) مع استمرار الموسعات والكورتيزون وMgSO4.',
    ],
    disposition: 'حجز قسم/ICU لأي نوبة شديدة غير مستجيبة أو هبوط SpO2 أو ارتفاع PaCO2 أو إرهاق؛ خروج مستقر بعد ≥ ساعة مراقبة (مع PEF > 60–80%، استقرار سريري، ومتابعة K+ عند اللزوم) على روشتة rx-08 ومتابعة خلال 2–7 أيام.',
    patientAdvice: [
      'الالتزام اليومي ببخاخة الوقاية (ICS/Formoterol) هو الوحيد الذي يمنع العودة للاستقبال، مع التأكد من طريقة استخدام البخاخة الصحيحة.',
    ],
    redFlags: ['اشتباه Anaphylaxis (طفح/تورم شفة/هبوط ضغط ← Epinephrine IM فوراً!)', 'صدر صامت (Silent Chest) أو عدم القدرة على نطق كلمة أو تشوش وعي أو إرهاق شديد أو SpO2 < 90% (تقييم ICU/مجرى هواء فوري!)', 'PaCO2 طبيعي أو مرتفع (≥ 42–45 mmHg) في مريض يلهث (علامة فشل تهوية وشيك — تقييم ICU/Airway فوري!)'],
    evidenceSource: 'GINA 2026 Acute Asthma ER',
  },

  // --- طوارئ وإنعاش (+4 -> 28 total!) ---
  {
    id: 'rx-110',
    title: 'تسمم أول أكسيد الكربون (CO) وتسمم الترامادول/الأفيونات (Naloxone)',
    category: 'طوارئ وإنعاش',
    rotation: 'emergency',
    setting: 'er',
    complaint: 'اختناق سخان غاز/دفاية بالشتاء (صداع، دوخة، إغماء أسري جماعي) — أو جرعة زائدة ترامادول/هيروين/مورفين (ضيق حدقة Pinpoint، بطء تنفس RR < 12، غيبوبة)',
    prescription: [
      {
        drug: '1) تسمم أول أكسيد الكربون (CO — سخانات الغاز): أكسجين 100% فوري (Non-Rebreather Mask 15 L/min)',
        dose: '**100% O2 عبر Non-Rebreather Mask فوراً** (يخفض عمر النصف للـ CO من 5 ساعات إلى ~60–90 دقيقة!) + سحب **ABG Co-oximetry (COHb)** + **ECG و Troponin**! استمر حتى اختفاء الأعراض وهبوط COHb < 3–5%',
        duration: 'فوري ومستمر (4–6س فأكثر)',
        role: 'er_stat',
        egpNote: 'دواعي الأكسجين عالي الضغط (HBOT): COHb > 25% (أو > 15% في الحامل!)، إغماء، عجز عصبي، جلطة قلب، أو pH < 7.1.',
      },
      {
        drug: '2) تسمم الأفيونات/الترامادول: تأمين مجرى الهواء وتنفس بالـ Ambu Bag (BVM) أولاً ← ثم ترياق Naloxone (Narcan)',
        dose: '**Naloxone 0.4mg IV** (أو **0.04–0.1mg IV تدريجياً** في المدمنين لمنع أعراض الانسحاب العنيفة! أو **0.4–2mg IM/أنفي** بدون كانيولا) يُكرر كل 2–3 د حتى **عودة التنفس الطبيعي (RR ≥ 12)**!',
        duration: 'طوارئ STAT + مراقبة 4–6س',
        role: 'er_stat',
      },
      {
        drug: '3) فخ الترامادول المصري (تشنجات!): Dormicum / Valium للتشنجات + مراقبة ≥ 4–6 ساعات لمنع انتكاس التنفس',
        dose: 'تشنجات الترامادول تُعالج بـ **Midazolam / Diazepam IV** (وليس بـ Naloxone!) + فحص **RBS** و **ECG (تطاول QTc)**',
        duration: 'مراقبة 4–6س بعد آخر Naloxone',
        role: 'first_line',
      },
    ],
    alternatives: [
      'في الحامل المصابة بتسمم CO: الهيموجلوبين الجنيني يرتبط بـ CO بقوة أكبر ولفترة أطول ← يلزم أكسجين 100% لفترة أطول وعتبة أقل بكثير للـ HBOT (COHb > 15%)!',
    ],
    neverDo: [
      'فخ قاتل في تسمم CO: جهاز قياس الأكسجين بالإصبع (Pulse Oximeter) يقرأ كذباً 98–100% طبيعياً تماماً رغم الاختناق القاتل! لا تعتمد عليه أبداً — اعتمد على الأعراض و ABG Co-oximetry!',
      'ممنوع تماماً صرف مريض تسمم الأفيونات للبيت بمجرد إفاقته بعد حقنة Naloxone (مفعول Naloxone ينتهي خلال 30–60 دقيقة فيعود المريض للغيبوبة وتوقف التنفس في البيت — مراقبة ≥ 4–6س إلزامية!).',
    ],
    disposition: 'حجز ومراقبة ≥ 4–6س لتسمم الأفيونات (24س لو Methadone/أقراص ممتدة)؛ وتحويل ICU / غرفة HBOT لحالات CO الشديدة والحوامل.',
    patientAdvice: [
      'في حوادث السخانات: فحص كل أفراد الأسرة المتواجدين بالمنزل حتى لو أعراضهم بسيطة، ومراجعة تهوية السخان والمدخنة فوراً.',
    ],
    redFlags: ['إغماء أو تشنجات أو ألم صدر في تسمم CO', 'انخفاض RR < 10 أو توقف تنفس متجدد بعد 45 دقيقة من Naloxone', 'استنشاق قيء أو ارتشاح رئوي حاد'],
    evidenceSource: 'AHA Toxicology / Egypt Poison Centers',
  },
  {
    id: 'rx-111',
    title: 'تباطؤ القلب العرضي وإحصار القلب الحاد (Symptomatic Bradycardia & AV Block — ACLS)',
    category: 'طوارئ وإنعاش',
    rotation: 'emergency',
    setting: 'er',
    complaint: 'نبض < 50/دقيقة مع أعراض عدم استقرار (هبوط ضغط، دوخة/إغماء، تشوش وعي، ألم صدر، أو ارتشاح رئوي) + 12-Lead ECG فوري',
    prescription: [
      {
        drug: '1) الخط الأول الدوائي (جرعة AHA المحدّثة!): Atropine 1mg IV Bolus (أمبول مصر 1mg/1ml)',
        dose: '**1mg وريدي سريع** (تُكرر كل **3–5 دقائق** حتى حد أقصى إجمالي **3mg**) مع تأمين الأكسجين والكانيولا و 12-Lead ECG وسحب **K+**!',
        duration: 'فوري STAT (أقصى 3mg)',
        role: 'er_stat',
      },
      {
        drug: '2) عند فشل Atropine أو في Mobitz Type II / Complete Heart Block بـ Wide QRS: منظم نبض عبر الجلد (TCP) فوراً!',
        dose: '**Transcutaneous Pacing (TCP)** فوراً (مع تسكين خفيف Fentanyl/Midazolam) أو تسريب **Adrenaline (2–10 mcg/min)** أو **Dopamine (5–20 mcg/kg/min)** لحين تركيب منظم مؤقت (Transvenous) بالـ CCU!',
        duration: 'طوارئ CCU / ICU',
        role: 'er_stat',
      },
      {
        drug: '3) البحث العاجل عن الأسباب القابلة للعكس (خاصة بمصر!)',
        dose: 'استبعد فوراً: **فرط البوتاسيوم K+ (rx-43)**، **جلطة القلب السفلية Inferior MI (rx-41)**، جرعة زائدة **Beta-blocker/CCB/Digoxin**، أو قصور غدة درقية شديد',
        duration: 'فوري STAT',
        role: 'first_line',
      },
    ],
    alternatives: [
      'إذا كان المريض مستقراً تماماً بدون أعراض (مثل رياضي أو أثناء النوم أو نبض 45 بضغط ووعي طبيعي): لا تعطِ Atropine — راقب المريض وراجع أدويته فقط!',
    ],
    neverDo: [
      'ممنوع تماماً إعطاء جرعة صغيرة أقل من 0.5mg من Atropine (قد تسبب تباطؤاً عكسياً خطيراً بالنبض!)؛ والجرعة القياسية الحديثة هي 1mg!',
      'ممنوع إضاعة الوقت في تكرار Atropine في إحصار القلب التام (3rd-Degree AV Block) ذي الـ Wide QRS بينما المريض غير مستقر — جهّز الـ Transcutaneous Pacing فوراً!',
    ],
    disposition: 'حجز فوري CCU لتقييم تركيب منظم قلب مؤقت (Transvenous) أو دائم وعلاج السبب الكامن.',
    patientAdvice: [
      'مراجعة جميع أدوية القلب والضغط (Concor / Inderal / Verapamil / Digoxin) وعدم تناول جرعات مضاعفة.',
    ],
    redFlags: ['Mobitz Type II أو Complete Heart Block (3rd Degree) مع Wide QRS', 'إغماء متكرر (Stokes-Adams Attacks) أو توقف نبض > 3 ثوانٍ', 'ارتفاع ST بالسفلي (Inferior STEMI) أو K+ > 6.0'],
    evidenceSource: 'AHA ACLS Bradycardia Guideline',
  },
  {
    id: 'rx-112',
    title: 'هبوط البوتاسيوم الحاد وهبوط الكالسيوم / التكزّز (Hypokalemia & Acute Hypocalcemia)',
    category: 'طوارئ وإنعاش',
    rotation: 'emergency',
    setting: 'er',
    complaint: 'هبوط K+ (< 3.5؛ خطير < 2.5 مع ضعف عضلي أو U-waves) — أو تكزّز وهبوط كالسيوم حاد (تقلص كربوبيدال، تنميل حول الفم، تشنج حنجري، أو بعد استئصال الغدة الدرقية)',
    prescription: [
      {
        drug: '1) هبوط البوتاسيوم الشديد (< 2.5 أو تغيرات ECG أو NPO): KCl 15% (أمبول مصر 10ml = 20 mEq) مخفف ببطء فقط!',
        dose: 'في كانيولا طرفية: **بحد أقصى 40 mEq (= 2 أمبول) في لتر Normal Saline** بمعدل **≤ 10 mEq/ساعة (= 5 سم/ساعة)**! (وفي الخفيف/المتوسط 2.5–3.4: **الأقراص/الشراب الفموي Pota-K 600 SR / Sanso Potassium** هي الأكثر أماناً!)',
        duration: 'مع إعادة K+ كل 2–4 ساعات',
        role: 'er_stat',
        egpNote: 'تحذير قاتل: ممنوع تخفيف KCl في جلوكوز (يرفع الإنسولين ويُهبط K+ أكثر!) — استخدم Normal Saline 0.9% فقط!',
      },
      {
        drug: '2) هبوط الكالسيوم الحاد / التكزّز (Tetany / QTc طويل / تشنجات): Calcium Gluconate 10% (أمبول مصر 1g/10ml)',
        dose: '**1–2 أمبول (= 10–20 سم) Calcium Gluconate 10%** مخففة في 50–100ml D5% أو Saline **وريدياً ببطء خلال 10–20 دقيقة** تحت ECG! (ويتبعها تسريب مستمر بالرعاية + كالسيوم فموي و One Alpha عند اللزوم)',
        duration: 'فوري STAT ثم متابعة',
        role: 'er_stat',
      },
      {
        drug: '3) المفتاح السري الإلزامي لكليهما: فحص وتعويض المغنيسيوم (MgSO4 10% IV)!',
        dose: '**MgSO4 10% (2g = 20 سم IV خلال 30–60 د)** — **هبوط البوتاسيوم وهبوط الكالسيوم المقاومان لن يُصحّحا أبداً ما دام المغنيسيوم منخفضاً!**',
        duration: 'جرعة داعمة مع التصحيح',
        role: 'first_line',
      },
    ],
    alternatives: [
      'احسب دائماً الكالسيوم المُصحّح مع الألبومين (Ca + 0.8 × (4 − Albumin)) أو اطلب Ionized Calcium في مرضى الكبد والرعاية؛ ولا تنسَ أن التكزّز قد يكون بسبب فرط التنفس العصبي (Hyperventilation Alkalosis) فيعالج بالتهدئة!',
    ],
    neverDo: [
      'أخطر ممنوع في الاستقبال: ممنوع تماماً حقن أمبول KCl 15% وريدياً مباشراً غير مخفف (IV Push) — يسبب توقف قلب فوري وقاتل خلال ثوانٍ!',
      'ممنوع حقن Calcium Gluconate وريدياً بسرعة (يسبب بطء قلب شديد وتوقف قلب) أو خلطه في نفس الخط مع Ceftriaxone أو NaHCO3 (يترسب فوراً!).',
    ],
    disposition: 'حجز ومونيتور ECG مستمر لأي K+ < 2.5 أو تغيرات ECG أو تكزّز كالسيوم حقيقي (خاصة بعد جراحة الغدة الدرقية).',
    patientAdvice: [
      'معالجة السبب الأساسي (مدرات البول، القيء/الإسهال المزمن، أو الالتزام بالكالسيوم و One Alpha بعد استئصال الدرقية).',
    ],
    redFlags: ['ضعف عضلي صاعد أو ضيق تنفس أو VT/Torsades في هبوط K+', 'تشنج حنجري (Laryngospasm / Stridor) أو تشنجات أو تطاول QTc في هبوط الكالسيوم', 'انتفاخ أو ألم شديد مكان الكانيولا أثناء تسريب الكالسيوم/البوتاسيوم (أوقف الخط فوراً!)'],
    evidenceSource: 'UK / AHA Electrolytes Emergency',
  },
  {
    id: 'rx-113',
    title: 'طوارئ العين الأساسية: الحرق الكيميائي وخدش القرنية (Chemical Eye Burn & Corneal Abrasion)',
    category: 'طوارئ وإنعاش',
    rotation: 'emergency',
    setting: 'er',
    complaint: 'طرطشة كلور/بطاس/جير/ماء نار بالعين (طوارئ ثوانٍ لإنقاذ البصر!) — أو ألم حاد ودموع وإحساس جسم غريب بعد خدش/ظفر/رايش',
    prescription: [
      {
        drug: '1) الحرق الكيميائي للعين (أولاً قبل أي فحص أو قياس نظر!): غسيل فوري غزير ومستمر 30 دقيقة بـ Saline / Ringer!',
        dose: 'نقطة مخدر موضعي بالاستقبال فقط (**Benox 0.4%**) لتخفيف التشنج ← ثم **غسيل مستمر بـ 1–2 لتر Normal Saline / Ringer Lactate لمدة ≥ 30 دقيقة** مع قلب الجفن العلوي والسفلي لإزالة أي حبيبات جير/بطاس حتى يصبح **pH العين = 7.0–7.4** ← **تحويل طوارئ رمد فوري!**',
        duration: 'فوري بالثواني ≥ 30 دقيقة',
        role: 'er_stat',
        egpNote: 'الحروق القلوية (بطاس/جير/أمونيا/كلور مركز) أخطر من الأحماض لأنها تخترق القرنية للداخل وتُذيبها!',
      },
      {
        drug: '2) خدش القرنية البسيط (Corneal Abrasion — بعد قلب الجفن واستبعاد جسم غريب): قطرة مضاد حيوي',
        dose: '**Vigamox (Moxifloxacin 0.5%)** أو **Ofloxacin** (و **إلزامي مضاد ضد Pseudomonas مثل Moxifloxacin / Ciprofloxacin لمرضى العدسات اللاصقة!**) نقطة كل 4–6 ساعات × 5 أيام + مسكن فموي **Cetal / Brufen** ومراجعة رمد خلال 24–48س',
        duration: '5 أيام',
        role: 'first_line',
      },
    ],
    alternatives: [
      'أضف مرهم Erythromycin أو Tobrex ليلاً للترطيب وتقليل الاحتكاك في خدش القرنية البسيط لغير مرتدي العدسات اللاصقة.',
    ],
    neverDo: [
      '3 ممنوعات قاتلة للبصر في مصر: (1) ممنوع تماماً صرف قطرة التخدير Benox (Benoxinate) للمريض في البيت (تُذيب القرنية وتثقب العين وتسبب عمى دائماً!).',
      '(2) ممنوع تماماً صرف قطرات كورتيزون (Pred Forte / Tobradex / Maxitrol) لعين حمراء أو مخدوشة قبل فحص الرمد بالـ Slit Lamp (تفجّر قرحة الهربس والفطريات!).',
      '(3) ممنوع ربط/تغطية عين بها خدش قرنية في مريض عدسات لاصقة أو إصابة نباتية/ملوثة (عدوى Pseudomonas تثقب القرنية خلال 24 ساعة!).',
    ],
    disposition: 'الحرق الكيميائي أو اشتباه ثقب العين أو جسم غريب معدني/داخل العين أو نقص إبصار شديد: تحويل فوري لقسم/مستشفى الرمد في نفس الساعة! الخدش البسيط: خروج ومراجعة رمد خلال 24–48س.',
    patientAdvice: [
      'في خدش القرنية: ممنوع فرك العين أو ارتداء العدسات اللاصقة تماماً حتى يؤكد طبيب الرمد التئام القرنية بالكامل.',
    ],
    redFlags: ['ابيضاض/عتامة بالقرنية أو تبييض حول الحوف (Limbal Ischemia) في الحرق الكيميائي', 'تغير شكل حدقة العين (Teardrop Pupil) أو نزيف أمامي (Hyphema) — اشتباه ثقب كرة العين (درع واقٍ بدون أي ضغط ورمد فوراً!)', 'تزايد الألم والاحمرار أو صديد أو هبوط النظر بعد 24 ساعة'],
    evidenceSource: 'AAO / Moorfields Eye Emergency',
  },

  // =========================================================================
  // PART 5: 22 ULTRA-ACCURATE EGYPTIAN OUTPATIENT CLINIC & PRIMARY CARE RX (rx-114 .. rx-135)
  // =========================================================================

  // --- باطنة وقلب وغدد وأعصاب العيادة (+6 -> 19 total) ---
  {
    id: 'rx-114',
    title: 'ارتفاع الكوليسترول والدهون الثلاثية بالعيادة (Dyslipidemia & Statins — ESC / ACC)',
    category: 'باطنة وقلب وغدد',
    rotation: 'internal',
    setting: 'clinic',
    complaint: 'ارتفاع LDL-C في مريض قلب/جلطة/سكري/ضغط (أو LDL ≥ 190) — أو ارتفاع حاد بالدهون الثلاثية TG ≥ 500 mg/dL (خطر بنكرياس!)',
    prescription: [
      {
        drug: '1) الخط الأول (ستاتين عالي الشدة للخطورة العالية والسكري والشرايين): Ator / Lipitor 40–80mg أو Crestor / Rosuvastatin 20–40mg',
        dose: 'قرص واحد مساءً يومياً (الهدف لمرضى الشرايين/الجلطات: **LDL < 55 mg/dL** وخفض ≥ 50%؛ ولمرضى السكري متوسط الخطورة: **LDL < 70–100**)',
        duration: 'مستمر مدى الحياة',
        role: 'first_line',
      },
      {
        drug: '2) إذا لم يصل LDL للهدف رغم أقصى ستاتين محتمل: إضافة Ezetrol / Choletimb 10mg (Ezetimibe)',
        dose: 'قرص **10mg يومياً** مع الستاتين (يُخفض LDL بنسبة إضافية ~20% بأمان ممتاز بدون آثار عضلية!)',
        duration: 'مستمر',
        role: 'adjunct',
      },
      {
        drug: '3) لارتفاع الدهون الثلاثية الشديد TG ≥ 500 mg/dL (الوقاية من التهاب البنكرياس!): Lipanthyl Supra 160mg (Fenofibrate)',
        dose: 'قرص **160mg يومياً مع الوجبة** (تخفيض الجرعة في القصور الكلوي) + إيقاف السكريات البسيطة وضبط السكري الصارم (وأوميجا 3 نقي Icosapent لـ TG 150–499 مع خطورة قلبية)',
        duration: 'مستمر مع متابعة الدهون',
        role: 'first_line',
      },
    ],
    alternatives: [
      'عند آلام عضلات حقيقية مع ستاتين: افحص CK و TSH ← أوقف أسبوعين ثم جرّب ستاتيناً آخر بجرعة أقل أو يوم بعد يوم (Rosuvastatin 5–10mg) + Ezetimibe؛ وأعد فحص الدهون بعد 4–12 أسبوعاً.',
    ],
    neverDo: [
      'ممنوع تماماً الجمع بين Gemfibrozil + Statin (يرفع خطر تحلل العضلات Rhabdomyolysis القاتل بشدة — لو احتجت Fibrate مع Statin استخدم Fenofibrate فقط وبحذر!).',
      'ممنوع تماماً صرف Statins لسيدة حامل أو تخطط للحمل أو مرضعة!',
      'لا توقف الستاتين لمجرد ارتفاع خفيف عابر في ALT (< 3 أضعاف الطبيعي) أو لأن الكوليسترول أصبح طبيعياً (الستاتين يعمل طالما يُؤخذ!).',
    ],
    disposition: 'متابعة بالعيادة مع Lipid Profile بعد 6–8 أسابيع؛ تحويل غدد/قلب لـ PCSK9i في فرط الكوليسترول العائلي المقاوم.',
    patientAdvice: [
      'نظام غذائي متوسطي (زيت زيتون، أسماك، ألياف، تقليل المقليات والسمن المهدرج والسكريات) مع مشي 150 دقيقة أسبوعياً.',
    ],
    redFlags: ['ألم وضعف عضلي شديد مع بول داكن بلون الشاي (Rhabdomyolysis — أوقف الستاتين وافحص CK وكلى فوراً!)', 'TG ≥ 1000 mg/dL مع ألم أعلى البطن (التهاب بنكرياس حاد — rx-68!)', 'ارتفاع ALT > 3 أضعاف الطبيعي مع صفراء'],
    evidenceSource: 'ESC / EAS & ACC/AHA Dyslipidemia',
  },
  {
    id: 'rx-115',
    title: 'نقص فيتامين D ونقص فيتامين B12 في البالغين (Adult Vitamin D & B12 Deficiency)',
    category: 'باطنة وقلب وغدد',
    rotation: 'internal',
    setting: 'clinic',
    complaint: 'آلام عظام وعضلات وإجهاد مع 25(OH)D < 20 ng/mL — أو تنميل أطراف وإجهاد ولسان أملس/أنيميا MCV > 100 أو تناول Metformin طويل الأمد (B12 < 200)',
    prescription: [
      {
        drug: '1) نقص فيتامين D الشديد (< 20 ng/mL): Cholecalciferol (Vitamin D3) 50,000 IU أسبوعياً × 8 أسابيع',
        dose: '**قرص/جرعة 50,000 IU أسبوعياً (Breva D3 / Cholecalcital / Ossofortin 50,000 IU) مع وجبة دسمة × 8 أسابيع** — أو يومياً **Davalindi 5,000 IU قرص يومياً × 8 أسابيع** (انتبه: Davalindi ليس 50,000 IU!) ← ثم صيانة **1,000–2,000 IU يومياً**!',
        duration: '8 أسابيع تحميل ثم صيانة',
        role: 'first_line',
        egpNote: 'أعد قياس 25(OH)D بعد 3 شهور؛ وتأكد من كفاية الكالسيوم الغذائي (1000mg/يوم).',
      },
      {
        drug: '2) نقص فيتامين B12 (خاصة مع أعراض عصبية أو سوء امتصاص أو Metformin): Depovit B12 / Betolvex 1000mcg IM',
        dose: 'مع أعراض عصبية/تنميل: **1000mcg عضلي يوماً بعد يوم × 6 حقن** ثم **مرة أسبوعياً × 4 أسابيع** ثم **مرة شهرياً**! (وبدون سوء امتصاص/أعراض شديدة: بديل فموي عالي الجرعة **1000–2000mcg يومياً**)',
        duration: 'حسب السبب (مدى الحياة لو Pernicious)',
        role: 'first_line',
      },
    ],
    alternatives: [
      'أسباب نقص B12 الشائعة بمصر: Metformin طويل الأمد (افحص B12 سنوياً!)، PPIs المزمنة، جراحات السمنة/التكميم، والنباتيين؛ وأضف Folic Acid 1–5mg فقط بعد التأكد من مستوى B12 أو بالتوازي معه!',
    ],
    neverDo: [
      'ممنوع تماماً علاج نقص فيتامين D الغذائي العادي بـ One Alpha / Bon-One (Alfacalcidol) أو Calcitriol (النشط لا يرفع 25-OH-D ويسبب فرط كالسيوم وتكلس كلى! One Alpha مخصص لقصور الكلى المزمن أو قصور الجار درقية فقط!).',
      'الممنوع القاتل في أنيميا MCV > 100: ممنوع تماماً صرف Folic Acid وحده قبل استبعاد وعلاج نقص B12 (يُحسّن صورة الدم كذباً بينما يستمر تدمير النخاع الشوكي بشكل دائم!).',
    ],
    disposition: 'متابعة بالعيادة وإعادة CBC/Retics خلال 2–4 أسابيع لـ B12 و 25(OH)D بعد 3 شهور.',
    patientAdvice: [
      'فيتامين D يُمتص أفضل بكثير مع الوجبة الرئيسية؛ والتعرض المباشر للشمس 15 دقيقة يومياً يساعد في الحفاظ على المخزون.',
    ],
    redFlags: ['ترنّح وعدم اتزان بالمشي أو ضعف بالساقين (Subacute Combined Degeneration — حقن B12 فورية!)', 'عطش شديد وغثيان وإمساك وارتفاع كالسيوم (تسمم فيتامين D)', 'هبوط شديد بالهيموجلوبين مع نهجان'],
    evidenceSource: 'Endocrine Society Vit D / BSH B12',
  },
  {
    id: 'rx-116',
    title: 'التهاب الأعصاب الطرفية السكري بالعيادة (Diabetic Peripheral Neuropathy — ADA)',
    category: 'باطنة وقلب وغدد',
    rotation: 'internal',
    setting: 'clinic',
    complaint: 'حرقان وشكشكة وتنميل بالقدمين واليدين ("القفاز والجورب") يشتد ليلاً في مريض سكري — مع فحص الإحساس بـ Monofilament وفحص القدم!',
    prescription: [
      {
        drug: '1) الخط الأول — خيار 1 (ممتاز مع اكتئاب أو خشونة مفاصل): Cymbalta / Duloxeprin (Duloxetine)',
        dose: 'ابدأ **30mg صباحاً × أسبوع** ثم ارفع إلى **60mg مرة واحدة يومياً** (تجنبه لو eGFR < 30 أو تليف كبد!)',
        duration: 'تقييم الاستجابة بعد 4–8 أسابيع',
        role: 'first_line',
      },
      {
        drug: '2) الخط الأول — خيار 2 (بديل — مع تعديل جرعة الكلى إجبارياً!): Pregabalin (Lyrica / Kemirica) أو Gabapentin',
        dose: '**Pregabalin 75mg مساءً** ثم **75–150mg كل 12 ساعة** (أقصى 300mg/يوم) · أو **Gabapentin 300mg مساءً** يُرفع تدريجياً إلى 300–600mg ثلاث مرات يومياً (يُخفض بشدة في CKD!)',
        duration: 'مستمر عند التحسن',
        role: 'alternative',
      },
      {
        drug: '3) الخط الأول الاقتصادي (غير المسنين وبدون أمراض قلب/بروستاتا): Tryptizol (Amitriptyline) 10–25mg',
        dose: '**10–25mg مساءً قبل النوم بساعتين** (يُرفع ببطء حتى 50–75mg عند الحاجة) + ضبط HbA1c وفحص **Vitamin B12** سنوياً لمرضى Metformin!',
        duration: 'مستمر عند التحسن',
        role: 'alternative',
      },
    ],
    alternatives: [
      'أدوية مساعدة اختيارية (لا تُغني عن الخط الأول): Alpha-Lipoic Acid (Thiotacid 600mg صباحاً على معدة فارغة)؛ واستبعد دائماً الأسباب الأخرى للتنميل (نقص B12، قصور الغدة الدرقية، قصور الكلى).',
    ],
    neverDo: [
      'ممنوع تماماً صرف Tramadol أو الأفيونات المزمنة لعلاج آلام الأعصاب السكرية (خطر إدمان عالٍ وفائدة ضعيفة على المدى الطويل!).',
      'ممنوع صرف Amitriptyline للمسنين (> 65 سنة) أو مرضى اضطرابات نظم القلب أو تضخم البروستاتا أو الزرق (Glaucoma).',
      'ممنوع نسيان فحص قدم مريض السكري ونبض الشرايين في العيادة (القدم المخدّرة تتقرح وتُصاب بالغرغرينا بدون ألم!).',
    ],
    disposition: 'متابعة بالعيادة بعد 4–6 أسابيع لتقييم تحسن الألم والآثار الجانبية وفحص القدمين دورياً.',
    patientAdvice: [
      'افحص قدميك وبين أصابعك بالمرآة يومياً، ارتدِ حذاءً طبياً واسعاً وممنوع المشي حافياً حتى داخل المنزل أو استخدام قربة ماء ساخن للقدمين!',
    ],
    redFlags: ['قرحة أو جرح أو احمرار ساخن وتورم بالقدم (قدم سكري / Charcot Foot — rx-70!)', 'ضعف حركي صاعد أو عدم تناظر شديد (استبعاد أسباب عصبية أخرى)', 'برودة وغياب نبض القدم (قصور شرياني)'],
    evidenceSource: 'ADA 2025 Neuropathy / AAN',
  },
  {
    id: 'rx-117',
    title: 'صداع التوتر وألم العصب الخامس بالعيادة (Tension Headache & Trigeminal Neuralgia)',
    category: 'باطنة وقلب وغدد',
    rotation: 'internal',
    setting: 'clinic',
    complaint: 'صداع التوتر: شد عاصر كالطوق حول الرأس بدون غثيان/نبض · العصب الخامس: صعق كهربائي خاطف لثوانٍ بالخد/الفك مع الأكل أو غسل الوجه',
    prescription: [
      {
        drug: '1) نوبة صداع التوتر الحادة: Cetal 1g أو Brufen 400mg أو Naproxen 500mg (بحد أقصى ≤ يومين/أسبوع!)',
        dose: '**Paracetamol 1g** أو **Ibuprofen 400mg** عند النوبة فقط — ولصداع التوتر المزمن المتكرر: وقائي **Amitriptyline (Tryptizol) 10–25mg مساءً**',
        duration: 'عند اللزوم (≤ يومين/أسبوع)',
        role: 'first_line',
      },
      {
        drug: '2) ألم العصب الخامس (Trigeminal Neuralgia — الخط الأول الذهبي عالمياً!): Tegretol (Carbamazepine)',
        dose: 'ابدأ بجرعة منخفضة **100mg كل 12 ساعة** وارفعها تدريجياً بـ 100–200mg كل 3–5 أيام حتى السيطرة (عادة **200–400mg كل 12 ساعة**؛ البديل الألطف: **Trileptal / Oxcarbazepine 300mg q12h**)!',
        duration: 'مستمر مع متابعة CBC و Na+',
        role: 'first_line',
        egpNote: 'إلزامي لكل مريض عصب خامس: طلب MRI Brain (لاستبعاد ضغط وعائي أو MS أو ورم) + فحص CBC و Na+ و LFTs!',
      },
    ],
    alternatives: [
      'إذا فشل Carbamazepine/Oxcarbazepine أو لم يُحتمل: إضافة أو تبديل إلى Pregabalin / Gabapentin / Baclofen وتحويل جراحة مخ وأعصاب.',
    ],
    neverDo: [
      'ممنوع تماماً الاستهلاك اليومي للمسكنات (> 10–15 يوماً/شهرياً) في صداع التوتر لأنه يُحدث "صداع الإفراط في المسكنات" (Medication Overuse Headache — MOH)!',
      'ممنوع التسرّع بخلع أسنان سليمة لمريض ألم العصب الخامس (خطأ شائع جداً في مصر!) وممنوع الاعتماد على المسكنات العادية لأنها لا تفيد العصب الخامس إطلاقاً!',
    ],
    disposition: 'متابعة بالعيادة؛ تحويل مخ وأعصاب + MRI Brain لكل حالات العصب الخامس (خاصة عمر < 40 سنة أو وجود تنميل ثابت بالوجه).',
    patientAdvice: [
      'لصداع التوتر: تنظيم النوم، تقليل الكافيين المفاجئ، وتمارين إطالة الرقبة والكتفين؛ وللعصب الخامس: الالتزام اليومي بـ Tegretol وعدم إيقافه فجأة.',
    ],
    redFlags: ['صداع مفاجئ كالرعد خلال ثوانٍ (SAH — طوارئ CT فوري!)', 'صداع جديد فوق سن 50 مع ألم بالفك عند المضغ وتيبّس كتفين (Giant Cell Arteritis — ESR/CRP وكورتيزون فوري لمنع العمى!)', 'تنميل دائم بالوجه أو إصابة العصب الخامس بالجانبين أو عمر < 40 سنة'],
    evidenceSource: 'EAN Trigeminal Neuralgia / AHS',
  },
  {
    id: 'rx-118',
    title: 'قصور القلب المزمن المستقر بالعيادة — الأعمدة الأربعة (Chronic HFrEF — 4 Pillars GDMT)',
    category: 'باطنة وقلب وغدد',
    rotation: 'internal',
    setting: 'clinic',
    complaint: 'مريض ضعف عضلة قلب مستقر (EF ≤ 40%) بالعيادة — تطبيق الأعمدة الأربعة المنقذة للحياة تدريجياً لخفض الوفيات والحجز بالمستشفى!',
    prescription: [
      {
        drug: '1) العمود 1 + العمود 2: ARNI (Entresto) أو ACEi (Tritace / Coversyl) + Beta-blocker نوعي للقلب فقط',
        dose: '**Tritace 2.5→10mg** (أو **Entresto 50→200mg q12h** بعد إيقاف ACEi بـ 36 ساعة!) + **Concor (Bisoprolol) 1.25→10mg** أو **Dilatrend (Carvedilol) 3.125→25mg q12h** (تُرفع ببطء كل أسبوعين!)',
        duration: 'مدى الحياة',
        role: 'first_line',
      },
      {
        drug: '2) العمود 3 + العمود 4: SGLT2i (Jardiance / Forxiga 10mg) + MRA (Spironolactone 25mg)',
        dose: '**Jardiance / Empacoza أو Forxiga 10mg صباحاً** (إلزامي حتى لغير مرضى السكري طالما eGFR ≥ 20!) + **Aldactone / Spectone (Spironolactone) 25mg يومياً** (فقط لو K+ < 5.0 و eGFR ≥ 30 مع متابعة K+ وكلى بعد أسبوعين!)',
        duration: 'مدى الحياة',
        role: 'first_line',
      },
      {
        drug: '3) لضبط السوائل والنهجان وتورم الساقين فقط (Loop Diuretic): Lasix 40mg أو Torseretic (Torsemide 10–20mg)',
        dose: 'تُضبط بأقل جرعة تحافظ على الوزن الجاف (Dry Weight) — المدرات تحسّن الأعراض لكن الأعمدة الأربعة هي التي تُطيل العمر!',
        duration: 'حسب الاحتقان',
        role: 'adjunct',
      },
    ],
    alternatives: [
      'فحص مخزون الحديد (Ferritin & TSAT) مهم جداً في HFrEF؛ ونقص الحديد (Ferritin < 100 أو < 300 مع TSAT < 20%) يُعالج بحديد وريدي (Ferinject) وليس أقراصاً لتحسين المجهود!',
    ],
    neverDo: [
      'ممنوع تماماً صرف NSAIDs (Cataflam / Voltaren / Brufen) أو Diltiazem / Verapamil أو Pioglitazone (Actos) لمريض ضعف عضلة القلب HFrEF (تُدخله فوراً في ارتشاح رئوي حاد!).',
      'ممنوع تماماً بدء Entresto قبل مرور 36 ساعة كاملة من آخر جرعة ACEi (خطر تورّم حنجرة Angioedema قاتل!).',
      'ممنوع بدء Beta-blocker أثناء ارتشاح رئوي حاد غير مستقر (يُبدأ بجرعة صغيرة بعد تجفيف الاحتقان واستقرار الضغط!).',
    ],
    disposition: 'متابعة قلب كل 2–4 أسابيع أثناء رفع الجرعات مع فحص Cr و K+؛ طوارئ فورية عند زيادة الوزن > 2 كجم في 3 أيام أو نهجان أثناء النوم (rx-42).',
    patientAdvice: [
      'وزن الجسم صباحاً يومياً بنفس الميزان، تقليل الملح (< 5 جم/يوم)، الالتزام بتطعيم الإنفلونزا السنوي، وعدم إيقاف أدوية القلب أبداً.',
    ],
    redFlags: ['زيادة الوزن > 2 كجم خلال 3 أيام أو تورم سريع بالساقين والبطن', 'نهجان مفاجئ عند الاستلقاء (Orthopnea / PND — rx-42!)', 'إغماء أو دوخة شديدة أو K+ > 5.5'],
    evidenceSource: 'ESC 2023 / AHA Heart Failure GDMT',
  },
  {
    id: 'rx-119',
    title: 'القلق العام والاكتئاب والأرق بالرعاية الأولية (GAD, Depression & Insomnia)',
    category: 'باطنة وقلب وغدد',
    rotation: 'internal',
    setting: 'clinic',
    complaint: 'قلق وتوتر مزمن > 6 شهور أو حزن وفقدان شغف واضطراب نوم > أسبوعين — بعد استبعاد الأسباب العضوية (TSH، CBC، B12، Vit D) وتقييم أفكار الانتحار!',
    prescription: [
      {
        drug: '1) الخط الأول للقلق العام والاكتئاب الخفيف/المتوسط: SSRI بجرعة بداية هادئة (Escitalopram أو Sertraline)',
        dose: '**Cipralex / Estikan (Escitalopram) 5mg صباحاً × أسبوع ثم 10mg يومياً** — أو **Lustral / Moodapex (Sertraline) 25mg صباحاً × أسبوع ثم 50mg يومياً** (الآمن لمرضى القلب والرضاعة!)',
        duration: '6–12 شهراً بعد التحسن (وبالتدريج)',
        role: 'first_line',
        egpNote: 'اشرح بوضوح للمريض: التأثير العلاجي الحقيقي يبدأ بعد 2–4 أسابيع وليس من أول قرص — ولا يُوقف فجأة أبداً!',
      },
      {
        drug: '2) العلاج النفسي (CBT) + للأرق الأولي: نظافة النوم (CBT-I) + Melatonin 3mg قصير المدى',
        dose: '**Melatonin 3mg** قبل النوم بـ 30–60 دقيقة مع تثبيت موعد الاستيقاظ ومنع الكافيين بعد العصر والشاشات قبل النوم بساعة',
        duration: 'نمط حياة + 2–4 أسابيع',
        role: 'adjunct',
      },
    ],
    alternatives: [
      'أعد التقييم خلال أول 2–4 أسابيع (خاصة في الشباب < 25 سنة!) لمتابعة التحسن أو أي توتر عابر مبكر؛ وعند فشل SSRI الأول أو وجود ألم مزمن مصاحب يُحوّل لتقييم SNRI (Duloxetine/Venlafaxine).',
    ],
    neverDo: [
      'ممنوع تماماً صرف المهدئات (Benzodiazepines: Xanax / Calmepam / Ativan / Neuril) كعلاج مزمن للأرق أو القلق (إدمان سريع، تدهور ذاكرة، وسقوط وكسر فخذ في المسنين!).',
      'ممنوع تماماً صرف مضاد اكتئاب SSRI وحده قبل سؤال المريض عن تاريخ نوبات هوس/نشاط مفرط (Bipolar Disorder — يُفجّر نوبة هوس حادة ويحتاج طبيباً نفسياً!).',
      'ممنوع نسيان السؤال المباشر عن أفكار إيذاء النفس أو الانتحار في كل مريض اكتئاب!',
    ],
    disposition: 'متابعة خلال أسبوعين ثم شهرياً؛ تحويل طب نفسي عاجل/فوري لأي أفكار انتحار نشطة، أعراض ذهانية، اشتباه Bipolar، أو فشل دواءين.',
    patientAdvice: [
      'المشي الرياضي اليومي 30 دقيقة، تنظيم النوم، والدعم النفسي المعرفي (CBT) يضاعفون نسبة الشفاء مع الدواء.',
    ],
    redFlags: ['أفكار انتحار أو خطة لإيذاء النفس (طوارئ نفسية فورية وحماية المريض!)', 'أعراض هوس (أرق شديد بدون تعب، كلام سريع، اندفاع — Bipolar)', 'هلاوس أو ضلالات أو اكتئاب شديد بعد الولادة'],
    evidenceSource: 'NICE Depression & GAD / WHO mhGAP',
  },

  // --- جلدية وعظام وجراحة ورمد العيادة (+6 -> 22 total!) ---
  {
    id: 'rx-120',
    title: 'حب الشباب بالعيادة — خفيف ومتوسط وشديد (Acne Vulgaris — AAD 2024)',
    category: 'جراحة وعظام وجلدية',
    rotation: 'internal',
    setting: 'clinic',
    complaint: 'رؤوس سوداء وبيضاء (Comedones) أو حبوب حمراء صديدية بالوجه والظهر أو أكياس مؤلمة تترك ندبات',
    prescription: [
      {
        drug: '1) الأساس لكل الدرجات (خفيف/متوسط): Adapalene 0.1% Gel ليلاً + Benzoyl Peroxide 2.5–5% صباحاً',
        dose: '**Adapalene / Marpalene / Acnescave 0.1% Gel** نقطة بحجم البسلة للوجه كله مساءً (ابدأ يوماً بعد يوم أول أسبوعين لتجنّب التقشير!) + **Akneroxid (Benzoyl Peroxide)** صباحاً + غسول لطيف ومرطب Oil-Free وواقي شمس!',
        duration: '8–12 أسبوعاً لظهور النتيجة الكاملة',
        role: 'first_line',
      },
      {
        drug: '2) للمتوسط الالتهابي (حبوب حمراء/صديدية): أضف Clindamycin 1% موضعي (مع Benzoyl Peroxide دائماً!) أو Doxycycline فموياً',
        dose: 'موضعي: **Clindamycin Gel + Benzoyl Peroxide** · أو فموي (غير حامل و > 8 سنوات): **Doxycycline 100mg يومياً بعد الأكل بكوب ماء كبير** لمدة **8–12 أسبوعاً كحد أقصى**!',
        duration: '8–12 أسبوعاً كحد أقصى',
        role: 'first_line',
        egpNote: 'يُمنع استخدام Clindamycin أو أي مضاد حيوي موضعي/فموي وحده بدون Benzoyl Peroxide (يسبب مقاومة بكتيرية سريعة)!',
      },
    ],
    alternatives: [
      'للحامل: Azelaic Acid 15–20% (Azaderm) أو Benzoyl Peroxide/Erythromycin موضعي فقط! وللشديد الكيسي/الندبي (Nodulocystic): تحويل جلدية لـ Isotretinoin (Netlook).',
    ],
    neverDo: [
      'ممنوع تماماً Adapalene / Tretinoin / Isotretinoin / Doxycycline في الحامل أو من تخطط للحمل (تشوهات جنينية شديدة!).',
      'ممنوع تماماً الجمع بين Doxycycline + Isotretinoin معاً (يسبب ارتفاع ضغط المخ الكاذب Pseudotumor Cerebri وفقدان البصر!).',
      'ممنوع صرف المضادات الحيوية الموضعية أو الفموية لحب الشباب لأكثر من 3 شهور أو كعلاج وحيد بدون Retinoid + Benzoyl Peroxide.',
    ],
    disposition: 'متابعة جلدية بعد 8–12 أسبوعاً؛ تحويل مبكر للجلدية في حب الشباب الكيسي العميق أو الذي يترك ندبات مبكرة.',
    patientAdvice: [
      'ممنوع العبث بالحبوب أو عصرها (تترك ندبات وبقعاً دائمة!)؛ التحسن يبدأ تدريجياً بعد 6–8 أسابيع فالاستمرار والترطيب وواقي الشمس أساس النجاح.',
    ],
    redFlags: ['حبوب كيسية مؤلمة عميقة تترك ندبات (تحويل جلدية لـ Isotretinoin)', 'سخونية وآلام مفاصل وحبوب متقرحة شديدة (Acne Fulminans)', 'علامات زيادة الذكورة وعدم انتظام دورة (تقييم PCOS — rx-128)'],
    evidenceSource: 'AAD 2024 Acne Vulgaris',
  },
  {
    id: 'rx-121',
    title: 'قشرة الشعر والتهاب الجلد الدهني (Seborrheic Dermatitis & Dandruff)',
    category: 'جراحة وعظام وجلدية',
    rotation: 'internal',
    setting: 'clinic',
    complaint: 'قشور دهنية صفراء/بيضاء وحكة بفروة الرأس أو احمرار وتقشّر بالحواجب وجانبي الأنف والذقن (تزداد بالشتاء ومع التوتر)',
    prescription: [
      {
        drug: '1) لفروة الرأس: شامبو Ketoconazole 2% (Nizoral / Nizapex) أو Selenium Sulfide 2.5% (Selengena)',
        dose: 'يُغسل به الشعر ويُترك الرغوة على فروة الرأس **5–10 دقائق كاملة قبل الشطف** **مرتين أسبوعياً لمدة 4 أسابيع** ← ثم مرة كل 1–2 أسبوع للوقاية!',
        duration: '4 أسابيع ثم صيانة أسبوعية',
        role: 'first_line',
      },
      {
        drug: '2) للوجه والحواجب وجانبي الأنف: كريم Ketoconazole 2% + Hydrocortisone 1% لأيام قصيرة فقط عند التهيج',
        dose: '**Ketoconazole 2% كريم** مرتين يومياً × 2–4 أسابيع (وعند احمرار وحكة شديدة فقط: **Hydrocortisone 1%** مرتين × **3–5 أيام فقط** ثم إيقافه!)',
        duration: '2–4 أسابيع',
        role: 'first_line',
      },
    ],
    alternatives: [
      'في الرضّع (قشرة المهد — Cradle Cap): دهان زيت زيتون/فازلين لطيف قبل الحمام وتمشيط ناعم بفرشاة أطفال + شامبو أطفال لطيف (تختفي تلقائياً خلال شهور!).',
    ],
    neverDo: [
      'ممنوع تماماً استخدام كريمات كورتيزون قوية (Betnovate / Dermovate) على الوجه أو الحواجب (تُدمر جلد الوجه وتسبب ارتداداً عنيفاً!).',
      'لا تتوقع شفاءً نهائياً بأسبوع واحد — الحالة مزمنة مترددة تحتاج شامبو صيانة مرة أسبوعياً.',
    ],
    disposition: 'علاج منزلي بالعيادة؛ تحويل جلدية عند الشك في الصدفية (قشور فضية سميكة خارج خط الشعر) أو تينيا فروة الرأس مع تساقط شعر.',
    patientAdvice: [
      'اترك الشامبو الطبي على فروة الرأس 5 دقائق كاملة قبل الشطف لأن غسله سريعاً يُفقده مفعوله ضد فطر Malassezia.',
    ],
    redFlags: ['بقعة صلع متقشرة مع عقد ليمفاوية بالرقبة في طفل (Tinea Capitis — تحتاج علاجاً فموياً!)', 'قشور فضية سميكة بالكوعين والركبتين (Psoriasis)', 'إفرازات صديدية ساخنة (عدوى ثانوية)'],
    evidenceSource: 'AAD / BAD Seborrheic Dermatitis',
  },
  {
    id: 'rx-122',
    title: 'الثآليل / عين السمكة بالعيادة (Cutaneous Warts / Verruca & Corns)',
    category: 'جراحة وعظام وجلدية',
    rotation: 'internal',
    setting: 'clinic',
    complaint: 'زائدة جلدية خشنة مؤلمة باليد أو باطن القدم بها نقط سوداء دقيقة (شعيرات دموية متجلطة — فيروس HPV)',
    prescription: [
      {
        drug: '1) الخط الأول بالعيادة (للأصحاء بدون سكر أو قصور شرياني!): Salicylic Acid 17% (Collomak / Cornide)',
        dose: 'نقع المكان بماء دافئ **5–10 دقائق** ← برد سطحي لطيف بمبرد مخصص ← حماية الجلد السليم حولها بفازلين ← **نقطة Collomak على الثؤلول فقط مساءً يومياً** لمدة **6–12 أسبوعاً**!',
        duration: '6–12 أسبوعاً بصبر وانتظام',
        role: 'first_line',
      },
      {
        drug: '2) الحالات المقاومة أو بالوجه أو الثآليل التناسلية: تحويل جلدية للكي بالتبريد (Cryotherapy — Liquid Nitrogen)',
        dose: 'جلسة تبريد كل 2–3 أسابيع بالجلدية (أو Imiquimod 5% للثآليل التناسلية)',
        duration: 'حسب الجلسات بالجلدية',
        role: 'alternative',
      },
    ],
    alternatives: [
      'مسمار القدم الاحتكاكي (Corn — بدون نقط سوداء): تصحيح الحذاء الضيق + وسادة سيليكون (ولا تُستخدم لاصقات Salicylic أبداً في مرضى السكري!).',
    ],
    neverDo: [
      'الممنوع القاتل للقدم: ممنوع تماماً صرف Collomak / Cornide / لاصقات عين السمكة (Salicylic Acid) لأي مريض سكري أو ضعف أعصاب أو قصور شرايين بالقدم (يسبب حرقاً كيميائياً وقرحة قدم سكري قد تنتهي ببتر!).',
      'ممنوع تماماً وضع Salicylic Acid على الوجه أو الأعضاء التناسلية أو الجلد المتشقق النازف!',
    ],
    disposition: 'علاج منزلي للأصحاء؛ تحويل عاجل للجلدية/عيادة القدم السكري في أي مريض سكري أو ثآليل تناسلية أو وجهية.',
    patientAdvice: [
      'ممنوع قص الثؤلول بالمقص أو شفرة الحلاقة (ينقل الفيروس لمناطق أخرى)، وارتدِ شبشباً بحمامات السباحة والجيم.',
    ],
    redFlags: ['مريض سكري أو نقص إحساس بالقدم (تحويل فوري بدون مقشرات!)', 'نزيف مستمر أو تغير سريع باللون أو الشكل أو تقرح (استبعاد أورام جلدية)', 'ثآليل تناسلية (تحويل جلدية وفحص STIs)'],
    evidenceSource: 'BAD Cutaneous Warts Guideline',
  },
  {
    id: 'rx-123',
    title: 'التهاب اللفافة الأخمصية / شوكة الكعب والتهاب الأوتار (Plantar Fasciitis & Tendinitis)',
    category: 'جراحة وعظام وجلدية',
    rotation: 'internal',
    setting: 'clinic',
    complaint: 'ألم حاد كالسكين بباطن الكعب عند أول خطوات بعد الاستيقاظ صباحاً (أو بعد الجلوس الطويل) ويخف تدريجياً مع المشي',
    prescription: [
      {
        drug: '1) حجر الأساس الحقيقي (نجاح > 85%): تمارين الإطالة الصباحية + نعل سيليكون داعم للكعب + ثلج',
        dose: '**شد أصابع القدم ووتر أخيل لمدة 30 ثانية × 3 مرات قبل النزول من السرير صباحاً** + **دحرجة زجاجة ماء مثلجة تحت الكعب 10–15 د مساءً** + **نعل سيليكون (Heel Cup)** وتجنّب المشي حافياً على السيراميك!',
        duration: '6–12 أسبوعاً يومياً',
        role: 'first_line',
      },
      {
        drug: '2) مسكن موضعي وفموي قصير عند شدة الألم: Voltaren / Olfen Gel + Naproxen / Brufen قصير',
        dose: '**Diclofenac Gel** موضعياً 3 مرات يومياً + كورس قصير **Naproxen 500mg q12h** أو **Brufen 400mg q8h × 5–7 أيام** (مع PPI ولو الكلى والمعدة سليمتان!)',
        duration: '5–7 أيام عند اللزوم',
        role: 'adjunct',
      },
    ],
    alternatives: [
      'أشعة الكعب الجانبية ليست ضرورية للتشخيص (وجود "شوكة عظمية" بالأشعة عرضي في كثير من الأصحاء والسبب الفعلي هو التهاب اللفافة نفسه!)؛ وعند فشل 3 شهور يُحوّل للعلاج الطبيعي أو الموجات التصادمية (ESWT).',
    ],
    neverDo: [
      'ممنوع تماماً حقن الكورتيزون المتكرر بالكعب أو داخل وتر أخيل (يسبب تمزق اللفافة الأخمصية/وتر أخيل وضمور الوسادة الدهنية للكعب مما يُفاقم الألم للأبد!).',
      'ممنوع الاعتماد على مسكنات فموية مزمنة بدون تمارين الإطالة والحذاء الطبي.',
    ],
    disposition: 'متابعة بالعيادة والعلاج الطبيعي؛ تحويل عظام لو استمر الألم > 3–6 شهور رغم الالتزام بالتمارين.',
    patientAdvice: [
      'ارتدِ شبشباً طبياً طرياً داخل المنزل فوراً عند النزول من السرير، وخفض الوزن يسرّع الشفاء بشكل ملحوظ.',
    ],
    redFlags: ['تنميل وحرقان يمتد لباطن القدم (Tarsal Tunnel Syndrome أو ضغط عصب بالظهر)', 'تورم وسخونة شديدة أو ألم ليلي متواصل أثناء الراحة (استبعاد كسر إجهاد أو التهاب روماتيزمي)', 'ألم حاد بوتر أخيل مع فرقعة مفاجئة (تمزق وتر أخيل!)'],
    evidenceSource: 'JOSPT / AAFP Plantar Fasciitis',
  },
  {
    id: 'rx-124',
    title: 'متلازمة النفق الرسغي — اختناق عصب اليد (Carpal Tunnel Syndrome)',
    category: 'جراحة وعظام وجلدية',
    rotation: 'internal',
    setting: 'clinic',
    complaint: 'تنميل وشكشكة وألم بالإبهام والسبابة والوسطى ونصف البنصر يوقظ المريض ليلاً فيضطر لهز يده (Flick Sign) — شائع بالحوامل والسكري والغدة',
    prescription: [
      {
        drug: '1) الخط الأول المثبت عالمياً (خاصة للخفيف والمتوسط والحوامل!): جبيرة معصم ليلية (Neutral Wrist Splint)',
        dose: 'ارتداء **جبيرة معصم بوضع مستقيم (Neutral)** طوال فترة النوم (وأثناء الأعمال المجهدة نهاراً) لمدة **6–8 أسابيع** + تقليل ثني المعصم المتكرر!',
        duration: '6–8 أسابيع إلزامي',
        role: 'first_line',
      },
      {
        drug: '2) البحث عن الأسباب الخفية القابلة للعلاج بالعيادة + مسكن قصير عند اللزوم',
        dose: 'فحص **TSH (قصور الغدة الدرقية)** و **HbA1c (السكري)** وتقييم التهاب المفاصل + **Cetal / NSAID** قصير فقط للألم (ملاحظة: NSAIDs و Vitamin B6 وحدهم لا يعالجون اختناق العصب!)',
        duration: 'تقييم مبدئي',
        role: 'adjunct',
      },
    ],
    alternatives: [
      'إذا فشلت الجبيرة بعد 6–8 أسابيع: حقنة كورتيزون موضعية بالنفق الرسغي بواسطة مختص أو رسم عصب (NCS/EMG) وتحويل جراحة عظام/يد للتسليك الجراحي.',
    ],
    neverDo: [
      'ممنوع تماماً التأخير في تحويل مريض لديه ضعف بإبهام اليد أو ضمور بعضلة ألية الإبهام (Thenar Atrophy) أو تنميل ثابت دائم (تلف عصب دائم يحتاج تسليكاً جراحياً عاجلاً!).',
      'لا تصف حقن فيتامين B كعلاج وحيد وتترك الجبيرة الليلية!',
    ],
    disposition: 'متابعة بعد 6–8 أسابيع بالعيادة (وفي الحوامل يتحسن غالباً بعد الولادة!)؛ تحويل مبكر للجراحة مع أي ضمور عضلي أو تنميل ثابت.',
    patientAdvice: [
      'تجنّب النوم على المعصم مثنياً وقلل الإمساك المستمر بالموبايل أو الأعمال اليدوية المتكررة بدون فترات راحة.',
    ],
    redFlags: ['ضعف مسكة اليد وسقوط الأشياء أو ضمور عضلة الإبهام (Thenar Atrophy — جراحة عاجلة!)', 'تنميل مستمر 24 ساعة وفقدان الإحساس', 'تنميل بالخنصر والبنصر أو ألم يمتد من الرقبة (اختناق عصب زندي أو انزلاق عنقي)'],
    evidenceSource: 'AAOS Carpal Tunnel Guideline',
  },
  {
    id: 'rx-125',
    title: 'جفاف العين والتهاب الجفون وشعيرة العين (Dry Eye, Blepharitis & Stye)',
    category: 'جراحة وعظام وجلدية',
    rotation: 'internal',
    setting: 'clinic',
    complaint: 'حبة مؤلمة بحافة الجفن (شعيرة/كيس دهني) أو قشور وحكة بالجفون أو حرقان وإجهاد عين مع الشاشات (بدون نقص نظر أو ألم عميق!)',
    prescription: [
      {
        drug: '1) شعيرة العين (Stye / Hordeolum) والتهاب الجفون (Blepharitis): كمادات دافئة + تنظيف حافة الجفن!',
        dose: '**كمادات ماء دافئ نظيف 10–15 دقيقة 3–4 مرات يومياً** + مساج لطيف + تنظيف حافة الرموش يومياً بشامبو أطفال مخفف (أهم وأنجح من أي قطرة!)',
        duration: '7–14 يوماً (تُصرّف تلقائياً)',
        role: 'first_line',
      },
      {
        drug: '2) مرهم مضاد موضعي (عند صديد أو التهاب جفن بكتيري): Fucithalmic أو Tobrex مرهم عين',
        dose: 'دهان خط صغير على حافة الجفن **مرتين يومياً × 5–7 أيام** (والمضاد الفموي **Augmentin 1g / Ceporex** فقط لو انتشر التورم والاحمرار للجفن كله = Preseptal Cellulitis!)',
        duration: '5–7 أيام',
        role: 'adjunct',
      },
      {
        drug: '3) جفاف العين (Dry Eye Syndrome): قطرات دموع صناعية خالية من المواد الحافظة (Systane / Refresh / Hyfresh)',
        dose: 'نقطة بكل عين **4–6 مرات يومياً** (ومرهم مرطب قبل النوم للحالات الشديدة) + قاعدة **20–20–20** أمام الشاشات!',
        duration: 'يومي آمن',
        role: 'first_line',
      },
    ],
    alternatives: [
      'الكيس الدهني المزمن غير المؤلم (Chalazion > شهرين رغم الكمادات): تحويل عيادة الرمد لتفريغه جراحياً ببساطة.',
    ],
    neverDo: [
      'ممنوع تماماً عصر شعيرة العين بالأصابع أو ثقبها بإبرة (يدفع الصديد لداخل محجر العين ويسبب Orbital Cellulitis أو جلطة بالجيوب الكهفية!).',
      'ممنوع تماماً صرف قطرات كورتيزون (Tobradex / Maxitrol) لحالات جفاف أو شعيرة أو عين حمراء بدون فحص رمد!',
    ],
    disposition: 'علاج منزلي؛ تحويل فوري لطوارئ الرمد عند أي ألم مع حركة العين أو ازدواج رؤية أو هبوط نظر (Orbital Cellulitis!).',
    patientAdvice: [
      'عدم استخدام مكياج العيون أو العدسات اللاصقة حتى شفاء الشعيرة تماماً، وتقليل تيارات التكييف المباشرة على العين.',
    ],
    redFlags: ['تورم واحمرار شديد بالجفن مع ألم عند تحريك العين أو جحوظ أو ازدواج رؤية (Orbital Cellulitis — طوارئ حجز IV!)', 'هبوط حاد في الرؤية أو ألم عميق بالعين أو رهاب ضوء شديد'],
    evidenceSource: 'AAO Blepharitis & Dry Eye PPP',
  },

  // --- نساء وتوليد العيادة (+4 -> 14 total!) ---
  {
    id: 'rx-126',
    title: 'متابعة الحمل الروتينية والفيتامينات والتطعيمات (Routine Antenatal Care — MOH / WHO)',
    category: 'نساء وتوليد',
    rotation: 'obgyn',
    setting: 'clinic',
    complaint: 'سيدة حامل بمتابعة روتينية بالوحدة الصحية أو العيادة — صرف المكملات الصحيحة حسب الثلث، التحاليل الأساسية، والتطعيمات والـ Anti-D',
    prescription: [
      {
        drug: '1) الثلث الأول (وقبل الحمل بشهر وحتى الأسبوع 12): Folic Acid 400–500mcg (أو 5mg لعاليات الخطورة)',
        dose: '**Folic Acid 400–500mcg يومياً** لكل حامل (و **5mg يومياً** للسكري أو أدوية الصرع أو تاريخ سابق لعيب بالأنبوب العصبي NTD!)',
        duration: 'حتى الأسبوع 12 من الحمل',
        role: 'first_line',
      },
      {
        drug: '2) من الأسبوع 12–16 حتى الولادة: حديد (30–60mg عنصري) + كالسيوم (1000mg — منفصل عن الحديد بساعتين!)',
        dose: '**Ferose / Haemojet / Ferrotron** قرص يومياً + **Osteocare / Cal-Mag / Calcium 1000mg** (بفاصل **≥ ساعتين** عن الحديد!) + **Aspocid 75–150mg مساءً** لعاليات خطورة تسمم الحمل!',
        duration: 'أسبوع 12 ← الولادة والرضاعة',
        role: 'first_line',
      },
      {
        drug: '3) تحاليل وتطعيمات إلزامية بمصر + حقنة Anti-D لـ Rh Negative',
        dose: 'تحاليل: **CBC، فصيلة و Rh، بول، HBsAg، وسكر حمل OGTT بالأسبوع 24–28** · تطعيم **التيتانوس / Tdap** بالوحدة · ولـ **Rh-**: حقنة **Anti-D (Rhogam) 300mcg IM** بالأسبوع **28** وخلال 72س بعد الولادة!',
        duration: 'جدول متابعة الحمل',
        role: 'first_line',
      },
    ],
    alternatives: [
      'تُضاف جرعة Vitamin D3 (600–1000 IU يومياً) بأمان؛ وتُقاس العلامات الحيوية (الضغط + الوزن + زلال البول + حركة الجنين) في كل زيارة!',
    ],
    neverDo: [
      'ممنوع تماماً صرف مكملات Vitamin A بجرعات عالية أو Retinoids أو ACEi/ARBs أو Statins أو Doxycycline أو Fluoroquinolones للحامل!',
      'ممنوع تماماً صرف NSAIDs (Brufen / Cataflam / Voltaren) بعد الأسبوع 20–28 من الحمل (تُغلق القناة الشريانية للجنين وتُقلل السائل الأمنيوسي!).',
      'ممنوع تناول قرص الحديد مع الكالسيوم أو اللبن أو الشاي في نفس الوقت (يُلغي امتصاص الحديد!).',
    ],
    disposition: 'زيارة كل 4 أسابيع حتى الأسبوع 28 ← كل أسبوعين حتى 36 ← أسبوعياً حتى الولادة؛ تحويل عاجل لأي ضغط ≥ 140/90 أو نزيف أو نقص حركة الجنين.',
    patientAdvice: [
      'تجنّب الكبدة بكثرة بالثلث الأول (Vitamin A عالٍ)، واللحوم النيئة والألبان غير المبسترة، والاهتمام بشرب 2.5–3 لتر ماء يومياً.',
    ],
    redFlags: ['ضغط ≥ 140/90 أو صداع شديد وزغللة وتورم مفاجئ (تسمم حمل — rx-73!)', 'أي نزيف مهبلي أو نزول ماء الجنين (rx-99 / rx-100!)', 'تناقص حركة الجنين بعد الأسبوع 28 (< 10 حركات خلال ساعتين)'],
    evidenceSource: 'WHO Antenatal Care / ACOG / Egypt MOH',
  },
  {
    id: 'rx-127',
    title: 'عسر الطمث الأولي ونزيف الدورة الغزير المستقر (Primary Dysmenorrhea & Stable AUB)',
    category: 'نساء وتوليد',
    rotation: 'obgyn',
    setting: 'clinic',
    complaint: 'مغص دورة شديد في شابة بدون مرض عضوي — أو نزيف دورة غزير منتظم/غير منتظم في سيدة مستقرة (إجباري اختبار حمل β-hCG و CBC أولاً!)',
    prescription: [
      {
        drug: '1) عسر الطمث الأولي (الخط الأول المثبت عالمياً!): NSAIDs تُبدأ عند أول نقطة دم أو قبلها بيوم!',
        dose: '**Naproxen 500mg ثم 250mg كل 8س** أو **Brufen 400–600mg كل 8س** أو **Ponstan (Mefenamic Acid) 500mg كل 8س** بعد الأكل × **2–3 أيام** + قربة ماء دافئ (توقف تصنيع البروستاجلاندين — أقوى بكثير من Buscopan!)',
        duration: 'أول 2–3 أيام من الدورة فقط',
        role: 'first_line',
      },
      {
        drug: '2) نزيف الدورة الغزير المستقر (HMB / AUB — بعد سلبية β-hCG!): Kapron (Tranexamic Acid) + Mefenamic Acid',
        dose: '**Kapron 500mg (قرصان = 1g) كل 8 ساعات** خلال أيام النزيف الغزير فقط (بحد أقصى **3–5 أيام** — يخفض النزيف ~40–50%!) + **Mefenamic Acid 500mg q8h** + تعويض الحديد (rx-25)!',
        duration: 'أول 3–5 أيام من الدورة فقط',
        role: 'first_line',
        egpNote: 'تحذير قاتل: ممنوع تماماً Kapron (TXA) في أي سيدة لديها تاريخ جلطات (DVT/PE) أو تأخذ حبوب منع حمل مركبة عالية الخطورة للجلطات!',
      },
    ],
    alternatives: [
      'للتحكم طويل المدى في عسر الطمث أو النزيف الغزير: حبوب منع الحمل المركبة (COCs) أو اللولب الهرموني (Mirena LNG-IUS — الأنجح لخفض النزيف بنسبة > 80%!).',
    ],
    neverDo: [
      'ممنوع تماماً علاج أي نزيف رحمي غير منتظم قبل عمل اختبار حمل β-hCG (قد يكون إجهاضاً أو حملاً خارج الرحم — rx-99!).',
      'ممنوع تماماً إهمال أخذ عينة بطانة رحم (Endometrial Biopsy) لأي نزيف غير منتظم في سيدة عمرها ≥ 45 سنة أو أي نزيف بعد انقطاع الطمث (Postmenopausal Bleeding = استبعاد سرطان بطانة الرحم إجبارياً!).',
    ],
    disposition: 'متابعة بالعيادة مع سونار حوض و CBC و TSH؛ طوارئ فورية لو هبوط ضغط أو Hb < 7 أو نزيف يبلّل > فوطة/ساعة لعدة ساعات.',
    patientAdvice: [
      'في عسر الطمث: تناول الـ NSAID بمجرد بداية أول نقطة دم (وليس بعد اشتداد الألم لساعات) يضاعف فعاليته.',
    ],
    redFlags: ['أي نزيف مهبلي بعد سن انقطاع الطمث (تحويل نسا عاجل لاستبعاد ورم بطانة الرحم!)', 'دوخة، شحوب شديد، تسرع نبض، أو نزيف يبلّل فوطة كل ساعة', 'ألم حوض متصاعد لا يستجيب للـ NSAIDs أو ألم مع الجماع (اشتباه Endometriosis)'],
    evidenceSource: 'ACOG / NICE HMB & Dysmenorrhea',
  },
  {
    id: 'rx-128',
    title: 'تكيس المبايض وموانع الحمل الآمنة بالعيادة (PCOS & WHO MEC Contraception)',
    category: 'نساء وتوليد',
    rotation: 'obgyn',
    setting: 'clinic',
    complaint: 'تأخر دورة/شعر زائد/حب شباب (PCOS — معايير روتردام) — أو سيدة تطلب وسيلة تنظيم أسرة آمنة (تحديد موانع الإستروجين بدقة!)',
    prescription: [
      {
        drug: '1) تكيس المبايض (PCOS — غير راغبة بالحمل حالياً): خفض 5–10% من الوزن + COCs (Yasmin / Gynera) + Metformin',
        dose: '**خفض 5–10% من الوزن** (خط أول يستعيد التبويض!) + **حبوب مركبة (COCs)** لتنظيم الدورة وحماية بطانة الرحم وخفض الشعر الزائد + **Cidophage XR 500→1500mg** عند مقاومة الإنسولين/السمنة!',
        duration: 'متابعة كل 3–6 شهور',
        role: 'first_line',
        egpNote: 'للراغبة في الحمل بـ PCOS: الخط الأول العالمي الآن هو Letrozole (وليس Clomid!) تحت متابعة أخصائي النسا.',
      },
      {
        drug: '2) تنظيم الأسرة الآمن للمرضعة أو المدخنة ≥ 35س أو مريضة الضغط/الصداع النصفي بهالة: وسائل بدون إستروجين فقط!',
        dose: '**حبوب أحادية البروجستيرون (Cerazette / Microlut)** يومياً بنفس الساعة — أو **اللولب النحاسي/الهرموني (IUD)** — أو **كبسولة Implanon تحت الجلد** (آمنة 100% مع الرضاعة والضغط والجلطات!)',
        duration: 'حسب الوسيلة المختارة',
        role: 'first_line',
      },
    ],
    alternatives: [
      'للسيدة السليمة غير المرضعة (< 35 سنة، غير مدخنة، ضغط طبيعي، بدون صداع نصفي بهالة أو تاريخ جلطات): يمكن اختيار حبوب مركبة منخفضة الإستروجين (Gynera / Yasmin / Marvelon) بعد قياس الضغط إجبارياً!',
    ],
    neverDo: [
      'ممنوعات قاتلة لحبوب منع الحمل المركبة (COCs — WHO MEC Category 4): ممنوع تماماً في: (1) الصداع النصفي المصحوب بهالة بصرية (Migraine with Aura — خطر جلطة مخ!)، (2) تاريخ جلطات DVT/PE، (3) ضغط ≥ 160/100، (4) مدخنة ≥ 35 سنة، (5) أول 6 أسابيع بعد الولادة أو أثناء الرضاعة الطبيعية < 6 شهور (يُجفف اللبن ويرفع الجلطات!).',
      'ممنوع ترك سيدة PCOS بدون دورة > 3–4 شهور دون حماية بروجستيرون (خطر تضخم وسرطان بطانة الرحم!).',
    ],
    disposition: 'متابعة بالوحدة الصحية / عيادة النسا مع قياس الضغط بانتظام وفحص OGTT والدهون لمرضى PCOS.',
    patientAdvice: [
      'عند نسيان قرص واحد من الحبوب المركبة: يُؤخذ فور تذكره ويُستكمل الشريط؛ وعند نسيان قرصين أو أكثر: يُستخدم واقٍ ذكري لمدة 7 أيام.',
    ],
    redFlags: ['تورم وألم بساق واحدة أو نهجان وألم صدر على حبوب مركبة (DVT/PE — أوقفيها وطوارئ فوراً!)', 'صداع شديد جديد أو زغللة مفاجئة على الحبوب', 'انقطاع دورة مفاجئ مع ألم بطن (استبعاد حمل!)'],
    evidenceSource: 'WHO MEC / International PCOS 2023',
  },
  {
    id: 'rx-129',
    title: 'هشاشة العظام بالعيادة وطريقة Alendronate الصحيحة (Osteoporosis — AACE / NOGG)',
    category: 'نساء وتوليد',
    rotation: 'internal',
    setting: 'clinic',
    complaint: 'سيدة بعد انقطاع الطمث أو مسن بـ DEXA T-score ≤ −2.5 أو كسر هشاشة (ورك/فقرات/معصم) أو استخدام كورتيزون فموي مزمن > 3 شهور',
    prescription: [
      {
        drug: '1) الخط الأول المثبت عالمياً: Alendronate 70mg (Fosamax / Alendro / Osteonate) — قرص أسبوعياً بالطريقة الصارمة!',
        dose: '**قرص 70mg مرة واحدة أسبوعياً صباحاً على معدة فارغة تماماً بكوب ماء عادي كامل (200ml)** + **البقاء واقفاً أو جالساً مستقيماً 30–60 دقيقة قبل أي طعام أو شراب أو دواء آخر أو الاستلقاء!**',
        duration: '3–5 سنوات ثم إعادة تقييم (Drug Holiday)',
        role: 'first_line',
        egpNote: 'تحذير قاتل للمريء: تناوله بعصير أو قهوة أو الاستلقاء بعده مباشرة يُسبب قرحة وثقباً بالمريء ويُلغي امتصاصه تماماً!',
      },
      {
        drug: '2) المكمل الإلزامي المصاحب: كالسيوم (1000–1200mg/يوم من الطعام+المكمل) + فيتامين D3 (800–1000 IU/يوم)',
        dose: 'تأكّد من تصحيح مستوى **25(OH)D والكالسيوم الطبيعي قبل بدء Alendronate** + تمارين مقاومة ومشي لتحسين كثافة العظام والتوازن!',
        duration: 'مستمر',
        role: 'first_line',
      },
    ],
    alternatives: [
      'لو المريض لديه ارتجاع مريء شديد أو عدم تحمل للفموي (و eGFR ≥ 35): Zoledronic Acid 5mg IV سنوياً؛ ولو eGFR < 35: Denosumab (Prolia 60mg SC كل 6 شهور تحت إشراف مختص مع فحص الكالسيوم!).',
    ],
    neverDo: [
      'ممنوع تماماً صرف Alendronate لمريض eGFR < 35 أو لديه ضيق/تعذر ارتخاء مريء (Achalasia) أو لا يستطيع الجلوس مستقيماً 30 دقيقة أو لديه هبوط كالسيوم غير مُصحح!',
      'ممنوع نسيان الوقاية من الهشاشة لأي مريض يأخذ Prednisolone ≥ 5–7.5mg/day لمدة ≥ 3 شهور!',
    ],
    disposition: 'إعادة DEXA كل سنتين + تقييم الأسنان قبل بدء Bisphosphonates؛ مراجعة عاجلة عند أي ألم مريء أو صعوبة بلع.',
    patientAdvice: [
      'تأمين المنزل ضد السقوط (إضاءة ليلية، إزالة السجاد الزلق، مقابض بالحمام) يحمي من كسر عنق الفخذ بنفس أهمية الدواء.',
    ],
    redFlags: ['ألم شديد بالصدر أو صعوبة وألم بالبلع بعد تناول Alendronate (التهاب/قرحة مريء — أوقفه فوراً!)', 'ألم جديد ومستمر بالفخذ أو الأربية بعد سنوات من الاستخدام (Atypical Femur Fracture)', 'تورم وألم مزمن بالفك بعد خلع ضرس (ONJ)'],
    evidenceSource: 'AACE / NOGG Osteoporosis Guideline',
  },

  // --- مسالك، صدر وأنف وأذن، جهاز هضمي، وأطفال العيادة (+6 -> يكملون الـ 135!) ---
  {
    id: 'rx-130',
    title: 'التهاب البروستاتا البكتيري الحاد والتهاب البربخ (Acute Prostatitis & Epididymo-orchitis)',
    category: 'مسالك وكلى',
    rotation: 'surgery',
    setting: 'clinic',
    complaint: 'بروستاتا حادة: حرارة ورعشة وعسر بول وألم بالعجان/أسفل الظهر · بربخ: ألم وتورم تدريجي بالخصية بعد استبعاد الالتواء الحاد (rx-98!)',
    prescription: [
      {
        drug: '1) التهاب البروستاتا البكتيري الحاد (بعد مزرعة بول!): Ciprofloxacin 500mg q12h أو Levofloxacin 500mg يومياً',
        dose: '**Ciprofar 500mg كل 12 ساعة** أو **Tavanic 500mg يومياً** لمدة **2–4 أسابيع كاملة** (الفلوروكينولون أو Septrin يمتازان باختراق ممتاز لأنسجة البروستاتا!)',
        duration: '2–4 أسابيع كاملة (ممنوع 5 أيام!)',
        role: 'first_line',
      },
      {
        drug: '2) التهاب البربخ والخصية (Epididymo-orchitis — فقط بعد استبعاد Testicular Torsion rx-98!): حسب السن!',
        dose: 'عمر **< 35 سنة (اشتباه STI)**: **Cefaxone 500mg IM جرعة واحدة + Doxycycline 100mg كل 12س × 10 أيام** · عمر **≥ 35 سنة (بكتيريا أمعاء)**: **Levofloxacin (Tavanic) 500mg يومياً × 10 أيام**!',
        duration: '10 أيام كاملة',
        role: 'first_line',
      },
      {
        drug: '3) داعم: Brufen 400mg / Cetal 1g + رفع الصفن وكمادات باردة (+ Tamsulin 0.4mg لو صعوبة تبول)',
        dose: 'الراحة ورفع كيس الصفن والكمادات الباردة تخفف التورم والألم بسرعة خلال أول 48 ساعة',
        duration: '5–7 أيام',
        role: 'adjunct',
      },
    ],
    alternatives: [
      'لو المريض بحالة سمية شديدة/تسمم دم أو قيء أو احتباس بول حاد: حجز فوري + Ceftriaxone 2g IV (أو Gentamicin + Ampicillin/Ciprofloxacin IV) وقسطرة فوق العانة عند الاحتباس الشديد!',
    ],
    neverDo: [
      'ممنوع قاتل في التهاب البروستاتا الحاد: ممنوع تماماً عمل مساج للبروستاتا (Prostatic Massage) أو فحص شرجي عنيف (يدفع البكتيريا للدم ويسبب تسمم دم وصدمة إنتانية Septic Shock فوراً!).',
      'ممنوع تماماً تشخيص شاب بألم خصية مفاجئ حاد كـ "التهاب بربخ" قبل استبعاد التواء الخصية الحاد تماماً (rx-98)!',
      'ممنوع إعطاء كورس قصير 5 أيام لالتهاب البروستاتا الحاد (يؤدي لانتكاس سريع وتحوله لالتهاب مزمن!).',
    ],
    disposition: 'علاج منزلي مع مزرعة بول ومراجعة بعد 48–72 ساعة؛ حجز فوري عند تسمم دم أو احتباس بول أو اشتباه خراج بروستاتا.',
    patientAdvice: [
      'إكمال الكورس بالكامل حتى بعد زوال الحرارة، الإكثار من الماء، والامتناع عن الجماع حتى الشفاء وعلاج الزوجة في حالات < 35 سنة.',
    ],
    redFlags: ['ألم خصية مفاجئ حاد وغياب Cremasteric Reflex (التواء خصية — عمليات فوراً rx-98!)', 'احتباس بول كامل أو رعشة وهبوط ضغط (Sepsis)', 'عدم تحسن الحرارة بعد 72 ساعة (استبعاد خراج بروستاتا/خصية بالسونار)'],
    evidenceSource: 'EAU Urological Infections / CDC STI',
  },
  {
    id: 'rx-131',
    title: 'شمع الأذن المتصلب والتهاب الحنجرة وبحة الصوت (Ear Wax & Acute Laryngitis)',
    category: 'صدر وأنف وأذن',
    rotation: 'internal',
    setting: 'clinic',
    complaint: 'شمع أذن: كتمة أذن وضعف سمع بعد الاستحمام وظهور شمع ساد بالمنظار · حنجرة: بحة/اختفاء صوت بعد دور برد أو إجهاد صوتي',
    prescription: [
      {
        drug: '1) تليين شمع الأذن المتصلب (فقط لو الطبلة سليمة تماماً وليس مريض سكر أو نقص مناعة!): Remowax 5% / Wax Out / Glycerin Bicarbonate نقط',
        dose: '**3–5 نقط بالأذن المصابة مرتين يومياً لمدة 3–5 أيام** لتليين الشمع ← ثم غسيل أذن لطيف بماء فاتر (37°م) أو شفط جاف بعيادة ENT عند اللزوم!',
        duration: '3–5 أيام قبل الغسيل',
        role: 'first_line',
      },
      {
        drug: '2) التهاب الحنجرة الفيروسي الحاد وبحة الصوت: راحة صوتية تامة + ترطيب وسوائل + Cetal عند اللزوم',
        dose: '**راحة صوتية حقيقية** (تجنّب الصراخ و**تجنّب الهمس** لأنه يُجهد الأحبال الصوتية أكثر من الكلام الهادئ!) + سوائل وترطيب هواء بارد/معتدل (تجنّب البخار الساخن لخطر الحروق وضعف الدليل!) وعلاج الارتجاع إن وُجد',
        duration: '7–14 يوماً (يتعافى تلقائياً)',
        role: 'first_line',
      },
    ],
    alternatives: [
      'عند أي مريض سكري أو ناقص مناعة (حتى بدون ألم!) أو وجود ثقب بطبلة الأذن أو تاريخ جراحة أذن: تجنّب الغسيل بالماء وحوّل مباشرة لطبيب ENT للتنظيف الجاف بالشفط تحت الميكروسكوب (Microsuction)!',
    ],
    neverDo: [
      'ممنوع غسيل الأذن بالماء لأي مريض سكري أو ناقص مناعة (خطر Malignant Otitis Externa) أو عند وجود ثقب بالطبلة أو إفرازات صديدية أو تاريخ جراحة أذن أو ألم شديد!',
      'ممنوع تماماً صرف مضادات حيوية أو كورتيزون فموي روتينياً لالتهاب الحنجرة الفيروسي وبحة الصوت البسيطة، وتجنّب استنشاق البخار الساخن لخطر الحروق!',
      'ممنوع استخدام أعواد القطن (Cotton Buds) لتنظيف الأذن لأنها تدفع الشمع عميقاً على الطبلة وتجرح القناة!',
    ],
    disposition: 'علاج منزلي؛ **إحالة إلزامية لتنظير الحنجرة (Laryngoscopy) عند بحة صوت مستمرة > 4 أسابيع، أو أبكر/فوراً عند علامات الخطر** (التدخين والعمر > 40 سنة يرفعان أولوية التقييم العاجل دون تغيير قاعدة الـ 4 أسابيع).',
    patientAdvice: [
      'اشرب سوائل بكثرة، أرح صوتك بدون همس، وتجنب التدخين والأتربة أثناء التهاب الحنجرة.',
    ],
    redFlags: ['بحة صوت مستمرة > 4 أسابيع (أو أبكر مع التدخين/تاريخ مقلق — منظار حنجرة ENT!)', 'صوت صفير شهيقي (Stridor)، كتلة بالرقبة، نفث دم، أو صعوبة تنفس/بلع (تقييم عاجل فوراً!)', 'دوار عنيف أو ألم حاد أو إفراز دموي/صديدي من الأذن'],
    evidenceSource: 'AAO-HNS Cerumen & Hoarseness',
  },
  {
    id: 'rx-132',
    title: 'ضبط الربو المزمن المستقر بالعيادة (Chronic Adult Asthma — GINA 2025/2026 Track 1)',
    category: 'صدر وأنف وأذن',
    rotation: 'internal',
    setting: 'clinic',
    complaint: 'مريض ربو بالغ بمتابعة العيادة (أعراض نهارية/ليلية أو استخدام متكرر لبخاخة Ventolin) — تطبيق المسار الأول الحديث GINA 2025/2026!',
    prescription: [
      {
        drug: '1) المسار الأول المفضل عالمياً (GINA Track 1 — Steps 1–2 الخفيف): ICS-Formoterol عند اللزوم فقط!',
        dose: '**Symbicort Turbuhaler 160/4.5 (Budesonide-Formoterol)** أو **Foster 100/6 (Beclometasone-Formoterol)**: **بخة واحدة عند الحاجة** (اطلب مراجعة طبية في نفس اليوم لو احتجت **> 12 بخة/يوم** من Symbicort 160/4.5 أو **> 8 بخات/يوم** من Foster 100/6!)',
        duration: 'مستمر عند اللزوم',
        role: 'first_line',
        egpNote: 'GINA 2025–2026: حتى الربو الخفيف يأخذ ICS-Formoterol عند اللزوم، وممنوع Ventolin وحده!',
      },
      {
        drug: '2) الربو المتوسط (GINA Steps 3–4 — أعراض معظم الأيام أو استيقاظ ليلي): ICS-Formoterol يومياً + عند اللزوم (MART)',
        dose: '**Symbicort 160/4.5**: بخة (Step 3) أو بختان (Step 4) مرتين يومياً + عند اللزوم (راجع الطبيب لو > **12 بخة/يوم**) — أو **Foster 100/6 (Beclometasone-Formoterol)**: بخة مرتين يومياً + عند اللزوم (راجع الطبيب لو > **8 بخات/يوم**) + **المضمضة والبصق** (في MART يكون هو المريح ولا يُضاف Ventolin بالتوازي!)',
        duration: 'مستمر مع مراجعة كل 1–3 شهور',
        role: 'first_line',
      },
      {
        drug: '3) بديل اقتصادي (Track 2): بخاخة كورتيزون منتظمة (Flixotide / Pulmicort) + Ventolin عند اللزوم',
        dose: 'مع البخاخات المضغوطة (MDI) استخدم **Spacer** لتحسين وصول الدواء للرئة وتقليل ترسّبه بالفم (الفائدة تعتمد على الجهاز والتقنية)؛ و**Montelukast (Singulair 10mg مساءً)** خيار مساعد فقط بعد فحص البدائل (**تحذير FDA: راقب الأعراض النفسية والسلوكية واضطرابات النوم** — وليس بديلاً مساوياً لبخاخ الكورتيزون الأنفي في حساسية الأنف!)',
        duration: 'مستمر',
        role: 'alternative',
      },
    ],
    alternatives: [
      'في كل زيارة بالعيادة افحص 3 أشياء قبل رفع الجرعة: (1) طريقة استخدام البخاخة أمامك عملياً، (2) الالتزام اليومي، (3) علاج حساسية الأنف (rx-07) والارتجاع (rx-09) وإبعاد التدخين!',
    ],
    neverDo: [
      'ممنوع تماماً طبقاً لـ GINA 2025–2026 علاج أي مريض ربو بالغ ببخاخة Ventolin / Farcolin (SABA) وحدها بدون كورتيزون مستنشق ICS (استخدام ≥ 3 بخاخات SABA بالسنة علامة خطر نوبة قاتلة!).',
      'عند استخدام نظام MART (ICS-Formoterol) لا تُضف SABA (Ventolin) تلقائياً كخطة إنقاذ موازية؛ وممنوع صرف LABA وحدها بدون ICS في الربو!',
      'تجنّب حاصرات بيتا غير الانتقائية (Inderal / Propranolol) و NSAIDs في مرضى حساسية الأسبرين (AERD).',
    ],
    disposition: 'متابعة بالعيادة بعد 1–3 شهور مع تسليم المريض خطة مكتوبة (Asthma Action Plan) وفحص التقنية والالتزام قبل أي تصعيد؛ تحويل صدر للربو الشديد غير المنضبط (Step 5 / Biologics).',
    patientAdvice: [
      'المضمضة بالماء والبصق بعد كل استخدام لبخاخة الكورتيزون تمنع بحة الصوت وفطريات الفم؛ واحتفظ ببخاخة المريح المعتمدة في خطتك (ICS-Formoterol في MART، أو SABA فقط في Track 2) معك دائماً.',
    ],
    redFlags: ['تجاوز > 12 بخة/يوم من Symbicort 160/4.5 أو > 8 بخات/يوم من Foster 100/6 (مراجعة طبية فورية في نفس اليوم!)', 'استخدام بخاخة الإنقاذ > مرتين أسبوعياً أو استهلاك ≥ 3 عبوات SABA بالسنة', 'نوبة نهجان حادة وتقطع كلام (طوارئ — rx-109!)'],
    evidenceSource: 'GINA 2025 / 2026 Global Asthma Strategy',
  },
  {
    id: 'rx-133',
    title: 'الكبد الدهني ومريض التليف المستقر بالعيادة (MASLD / Fatty Liver & Cirrhosis)',
    category: 'جهاز هضمي وكبد',
    rotation: 'internal',
    setting: 'clinic',
    complaint: 'سونار يظهر دهوناً على الكبد (MASLD — الأكثر شيوعاً بمصر!) أو مريض تليف كبدي متكافئ بمتابعة العيادة — العلاج الحقيقي والمتابعة الوقائية',
    prescription: [
      {
        drug: '1) الكبد الدهني (MASLD): العلاج الأول المثبت عالمياً هو خفض 7–10% من الوزن + ضبط السكري والدهون!',
        dose: 'خفض **5% من الوزن** يقلل الدهون و **7–10%** يُحسّن الالتهاب والتليف (MASH)! + رياضة **150 دقيقة/أسبوع** + قهوة سوداء بدون سكر (2–3 أكواب مفيدة للكبد!) + **حساب FIB-4 Score** لتقييم التليف!',
        duration: 'نمط حياة مستمر',
        role: 'first_line',
        egpNote: 'معلومة أمينة للمريض: أقراص Silymarin / Legalon ("حماية الكبد") تأثيرها محدود جداً ولا تُغني إطلاقاً عن خفض الوزن!',
      },
      {
        drug: '2) في الكبد الدهني مع سكري أو ارتفاع دهون: Statins آمنة ومهمة + أدوية السكري المفيدة للكبد (SGLT2i / GLP-1 / Pioglitazone)',
        dose: '**Statins (Ator / Crestor)** آمنة تماماً في الكبد الدهني ما دامت الإنزيمات **< 3 أضعاف الطبيعي** (لأن سبب الوفاة الأول لمرضى الكبد الدهني هو أمراض القلب!) + **Vitamin E 800 IU/day** فقط لـ MASH المثبت في غير السكريين',
        duration: 'مستمر مع متابعة ALT/AST',
        role: 'first_line',
      },
      {
        drug: '3) جدول متابعة مريض التليف الكبدي المستقر الإلزامي بمصر (يُنقذ حياته من الأورام والنزيف!)',
        dose: '**سونار بطن + AFP كل 6 شهور إجبارياً** (الكشف المبكر لسرطان الكبد HCC!) + **منظار علوي للدوالي** (و Carvedilol للوقاية عند وجود دوالي/ارتفاع ضغط بابي!) + تطعيم **التهاب الكبد A و B**!',
        duration: 'كل 6 شهور مدى الحياة',
        role: 'first_line',
      },
    ],
    alternatives: [
      'استبعد دائماً في أي مريض إنزيمات كبد مرتفعة بمصر: فيروسات الكبد (HBsAg & HCV Ab — ومبادرة 100 مليون صحة!) والأدوية والأعشاب المجهولة.',
    ],
    neverDo: [
      'ممنوع تماماً صرف NSAIDs (Cataflam / Voltaren / Ketolac) أو المهدئات أو الأعشاب المجهولة لمريض التليف الكبدي (تُفجّر نزيف الدوالي والفشل الكلوي والغيبوبة الكبدية!).',
      'لا تمنع Statins عن مريض كبد دهني يحتاجها لقلبه لمجرد ارتفاع بسيط في ALT (< 3× الطبيعي)!',
    ],
    disposition: 'متابعة بالعيادة كل 6 شهور (FIB-4 / سونار + AFP للتليف)؛ تحويل كبد إذا كان FIB-4 > 2.67 أو ظهرت بؤرة بالسونار أو استسقاء.',
    patientAdvice: [
      'امتنع تماماً عن المشروبات الغازية والعصائر المحلاة (الفركتوز هو الوقود الأول لدهون الكبد!)، والتزم بالمتابعة الدورية كل 6 شهور لمرضى التليف.',
    ],
    redFlags: ['ظهور صفراء أو استسقاء بالبطن أو تورم ساقين (تحوّل لتليف غير متكافئ)', 'قيء دموي أو براز أسود Melena (طوارئ — rx-50!)', 'اضطراب نوم أو تشوش وعي (غيبوبة كبدية — rx-16!)'],
    evidenceSource: 'EASL-EASD-EASO 2024 MASLD / AASLD',
  },
  {
    id: 'rx-134',
    title: 'الإمساك المزمن عند الأطفال والتبول اللاإرادي (Pediatric Constipation & Enuresis)',
    category: 'أطفال وحديثي الولادة',
    rotation: 'pediatrics',
    setting: 'clinic',
    complaint: 'طفل ببراز صلب مؤلم ≤ مرتين أسبوعياً مع خوف من الحمام أو تسريب براز — أو تبول ليلي لاإرادي بعمر ≥ 5 سنوات (بعد تحليل بول و RBS!)',
    prescription: [
      {
        drug: '1) الإمساك الوظيفي بالأطفال (الخط الأول العالمي — NASPGHAN): PEG 3350 (Macrogol) أو Lactulose (Sedalac)',
        dose: '**PEG 3350 (Movicol Junior / Macrogol): 0.4–0.8 g/kg/day** (لتفريغ التكتل أول 3–6 أيام: 1–1.5 g/kg/day) · البديل المتوفر بكل صيدلية بمصر: **Lactulose (Sedalac) 1–2 ml/kg/day** (مقسمة 1–2 جرعة) لمدة **2–3 شهور على الأقل** (وليس أسبوعاً واحداً!)',
        duration: '2–3 شهور ثم تخفيض تدريجي جداً',
        role: 'first_line',
        egpNote: 'التدريب السلوكي: جلوس الطفل على الحمام 5–10 دقائق بعد كل وجبة بقدمين مسنودتين على كرسي صغير، بدون توبيخ!',
      },
      {
        drug: '2) التبول اللاإرادي الليلي الأولي (≥ 5 سنوات — بعد سلبية البول والسكر والإمساك!): العلاج السلوكي وجرس البلل',
        dose: 'منع العقاب والتأنيب نهائياً + تنظيم السوائل (شرب معظم الماء نهاراً وتقليله قبل النوم بساعتين وتفريغ المثانة قبل النوم) + **جرس البلل (Enuresis Alarm)** هو الأنجح على المدى الطويل!',
        duration: '3–6 شهور',
        role: 'first_line',
      },
      {
        drug: '3) الدواء المعتمد للتبول اللاإرادي الليلي (≥ 6 سنوات — خاصة للمعسكرات أو فشل السلوكي): Minirin (Desmopressin)',
        dose: '**Minirin 0.2mg** قرص قبل النوم بساعة (يمكن رفعه لـ 0.4mg) **مع منع شرب السوائل من قبل الجرعة بساعة وحتى 8 ساعات صباحاً** (لمنع هبوط الصوديوم والتشنجات!)',
        duration: '3 شهور ثم أسبوع إيقاف للتقييم',
        role: 'alternative',
      },
    ],
    alternatives: [
      'علاج الإمساك الخفي وحده يُشفي نسبة كبيرة من حالات التبول اللاإرادي بالأطفال لأن المستقيم الممتلئ يضغط على المثانة!',
    ],
    neverDo: [
      'ممنوع تماماً إيقاف ملين الإمساك للطفل بعد أسبوع واحد بمجرد أن يلين البراز (يرتد الإمساك فوراً خلال أيام — يحتاج 2–3 شهور حتى ينكمش المستقيم المتمدد وينسى الطفل خوف الألم!).',
      'ممنوع تماماً شرب الماء بكثرة مع أقراص Minirin (Desmopressin) مساءً (خطر هبوط صوديوم وتشنجات Hyponatremic Seizures!).',
      'ممنوع تجاهل تأخر خروج أول براز للمولود > 48 ساعة أو إمساك بدأ في أول شهر (اشتباه Hirschsprung Disease — تحويل جراحة أطفال!).',
    ],
    disposition: 'متابعة بالعيادة كل 4 أسابيع؛ تحويل جراحة أطفال أو كلى أطفال لأي علامة خطر عضوية أو سلس بولي نهاري.',
    patientAdvice: [
      'الطفل لا يتعمد التبول الليلي أو حبس البراز — التشجيع بجدول النجوم والهدوء يُسرّع الشفاء أكثر من أي عقاب.',
    ],
    redFlags: ['تأخر خروج العقي (Meconium) > 48س بالولادة أو انتفاخ بطن شديد وفشل نمو (Hirschsprung)', 'تبول لاإرادي جديد بعد جفاف > 6 شهور مع عطش شديد وتبول نهاري (استبعد السكري DKA و UTI فوراً!)', 'ضعف بالساقين أو شامة/خصلة شعر بأسفل الظهر (Spinal Dysraphism)'],
    evidenceSource: 'NASPGHAN Constipation / ICCS Enuresis',
  },
  {
    id: 'rx-135',
    title: 'تطعيمات الأطفال بمصر والتعامل مع السخونية والتغذية التكميلية (Egypt MOH & Weaning)',
    category: 'أطفال وحديثي الولادة',
    rotation: 'pediatrics',
    setting: 'clinic',
    complaint: 'دليل طبيب الوحدة الصحية والعيادة لجدول تطعيمات وزارة الصحة المصرية، موانع التطعيم الحقيقية مقابل الوهمية، والتغذية في أول سنتين',
    prescription: [
      {
        drug: '1) جدول التطعيمات الإجبارية بمصر (وزارة الصحة) + أهم التطعيمات الإضافية',
        dose: '**الولادة**: كبدي B + شلل صفري + الدرن (BCG) · **2، 4، 6 شهور**: خماسي (DPT+Hib+HepB) + شلل فموي + سولك حقن · **9 شهور**: شلل + فيتامين A · **12 و 18 شهراً**: MMR + منشط خماسي/شلل! (الإضافية المهمة: **الروتا** قبل 15 أسبوعاً، **المكورات الرئوية PCV**، **الجديري** عند سنة)',
        duration: 'جدول من الولادة حتى 18 شهراً',
        role: 'first_line',
      },
      {
        drug: '2) التعامل الصحيح مع السخونية أو ألم مكان الحقنة بعد التطعيم: Cetal فقط عند اللزوم + كمادات باردة',
        dose: '**Cetal (Paracetamol) 15 mg/kg/dose كل 6س فقط لو ارتفعت الحرارة أو بكى من الألم** (وليس قبل التطعيم وقائياً لأنه قد يضعف استجابة الأجسام المضادة قليلاً!) + كمادة باردة بمكان الحقنة!',
        duration: '24–48 ساعة بعد التطعيم',
        role: 'adjunct',
      },
      {
        drug: '3) التغذية التكميلية المثالية (أول سنتين): رضاعة طبيعية حصرية 6 شهور ← إدخال الطعام عند 6 شهور',
        dose: 'ابدأ عند **6 شهور** بأطعمة غنية بالحديد (صفار بيض، عدس، كبدة/لحم مهروس، شوفان، خضار وفواكه مهروسة) + **Vidrop (4 نقط < سنة · 6 نقط ≥ سنة)**!',
        duration: 'أول سنتين',
        role: 'first_line',
      },
    ],
    alternatives: [
      'تأكّد من الموانع الوهمية (لا تؤجّل التطعيم بسببها!): الرشح البسيط بدون حرارة عالية، الإسهال الخفيف، تناول مضاد حيوي، الوزن القليل أو الخداج المستقر (يُطعّم حسب السن الزمني ما عدا HepB لو < 2 كجم)!',
    ],
    neverDo: [
      'ممنوع تماماً إعطاء العسل الأبيض لأي رضيع أقل من عمر سنة كاملة (خطر تسمم الوشيقية Infant Botulism القاتل!).',
      'ممنوع تماماً إعطاء اللبن البقري أو الجاموسي كشراب أساسي قبل عمر سنة كاملة (يسبب نزيفاً مجهرياً بالأمعاء وأنيميا نقص حديد شديدة!).',
      'ممنوع تماماً إعطاء التطعيمات الحية (BCG / شلل فموي OPV / MMR / روتا / جديري) لطفل لديه نقص مناعة شديد أو يعالج بكيماوي أو كورتيزون عالي الجرعة!',
    ],
    disposition: 'متابعة النمو ومنحنيات الوزن والطول ومحيط الرأس في كل زيارة تطعيم بالوحدة الصحية.',
    patientAdvice: [
      'أبقي الطفل تحت الملاحظة 15 دقيقة بعد التطعيم؛ والاحمرار والتورم البسيط مكان الحقنة أو سخونية خفيفة أول 48 ساعة أمر طبيعي ومؤشر على استجابة المناعة.',
    ],
    redFlags: ['رد فعل تحسسي شديد (تورم شفاه أو ضيق نفس — Anaphylaxis rx-35!)', 'بكاء مستمر حاد > 3 ساعات أو تشنجات أو خمول شديد بعد التطعيم', 'تورم صديدي شديد متسع بإبط الطفل بعد BCG أو انكماش بمنحنى الوزن'],
    evidenceSource: 'Egypt MOH / WHO EPI / AAP Nutrition',
  },

  // =========================================================================
  // PART 6: FINAL 15 HIGH-YIELD CLINIC & ER PROTOCOLS TO COMPLETE 150 (rx-136 .. rx-150)
  // =========================================================================

  // --- 9 Essential Clinic / Primary Care Protocols (rx-136 .. rx-144) ---
  {
    id: 'rx-136',
    title: 'ضبط سيولة Marevan وارتفاع INR وعكس السيولة (Warfarin High INR & Reversal)',
    category: 'باطنة وقلب وغدد',
    rotation: 'internal',
    setting: 'both',
    complaint: 'مريض صمام قلب ميكانيكي أو AF على Marevan (Warfarin) أتى بـ INR مرتفع > 4.5 (بدون نزيف مقابل نزيف خطير!)',
    prescription: [
      {
        drug: '1) INR من 4.5 إلى 10 بدون أي نزيف: إيقاف 1–2 جرعة Marevan + إعادة INR بعد 24–48 ساعة',
        dose: 'لا يُعطى Vitamin K روتينياً هنا (فقط **1–2.5mg فموياً** لو خطر النزيف مرتفع جداً!) + استئناف Marevan بجرعة مخفضة 10–20% والبحث عن الدواء المتداخل (مضادات حيوية/Flagyl/NSAIDs)!',
        duration: 'متابعة خلال 24–48س',
        role: 'first_line',
      },
      {
        drug: '2) INR > 10 بدون نزيف: إيقاف Marevan + Konakion MM (Vitamin K1) 2.5–5mg فموياً!',
        dose: 'بمصر: اسحب **0.25–0.5 سم من أمبول Konakion 10mg/1ml وأعطِه فموياً** (الشرب الفموي لـ Vitamin K1 فعّال وآمن جداً!) + أعد فحص INR بعد 24 ساعة',
        duration: 'جرعة واحدة + متابعة 24س',
        role: 'first_line',
      },
      {
        drug: '3) نزيف خطير/داخلي/مخي مع أي INR مرتفع: 4-Factor PCC (أو FFP 15 ml/kg) + Konakion 10mg IV ببطء!',
        dose: '**4-Factor PCC** (أو **FFP 15 ml/kg** المتاح بمستشفيات مصر — حوالي 4 أكياس للبالغ!) + **Vitamin K1 (Konakion) 10mg بالتنقيط البطيء في 50ml Saline خلال 30 دقيقة** + وقف Marevan وحجز فوري!',
        duration: 'طوارئ عكس فوري STAT',
        role: 'er_stat',
      },
    ],
    alternatives: [
      'تذكّر الهدف الطبيعي لـ INR: للـ AF و DVT/PE = 2.0–3.0 · لصمام ميترالي ميكانيكي = 2.5–3.5؛ واسأل دائماً عن المضادات الحيوية الجديدة (Flagyl / Cipro / Klacid / Fluconazole ترفع INR بجنون!).',
    ],
    neverDo: [
      'ممنوع تماماً حقن Vitamin K (Konakion) عضلياً لمريض على سيولة (يسبب نزيفاً وتجمعاً دموياً ضخماً بالعضلة!) وممنوع حقنه IV Push سريعاً (يسبب تفاعلاً صدمياً Anaphylactoid!).',
      'ممنوع تماماً إعطاء 10mg Vitamin K لمريض صمام ميكانيكي بدون نزيف (يُهبط INR فجأة ويجلّط الصمام ويجعل المريض مقاوماً للـ Marevan أسبوعين!).',
    ],
    disposition: 'بدون نزيف: متابعة دقيقة بالعيادة خلال 24–48س؛ مع أي نزيف داخلي أو Hb هابط أو صداع مفاجئ (اشتباه ICH): حجز فوري وطوارئ!',
    patientAdvice: [
      'ثبّت كمية الخضروات الورقية الخضراء يومياً (سبانخ/ملوخية/جرجير) بدلاً من منعها تماماً، ولا تأخذ أي مضاد حيوي أو مسكن قبل إبلاغ طبيبك أنك تتناول Marevan.',
    ],
    redFlags: ['صداع مفاجئ أو تلعثم أو ضعف طرف (نزيف مخي — CT Brain وعكس فوري!)', 'قيء دموي أو براز أسود Melena أو بول دموي غزير', 'تسرع نبض وهبوط ضغط أو هبوط Hb'],
    evidenceSource: 'CHEST / ASH Anticoagulation Guidelines',
  },
  {
    id: 'rx-137',
    title: 'فرط نشاط الغدة الدرقية المزمن بالعيادة (Hyperthyroidism & Graves\' Disease)',
    category: 'باطنة وقلب وغدد',
    rotation: 'internal',
    setting: 'clinic',
    complaint: 'خفقان، فقدان وزن رغم الشهية، عرق وحرارة، رعشة باليدين، جحوظ عينين (Graves\') مع TSH مكبوت وارتفاع FT4 / FT3',
    prescription: [
      {
        drug: '1) الخط الأول بالعيادة (غير حامل): Neomercazole / Carbimazole 5mg (أو Methimazole)',
        dose: '**15–30mg/يوم** (3–6 أقراص مقسمة أو مرة واحدة حسب ارتفاع FT4) ← ثم تخفيض تدريجي لجرعة صيانة **5–10mg/يوم** بناءً على **إعادة FT4/FT3 كل 4–6 أسابيع** (TSH يتأخر 2–3 شهور فلا تضبط الجرعة عليه وحده!)',
        duration: '12–18 شهراً لـ Graves\'',
        role: 'first_line',
      },
      {
        drug: '2) تهدئة الخفقان والرعشة (إلى أن يعمل دواء الغدة): Inderal (Propranolol) 10–40mg',
        dose: '**20–40mg كل 8 ساعات** (يخفف الخفقان والتوتر خلال ساعات؛ وتجنبه في مرضى الربو الشعبي واستبدله بـ Concor/Metoprolol بحذر!)',
        duration: 'أول 4–8 أسابيع حتى اعتدال FT4',
        role: 'adjunct',
      },
      {
        drug: '3) في الحامل (قاعدة الثلث القاتلة!): PTU بالثلث الأول فقط ← ثم التحويل لـ Carbimazole بالثلث الثاني والثالث!',
        dose: '**الثلث الأول (حتى أسبوع 16): PTU فقط** (لأن Carbimazole يسبب تشوهات خلقية بالثلث الأول!) ← **الثلث الثاني والثالث: حوّل لـ Carbimazole** بأقل جرعة تُبقي FT4 عند الحد الأعلى للطبيعي!',
        duration: 'بمتابعة غدد ونسا',
        role: 'alternative',
      },
    ],
    alternatives: [
      'الخيارات النهائية لمرض Graves\' أو العقدة السامة بعد استقرار FT4: اليود المشع (RAI — ممنوع في الحمل وجحوظ العين الشديد!) أو الجراحة (Thyroidectomy).',
    ],
    neverDo: [
      'تحذير قاتل يجب كتابته بخط كبير للمريض (Agranulocytosis): أوقف Carbimazole / PTU فوراً واعمل CBC عاجل في نفس اليوم لو ظهرت سخونية أو التهاب حلق أو قرح فم (نقص كرات دم بيضاء قاتل!).',
      'ممنوع تماماً إعطاء Carbimazole بالثلث الأول من الحمل (استخدم PTU)، وممنوع اليود المشع لأي حامل أو مرضعة!',
    ],
    disposition: 'متابعة بالعيادة كل 4–6 أسابيع مع FT4 و CBC/LFT عند اللزوم؛ طوارئ فورية عند علامات العاصفة الدرقية (rx-85).',
    patientAdvice: [
      'أوقف التدخين تماماً (التدخين يضاعف جحوظ العين بمرض Graves\' ويفشل علاجه!)، ولا تتجاهل أبداً أي التهاب حلق أو سخونية أثناء تناول الدواء.',
    ],
    redFlags: ['سخونية مفاجئة مع التهاب حلق شديد أو قرح فم (Agranulocytosis — أوقف الدواء و CBC فوري!)', 'اصفرار العينين وبول داكن (تسمم كبدي خاصة مع PTU)', 'حرارة > 39°م ونبض > 140 وهذيان (عاصفة درقية — rx-85!)'],
    evidenceSource: 'ATA / ETA Hyperthyroidism Guidelines',
  },
  {
    id: 'rx-138',
    title: 'السكري الحملي بالعيادة ومتابعة ما بعد الولادة (Gestational Diabetes — GDM)',
    category: 'نساء وتوليد',
    rotation: 'obgyn',
    setting: 'clinic',
    complaint: 'حامل ثَبُت لديها سكري حمل بـ 75g OGTT بالأسبوع 24–28 (صائم ≥ 92 · ساعة ≥ 180 · ساعتين ≥ 153) — حماية الأم والجنين من العملقة وهبوط السكر!',
    prescription: [
      {
        drug: '1) الخط الأول (يضبط 70–85% من الحالات!): التغذية الطبية + المشي 30 د/يوم + قياس منزلي 4 مرات/يوم',
        dose: 'الأهداف الصارمة للحامل: صائم **< 95 mg/dL** · بعد الأكل بساعة **< 140 mg/dL** · بعد الأكل بساعتين **< 120 mg/dL**!',
        duration: 'طوال الحمل',
        role: 'first_line',
      },
      {
        drug: '2) الخط الدوائي الأول المفضل عالمياً (عند فشل التغذية بعد 1–2 أسبوع): الإنسولين تحت الجلد (لا يعبر المشيمة!)',
        dose: 'قاعدي (**NPH / Detemir / Glargine**) لضبط الصائم + سريع (**Actrapid / NovoRapid**) قبل الوجبات لضبط ما بعد الأكل (تُضبط الجرعة أسبوعياً حسب القياسات!)',
        duration: 'حتى الولادة ثم يُوقف غالباً',
        role: 'first_line',
        egpNote: 'الإنسولين هو الخيار الأضمن والأكثر أماناً للجنين وفق ADA و ACOG لأنه لا يعبر المشيمة إطلاقاً!',
      },
      {
        drug: '3) بديل ثانوي فقط (عند رفض الإنسولين أو عدم إمكانيته): Cidophage / Glucophage (Metformin)',
        dose: '**500–2000mg/يوم** مع إعلام الأم أنه يعبر المشيمة (تجنّبه في تسمم الحمل أو ضعف نمو الجنين IUGR!) — **وممنوع Glibenclamide / Amaryl كخط أول!**',
        duration: 'تحت متابعة لصيقة',
        role: 'alternative',
      },
    ],
    alternatives: [
      'إلزامي بعد الولادة: عمل 75g OGTT بعد الولادة بـ 6–12 أسبوعاً (لأن ~50% من سيدات GDM معرضات للإصابة بالسكري النوع الثاني خلال 10 سنوات!) ثم فحص كل 1–3 سنوات.',
    ],
    neverDo: [
      'ممنوع تماماً استخدام SGLT2i (Jardiance/Forxiga) أو GLP-1 أو DPP-4i أو Statins أو ACEi/ARBs أثناء الحمل!',
      'ممنوع إهمال متابعة حجم الجنين (Macrosomia) والماء حوله بالسونار، أو نسيان فحص سكر المولود فور الولادة لخطر هبوط سكر الوليد!',
    ],
    disposition: 'متابعة أسبوعية/نصف شهرية بعيادة الحمل الخطر؛ تحريض ولادة غالباً بالأسبوع 39 للمضبوطات على إنسولين.',
    patientAdvice: [
      'تقسيم الوجبات إلى 3 وجبات صغيرة + 2–3 سناكس مع استبدال العيش الأبيض والحلويات بالحبوب الكاملة والبروتين؛ والرضاعة الطبيعية بعد الولادة تخفض خطر السكري الدائم بشدة!',
    ],
    redFlags: ['قراءات متكررة > 200 أو ظهور أسيتون بالبول (اشتباه DKA بالحمل — طوارئ فورية!)', 'نقص حركة الجنين أو ارتفاع ضغط ≥ 140/90', 'هبوط سكر متكرر < 60 مع الإنسولين'],
    evidenceSource: 'ADA 2025 / ACOG Gestational Diabetes',
  },
  {
    id: 'rx-139',
    title: 'قرح الفم وهربس الشفاه وخراج الأسنان الحاد (Aphthous, Herpes Labialis & Dental Abscess)',
    category: 'صدر وأنف وأذن',
    rotation: 'internal',
    setting: 'both',
    complaint: 'أشهر 3 شكاوى فموية بالعيادة والاستقبال: قرحة فم مؤلمة، حويصلات متجمعة على الشفة، أو ألم ضرس حاد مع تورّم خد/لثة',
    prescription: [
      {
        drug: '1) قرح الفم البسيطة (Aphthous Ulcers): دهان موضعي Kenalog in Orabase (Triamcinolone) أو Oracure / Jogel',
        dose: 'دهان **3–4 مرات يومياً بعد الأكل وقبل النوم** + مضمضة ماء دافئ بملح (وإذا كانت متكررة بشدة افحص **CBC، Ferritin، B12، Folate** واستبعد مرض بهجت!)',
        duration: '5–7 أيام',
        role: 'first_line',
      },
      {
        drug: '2) هربس الشفاه المتكرر (Herpes Labialis — خلال أول 24–48 ساعة فقط!): Valtrex (Valacyclovir) أو Acyclovir',
        dose: '**Valacyclovir 2g كل 12 ساعة ليوم واحد فقط** (مع **تعديل الجرعة إلزامياً في قصور الكلى وكبار السن** لتجنّب السمّية العصبية/الكلوية!) — أو **Acyclovir 400mg خمس مرات يومياً × 5 أيام** (الكريم الموضعي فائدته ضعيفة جداً مقارنة بالفموي!)',
        duration: 'يوم واحد (Valacyclovir) أو 5 أيام',
        role: 'first_line',
      },
      {
        drug: '3) خراج الأسنان الحاد (Dental Abscess): التصريف/علاج السن هو الأساس — المضاد فقط مع انتشار العدوى أو أعراض جهازية أو تعذّر التدخل الفوري!',
        dose: '**الخط الأول: Amoxicillin (E-Mox 500mg) كل 8 ساعات × 5 أيام**؛ وعند فشل الاستجابة أو التورم المنتشر: **أضف Metronidazole (Flagyl 500mg q8h) إلى Amoxicillin** أو **حوّل إلى Augmentin 875/125mg (1g) كل 12 ساعة** (لا تجمع Augmentin + Flagyl روتينياً لتكرار تغطية اللاهوائيات!) + مسكن **Paracetamol و/أو Brufen** فقط بعد فحص الكلى والقرحة والحمل ومضادات التخثر وضبط حد الكبد!',
        duration: '5 أيام + طبيب أسنان فوراً',
        role: 'first_line',
      },
    ],
    alternatives: [
      'حساسية بنسلين في خراج الأسنان (ADA 2019): غير شديدة ← Cephalexin 500mg q6h؛ شديدة ← Azithromycin 500mg يوم 1 ثم 250mg × 4 أيام — وتجنّب Clindamycin روتينياً متى وُجد بديل آمن بسبب خطر C. difficile!',
      'ألم الضرس البسيط بدون تورّم منتشر أو سخونية لا يحتاج مضاداً حيوياً — مسكن ملائم (بعد فحص موانع NSAIDs والكبد) وتحويل لطبيب الأسنان للعلاج الجذري!',
    ],
    neverDo: [
      'الممنوع القاتل بالاستقبال (Ludwig\'s Angina!): ممنوع تماماً صرف مريض خراج ضرس للبيت إذا وجد تورّم وصلابة تحت الفك/أرضية الفم أو ارتفاع باللسان أو صعوبة بلع/نفس أو Trismus ← تأمين مجرى الهواء وحجز عاجل ومضاد وريدي فوراً!',
      'ممنوع جمع Augmentin + Metronidazole روتينياً في خراج الأسنان البسيط (تغطية مكررة)، وتجنّب Clindamycin روتينياً متى وُجد بديل آمن (خطر C. difficile)!',
      'ممنوع تماماً صرف مضاد حيوي لالتهاب/قرحة فموية فيروسية أو مناعية!',
    ],
    disposition: 'تحويل طبيب أسنان لتصريف الخراج وعلاج السن؛ طوارئ فورية وتأمين مجرى الهواء واستدعاء ENT/تخدير عند أي علامة Ludwig\'s Angina.',
    patientAdvice: [
      'تجنّب الأطعمة الحارة والحمضية مع قرح الفم، ولا تلمس أو تقبّل رضيعاً أثناء وجود هربس شفاه نشط (خطر قاتل للمواليد!).',
    ],
    redFlags: ['تورّم وصلابة تحت الذقن وأرضية الفم مع رفع اللسان أو سيلان لعاب أو بحة/نهجان (Ludwig\'s Angina — تأمين مجرى هواء وحجز فوري!)', 'صعوبة شديدة في فتح الفم (Trismus) أو امتداد التورم حول العين', 'قرحة فم غير مؤلمة صلبة لا تلتئم > 3 أسابيع في مدخن (استبعاد سرطان الفم!)'],
    evidenceSource: 'ADA 2019 Dental Infections / NICE CKS',
  },
  {
    id: 'rx-140',
    title: 'التهاب المسالك البولية في الرجال وأصحاب القسطرة (Male UTI & CAUTI — IDSA / EAU)',
    category: 'مسالك وكلى',
    rotation: 'internal',
    setting: 'clinic',
    complaint: 'حرقان وتكرار بول ± حرارة في رجل (يُعامل دائماً كـ Complicated UTI!) — أو سخونية/رعشة في مريض مركّب قسطرة بولية',
    prescription: [
      {
        drug: '1) التهاب المسالك في الرجال (إجباري مزرعة بول قبل المضاد!): Ciprofar 500mg q12h أو Tavanic 500–750mg يومياً',
        dose: '**Ciprofloxacin 500mg كل 12 ساعة** أو **Levofloxacin 500–750mg يومياً** (أو **Septrin DS** حسب المزرعة) لمدة **7–14 يوماً** (تجنّب Nitrofurantoin/Fosfomycin مع أي حرارة أو اشتباه بروستاتا!)',
        duration: '7–14 يوماً',
        role: 'first_line',
      },
      {
        drug: '2) عدوى القسطرة البولية العرضية فقط (CAUTI): استبدل القسطرة أولاً ← اسحب مزرعة من الجديدة ← ابدأ المضاد!',
        dose: 'تغيير القسطرة يزيل الـ **Biofilm** البكتيري! ثم مضاد حسب الشدة (خفيف: **Levofloxacin 750mg** أو **Augmentin**؛ شديد/حجز: **Cefaxone 2g IV** أو **Tazocin / Meropenem**) لمدة **7 أيام** (أو 10–14 مع تأخر الاستجابة)',
        duration: '7–14 يوماً',
        role: 'first_line',
      },
    ],
    alternatives: [
      'أهم إجراء وقائي من CAUTI في المستشفيات والعيادات هو إزالة القسطرة البولية في أول لحظة تنتفي فيها ضرورتها الطبية!',
    ],
    neverDo: [
      'ممنوع تماماً صرف مضادات حيوية لمجرد وجود صديد أو بكتيريا أو رائحة كريهة في البول بدون أعراض (Asymptomatic Bacteriuria) في مريض مركّب قسطرة بولية مزمنة أو مسن سليم (يصنع بكتيريا مقاومة قاتلة ولا يفيد المريض أبداً!).',
      'ممنوع سحب مزرعة البول من كيس جمع البول أو من قسطرة قديمة مرّ عليها > أسبوعين (تعطي نتائج مضللة من الـ Biofilm!).',
      'ممنوع كورس قصير 3 أيام لالتهاب المسالك في الرجال!',
    ],
    disposition: 'تقييم البروستاتا وسونار المسالك والبقية البولية (PVR) لأي عدوى مسالك متكررة بالرجال؛ حجز فوري عند سخونية عالية أو تسمم دم.',
    patientAdvice: [
      'في أصحاب القسطرة الدائمة: إبقاء كيس البول دائماً أسفل مستوى المثانة وعدم فتح الوصلة المغلقة، وتغيير القسطرة السيليكون بانتظام.',
    ],
    redFlags: ['رعشة وسخونية > 38.5°م وهبوط ضغط (Urosepsis — حجز IV فوري!)', 'احتباس بول كامل أو ألم شديد بالخاصرة', 'دم غزير بالبول بدون ألم في رجل > 50 سنة (تقييم مسالك ومنظار مثانة)'],
    evidenceSource: 'IDSA CAUTI / EAU Urological Infections',
  },
  {
    id: 'rx-141',
    title: 'آلام الكتف ومرفق التنس وألم الرقبة (Rotator Cuff, Tennis Elbow & Cervicalgia)',
    category: 'جراحة وعظام وجلدية',
    rotation: 'internal',
    setting: 'clinic',
    complaint: 'ألم كتف عند رفع الذراع أو النوم عليه (Rotator Cuff / Frozen Shoulder)، ألم خارج الكوع (مرفق التنس)، أو شد رقبة يمتد للذراع',
    prescription: [
      {
        drug: '1) الخط الأول الآمن: علاج طبيعي موجه + Voltaren / Olfen Gel موضعي + كورس قصير NSAID عند النوبة',
        dose: '**Diclofenac Gel** 3–4 مرات يومياً + **Naproxen 500mg q12h** أو **Brufen 400mg q8h × 5–7 أيام** (مع PPI ولو الكلى والمعدة سليمتان!) + **تمارين Pendulum وإطالة الكتف** أو **حزام مرفق التنس (Counterforce Brace)**',
        duration: '5–7 أيام دواء + 6 أسابيع تمارين',
        role: 'first_line',
      },
      {
        drug: '2) في ألم الانزلاق العنقي الممتد للذراع مع تنميل (Cervical Radiculopathy): أضف Pregabalin / Gabapentin ليلاً',
        dose: '**Pregabalin 75mg مساءً** (أو Gabapentin 300mg) + **Cetal 1g** + علاج طبيعي — وفي التهاب أوتار الكتف المقاوم: حقنة كورتيزون موضعية تحت السونار بواسطة أخصائي عظام/روماتيزم',
        duration: '2–6 أسابيع مع متابعة',
        role: 'alternative',
      },
    ],
    alternatives: [
      'ألم الكتف المتيبس (Frozen Shoulder — فقدان الحركة النشطة والسلبية معاً): شائع جداً في مرضى السكري والغدة الدرقية ← افحص HbA1c و TSH!',
    ],
    neverDo: [
      'ممنوع تماماً لبس طوق الرقبة (Cervical Collar) لأسابيع طويلة في شد الرقبة البسيط (يُضعف عضلات الرقبة ويُطيل الألم!).',
      'ممنوع تماماً إغفال ألم الكتف الأيسر الحاد المفاجئ مع عرق أو نهجان في مريض قلب/سكري (استبعد جلطة القلب ACS بـ ECG فوراً!).',
      'ممنوع حقن الكورتيزون المتكرر داخل الأوتار (يرفع خطر تمزق الوتر!).',
    ],
    disposition: 'علاج طبيعي ومتابعة خلال 4–6 أسابيع؛ MRI عنقي عاجل عند أي علامة ضغط على النخاع الشوكي (Cervical Myelopathy).',
    patientAdvice: [
      'تعديل ارتفاع شاشة الكمبيوتر والموبايل لمستوى العين، استخدام مخدة طبية متوسطة، والمواظبة على تمارين تقوية لوح الكتف والرقبة.',
    ],
    redFlags: ['ضعف متزايد بمسكة اليدين، اختلال اتزان المشي، أو اضطراب بول (Cervical Myelopathy — MRI وجراحة أعصاب عاجلة!)', 'ألم كتف أيسر مفاجئ مع عرق/نهجان (اعمل ECG لاستبعاد جلطة قلب!)', 'ألم كتف/رقبة مع سخونية أو فقدان وزن أو تاريخ أورام'],
    evidenceSource: 'AAOS Shoulder / NICE Neck & Upper Limb',
  },
  {
    id: 'rx-142',
    title: 'فطريات الأظافر والصدفية البسيطة وتساقط الشعر (Onychomycosis, Psoriasis & Alopecia)',
    category: 'جراحة وعظام وجلدية',
    rotation: 'internal',
    setting: 'clinic',
    complaint: 'أظافر سميكة صفراء متفتتة، بقع حمراء بقشور فضية بالكوع والركبة (صدفية)، أو تساقط شعر كربي/وراثي بالعيادة',
    prescription: [
      {
        drug: '1) فطريات الأظافر المثبتة (Onychomycosis): Terbinafine (Lamisil) 250mg فموياً (بعد فحص ALT/AST!)',
        dose: '**250mg قرص مرة واحدة يومياً**: **6 أسابيع لأظافر اليد · 12 أسبوعاً لأظافر القدم** (البديل: **Itraconazole 200mg q12h × أسبوع شهرياً** × 2–3 شهور؛ والموضعي Amorolfine للحالات السطحية جداً فقط!)',
        duration: '6 أسابيع (يد) · 12 أسبوعاً (قدم)',
        role: 'first_line',
      },
      {
        drug: '2) الصدفية اللويحية البسيطة (Plaque Psoriasis): كريم مركّب Calcipotriol + Betamethasone (Daivobet / Calcipoheal-Cort)',
        dose: 'دهان **مرة واحدة مساءً × 4–8 أسابيع** (أقصى 30% من الجسم) + مرطّب ثقيل (Vaseline / Urea 10%) يومياً — للوجه والثنيات فقط: **Hydrocortisone 1%** أو **Tacrolimus**!',
        duration: '4–8 أسابيع ثم صيانة مرتين/أسبوع',
        role: 'first_line',
      },
      {
        drug: '3) تساقط الشعر: الكربي (فحص Ferritin/CBC/TSH/Vit D وطمأنة!) · الوراثي: بخاخ Minoxidil 5% (Perform / Hair Back)',
        dose: 'للوراثي: **Minoxidil 5% بخاخ** (للرجال 6 بخات مرتين يومياً · للسيدات 5% فوم مرة يومياً أو 2% مرتين يومياً) — النتيجة تظهر بعد **4–6 شهور** مع تساقط مؤقت طبيعي أول 4–8 أسابيع!',
        duration: 'مستمر للوراثي (وليس للـ Telogen)',
        role: 'first_line',
      },
    ],
    alternatives: [
      'في الصدفية المنتشرة (> 10% من الجسم) أو المصحوبة بألم وتورم مفاصل (Psoriatic Arthritis): تحويل أخصائي جلدية/روماتيزم لـ Methotrexate أو العلاج البيولوجي.',
    ],
    neverDo: [
      'ممنوع تماماً صرف كورتيزون فموي أو حقن (Prednisolone / Diprofos / Depo-Medrol) لعلاج الصدفية (عند إيقافه تنفجر الصدفية البثرية المعممة Generalized Pustular Psoriasis القاتلة!).',
      'ممنوع صرف Minoxidil أو Finasteride أو Terbinafine الفموي للحامل أو المرضعة؛ وممنوع صرف Terbinafine بدون فحص وظائف كبد!',
    ],
    disposition: 'متابعة جلدية؛ إعلام مريض فطريات الأظافر بأن الظفر السليم يستغرق 6–12 شهراً لينمو بالكامل بعد انتهاء الكورس.',
    patientAdvice: [
      'في تساقط الشعر الكربي (بعد الولادة أو الحمى أو الدايت القاسي): يهدأ تلقائياً خلال 3–6 شهور بتصحيح الحديد (Ferritin > 50–70) والبروتين والتوتر.',
    ],
    redFlags: ['احمرار منتشر > 90% من الجلد أو بثور صديدية مع حرارة في مريض صدفية (Erythrodermic / Pustular Psoriasis — طوارئ حجز!)', 'ألم وتورم بأصابع اليد/القدم ("أصابع السجق") مع صدفية (Psoriatic Arthritis)', 'بقعة صلع دائرية ملساء مفاجئة (Alopecia Areata — تحويل جلدية)'],
    evidenceSource: 'AAD Psoriasis & Onychomycosis / BAD',
  },
  {
    id: 'rx-143',
    title: 'أزمة أنيميا الخلايا المنجلية الحادة والمتابعة (Sickle Cell Pain Crisis — ASH)',
    category: 'باطنة وقلب وغدد',
    rotation: 'internal',
    setting: 'both',
    complaint: 'مريض أنيميا منجلية بألم عظام/ظهر/صدر حاد (شائع بالصعيد والواحات) — تسكين قوي خلال 30 دقيقة، محاليل معتدلة، واستبعاد Acute Chest Syndrome!',
    prescription: [
      {
        drug: '1) بالاستقبال (الهدف: تسكين قوي خلال 30–60 دقيقة!): Morphine / Fentanyl IV + Perfalgan 1g IV + Ketolac (لو الكلى سليمة)',
        dose: '**Morphine 0.1 mg/kg IV** (أو Fentanyl) مع إعادة التقييم كل 15–30 د حتى السيطرة على الألم + **Perfalgan 1g IV** + **تدفئة المريض** (ممنوع الكمادات الباردة!)',
        duration: 'فوري خلال 30 دقيقة STAT',
        role: 'er_stat',
      },
      {
        drug: '2) محاليل متوازنة معتدلة (لا تُغرق الرئة!) + أكسجين فقط لو SpO2 < 92–95% + CBC / Retics / CXR',
        dose: 'محلول **D5% in 0.45% NaCl أو Ringer Lactate** بمعدل الصيانة (أو بولس صغير عند الجفاف فقط!) — الإغراق بالمحاليل يسبب ارتشاحاً رئوياً ويفاقم **Acute Chest Syndrome**!',
        duration: 'أثناء الأزمة',
        role: 'first_line',
      },
      {
        drug: '3) الوقاية المزمنة بالعيادة: Folic Acid 1–5mg يومياً + Hydroxyurea (تحت متابعة أمراض دم) + التطعيمات!',
        dose: '**Folic Acid 1–5mg يومياً** + **Hydroxyurea** (يرفع HbF ويقلل الأزمات للنصف!) + تطعيمات المكورات الرئوية والسحائية والإنفلونزا (و Penicillin وقائي للأطفال < 5 سنوات!)',
        duration: 'مدى الحياة بالعيادة',
        role: 'first_line',
      },
    ],
    alternatives: [
      'لا تُنقل كرات دم (PRBCs) روتينياً لأزمة ألم بسيطة؛ النقل أو التغيير (Exchange Transfusion) يُطلب في: Acute Chest Syndrome، السكتة الدماغية، هبوط حاد في Hb (> 2g عن المعتاد أو < 5–6)، أو تحضير العمليات!',
    ],
    neverDo: [
      'ممنوع تماماً اتهام مريض الخلايا المنجلية بتصنّع الألم أو تأخير الأفيونات له (ألم نقص التروية العظمي حقيقي وعنيف!) وممنوع استخدام Pethidine (Meperidine — يسبب تشنجات!).',
      'ممنوع وضع كمادات باردة أو ثلج على مناطق الألم (البرد يُضيق الأوعية ويُضاعف تمنجل الخلايا!).',
      'ممنوع إهمال أي سخونية ≥ 38.5°م في مريض خلايا منجلية (بسبب ضمور الطحال Functional Asplenia ← مضاد Ceftriaxone 2g IV فوري ومزرعة دم!).',
    ],
    disposition: 'حجز فوري في أي ألم غير مسيطر عليه أو سخونية ≥ 38.5°م أو ألم صدر/هبوط SpO2 أو انخفاض Hb/Retics (Aplastic Crisis).',
    patientAdvice: [
      'الإكثار من شرب الماء يومياً، تجنّب البرد الشديد والمرتفعات والمجهود المرهق، والتوجه فوراً للاستقبال عند أي حرارة أو ألم صدر أو ضيق نفس.',
    ],
    redFlags: ['ألم صدر + حرارة + هبوط SpO2 أو ارتشاح جديد في CXR (Acute Chest Syndrome — طوارئ Cefaxone + Azithromycin ونقل دم!)', 'انتصاب مؤلم مستمر > ساعتين (Priapism — طوارئ مسالك فوراً!)', 'صداع شديد أو ضعف طرف (جلطة مخية) أو تضخم مفاجئ بالطحال بطفل (Splenic Sequestration)'],
    evidenceSource: 'ASH 2020 Sickle Cell Disease Guidelines',
  },
  {
    id: 'rx-144',
    title: 'مشاكل الرضاعة الطبيعية ودليل أمان الأدوية للمرضعة (Breastfeeding & Lactation Safety)',
    category: 'نساء وتوليد',
    rotation: 'obgyn',
    setting: 'clinic',
    complaint: 'تشقق وألم الحلمات، احتقان الثدي المؤلم، قلق الأم من قلة اللبن، أو سؤال المرضعة عن أمان الأدوية الشائعة لها وللرضيع',
    prescription: [
      {
        drug: '1) تشقق الحلمات: تصحيح الالتقام العميق (Deep Latch) + دهان Pure Lanolin (Purelan) أو لبن الأم',
        dose: 'دهان **Pure Lanolin (Purelan)** بعد كل رضعة (آمن تماماً ولا يحتاج غسلاً قبل الرضاعة!) + تهوية الحلمة — وإذا وُجد ألم حارق لامع + قُلاع بفم الرضيع: **Miconaz / Micoban 2% كريم للحلمة + Mycostatin للرضيع معاً!**',
        duration: 'حتى شفاء التشقق (5–7 أيام)',
        role: 'first_line',
      },
      {
        drug: '2) احتقان الثدي المؤلم (Engorgement): رضاعة متكررة + كمادات باردة بعد الرضاعة + Brufen 400mg',
        dose: '**Ibuprofen (Brufen) 400mg كل 8س** أو **Paracetamol 1g** (آمنان 100% مع الرضاعة!) + تفريغ لطيف فقط لتليين الهالة قبل الالتقام وكمادات باردة بعد الرضاعة لتقليل التورم!',
        duration: '2–4 أيام',
        role: 'first_line',
      },
      {
        drug: '3) خريطة أمان الأدوية السريعة للمرضعة (LactMed / ABM)',
        dose: '**آمنة تماماً**: Paracetamol، Ibuprofen، Amoxicillin، Augmentin، Ceporex، Azithromycin، Ceftriaxone، Sertraline، Aldomet، Labetalol، Nifedipine، Controloc، Cerazette، و Insulin · **أفضل مُدرّ للبن**: الرضاعة المتكررة ليلاً ونهاراً وتفريغ الثدي وشرب 3 لتر ماء!',
        duration: 'مرجع عيادة سريع',
        role: 'first_line',
      },
    ],
    alternatives: [
      'أفضل علامات كفاية لبن الأم للرضيع: ≥ 6 حفاضات مبللة بالبول الفاتح يومياً (بعد اليوم 5) + زيادة الوزن الطبيعية (150–200 جم/أسبوع) وليس حجم الثدي أو بكاء الرضيع!',
    ],
    neverDo: [
      'ممنوع تماماً أثناء الرضاعة: Codeine / Tramadol (توقف تنفس بالرضيع!)، Aspirin بجرعات مسكنة عالية، Amiodarone، Lithium، Methotrexate/الكيماوي، واليود المشع!',
      'تجنّب مزيلات الاحتقان الفموية (Pseudoephedrine: Congestal / 123 / Clarinas) وحبوب منع الحمل المركبة (COCs < 6 شهور) لأنها تُجفف إدرار اللبن!',
      'لا تمنعي الأم من الرضاعة بسبب سخونية عادية أو مضاد حيوي آمن أو التهاب ثدي (استمرار الرضاعة جزء من العلاج — rx-75!).',
    ],
    disposition: 'دعم وطمأنة ومتابعة وزن الرضيع بالوحدة الصحية؛ تقييم التهاب الثدي أو الخراج لو احمرار ساخن وحرارة ≥ 38.5°م (rx-75).',
    patientAdvice: [
      'الالتقام الصحيح يعني إدخال معظم الهالة السفلية في فم الرضيع وليس طرف الحلمة فقط؛ والرضاعة بالطلب ليلاً ترفع هرمون البرولاكتين وتُضاعف إدرار اللبن.',
    ],
    redFlags: ['بقعة حمراء ساخنة مؤلمة بالثدي مع سخونية ورعشة (Mastitis — rx-75!)', 'كتلة مؤلمة متذبذبة بالثدي (خراج ثدي — سونار وتفريغ بالإبرة مع استمرار الرضاعة من الناحية الأخرى!)', 'قلة حفاضات الرضيع المبللة (< 6/يوم) أو نزول وزنه'],
    evidenceSource: 'ABM / WHO Breastfeeding / LactMed',
  },

  // --- 6 Specialized Life-Saving ER Protocols (rx-145 .. rx-150) ---
  {
    id: 'rx-145',
    title: 'انغلاف الأمعاء وتضيق البواب في الرضّع (Pediatric Intussusception & Pyloric Stenosis)',
    category: 'أطفال وحديثي الولادة',
    rotation: 'pediatrics',
    setting: 'er',
    complaint: 'انغلاف (6م–3س): نوبات بكاء حاد مع رفع الساقين + خمول بين النوبات + قيء/دم · تضيق البواب (3–6 أسابيع): قيء نافوري غير مراري مع رضيع جائع!',
    prescription: [
      {
        drug: '1) انغلاف الأمعاء (Intussusception): NPO + كانيولا + Ringer/Saline + سونار بطن فوري (Target Sign)!',
        dose: 'بمجرد التأكيد بالسونار (وغياب علامات الثقب/التهاب البريتون): **رد هوائي أو مائي غير جراحي تحت الأشعة (Pneumatic / Hydrostatic Enema)** — ينجح في > 80–90%! (ومع ثقب أو صدمة: **عمليات طارئة فوراً!**)',
        duration: 'طوارئ جراحة وأشعة أطفال STAT',
        role: 'er_stat',
      },
      {
        drug: '2) تضيق البواب (Hypertrophic Pyloric Stenosis): تصحيح الشوارد والقلوية أولاً قبل العملية (ليست جراحة طارئة!)',
        dose: 'صيام **NPO** + سحب شوارد و ABG (**Hypochloremic Hypokalemic Metabolic Alkalosis!**) ← تعويض بـ **Normal Saline + KCl (بعد التبول)** حتى يعود **HCO3 < 26 و Cl > 100 و K+ طبيعي** ← ثم عملية **Ramstedt Pyloromyotomy** بأمان!',
        duration: 'تصحيح 24–48س ثم جراحة',
        role: 'er_stat',
      },
    ],
    alternatives: [
      'أحياناً يأتي انغلاف الأمعاء بخمول شديد ونعاس فقط قبل ظهور براز الجيلي الأحمر (Red Currant Jelly علامة متأخرة لا تنتظرها!) — اطلب سونار بطن فورياً لأي رضيع بقيء وخمول غير مفسر!',
    ],
    neverDo: [
      'ممنوع تماماً انتظار نزول براز مدمم (Red Currant Jelly) لتشخيص انغلاف الأمعاء (لأنه يعني بداية اختناق وموت الأمعاء!).',
      'ممنوع تماماً عمل Enema لرد انغلاف الأمعاء في وجود بطن متخشبة أو هواء حر بالأشعة أو صدمة (ثقب أمعاء = عمليات فوراً!).',
      'ممنوع إدخال رضيع تضيق البواب غرفة العمليات والتخدير قبل تصحيح القلوية ونقص البوتاسيوم والكلوريد (يسبب توقف تنفس بعد التخدير!).',
    ],
    disposition: 'حجز فوري جراحة أطفال لكلتا الحالتين.',
    patientAdvice: [
      'في انغلاف الأمعاء يُراقب الطفل 24 ساعة بعد الرد الهوائي لأن نسبة التكرار المبكر ~5–10%؛ وبعد عملية تضيق البواب يعود الرضيع للرضاعة خلال 24 ساعة بأمان.',
    ],
    redFlags: ['خمول شديد أو قيء أخضر مراري أو براز دموي (Red Currant Jelly)', 'بطن منتفخة صلبة أو هبوط ضغط (Perforation / Necrosis)', 'جفاف شديد وهبوط K+ أو انخفاض Cl < 90 في تضيق البواب'],
    evidenceSource: 'AAP / APSA Pediatric Surgery',
  },
  {
    id: 'rx-146',
    title: 'ضربة الشمس والإجهاد الحراري وحالات الغرق (Heat Stroke & Drowning — Egypt Summer)',
    category: 'طوارئ وإنعاش',
    rotation: 'emergency',
    setting: 'er',
    complaint: 'صيف مصر: حرارة جسم ≥ 40°م مع هذيان/تشنج/غيبوبة (ضربة شمس قاتلة!) — أو ناجٍ من الغرق بنهجان وهبوط SpO2 أو توقف قلب',
    prescription: [
      {
        drug: '1) ضربة الشمس (Heat Stroke): التبريد السريع الفوري قبل أي شيء (الهدف < 39°م خلال 30 دقيقة!)',
        dose: 'نزع الملابس + **رش ماء فاتر مع مراوح قوية (Evaporative Cooling)** أو **غمر بماء مثلج / كمادات ثلج بالرقبة والإبطين والفخذين** + **Ringer / Saline بارد IV** + فحص **RBS، CK، K+، Cr، INR** (استبعاد Rhabdomyolysis و DIC!)',
        duration: 'فوري خلال أول 30 دقيقة STAT',
        role: 'er_stat',
      },
      {
        drug: '2) حالات الغرق (Drowning): الأكسجة والتهوية أولاً (Hypoxia هي سبب الوفاة الوحيد!) + CPAP / PEEP + تدفئة',
        dose: 'في توقف القلب بالغرق: ابدأ بـ **5 أنفاس إنقاذ** ثم **CPR كامل مع تهوية (ليس ضغطات فقط!)** · وفي الواعي/المتأثر: أكسجين عالي التدفق أو **CPAP** للارتشاح الرئوي ومراقبة **6–8 ساعات** على الأقل!',
        duration: 'طوارئ STAT + مراقبة 6–8س',
        role: 'er_stat',
      },
    ],
    alternatives: [
      'في الإجهاد الحراري البسيط (Heat Exhaustion — حرارة < 40°م مع وعي سليم تماماً وتعرق غزير): نقل لمكان مكيف + إزالة ملابس + شرب ماء/ORS أو 1 لتر Saline IV وملاحظة.',
    ],
    neverDo: [
      'الممنوع القاتل في ضربة الشمس: ممنوع تماماً الاعتماد على خافضات الحرارة (Cetal / Brufen / Voltaren) لأنها لا تعمل في ضربة الشمس (الفشل في التبريد وليس في الهيبوثلامس) وتُفاقم فشل الكبد والكلى والنزيف!',
      'ممنوع الضغط على بطن الغريق (Heimlich) لمحاولة "إخراج الماء من الرئة" (يسبب قيئاً واستنشاقاً قاتلاً ويؤخر الإنعاش!).',
      'ممنوع صرف مضادات حيوية أو كورتيزون روتينياً لحالات الغرق (تُعطى المضادات فقط لو الغرق في مياه صرف/ملوثة بشدة أو ظهرت علامات عدوى لاحقاً!).',
    ],
    disposition: 'ضربة الشمس: حجز فوري ICU لمراقبة الكبد والكلى والتجلط 48س؛ الغرق بدون أعراض و SpO2 طبيعي تماماً: مراقبة 6–8س ثم خروج بعلامات خطر، وأي هبوط SpO2 أو كراكلز: حجز ICU.',
    patientAdvice: [
      'أوقف التبريد القوي في ضربة الشمس عند وصول الحرارة المركزية إلى 38.5–39°م لمنع الانخفاض المفرط؛ وأعطِ Dormicum IV لو حدثت رعشة عنيفة تعيق التبريد.',
    ],
    redFlags: ['اضطراب وعي، هذيان، أو تشنجات مع حرارة ≥ 40°م', 'بول داكن بلون الشاي أو ارتفاع CK/K+ أو نزيف (Rhabdomyolysis / DIC)', 'في الغرق: كحة متزايدة، نهجان، كراكلز، أو SpO2 < 94%'],
    evidenceSource: 'WMS Heat Illness / AHA Drowning',
  },
  {
    id: 'rx-147',
    title: 'التهاب لسان المزمار وشرقة الأجسام الغريبة (Epiglottitis & Choking / FBA)',
    category: 'طوارئ وإنعاش',
    rotation: 'emergency',
    setting: 'er',
    complaint: 'لسان المزمار: سخونية عالية، سيلان لعاب، صعوبة بلع، وضعية الجلوس للأمام Tripod (4 Ds) · شرقة: اختناق مفاجئ وعجز عن السعال أو الكلام',
    prescription: [
      {
        drug: '1) التهاب لسان المزمار الحاد (Epiglottitis): هدوء تام في حضن الأم + أكسجين لطيف + تأمين مجرى الهواء بغرفة العمليات فوراً!',
        dose: '**استدعاء تخدير و ENT فوراً لتنبيب آمن بغرفة العمليات** ← وبعد تأمين مجرى الهواء فقط: **Cefaxone (Ceftriaxone) 50–100 mg/kg IV** (بالغين 2g IV) + **Vancomycin**!',
        duration: 'طوارئ مجرى هواء فورية STAT',
        role: 'er_stat',
      },
      {
        drug: '2) الشرقة الكاملة (لا سعال ولا كلام): رضيع < سنة ← 5 خبطات ظهر + 5 ضغطات صدر · ≥ سنة وبالغ ← مناورة Heimlich!',
        dose: '**رضيع `< سنة`**: 5 خبطات بين لوحي الكتف (Back Blows) ورأسه لأسفل ثم 5 ضغطات بإصبعين بمنتصف الصدر (Chest Thrusts) · **`≥ سنة` وبالغ**: ضغطات بطن لأعلى وللداخل (**Heimlich**؛ للحامل والسمين: ضغطات صدرية!) ← وإذا فقد الوعي: **ابدأ CPR فوراً!**',
        duration: 'إنقاذ فوري بالثواني STAT',
        role: 'er_stat',
      },
      {
        drug: '3) اشتباه استنشاق جسم غريب بالشعب (سوداني/لب/قطعة لعبة — تزييق بجانب واحد فقط!): منظار شعب صلب (Rigid Bronchoscopy)',
        dose: 'أي طفل بشَرقة سابقة يتبعها كحة مزمنة أو تزييق بجانب واحد (Unilateral Wheeze) حتى لو CXR طبيعية ← تحويل **جراحة صدر/ENT لعمل منظار شعب!**',
        duration: 'حجز ومنظار شعب',
        role: 'first_line',
      },
    ],
    alternatives: [
      'إذا كان الشخص المختنق قادراً على السعال بقوة والكلام (انسداد جزئي): شجّعه على السعال فقط ولا تضرب ظهره حتى لا ينزلق الجسم للداخل!',
    ],
    neverDo: [
      'الممنوع القاتل رقم 1 في Epiglottitis: ممنوع تماماً فحص الحلق بخافض اللسان، أو إجبار الطفل على الاستلقاء، أو محاولة سحب دم/تركيب كانيولا بالقوة قبل تجهيز التخدير والـ ENT (أي بكاء أو تهيج يغلق مجرى الهواء ويقتل الطفل فوراً!).',
      'ممنوع تماماً عمل ضغطات البطن (Heimlich) لرضيع عمره < سنة (تُمزق الكبد!) وممنوع إدخال الإصبع عشوائياً في فم المختنق (Blind Finger Sweep يدفع الجسم أعمق!).',
    ],
    disposition: 'حجز فوري ICU / غرفة عمليات لكل Epiglottitis أو اشتباه جسم غريب بالشعب؛ تقييم طبي بعد أي Heimlich لاستبعاد إصابة داخلية.',
    patientAdvice: [
      'ممنوع تماماً تقديم المكسرات والفول السوداني واللب والفشار والعنب الكامل للأطفال أقل من 4 سنوات.',
    ],
    redFlags: ['سيلان لعاب، صوت مكتوم (Hot Potato Voice)، ووضعية Tripod', 'زرقة، صمت تام، أو فقدان وعي في الشرقة', 'تزييق أو نقص هواء برئة واحدة فقط في طفل'],
    evidenceSource: 'AHA BLS Choking / PALS Airway',
  },
  {
    id: 'rx-148',
    title: 'التهاب القنوات المرارية الصديدي والنزيف الهضمي السفلي (Acute Cholangitis & LGIB)',
    category: 'جهاز هضمي وكبد',
    rotation: 'surgery',
    setting: 'er',
    complaint: 'Cholangitis: ثالوث Charcot (سخونية ورعشة + صفراء + ألم RUQ) أو صدمة · LGIB: نزيف شرجي دم أحمر (Hematochezia)',
    prescription: [
      {
        drug: '1) التهاب القنوات المرارية الحاد (Acute Cholangitis): إنعاش + مزرعة دم + مضاد وريدي واسع + ERCP عاجل!',
        dose: 'محاليل + سحب مزرعتي دم ← **Tazocin 4.5g IV كل 6–8س** أو **Cefaxone 2g IV + Flagyl 500mg IV** (وفي الصدمة/المستشفيات: **Meropenem 1g q8h**) ← **تصريف عاجل بالمنظار ERCP خلال 24 ساعة (وفوراً في الصدمة!)**',
        duration: '4–7 أيام بعد تصريف ERCP',
        role: 'er_stat',
      },
      {
        drug: '2) النزيف الهضمي السفلي الحاد (Acute LGIB): إنعاش بكانيولتين 16–18G + حجز دم (نقل عند Hb < 7) + استبعاد UGIB!',
        dose: 'سحب CBC، INR، توافق دم، عكس السيولة (rx-136 عند اللزوم) ← **منظار قولون بعد التحضير** (أو **CT Angiography** فوراً في النزيف الغزير غير المستقر!)',
        duration: 'حجز ومناظير عاجلة',
        role: 'er_stat',
      },
    ],
    alternatives: [
      'في النزيف الشرجي الأحمر الغزير المصحوب بهبوط ضغط أو تسرع نبض: تذكّر أن 10–15% مصدره نزيف هضمي علوي سريع (UGIB) ← افحص NGT/منظار علوي أولاً!',
    ],
    neverDo: [
      'ممنوع تماماً الاكتفاء بالمضاد الحيوي في التهاب القنوات المرارية المسدودة (الضغط الصديدي في القناة يقتل المريض بالصدمة الإنتانية بدون تصريف ERCP!).',
      'ممنوع إعطاء NSAIDs أو الاستمرار على مسيلات الدم أثناء النزيف الهضمي النشط.',
    ],
    disposition: 'حجز فوري وحدة مناظير / ICU لكل Acute Cholangitis ولكل LGIB بـ Shock Index ≥ 1 أو هبوط Hb أو مسن بأمراض مزمنة.',
    patientAdvice: [
      'بعد استقرار النزيف السفلي: استكمال منظار القولون لتشخيص السبب الدقيق (رتوج قولونية، بواسير، أو استبعاد أورام القولون).',
    ],
    redFlags: ['خماسي Reynolds (حرارة + صفراء + ألم RUQ + هبوط ضغط + تشوش وعي = ERCP فوري و ICU!)', 'نزيف شرجي غزير مع هبوط ضغط أو Hb < 7', 'مريض على Marevan أو DOAC بنزيف نشط'],
    evidenceSource: 'Tokyo Guidelines 2018 / ACG LGIB',
  },
  {
    id: 'rx-149',
    title: 'الهياج العنيف والأزمة الذهانية الحادة بالاستقبال (Acute Agitation — Rapid Tranquilization)',
    category: 'طوارئ وإنعاش',
    rotation: 'emergency',
    setting: 'er',
    complaint: 'مريض في حالة هياج عنيف أو هذيان أو ذهان حاد بالاستقبال يهدد سلامته أو سلامة الطاقم — استبعاد الأسباب العضوية القاتلة أولاً!',
    prescription: [
      {
        drug: '1) الخطوة الإلزامية الأولى قبل أي مهدئ: استبعاد الأسباب العضوية القاتلة للهياج (Delirium / Medical)!',
        dose: 'افحص فوراً: **RBS (هبوط سكر!)**، **SpO2 (نقص أكسجين!)**، **الحرارة والضغط (Sepsis/نزيف مخ!)**، التسمم/انسحاب الكحول والمخدرات، واحتباس البول في المسنين!',
        duration: 'فوري STAT',
        role: 'er_stat',
      },
      {
        drug: '2) تهدئة لفظية وبيئة هادئة ← ثم دواء فموي إن أمكن ← وعند خطر الأذى الجسدي الفوري: تهدئة عضلية آمنة',
        dose: 'بالغ سليم: **Haloperidol 5mg IM + Promethazine 25–50mg IM** (أو **Midazolam 2.5–5mg IM** أو **Lorazepam 2mg IM**) — **وفي المسنين > 65 سنة: نصف الجرعة أو أقل وبحذر شديد!** (وعمل **ECG لقياس QTc** ومراقبة SpO2 والتنفس!)',
        duration: 'جرعة واحدة مع مراقبة لصيقة',
        role: 'er_stat',
        egpNote: 'الترياق الجاهز للتصلب العضلي المفاجئ (Acute Dystonia): Biperiden (Akineton) أو Diphenhydramine IM/IV!',
      },
    ],
    alternatives: [
      'إذا كان الهياج بسبب انسحاب كحول/مهدئات أو تسمم منشطات (ترامادول/شابو/كوكايين): Benzodiazepines (Diazepam / Midazolam / Lorazepam) هي الخط الأول والأكثر أماناً، وليس Haloperidol!',
    ],
    neverDo: [
      'ممنوع تماماً حقن مهدئ لمريض مهتاج قبل قياس RBS و SpO2 (تخدير مريض هبوط سكر أو نقص أكسجين قاتل!).',
      'ممنوع تماماً تقييد المريض على بطنه (Prone Restraint) أو الضغط على صدره ورقبته (يسبب اختناقاً وتوقف قلب مفاجئاً!).',
      'ممنوع تماماً إعطاء Haloperidol لمرضى باركنسون أو Lewy Body Dementia أو تطاول QTc > 500ms!',
    ],
    disposition: 'ملاحظة العلامات الحيوية والتنفس كل 15 د بعد التهدئة ← تحويل طب نفسي بعد استبعاد الأسباب العضوية (Medical Clearance)، أو حجز باطنة/ICU في Delirium العضوي.',
    patientAdvice: [
      'تأمين سلامة المريض والطاقم بتوفير مخرج واضح وإزالة أي أدوات حادة وتوثيق سبب وجرعة التهدئة بالملف.',
    ],
    redFlags: ['تصلب عضلي شديد + حرارة عالية + تعرق بعد مضاد ذهان (Neuroleptic Malignant Syndrome — طوارئ ICU!)', 'توقف تنفس أو هبوط SpO2 بعد المهدئ', 'ألم صدر، تشنجات، أو تطاول QTc > 500ms'],
    evidenceSource: 'NICE NG10 / ACEP Acute Agitation',
  },
  {
    id: 'rx-150',
    title: 'الجلطة الرئوية الضخمة الصادمة بالاستقبال (Massive / High-Risk PE — Thrombolysis)',
    category: 'طوارئ وإنعاش',
    rotation: 'emergency',
    setting: 'er',
    complaint: 'نهجان مفاجئ عنيف + هبوط SpO2 + صدمة وهبوط ضغط مستمر (SBP < 90 لمدة > 15 د) أو توقف قلب (PEA) مع إجهاد البطين الأيمن (Echo / ECG)',
    prescription: [
      {
        drug: '1) إنعاش حذر للبطين الأيمن: أكسجين عالي + محاليل ≤ 500ml فقط! + Noradrenaline لدعم الضغط',
        dose: '**ممنوع الإغراق بالمحاليل** (أقصى **250–500ml** فقط لأن زيادة السوائل تمدد البطين الأيمن وتوقف القلب!) ← ابدأ **Noradrenaline** مبكراً لحماية تروية البطين الأيمن!',
        duration: 'فوري STAT',
        role: 'er_stat',
      },
      {
        drug: '2) إذابة الجلطة الوريدية المنقذة للحياة (Systemic Thrombolysis) — بعد استبعاد موانع النزيف المطلقة!',
        dose: '**Alteplase (Actilyse) 100mg IV خلال ساعتين** (أو **50mg IV Bolus** في توقف القلب الوشيك!) · البديل المتوفر بالاستقبال الحكومي المصري: **Streptokinase 250,000 IU خلال 30 د ثم 100,000 IU/hr × 24س** (أو 1.5M IU خلال ساعتين)!',
        duration: 'طوارئ إنقاذ حياة STAT',
        role: 'er_stat',
      },
      {
        drug: '3) السيولة الوريدية الفورية: Unfractionated Heparin (UFH) — المفضّل في Massive PE لقابليته للعكس السريع!',
        dose: '**Heparin 80 IU/kg IV Bolus** ثم **18 IU/kg/hr** (تُضبط على aPTT؛ ويُوقف أثناء تسريب Streptokinase ثم يُستأنف بعدها) — وفي الاستقرار بدون صدمة راجع rx-54!',
        duration: 'فوري بالـ ICU',
        role: 'first_line',
      },
    ],
    alternatives: [
      'إذا وُجد مانع مطلق لمذيب الجلطة (نزيف مخي سابق، جراحة مخ/نزيف نشط) والمريض في صدمة: استئصال جلطة بالقسطرة أو الجراحة (Catheter-directed / Surgical Embolectomy) في مركز متخصص!',
    ],
    neverDo: [
      'ممنوع تماماً ضخ لترات من المحاليل لمريض الجلطة الرئوية الضخمة (يدفع الحاجز البطيني على البطين الأيسر ويُدخل المريض في توقف قلب فوري!).',
      'تجنّب التنبيب غير الضروري إن أمكن (التهوية بضغط إيجابي وأدوية التخدير تُسقط ضغط مريض Massive PE فجأة — لو اضطررت للتنبيب حضّر Noradrenaline أولاً!).',
      'ممنوع إعطاء مذيب الجلطة في الجلطة الرئوية المستقرة منخفضة الخطورة (rx-54 — فيها Clexane/DOAC فقط!).',
    ],
    disposition: 'حجز فوري ICU / CCU مع إيكو بجانب السرير (Bedside Echo) وفريق قلب/صدر.',
    patientAdvice: [
      'بعد استقرار الحالة والخروج: التزام صارم بمضادات التجلط والبحث عن مصدر الجلطة (دوبلر ساقين وتقييم عوامل الخطورة).',
    ],
    redFlags: ['SBP < 90 مستمر أو توقف قلب بـ PEA', 'تمدد شديد بالبطين الأيمن (McConnell Sign / D-shaped LV) بـ Bedside Echo', 'نزيف داخلي أو تغيّر وعي مفاجئ بعد مذيب الجلطة (أوقف التسريب فوراً و CT Brain!)'],
    evidenceSource: 'ESC 2019 / AHA Massive PE',
  },
];

