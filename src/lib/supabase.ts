import { createClient, type SupabaseClient, type User } from '@supabase/supabase-js';
import type {
  DidYouKnowItem,
  MistakeItem,
  RotationId,
  SrsProgress,
  Topic,
  UserProfile,
} from '../types';
import { normalizeQuery } from './storage';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(
  SUPABASE_URL &&
    SUPABASE_ANON_KEY &&
    !SUPABASE_URL.includes('your-project-ref') &&
    !SUPABASE_ANON_KEY.includes('your_supabase_anon_key')
);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(SUPABASE_URL!, SUPABASE_ANON_KEY!, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;

export async function signUpWithEmail(email: string, password: string, fullName: string) {
  if (!supabase) throw new Error('Supabase غير مهيّأ بعد في ملف .env');
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: fullName },
    },
  });
  if (error) throw error;
  return data;
}

export async function signInWithEmail(email: string, password: string) {
  if (!supabase) throw new Error('Supabase غير مهيّأ بعد في ملف .env');
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data;
}

export async function signOutUser() {
  if (!supabase) return;
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}

export async function fetchUserProfile(user: User): Promise<{
  profile: UserProfile;
  mistakes?: MistakeItem[];
} | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .maybeSingle();

  if (error || !data) return null;

  return {
    profile: {
      id: data.id,
      email: data.email || user.email || '',
      fullName: data.full_name || 'دكتور امتياز',
      currentRotation: (data.current_rotation as RotationId) || 'emergency',
      trialEndsAt: data.trial_ends_at,
      isSubscribed: Boolean(data.is_subscribed),
      subscribedAt: data.subscribed_at,
      activatedCode: data.activated_code,
      alarmTime: data.alarm_time || '21:00',
      isLocalGuest: false,
    },
    mistakes: Array.isArray(data.mistakes_json) ? (data.mistakes_json as MistakeItem[]) : undefined,
  };
}

export async function updateRemoteProfile(
  userId: string,
  patch: {
    current_rotation?: RotationId;
    alarm_time?: string;
    full_name?: string;
    mistakes_json?: MistakeItem[];
  }
) {
  if (!supabase) return;
  const { error } = await supabase
    .from('profiles')
    .update({ ...patch, updated_at: new Date().toISOString() })
    .eq('id', userId);
  if (error) throw error;
}

export async function fetchRemoteTopics(): Promise<Topic[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from('topics')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(200);

  if (error || !data) return [];

  return data
    .filter((row) => Array.isArray(row.cards) && row.cards.length === 4)
    .map((row) => ({
      id: row.id,
      slug: row.slug,
      title: row.title,
      rotation: (row.rotation as RotationId) || 'emergency',
      summary: row.summary || '',
      cards: row.cards,
      questions: row.questions || [],
      stages: row.stages,
      glossary: row.glossary || [],
      source: row.source || 'gemini',
      createdAt: row.created_at || new Date().toISOString(),
    }));
}

export async function findRemoteTopicByQuery(query: string): Promise<Topic | null> {
  if (!supabase) return null;
  const norm = normalizeQuery(query);
  if (!norm) return null;

  const safeTitle = query.trim().replace(/[(),.%*\\]/g, ' ').replace(/\s+/g, ' ').trim();
  const safeSlug = norm.replace(/\s+/g, '-').replace(/[(),.%*\\]/g, '');
  if (!safeTitle && !safeSlug) return null;

  const { data, error } = await supabase
    .from('topics')
    .select('*')
    .or(`title.ilike.%${safeTitle}%,slug.ilike.%${safeSlug}%`)
    .limit(5);

  if (error || !data || data.length === 0) return null;
  const row = data[0];
  if (!Array.isArray(row.cards) || row.cards.length !== 4) return null;

  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    rotation: (row.rotation as RotationId) || 'emergency',
    summary: row.summary || '',
    cards: row.cards,
    questions: row.questions || [],
    stages: row.stages,
    glossary: row.glossary || [],
    source: row.source || 'gemini',
    createdAt: row.created_at || new Date().toISOString(),
  };
}

export async function upsertRemoteTopic(topic: Topic, userId?: string) {
  if (!supabase) return;
  const { error } = await supabase.from('topics').upsert(
    {
      id: topic.id,
      slug: topic.slug,
      title: topic.title,
      rotation: topic.rotation,
      summary: topic.summary,
      cards: topic.cards,
      questions: topic.questions,
      stages: topic.stages,
      glossary: topic.glossary,
      source: topic.source,
      created_by: userId || null,
    },
    { onConflict: 'slug' }
  );
  if (error) throw error;
}

export async function fetchRemoteDidYouKnow(): Promise<DidYouKnowItem[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from('did_you_know')
    .select('*')
    .eq('is_active', true)
    .order('created_at', { ascending: false })
    .limit(50);

  if (error || !data) return [];
  return data.map((row) => ({
    id: row.id,
    title: row.title,
    content: row.content,
    category: row.category || 'معلومة طبية',
    rotation: row.rotation as RotationId | undefined,
    glossary: row.glossary || [],
  }));
}

export async function fetchRemoteSrs(userId: string): Promise<SrsProgress[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from('user_srs_progress')
    .select('*')
    .eq('user_id', userId);

  if (error || !data) return [];

  return data.map((row) => ({
    topicId: row.topic_id,
    stage: (row.stage as SrsProgress['stage']) || 1,
    easeFactor: Number(row.ease_factor ?? 2.5),
    intervalDays: Number(row.interval_days ?? 1),
    repetitions: Number(row.repetitions ?? 1),
    lapses: Number(row.lapses ?? 0),
    lastReviewedAt: row.last_reviewed_at,
    nextReviewAt: row.next_review_at,
    mastered: Boolean(row.mastered),
  }));
}

export async function upsertRemoteSrs(userId: string, progress: SrsProgress) {
  if (!supabase) return;
  const { error } = await supabase.from('user_srs_progress').upsert(
    {
      user_id: userId,
      topic_id: progress.topicId,
      stage: progress.stage,
      ease_factor: progress.easeFactor,
      interval_days: progress.intervalDays,
      repetitions: progress.repetitions,
      lapses: progress.lapses,
      last_reviewed_at: progress.lastReviewedAt,
      next_review_at: progress.nextReviewAt,
      mastered: progress.mastered,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'user_id,topic_id' }
  );
  if (error) throw error;
}

/**
 * Redeems an activation code atomically via Supabase RPC `redeem_activation_code`
 * (backed by the `activation_codes` table).
 */
export async function redeemActivationCodeRemote(
  code: string
): Promise<{ success: boolean; message: string }> {
  const cleanCode = code.trim().toUpperCase();
  if (!cleanCode) {
    return { success: false, message: 'من فضلك أدخل كود التفعيل أولاً.' };
  }

  if (!supabase) {
    // Offline/demo mode support when Supabase env keys are not yet configured
    if (cleanCode === 'ETMAEN-DEMO-2026' || cleanCode.startsWith('ETMAEN-VIP-')) {
      return {
        success: true,
        message: 'تم تفعيل الاشتراك بنجاح في الوضع التجريبي المحلي! أهلاً بك في «اطمئن» ✨',
      };
    }
    return {
      success: false,
      message: 'كود غير صحيح (للتجربة المحلية بدون Supabase استخدم الكود: ETMAEN-DEMO-2026).',
    };
  }

  const { data, error } = await supabase.rpc('redeem_activation_code', {
    p_code: cleanCode,
  });

  if (error) {
    return {
      success: false,
      message: error.message || 'تعذر التحقق من الكود، تأكد من الاتصال بالإنترنت.',
    };
  }

  const result = data as { ok?: boolean; message?: string } | null;
  if (result?.ok) {
    return {
      success: true,
      message: result.message || 'تم تفعيل اشتراكك بنجاح! ربنا يوفقك في امتيازك ✨',
    };
  }

  return {
    success: false,
    message: result?.message || 'كود التفعيل غير صحيح أو تم استخدامه مسبقاً.',
  };
}
