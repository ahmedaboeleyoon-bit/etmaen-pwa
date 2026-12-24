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

export type ToolId =
  | 'hub'
  | 'gemini'
  | 'reader'
  | 'osce'
  | 'rx'
  | 'drugs'
  | 'procedures'
  | 'calculators'
  | 'shiftbag';

export type FavoriteBucket = 'rx' | 'drugs' | 'procedures' | 'topics';

export interface FavoritesState {
  rx: string[];
  drugs: string[];
  procedures: string[];
  topics: string[];
}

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
  /** Optional alternate spellings, plurals, or short forms that resolve to this glossary card */
  aliases?: string[];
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

export interface VitalChip {
  label: string;
  value: string;
  unit?: string;
  status?: 'critical' | 'warning' | 'normal';
}

export interface LabRowItem {
  id: string;
  name: string;
  normalRange: string;
  expectedHere: string;
  isCritical?: boolean;
  redFlagReveal?: string;
  whyNote?: string;
}

export interface RxItemWithPrice {
  drug: string;
  dose: string;
  egpPrice: string;
  whyNote?: string;
}

export interface TopicStations {
  station1: {
    vitals: VitalChip[];
    patientQuote: string;
    decisionQuestion: string;
    options: [string, string];
    correctIndex: 0 | 1;
    instantFeedback: string;
    whyPhysiology: string;
  };
  station2: {
    whatHappens: string;
    commonCauses: string[];
    redFlags: Array<{ text: string; whyNote?: string }>;
  };
  station3: {
    subtitle?: string;
    labs: LabRowItem[];
  };
  station4: {
    erRx: RxItemWithPrice[];
    homeRx: RxItemWithPrice[];
    neverDo: Array<{ text: string; whyNote?: string }>;
  };
  goldenRule: string;
}

export type EvidenceTier =
  | 'guideline'
  | 'systematic_review'
  | 'fda_label'
  | 'etmaen_kb'
  | 'rct'
  | 'review';

export interface ClinicalCitationSource {
  id: number;
  tier: EvidenceTier;
  title: string;
  journalOrSource: string;
  year: string;
  pmid: string | null;
  url: string;
  excerpt: string;
}

export interface VerifiedCalculationItem {
  id: string;
  title: string;
  formula: string;
  result: string;
  egyptianPractical: string;
  maxCap: string;
  warning?: string;
}

export interface ClinicalSafetyAlert {
  id: string;
  severity: 'critical' | 'warning';
  title: string;
  detail: string;
}

export interface ClinicalMarketDrugMatch {
  id: number;
  name: string;
  arabic: string;
  active: string;
  price: number;
  formLabel: string;
  company: string;
  alternativesCount: number;
}

export interface ClinicalPatientContext {
  weightKg?: number | null;
  ageMonths?: number | null;
  isNeonate?: boolean;
  isPregnant?: boolean;
  isLactating?: boolean;
  hasRenalImpairment?: boolean;
}

export interface ClinicalSummaryPoint {
  heading?: string;
  text: string;
  why_detail?: string;
  citations?: number[];
}

export interface MissingInfoChip {
  label: string;
  mode: 'send' | 'prefill';
  promptText: string;
}

export type ClarificationQuestionType = 'single_select' | 'multi_select' | 'pills_with_input';

export interface ClarificationQuestionItem {
  id: string;
  label: string;
  type: ClarificationQuestionType;
  input_placeholder?: string;
  options: string[];
}

export interface ClarificationAnswerSelection {
  id: string;
  label: string;
  value: string;
}

export interface ClinicalChatAttachment {
  name: string;
  mimeType: string;
  previewUrl?: string;
}

export interface GeneralMedicalAnswer {
  id: string;
  question: string;
  title: string;
  directAnswer: string;
  // Structured Gemini-style multi-turn clinical response fields
  thinking_steps?: string[];
  red_flags?: string[];
  summary_points?: ClinicalSummaryPoint[];
  missing_info_chips?: MissingInfoChip[];
  has_local_rag_match?: boolean;
  general_knowledge_warning?: string;
  keyPoints: Array<{
    heading: string;
    detail: string;
    whyNote?: string;
    citations?: number[];
  }>;
  egyptianExamples: string[];
  clinicalPearl: string;
  relatedQuestions: string[];
  glossary: GlossaryTerm[];
  canConvertToStudyDeck: boolean;
  createdAt: string;
  // Vera-Health-grade Evidence-First RAG & Deterministic Safety fields
  response_type?: 'conversational' | 'clinical_case' | 'clarification_card';
  router_mode?: 'CONVERSATIONAL' | 'NEW_CLINICAL_CASE' | 'FOLLOW_UP_SAME_CASE';
  text?: string;
  intro?: string;
  questions?: ClarificationQuestionItem[];
  original_question?: string;
  clarification_status?: 'pending' | 'submitted' | 'skipped';
  clarification_summary?: string[];
  clarification_answers?: ClarificationAnswerSelection[];
  responseMode?: 'clinical' | 'chat';
  clinicalIntent?: string;
  evidenceConfidence?: 'high' | 'moderate' | 'limited';
  confidenceNote?: string;
  redFlags?: string[];
  dosingSummary?: string;
  limitations?: string;
  sources?: ClinicalCitationSource[];
  verifiedCalculations?: VerifiedCalculationItem[];
  egyptianMarketMatches?: ClinicalMarketDrugMatch[];
  safetyAlerts?: ClinicalSafetyAlert[];
  phiStripped?: boolean;
  retrievalMs?: number;
}

export interface ChatUserContent {
  text: string;
  attachment?: ClinicalChatAttachment;
}

export interface ChatMessageRecord {
  id: string;
  session_id: string;
  role: 'user' | 'assistant';
  response_type?: 'conversational' | 'clinical_case' | 'clarification_card';
  content_json: ChatUserContent | GeneralMedicalAnswer;
  created_at: string;
}

export interface ChatSessionRecord {
  id: string;
  user_id?: string | null;
  title: string;
  is_public: boolean;
  share_token: string;
  created_at: string;
  updated_at: string;
  messages: ChatMessageRecord[];
}

export interface BookmarkedClinicalReply {
  id: string;
  sessionId: string;
  messageId: string;
  title: string;
  question: string;
  answer: GeneralMedicalAnswer;
  savedAt: string;
}

export interface Topic {
  id: string;
  slug: string;
  dayNumber?: number;
  stageNumber?: number;
  stageTitle?: string;
  title: string;
  rotation: RotationId;
  summary: string;
  cards: [StudyCard, StudyCard, StudyCard, StudyCard];
  stations?: TopicStations;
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

export type ThemeMode = 'light' | 'dark' | 'night-shift';

export type ToastTone = 'success' | 'star' | 'info';

export interface ToastPayload {
  id: number;
  message: string;
  tone: ToastTone;
}

export interface AppPreferences {
  theme: ThemeMode;
  liquidGlass?: boolean;
  snowEnabled: boolean;
  soundEnabled: boolean;
  hapticsEnabled: boolean;
  fontScale: 'normal' | 'large';
  currentRotation: RotationId;
  alarmTime: string;
  alarmEnabled: boolean;
  hasCompletedOnboarding?: boolean;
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
  favorites?: FavoritesState;
  personalNotes?: Record<string, string>;
  completedProcedureIds?: string[];
  completedOsceIds?: string[];
}

export type SafetyLevel = 'safe' | 'caution' | 'avoid';

export type DrugDosageFormCode = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;

export interface DrugSafetyItem {
  level: SafetyLevel;
  note: string;
}

export interface MarketAlternativePreview {
  marketId: number;
  name: string;
  arabicName: string;
  priceEgp: number;
  company: string;
  formLabel: string;
  sameForm: boolean;
}

export interface DrugFormularyEntry {
  id: string;
  name: string;
  aliases: string[];
  activeIngredient: string;
  category: string;
  standardDose: string;
  economicAlternatives: Array<{ name: string; note: string }>;
  safety: {
    pregnancy: DrugSafetyItem;
    lactation: DrugSafetyItem;
    renal: DrugSafetyItem;
    hypertension: DrugSafetyItem;
  };
  arabicName?: string;
  priceEgp?: number;
  oldPriceEgp?: number;
  units?: number;
  company?: string;
  dosageFormLabel?: string;
  usesArabic?: string;
  marketId?: number;
  isSafetyCurated?: boolean;
  liveAlternatives?: MarketAlternativePreview[];
}

export type RxSetting = 'er' | 'clinic' | 'both';

export type RxDrugRole = 'first_line' | 'er_stat' | 'alternative' | 'adjunct';

export interface RxPrescriptionItem {
  drug: string;
  dose: string;
  duration: string;
  role?: RxDrugRole;
  egpNote?: string;
}

export interface RxTemplate {
  id: string;
  title: string;
  category: string;
  rotation: RotationId;
  setting?: RxSetting;
  complaint: string;
  prescription: RxPrescriptionItem[];
  alternatives?: string[];
  neverDo?: string[];
  disposition?: string;
  patientAdvice: string[];
  redFlags: string[];
  evidenceSource?: string;
}

export interface ProcedureItem {
  id: string;
  title: string;
  subtitle: string;
  rotation: RotationId;
  diagram: 'abg' | 'foley' | 'sutures' | 'ecg' | 'cannula' | 'ngt' | 'burns';
  steps: string[];
  pitfalls: string[];
  quickTable?: Array<{ col1: string; col2: string; col3: string }>;
}

export interface LabEcgAnalysis {
  title: string;
  summary: string;
  abnormalValues: Array<{
    parameter: string;
    value: string;
    status: 'critical' | 'high' | 'low' | 'normal';
    note: string;
  }>;
  likelyCauses: string[];
  nextErSteps: string[];
  redFlags: string[];
}

export interface OsceCase {
  id: string;
  title: string;
  rotation: RotationId;
  patientName: string;
  ageGender: string;
  openingComplaint: string;
  patientPersona: string;
  expectedRedFlags: string[];
}

export interface OsceMessage {
  id: string;
  role: 'patient' | 'doctor' | 'nurse';
  text: string;
}

export interface OsceEvaluation {
  score: number;
  gradeLabel: string;
  summary: string;
  goodPoints: string[];
  missedRedFlags: string[];
  idealManagement: string[];
}
