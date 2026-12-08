export type RotationId = 'emergency' | 'internal' | 'pediatrics' | 'surgery' | 'obgyn';

export interface RotationMeta {
  id: RotationId;
  label: string;
  shortLabel: string;
  englishName: string;
  accent: string;
}

export const ROTATIONS: RotationMeta[] = [
  { id: 'emergency', label: 'الطوارئ والاستقبال', shortLabel: 'طوارئ', englishName: 'Emergency (ER)', accent: 'rose' },
  { id: 'internal', label: 'الباطنة العامة', shortLabel: 'باطنة', englishName: 'Internal Medicine', accent: 'cyan' },
  { id: 'pediatrics', label: 'الأطفال', shortLabel: 'أطفال', englishName: 'Pediatrics', accent: 'amber' },
  { id: 'surgery', label: 'الجراحة العامة', shortLabel: 'جراحة', englishName: 'General Surgery', accent: 'indigo' },
  { id: 'obgyn', label: 'النساء والتوليد', shortLabel: 'نسا', englishName: 'OB/GYN', accent: 'fuchsia' },
];

export type TabId = 'today' | 'ask' | 'review' | 'settings';

export type SoundType =
  | 'dock-today'
  | 'dock-ask'
  | 'dock-review'
  | 'dock-settings'
  | 'card-nav'
  | 'term'
  | 'correct'
  | 'wrong'
  | 'soft-tap';

export interface GlossaryTerm {
  term: string;
  fullExpansion?: string;
  arabicMeaning: string;
  clinicalNote: string;
}

export interface StudyCard {
  id: 'scenario' | 'red_flags' | 'labs' | 'treatment';
  title: string;
  subtitle: string;
  content: string;
  bullets: string[];
  pearl?: string;
}

export interface ClinicalQuestion {
  id: string;
  stem: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  deepExplanation: string;
}

export interface ReviewStageContent {
  stage: 2 | 3 | 4;
  title: string;
  subtitle: string;
  dayLabel: string;
  highlights: string[];
  clinicalBody: string;
  question: ClinicalQuestion;
}

export interface Topic {
  id: string;
  slug: string;
  title: string;
  rotation: RotationId;
  summary: string;
  cards: [StudyCard, StudyCard, StudyCard, StudyCard];
  questions: ClinicalQuestion[];
  stages: {
    stage2: ReviewStageContent;
    stage3: ReviewStageContent;
    stage4: ReviewStageContent;
  };
  glossary: GlossaryTerm[];
  source: 'seed' | 'gemini' | 'imported';
  createdAt: string;
}

export interface SrsProgress {
  topicId: string;
  /** 1 = Day 0 Foundation done -> next Stage 2 (Day 1)
   *  2 = Stage 2 done -> next Stage 3 (Day 3)
   *  3 = Stage 3 done -> next Stage 4 (Day 7)
   *  4 = Stage 4 done -> next Stage 5 (Day 21 Mastered)
   *  5 = Mastered (Day 21 complete)
   */
  stage: 1 | 2 | 3 | 4 | 5;
  easeFactor: number;
  intervalDays: number;
  repetitions: number;
  lapses: number;
  lastReviewedAt: string;
  nextReviewAt: string;
  mastered: boolean;
}

export interface MistakeItem {
  id: string;
  topicId: string;
  topicTitle: string;
  question: ClinicalQuestion;
  wrongChoiceIndex: number;
  recordedAt: string;
  resolved: boolean;
  attempts: number;
}

export interface DidYouKnowItem {
  id: string;
  title: string;
  content: string;
  category: string;
  rotation?: RotationId;
  glossary?: GlossaryTerm[];
}

export interface NonMedicalBreakItem {
  id: string;
  category: string;
  title: string;
  content: string;
}

export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  currentRotation: RotationId;
  trialEndsAt: string;
  isSubscribed: boolean;
  subscribedAt?: string | null;
  activatedCode?: string | null;
  alarmTime: string;
  isLocalGuest?: boolean;
}

export interface AppPreferences {
  theme: 'light' | 'dark';
  snowEnabled: boolean;
  soundEnabled: boolean;
  hapticsEnabled: boolean;
  fontScale: 'normal' | 'large';
  currentRotation: RotationId;
  alarmTime: string;
  alarmEnabled: boolean;
}

export interface ExportBundle {
  app: 'etmaen';
  version: number;
  exportedAt: string;
  preferences: AppPreferences;
  topics: Topic[];
  srsProgress: SrsProgress[];
  mistakes: MistakeItem[];
  completedDoseTopicIds: string[];
}
