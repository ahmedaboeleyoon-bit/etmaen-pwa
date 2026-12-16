import type { LabRowItem, RxItemWithPrice, Topic, TopicStations } from '../types';

/**
 * Resolves a Topic's 5-Station interactive structure.
 * If the topic already has `stations`, returns it normalized cleanly;
 * otherwise deterministically synthesizes a rich 5-station view from legacy `cards`.
 */
export function resolveTopicStations(topic: Topic): TopicStations {
  if (
    topic.stations &&
    topic.stations.station1 &&
    topic.stations.station2 &&
    topic.stations.station3 &&
    topic.stations.station4
  ) {
    return topic.stations;
  }

  const scenario = topic.cards[0];
  const redFlags = topic.cards[1];
  const labsCard = topic.cards[2];
  const txCard = topic.cards[3];
  const firstQ = topic.questions[0];

  const validOpts =
    firstQ && Array.isArray(firstQ.options)
      ? firstQ.options.filter((o) => typeof o === 'string' && o.trim().length > 0)
      : [];
  const safeCorrectIdx =
    firstQ && validOpts.length >= 2 && firstQ.correctIndex >= 0 && firstQ.correctIndex < validOpts.length
      ? firstQ.correctIndex
      : 0;
  const synthesizedOptions: [string, string] =
    validOpts.length >= 2
      ? [validOpts[safeCorrectIdx], validOpts[(safeCorrectIdx + 1) % validOpts.length]]
      : ['تقييم ABCDE وفحص العلامات الحيوية أولاً', 'الانتظار بدون فحص أو تدخل أولي'];

  const labsList: LabRowItem[] =
    labsCard?.bullets?.length > 0
      ? labsCard.bullets.slice(0, 5).map((b, idx) => ({
          id: `legacy-lab-${idx}`,
          name: b.split(':')[0]?.trim() || `فحص ${idx + 1}`,
          normalRange: 'ضمن المعدل المرجعي الطبيعي',
          expectedHere: b.includes(':') ? b.split(':').slice(1).join(':').trim() : b,
          isCritical: idx === 0,
          redFlagReveal: idx === 0 ? labsCard.pearl || redFlags?.bullets?.[0] || b : undefined,
          whyNote: idx === 0 ? firstQ?.deepExplanation || labsCard.pearl : undefined,
        }))
      : [
          {
            id: 'legacy-lab-0',
            name: 'التقييم المعملي الأساسي',
            normalRange: 'ضمن المعدل الطبيعي',
            expectedHere: labsCard?.content || 'فحوصات الطوارئ المستهدفة',
            isCritical: true,
            redFlagReveal: labsCard?.pearl || 'راقب أي تدهور حاد في العلامات الحيوية أو التحاليل.',
          },
        ];

  const erRx: RxItemWithPrice[] =
    txCard?.bullets?.length > 0
      ? txCard.bullets.slice(0, 4).map((b) => {
          const parts = b.split(':');
          return {
            drug: parts.length > 1 ? parts[0].replace(/^\d+\)\s*/, '').trim() : 'تدخل علاجي',
            dose: parts.length > 1 ? parts.slice(1).join(':').trim() : b,
            egpPrice: 'متاح بمستشفيات الطوارئ / تقديري ~30–120 ج.م',
          };
        })
      : [
          {
            drug: 'العلاج الأساسي',
            dose: txCard?.content || 'راجع بروتوكول القسم والجرعة حسب الوزن.',
            egpPrice: 'تقديري حسب الصيدلية',
          },
        ];

  return {
    station1: {
      vitals: [
        { label: 'ABCDE', value: 'أولوية', status: 'warning' },
        { label: 'BP / HR', value: 'قياس فوري', status: 'critical' },
        { label: 'SpO2', value: 'تقييم', status: 'normal' },
        { label: 'RBS', value: 'شكة سريعة', status: 'normal' },
      ],
      patientQuote: scenario?.content || topic.summary,
      decisionQuestion: firstQ?.stem || 'أول خطوة آمنة تعملها في أول دقيقة؟',
      options: synthesizedOptions,
      correctIndex: 0,
      instantFeedback:
        firstQ?.explanation || 'التقييم المنظم لـ ABCDE وتأمين العلامات الحيوية هو نقطة البداية الأصح.',
      whyPhysiology:
        firstQ?.deepExplanation || scenario?.pearl || 'التدخل المنظم المبكر يمنع تدهور الحالة في الاستقبال.',
    },
    station2: {
      whatHappens: topic.summary,
      commonCauses:
        scenario?.bullets && scenario.bullets.length > 0
          ? scenario.bullets.slice(0, 3)
          : ['تأكد من التاريخ المرضي والأدوية المحفزة'],
      redFlags:
        redFlags?.bullets && redFlags.bullets.length > 0
          ? redFlags.bullets.slice(0, 4).map((txt) => ({
              text: txt,
              whyNote: redFlags.pearl,
            }))
          : [{ text: 'تراجع الوعي أو اضطراب العلامات الحيوية' }],
    },
    station3: {
      subtitle: 'اضغط على الصف المميز بالأحمر لاكتشاف أخطر نقطة',
      labs: labsList,
    },
    station4: {
      erRx,
      homeRx: [
        {
          drug: 'خطة المتابعة بعد الاستقرار',
          dose: 'استكمال الجرعة الفموية الموصوفة والمتابعة بالعيادة الخارجية.',
          egpPrice: 'تقديري حسب الصنف المصري ~40–150 ج.م',
        },
      ],
      neverDo: [
        {
          text: txCard?.pearl || redFlags?.pearl || 'تجنب صرف المريض قبل استقرار العلامات الحيوية.',
          whyNote: firstQ?.deepExplanation,
        },
      ],
    },
    goldenRule: txCard?.pearl || scenario?.pearl || topic.summary,
  };
}
