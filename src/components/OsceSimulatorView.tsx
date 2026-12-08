import React, { useState } from 'react';
import {
  Award,
  CheckCircle2,
  ClipboardCheck,
  Loader2,
  MessageSquareHeart,
  RotateCcw,
  Send,
  Stethoscope,
  TriangleAlert,
  UserRound,
} from 'lucide-react';
import type { OsceCase, OsceEvaluation, OsceMessage } from '../types';
import { evaluateOsceSession, sendOsceMessage } from '../lib/gemini';
import { useApp } from '../context/AppContext';
import { MedicalText } from './MedicalText';

const OSCE_CASES: OsceCase[] = [
  {
    id: 'osce-chest-pain',
    title: 'ألم حاد بالصدر (عم سيد)',
    rotation: 'emergency',
    patientName: 'عم سيد',
    ageGender: 'رجل 58 سنة',
    openingComplaint: 'يا دكتور الحقني… بقالي ساعة حاسس بتقل وحجر على صدري مسمّع في كتفي الشمال ومعدتي قالبة وعرقان جداً!',
    patientPersona:
      'عم سيد 58 سنة، مدخن 30 سنة ومريض ضغط وسكر، أخذ قرص فياجرا ليلة أمس، لم يتناول أسبرين بعد. BP 145/90، HR 104، RR 22، SpO2 96%، ECG يظهر ST Elevation في II, III, aVF.',
    expectedRedFlags: [
      'طلب ECG خلال أول 10 دقائق',
      'السؤال عن أدوية المنشطات الجنسية (Sildenafil) قبل إعطاء Dinitra',
      'فحص BP وقياس العلامات الحيوية',
      'إعطاء Aspocid 300mg مضغاً + Plavix وتفعيل Primary PCI',
    ],
  },
  {
    id: 'osce-peds-ge',
    title: 'نزلة معوية وجفاف بالرضيع (أم مريم)',
    rotation: 'pediatrics',
    patientName: 'أم مريم',
    ageGender: 'طفلة سنة ونص (10 كجم)',
    openingComplaint: 'يا دكتور بنتي مريم من إمبارح بتسهل مية كتير وبترجع كل ما تشرب كوباية المية، وبقت بتعيط ومش بننزل دموع!',
    patientPersona:
      'مريم عمرها سنة ونصف وزنها 10 كجم، إسهال مائي 7 مرات بدون دم، لا توجد حرارة عالية، متهيجة وتشرب بلهفة، عيون غائرة قليلاً (Some Dehydration Plan B). لم تأخذ Primperan. RBS 85 mg/dL.',
    expectedRedFlags: [
      'السؤال عن دم بالبراز أو لون القيء (أخضر؟)',
      'تقييم علامات الجفاف والوزن وحالة الوعي',
      'قياس RBS للطفل',
      'علاج Plan B بـ ORS (750ml على 4 ساعات بالملعقة) + Zofran/Danset + Sulfozinc وتجنب المضاد الحيوي و Primperan',
    ],
  },
  {
    id: 'osce-ob-preeclampsia',
    title: 'ألم فم المعدة وزغللة لحامل (مدام نهى)',
    rotation: 'obgyn',
    patientName: 'مدام نهى',
    ageGender: 'حامل بالشهر الثامن (أسبوع 34)',
    openingComplaint: 'يا دكتور عندي حرقان فظيع في فم معدتي وصداع مبيفكش بالبنادول وبشوف نقط بتلمع قدام عيني!',
    patientPersona:
      'مدام نهى حامل بكرية أسبوع 34، ضغطها BP 168/112، زلال البول +3، منعكس الركبة نشط (Hyperreflexia)، لم تشعر بانقباضات، حركة الجنين جيدة. Pre-eclampsia with severe features.',
    expectedRedFlags: [
      'قياس الضغط BP فوراً وعدم تشخيصها مجرد حموضة معدة!',
      'فحص زلال البول + CBC (صفائح) و LFT/KFT لاستبعاد HELLP',
      'بدء MgSO4 للوقاية من التشنجات + خافض ضغط آمن (Trandate / Adalat بلعاً) وممنوع Capoten',
      'ممنوع NSAIDs مثل Voltaren',
    ],
  },
  {
    id: 'osce-surg-rif',
    title: 'ألم أسفل يمين البطن (أحمد)',
    rotation: 'surgery',
    patientName: 'أحمد',
    ageGender: 'شاب 20 سنة',
    openingComplaint: 'بطني بدأت توجعني إمبارح حوالين سرتي يا دكتور، والنهاردة الوجع نزل جامد تحت على اليمين ومش قادر آكل خالص وبلعتي قايمة عليا!',
    patientPersona:
      'أحمد 20 سنة، حرارة 38.0°م، نبض 98، ضغط 120/75، نقطة McBurney مؤلمة جداً مع Rebound tenderness، لا توجد أعراض بولية أو خصية. CBC: WBCs 14,500. Acute Appendicitis.',
    expectedRedFlags: [
      'جعل المريض صائماً فوراً (NPO)',
      'السؤال عن أعراض الخصية والمسالك',
      'عدم إعطاء ملينات أو حقنة شرجية',
      'محاليل + Xone + Flagyl وريدياً واستدعاء نائب الجراحة',
    ],
  },
  {
    id: 'osce-im-asthma',
    title: 'أزمة ربو حادة (سلمى)',
    rotation: 'internal',
    patientName: 'سلمى',
    ageGender: 'شابة 25 سنة',
    openingComplaint: 'مش… قادرة… آخد نفسي… يا دكتور… بعد العاصفة… التراب تعب صدري… أوي!',
    patientPersona:
      'سلمى تتكلم كلمات متقطعة فقط، مريضة ربو تستخدم بخاخة زرقاء فقط، RR 29، HR 122، SpO2 90% على هواء الغرفة، تزييق واضح بالصدر. لديها حساسية من الأسبرين/المسكنات.',
    expectedRedFlags: [
      'قياس SpO2 ومعدل التنفس والقدرة على الكلام',
      'أكسجين + 3 جلسات نيبولايزر Farcolin + Atrovent',
      'إعطاء كورتيزون جهازي مبكراً (Solu-Cortef IV أو Solupred)',
      'تجنب المهدئات و NSAIDs ووصف بخاخة ICS عند الخروج',
    ],
  },
];

const QUICK_ACTIONS = [
  'قِس العلامات الحيوية (BP, HR, RR, SpO2) والسكر RBS',
  'ممكن تفاصيل أكتر: الوجع بدأ إزاي وبيسمّع فين؟',
  'بتاخد أي أدوية أو عندك أمراض مزمنة أو حساسية؟',
  'اعملي رسم قلب ECG وقوليلي النتيجة',
  'اسحب تحاليل CBC و KFT وقولي النتائج المتاحة',
];

export const OsceSimulatorView: React.FC = () => {
  const { openGlossaryTerm, completedOsceIds, markOsceCompleted } = useApp();
  const [selectedCase, setSelectedCase] = useState<OsceCase>(OSCE_CASES[0]);
  const [messages, setMessages] = useState<OsceMessage[]>([
    { id: 'init-0', role: 'patient', text: OSCE_CASES[0].openingComplaint },
  ]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [evaluating, setEvaluating] = useState(false);
  const [evaluation, setEvaluation] = useState<OsceEvaluation | null>(null);
  const [error, setError] = useState<string | null>(null);

  const selectCase = (c: OsceCase) => {
    setSelectedCase(c);
    setMessages([{ id: `init-${c.id}`, role: 'patient', text: c.openingComplaint }]);
    setEvaluation(null);
    setError(null);
    setInput('');
  };

  const handleSend = async (rawText: string) => {
    const text = rawText.trim();
    if (!text || sending || evaluating) return;

    const docMsg: OsceMessage = { id: `doc-${Date.now()}`, role: 'doctor', text };
    const nextHistory = [...messages, docMsg];
    setMessages(nextHistory);
    setInput('');
    setSending(true);
    setError(null);

    try {
      const reply = await sendOsceMessage({
        caseTitle: selectedCase.title,
        patientPersona: selectedCase.patientPersona,
        history: nextHistory,
        doctorMessage: text,
      });

      const additions: OsceMessage[] = [
        { id: `pat-${Date.now()}`, role: 'patient', text: reply.patientReply },
      ];
      if (reply.labOrExamUpdate) {
        additions.push({
          id: `nur-${Date.now() + 1}`,
          role: 'nurse',
          text: reply.labOrExamUpdate,
        });
      }
      setMessages((prev) => [...prev, ...additions]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'تعذر الاتصال بالمريض الافتراضي.');
    } finally {
      setSending(false);
    }
  };

  const handleFinishAndEvaluate = async () => {
    if (evaluating || messages.length < 2) return;
    setEvaluating(true);
    setError(null);
    try {
      const res = await evaluateOsceSession({
        caseTitle: selectedCase.title,
        patientPersona: selectedCase.patientPersona,
        expectedRedFlags: selectedCase.expectedRedFlags,
        history: messages,
      });
      setEvaluation(res);
      markOsceCompleted(selectedCase.id);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'تعذر تقييم الجلسة.');
    } finally {
      setEvaluating(false);
    }
  };

  return (
    <div className="space-y-3.5 animate-fade-in">
      {/* Case Picker Chips */}
      <div className="flex gap-1.5 overflow-x-auto pb-1">
        {OSCE_CASES.map((c) => {
          const active = c.id === selectedCase.id;
          const done = completedOsceIds.includes(c.id);
          return (
            <button
              key={c.id}
              type="button"
              data-sound="soft-tap"
              onClick={() => selectCase(c)}
              className={`px-3 py-1.5 rounded-full text-[11px] font-bold shrink-0 inline-flex items-center gap-1 transition ${
                active
                  ? 'bg-gradient-to-l from-violet-600 to-indigo-600 text-white shadow-sm'
                  : 'bg-white/75 dark:bg-slate-800/75 text-slate-700 dark:text-slate-200 border border-slate-200/70 dark:border-slate-700/60'
              }`}
            >
              <span>{c.patientName}</span>
              {done && <CheckCircle2 className="w-3 h-3 text-emerald-400" />}
            </button>
          );
        })}
      </div>

      {/* Patient Banner */}
      <div className="ios-card-quiet p-3.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-2xl bg-violet-500/15 text-violet-700 dark:text-violet-300 flex items-center justify-center shrink-0">
            <UserRound className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
              {selectedCase.title}
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">
              {selectedCase.ageGender} · محاكي OSCE بالعامية المصرية
            </div>
          </div>
        </div>
        <button
          type="button"
          data-sound="soft-tap"
          onClick={() => selectCase(selectedCase)}
          title="إعادة بدء الحالة"
          className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Chat Transcript */}
      <div className="ios-card-quiet p-3.5 space-y-2.5 max-h-72 overflow-y-auto">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex ${
              m.role === 'doctor' ? 'justify-start' : 'justify-end'
            }`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-6 ${
                m.role === 'doctor'
                  ? 'bg-cyan-600 text-white rounded-tr-sm'
                  : m.role === 'nurse'
                    ? 'bg-emerald-500/15 border border-emerald-400/35 text-emerald-900 dark:text-emerald-200 rounded-tl-sm'
                    : 'bg-white/90 dark:bg-slate-800/90 border border-slate-200/70 dark:border-slate-700 text-slate-800 dark:text-slate-100 rounded-tl-sm'
              }`}
            >
              <div className="text-[10px] font-bold opacity-75 mb-0.5 flex items-center gap-1">
                {m.role === 'doctor' ? (
                  <>
                    <Stethoscope className="w-3 h-3" />
                    <span>أنت (الطبيب)</span>
                  </>
                ) : m.role === 'nurse' ? (
                  <>
                    <ClipboardCheck className="w-3 h-3" />
                    <span>التمريض / الفحوصات</span>
                  </>
                ) : (
                  <>
                    <MessageSquareHeart className="w-3 h-3" />
                    <span>{selectedCase.patientName}</span>
                  </>
                )}
              </div>
              <MedicalText
                text={m.text}
                onSelectTerm={openGlossaryTerm}
                onDarkHero={m.role === 'doctor'}
              />
            </div>
          </div>
        ))}

        {sending && (
          <div className="flex items-center gap-2 text-xs text-slate-400 px-2">
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
            <span>المريض يرد الآن...</span>
          </div>
        )}
      </div>

      {/* Quick 1-Tap ER Clinical Action Chips */}
      <div className="flex gap-1.5 overflow-x-auto pb-1">
        {QUICK_ACTIONS.map((qa) => (
          <button
            key={qa}
            type="button"
            disabled={sending || evaluating}
            data-sound="soft-tap"
            onClick={() => handleSend(qa)}
            className="text-[10px] font-semibold px-2.5 py-1.5 rounded-xl bg-cyan-500/10 text-cyan-800 dark:text-cyan-200 border border-cyan-400/25 shrink-0 hover:bg-cyan-500/20 active:scale-95 transition"
          >
            {qa}
          </button>
        ))}
      </div>

      {/* Message Composer */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend(input);
        }}
        className="flex gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={sending || evaluating}
          placeholder="اسأل المريض، اطلب فحصاً، أو اكتب خطة العلاج..."
          className="flex-1 rounded-2xl bg-white/85 dark:bg-slate-900/75 border border-slate-200 dark:border-slate-700/80 px-3.5 py-3 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500/45"
        />
        <button
          type="submit"
          disabled={sending || evaluating || !input.trim()}
          data-sound="soft-tap"
          aria-label="إرسال للمريض"
          className="w-11 h-11 rounded-2xl bg-gradient-to-l from-violet-600 to-indigo-600 text-white flex items-center justify-center shrink-0 disabled:opacity-40 active:scale-95 transition"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>

      {error && (
        <div className="rounded-xl bg-rose-500/15 border border-rose-400/30 p-3 text-xs text-rose-800 dark:text-rose-200">
          {error}
        </div>
      )}

      {/* Finish & Evaluate Button */}
      <button
        type="button"
        disabled={evaluating || messages.length < 2}
        data-sound="card-nav"
        onClick={handleFinishAndEvaluate}
        className="w-full py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 disabled:opacity-45 active:scale-[0.98] transition"
      >
        {evaluating ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>جاري تقييم أدائك الإكلينيكي...</span>
          </>
        ) : (
          <>
            <Award className="w-4 h-4" />
            <span>إنهاء الحالة وتقييم أدائي (OSCE Score)</span>
          </>
        )}
      </button>

      {/* OSCE Evaluation Result */}
      {evaluation && (
        <section className="ios-card p-5 space-y-3.5 animate-fade-in">
          <div className="flex items-center justify-between gap-3">
            <div>
              <span className="text-[11px] font-bold text-violet-700 dark:text-violet-300">
                تقييم لجنة الـ OSCE
              </span>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {evaluation.gradeLabel}
              </h3>
            </div>
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white flex flex-col items-center justify-center shadow-md shrink-0">
              <span className="text-lg font-extrabold leading-none">{evaluation.score}</span>
              <span className="text-[9px] opacity-80">/ 100</span>
            </div>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-300 leading-6">
            {evaluation.summary}
          </p>

          {evaluation.goodPoints.length > 0 && (
            <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/30 p-3 space-y-1">
              <div className="text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                نقاط قمت بها بشكل ممتاز:
              </div>
              <ul className="list-disc list-inside space-y-1 text-xs text-slate-700 dark:text-slate-200 leading-5">
                {evaluation.goodPoints.map((g, idx) => (
                  <li key={idx}>
                    <MedicalText text={g} onSelectTerm={openGlossaryTerm} />
                  </li>
                ))}
              </ul>
            </div>
          )}

          {evaluation.missedRedFlags.length > 0 && (
            <div className="rounded-xl bg-amber-500/10 border border-amber-400/30 p-3 space-y-1">
              <div className="text-[11px] font-bold text-amber-800 dark:text-amber-300 flex items-center gap-1">
                <TriangleAlert className="w-3.5 h-3.5" />
                <span>نقاط أو Red Flags فاتتك:</span>
              </div>
              <ul className="list-disc list-inside space-y-1 text-xs text-slate-700 dark:text-slate-200 leading-5">
                {evaluation.missedRedFlags.map((m, idx) => (
                  <li key={idx}>
                    <MedicalText text={m} onSelectTerm={openGlossaryTerm} />
                  </li>
                ))}
              </ul>
            </div>
          )}

          {evaluation.idealManagement.length > 0 && (
            <div className="space-y-1">
              <div className="text-[11px] font-bold text-cyan-700 dark:text-cyan-300">
                التصرف المثالي الكامل في الاستقبال:
              </div>
              <ul className="list-disc list-inside space-y-1 text-xs text-slate-700 dark:text-slate-200 leading-6">
                {evaluation.idealManagement.map((im, idx) => (
                  <li key={idx}>
                    <MedicalText text={im} onSelectTerm={openGlossaryTerm} />
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}
    </div>
  );
};
