import type { RxTemplate } from '../types';

export const RX_TEMPLATES: RxTemplate[] = [
  // 1-8: Respiratory & ENT
  {
    id: 'rx-01',
    title: 'التهاب اللوزتين الصديدي الحاد (Acute Tonsillitis)',
    category: 'أنف وأذن',
    rotation: 'internal',
    complaint: 'حرارة عالية + ألم شديد بالبلع + صديد على اللوزتين بدون كحة (Centor ≥ 3)',
    prescription: [
      { drug: 'Augmentin 1g أو Hibiotic 1g', dose: 'قرص كل 12 ساعة', duration: '7 أيام' },
      { drug: 'Cetal 500mg أو Panadol', dose: 'قرصان كل 6–8 ساعات عند الحرارة', duration: '3–5 أيام' },
      { drug: 'Cataflam 50mg (أو Brufen)', dose: 'قرص بعد الأكل كل 12 ساعة (إن لم يوجد موانع)', duration: '3 أيام' },
    ],
    patientAdvice: [
      'أكمل المضاد الحيوي الـ 7 أيام كاملة حتى لو الحرارة نزلت بعد يومين.',
      'غرغرة بماء دافئ وملح وشرب سوائل دافئة بكثرة.',
    ],
    redFlags: ['صعوبة فتح الفم (Trismus)', 'تغير الصوت كالبطاطس الساخنة', 'صعوبة تنفس أو بلع اللعاب (Peritonsillar Abscess)'],
  },
  {
    id: 'rx-02',
    title: 'نزلة البرد الفيروسية (Common Cold)',
    category: 'صدر وبرد',
    rotation: 'internal',
    complaint: 'رشح، عطس، تكسير بسيط بالجسم، احتقان حلق خفيف بدون ضيق نفس أو بلغم صديدي',
    prescription: [
      { drug: 'Cetal 500mg أو Abimol', dose: 'قرصان كل 6–8 ساعات عند اللزوم', duration: '3–5 أيام' },
      { drug: 'Zyrtec 10mg (أو Telfast 120mg)', dose: 'قرص مساءً للرشح والعطس', duration: '5 أيام' },
      { drug: 'Oplex شراب (أو Guava)', dose: '10ml 3 مرات يومياً للكحة', duration: '5 أيام' },
    ],
    patientAdvice: [
      'دور فيروسي لا يحتاج مضاداً حيوياً نهائياً! المضاد هنا يضر المناعة ولا يسرّع الشفاء.',
      'تجنب Congestal لمرضى الضغط المرتفع والقلب.',
    ],
    redFlags: ['حرارة > 39°م مستمرة > 3 أيام', 'ضيق تنفس (Dyspnea)', 'بلغم مدمم أو ألم صدر مع النفس'],
  },
  {
    id: 'rx-03',
    title: 'الالتهاب الشعبي الحاد (Acute Bronchitis)',
    category: 'صدر وبرد',
    rotation: 'internal',
    complaint: 'سعال مستمر منذ أيام (جاف ثم ببلغم) بعد دور برد، مع أشعة صدر CXR طبيعية',
    prescription: [
      { drug: 'Oplex أو Bronchicum', dose: '10ml 3 مرات يومياً', duration: '7 أيام' },
      { drug: 'Farcolin بخاخة (لو فيه Wheezing)', dose: 'بختان عند ضيق الشعب كل 6–8 ساعات', duration: 'عند اللزوم' },
      { drug: 'Perfalgan / Cetal', dose: '1g عند اللزوم للصداع أو الحرارة', duration: '3–5 أيام' },
    ],
    patientAdvice: [
      'الكحة قد تستمر 2–3 أسابيع طبيعياً حتى بعد شفاء الفيروس؛ اشرب ماءً دافئاً وابتعد عن الدخان.',
    ],
    redFlags: ['تدهور الأكسجين (SpO2 < 94%)', 'سعال دموي', 'حرارة مرتفعة تعود بعد تحسن'],
  },
  {
    id: 'rx-04',
    title: 'الالتهاب الرئوي المكتسب من المجتمع (CAP - منزلي)',
    category: 'صدر وبرد',
    rotation: 'internal',
    complaint: 'حمى، كحة ببلغم صديدي، ألم جنب، CURB-65 = 0–1 و SpO2 ≥ 94%',
    prescription: [
      { drug: 'Augmentin 1g أو Hibiotic 1g', dose: 'قرص كل 12 ساعة', duration: '7 أيام' },
      { drug: 'Zithromax 500mg (أو Zisrocin 500mg)', dose: 'قرص يومياً (لتغطية Atypical)', duration: '3–5 أيام' },
      { drug: 'Cetal 500mg', dose: 'قرصان كل 6 ساعات للحرارة', duration: '5 أيام' },
    ],
    patientAdvice: [
      'متابعة إجبارية بعد 48 ساعة للتأكد من هبوط الحرارة وتحسن التنفس.',
      'أكثر من شرب السوائل وتجنب كاتمات الكحة الثقيلة.',
    ],
    redFlags: ['تشوش الوعي أو RR ≥ 30', 'انخفاض الضغط BP < 90/60', 'هبوط SpO2 < 92% (حجز فوراً)'],
  },
  {
    id: 'rx-05',
    title: 'التهاب الجيوب الأنفية الحاد (Acute Sinusitis)',
    category: 'أنف وأذن',
    rotation: 'internal',
    complaint: 'ثقل وصداع بالوجه يزيد عند الركوع + انسداد أنف وإفرازات صديدية > 10 أيام',
    prescription: [
      { drug: 'Augmentin 1g أو Hibiotic 1g', dose: 'قرص كل 12 ساعة (إذا بكتيري)', duration: '7–10 أيام' },
      { drug: 'Telfast 120mg (أو Zyrtec)', dose: 'قرص مساءً', duration: '7 أيام' },
      { drug: 'Normal Saline غسول أنف', dose: 'شطف الأنف 3 مرات يومياً', duration: '10 أيام' },
    ],
    patientAdvice: [
      'تجنب قطرات مضادات الاحتقان الموضعية أكثر من 5 أيام حتى لا تسبب ارتداد الاحتقان.',
    ],
    redFlags: ['تورم واحمرار حول العين', 'صداع عنيف وتصلب رقبة', 'ازدواج الرؤية'],
  },
  {
    id: 'rx-06',
    title: 'التهاب الأذن الوسطى الحاد بالبالغين والأطفال',
    category: 'أنف وأذن',
    rotation: 'pediatrics',
    complaint: 'ألم حاد بالأذن + حمى + احتقان واضح بطبلة الأذن',
    prescription: [
      { drug: 'Augmentin 457 شراب (أو Hibiotic)', dose: 'طفل: 45–90mg/kg/day مقسمة كل 12 ساعة', duration: '7 أيام' },
      { drug: 'Cetal شراب أو نقط (أو Brufen)', dose: '15mg/kg كل 6 ساعات لتسكين الألم', duration: '3–5 أيام' },
      { drug: 'Normal Saline نقط أنف', dose: 'قبل الرضاعة والنوم لفتح قناة استاكيوس', duration: '5 أيام' },
    ],
    patientAdvice: [
      'الألم يتحسن خلال 24–48 ساعة؛ لا تضع أي زيوت أو قطرات عشبية داخل الأذن.',
    ],
    redFlags: ['تورم واحمرار خلف صيوان الأذن (Mastoiditis)', 'تيبّس الرقبة', 'صديد أو خمول شديد'],
  },
  {
    id: 'rx-07',
    title: 'حساسية الأنف الموسمية (Allergic Rhinitis)',
    category: 'أنف وأذن',
    rotation: 'internal',
    complaint: 'عطس متكرر صباحاً + حكة بالأنف والعين + رشح مائي مزمن',
    prescription: [
      { drug: 'Telfast 180mg (أو Zyrtec 10mg)', dose: 'قرص مرة واحدة يومياً', duration: '14–30 يوم' },
      { drug: 'Pulmicort / بخاخة كورتيزون للأنف', dose: 'بختان بكل فتحة مرة صباحاً', duration: 'شهر' },
      { drug: 'Normal Saline غسول للأنف', dose: 'قبل البخاخة يومياً', duration: 'يومي' },
    ],
    patientAdvice: [
      'بخاخة الكورتيزون الأنفية آمنة جداً ولا ترفع الضغط وتبدأ ذروتها بعد أسبوع من الانتظام.',
    ],
    redFlags: ['نزيف أنفي متكرر من جانب واحد فقط', 'انسداد أنفي أحادي مزمن'],
  },
  {
    id: 'rx-08',
    title: 'نوبة الربو البسيطة بعد الاستقرار (Step-up Home Rx)',
    category: 'صدر وبرد',
    rotation: 'internal',
    complaint: 'خروج مريض ربو بعد تحسنه في الاستقبال على جلسات النيبولايزر',
    prescription: [
      { drug: 'Solupred 20mg أو Hostacortin', dose: '40–50mg صباحاً بعد الأكل', duration: '5 أيام فقط' },
      { drug: 'Symbicort 160/4.5 أو Pulmicort', dose: 'بخة إلى بختين مرتين يومياً', duration: 'شهري' },
      { drug: 'Farcolin بخاخة', dose: 'بختان عند اللزوم للنهجان', duration: 'PRN' },
    ],
    patientAdvice: [
      'تمضمض بالماء وابصقه بعد كل استخدام للبخاخة لمنع فطريات الفم.',
      'تجنب Voltaren و Brufen و Inderal نهائياً في مرضى الربو.',
    ],
    redFlags: ['الحاجة للبخاخة كل أقل من 4 ساعات', 'عدم القدرة على إكمال جملة', 'Silent Chest'],
  },

  // 9-16: GI & Hepatic
  {
    id: 'rx-09',
    title: 'ارتجاع المريء وحموضة المعدة (GERD)',
    category: 'جهاز هضمي',
    rotation: 'internal',
    complaint: 'حرقان فم المعدة وصعود حمض للحلق يزيد بعد الأكل وعند الاستلقاء (بعد استبعاد ECG فوق 40 سنة!)',
    prescription: [
      { drug: 'Controloc 40mg (أو Nexium 40mg)', dose: 'قرص قبل الفطار بـ 30 دقيقة', duration: '4–8 أسابيع' },
      { drug: 'Gaviscon / Maalox شراب', dose: '10ml بعد الأكل وعند النوم', duration: 'عند اللزوم' },
      { drug: 'Motilium 10mg (أو Gastromotil)', dose: 'قرص قبل الأكل بنص ساعة 3 مرات (اختياري)', duration: '7 أيام' },
    ],
    patientAdvice: [
      'تجنب النوم خلال 3 ساعات بعد العشاء وارفع رأس السرير قليلاً.',
      'قلل القهوة والشطة والمقليات والتدخين.',
    ],
    redFlags: ['صعوبة بلع (Dysphagia)', 'قيء دموي أو Melena', 'نقص وزن غير مفسر أو أنيميا'],
  },
  {
    id: 'rx-10',
    title: 'علاج جرثومة المعدة الثلاثي/الرباعي (H. pylori)',
    category: 'جهاز هضمي',
    rotation: 'internal',
    complaint: 'تأكد وجود H. pylori بتحليل البراز مع التهاب أو قرحة بالمعدة',
    prescription: [
      { drug: 'Nexium 40mg أو Controloc 40mg', dose: 'قرص قبل الفطار وقبل العشاء بـ 30 دقيقة', duration: '14 يوم' },
      { drug: 'Amoxil 1g + Clarithromycin 500mg', dose: 'كل 12 ساعة (أو Flagyl 500mg لو فيه حساسية/مقاومة)', duration: '14 يوم' },
      { drug: 'Flagyl 500mg (أو Amrizole)', dose: 'قرص كل 8–12 ساعة حسب البروتوكول الرباعي', duration: '14 يوم' },
    ],
    patientAdvice: [
      'التزم بالـ 14 يوم كاملة بدون انقطاع؛ إيقاف الدواء مبكراً يسبب مقاومة البكتيريا.',
      'أعد تحليل البراز بعد إيقاف PPI بأسبوعين والمضاد بـ 4 أسابيع للتأكد من الشفاء.',
    ],
    redFlags: ['Melena أو قيء كـ تفل القهوة', 'ألم بطني مفاجئ حاد (Perforation)'],
  },
  {
    id: 'rx-11',
    title: 'التهاب المعدة الحاد والقيء بدون جفاف (Acute Gastritis)',
    category: 'جهاز هضمي',
    rotation: 'emergency',
    complaint: 'غثيان وقيء حاد وألم بفم المعدة بعد أكل دسم أو مسكنات (ECG طبيعي)',
    prescription: [
      { drug: 'Controloc 40mg IV (بالاستقبال) ثم أقراص', dose: '40mg صباحاً قبل الأكل', duration: '14 يوم' },
      { drug: 'Danset 4–8mg (أو Zofran)', dose: 'عند القيء كل 8 ساعات', duration: '2–3 أيام' },
      { drug: 'Buscopan (أو Visceralgine)', dose: 'قرص كل 8 ساعات عند المغص', duration: '3 أيام' },
    ],
    patientAdvice: [
      'أوقف مسكنات Voltaren و Cataflam تماماً وابدأ سوائل دافئة ووجبات خفيفة.',
    ],
    redFlags: ['قيء دموي', 'اصفرار العينين (Jaundice)', 'ألم يمتد للظهر مع قيء عنيف (Pancreatitis)'],
  },
  {
    id: 'rx-12',
    title: 'النزلة المعوية البسيطة بالبالغين',
    category: 'جهاز هضمي',
    rotation: 'emergency',
    complaint: 'إسهال مائي حاد + مغص بطن بسيط بدون دم أو حرارة عالية',
    prescription: [
      { drug: 'Lohidran (ORS)', dose: 'كيس على 200ml ماء بعد كل مرة إسهال', duration: 'حتى التحسن' },
      { drug: 'Antinal 200mg (أو Diax)', dose: 'كبسولة كل 6 ساعات', duration: '3–5 أيام' },
      { drug: 'Buscopan 10mg', dose: 'قرص كل 8 ساعات للمغص', duration: '3 أيام' },
    ],
    patientAdvice: [
      'أهم علاج هو السوائل والأملاح؛ تجنب الألبان الدسمة والدهون يومين.',
    ],
    redFlags: ['دم ومخاط بالبراز + حمى عالية', 'جفاف شديد وقلة البول', 'هبوط ضغط ودوخة عند الوقوف'],
  },
  {
    id: 'rx-13',
    title: 'الدوسنتاريا الأميبية الحادة (Amoebic Dysentery)',
    category: 'جهاز هضمي',
    rotation: 'internal',
    complaint: 'إسهال متكرر بمخاط ودم + تعنّية (Tenesmus) وظهور أكياس/تروفوزويت الأميبا بالبراز',
    prescription: [
      { drug: 'Flagyl 500mg (أو Amrizole 500mg)', dose: 'قرص كل 8 ساعات بعد الأكل', duration: '7–10 أيام' },
      { drug: 'Buscopan 10mg', dose: 'قرص كل 8 ساعات للمغص', duration: '5 أيام' },
      { drug: 'Lohidran (ORS)', dose: 'لتعويض السوائل المفقودة', duration: '3 أيام' },
    ],
    patientAdvice: [
      'تجنب المسكنات المخفضة لحركة الأمعاء مثل Imodium تماماً.',
    ],
    redFlags: ['ألم بالربع العلوي الأيمن مع حمى عالية (Liver Abscess)', 'جفاف شديد'],
  },
  {
    id: 'rx-14',
    title: 'القولون العصبي (IBS — مع مغص أو إمساك)',
    category: 'جهاز هضمي',
    rotation: 'internal',
    complaint: 'مغص وانتفاخ متكرر يرتبط بالتوتر ويتحسن بعد الإخراج بدون Red Flags',
    prescription: [
      { drug: 'Spasmomen أو Buscopan', dose: 'قرص قبل الأكل بنص ساعة مرتين يومياً', duration: 'أسبوعين' },
      { drug: 'Lactulose (Sedalac) — لو فيه إمساك', dose: '15–30ml مساءً مع ماء وفير', duration: 'أسبوعين' },
    ],
    patientAdvice: [
      'نظّم مواعيد الأكل، زوّد الألياف تدريجياً، وقلل البقوليات والمشروبات الغازية والتوتر.',
    ],
    redFlags: ['ظهور الأعراض لأول مرة فوق سن 50', 'دم بالبراز', 'أنيميا أو نقص وزن أو إيقاظ من النوم'],
  },
  {
    id: 'rx-15',
    title: 'الإمساك الوظيفي المزمن أو بالحوامل',
    category: 'جهاز هضمي',
    rotation: 'obgyn',
    complaint: 'صعوبة وقلة عدد مرات الإخراج مع براز صلب',
    prescription: [
      { drug: 'Lactulose (أو Sedalac شراب)', dose: '15–30ml مرة واحدة أو مرتين يومياً', duration: 'أسبوعين' },
      { drug: 'لترين ماء يومياً + خضروات وألياف', dose: 'نظام غذائي يومي', duration: 'دائم' },
    ],
    patientAdvice: [
      'Lactulose آمن 100% للحامل ولمرضى الكلى والكبد؛ يبدأ مفعوله خلال 24–48 ساعة.',
    ],
    redFlags: ['ألم بطن حاد وانتفاخ وعدم خروج ريح (SBO)', 'قيء متكرر', 'دم بالبراز'],
  },
  {
    id: 'rx-16',
    title: 'الوقاية والعلاج من الغيبوبة الكبدية (HE Grade 1–2)',
    category: 'كبد وباطنة',
    rotation: 'internal',
    complaint: 'مريض تليف كبدي ببطء تركيز ورعشة رفرفية (Asterixis) وإمساك (بعد استبعاد نزيف وعدوى SBP)',
    prescription: [
      { drug: 'Lactulose (Sedalac شراب)', dose: '30ml كل 6–8 ساعات لتحقيق 2–3 مرات براز لين يومياً', duration: 'مستمر' },
      { drug: 'Rifaximin 550mg', dose: 'قرص كل 12 ساعة (للوقاية من التكرار)', duration: 'مستمر' },
    ],
    patientAdvice: [
      'لا تمنع البروتين تماماً عن مريض الكبد؛ البقوليات والألبان والبيض مسموحون باعتدال، والأهم عدم الإمساك!',
    ],
    redFlags: ['Melena أو قيء دموي (أخطر محفز)', 'حمى وألم بطن (SBP)', 'نوم عميق لا يستجيب'],
  },

  // 17-22: UTI, Renal & Stones
  {
    id: 'rx-17',
    title: 'التهاب المثانة البسيط في السيدات (Uncomplicated Cystitis)',
    category: 'مسالك وبول',
    rotation: 'internal',
    complaint: 'حرقان وتكرار البول بدون حمى أو ألم في الجنب (غير حامل)',
    prescription: [
      { drug: 'Ciprofar 500mg (أو Nitrofurantoin 100mg)', dose: 'Ciprofar كل 12 ساعة 3 أيام، أو Macrofurin كل 12 ساعة 5 أيام', duration: '3–5 أيام' },
      { drug: 'Cetal 500mg', dose: 'قرصان عند الألم أو الحرقان', duration: '3 أيام' },
      { drug: 'فوار أملاح البول (مثل Epimag/Uvinone)', dose: 'كيس على نصف كوب ماء 3 مرات', duration: '5 أيام' },
    ],
    patientAdvice: [
      'اشربي 2–3 لتر ماء يومياً ولا تحبسي البول.',
    ],
    redFlags: ['حمى ورعشة وألم بالجنب (Pyelonephritis)', 'قيء مستمر', 'وجود حمل (استبدل Ciprofar فوراً!)'],
  },
  {
    id: 'rx-18',
    title: 'عدوى المسالك البولية في الحامل (UTI in Pregnancy)',
    category: 'مسالك وحمل',
    rotation: 'obgyn',
    complaint: 'حرقان وتكرار بول أو صديد بالبول في سيدة حامل بدون حمى',
    prescription: [
      { drug: 'Augmentin 1g أو Cefixime 400mg (Suprax)', dose: 'Augmentin كل 12 ساعة، أو Suprax قرص يومياً', duration: '7 أيام' },
      { drug: 'Cetal 500mg', dose: 'قرصان عند اللزوم للألم', duration: 'عند اللزوم' },
    ],
    patientAdvice: [
      'علاج صديد البول في الحامل إجباري حتى بدون أعراض لحماية الجنين من الولادة المبكرة؛ ممنوع تماماً Ciprofar!',
    ],
    redFlags: ['حمى ورعشة وألم بالجنب (حجز و Xone وريدي)', 'انقباضات رحمية'],
  },
  {
    id: 'rx-19',
    title: 'التهاب حوض الكلية الحاد البسيط (Pyelonephritis)',
    category: 'مسالك وبول',
    rotation: 'emergency',
    complaint: 'حرارة عالية + رعشة + ألم حاد بالجنب (Renal angle tenderness) بدون قيء مستمر أو صدمة',
    prescription: [
      { drug: 'Xone 1g (Ceftriaxone) جرعة أولى STAT ثم Ciprofar', dose: '1g IV ثم Ciprofar 500mg كل 12 ساعة', duration: '7–10 أيام' },
      { drug: 'Perfalgan / Cetal', dose: '1g كل 6 ساعات للحرارة والألم', duration: '5 أيام' },
    ],
    patientAdvice: [
      'لو وُجد قيء مستمر أو حمل أو سكر غير منتظم أو انسداد بسونار الكلى: يُحجز المريض لمحاليل ومضاد وريدي.',
    ],
    redFlags: ['انخفاض الضغط (Urosepsis)', 'حصوة سادة للحالب مع صديد (طوارئ مسالك!)'],
  },
  {
    id: 'rx-20',
    title: 'المغص الكلوي الحاد (Renal Colic)',
    category: 'مسالك وطوارئ',
    rotation: 'emergency',
    complaint: 'ألم مفاجئ حاد بالجنب يمتد للأربية مع غثيان وبول مدمم (تأكد من وظائف الكلى KFT)',
    prescription: [
      { drug: 'Voltaren 75mg IM (أو Ketolac) — إن كانت الكلى سليمة', dose: 'أمبول عضلي STAT (الخيار الأقوى للمغص الكلوي)', duration: 'عند اللزوم' },
      { drug: 'Perfalgan 1g IV', dose: 'البديل الآمن لمرضى الكلى والضغط وقرحة المعدة', duration: 'كل 8 ساعات' },
      { drug: 'Danset 4mg + Tamsulosin 0.4mg', dose: 'Tamsulosin مساءً لتسهيل نزول الحصوة (<10mm)', duration: '14 يوم' },
    ],
    patientAdvice: [
      'اشرب سوائل معتدلة؛ الإفراط في شرب الماء وسط نوبة المغص الحادة قد يزيد الألم.',
    ],
    redFlags: ['حمى ورعشة مع الحصوة (Pyonephrosis — طوارئ تصريف عاجل!)', 'انقطاع البول أو كلية وحيدة'],
  },
  {
    id: 'rx-21',
    title: 'نوبة النقرس الحادة (Acute Gout Flare)',
    category: 'عظام وباطنة',
    rotation: 'internal',
    complaint: 'تورم واحمرار وسخونة مفاجئة بإصبع القدم الكبير أو الركبة ليلاً',
    prescription: [
      { drug: 'Cataflam 50mg (أو Brufen 600mg)', dose: 'كل 8–12 ساعة بعد الأكل (إن الكلى سليمة)', duration: '5–7 أيام' },
      { drug: 'Colchicine 0.5mg', dose: 'قرصان فوراً ثم قرص بعد ساعة ثم قرص كل 12 ساعة', duration: '3–5 أيام' },
      { drug: 'Solupred / Hostacortin 30mg', dose: 'البديل الآمن لو مريض كلى أو قرحة معدة!', duration: '5 أيام' },
    ],
    patientAdvice: [
      'ممنوع تماماً بدء Zyloric (Allopurinol) أو إيقافه أثناء النوبة الحادة! ابدأه بعد هدوء النوبة بأسبوعين.',
    ],
    redFlags: ['حمى عالية وشك في عدوى مفصل صديدي (Septic Arthritis ← بزل المفصل فوراً!)'],
  },
  {
    id: 'rx-22',
    title: 'إكثار حمض البوليك المزمن (Chronic Hyperuricemia)',
    category: 'باطنة وعظام',
    rotation: 'internal',
    complaint: 'نوبات نقرس متكررة (> مرتين/سنة) أو حصوات يوريك أو تكتلات (Tophi)',
    prescription: [
      { drug: 'Zyloric 100mg ثم 300mg', dose: '100mg يومياً أول أسبوعين ثم ترفع تدريجياً', duration: 'مستمر' },
      { drug: 'Colchicine 0.5mg وقائي', dose: 'قرص مرة واحدة يومياً أول 3 شهور لمنع النوبات', duration: '3 شهور' },
    ],
    patientAdvice: [
      'قلل اللحوم الحمراء والكبدة والسردين والعصائر المحلاة بالفركتوز، وأكثر من الماء.',
    ],
    redFlags: ['ظهور طفح جلدي أو تقشير بعد Zyloric ← أوقفه فوراً وراجع الطبيب'],
  },

  // 23-28: Cardiovascular, Endocrine & Anemia
  {
    id: 'rx-23',
    title: 'الإلحاح الضغطي بدون تلف أعضاء (Hypertensive Urgency)',
    category: 'ضغط وطوارئ',
    rotation: 'emergency',
    complaint: 'ضغط 185/110 صداع خفيف فقط، بدون ألم صدر أو نهجان أو تغير وعي أو نزيف (تقييم هادئ!)',
    prescription: [
      { drug: 'راحة 30 دقيقة بهدوء + استعادة دواء المريض المعتاد', dose: 'غالباً نسي قرصه المعتاد', duration: 'فوري' },
      { drug: 'Capoten 25mg بلعاً (أو Epilat 10mg بلعاً)', dose: 'قرص واحد مع قياس الضغط بعد ساعة', duration: 'جرعة إلحاح' },
    ],
    patientAdvice: [
      'الهدف خفض الضغط تدريجياً خلال 24–48 ساعة! إياك والهبوط المفاجئ للضغط في الاستقبال.',
    ],
    redFlags: ['ألم صدر أو ضيق نفس', 'زغللة مفاجئة أو ضعف نصف الجسم', 'حمل (ممنوع Capoten فوراً!)'],
  },
  {
    id: 'rx-24',
    title: 'الوقاية الثانوية بعد جلطة القلب (Post-ACS Discharge)',
    category: 'قلب وباطنة',
    rotation: 'internal',
    complaint: 'مريض خرج بعد قسطرة ودعامة دوائية (DES)',
    prescription: [
      { drug: 'Aspocid 75mg', dose: 'قرص يومياً مدى الحياة', duration: 'مستمر' },
      { drug: 'Plavix 75mg (أو Brilique 90mg)', dose: 'Plavix يومياً (أو Brilique كل 12 ساعة)', duration: '12 شهر إلزامي' },
      { drug: 'Ator 40–80mg + Concor 2.5–5mg', dose: 'Ator مساءً و Concor صباحاً', duration: 'مستمر' },
      { drug: 'Controloc 40mg (وليس Omeprazole!)', dose: 'قرص قبل الفطار لحماية المعدة', duration: 'مستمر مع DAPT' },
    ],
    patientAdvice: [
      'أهم وصية: ممنوع إيقاف Plavix أو Brilique قبل سنة بأي حال إلا بأمر استشاري القلب!',
    ],
    redFlags: ['رجوع ألم الصدر > 15 دقيقة', 'نزيف هضمي أو Melena'],
  },
  {
    id: 'rx-25',
    title: 'أنيميا نقص الحديد بالبالغين والحوامل (IDA)',
    category: 'دم وباطنة',
    rotation: 'internal',
    complaint: 'دوخة وشحوب ونهجان مع Hb منخفض و MCV < 80 و Ferritin منخفض',
    prescription: [
      { drug: 'Haemojet / Ferose أو Feroglobin', dose: 'كبسولة إلى كبسولتين يومياً (عنصر حديد 100–200mg)', duration: '3–6 شهور' },
      { drug: 'Cetal عند اللزوم (تجنب المسكنات)', dose: 'تجنب أسباب نزيف المعدة', duration: 'وقائي' },
    ],
    patientAdvice: [
      'يُؤخذ مع عصير برتقال/ليمون؛ تجنب الشاي والقهوة والألبان والكالسيوم قبل الحديد وبعده بساعتين.',
      'البراز سيصبح داكن اللون وهذا طبيعي تماماً؛ استمر 3 شهور بعد تحسن الهيموجلوبين لملء المخازن.',
    ],
    redFlags: ['براز زفتي Melena', 'Hb < 7 مع نهجان أو ألم صدر (حجز لنقل دم)', 'أنيميا بدون سبب في رجل أو سيدة بعد انقطاع الطمث (منظار لاستبعاد نزيف صامت)'],
  },
  {
    id: 'rx-26',
    title: 'هبوط السكر الحاد لمريض واعٍ vs فاقد وعي (Hypoglycemia)',
    category: 'سكر وطوارئ',
    rotation: 'emergency',
    complaint: 'عرق بارد، رعشة، خفقان، أو تغير وعي مع RBS < 70 mg/dL',
    prescription: [
      { drug: 'لو واعٍ: قاعدة 15–15', dose: '15 جم سكر سريع (نصف كوب عصير أو 3 ملاعق سكر) وقِس بعد 15 دقيقة', duration: 'فوري' },
      { drug: 'لو فاقد الوعي: Dextrose 50% أو 10% IV', dose: '50ml Dextrose 50% وريدي ببطء ثم محلول D10% ومتابعة RBS كل ساعة', duration: 'طوارئ' },
    ],
    patientAdvice: [
      'لو المريض بياخد أقراص سلفونيل يوريا (مثل Amaryl/Diamicron) يحتاج ملاحظة 24 ساعة في المستشفى لأن الهبوط يتكرر!',
    ],
    redFlags: ['عدم عودة الوعي بعد تصحيح السكر', 'تكرار الهبوط بسبب قصور كلى أو جرعة إنسولين خاطئة'],
  },
  {
    id: 'rx-27',
    title: 'قصور الغدة الدرقية الأولي (Hypothyroidism)',
    category: 'باطنة وغدد',
    rotation: 'internal',
    complaint: 'خمول، زيادة وزن، برودة، إمساك مع TSH مرتفع و Free T4 منخفض',
    prescription: [
      { drug: 'Eltroxin / Levothyroxine 50mcg', dose: 'قرص صباحاً على معدة فارغة قبل الفطار بنصف ساعة بالماء فقط', duration: 'مستمر' },
    ],
    patientAdvice: [
      'افصل بينه وبين الحديد والكالسيوم وأدوية المعدة (Controloc) 4 ساعات على الأقل.',
      'أعد تحليل TSH بعد 6–8 أسابيع لضبط الجرعة؛ وممنوع إيقافه أثناء الحمل بل تزيد الجرعة غالباً!',
    ],
    redFlags: ['في كبار السن ومرضى القلب ابدأ بجرعة صغيرة (25mcg) لتجنب الذبحة الصدرية'],
  },
  {
    id: 'rx-28',
    title: 'ضغط الحمل المستقر (Chronic / Gestational HTN)',
    category: 'نسا وحمل',
    rotation: 'obgyn',
    complaint: 'ضغط 145/95 في حامل بدون زلال بالبول أو أعراض خطورة',
    prescription: [
      { drug: 'Aldomet 250mg (Methyldopa)', dose: 'قرص كل 8–12 ساعة', duration: 'طوال الحمل' },
      { drug: 'Epilat Retard 20mg (Nifedipine LA)', dose: 'يُضاف قرص كل 12 ساعة لو الضغط ما زال > 140/90', duration: 'طوال الحمل' },
    ],
    patientAdvice: [
      'ممنوع تماماً Capoten و Tritace وأدوية ARB أثناء الحمل!',
      'قيسي الضغط والزلال بانتظام وتوجهي للاستقبال فوراً لو ظهر صداع أو زغللة أو ألم بفم المعدة.',
    ],
    redFlags: ['BP ≥ 160/110', 'صداع شديد أو ومضات ضوء', 'ألم الربع العلوي الأيمن (Pre-eclampsia)'],
  },

  // 29-34: Pediatrics
  {
    id: 'rx-29',
    title: 'النزلة المعوية في الأطفال بدون جفاف / جفاف خفيف (Plan A)',
    category: 'أطفال',
    rotation: 'pediatrics',
    complaint: 'طفل 10 كجم بإسهال مائي نشيط ويشرب جيداً',
    prescription: [
      { drug: 'Lohidran / Rehydrozinc (ORS)', dose: '50–100ml بالملعقة بعد كل مرة إسهال', duration: 'حتى التوقف' },
      { drug: 'Sulfozinc شراب (زنك)', dose: '5ml (20mg) مرة واحدة يومياً (2.5ml تحت 6 شهور)', duration: '10–14 يوم' },
      { drug: 'Danset شراب (عند القيء فقط)', dose: 'جرعة واحدة للوزن لتسهيل تقبل ORS', duration: 'عند اللزوم' },
    ],
    patientAdvice: [
      'استمري في الرضاعة الطبيعية؛ ولا تعطي Primperan ولا مضادات إسهال مثل Imodium.',
    ],
    redFlags: ['خمول شديد وصعوبة الإيقاظ', 'دم بالبراز', 'جفاف الفم وبكاء بدون دموع أو قلة البول'],
  },
  {
    id: 'rx-30',
    title: 'خافض الحرارة الآمن في الأطفال (Fever Management)',
    category: 'أطفال',
    rotation: 'pediatrics',
    complaint: 'طفل يعاني من حمى > 38°م مع ألم أو إجهاد',
    prescription: [
      { drug: 'Cetal / Paramol شراب أو لبوس', dose: '15mg/kg كل 6 ساعات (مثلاً لطفل 10 كجم: 6ml شراب 250mg/5ml أو 12.5ml شراب 120mg/5ml)', duration: 'عند اللزوم' },
      { drug: 'Brufen شراب (فوق 6 شهور، لو مفيش جفاف أو ربو)', dose: '10mg/kg كل 8 ساعات بعد الأكل', duration: 'عند اللزوم' },
    ],
    patientAdvice: [
      'كمادات ماء فاتر من الحنفية (وليس مثلجاً ولا كحول!) تحت الإبط والفخذين.',
      'ممنوع تماماً لبوس Voltaren أو حقن المسكنات للأطفال في الجفاف أو دون استشارة الطبيب!',
    ],
    redFlags: ['طفل عمره < 3 شهور وحرارة ≥ 38°م (حجز وفحوصات Sepsis فوراً!)', 'طفح جلدي لا يختفي بالضغط', 'تشنج أو تيبس رقبة'],
  },
  {
    id: 'rx-31',
    title: 'التهاب الحنجرة التنفسي بالأطفال (Croup)',
    category: 'أطفال وطوارئ',
    rotation: 'pediatrics',
    complaint: 'طفل 1–3 سنوات بسعال نباحي كـ نباح الكلب (Barking cough) ليلاً وبحة صوت',
    prescription: [
      { drug: 'Solu-Cortef / Dexamethasone 0.6mg/kg', dose: 'جرعة واحدة فموية أو عضلية (الأساس الأهم في Croup!)', duration: 'جرعة واحدة' },
      { drug: 'نيبولايزر Pulmicort (أو Adrenaline بالاستقبال إذا Stridor أثناء الراحة)', dose: '2mg في نيبولايزر بالاستقبال عند اللزوم', duration: 'طوارئ' },
    ],
    patientAdvice: [
      'حافظي على هدوء الطفل لأن البكاء يزيد Stridor؛ لو يوجد Stridor أثناء الراحة فالمستشفى إجبارية.',
    ],
    redFlags: ['Stridor مسموع والطفل ساكن (Severe Croup)', 'زرقة وسحب ضلوع', 'سيلان لعاب وعدم قدرة على البلع (Epiglottitis)'],
  },
  {
    id: 'rx-32',
    title: 'الالتهاب الشعبي الحاد بالرضّع (Acute Bronchiolitis)',
    category: 'أطفال',
    rotation: 'pediatrics',
    complaint: 'رضيع تحت سنتين بأول مرة رشح ثم نهجان و Wheezing وكراكلز (RSV غالباً)',
    prescription: [
      { drug: 'Normal Saline نقط وتشفيط أنف', dose: 'قبل كل رضعة ونوم (فتح الأنف يحسن 50% من الرضّع!)', duration: 'يومي' },
      { drug: 'أكسجين (فقط بالمستشفى إذا SpO2 < 92%)', dose: 'الدعم الأساسي والسوائل الصغيرة المتكررة', duration: 'حسب الحاجة' },
    ],
    patientAdvice: [
      'في التهاب الشعيبات الفيروسي لا تفيد المضادات الحيوية ولا الكورتيزون روتينياً؛ المراقبة والتغذية والشفط هي الأساس.',
    ],
    redFlags: ['RR > 60 أو توقف تنفس (Apnea)', 'SpO2 < 92%', 'رفض الرضاعة < 50% من المعتاد'],
  },
  {
    id: 'rx-33',
    title: 'ديدان البطن في الأطفال (Enterobius / Pinworms)',
    category: 'أطفال',
    rotation: 'pediatrics',
    complaint: 'حكة شرجية ليلية عند الطفل مع رؤية ديدان بيضاء دقيقة كالفتلة',
    prescription: [
      { drug: 'Flubendazole (Fluvermal شراب/أقراص) أو Albendazole', dose: '5ml جرعة واحدة تُكرر بعد أسبوعين لجميع أفراد الأسرة!', duration: 'جرعة + إعادة يوم 14' },
    ],
    patientAdvice: [
      'تقليم الأظافر، غسل الملابس الداخلية والملاءات بماء ساخن، وعلاج كل الأسرة في نفس اليوم لمنع العدوى.',
    ],
    redFlags: ['ألم بطن حاد شديد أو التواء أو فقر دم شديد'],
  },
  {
    id: 'rx-34',
    title: 'القُلاع الفموي الفطري بالرضّع (Oral Thrush)',
    category: 'أطفال',
    rotation: 'pediatrics',
    complaint: 'بقع بيضاء متماسكة على اللسان والخد لا تنمسح بسهولة بقطنة مبللة',
    prescription: [
      { drug: 'Daktarin Oral Gel (Miconazole) أو Nystatin نقط', dose: 'ربع ملعقة صغيرة أو نقط بعد الرضاعة 4 مرات (تجنب Daktarin تحت 4 شهور، استخدم Nystatin تحت 4 شهور!)', duration: '7–10 أيام' },
    ],
    patientAdvice: [
      'غلي الحلمات واللهايات وعلاج حلمة الأم إذا كانت ترضع طبيعياً حتى لا تتكرر العدوى.',
    ],
    redFlags: ['رفض الرضاعة تماماً', 'عدم التحسن أو انتشار فطري متكرر (افحص المناعة)'],
  },

  // 35-40: Surgery, Ortho, Derm & OB/GYN
  {
    id: 'rx-35',
    title: 'صدمة الحساسية المفرطة والارتيكاريا الحادة (Anaphylaxis vs Urticaria)',
    category: 'طوارئ وحساسية',
    rotation: 'emergency',
    complaint: 'طفح جلدي أحمر حاكّ فجأة؛ هل معه ضيق تنفس أو تورم شفتين/لسان أو هبوط ضغط؟',
    prescription: [
      { drug: 'لو Anaphylaxis: Adrenaline 0.5mg IM STAT', dose: 'في منتصف الفخذ الجانبي (أطفال 0.01mg/kg) + أكسجين + Normal Saline', duration: 'طوارئ فورية' },
      { drug: 'لو ارتيكاريا جلدية فقط: Zyrtec / Telfast + Solu-Cortef', dose: 'Telfast 180mg يومياً + Predsol/Solupred 3–5 أيام في الشديدة', duration: '5–7 أيام' },
    ],
    patientAdvice: [
      'لا تكتفِ بأمبول Avil و Dexamethasone في صدمة الحساسية! الأدرينالين العضلي هو المنقذ الوحيد للحياة.',
    ],
    redFlags: ['بحة صوت أو Stridor', 'Wheezing وهبوط ضغط', 'قيء وألم بطن بعد حقنة أو أكلة'],
  },
  {
    id: 'rx-36',
    title: 'الخرّاج الجلدي والدمّل الصديدي (Skin Abscess / Boil)',
    category: 'جراحة وجلدية',
    rotation: 'surgery',
    complaint: 'تورم مؤلم ساخن ومموج (Fluctuant) ممتلئ بالصديد تحت الجلد',
    prescription: [
      { drug: 'الفتح والتصريف الجراحي (I&D) أولاً!', dose: 'تحت مخدر موضعي وتنظيف بالملح والبيتادين مع فتيل شاش', duration: 'إجراء أساسي' },
      { drug: 'Fucidin كريم + Augmentin 1g (فقط لو فيه Cellulitis أو سكر)', dose: 'Fucidin حول الجرح + مضاد حيوي 5 أيام عند اللزوم', duration: '5–7 أيام' },
      { drug: 'Perfalgan / Cetal 500mg', dose: 'كل 6 ساعات للألم', duration: '3 أيام' },
    ],
    patientAdvice: [
      'المضاد الحيوي وحده بدون فتح الخرّاج لن يشفي الصديد المحبوس! افحص السكر RBS لو الخراريج متكررة.',
    ],
    redFlags: ['احمرار ينتشر سريعاً (Cellulitis)', 'خراج في مثلث الخطر بالوجه', 'حرارة مرتفعة ورعشة'],
  },
  {
    id: 'rx-37',
    title: 'الجروح البسيطة الملوثة (Lacerated Wound & Tetanus)',
    category: 'جراحة وطوارئ',
    rotation: 'surgery',
    complaint: 'جرح قطعي باليد أو الساق من معدن أو زجاج يحتاج غرزاً وتنظيفاً',
    prescription: [
      { drug: 'غسيل غزير بـ Normal Saline + Betadine على الجلد المحيط', dose: 'أهم خطوة لمنع عدوى الجرح!', duration: 'فوري' },
      { drug: 'Tetanus Toxoid 0.5ml IM', dose: 'إذا آخر تطعيم > 5 سنوات في جرح ملوث (أو > 10 في نظيف)', duration: 'جرعة واحدة' },
      { drug: 'Augmentin / Hibiotic 1g (للجروح الملوثة/العضّات) + Cetal', dose: 'كل 12 ساعة 5 أيام + مسكن Cetal/Voltaren', duration: '5 أيام' },
    ],
    patientAdvice: [
      'حافظ على الجرح جافاً ونظيفاً أول 48 ساعة، وارجع في الموعد المحدد لفك الغرز.',
    ],
    redFlags: ['ألم نبضي يتصاعد بعد 3 أيام مع صديد', 'فقدان الإحساس أو الحركة بالأصابع (إصابة عصب أو وتر!)'],
  },
  {
    id: 'rx-38',
    title: 'الالتواء البسيط وألم أسفل الظهر الحاد (Ankle Sprain / Low Back Pain)',
    category: 'عظام وطوارئ',
    rotation: 'surgery',
    complaint: 'التواء كاحل أو شد عضلي بأسفل الظهر بعد حمل ثقيل بدون تنميل أو كسر',
    prescription: [
      { drug: 'Voltaren / Cataflam 50mg (أو Cetal للضغط/الكلى)', dose: 'قرص بعد الأكل مرتين يومياً', duration: '5 أيام' },
      { drug: 'باسط عضلات (مثل Myolgin / Dimra)', dose: 'قرص مساءً أو كل 12 ساعة لألم الظهر', duration: '5 أيام' },
      { drug: 'بروتوكول RICE للكاحل + رباط ضاغط', dose: 'راحة، كمادات ثلج 15 دقيقة، رباط، رفع الساق', duration: 'أول 48 ساعة' },
    ],
    patientAdvice: [
      'في ألم الظهر الحاد استمر في الحركة الخفيفة ولا تنم في السرير أكثر من يومين.',
    ],
    redFlags: ['احتباس بول أو تنميل منطقة السرج (Cauda Equina — طوارئ مخ وأعصاب!)', 'عدم القدرة على المشي 4 خطوات (Ottawa Ankle Rules ← أشعة X-ray)'],
  },
  {
    id: 'rx-39',
    title: 'التهابات المهبل الفطرية والبكتيرية (Vaginitis)',
    category: 'نساء وتوليد',
    rotation: 'obgyn',
    complaint: 'فطرية: إفرازات بيضاء متجبنة + حكة شديدة · بكتيرية: إفرازات رمادية برائحة سمك',
    prescription: [
      { drug: 'للفطرية: Gyno-Daktarin (Miconazole) لبوس مهبلي + كريم', dose: 'لبوسة مساءً لمدة 3–7 أيام (آمنة للحامل)', duration: '3–7 أيام' },
      { drug: 'للبكتيرية (BV): Flagyl 500mg (أو Amrizole)', dose: 'قرص كل 12 ساعة لمدة 7 أيام', duration: '7 أيام' },
    ],
    patientAdvice: [
      'تجنبي الدش المهبلي والصابون المعطر؛ ارتدي ملابس قطنية فقط.',
    ],
    redFlags: ['حرارة + ألم أسفل البطن وعند تحريك عنق الرحم (PID)', 'نزيف مهبلي غير طبيعي'],
  },
  {
    id: 'rx-40',
    title: 'نزيف ما بعد الولادة الأولي (PPH Initial Bundle)',
    category: 'نساء وطوارئ',
    rotation: 'obgyn',
    complaint: 'نزيف مهبلي > 500ml بعد ولادة طبيعية أو > 1000ml بعد قيصرية (أشيع سبب: ارتخاء الرحم Tone)',
    prescription: [
      { drug: 'Syntocinon (Oxytocin) 20–40 IU', dose: 'في لتر Normal Saline أو Ringer بالتنقيط + تدليك الرحم وتفريغ المثانة', duration: 'طوارئ فورية' },
      { drug: 'Kapron (Tranexamic Acid) 1g IV', dose: 'وريدي ببطء خلال 10 دقائق خلال أول 3 ساعات', duration: 'طوارئ' },
      { drug: 'Misotac 800mcg شرجي (و Methergin 0.2mg IM فقط لو مفيش ضغط!)', dose: '4 أقراص شرجياً + فحص التمزقات وبقايا المشيمة', duration: 'طوارئ' },
    ],
    patientAdvice: [
      'افتح كانيولتين 16G–18G فوراً، اسحب فصيلة ومطابقة دم CBC، وركب قسطرة فولي لمتابعة إدرار البول!',
    ],
    redFlags: ['تسارع نبض > 110 وهبوط ضغط (Shock Index ≥ 1.0 ← نقل دم واستدعاء استشاري النسا فوراً)'],
  },
];
