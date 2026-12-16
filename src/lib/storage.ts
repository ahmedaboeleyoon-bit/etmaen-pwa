import type {
  AppPreferences,
  DidYouKnowItem,
  ExportBundle,
  FavoritesState,
  GeneralMedicalAnswer,
  MistakeItem,
  SrsProgress,
  Topic,
  UserProfile,
} from '../types';

const KEYS = {
  PREFS: 'etmaen_prefs_v1',
  TOPICS: 'etmaen_topics_v1',
  SRS: 'etmaen_srs_v1',
  MISTAKES: 'etmaen_mistakes_v1',
  COMPLETED_DOSES: 'etmaen_completed_doses_v1',
  GUEST_PROFILE: 'etmaen_guest_profile_v1',
  DYK_CACHE: 'etmaen_dyk_v1',
  PROCEDURES_DONE: 'etmaen_procedures_done_v1',
  OSCE_DONE: 'etmaen_osce_done_v1',
  FAVORITES: 'etmaen_favorites_v1',
  PERSONAL_NOTES: 'etmaen_notes_v1',
  QA_HISTORY: 'etmaen_qa_history_v1',
  THEME_DEFAULT_LIGHT_V1: 'etmaen_theme_default_light_v1',
};

export const DEFAULT_PREFS: AppPreferences = {
  theme: 'light',
  liquidGlass: true,
  snowEnabled: true,
  soundEnabled: true,
  hapticsEnabled: true,
  fontScale: 'normal',
  currentRotation: 'emergency',
  alarmTime: '21:00',
  alarmEnabled: false,
  hasCompletedOnboarding: false,
};

export const DEFAULT_FAVORITES: FavoritesState = {
  rx: [],
  drugs: [],
  procedures: [],
  topics: [],
};

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota issues cleanly
  }
}

export function loadPrefs(): AppPreferences {
  const saved = safeRead<Partial<AppPreferences>>(KEYS.PREFS, {});
  const merged: AppPreferences = { ...DEFAULT_PREFS, ...saved };
  try {
    if (!localStorage.getItem(KEYS.THEME_DEFAULT_LIGHT_V1)) {
      localStorage.setItem(KEYS.THEME_DEFAULT_LIGHT_V1, '1');
      merged.theme = 'light';
      savePrefs(merged);
    }
  } catch {
    // Ignore storage quota/privacy issues cleanly
  }
  return merged;
}

export function savePrefs(prefs: AppPreferences) {
  safeWrite(KEYS.PREFS, prefs);
}

export function loadStoredTopics(): Topic[] {
  return safeRead<Topic[]>(KEYS.TOPICS, []);
}

export function saveStoredTopics(topics: Topic[]) {
  safeWrite(KEYS.TOPICS, topics);
}

export function loadSrsProgress(): SrsProgress[] {
  return safeRead<SrsProgress[]>(KEYS.SRS, []);
}

export function saveSrsProgress(list: SrsProgress[]) {
  safeWrite(KEYS.SRS, list);
}

export function loadMistakes(): MistakeItem[] {
  return safeRead<MistakeItem[]>(KEYS.MISTAKES, []);
}

export function saveMistakes(list: MistakeItem[]) {
  safeWrite(KEYS.MISTAKES, list);
}

export function loadCompletedDoses(): string[] {
  return safeRead<string[]>(KEYS.COMPLETED_DOSES, []);
}

export function saveCompletedDoses(ids: string[]) {
  safeWrite(KEYS.COMPLETED_DOSES, ids);
}

export function loadCachedDyk(): DidYouKnowItem[] {
  return safeRead<DidYouKnowItem[]>(KEYS.DYK_CACHE, []);
}

export function saveCachedDyk(items: DidYouKnowItem[]) {
  safeWrite(KEYS.DYK_CACHE, items);
}

export function loadCompletedProcedures(): string[] {
  return safeRead<string[]>(KEYS.PROCEDURES_DONE, []);
}

export function saveCompletedProcedures(ids: string[]) {
  safeWrite(KEYS.PROCEDURES_DONE, ids);
}

export function loadCompletedOsce(): string[] {
  return safeRead<string[]>(KEYS.OSCE_DONE, []);
}

export function saveCompletedOsce(ids: string[]) {
  safeWrite(KEYS.OSCE_DONE, ids);
}

export function loadFavorites(): FavoritesState {
  const saved = safeRead<Partial<FavoritesState>>(KEYS.FAVORITES, {});
  return {
    rx: Array.isArray(saved.rx) ? saved.rx : [],
    drugs: Array.isArray(saved.drugs) ? saved.drugs : [],
    procedures: Array.isArray(saved.procedures) ? saved.procedures : [],
    topics: Array.isArray(saved.topics) ? saved.topics : [],
  };
}

export function saveFavorites(favorites: FavoritesState) {
  safeWrite(KEYS.FAVORITES, favorites);
}

export function loadPersonalNotes(): Record<string, string> {
  const saved = safeRead<Record<string, unknown>>(KEYS.PERSONAL_NOTES, {});
  const out: Record<string, string> = {};
  if (saved && typeof saved === 'object') {
    for (const [k, v] of Object.entries(saved)) {
      if (typeof v === 'string' && v.trim()) out[k] = v;
    }
  }
  return out;
}

export function savePersonalNotes(notes: Record<string, string>) {
  safeWrite(KEYS.PERSONAL_NOTES, notes);
}

export function loadQaHistory(): GeneralMedicalAnswer[] {
  const saved = safeRead<GeneralMedicalAnswer[]>(KEYS.QA_HISTORY, []);
  return Array.isArray(saved) ? saved : [];
}

export function saveQaHistory(items: GeneralMedicalAnswer[]) {
  safeWrite(KEYS.QA_HISTORY, items.slice(0, 25));
}

export function loadOrCreateGuestProfile(): UserProfile {
  const existing = safeRead<UserProfile | null>(KEYS.GUEST_PROFILE, null);
  if (existing && existing.trialEndsAt) {
    return existing;
  }
  const now = new Date();
  const trialEnd = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
  const fresh: UserProfile = {
    id: 'local-intern-guest',
    email: 'guest@etmaen.local',
    fullName: 'دكتور امتياز',
    currentRotation: 'emergency',
    trialEndsAt: trialEnd.toISOString(),
    isSubscribed: false,
    subscribedAt: null,
    activatedCode: null,
    alarmTime: '21:00',
    isLocalGuest: true,
  };
  safeWrite(KEYS.GUEST_PROFILE, fresh);
  return fresh;
}

export function saveGuestProfile(profile: UserProfile) {
  safeWrite(KEYS.GUEST_PROFILE, profile);
}

export function normalizeQuery(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/[^\u0600-\u06FFa-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function findCachedTopicByQuery(topics: Topic[], query: string): Topic | null {
  const norm = normalizeQuery(query);
  if (!norm) return null;
  for (const t of topics) {
    const titleNorm = normalizeQuery(t.title);
    const slugNorm = normalizeQuery(t.slug.replace(/-/g, ' '));
    if (
      titleNorm === norm ||
      slugNorm === norm ||
      (norm.length >= 3 && (titleNorm.includes(norm) || norm.includes(titleNorm)))
    ) {
      return t;
    }
  }
  return null;
}

export function downloadExportBundle(bundle: ExportBundle) {
  const dateTag = new Date().toISOString().slice(0, 10);
  const blob = new Blob([JSON.stringify(bundle, null, 2)], {
    type: 'application/json;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `etmaen-backup-${dateTag}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function parseImportedJson(rawText: string): {
  topics: Topic[];
  srsProgress?: SrsProgress[];
  mistakes?: MistakeItem[];
  completedDoseTopicIds?: string[];
  preferences?: Partial<AppPreferences>;
  favorites?: Partial<FavoritesState>;
  personalNotes?: Record<string, string>;
  completedProcedureIds?: string[];
  completedOsceIds?: string[];
} {
  const parsed = JSON.parse(rawText) as unknown;

  // Support either full ExportBundle OR direct Topic[] pack OR single Topic object
  if (Array.isArray(parsed)) {
    const valid = parsed.filter(isValidTopic);
    if (valid.length === 0) {
      throw new Error('لم يتم العثور على مواضيع صالحة داخل الملف.');
    }
    return { topics: valid.map((t) => ({ ...t, source: 'imported' as const })) };
  }

  if (parsed && typeof parsed === 'object') {
    const obj = parsed as Record<string, unknown>;
    if (Array.isArray(obj.topics)) {
      const valid = (obj.topics as unknown[]).filter(isValidTopic);
      const rawNotes =
        obj.personalNotes && typeof obj.personalNotes === 'object'
          ? Object.fromEntries(
              Object.entries(obj.personalNotes as Record<string, unknown>).filter(
                ([, v]) => typeof v === 'string' && v.trim().length > 0
              ) as Array<[string, string]>
            )
          : undefined;
      return {
        topics: valid.map((t) => ({ ...t, source: t.source || 'imported' })),
        srsProgress: Array.isArray(obj.srsProgress) ? (obj.srsProgress as SrsProgress[]) : undefined,
        mistakes: Array.isArray(obj.mistakes) ? (obj.mistakes as MistakeItem[]) : undefined,
        completedDoseTopicIds: Array.isArray(obj.completedDoseTopicIds)
          ? (obj.completedDoseTopicIds as string[])
          : undefined,
        preferences:
          obj.preferences && typeof obj.preferences === 'object'
            ? (obj.preferences as Partial<AppPreferences>)
            : undefined,
        favorites:
          obj.favorites && typeof obj.favorites === 'object'
            ? (obj.favorites as Partial<FavoritesState>)
            : undefined,
        personalNotes: rawNotes,
        completedProcedureIds: Array.isArray(obj.completedProcedureIds)
          ? (obj.completedProcedureIds as string[])
          : undefined,
        completedOsceIds: Array.isArray(obj.completedOsceIds)
          ? (obj.completedOsceIds as string[])
          : undefined,
      };
    }
    if (isValidTopic(obj)) {
      return { topics: [{ ...obj, source: 'imported' }] };
    }
  }

  throw new Error('صيغة ملف JSON غير مدعومة. يجب أن يحتوي على حزمة مواضيع أو نسخة احتياطية من اطمئن.');
}

function isValidTopic(item: unknown): item is Topic {
  if (!item || typeof item !== 'object') return false;
  const t = item as Partial<Topic>;
  return Boolean(
    typeof t.id === 'string' &&
      typeof t.title === 'string' &&
      Array.isArray(t.cards) &&
      t.cards.length === 4 &&
      Array.isArray(t.questions) &&
      t.questions.length >= 1
  );
}
