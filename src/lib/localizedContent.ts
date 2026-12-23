import type { AppLanguage } from '../i18n';
import {
  ROTATIONS,
  type ClinicalQuestion,
  type DidYouKnowItem,
  type LabRowItem,
  type NonMedicalBreakItem,
  type ProcedureItem,
  type RotationId,
  type RxItemWithPrice,
  type StudyCard,
  type Topic,
  type TopicStations,
} from '../types';
import { SEED_DID_YOU_KNOW } from '../data/didYouKnow';
import { MOTIVATIONAL_MESSAGES } from '../data/motivationalMessages';
import { NON_MEDICAL_BREAKS } from '../data/nonMedicalBreaks';
import {
  DID_YOU_KNOW_EN_BY_ID,
  MOTIVATIONAL_MESSAGES_EN,
  NON_MEDICAL_BREAKS_EN,
  SEED_DID_YOU_KNOW_EN,
} from '../data/miscContentEn';
import { PEDIATRICS_CURRICULUM_TOPICS } from '../data/pediatricsCurriculum';
import rawPediatricsCurriculumEn from '../data/pediatricsCurriculumEn.json';
import { PROCEDURES_DATA } from '../data/proceduresData';
import { PROCEDURES_EN_BY_ID } from '../data/proceduresDataEn';
import { TOPICS_EN } from '../data/topicsEn';
import { resolveTopicStations } from './stationsBuilder';

type RawCurriculumTopic = Omit<Topic, 'cards'> & {
  stations: TopicStations;
};

function buildEnglishCardsFromStations(
  stations: TopicStations,
  summary: string
): [StudyCard, StudyCard, StudyCard, StudyCard] {
  return [
    {
      id: 'scenario',
      title: 'Real ER Case',
      subtitle: 'Card 1 of 4',
      content: stations.station1.patientQuote || summary,
      bullets: stations.station1.vitals.map(
        (v) => `${v.label}: ${v.value}${v.unit ? ` ${v.unit}` : ''}`
      ),
      pearl: stations.station1.whyPhysiology,
    },
    {
      id: 'red_flags',
      title: 'Red Flags',
      subtitle: 'Card 2 of 4',
      content: stations.station2.whatHappens,
      bullets: stations.station2.redFlags.map((r) => r.text),
      pearl: stations.goldenRule,
    },
    {
      id: 'labs',
      title: 'Labs & Workup',
      subtitle: 'Card 3 of 4',
      content: stations.station3.subtitle || 'Essential labs and diagnostic workup',
      bullets: stations.station3.labs.map((l) => `${l.name}: ${l.expectedHere}`),
      pearl: stations.station3.labs.find((l) => l.isCritical)?.redFlagReveal,
    },
    {
      id: 'treatment',
      title: 'ER & Home Rx',
      subtitle: 'Card 4 of 4',
      content: stations.goldenRule,
      bullets: [
        ...stations.station4.erRx.map((r) => `${r.drug}: ${r.dose}`),
        ...stations.station4.homeRx.map((r) => `${r.drug}: ${r.dose}`),
      ],
      pearl: stations.station4.neverDo[0]?.text,
    },
  ];
}

const PEDIATRICS_CURRICULUM_TOPICS_EN: Topic[] = (() => {
  const raw = rawPediatricsCurriculumEn as unknown as RawCurriculumTopic[];
  if (!Array.isArray(raw) || raw.length === 0) {
    return PEDIATRICS_CURRICULUM_TOPICS;
  }
  return raw
    .map((item) => ({
      ...item,
      cards: buildEnglishCardsFromStations(item.stations, item.summary),
    }))
    .sort((a, b) => (a.dayNumber ?? 999) - (b.dayNumber ?? 999));
})();

const PEDIATRICS_EN_BY_ID: Record<string, Topic> = Object.fromEntries(
  PEDIATRICS_CURRICULUM_TOPICS_EN.map((t) => [t.id, t])
);

const ROTATION_SHORT_EN: Record<RotationId, string> = {
  emergency: 'ER',
  internal: 'Internal',
  pediatrics: 'Peds',
  surgery: 'Surgery',
  obgyn: 'OB/GYN',
};

export function getLocalizedRotationName(
  rotation: RotationId,
  lang: AppLanguage,
  variant: 'full' | 'short' = 'full'
): string {
  const meta = ROTATIONS.find((r) => r.id === rotation);
  if (!meta) return rotation;
  if (lang === 'en') {
    return variant === 'short' ? ROTATION_SHORT_EN[rotation] : meta.englishName;
  }
  return variant === 'short' ? meta.shortLabel : meta.label;
}

export function getLocalizedProcedure(
  proc: ProcedureItem,
  lang: AppLanguage
): ProcedureItem {
  if (lang !== 'en') return proc;
  return PROCEDURES_EN_BY_ID[proc.id] ?? proc;
}

export function getLocalizedProcedures(lang: AppLanguage): ProcedureItem[] {
  if (lang !== 'en') return PROCEDURES_DATA;
  return PROCEDURES_DATA.map((p) => PROCEDURES_EN_BY_ID[p.id] ?? p);
}

export function getLocalizedPediatricsCurriculum(lang: AppLanguage): Topic[] {
  if (lang !== 'en') return PEDIATRICS_CURRICULUM_TOPICS;
  return PEDIATRICS_CURRICULUM_TOPICS_EN;
}

export function getLocalizedTopic(topic: Topic, lang: AppLanguage): Topic {
  if (lang !== 'en') return topic;

  const pedsEn = PEDIATRICS_EN_BY_ID[topic.id];
  if (pedsEn && pedsEn !== topic) {
    return {
      ...topic,
      ...pedsEn,
      createdAt: topic.createdAt,
      source: topic.source,
    };
  }

  const overlay = TOPICS_EN[topic.id];
  if (!overlay) return topic;

  const enQuestionsById = new Map<string, ClinicalQuestion>();
  for (const q of overlay.questions) {
    enQuestionsById.set(q.id, q);
  }
  if (overlay.extraQuestion4) {
    enQuestionsById.set(overlay.extraQuestion4.id, overlay.extraQuestion4);
  }

  const localizedQuestions = topic.questions.map(
    (q, idx) => enQuestionsById.get(q.id) ?? overlay.questions[idx] ?? q
  );

  return {
    ...topic,
    title: overlay.title,
    summary: overlay.summary,
    stageTitle: overlay.stageTitle ?? topic.stageTitle,
    cards: overlay.cards,
    stations: overlay.stations,
    questions: localizedQuestions,
    stages: overlay.stages,
    glossary: overlay.glossary,
  };
}

export function getLocalizedTopics(topics: Topic[], lang: AppLanguage): Topic[] {
  if (lang !== 'en') return topics;
  return topics.map((t) => getLocalizedTopic(t, lang));
}

export function getLocalizedTopicTitle(
  topicId: string,
  fallbackTitle: string,
  lang: AppLanguage
): string {
  if (lang !== 'en') return fallbackTitle;
  const pedsEn = PEDIATRICS_EN_BY_ID[topicId];
  if (pedsEn) return pedsEn.title;
  const overlay = TOPICS_EN[topicId];
  if (overlay) return overlay.title;
  return fallbackTitle;
}

export function getLocalizedQuestion(
  topicId: string,
  question: ClinicalQuestion,
  lang: AppLanguage
): ClinicalQuestion {
  if (lang !== 'en') return question;

  const pedsEn = PEDIATRICS_EN_BY_ID[topicId];
  if (pedsEn) {
    const allPedsQs: ClinicalQuestion[] = [
      ...pedsEn.questions,
      pedsEn.stages.stage2.question,
      pedsEn.stages.stage3.question,
      pedsEn.stages.stage4.question,
    ];
    const match = allPedsQs.find((q) => q.id === question.id);
    if (match) return match;
  }

  const overlay = TOPICS_EN[topicId];
  if (overlay) {
    const allOverlayQs: ClinicalQuestion[] = [
      ...overlay.questions,
      overlay.extraQuestion4,
      overlay.stages.stage2.question,
      overlay.stages.stage3.question,
      overlay.stages.stage4.question,
    ];
    const match = allOverlayQs.find((q) => q.id === question.id);
    if (match) return match;
  }

  return question;
}

export function getLocalizedTopicStations(
  topicId: string,
  stations: TopicStations,
  lang: AppLanguage
): TopicStations {
  if (lang !== 'en') return stations;
  const pedsStations = PEDIATRICS_EN_BY_ID[topicId]?.stations;
  if (pedsStations) return pedsStations;
  const overlayStations = TOPICS_EN[topicId]?.stations;
  if (overlayStations) return overlayStations;
  return stations;
}

export function resolveLocalizedTopicStations(
  topic: Topic,
  lang: AppLanguage
): TopicStations {
  const localized = getLocalizedTopic(topic, lang);
  if (
    localized.stations &&
    localized.stations.station1 &&
    localized.stations.station2 &&
    localized.stations.station3 &&
    localized.stations.station4
  ) {
    return localized.stations;
  }

  if (lang !== 'en') {
    return resolveTopicStations(localized);
  }

  const scenario = localized.cards[0];
  const redFlags = localized.cards[1];
  const labsCard = localized.cards[2];
  const txCard = localized.cards[3];
  const firstQ = localized.questions[0];

  const validOpts =
    firstQ && Array.isArray(firstQ.options)
      ? firstQ.options.filter((o) => typeof o === 'string' && o.trim().length > 0)
      : [];
  const safeCorrectIdx =
    firstQ &&
    validOpts.length >= 2 &&
    firstQ.correctIndex >= 0 &&
    firstQ.correctIndex < validOpts.length
      ? firstQ.correctIndex
      : 0;
  const synthesizedOptions: [string, string] =
    validOpts.length >= 2
      ? [validOpts[safeCorrectIdx], validOpts[(safeCorrectIdx + 1) % validOpts.length]]
      : [
          'Perform ABCDE assessment and check vital signs first',
          'Wait without initial examination or intervention',
        ];

  const labsList: LabRowItem[] =
    labsCard?.bullets?.length > 0
      ? labsCard.bullets.slice(0, 5).map((b, idx) => ({
          id: `legacy-lab-${idx}`,
          name: b.split(':')[0]?.trim() || `Test ${idx + 1}`,
          normalRange: 'Within reference range',
          expectedHere: b.includes(':') ? b.split(':').slice(1).join(':').trim() : b,
          isCritical: idx === 0,
          redFlagReveal: idx === 0 ? labsCard.pearl || redFlags?.bullets?.[0] || b : undefined,
          whyNote: idx === 0 ? firstQ?.deepExplanation || labsCard.pearl : undefined,
        }))
      : [
          {
            id: 'legacy-lab-0',
            name: 'Core Laboratory Workup',
            normalRange: 'Within normal range',
            expectedHere: labsCard?.content || 'Targeted emergency diagnostics',
            isCritical: true,
            redFlagReveal:
              labsCard?.pearl || 'Monitor closely for any acute deterioration in vitals or labs.',
          },
        ];

  const erRx: RxItemWithPrice[] =
    txCard?.bullets?.length > 0
      ? txCard.bullets.slice(0, 4).map((b) => {
          const parts = b.split(':');
          return {
            drug: parts.length > 1 ? parts[0].replace(/^\d+\)\s*/, '').trim() : 'Clinical Intervention',
            dose: parts.length > 1 ? parts.slice(1).join(':').trim() : b,
            egpPrice: 'Available in ER / est. ~30–120 EGP',
          };
        })
      : [
          {
            drug: 'Primary Management',
            dose: txCard?.content || 'Follow unit protocol and weight-based dosing.',
            egpPrice: 'Estimated pharmacy price',
          },
        ];

  return {
    station1: {
      vitals: [
        { label: 'ABCDE', value: 'Priority', status: 'warning' },
        { label: 'BP / HR', value: 'Check STAT', status: 'critical' },
        { label: 'SpO2', value: 'Assess', status: 'normal' },
        { label: 'RBS', value: 'Bedside', status: 'normal' },
      ],
      patientQuote: scenario?.content || localized.summary,
      decisionQuestion: firstQ?.stem || 'What is the safest first step in minute one?',
      options: synthesizedOptions,
      correctIndex: 0,
      instantFeedback:
        firstQ?.explanation ||
        'Structured ABCDE assessment and securing vital signs is always the safest starting point.',
      whyPhysiology:
        firstQ?.deepExplanation ||
        scenario?.pearl ||
        'Early structured intervention prevents rapid clinical deterioration in the ER.',
    },
    station2: {
      whatHappens: localized.summary,
      commonCauses:
        scenario?.bullets && scenario.bullets.length > 0
          ? scenario.bullets.slice(0, 3)
          : ['Review medical history and triggering medications'],
      redFlags:
        redFlags?.bullets && redFlags.bullets.length > 0
          ? redFlags.bullets.slice(0, 4).map((txt) => ({
              text: txt,
              whyNote: redFlags.pearl,
            }))
          : [{ text: 'Altered mental status or hemodynamic instability' }],
    },
    station3: {
      subtitle: 'Tap the highlighted red row to reveal the critical clinical warning',
      labs: labsList,
    },
    station4: {
      erRx,
      homeRx: [
        {
          drug: 'Post-Stabilization Follow-Up',
          dose: 'Complete prescribed oral therapy and arrange outpatient clinic follow-up.',
          egpPrice: 'Est. ~40–150 EGP depending on Egyptian brand',
        },
      ],
      neverDo: [
        {
          text:
            txCard?.pearl ||
            redFlags?.pearl ||
            'Never discharge the patient before vital signs are stable.',
          whyNote: firstQ?.deepExplanation,
        },
      ],
    },
    goldenRule: txCard?.pearl || scenario?.pearl || localized.summary,
  };
}

export function getLocalizedDidYouKnow(lang: AppLanguage): DidYouKnowItem[] {
  return lang === 'en' ? SEED_DID_YOU_KNOW_EN : SEED_DID_YOU_KNOW;
}

export function getLocalizedDidYouKnowItem(
  item: DidYouKnowItem,
  lang: AppLanguage
): DidYouKnowItem {
  if (lang !== 'en') return item;
  return DID_YOU_KNOW_EN_BY_ID[item.id] ?? item;
}

export function getLocalizedMotivationalMessages(lang: AppLanguage): string[] {
  return lang === 'en' ? MOTIVATIONAL_MESSAGES_EN : MOTIVATIONAL_MESSAGES;
}

export function getLocalizedNonMedicalBreaks(lang: AppLanguage): NonMedicalBreakItem[] {
  return lang === 'en' ? NON_MEDICAL_BREAKS_EN : NON_MEDICAL_BREAKS;
}
