import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type {
  AppPreferences,
  ClinicalQuestion,
  DidYouKnowItem,
  DrugFormularyEntry,
  ExportBundle,
  FavoriteBucket,
  FavoritesState,
  GlossaryTerm,
  MistakeItem,
  RotationId,
  SrsProgress,
  TabId,
  ThemeMode,
  ToastPayload,
  ToastTone,
  ToolId,
  Topic,
  UserProfile,
} from '../types';
import { SEED_TOPICS } from '../data/seedTopics';
import { SEED_DID_YOU_KNOW } from '../data/didYouKnow';
import { EGYPTIAN_DRUG_FORMULARY } from '../data/egyptianDrugFormulary';
import {
  buildFormularyEntryFromMarketDrug,
  getCachedEgyptianDrugsIndex,
  loadDrugUsesById,
  loadEgyptianDrugsIndex,
  resolveDrugSheetEntry,
} from '../lib/egyptianDrugsDb';
import { useLanguage } from '../i18n';
import { soundEngine } from '../lib/soundEngine';
import { alarmEngine } from '../lib/alarmEngine';
import { clearLocalChatSessions } from '../lib/chatStore';
import { createInitialSrsProgress, evaluateSrsReview, isReviewDue } from '../lib/srs';
import {
  DEFAULT_FAVORITES,
  downloadExportBundle,
  loadCachedDyk,
  loadCompletedDoses,
  loadCompletedOsce,
  loadCompletedProcedures,
  loadFavorites,
  loadMistakes,
  loadOrCreateGuestProfile,
  loadPersonalNotes,
  loadPrefs,
  loadSrsProgress,
  loadStoredTopics,
  parseImportedJson,
  saveCachedDyk,
  saveCompletedDoses,
  saveCompletedOsce,
  saveCompletedProcedures,
  saveFavorites,
  saveGuestProfile,
  saveMistakes,
  savePersonalNotes,
  savePrefs,
  saveSrsProgress,
  saveStoredTopics,
} from '../lib/storage';
import {
  fetchRemoteDidYouKnow,
  fetchRemoteSrs,
  fetchRemoteTopics,
  fetchUserProfile,
  isSupabaseConfigured,
  redeemActivationCodeRemote,
  signInWithEmail,
  signOutUser,
  signUpWithEmail,
  supabase,
  updateRemoteProfile,
  upsertRemoteSrs,
  upsertRemoteTopic,
} from '../lib/supabase';

interface AppContextValue {
  activeTab: TabId;
  setActiveTab: (tab: TabId) => void;
  activeTool: ToolId;
  setActiveTool: (tool: ToolId) => void;
  openTool: (tool: ToolId) => void;
  selectedRxId: string | null;
  setSelectedRxId: (id: string | null) => void;
  selectedProcedureId: string | null;
  setSelectedProcedureId: (id: string | null) => void;
  prefs: AppPreferences;
  toggleTheme: () => void;
  setThemeMode: (theme: ThemeMode) => void;
  toast: ToastPayload | null;
  showToast: (message: string, tone?: ToastTone) => void;
  toggleLiquidGlass: () => void;
  toggleSnow: () => void;
  toggleSound: () => void;
  toggleHaptics: () => void;
  setFontScale: (scale: 'normal' | 'large') => void;
  setRotation: (rot: RotationId) => void;
  setAlarmTime: (time: string) => void;
  toggleAlarmEnabled: () => Promise<void>;
  testLoudAlarmNow: () => Promise<void>;
  stopAlarmAndOpenToday: () => Promise<void>;
  snoozeAlarmFiveMinutes: () => Promise<void>;
  alarmRinging: boolean;
  alarmStatusMsg: string | null;

  topics: Topic[];
  didYouKnowList: DidYouKnowItem[];
  srsList: SrsProgress[];
  dueReviews: Array<{ progress: SrsProgress; topic: Topic }>;
  upcomingReviews: Array<{ progress: SrsProgress; topic: Topic }>;
  masteredReviews: Array<{ progress: SrsProgress; topic: Topic }>;
  mistakes: MistakeItem[];
  completedDoseTopicIds: string[];
  todayDoseTopic: Topic;

  // Actions
  completeTopicFoundation: (topicId: string) => void;
  submitSrsEvaluation: (topicId: string, outcome: 'remembered' | 'forgot') => void;
  recordMistake: (topic: Topic, question: ClinicalQuestion, wrongChoiceIndex: number) => void;
  resolveMistake: (mistakeId: string) => void;
  addOrUpdateTopic: (topic: Topic) => void;

  // Glossary Bottom Sheet
  activeGlossaryTerm: GlossaryTerm | null;
  openGlossaryTerm: (term: GlossaryTerm) => void;
  closeGlossaryTerm: () => void;

  // Drug Safety & Economic Alternatives Bottom Sheet (#2 & #4 + 27,617 Egyptian Market DB)
  activeDrug: DrugFormularyEntry | null;
  activeDrugContext: string | null;
  openDrugByName: (name: string, contextText?: string) => void;
  openMarketDrugById: (marketId: number) => void;
  closeDrugSheet: () => void;

  // Quick Handoff from Drug Sheet / Global Search -> Gemini / Drugs Directory
  askGeminiDraft: string | null;
  askGeminiWithPrompt: (question: string) => void;
  clearAskGeminiDraft: () => void;
  drugDirectorySearchPreset: string | null;
  openDrugsDirectoryWithQuery: (query: string) => void;
  clearDrugDirectorySearchPreset: () => void;

  // Procedures & OSCE Tracking for Readiness Map (#5, #3, #7)
  completedProcedureIds: string[];
  toggleProcedureDone: (id: string) => void;
  completedOsceIds: string[];
  markOsceCompleted: (id: string) => void;

  // Favorites ("شنطة الشفت") & Personal Notes
  favorites: FavoritesState;
  toggleFavorite: (bucket: FavoriteBucket, id: string) => void;
  isFavorite: (bucket: FavoriteBucket, id: string) => boolean;
  totalFavoritesCount: number;
  personalNotes: Record<string, string>;
  setPersonalNote: (key: string, text: string) => void;

  // Profile Display Name & Onboarding
  updateDisplayName: (name: string) => void;
  completeOnboarding: (payload?: {
    fullName?: string;
    rotation?: RotationId;
    alarmTime?: string;
  }) => void;
  reopenOnboarding: () => void;

  // 5-Second Welcome Reassurance Splash
  showWelcomeSplash: boolean;
  openWelcomeSplash: () => void;
  closeWelcomeSplash: () => void;

  // Global Modal Overlay Tracking (pauses SnowCanvas automatically for 60fps modals)
  isAnyModalOpen: boolean;
  registerModalOpen: () => () => void;

  // Auth, Trial & Subscription
  profile: UserProfile;
  isPremiumUnlocked: boolean;
  trialDaysLeft: number;
  authLoading: boolean;
  isOnline: boolean;
  syncStatus: 'idle' | 'syncing' | 'synced' | 'offline';
  handleSignUp: (email: string, password: string, fullName: string) => Promise<void>;
  handleSignIn: (email: string, password: string) => Promise<void>;
  handleSignOut: () => Promise<void>;
  handleRedeemCode: (code: string) => Promise<{ success: boolean; message: string }>;
  simulateTrialToggleForPreview: () => void;
  syncWithSupabaseNow: () => Promise<void>;

  // Backup / Feeding
  exportAllData: () => void;
  importDataFromText: (rawText: string) => { importedTopicsCount: number };
}

const AppContext = createContext<AppContextValue | null>(null);

function mergeTopics(seed: Topic[], custom: Topic[]): Topic[] {
  const byId = new Map<string, Topic>();
  for (const t of seed) byId.set(t.id, t);
  for (const t of custom) byId.set(t.id, t);
  return Array.from(byId.values());
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { lang, t } = useLanguage();
  const langRef = useRef(lang);
  langRef.current = lang;
  const [activeTab, setActiveTab] = useState<TabId>('today');
  const [activeTool, setActiveTool] = useState<ToolId>('hub');
  const [selectedRxId, setSelectedRxId] = useState<string | null>(null);
  const [selectedProcedureId, setSelectedProcedureId] = useState<string | null>(null);
  const [prefs, setPrefs] = useState<AppPreferences>(() => loadPrefs());
  const [customTopics, setCustomTopics] = useState<Topic[]>(() => loadStoredTopics());
  const [srsList, setSrsList] = useState<SrsProgress[]>(() => loadSrsProgress());
  const [mistakes, setMistakes] = useState<MistakeItem[]>(() => loadMistakes());
  const [completedDoseTopicIds, setCompletedDoseTopicIds] = useState<string[]>(() =>
    loadCompletedDoses()
  );
  const [remoteDyk, setRemoteDyk] = useState<DidYouKnowItem[]>(() => loadCachedDyk());
  const [profile, setProfile] = useState<UserProfile>(() => loadOrCreateGuestProfile());
  const [authLoading, setAuthLoading] = useState(false);
  const [isOnline, setIsOnline] = useState<boolean>(
    typeof navigator !== 'undefined' ? navigator.onLine !== false : true
  );
  const [syncStatus, setSyncStatus] = useState<'idle' | 'syncing' | 'synced' | 'offline'>(
    typeof navigator !== 'undefined' && navigator.onLine === false ? 'offline' : 'idle'
  );
  const [activeGlossaryTerm, setActiveGlossaryTerm] = useState<GlossaryTerm | null>(null);
  const [activeDrug, setActiveDrug] = useState<DrugFormularyEntry | null>(null);
  const [activeDrugContext, setActiveDrugContext] = useState<string | null>(null);
  const [askGeminiDraft, setAskGeminiDraft] = useState<string | null>(null);
  const [drugDirectorySearchPreset, setDrugDirectorySearchPreset] = useState<string | null>(null);
  const drugRequestTokenRef = useRef(0);
  const [completedProcedureIds, setCompletedProcedureIds] = useState<string[]>(() =>
    loadCompletedProcedures()
  );
  const [completedOsceIds, setCompletedOsceIds] = useState<string[]>(() => loadCompletedOsce());
  const [favorites, setFavorites] = useState<FavoritesState>(() => loadFavorites());
  const [personalNotes, setPersonalNotes] = useState<Record<string, string>>(() =>
    loadPersonalNotes()
  );
  const [showWelcomeSplash, setShowWelcomeSplash] = useState(true);
  const [openModalCount, setOpenModalCount] = useState(0);
  const [alarmRinging, setAlarmRinging] = useState(false);
  const [alarmStatusMsg, setAlarmStatusMsg] = useState<string | null>(null);
  const [snoozeUntilMs, setSnoozeUntilMs] = useState<number | null>(null);
  const [clockTick, setClockTick] = useState(() => Date.now());
  const [toast, setToast] = useState<ToastPayload | null>(null);

  const lastAlarmTriggeredKeyRef = useRef('');
  const syncInFlightRef = useRef(false);
  const toastTimerRef = useRef<number | null>(null);
  const favoritesRef = useRef(favorites);
  favoritesRef.current = favorites;
  const prefsRef = useRef(prefs);
  prefsRef.current = prefs;
  const profileRef = useRef(profile);
  profileRef.current = profile;
  const srsListRef = useRef(srsList);
  srsListRef.current = srsList;
  const mistakesRef = useRef(mistakes);
  mistakesRef.current = mistakes;

  // Lightweight 60s + visibility clock tick so midnight & SRS review windows unlock live
  useEffect(() => {
    const tick = () => setClockTick(Date.now());
    const id = window.setInterval(tick, 60_000);
    const onVis = () => {
      if (!document.hidden) tick();
    };
    document.addEventListener('visibilitychange', onVis);
    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  const registerModalOpen = useCallback(() => {
    setOpenModalCount((c) => c + 1);
    return () => {
      setOpenModalCount((c) => Math.max(0, c - 1));
    };
  }, []);

  // Initialize Web Audio capture listener once (Egyptian Drugs DB stays strictly lazy-loaded)
  useEffect(() => {
    return soundEngine.initCaptureListener();
  }, []);

  useEffect(() => {
    soundEngine.setEnabled(prefs.soundEnabled);
    soundEngine.setHapticsEnabled(prefs.hapticsEnabled);
  }, [prefs.soundEnabled, prefs.hapticsEnabled]);

  // Apply Light/Dark/Warm Night Shift class, color-scheme, theme-color meta, Apple Liquid Glass mode & comfortable font scale to <html>
  useEffect(() => {
    const root = document.documentElement;
    if (prefs.theme === 'night-shift') {
      root.classList.add('dark', 'night-shift');
      root.style.colorScheme = 'dark';
    } else if (prefs.theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('night-shift');
      root.style.colorScheme = 'dark';
    } else {
      root.classList.remove('dark', 'night-shift');
      root.style.colorScheme = 'light';
    }
    root.setAttribute('data-liquid-glass', prefs.liquidGlass === false ? 'off' : 'on');
    root.setAttribute('data-font-scale', prefs.fontScale);
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute(
        'content',
        prefs.theme === 'night-shift'
          ? '#130f0b'
          : prefs.theme === 'dark'
            ? '#050c17'
            : '#F4F8FC'
      );
    }
    savePrefs(prefs);
  }, [prefs]);

  // Clean up any pending toast timer on unmount
  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((message: string, tone: ToastTone = 'success') => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now() + Math.floor(Math.random() * 1000), message, tone });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 2200);
  }, []);

  // Persist local stores
  useEffect(() => {
    saveStoredTopics(customTopics);
  }, [customTopics]);

  useEffect(() => {
    saveSrsProgress(srsList);
  }, [srsList]);

  useEffect(() => {
    saveMistakes(mistakes);
  }, [mistakes]);

  useEffect(() => {
    saveCompletedProcedures(completedProcedureIds);
  }, [completedProcedureIds]);

  useEffect(() => {
    saveCompletedOsce(completedOsceIds);
  }, [completedOsceIds]);

  useEffect(() => {
    saveCompletedDoses(completedDoseTopicIds);
  }, [completedDoseTopicIds]);

  useEffect(() => {
    saveFavorites(favorites);
  }, [favorites]);

  useEffect(() => {
    savePersonalNotes(personalNotes);
  }, [personalNotes]);

  const topics = useMemo(() => mergeTopics(SEED_TOPICS, customTopics), [customTopics]);

  const didYouKnowList = useMemo(() => {
    const byId = new Map<string, DidYouKnowItem>();
    for (const d of SEED_DID_YOU_KNOW) byId.set(d.id, d);
    for (const d of remoteDyk) byId.set(d.id, d);
    return Array.from(byId.values());
  }, [remoteDyk]);

  // Trial & Subscription status calculation
  const { isPremiumUnlocked, trialDaysLeft } = useMemo(() => {
    if (profile.isSubscribed) {
      return { isPremiumUnlocked: true, trialDaysLeft: 0 };
    }
    const diffMs = new Date(profile.trialEndsAt).getTime() - clockTick;
    if (diffMs > 0) {
      return {
        isPremiumUnlocked: true,
        trialDaysLeft: Math.max(1, Math.ceil(diffMs / (24 * 60 * 60 * 1000))),
      };
    }
    return { isPremiumUnlocked: false, trialDaysLeft: 0 };
  }, [profile, clockTick]);

  // Partition SRS into Due, Upcoming (Locked), and Mastered (Day 21)
  const { dueReviews, upcomingReviews, masteredReviews } = useMemo(() => {
    const topicMap = new Map(topics.map((t) => [t.id, t]));
    const now = new Date(clockTick);
    const due: Array<{ progress: SrsProgress; topic: Topic }> = [];
    const upcoming: Array<{ progress: SrsProgress; topic: Topic }> = [];
    const mastered: Array<{ progress: SrsProgress; topic: Topic }> = [];

    for (const p of srsList) {
      const topic = topicMap.get(p.topicId);
      if (!topic) continue;
      if (p.mastered || p.stage >= 5) {
        mastered.push({ progress: p, topic });
      } else if (isReviewDue(p, now)) {
        due.push({ progress: p, topic });
      } else {
        upcoming.push({ progress: p, topic });
      }
    }

    upcoming.sort(
      (a, b) =>
        new Date(a.progress.nextReviewAt).getTime() - new Date(b.progress.nextReviewAt).getTime()
    );

    return { dueReviews: due, upcomingReviews: upcoming, masteredReviews: mastered };
  }, [srsList, topics, clockTick]);

  // Choose Today's Dose matching current rotation (preferring an uncompleted topic first)
  const todayDoseTopic = useMemo(() => {
    const inRotation = topics.filter((t) => t.rotation === prefs.currentRotation);
    const pool = inRotation.length > 0 ? inRotation : topics;
    const uncompleted = pool.find((t) => !completedDoseTopicIds.includes(t.id));
    if (uncompleted) return uncompleted;
    // Rotate deterministically by local calendar day if all completed
    const nowLocal = new Date(clockTick);
    const localDayNumber = Math.floor(
      new Date(nowLocal.getFullYear(), nowLocal.getMonth(), nowLocal.getDate()).getTime() /
        (24 * 60 * 60 * 1000)
    );
    const dayIndex = ((localDayNumber % pool.length) + pool.length) % pool.length;
    return pool[dayIndex];
  }, [topics, prefs.currentRotation, completedDoseTopicIds, clockTick]);

  const syncWithSupabaseNow = useCallback(async () => {
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      setSyncStatus('offline');
      return;
    }
    if (!isSupabaseConfigured || !supabase) {
      setSyncStatus('idle');
      return;
    }
    if (syncInFlightRef.current) return;
    syncInFlightRef.current = true;
    setSyncStatus('syncing');
    try {
      const [remoteTopicsData, remoteDykData] = await Promise.all([
        fetchRemoteTopics(),
        fetchRemoteDidYouKnow(),
      ]);

      if (remoteTopicsData.length > 0) {
        setCustomTopics((prev) => {
          const map = new Map(prev.map((t) => [t.id, t]));
          for (const rt of remoteTopicsData) map.set(rt.id, rt);
          return Array.from(map.values());
        });
      }

      if (remoteDykData.length > 0) {
        setRemoteDyk(remoteDykData);
        saveCachedDyk(remoteDykData);
      }

      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (session?.user) {
        const fetched = await fetchUserProfile(session.user);
        if (fetched) {
          setProfile(fetched.profile);
          setPrefs((prev) => ({
            ...prev,
            currentRotation: fetched.profile.currentRotation,
            alarmTime: fetched.profile.alarmTime,
          }));
          if (fetched.mistakes && fetched.mistakes.length > 0) {
            setMistakes((prev) => {
              const map = new Map(prev.map((m) => [m.id, m]));
              for (const rm of fetched.mistakes!) {
                const existing = map.get(rm.id);
                if (
                  !existing ||
                  Date.parse(rm.recordedAt || '') >= Date.parse(existing.recordedAt || '')
                ) {
                  map.set(rm.id, rm);
                }
              }
              return Array.from(map.values());
            });
          }
        } else {
          // Ensure authenticated user is never stuck in guest mode if profile row is missing
          setProfile((prev) => ({
            ...prev,
            id: session.user.id,
            email: session.user.email || prev.email,
            fullName:
              (session.user.user_metadata?.full_name as string | undefined) || prev.fullName,
            isLocalGuest: false,
          }));
        }

        const remoteSrs = await fetchRemoteSrs(session.user.id);
        if (remoteSrs.length > 0) {
          setSrsList((prev) => {
            const map = new Map(prev.map((s) => [s.topicId, s]));
            for (const rs of remoteSrs) {
              const existing = map.get(rs.topicId);
              const remoteMs = Date.parse(rs.lastReviewedAt || '') || 0;
              const localMs = Date.parse(existing?.lastReviewedAt || '') || 0;
              if (!existing || remoteMs >= localMs) {
                map.set(rs.topicId, rs);
              }
            }
            return Array.from(map.values());
          });
        }
      }

      setSyncStatus('synced');
    } catch {
      setSyncStatus(typeof navigator !== 'undefined' && navigator.onLine === false ? 'offline' : 'idle');
    } finally {
      syncInFlightRef.current = false;
    }
  }, []);

  // Track genuine browser online/offline transitions and re-sync when back online
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleOnline = () => {
      setIsOnline(true);
      setSyncStatus((prev) => (prev === 'offline' ? 'idle' : prev));
      void syncWithSupabaseNow();
    };
    const handleOffline = () => {
      setIsOnline(false);
      setSyncStatus('offline');
    };
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [syncWithSupabaseNow]);

  // Listen to Supabase Auth state changes & run initial sync (deduped via syncInFlightRef)
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;

    void syncWithSupabaseNow();

    const { data: listener } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'INITIAL_SESSION') return;
      if (session?.user) {
        void syncWithSupabaseNow();
      } else {
        setProfile(loadOrCreateGuestProfile());
      }
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, [syncWithSupabaseNow]);

  const toggleTheme = useCallback(() => {
    const current = prefsRef.current.theme;
    const next: ThemeMode =
      current === 'light' ? 'dark' : current === 'dark' ? 'night-shift' : 'light';
    setPrefs((p) => ({ ...p, theme: next }));
    const en = langRef.current === 'en';
    showToast(
      next === 'dark'
        ? en
          ? 'Dark mode'
          : 'الوضع الليلي'
        : next === 'night-shift'
          ? en
            ? 'Warm Night Shift mode enabled'
            : 'وضع النبطشية الدافئ مفعّل'
          : en
            ? 'Light mode'
            : 'الوضع النهاري',
      'info'
    );
  }, [showToast]);

  const setThemeMode = useCallback(
    (theme: ThemeMode) => {
      setPrefs((p) => ({ ...p, theme }));
      const en = langRef.current === 'en';
      showToast(
        theme === 'dark'
          ? en
            ? 'Dark mode'
            : 'الوضع الليلي'
          : theme === 'night-shift'
            ? en
              ? 'Warm Night Shift mode enabled'
              : 'وضع النبطشية الدافئ مفعّل'
            : en
              ? 'Light mode'
              : 'الوضع النهاري',
        'info'
      );
    },
    [showToast]
  );

  const toggleLiquidGlass = useCallback(() => {
    setPrefs((p) => ({ ...p, liquidGlass: p.liquidGlass === false ? true : false }));
  }, []);

  const toggleSnow = useCallback(() => {
    setPrefs((p) => ({ ...p, snowEnabled: !p.snowEnabled }));
  }, []);

  const toggleSound = useCallback(() => {
    setPrefs((p) => ({ ...p, soundEnabled: !p.soundEnabled }));
  }, []);

  const toggleHaptics = useCallback(() => {
    setPrefs((p) => ({ ...p, hapticsEnabled: !p.hapticsEnabled }));
  }, []);

  const setFontScale = useCallback((fontScale: 'normal' | 'large') => {
    setPrefs((p) => ({ ...p, fontScale }));
  }, []);

  const setRotation = useCallback((rot: RotationId) => {
    setPrefs((p) => ({ ...p, currentRotation: rot }));
    const cur = profileRef.current;
    const updated = { ...cur, currentRotation: rot };
    setProfile(updated);
    if (cur.isLocalGuest) {
      saveGuestProfile(updated);
    } else if (isSupabaseConfigured) {
      updateRemoteProfile(cur.id, { current_rotation: rot }).catch(() => {});
    }
  }, []);

  const setAlarmTime = useCallback((time: string) => {
    const wasEnabled = prefsRef.current.alarmEnabled;
    setPrefs((p) => ({ ...p, alarmTime: time }));
    if (wasEnabled) {
      alarmEngine
        .scheduleDailyAlarm(time)
        .then((res) => setAlarmStatusMsg(res.message))
        .catch(() => {});
    }
    const cur = profileRef.current;
    const updated = { ...cur, alarmTime: time };
    setProfile(updated);
    if (cur.isLocalGuest) {
      saveGuestProfile(updated);
    } else if (isSupabaseConfigured) {
      updateRemoteProfile(cur.id, { alarm_time: time }).catch(() => {});
    }
  }, []);

  const toggleAlarmEnabled = useCallback(async () => {
    const nextEnabled = !prefs.alarmEnabled;
    setPrefs((p) => ({ ...p, alarmEnabled: nextEnabled }));
    if (nextEnabled) {
      const res = await alarmEngine.scheduleDailyAlarm(prefs.alarmTime);
      setAlarmStatusMsg(res.message);
    } else {
      await alarmEngine.cancelDailyAlarm();
      setSnoozeUntilMs(null);
      setAlarmRinging(false);
      setAlarmStatusMsg(
        langRef.current === 'en' ? 'Daily alarm turned off.' : 'تم إيقاف المنبه اليومي.'
      );
    }
  }, [prefs.alarmEnabled, prefs.alarmTime]);

  const testLoudAlarmNow = useCallback(async () => {
    setAlarmRinging(true);
    await alarmEngine.startLoudAlarm(true);
  }, []);

  const stopAlarmAndOpenToday = useCallback(async () => {
    await alarmEngine.stopLoudAlarm();
    setAlarmRinging(false);
    setSnoozeUntilMs(null);
    setActiveTab('today');
  }, []);

  const snoozeAlarmFiveMinutes = useCallback(async () => {
    await alarmEngine.stopLoudAlarm();
    setAlarmRinging(false);
    setSnoozeUntilMs(Date.now() + 5 * 60 * 1000);
    setAlarmStatusMsg(
      langRef.current === 'en' ? 'Snoozed for 5 minutes.' : 'تم ضبط غفوة لمدة 5 دقائق.'
    );
  }, []);

  // In-app active alarm clock watcher (fires loud alarm right on HH:MM or snooze expiry)
  useEffect(() => {
    if (!prefs.alarmEnabled && !snoozeUntilMs) return;

    const checkTick = () => {
      const now = new Date();
      if (snoozeUntilMs && now.getTime() >= snoozeUntilMs) {
        setSnoozeUntilMs(null);
        setAlarmRinging(true);
        void alarmEngine.startLoudAlarm(true);
        return;
      }
      if (!prefs.alarmEnabled) return;
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      const currentHHMM = `${hh}:${mm}`;
      const dayKey = `${now.toDateString()}-${currentHHMM}`;
      if (currentHHMM === prefs.alarmTime && lastAlarmTriggeredKeyRef.current !== dayKey) {
        lastAlarmTriggeredKeyRef.current = dayKey;
        setAlarmRinging(true);
        void alarmEngine.startLoudAlarm(true);
      }
    };

    const id = window.setInterval(checkTick, 1500);
    return () => window.clearInterval(id);
  }, [prefs.alarmEnabled, prefs.alarmTime, snoozeUntilMs]);

  const completeTopicFoundation = useCallback((topicId: string) => {
    setCompletedDoseTopicIds((prev) => (prev.includes(topicId) ? prev : [...prev, topicId]));
    showToast(
      langRef.current === 'en' ? "Today's dose completed!" : 'أتممت جرعة اليوم بنجاح',
      'success'
    );
    const existing = srsListRef.current.find((item) => item.topicId === topicId);
    if (existing) return;
    const fresh = createInitialSrsProgress(topicId);
    setSrsList((prev) => (prev.some((item) => item.topicId === topicId) ? prev : [fresh, ...prev]));
    const cur = profileRef.current;
    if (!cur.isLocalGuest && isSupabaseConfigured) {
      upsertRemoteSrs(cur.id, fresh).catch(() => {});
    }
  }, [showToast]);

  const submitSrsEvaluation = useCallback((topicId: string, outcome: 'remembered' | 'forgot') => {
    const existing = srsListRef.current.find((item) => item.topicId === topicId);
    if (!existing) return;
    const next = evaluateSrsReview(existing, outcome);
    setSrsList((prev) => prev.map((item) => (item.topicId === topicId ? next : item)));
    showToast(
      langRef.current === 'en' ? 'Spaced review saved' : 'تم حفظ المراجعة المتباعدة',
      'success'
    );
    const cur = profileRef.current;
    if (!cur.isLocalGuest && isSupabaseConfigured) {
      upsertRemoteSrs(cur.id, next).catch(() => {});
    }
  }, [showToast]);

  const recordMistake = useCallback(
    (topic: Topic, question: ClinicalQuestion, wrongChoiceIndex: number) => {
      const prev = mistakesRef.current;
      const id = `${topic.id}::${question.id}`;
      const existing = prev.find((m) => m.id === id);
      const updatedList: MistakeItem[] = existing
        ? prev.map((m) =>
            m.id === id
              ? {
                  ...m,
                  wrongChoiceIndex,
                  resolved: false,
                  attempts: m.attempts + 1,
                  recordedAt: new Date().toISOString(),
                }
              : m
          )
        : [
            {
              id,
              topicId: topic.id,
              topicTitle: topic.title,
              question,
              wrongChoiceIndex,
              recordedAt: new Date().toISOString(),
              resolved: false,
              attempts: 1,
            },
            ...prev,
          ];
      setMistakes(updatedList);
      const cur = profileRef.current;
      if (!cur.isLocalGuest && isSupabaseConfigured) {
        updateRemoteProfile(cur.id, { mistakes_json: updatedList }).catch(() => {});
      }
    },
    []
  );

  const resolveMistake = useCallback((mistakeId: string) => {
    const updatedList = mistakesRef.current.map((m) =>
      m.id === mistakeId ? { ...m, resolved: true } : m
    );
    setMistakes(updatedList);
    showToast(
      langRef.current === 'en' ? 'Cleared from Watch Out list' : 'تم تجاوز النقطة بنجاح',
      'success'
    );
    const cur = profileRef.current;
    if (!cur.isLocalGuest && isSupabaseConfigured) {
      updateRemoteProfile(cur.id, { mistakes_json: updatedList }).catch(() => {});
    }
  }, [showToast]);

  const addOrUpdateTopic = useCallback((topic: Topic) => {
    setCustomTopics((prev) => {
      const idx = prev.findIndex((t) => t.id === topic.id || t.slug === topic.slug);
      if (idx >= 0) {
        const clone = [...prev];
        clone[idx] = topic;
        return clone;
      }
      return [topic, ...prev];
    });
    const cur = profileRef.current;
    if (!cur.isLocalGuest && isSupabaseConfigured) {
      upsertRemoteTopic(topic, cur.id).catch(() => {});
    }
  }, []);

  const handleSignUp = useCallback(
    async (email: string, password: string, fullName: string) => {
      setAuthLoading(true);
      try {
        await signUpWithEmail(email, password, fullName);
        await syncWithSupabaseNow();
      } finally {
        setAuthLoading(false);
      }
    },
    [syncWithSupabaseNow]
  );

  const handleSignIn = useCallback(
    async (email: string, password: string) => {
      setAuthLoading(true);
      try {
        await signInWithEmail(email, password);
        await syncWithSupabaseNow();
      } finally {
        setAuthLoading(false);
      }
    },
    [syncWithSupabaseNow]
  );

  const handleSignOut = useCallback(async () => {
    setAuthLoading(true);
    try {
      await signOutUser();
      // Clear user-scoped local caches so another account signing in never inherits prior account data
      setSrsList([]);
      setMistakes([]);
      setCompletedDoseTopicIds([]);
      setCompletedProcedureIds([]);
      setCompletedOsceIds([]);
      setFavorites(DEFAULT_FAVORITES);
      setPersonalNotes({});
      clearLocalChatSessions();
      setProfile(loadOrCreateGuestProfile());
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const handleRedeemCode = useCallback(
    async (code: string) => {
      const res = await redeemActivationCodeRemote(code);
      if (res.success) {
        const cur = profileRef.current;
        const updated: UserProfile = {
          ...cur,
          isSubscribed: true,
          subscribedAt: new Date().toISOString(),
          activatedCode: code.trim().toUpperCase(),
        };
        setProfile(updated);
        if (cur.isLocalGuest) {
          saveGuestProfile(updated);
        } else {
          await syncWithSupabaseNow();
        }
      }
      return res;
    },
    [syncWithSupabaseNow]
  );

  /** Helpful preview switch for guest mode so user can test expired trial & paywall screen cleanly */
  const simulateTrialToggleForPreview = useCallback(() => {
    const cur = profileRef.current;
    const expired = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
    const freshSevenDays = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();
    const currentlyExpired = !cur.isSubscribed && new Date(cur.trialEndsAt).getTime() <= Date.now();
    const updated: UserProfile = {
      ...cur,
      isSubscribed: false,
      trialEndsAt: currentlyExpired ? freshSevenDays : expired,
    };
    setProfile(updated);
    if (cur.isLocalGuest) saveGuestProfile(updated);
  }, []);

  const exportAllData = useCallback(() => {
    const bundle: ExportBundle = {
      app: 'etmaen',
      version: 2,
      exportedAt: new Date().toISOString(),
      preferences: prefs,
      // Export custom/imported topics only so built-in SEED_TOPICS aren't duplicated or shadowed on restore
      topics: customTopics,
      srsProgress: srsList,
      mistakes,
      completedDoseTopicIds,
      favorites,
      personalNotes,
      completedProcedureIds,
      completedOsceIds,
    };
    downloadExportBundle(bundle);
  }, [
    prefs,
    customTopics,
    srsList,
    mistakes,
    completedDoseTopicIds,
    favorites,
    personalNotes,
    completedProcedureIds,
    completedOsceIds,
  ]);

  const importDataFromText = useCallback((rawText: string) => {
    const parsed = parseImportedJson(rawText);
    if (parsed.topics.length > 0) {
      const seedIds = new Set(SEED_TOPICS.map((t) => t.id));
      const onlyCustom = parsed.topics.filter((t) => !seedIds.has(t.id));
      if (onlyCustom.length > 0) {
        setCustomTopics((prev) => {
          const map = new Map(prev.map((t) => [t.id, t]));
          for (const t of onlyCustom) map.set(t.id, t);
          return Array.from(map.values());
        });
        const cur = profileRef.current;
        if (!cur.isLocalGuest && isSupabaseConfigured) {
          for (const t of onlyCustom) {
            upsertRemoteTopic(t, cur.id).catch(() => {});
          }
        }
      }
    }
      if (parsed.srsProgress) {
        setSrsList((prev) => {
          const map = new Map(prev.map((s) => [s.topicId, s]));
          for (const s of parsed.srsProgress!) map.set(s.topicId, s);
          return Array.from(map.values());
        });
      }
      if (parsed.mistakes) {
        setMistakes((prev) => {
          const map = new Map(prev.map((m) => [m.id, m]));
          for (const m of parsed.mistakes!) map.set(m.id, m);
          return Array.from(map.values());
        });
      }
      if (parsed.completedDoseTopicIds) {
        setCompletedDoseTopicIds((prev) =>
          Array.from(new Set([...prev, ...parsed.completedDoseTopicIds!]))
        );
      }
      if (parsed.completedProcedureIds) {
        setCompletedProcedureIds((prev) =>
          Array.from(new Set([...prev, ...parsed.completedProcedureIds!]))
        );
      }
      if (parsed.completedOsceIds) {
        setCompletedOsceIds((prev) =>
          Array.from(new Set([...prev, ...parsed.completedOsceIds!]))
        );
      }
      if (parsed.favorites) {
        setFavorites((prev) => ({
          rx: Array.from(new Set([...prev.rx, ...(parsed.favorites?.rx || [])])),
          drugs: Array.from(new Set([...prev.drugs, ...(parsed.favorites?.drugs || [])])),
          procedures: Array.from(
            new Set([...prev.procedures, ...(parsed.favorites?.procedures || [])])
          ),
          topics: Array.from(new Set([...prev.topics, ...(parsed.favorites?.topics || [])])),
        }));
      }
      if (parsed.personalNotes) {
        setPersonalNotes((prev) => ({ ...prev, ...parsed.personalNotes }));
      }
      if (parsed.preferences) {
        setPrefs((prev) => ({ ...prev, ...parsed.preferences }));
      }
      return { importedTopicsCount: parsed.topics.length };
  }, []);

  const openDrugByName = useCallback(
    (rawName: string, contextText?: string) => {
      const token = ++drugRequestTokenRef.current;
      const trimmedCtx = contextText?.trim() || null;
      setActiveDrugContext(trimmedCtx);

      const resolveWithIndex = (idx: ReturnType<typeof getCachedEgyptianDrugsIndex>) => {
        if (drugRequestTokenRef.current !== token) return;
        if (idx) {
          const resolved = resolveDrugSheetEntry(idx, rawName, trimmedCtx ?? undefined);
          if (resolved) {
            setActiveDrug(resolved);
            if (resolved.marketId) {
              const marketDrug = idx.byId.get(resolved.marketId);
              if (marketDrug?.hasUses) {
                loadDrugUsesById(marketDrug.id)
                  .then((usesText) => {
                    if (usesText && drugRequestTokenRef.current === token) {
                      setActiveDrug((prev) =>
                        prev && prev.marketId === marketDrug.id
                          ? { ...prev, usesArabic: usesText }
                          : prev
                      );
                    }
                  })
                  .catch(() => {});
              }
            }
            return;
          }
        }

        const clean = rawName.trim();
        const en = langRef.current === 'en';
        const fallback: DrugFormularyEntry = {
          id: `fallback-${clean}`,
          name: clean,
          aliases: [],
          activeIngredient: en
            ? `${clean} — Clinical drug used in Egyptian ERs`
            : `${clean} — دواء متداول في الاستقبال المصري`,
          category: en ? 'ER Formulary' : 'أدوية الاستقبال',
          standardDose: en
            ? 'Verify standard dose by patient weight, age, and clinical protocol.'
            : 'راجع الجرعة القياسية في كارت العلاج حسب وزن وعمر المريض.',
          economicAlternatives: EGYPTIAN_DRUG_FORMULARY[0]
            ? [
                {
                  name: en
                    ? `Ask pharmacy for Egyptian generic equivalent of ${clean}`
                    : `اسأل الصيدلية عن البديل المصري لـ ${clean}`,
                  note: en
                    ? 'Local bioequivalent brands with the same active ingredient and strength may be available.'
                    : 'متاح بدائل محلية بنفس المادة الفعالة بسعر اقتصادي.',
                },
              ]
            : [],
          safety: {
            pregnancy: {
              level: 'caution',
              note: en ? 'Verify pregnancy safety before prescribing' : 'تأكد من أمانه في الحمل قبل الوصف',
            },
            lactation: {
              level: 'caution',
              note: en ? 'Verify safety during breastfeeding' : 'راجع أمانه أثناء الرضاعة',
            },
            renal: {
              level: 'caution',
              note: en ? 'Adjust dose in renal impairment if indicated' : 'عدّل الجرعة في القصور الكلوي إذا لزم',
            },
            hypertension: {
              level: 'safe',
              note: en ? 'Monitor blood pressure with emergency therapies' : 'راقب الضغط مع الأدوية الطارئة',
            },
          },
          isSafetyCurated: false,
        };
        setActiveDrug(fallback);
      };

      const cached = getCachedEgyptianDrugsIndex();
      if (cached) {
        resolveWithIndex(cached);
      } else {
        loadEgyptianDrugsIndex()
          .then((idx) => resolveWithIndex(idx))
          .catch(() => resolveWithIndex(null));
      }
    },
    []
  );

  const openMarketDrugById = useCallback((marketId: number) => {
    const token = ++drugRequestTokenRef.current;
    setActiveDrugContext(null);
    const handleIndex = (idx: NonNullable<ReturnType<typeof getCachedEgyptianDrugsIndex>>) => {
      if (drugRequestTokenRef.current !== token) return;
      const marketDrug = idx.byId.get(marketId);
      if (!marketDrug) return;
      const entry = buildFormularyEntryFromMarketDrug(marketDrug, idx);
      setActiveDrug(entry);
      if (marketDrug.hasUses) {
        loadDrugUsesById(marketId)
          .then((usesText) => {
            if (usesText && drugRequestTokenRef.current === token) {
              setActiveDrug((prev) =>
                prev && prev.marketId === marketId ? { ...prev, usesArabic: usesText } : prev
              );
            }
          })
          .catch(() => {});
      }
    };

    const cached = getCachedEgyptianDrugsIndex();
    if (cached) {
      handleIndex(cached);
    } else {
      loadEgyptianDrugsIndex()
        .then((idx) => handleIndex(idx))
        .catch(() => {});
    }
  }, []);

  const closeDrugSheet = useCallback(() => {
    drugRequestTokenRef.current++;
    setActiveDrug(null);
    setActiveDrugContext(null);
  }, []);

  const askGeminiWithPrompt = useCallback((question: string) => {
    drugRequestTokenRef.current++;
    setActiveDrug(null);
    setActiveDrugContext(null);
    setAskGeminiDraft(question);
    setActiveTab('ask');
    setActiveTool('gemini');
  }, []);

  const clearAskGeminiDraft = useCallback(() => {
    setAskGeminiDraft(null);
  }, []);

  const openDrugsDirectoryWithQuery = useCallback((query: string) => {
    setDrugDirectorySearchPreset(query);
    setActiveTab('ask');
    setActiveTool('drugs');
  }, []);

  const clearDrugDirectorySearchPreset = useCallback(() => {
    setDrugDirectorySearchPreset(null);
  }, []);

  const toggleProcedureDone = useCallback((id: string) => {
    setCompletedProcedureIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const markOsceCompleted = useCallback((id: string) => {
    setCompletedOsceIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const openTool = useCallback((tool: ToolId) => {
    // Keep Camera Reader & OSCE locked ("سيتوفر قريباً"); Ask Me ('gemini') is unlocked
    if (tool === 'reader' || tool === 'osce') return;
    setActiveTool(tool);
    setActiveTab('ask');
  }, []);

  const toggleFavorite = useCallback((bucket: FavoriteBucket, id: string) => {
    const wasFavorite = favoritesRef.current[bucket].includes(id);
    setFavorites((prev) => {
      const current = prev[bucket];
      const exists = current.includes(id);
      const nextBucket = exists ? current.filter((item) => item !== id) : [id, ...current];
      return { ...prev, [bucket]: nextBucket };
    });
    const en = langRef.current === 'en';
    showToast(
      wasFavorite
        ? en
          ? 'Removed from Shift Bag'
          : 'تمت الإزالة من شنطة الشفت'
        : en
          ? 'Added to Shift Bag'
          : 'أُضيف إلى شنطة الشفت',
      wasFavorite ? 'info' : 'star'
    );
  }, [showToast]);

  const isFavorite = useCallback(
    (bucket: FavoriteBucket, id: string) => favorites[bucket].includes(id),
    [favorites]
  );

  const totalFavoritesCount = useMemo(
    () =>
      favorites.rx.length +
      favorites.drugs.length +
      favorites.procedures.length +
      favorites.topics.length,
    [favorites]
  );

  const setPersonalNote = useCallback((key: string, text: string) => {
    setPersonalNotes((prev) => {
      const next = { ...prev };
      if (!text.trim()) {
        delete next[key];
      } else {
        next[key] = text;
      }
      return next;
    });
  }, []);

  const updateDisplayName = useCallback(
    (name: string) => {
      const trimmed = name.trim() || t('دكتور امتياز', 'Medical Intern');
      const cur = profileRef.current;
      const updated = { ...cur, fullName: trimmed };
      setProfile(updated);
      if (cur.isLocalGuest) {
        saveGuestProfile(updated);
      } else if (isSupabaseConfigured) {
        updateRemoteProfile(cur.id, { full_name: trimmed }).catch(() => {});
      }
    },
    [t]
  );

  const completeOnboarding = useCallback(
    (payload?: { fullName?: string; rotation?: RotationId; alarmTime?: string }) => {
      if (payload?.fullName && payload.fullName.trim()) {
        updateDisplayName(payload.fullName);
      }
      if (payload?.rotation) {
        setRotation(payload.rotation);
      }
      if (payload?.alarmTime) {
        setAlarmTime(payload.alarmTime);
      }
      setPrefs((prev) => ({ ...prev, hasCompletedOnboarding: true }));
    },
    [setAlarmTime, setRotation, updateDisplayName]
  );

  const reopenOnboarding = useCallback(() => {
    setPrefs((prev) => ({ ...prev, hasCompletedOnboarding: false }));
  }, []);

  const closeGlossaryTerm = useCallback(() => setActiveGlossaryTerm(null), []);
  const openWelcomeSplash = useCallback(() => setShowWelcomeSplash(true), []);
  const closeWelcomeSplash = useCallback(() => setShowWelcomeSplash(false), []);

  const isAnyModalOpen = Boolean(
    activeGlossaryTerm ||
      activeDrug ||
      showWelcomeSplash ||
      !prefs.hasCompletedOnboarding ||
      alarmRinging ||
      openModalCount > 0
  );

  const value = useMemo<AppContextValue>(
    () => ({
      activeTab,
      setActiveTab,
      activeTool,
      setActiveTool,
      openTool,
      selectedRxId,
      setSelectedRxId,
      selectedProcedureId,
      setSelectedProcedureId,
      prefs,
      toggleTheme,
      setThemeMode,
      toast,
      showToast,
      toggleLiquidGlass,
      toggleSnow,
      toggleSound,
      toggleHaptics,
      setFontScale,
      setRotation,
      setAlarmTime,
      toggleAlarmEnabled,
      testLoudAlarmNow,
      stopAlarmAndOpenToday,
      snoozeAlarmFiveMinutes,
      alarmRinging,
      alarmStatusMsg,
      topics,
      didYouKnowList,
      srsList,
      dueReviews,
      upcomingReviews,
      masteredReviews,
      mistakes,
      completedDoseTopicIds,
      todayDoseTopic,
      completeTopicFoundation,
      submitSrsEvaluation,
      recordMistake,
      resolveMistake,
      addOrUpdateTopic,
      activeGlossaryTerm,
      openGlossaryTerm: setActiveGlossaryTerm,
      closeGlossaryTerm,
      activeDrug,
      activeDrugContext,
      openDrugByName,
      openMarketDrugById,
      closeDrugSheet,
      askGeminiDraft,
      askGeminiWithPrompt,
      clearAskGeminiDraft,
      drugDirectorySearchPreset,
      openDrugsDirectoryWithQuery,
      clearDrugDirectorySearchPreset,
      completedProcedureIds,
      toggleProcedureDone,
      completedOsceIds,
      markOsceCompleted,
      favorites,
      toggleFavorite,
      isFavorite,
      totalFavoritesCount,
      personalNotes,
      setPersonalNote,
      updateDisplayName,
      completeOnboarding,
      reopenOnboarding,
      showWelcomeSplash,
      openWelcomeSplash,
      closeWelcomeSplash,
      isAnyModalOpen,
      registerModalOpen,
      profile,
      isPremiumUnlocked,
      trialDaysLeft,
      authLoading,
      isOnline,
      syncStatus,
      handleSignUp,
      handleSignIn,
      handleSignOut,
      handleRedeemCode,
      simulateTrialToggleForPreview,
      syncWithSupabaseNow,
      exportAllData,
      importDataFromText,
    }),
    [
      activeTab,
      activeTool,
      openTool,
      selectedRxId,
      selectedProcedureId,
      prefs,
      toggleTheme,
      setThemeMode,
      toast,
      showToast,
      toggleLiquidGlass,
      toggleSnow,
      toggleSound,
      toggleHaptics,
      setFontScale,
      setRotation,
      setAlarmTime,
      toggleAlarmEnabled,
      testLoudAlarmNow,
      stopAlarmAndOpenToday,
      snoozeAlarmFiveMinutes,
      alarmRinging,
      alarmStatusMsg,
      topics,
      didYouKnowList,
      srsList,
      dueReviews,
      upcomingReviews,
      masteredReviews,
      mistakes,
      completedDoseTopicIds,
      todayDoseTopic,
      completeTopicFoundation,
      submitSrsEvaluation,
      recordMistake,
      resolveMistake,
      addOrUpdateTopic,
      activeGlossaryTerm,
      closeGlossaryTerm,
      activeDrug,
      activeDrugContext,
      openDrugByName,
      openMarketDrugById,
      closeDrugSheet,
      askGeminiDraft,
      askGeminiWithPrompt,
      clearAskGeminiDraft,
      drugDirectorySearchPreset,
      openDrugsDirectoryWithQuery,
      clearDrugDirectorySearchPreset,
      completedProcedureIds,
      toggleProcedureDone,
      completedOsceIds,
      markOsceCompleted,
      favorites,
      toggleFavorite,
      isFavorite,
      totalFavoritesCount,
      personalNotes,
      setPersonalNote,
      updateDisplayName,
      completeOnboarding,
      reopenOnboarding,
      showWelcomeSplash,
      openWelcomeSplash,
      closeWelcomeSplash,
      isAnyModalOpen,
      registerModalOpen,
      profile,
      isPremiumUnlocked,
      trialDaysLeft,
      authLoading,
      isOnline,
      syncStatus,
      handleSignUp,
      handleSignIn,
      handleSignOut,
      handleRedeemCode,
      simulateTrialToggleForPreview,
      syncWithSupabaseNow,
      exportAllData,
      importDataFromText,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
