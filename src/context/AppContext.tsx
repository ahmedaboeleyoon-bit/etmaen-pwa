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
  ToolId,
  Topic,
  UserProfile,
} from '../types';
import { SEED_TOPICS } from '../data/seedTopics';
import { SEED_DID_YOU_KNOW } from '../data/didYouKnow';
import { EGYPTIAN_DRUG_FORMULARY, findDrugInFormulary } from '../data/egyptianDrugFormulary';
import {
  buildFormularyEntryFromMarketDrug,
  findMarketAlternativesForCuratedEntry,
  findMarketDrugByName,
  getCachedEgyptianDrugsIndex,
  loadDrugUsesById,
  loadEgyptianDrugsIndex,
} from '../lib/egyptianDrugsDb';
import { soundEngine } from '../lib/soundEngine';
import { alarmEngine } from '../lib/alarmEngine';
import { createInitialSrsProgress, evaluateSrsReview, isReviewDue } from '../lib/srs';
import {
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
  openDrugByName: (name: string) => void;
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

  const registerModalOpen = useCallback(() => {
    setOpenModalCount((c) => c + 1);
    return () => {
      setOpenModalCount((c) => Math.max(0, c - 1));
    };
  }, []);

  // Initialize Web Audio capture listener once (Egyptian Drugs DB stays strictly lazy-loaded)
  useEffect(() => {
    soundEngine.initCaptureListener();
  }, []);

  useEffect(() => {
    soundEngine.setEnabled(prefs.soundEnabled);
    soundEngine.setHapticsEnabled(prefs.hapticsEnabled);
  }, [prefs.soundEnabled, prefs.hapticsEnabled]);

  // Apply Dark/Light class, color-scheme, theme-color meta, Apple Liquid Glass mode & comfortable font scale to <html>
  useEffect(() => {
    const root = document.documentElement;
    if (prefs.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    root.style.colorScheme = prefs.theme;
    root.setAttribute('data-liquid-glass', prefs.liquidGlass === false ? 'off' : 'on');
    root.setAttribute('data-font-scale', prefs.fontScale);
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', prefs.theme === 'dark' ? '#050c17' : '#F4F8FC');
    }
    savePrefs(prefs);
  }, [prefs]);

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
    const diffMs = new Date(profile.trialEndsAt).getTime() - Date.now();
    if (diffMs > 0) {
      return {
        isPremiumUnlocked: true,
        trialDaysLeft: Math.max(1, Math.ceil(diffMs / (24 * 60 * 60 * 1000))),
      };
    }
    return { isPremiumUnlocked: false, trialDaysLeft: 0 };
  }, [profile]);

  // Partition SRS into Due, Upcoming (Locked), and Mastered (Day 21)
  const { dueReviews, upcomingReviews, masteredReviews } = useMemo(() => {
    const topicMap = new Map(topics.map((t) => [t.id, t]));
    const now = new Date();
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
  }, [srsList, topics]);

  // Choose Today's Dose matching current rotation (preferring an uncompleted topic first)
  const todayDoseTopic = useMemo(() => {
    const inRotation = topics.filter((t) => t.rotation === prefs.currentRotation);
    const pool = inRotation.length > 0 ? inRotation : topics;
    const uncompleted = pool.find((t) => !completedDoseTopicIds.includes(t.id));
    if (uncompleted) return uncompleted;
    // Rotate deterministically by calendar day if all completed
    const dayIndex = Math.floor(Date.now() / (24 * 60 * 60 * 1000)) % pool.length;
    return pool[dayIndex];
  }, [topics, prefs.currentRotation, completedDoseTopicIds]);

  const syncWithSupabaseNow = useCallback(async () => {
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      setSyncStatus('offline');
      return;
    }
    if (!isSupabaseConfigured || !supabase) {
      setSyncStatus('idle');
      return;
    }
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
              for (const rm of fetched.mistakes!) map.set(rm.id, rm);
              return Array.from(map.values());
            });
          }
        }

        const remoteSrs = await fetchRemoteSrs(session.user.id);
        if (remoteSrs.length > 0) {
          setSrsList((prev) => {
            const map = new Map(prev.map((s) => [s.topicId, s]));
            for (const rs of remoteSrs) map.set(rs.topicId, rs);
            return Array.from(map.values());
          });
        }
      }

      setSyncStatus('synced');
    } catch {
      setSyncStatus(typeof navigator !== 'undefined' && navigator.onLine === false ? 'offline' : 'idle');
    }
  }, []);

  // Track genuine browser online/offline transitions so the top bar NEVER falsely reports offline
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleOnline = () => {
      setIsOnline(true);
      setSyncStatus((prev) => (prev === 'offline' ? 'idle' : prev));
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
  }, []);

  // Listen to Supabase Auth state changes & run initial sync
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;

    syncWithSupabaseNow();

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        syncWithSupabaseNow();
      } else {
        setProfile(loadOrCreateGuestProfile());
      }
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, [syncWithSupabaseNow]);

  const toggleTheme = useCallback(() => {
    setPrefs((p) => ({ ...p, theme: p.theme === 'dark' ? 'light' : 'dark' }));
  }, []);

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

  const setRotation = useCallback(
    (rot: RotationId) => {
      setPrefs((p) => ({ ...p, currentRotation: rot }));
      setProfile((prev) => {
        const updated = { ...prev, currentRotation: rot };
        if (prev.isLocalGuest) saveGuestProfile(updated);
        return updated;
      });
      if (!profile.isLocalGuest && isSupabaseConfigured) {
        updateRemoteProfile(profile.id, { current_rotation: rot }).catch(() => {});
      }
    },
    [profile.id, profile.isLocalGuest]
  );

  const setAlarmTime = useCallback(
    (time: string) => {
      setPrefs((p) => {
        if (p.alarmEnabled) {
          alarmEngine.scheduleDailyAlarm(time).then((res) => setAlarmStatusMsg(res.message));
        }
        return { ...p, alarmTime: time };
      });
      setProfile((prev) => {
        const updated = { ...prev, alarmTime: time };
        if (prev.isLocalGuest) saveGuestProfile(updated);
        return updated;
      });
      if (!profile.isLocalGuest && isSupabaseConfigured) {
        updateRemoteProfile(profile.id, { alarm_time: time }).catch(() => {});
      }
    },
    [profile.id, profile.isLocalGuest]
  );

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
      setAlarmStatusMsg('تم إيقاف المنبه اليومي.');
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
    setAlarmStatusMsg('تم ضبط غفوة لمدة 5 دقائق.');
  }, []);

  // In-app active alarm clock watcher (fires loud alarm right on HH:MM or snooze expiry)
  useEffect(() => {
    if (!prefs.alarmEnabled && !snoozeUntilMs) return;
    let lastTriggeredKey = '';

    const checkTick = () => {
      const now = new Date();
      if (snoozeUntilMs && now.getTime() >= snoozeUntilMs) {
        setSnoozeUntilMs(null);
        setAlarmRinging(true);
        alarmEngine.startLoudAlarm(true);
        return;
      }
      if (!prefs.alarmEnabled) return;
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      const currentHHMM = `${hh}:${mm}`;
      const dayKey = `${now.toDateString()}-${currentHHMM}`;
      if (currentHHMM === prefs.alarmTime && lastTriggeredKey !== dayKey) {
        lastTriggeredKey = dayKey;
        setAlarmRinging(true);
        alarmEngine.startLoudAlarm(true);
      }
    };

    const id = window.setInterval(checkTick, 1500);
    return () => window.clearInterval(id);
  }, [prefs.alarmEnabled, prefs.alarmTime, snoozeUntilMs]);

  const completeTopicFoundation = useCallback(
    (topicId: string) => {
      setCompletedDoseTopicIds((prev) => (prev.includes(topicId) ? prev : [...prev, topicId]));
      setSrsList((prev) => {
        const existing = prev.find((item) => item.topicId === topicId);
        if (existing) return prev;
        const fresh = createInitialSrsProgress(topicId);
        if (!profile.isLocalGuest && isSupabaseConfigured) {
          upsertRemoteSrs(profile.id, fresh).catch(() => {});
        }
        return [fresh, ...prev];
      });
    },
    [profile.id, profile.isLocalGuest]
  );

  const submitSrsEvaluation = useCallback(
    (topicId: string, outcome: 'remembered' | 'forgot') => {
      setSrsList((prev) =>
        prev.map((item) => {
          if (item.topicId !== topicId) return item;
          const next = evaluateSrsReview(item, outcome);
          if (!profile.isLocalGuest && isSupabaseConfigured) {
            upsertRemoteSrs(profile.id, next).catch(() => {});
          }
          return next;
        })
      );
    },
    [profile.id, profile.isLocalGuest]
  );

  const recordMistake = useCallback(
    (topic: Topic, question: ClinicalQuestion, wrongChoiceIndex: number) => {
      setMistakes((prev) => {
        const id = `${topic.id}::${question.id}`;
        const existing = prev.find((m) => m.id === id);
        let updatedList: MistakeItem[];
        if (existing) {
          updatedList = prev.map((m) =>
            m.id === id
              ? {
                  ...m,
                  wrongChoiceIndex,
                  resolved: false,
                  attempts: m.attempts + 1,
                  recordedAt: new Date().toISOString(),
                }
              : m
          );
        } else {
          const item: MistakeItem = {
            id,
            topicId: topic.id,
            topicTitle: topic.title,
            question,
            wrongChoiceIndex,
            recordedAt: new Date().toISOString(),
            resolved: false,
            attempts: 1,
          };
          updatedList = [item, ...prev];
        }
        if (!profile.isLocalGuest && isSupabaseConfigured) {
          updateRemoteProfile(profile.id, { mistakes_json: updatedList }).catch(() => {});
        }
        return updatedList;
      });
    },
    [profile.id, profile.isLocalGuest]
  );

  const resolveMistake = useCallback(
    (mistakeId: string) => {
      setMistakes((prev) => {
        const updatedList = prev.map((m) => (m.id === mistakeId ? { ...m, resolved: true } : m));
        if (!profile.isLocalGuest && isSupabaseConfigured) {
          updateRemoteProfile(profile.id, { mistakes_json: updatedList }).catch(() => {});
        }
        return updatedList;
      });
    },
    [profile.id, profile.isLocalGuest]
  );

  const addOrUpdateTopic = useCallback(
    (topic: Topic) => {
      setCustomTopics((prev) => {
        const idx = prev.findIndex((t) => t.id === topic.id || t.slug === topic.slug);
        if (idx >= 0) {
          const clone = [...prev];
          clone[idx] = topic;
          return clone;
        }
        return [topic, ...prev];
      });
      if (isSupabaseConfigured) {
        upsertRemoteTopic(topic, profile.isLocalGuest ? undefined : profile.id).catch(() => {});
      }
    },
    [profile.id, profile.isLocalGuest]
  );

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
      setProfile(loadOrCreateGuestProfile());
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const handleRedeemCode = useCallback(
    async (code: string) => {
      const res = await redeemActivationCodeRemote(code);
      if (res.success) {
        setProfile((prev) => {
          const updated: UserProfile = {
            ...prev,
            isSubscribed: true,
            subscribedAt: new Date().toISOString(),
            activatedCode: code.trim().toUpperCase(),
          };
          if (prev.isLocalGuest) saveGuestProfile(updated);
          return updated;
        });
        if (!profile.isLocalGuest) {
          await syncWithSupabaseNow();
        }
      }
      return res;
    },
    [profile.isLocalGuest, syncWithSupabaseNow]
  );

  /** Helpful preview switch for guest mode so user can test expired trial & paywall screen cleanly */
  const simulateTrialToggleForPreview = useCallback(() => {
    setProfile((prev) => {
      const expired = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
      const freshSevenDays = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();
      const currentlyExpired = !prev.isSubscribed && new Date(prev.trialEndsAt).getTime() <= Date.now();
      const updated: UserProfile = {
        ...prev,
        isSubscribed: false,
        trialEndsAt: currentlyExpired ? freshSevenDays : expired,
      };
      if (prev.isLocalGuest) saveGuestProfile(updated);
      return updated;
    });
  }, []);

  const exportAllData = useCallback(() => {
    const bundle: ExportBundle = {
      app: 'etmaen',
      version: 2,
      exportedAt: new Date().toISOString(),
      preferences: prefs,
      topics,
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
    topics,
    srsList,
    mistakes,
    completedDoseTopicIds,
    favorites,
    personalNotes,
    completedProcedureIds,
    completedOsceIds,
  ]);

  const importDataFromText = useCallback(
    (rawText: string) => {
      const parsed = parseImportedJson(rawText);
      if (parsed.topics.length > 0) {
        setCustomTopics((prev) => {
          const map = new Map(prev.map((t) => [t.id, t]));
          for (const t of parsed.topics) {
            map.set(t.id, t);
            if (isSupabaseConfigured) {
              upsertRemoteTopic(t, profile.isLocalGuest ? undefined : profile.id).catch(() => {});
            }
          }
          return Array.from(map.values());
        });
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
    },
    [profile.id, profile.isLocalGuest]
  );

  const openDrugByName = useCallback((rawName: string) => {
    const token = ++drugRequestTokenRef.current;
    const found = findDrugInFormulary(rawName);
    if (found) {
      const enrichFromIndex = (idx: NonNullable<ReturnType<typeof getCachedEgyptianDrugsIndex>>) => {
        if (drugRequestTokenRef.current !== token) return;
        const { marketMatch, liveAlternatives } = findMarketAlternativesForCuratedEntry(idx, found);
        const enriched: DrugFormularyEntry = {
          ...found,
          isSafetyCurated: true,
          arabicName: marketMatch?.arabic || undefined,
          priceEgp: marketMatch && marketMatch.price > 0 ? marketMatch.price : undefined,
          oldPriceEgp: marketMatch && marketMatch.oldprice > 0 ? marketMatch.oldprice : undefined,
          units: marketMatch?.units,
          company: marketMatch?.company || undefined,
          dosageFormLabel: marketMatch?.formLabel,
          marketId: marketMatch?.id,
          liveAlternatives,
        };
        setActiveDrug(enriched);
        if (marketMatch?.hasUses) {
          loadDrugUsesById(marketMatch.id)
            .then((usesText) => {
              if (usesText && drugRequestTokenRef.current === token) {
                setActiveDrug((prev) => (prev ? { ...prev, usesArabic: usesText } : prev));
              }
            })
            .catch(() => {});
        }
      };

      const cached = getCachedEgyptianDrugsIndex();
      if (cached) {
        enrichFromIndex(cached);
      } else {
        setActiveDrug({ ...found, isSafetyCurated: true });
        loadEgyptianDrugsIndex()
          .then((idx) => enrichFromIndex(idx))
          .catch(() => {});
      }
      return;
    }

    const openMarketMatchOrFallback = (idx: ReturnType<typeof getCachedEgyptianDrugsIndex>) => {
      if (drugRequestTokenRef.current !== token) return;
      if (idx) {
        const marketDrug = findMarketDrugByName(idx, rawName);
        if (marketDrug) {
          const entry = buildFormularyEntryFromMarketDrug(marketDrug, idx);
          setActiveDrug(entry);
          if (marketDrug.hasUses) {
            loadDrugUsesById(marketDrug.id)
              .then((usesText) => {
                if (usesText && drugRequestTokenRef.current === token) {
                  setActiveDrug((prev) =>
                    prev && prev.marketId === marketDrug.id ? { ...prev, usesArabic: usesText } : prev
                  );
                }
              })
              .catch(() => {});
          }
          return;
        }
      }
      const clean = rawName.trim();
      const fallback: DrugFormularyEntry = {
        id: `fallback-${clean}`,
        name: clean,
        aliases: [],
        activeIngredient: `${clean} — دواء متداول في الاستقبال المصري`,
        category: 'أدوية الاستقبال',
        standardDose: 'راجع الجرعة القياسية في كارت العلاج حسب وزن وعمر المريض.',
        economicAlternatives: EGYPTIAN_DRUG_FORMULARY[0]
          ? [
              {
                name: `اسأل الصيدلية عن البديل المصري لـ ${clean}`,
                note: 'متاح بدائل محلية بنفس المادة الفعالة بسعر اقتصادي.',
              },
            ]
          : [],
        safety: {
          pregnancy: { level: 'caution', note: 'تأكد من أمانه في الحمل قبل الوصف' },
          lactation: { level: 'caution', note: 'راجع أمانه أثناء الرضاعة' },
          renal: { level: 'caution', note: 'عدّل الجرعة في القصور الكلوي إذا لزم' },
          hypertension: { level: 'safe', note: 'راقب الضغط مع الأدوية الطارئة' },
        },
        isSafetyCurated: false,
      };
      setActiveDrug(fallback);
    };

    const cached = getCachedEgyptianDrugsIndex();
    if (cached) {
      openMarketMatchOrFallback(cached);
    } else {
      loadEgyptianDrugsIndex()
        .then((idx) => openMarketMatchOrFallback(idx))
        .catch(() => openMarketMatchOrFallback(null));
    }
  }, []);

  const openMarketDrugById = useCallback((marketId: number) => {
    const token = ++drugRequestTokenRef.current;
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
  }, []);

  const askGeminiWithPrompt = useCallback((question: string) => {
    drugRequestTokenRef.current++;
    setActiveDrug(null);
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
    setFavorites((prev) => {
      const current = prev[bucket];
      const exists = current.includes(id);
      const nextBucket = exists ? current.filter((item) => item !== id) : [id, ...current];
      return { ...prev, [bucket]: nextBucket };
    });
  }, []);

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
      const trimmed = name.trim() || 'دكتور امتياز';
      setProfile((prev) => {
        const updated = { ...prev, fullName: trimmed };
        if (prev.isLocalGuest) saveGuestProfile(updated);
        return updated;
      });
      if (!profile.isLocalGuest && isSupabaseConfigured) {
        updateRemoteProfile(profile.id, { full_name: trimmed }).catch(() => {});
      }
    },
    [profile.id, profile.isLocalGuest]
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

  const value: AppContextValue = {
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
    closeGlossaryTerm: () => setActiveGlossaryTerm(null),
    activeDrug,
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
    openWelcomeSplash: () => setShowWelcomeSplash(true),
    closeWelcomeSplash: () => setShowWelcomeSplash(false),
    isAnyModalOpen: Boolean(
      activeGlossaryTerm ||
        activeDrug ||
        showWelcomeSplash ||
        !prefs.hasCompletedOnboarding ||
        alarmRinging ||
        openModalCount > 0
    ),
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
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
