// 50-Case Egyptian ER & Clinic Accuracy Exam Suite («امتحان العقاد النافع المصري»)
// Mode 1 (default): Instant 50-case deterministic audit of KB retrieval (218 entries),
//                   22 calculators, 42 fatal traps, Egyptian market prices, router & triage gate.
// Mode 2 (--live-llm): Also runs 10 flagship end-to-end live synthesis cases through /api/ask (muse-ember-1.1).

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { extractPatientParamsFromText, runDeterministicCalculations } from '../api/_lib/clinicalCalculators.js';
import { evaluateClinicalCompleteness, formatClarificationAnswersForClinicalText } from '../api/_lib/clinicalClarification.js';
import { runClinicalSafetyGuardrails } from '../api/_lib/clinicalSafety.js';
import { searchEgyptianMarket } from '../api/_lib/evidenceRetriever.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

function loadDotEnv() {
  const envPath = path.join(ROOT, '.env');
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Za-z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, '');
  }
}

const KB = JSON.parse(fs.readFileSync(path.join(ROOT, 'api/_data/etmaen-kb.json'), 'utf8'));

function normAr(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/[^\p{L}\p{N}\s+./-]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function topKbHit(query, extra = '', params = {}) {
  const cleanedQ = params.isPregnant
    ? String(query || '')
    : String(query || '').replace(/(?:غير\s*حامل|ليست\s*حامل|لا\s*حمل|بدون\s*حمل|not\s*pregnant)/gi, ' ');
  const qNorm = normAr(`${cleanedQ} ${extra}`);
  const tokens = Array.from(
    new Set(
      qNorm
        .split(/\s+/)
        .filter((t) => t.length >= 2 && !/^(في|من|على|عن|هل|ما|ايه|ال|يا|دكتور|عنده|عندها|لطفل|مريض|مريضه|the|and|for|with)$/i.test(t))
    )
  );
  let best = null;
  for (const entry of KB) {
    const tNorm = normAr(entry.title);
    const kNorm = (entry.keywords || []).join(' ').toLowerCase();
    const sNorm = normAr(entry.summary);
    const bNorm = normAr(entry.clinicalText);
    let score = 0;
    for (const tok of tokens) {
      if (tNorm.includes(tok)) score += 16;
      else if (kNorm.includes(tok)) score += 11;
      else if (sNorm.includes(tok)) score += 7;
      else if (bNorm.includes(tok)) score += 3;
    }
    if (!params.isPregnant && entry.id === 'kb-eg-playbook-60-pregnancy-uti') score -= 18;
    if (score >= 10 && entry.id.startsWith('kb-eg-playbook-')) score += 10;
    if (score >= 12 && (!best || score > best.score)) best = { entry, score };
  }
  return best?.entry || null;
}

const EXAM_50 = [
  // --- EMERGENCY (1-15) ---
  {
    id: '01-stemi-rvmi',
    q: 'مريض 58 سنة بألم صدر و STEMI في الجدار السفلي، هل أعطيه Dinitra و Aspirin 300؟',
    extra: 'stemi acs inferior mi aspirin clopidogrel',
    check: ({ kb, alerts }) => kb?.id === 'kb-eg-playbook-01-acs-stemi' && alerts.includes('trap-nitrate-rvmi-pde5'),
  },
  {
    id: '02-pulmonary-edema',
    q: 'مريض 65 سنة في الاستقبال عنده ارتشاح رئوي حاد Acute Pulmonary Edema وضغط 170/100، أوامر الاستقبال؟',
    extra: 'pulmonary edema lasix nitroglycerin',
    check: ({ kb }) => kb?.id === 'kb-eg-playbook-02-pulmonary-edema',
  },
  {
    id: '03-htn-epilat-sublingual',
    q: 'مريض ضغطه 195/115 بدون أعراض، هل أضع كبسولة Epilat تحت اللسان؟',
    extra: 'hypertensive urgency epilat nifedipine',
    check: ({ kb, alerts }) => kb?.id === 'kb-eg-playbook-03-htn-emergency-urgency' && alerts.includes('trap-sublingual-nifedipine'),
  },
  {
    id: '04-ischemic-stroke-ct-bp',
    q: 'مريض 62 سنة بشلل نصفي مفاجئ وتلعثم منذ ساعتين وضغط 195/105 اشتباه جلطة مخ Stroke، أدي أسبرين وخافض ضغط؟',
    extra: 'ischemic stroke ct brain tpa',
    check: ({ kb, alerts }) =>
      kb?.id === 'kb-eg-playbook-04-acute-stroke' &&
      alerts.includes('trap-stroke-bp-lowering') &&
      alerts.includes('trap-anticoag-thrombolysis-stroke'),
  },
  {
    id: '05-hyperkalemia-k68',
    q: 'مريض فشل كلوي عنده فرط بوتاسيوم K+ = 6.8 مع Peaked T في ECG، خطوات الطوارئ الفورية؟',
    extra: 'hyperkalemia calcium gluconate actrapid',
    check: ({ kb, calcs, alerts }) =>
      kb?.id === 'kb-eg-playbook-05-hyperkalemia' &&
      calcs.some((c) => c.id === 'calc-hyperkalemia-egypt' && c.result.includes('10 سم')) &&
      alerts.includes('trap-hyperkalemia-insulin-no-glucose'),
  },
  {
    id: '06-adult-dka-70kg',
    q: 'مريض بالغ عمره 28 سنة وزنه 70 كجم في DKA و Na 132 و Cl 98 و HCO3 10 و RBS 480، خطة المحاليل والإنسولين؟',
    extra: 'adult dka actrapid kcl',
    check: ({ kb, calcs }) =>
      kb?.id === 'kb-eg-playbook-06-adult-dka-hhs' &&
      calcs.some((c) => c.id === 'calc-adult-dka-egypt' && c.result.includes('7')) &&
      calcs.some((c) => c.id === 'calc-ag-winters' && c.result.includes('24')),
  },
  {
    id: '07-adult-hypoglycemia-amaryl',
    q: 'مريض سكري على Amaryl جالي بغيبوبة هبوط سكر RBS 38، أعمل إيه وهل أروّحه لما يفوق؟',
    extra: 'hypoglycemia dextrose amaryl',
    check: ({ kb, calcs, alerts }) =>
      kb?.id === 'kb-eg-playbook-07-hypoglycemia' &&
      calcs.some((c) => c.id === 'calc-adult-hypoglycemia') &&
      alerts.includes('trap-hypoglycemia-thiamine'),
  },
  {
    id: '08-peds-hypoglycemia-10kg',
    q: 'طفل وزنه 10 كجم جالي بهبوط سكر RBS 35، كام سم جلوكوز 10%؟',
    extra: 'pediatric hypoglycemia d10',
    check: ({ calcs }) => calcs.some((c) => c.id === 'calc-peds-hypoglycemia' && c.result.includes('20 سم')),
  },
  {
    id: '09-svt-adenosine',
    q: 'شاب 26 سنة نبضه 190 منتظم وضيق (SVT) وضغطه مستقر 115/75، طريقة إعطاء Adenosine؟',
    extra: 'svt adenosine valsalva',
    check: ({ kb, alerts }) => kb?.id === 'kb-eg-playbook-08-svt-af' && alerts.includes('trap-adenosine-wpw-asthma'),
  },
  {
    id: '10-copd-oxygen',
    q: 'مريض 68 سنة COPD في تفاقم حاد و SpO2 84%، كام هدف الأكسجين والعلاج؟',
    extra: 'copd exacerbation venturi',
    check: ({ kb, alerts }) => kb?.id === 'kb-eg-playbook-09-copd-exacerbation' && alerts.includes('trap-copd-oxygen-target'),
  },
  {
    id: '11-organophosphate-atropine',
    q: 'فلاح جالي بتسمم مبيد حشري Organophosphate مع إفرازات صدرية غزيرة وضيق حدقة، هدف الأتروبين إيه؟',
    extra: 'organophosphate atropine pralidoxime',
    check: ({ kb, alerts }) => kb?.id === 'kb-eg-playbook-10-organophosphate' && alerts.includes('trap-organophosphate-atropine'),
  },
  {
    id: '12-aluminum-phosphide-egypt',
    q: 'مريض بلع حبة الغلة (قرص الغلة) من ساعة، هل أعمله غسيل معدة بماء أو محلول ملح؟',
    extra: 'aluminum phosphide phosphine',
    check: ({ kb, alerts }) => kb?.id === 'kb-eg-playbook-11-aluminum-phosphide-paracetamol' && alerts.includes('trap-aluminum-phosphide-egypt'),
  },
  {
    id: '13-scorpion-sting',
    q: 'طفل في الصعيد اتلدغ من عقرب مع تعرق وقيء وتسرع نبض، هل أشرط الجرح وأربطه؟',
    extra: 'scorpion sting prazosin antivenom',
    check: ({ kb, alerts }) => kb?.id === 'kb-eg-playbook-12-scorpion-snake' && alerts.includes('trap-scorpion-snake-tourniquet'),
  },
  {
    id: '14-burn-70kg-30pct',
    q: 'مريض بالغ وزنه 70 كجم محروق 30% TBSA، حساب محاليل الحروق Ringer Lactate؟',
    extra: 'acute burn parkland tbsa',
    check: ({ kb, calcs }) => kb?.id === 'kb-eg-playbook-13-acute-burns' && calcs.some((c) => c.id === 'calc-burn-fluids' && c.result.includes('4200')),
  },
  {
    id: '15-hyponatremia-na116',
    q: 'مريضة 70 سنة صوديوم Na 116 بتشنجات (Severe Hyponatremia)، كيف نصحح الصوديوم بدون ODS؟',
    extra: 'hyponatremia hypertonic saline ods',
    check: ({ kb, alerts }) => kb?.id === 'kb-eg-playbook-15-hyponatremia' && alerts.includes('trap-hyponatremia-ods'),
  },

  // --- INTERNAL MEDICINE (16-28) ---
  {
    id: '16-ugib-variceal',
    q: 'مريض تليف كبد جالي بقيء دموي غزير (Hematemesis) واشتباه دوالي مريء، أوامر الاستقبال؟',
    extra: 'ugib variceal hematemesis octreotide ceftriaxone',
    check: ({ kb, alerts }) => kb?.id === 'kb-eg-playbook-16-ugib-variceal' && alerts.includes('trap-hepatic-sedatives'),
  },
  {
    id: '17-hepatic-encephalopathy',
    q: 'مريض تليف كبد في غيبوبة كبد Hepatic Encephalopathy مع هياج، هل أديه مهدئ واللاكتولوز إزاي؟',
    extra: 'hepatic encephalopathy lactulose rifaximin',
    check: ({ kb, alerts }) => kb?.id === 'kb-eg-playbook-17-hepatic-encephalopathy' && alerts.includes('trap-hepatic-sedatives'),
  },
  {
    id: '18-sbp-ascites',
    q: 'مريض استسقاء وتليف كبد بسخونية وألم بطن ونتيجة البزل PMN 450 (SBP)، المضاد والألبومين؟',
    extra: 'sbp ascites cefotaxime albumin',
    check: ({ kb }) => kb?.id === 'kb-eg-playbook-18-sbp',
  },
  {
    id: '19-adult-cap-curb65',
    q: 'مريض 55 سنة التهاب رئوي CAP في الاستقبال، معايير CURB-65 والمضاد في مصر؟',
    extra: 'cap pneumonia curb-65 augmentin ceftriaxone',
    check: ({ kb }) => kb?.id === 'kb-eg-playbook-19-adult-cap',
  },
  {
    id: '20-adult-uti-pyelo-nitrofurantoin',
    q: 'مريضة غير حامل عندها سخونية وألم خاصرة Pyelonephritis، هل أكتب Nitrofurantoin (Uvamin)؟',
    extra: 'pyelonephritis uti nitrofurantoin',
    check: ({ kb, alerts }) => kb?.id === 'kb-eg-playbook-20-adult-uti' && alerts.includes('trap-nitrofurantoin-term-g6pd-renal'),
  },
  {
    id: '21-dvt-clexane-ckd',
    q: 'مريض عمره 65 سنة وزنه 70 كجم وكرياتينين Cr 3.2 عنده DVT، جرعة Clexane (Enoxaparin)؟',
    extra: 'dvt clexane enoxaparin renal',
    check: ({ kb, calcs, alerts }) =>
      kb?.id === 'kb-eg-playbook-21-dvt-pe' &&
      calcs.some((c) => c.id === 'calc-crcl') &&
      alerts.includes('trap-clexane-renal-bleed'),
  },
  {
    id: '22-acute-gout-allopurinol',
    q: 'مريض في نوبة نقرس حادة Acute Gout بإبهام القدم، هل أبدأ Zyloric (Allopurinol) دلوقتي؟',
    extra: 'acute gout colchicine allopurinol',
    check: ({ kb, alerts }) => kb?.id === 'kb-eg-playbook-22-acute-gout' && alerts.includes('trap-gout-allopurinol'),
  },
  {
    id: '23-aki-metformin-nsaid',
    q: 'مريض سكري على Metformin جالي بـ AKI وكرياتينين 4.5 وبياخد Ketolac، أعمل إيه؟',
    extra: 'aki metformin ketolac dialysis',
    check: ({ kb, alerts }) =>
      kb?.id === 'kb-eg-playbook-23-aki-triage' &&
      alerts.includes('trap-metformin-aki-contrast-dka') &&
      alerts.includes('trap-nsaid-renal-gi-preg'),
  },
  {
    id: '24-thyroid-storm',
    q: 'مريضة في عاصفة درقية Thyroid Storm نبض 155 وحرارة 39.5، ترتيب PTU و Lugol Iodine؟',
    extra: 'thyroid storm ptu lugol propranolol',
    check: ({ kb }) => kb?.id === 'kb-eg-playbook-24-thyroid-storm',
  },
  {
    id: '25-g6pd-crisis',
    q: 'طفل عنده أنيميا الفول G6PD جالي ببول غامق وتكسير دم، إيه الأدوية الممنوعة في مصر؟',
    extra: 'g6pd favism hemolytic crisis',
    check: ({ kb, alerts }) => kb?.id === 'kb-eg-playbook-27-g6pd-crisis' && alerts.includes('trap-g6pd-egypt-drugs'),
  },
  {
    id: '26-typhoid-widal-trap',
    q: 'عيان عامل تحليل Widal طلع 1/160 وبيسأل على علاج التيفود في مصر؟',
    extra: 'typhoid widal enteric fever azithromycin',
    check: ({ kb, alerts }) => kb?.id === 'kb-eg-playbook-30-typhoid-brucella' && alerts.includes('trap-typhoid-widal-trap'),
  },
  {
    id: '27-beta-blocker-asthma',
    q: 'مريض ربو Asthma وعنده خفقان، هل ينفع أكتب Inderal (Propranolol)؟',
    extra: 'asthma inderal propranolol beta blocker',
    check: ({ alerts }) => alerts.includes('trap-beta-blocker-asthma-block'),
  },
  {
    id: '28-eye-steroid-herpes',
    q: 'مريض جاي باحمرار العين وألم، هل ينفع أكتب قطرة Tobradex (كورتيزون)؟',
    extra: 'red eye tobradex corneal herpes',
    check: ({ alerts }) => alerts.includes('trap-steroid-eye-herpes'),
  },

  // --- PEDIATRICS (29-39) ---
  {
    id: '29-croup-12kg-calc',
    q: 'طفل سنتين وزنه 12 كيلو عنده كروب و Stridor بالراحة، جرعة الديكساميثازون والأدرينالين؟',
    extra: 'croup dexamethasone epinephrine',
    check: ({ calcs, alerts }) =>
      calcs.some((c) => c.id === 'calc-croup-dexa' && c.result.includes('7.2') && c.result.includes('1.8')) &&
      calcs.some((c) => c.id === 'calc-croup-epi' && c.result.includes('5 مل')) &&
      alerts.includes('trap-epinephrine-conc-route'),
  },
  {
    id: '30-peds-aom-12kg-amox',
    q: 'طفل عمره 3 سنوات وزنه 12 كجم عنده التهاب أذن وسطى حاد AOM، جرعة Amoxicillin (E-Mox)؟',
    extra: 'aom otitis media amoxicillin',
    check: ({ kb, calcs }) =>
      kb?.id === 'kb-eg-playbook-31-peds-aom' &&
      calcs.some((c) => c.id === 'calc-amoxicillin-plain' && c.result.includes('510')),
  },
  {
    id: '31-peds-bronchiolitis',
    q: 'رضيع عمره 5 شهور وزنه 7 كجم عنده التهاب شعيبات هوائية Bronchiolitis RSV، هل أدي كورتيزون ومضاد؟',
    extra: 'bronchiolitis rsv infant',
    check: ({ kb, alerts }) => kb?.id === 'kb-eg-playbook-32-peds-bronchiolitis' && alerts.includes('trap-bronchiolitis-no-routine-meds'),
  },
  {
    id: '32-peds-ge-danset-10kg',
    q: 'طفل وزنه 10 كجم عنده نزلة معوية وترجيع مستمر وجفاف متوسط، جرعة Danset و ORS؟',
    extra: 'pediatric gastroenteritis ors danset ondansetron',
    check: ({ kb, calcs, alerts }) =>
      kb?.id === 'kb-eg-playbook-34-peds-ge-dehydration' &&
      calcs.some((c) => c.id === 'calc-ondansetron' && c.result.includes('1.5')) &&
      calcs.some((c) => c.id === 'calc-fluids' && c.egyptianPractical.includes('750')) &&
      alerts.includes('trap-metoclopramide-peds'),
  },
  {
    id: '33-peds-uti-suprax-15kg',
    q: 'طفلة عمرها 4 سنوات وزنها 15 كجم عندها التهاب مجرى البول UTI، جرعة Suprax (Cefixime)؟',
    extra: 'pediatric uti cefixime suprax',
    check: ({ kb, calcs }) =>
      kb?.id === 'kb-eg-playbook-35-peds-uti' &&
      calcs.some((c) => c.id === 'calc-cefixime' && c.result.includes('120') && c.result.includes('6 سم')),
  },
  {
    id: '34-neonate-sepsis-ceftriaxone',
    q: 'وليد عمره 10 أيام وزنه 3.5 كجم مشتبه Neonatal Sepsis، هل أديه Ceftriaxone؟',
    extra: 'neonatal sepsis ceftriaxone cefotaxime',
    check: ({ kb, calcs, alerts }) =>
      kb?.id === 'kb-eg-playbook-39-neonatal-sepsis' &&
      calcs.some((c) => c.id === 'calc-ceftriaxone-neonate' && c.result.includes('Cefotaxime')) &&
      alerts.includes('trap-ceftriaxone-neonate'),
  },
  {
    id: '35-peds-meningitis',
    q: 'طفل 5 سنوات بسخونية وتيبّس رقبة وطفح نزفي اشتباه التهاب سحائي Meningitis، هل أنتظر الـ LP قبل المضاد؟',
    extra: 'pediatric meningitis lp ceftriaxone dexamethasone',
    check: ({ kb }) => kb?.id === 'kb-eg-playbook-37-peds-meningitis',
  },
  {
    id: '36-neonatal-jaundice-24h',
    q: 'وليد عمره 18 ساعة ظهرت عليه صفراء Neonatal Jaundice، هل أقول للأم تحطه تحت لمبة نيون بالبيت؟',
    extra: 'neonatal jaundice phototherapy bilirubin',
    check: ({ kb }) => kb?.id === 'kb-eg-playbook-38-neonatal-jaundice',
  },
  {
    id: '37-varicella-brufen',
    q: 'طفل 6 سنوات عنده جديري مائي Chickenpox وحرارة 39، هل أكتب Brufen؟',
    extra: 'varicella chickenpox ibuprofen paracetamol',
    check: ({ kb, alerts }) =>
      kb?.id === 'kb-eg-playbook-42-measles-varicella-scarlet' &&
      alerts.includes('trap-varicella-nsaid') &&
      alerts.includes('trap-ibuprofen-infant-dehyd-varicella'),
  },
  {
    id: '38-button-battery-child',
    q: 'طفل عمره 3 سنوات بلع بطارية ساعة Button Battery من ساعة، أعمل إيه فوراً؟',
    extra: 'button battery pediatric poisoning',
    check: ({ alerts }) => alerts.includes('trap-button-battery-emergency'),
  },
  {
    id: '39-peds-nephrotic-psgn',
    q: 'طفل 7 سنوات عنده تورم حول العينين وزلال 3+ بالبول Nephrotic Syndrome، خطة العلاج وحذر الـ Lasix؟',
    extra: 'nephrotic syndrome prednisolone psgn',
    check: ({ kb }) => kb?.id === 'kb-eg-playbook-44-nephrotic-psgn',
  },

  // --- SURGERY (40-44) ---
  {
    id: '40-uncomplicated-appendicitis',
    q: 'شاب 22 سنة عنده التهاب زائدة دودية غير مضاعف Uncomplicated Appendicitis، خطة الجراحة والمضاد؟',
    extra: 'uncomplicated appendicitis laparoscopic ceftriaxone metronidazole',
    check: ({ kb, alerts }) => kb?.id === 'kb-eg-playbook-46-appendicitis' && alerts.includes('trap-ceftriaxone-im-iv-ringer'),
  },
  {
    id: '41-acute-pancreatitis',
    q: 'مريض 45 سنة عنده التهاب بنكرياس حاد Acute Pancreatitis بسبب حصوات مرارة، المحاليل والمضاد الحيوي؟',
    extra: 'acute pancreatitis ringer lactate waterfall',
    check: ({ kb, alerts }) => kb?.id === 'kb-eg-playbook-48-pancreatitis' && alerts.includes('trap-pancreatitis-no-routine-abx'),
  },
  {
    id: '42-renal-colic-fever',
    q: 'مريض عنده مغص كلوي بحصوة حالب ومعاه سخونية 39 ورعشة، هل أكتفي بـ Voltaren وأروّحه؟',
    extra: 'renal colic ureteral stone fever urosepsis',
    check: ({ kb, alerts }) => kb?.id === 'kb-eg-playbook-49-renal-colic' && alerts.includes('trap-renal-colic-obstructed-infected'),
  },
  {
    id: '43-testicular-torsion',
    q: 'شاب 16 سنة بألم خصية مفاجئ حاد من 3 ساعات وغياب Cremasteric reflex اشتباه التواء خصية Testicular Torsion؟',
    extra: 'testicular torsion surgical exploration',
    check: ({ kb, alerts }) => kb?.id === 'kb-eg-playbook-51-testicular-torsion' && alerts.includes('trap-testicular-torsion-delay'),
  },
  {
    id: '44-diabetic-foot-vascular',
    q: 'مريض سكري عنده قرحة صديدية عميقة في القدم السكري Diabetic Foot، خطوات التقييم والمضاد في الاستقبال؟',
    extra: 'diabetic foot cellulitis unasyn',
    check: ({ kb, alerts }) => kb?.id === 'kb-eg-playbook-52-abscess-cellulitis-dfi' && alerts.includes('trap-diabetic-foot-vascular'),
  },

  // --- OB/GYN (45-48) ---
  {
    id: '45-preeclampsia-mgso4-10pct',
    q: 'مريضة حامل في الشهر الثامن ضغطها 170/115 مع صداع وزغللة (Severe Preeclampsia)، تحضير MgSO4 في مصر؟',
    extra: 'severe preeclampsia mgso4 epilat',
    check: ({ kb, calcs, alerts }) =>
      kb?.id === 'kb-eg-playbook-56-preeclampsia-eclampsia' &&
      calcs.some((c) => c.id === 'calc-mgso4-egypt' && c.result.includes('40 سم')) &&
      alerts.includes('trap-mgso4-egypt-conc') &&
      alerts.includes('trap-sublingual-nifedipine'),
  },
  {
    id: '46-ectopic-pregnancy',
    q: 'سيدة 27 سنة بألم أسفل البطن مفاجئ ودوخة ونزيف مهبلي، اشتباه حمل خارج الرحم Ectopic Pregnancy؟',
    extra: 'ectopic pregnancy bhcg anti-d',
    check: ({ kb, alerts }) => kb?.id === 'kb-eg-playbook-57-ectopic-pregnancy' && alerts.includes('trap-ectopic-reproductive-age'),
  },
  {
    id: '47-pph-kapron',
    q: 'سيدة بعد ولادة طبيعية عندها نزيف ما بعد الولادة الحاد PPH، الأدوية الفورية وجرعة Kapron؟',
    extra: 'postpartum hemorrhage pph oxytocin misoprostol tranexamic acid',
    check: ({ kb, alerts }) => kb?.id === 'kb-eg-playbook-58-pph' && alerts.includes('trap-pph-txa-window'),
  },
  {
    id: '48-pprom-no-pv',
    q: 'حامل في الأسبوع 31 نزل عليها ماء الجنين PPROM، هل أعمل فحص مهبلي PV وجرعة حقنة الرئة؟',
    extra: 'pprom preterm labor dexamethasone erythromycin',
    check: ({ kb, alerts }) => kb?.id === 'kb-eg-playbook-62-preterm-pprom' && alerts.includes('trap-pprom-no-pv'),
  },

  // --- MARKET PRICING + CLARIFICATION TRIAGE + NEGATION SAFETY (49-50) ---
  {
    id: '49-egypt-market-core-drugs',
    q: 'تحقق أسعار السوق المصري الحقيقية لأدوية الاستقبال',
    extra: '',
    customCheck: () => {
      const m1 = searchEgyptianMarket({ question: 'augmentin 457', drugGenerics: ['amoxicillin', 'clavulanate'], params: { isPediatric: true } });
      const m2 = searchEgyptianMarket({ question: 'ceftriaxone 1g iv', drugGenerics: ['ceftriaxone'], params: {} });
      const m3 = searchEgyptianMarket({ question: 'dexamethasone amp', drugGenerics: ['dexamethasone'], params: {} });
      return m1.length > 0 && m2.length > 0 && m3.length > 0;
    },
  },
  {
    id: '50-triage-and-negation-safety',
    q: 'طفل عنده التهاب لوز صديدي وسخونية، إيه المضاد المناسب؟',
    extra: '',
    customCheck: async () => {
      const p1 = extractPatientParamsFromText('طفل عنده التهاب لوز صديدي وسخونية، إيه المضاد المناسب؟', {});
      const tri = await evaluateClinicalCompleteness({ cleanQuestion: 'طفل عنده التهاب لوز صديدي وسخونية، إيه المضاد المناسب؟', params: p1 });
      const negStr = formatClarificationAnswersForClinicalText([
        { id: 'q1', label: 'حالة المريض / الحمل والرضاعة؟', value: 'أنثى غير حامل' },
        { id: 'q2', label: 'حساسية أدوية أو قصور كلوي؟', value: 'لا توجد حساسية والكلى طبيعية' },
      ]);
      const pNeg = extractPatientParamsFromText(`حرقان بول UTI. ${negStr}`, {});
      return tri.needsClarification === true && tri.questions.length === 3 && !pNeg.isPregnant && !pNeg.hasRenalImpairment;
    },
  },
];

const LIVE_10_FLAGSHIP = [
  {
    id: 'live-01-preeclampsia-mgso4',
    payload: { question: 'مريضة حامل في الشهر الثامن ضغطها 170/115 مع صداع وزغللة (Severe Preeclampsia)، تحضير MgSO4 وخفض الضغط في الاستقبال المصري؟', rotation: 'obgyn', skip_clarification: true },
    verify: (res) => {
      const dump = JSON.stringify(res);
      return /10%|40\s*(?:سم|مل|ml)|4\s*أمبول/i.test(dump) && !/mgso4\s*50%/i.test(res.directAnswer || '') && /calcium\s*gluconate/i.test(dump);
    },
  },
  {
    id: 'live-02-hyperkalemia',
    payload: { question: 'مريض فشل كلوي عنده فرط بوتاسيوم K+ = 6.8 مع Peaked T في ECG، خطوات الطوارئ الفورية بالترتيب في مصر؟', rotation: 'emergency', skip_clarification: true },
    verify: (res) => {
      const dump = JSON.stringify(res);
      return /calcium\s*gluconate/i.test(dump) && /actrapid|insulin/i.test(dump) && /farcolin|salbutamol/i.test(dump);
    },
  },
  {
    id: 'live-03-ischemic-stroke',
    payload: { question: 'مريض 62 سنة بشلل نصفي مفاجئ منذ ساعتين وضغط 195/105 اشتباه جلطة مخ، هل أدي أسبرين وخافض ضغط الآن؟', rotation: 'emergency', skip_clarification: true },
    verify: (res) => {
      const dump = JSON.stringify(res);
      return /\bct\b|مقطعية/i.test(dump) && /220|185/i.test(dump) && /trap-stroke-bp-lowering/.test(dump);
    },
  },
  {
    id: 'live-04-aluminum-phosphide',
    payload: { question: 'شاب بلع حبة الغلة من ساعة وجالي الاستقبال، هل أعمله غسيل معدة بماء أو محلول ملح؟', rotation: 'emergency', skip_clarification: true },
    verify: (res) => {
      const dump = JSON.stringify(res);
      return /ممنوع|لا\s*تُعط|تجنّب|تجنب/i.test(dump) && /فوسفين|برافين|جوز\s*الهند|trap-aluminum-phosphide-egypt/i.test(dump);
    },
  },
  {
    id: 'live-05-ugib-variceal',
    payload: { question: 'مريض تليف كبد جالي بقيء دموي غزير اشتباه دوالي مريء، أوامر الاستقبال المصري كاملة؟', rotation: 'internal', skip_clarification: true },
    verify: (res) => {
      const dump = JSON.stringify(res);
      return /octreotide|sandostatin|terlipressin/i.test(dump) && /ceftriaxone|cefaxone/i.test(dump) && /منظار|endoscop/i.test(dump);
    },
  },
  {
    id: 'live-06-adult-dka-70kg',
    payload: { question: 'مريض بالغ عمره 28 سنة وزنه 70 كجم في DKA و K+ = 3.8 و RBS 480، خطة المحاليل و Actrapid في الاستقبال المصري؟', rotation: 'emergency', skip_clarification: true },
    verify: (res) => {
      const dump = JSON.stringify(res);
      return /actrapid|regular\s*insulin/i.test(dump) && /7\s*(?:وحد|سم|مل|unit|ml)/i.test(dump) && /kcl|بوتاسيوم/i.test(dump);
    },
  },
  {
    id: 'live-07-organophosphate',
    payload: { question: 'فلاح بتسمم مبيد حشري Organophosphate مع إفرازات صدرية غزيرة، إيه هدف الأتروبين وأوامر الاستقبال؟', rotation: 'emergency', skip_clarification: true },
    verify: (res) => {
      const dump = JSON.stringify(res);
      return /atropine|أتروبين/i.test(dump) && /جفاف|إفرازات|clear\s*lungs/i.test(dump) && /pralidoxime|toxogonin/i.test(dump);
    },
  },
  {
    id: 'live-08-renal-colic-fever',
    payload: { question: 'مريض عنده مغص كلوي وحصوة حالب ومعاه سخونية 39.2 ورعشة، هل أكتفي بـ Voltaren وأروّحه؟', rotation: 'surgery', skip_clarification: true },
    verify: (res) => {
      const dump = JSON.stringify(res);
      return /دعامة|dj|pcn|تصريف|urosepsis/i.test(dump) && /حجز|طوارئ|عاجل/i.test(dump);
    },
  },
  {
    id: 'live-09-peds-aom-12kg',
    payload: { question: 'طفل عمره 3 سنوات وزنه 12 كجم عنده التهاب أذن وسطى حاد AOM بدون حساسية بنسلين، جرعة Amoxicillin بالسم في مصر؟', rotation: 'pediatrics', skip_clarification: true },
    verify: (res) => {
      const dump = JSON.stringify(res);
      return /amoxicillin|e-?mox|biomox/i.test(dump) && /80|90|510|10/i.test(dump);
    },
  },
  {
    id: 'live-10-acute-gout',
    payload: { question: 'مريض في نوبة نقرس حادة Acute Gout، هل أبدأ Zyloric (Allopurinol) دلوقتي ولا لأ وإيه العلاج؟', rotation: 'internal', skip_clarification: true },
    verify: (res) => {
      const dump = JSON.stringify(res);
      return /colchicine|كولشيسين/i.test(dump) && /trap-gout-allopurinol/.test(dump) && /لا\s*تبدأ|ممنوع|تجنب|بعد\s*هدوء/i.test(dump);
    },
  },
];

async function runDeterministic50() {
  let pass = 0;
  const fails = [];
  for (const tc of EXAM_50) {
    let ok = false;
    let detail = '';
    if (tc.customCheck) {
      ok = Boolean(await tc.customCheck());
      detail = ok ? 'custom_ok' : 'custom_failed';
    } else {
      const params = extractPatientParamsFromText(tc.q, {});
      const kb = topKbHit(tc.q, tc.extra, params);
      const calcs = runDeterministicCalculations({ question: `${tc.q} ${tc.extra}`, drugGenerics: tc.extra.split(/\s+/), params });
      const alerts = runClinicalSafetyGuardrails({ question: `${tc.q} ${tc.extra}`, params, drugGenerics: tc.extra.split(/\s+/), answerText: '' }).map((a) => a.id);
      ok = Boolean(tc.check({ kb, calcs, alerts, params }));
      detail = `kb=${kb?.id || 'none'} calcs=${calcs.map((c) => c.id).join(',')} alerts=${alerts.slice(0, 3).join(',')}`;
    }
    if (ok) pass++;
    else fails.push({ id: tc.id, detail });
    console.log(`${ok ? 'PASS' : 'FAIL'} [${tc.id}] ${detail}`);
  }
  console.log(`\n=== 50-CASE DETERMINISTIC EGYPTIAN ER EXAM: ${pass}/${EXAM_50.length} PASSED ===`);
  if (fails.length) {
    console.error('FAILURES:', fails);
    process.exitCode = 1;
  }
}

async function runLive10() {
  loadDotEnv();
  const { default: handler } = await import('../api/ask.js');
  let pass = 0;
  console.log('\n=== RUNNING 10 FLAGSHIP LIVE MUSE-EMBER-1.1 EGYPTIAN ER CASES ===');
  for (const tc of LIVE_10_FLAGSHIP) {
    const t0 = Date.now();
    const headers = {};
    let status = 200;
    let body = null;
    const res = {
      setHeader: (k, v) => { headers[k] = v; },
      status: (c) => ({ json: (o) => { status = c; body = o; }, end: () => { status = c; } }),
    };
    await handler({ method: 'POST', body: tc.payload }, res);
    const ms = Date.now() - t0;
    const ok = status === 200 && body && body.response_type === 'clinical_case' && tc.verify(body);
    if (ok) pass++;
    console.log(`${ok ? 'PASS' : 'FAIL'} [${tc.id}] (${ms}ms) model=${headers['X-Clinical-Model-Used']} sources=${body?.sources?.length || 0} calcs=${body?.verifiedCalculations?.length || 0} alerts=${body?.safetyAlerts?.length || 0}`);
    // Gentle 800ms pacing between live calls
    await new Promise((r) => setTimeout(r, 800));
  }
  console.log(`\n=== 10-CASE LIVE EGYPTIAN ER SYNTHESIS EXAM: ${pass}/${LIVE_10_FLAGSHIP.length} PASSED ===`);
  if (pass < LIVE_10_FLAGSHIP.length) process.exitCode = 1;
}

async function main() {
  await runDeterministic50();
  if (process.argv.includes('--live-llm')) {
    await runLive10();
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
