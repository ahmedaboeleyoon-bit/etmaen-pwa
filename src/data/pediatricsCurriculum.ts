import type { StudyCard, Topic, TopicStations } from '../types';
import rawPediatricsCurriculum from './pediatricsCurriculum.json';

type RawCurriculumTopic = Omit<Topic, 'cards'> & {
  stations: TopicStations;
};

function buildCardsFromStations(stations: TopicStations, summary: string): [StudyCard, StudyCard, StudyCard, StudyCard] {
  return [
    {
      id: 'scenario',
      title: 'حالة حقيقية في الاستقبال',
      subtitle: 'الكارت 1 من 4',
      content: stations.station1.patientQuote || summary,
      bullets: stations.station1.vitals.map(
        (v) => `${v.label}: ${v.value}${v.unit ? ` ${v.unit}` : ''}`
      ),
      pearl: stations.station1.whyPhysiology,
    },
    {
      id: 'red_flags',
      title: 'علامات الخطر (Red Flags)',
      subtitle: 'الكارت 2 من 4',
      content: stations.station2.whatHappens,
      bullets: stations.station2.redFlags.map((r) => r.text),
      pearl: stations.goldenRule,
    },
    {
      id: 'labs',
      title: 'التحاليل والفحوصات',
      subtitle: 'الكارت 3 من 4',
      content: stations.station3.subtitle || 'التحاليل والفحوصات الأساسية للحالة',
      bullets: stations.station3.labs.map((l) => `${l.name}: ${l.expectedHere}`),
      pearl: stations.station3.labs.find((l) => l.isCritical)?.redFlagReveal,
    },
    {
      id: 'treatment',
      title: 'روشتة الاستقبال والبيت',
      subtitle: 'الكارت 4 من 4',
      content: stations.goldenRule,
      bullets: [
        ...stations.station4.erRx.map((r) => `${r.drug}: ${r.dose}`),
        ...stations.station4.homeRx.map((r) => `${r.drug}: ${r.dose}`),
      ],
      pearl: stations.station4.neverDo[0]?.text,
    },
  ];
}

export const PEDIATRICS_CURRICULUM_TOPICS: Topic[] = (
  rawPediatricsCurriculum as RawCurriculumTopic[]
)
  .map((item) => ({
    ...item,
    cards: buildCardsFromStations(item.stations, item.summary),
  }))
  .sort((a, b) => (a.dayNumber ?? 999) - (b.dayNumber ?? 999));
