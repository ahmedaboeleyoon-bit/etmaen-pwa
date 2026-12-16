import { Capacitor } from '@capacitor/core';
import { isSupabaseConfigured, supabase } from './supabase';
import type {
  BookmarkedClinicalReply,
  ChatMessageRecord,
  ChatSessionRecord,
  ChatUserContent,
  GeneralMedicalAnswer,
} from '../types';

const SESSIONS_KEY = 'etmaen_chat_sessions_v2';
const BOOKMARKS_KEY = 'etmaen_saved_replies_v1';
const MAX_LOCAL_SESSIONS = 30;
const PRODUCTION_ORIGIN = 'https://etmaen-pwa.vercel.app';

export function generateUuid(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

export function autoGenerateSessionTitle(firstText: string): string {
  const clean = firstText
    .replace(/\s+/g, ' ')
    .replace(/^(يا دكتور|دكتور|لو سمحت|ممكن|عندي سؤال|أهلاً|السلام عليكم)[\s،,:!-]*/i, '')
    .trim();
  if (!clean) return 'محادثة طبية جديدة';
  if (clean.length <= 44) return clean;
  const sliced = clean.slice(0, 44);
  const lastSpace = sliced.lastIndexOf(' ');
  return `${(lastSpace > 20 ? sliced.slice(0, lastSpace) : sliced).trim()}…`;
}

function stripHeavyAttachmentsForStorage(sessions: ChatSessionRecord[]): ChatSessionRecord[] {
  return sessions.slice(0, MAX_LOCAL_SESSIONS).map((s) => ({
    ...s,
    messages: s.messages.slice(-40).map((m) => {
      if (m.role === 'user') {
        const u = m.content_json as ChatUserContent;
        if (u?.attachment?.previewUrl) {
          return {
            ...m,
            content_json: {
              ...u,
              attachment: {
                name: u.attachment.name,
                mimeType: u.attachment.mimeType,
              },
            },
          };
        }
      }
      return m;
    }),
  }));
}

export function loadLocalChatSessions(): ChatSessionRecord[] {
  try {
    const raw = localStorage.getItem(SESSIONS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return (parsed as ChatSessionRecord[]).sort(
      (a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
    );
  } catch {
    return [];
  }
}

export function saveLocalChatSessions(sessions: ChatSessionRecord[]) {
  const limits = [MAX_LOCAL_SESSIONS, 12, 5, 2];
  for (const cap of limits) {
    try {
      const slim = stripHeavyAttachmentsForStorage(sessions.slice(0, cap));
      localStorage.setItem(SESSIONS_KEY, JSON.stringify(slim));
      return;
    } catch {
      // Retry with fewer cached sessions on QuotaExceededError
    }
  }
}

export function clearLocalChatSessions() {
  try {
    localStorage.removeItem(SESSIONS_KEY);
    localStorage.removeItem(BOOKMARKS_KEY);
  } catch {
    // Ignore storage errors
  }
}

export function loadBookmarkedReplies(): BookmarkedClinicalReply[] {
  try {
    const raw = localStorage.getItem(BOOKMARKS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as BookmarkedClinicalReply[]) : [];
  } catch {
    return [];
  }
}

export function toggleBookmarkedReply(
  item: Omit<BookmarkedClinicalReply, 'id' | 'savedAt'>
): { list: BookmarkedClinicalReply[]; saved: boolean } {
  const current = loadBookmarkedReplies();
  const existsIdx = current.findIndex((b) => b.messageId === item.messageId);
  let next: BookmarkedClinicalReply[];
  let saved: boolean;
  if (existsIdx >= 0) {
    next = current.filter((b) => b.messageId !== item.messageId);
    saved = false;
  } else {
    next = [
      {
        ...item,
        id: `bm-${Date.now()}`,
        savedAt: new Date().toISOString(),
      },
      ...current,
    ].slice(0, 60);
    saved = true;
  }
  try {
    localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
  return { list: next, saved };
}

async function getAuthenticatedUserId(): Promise<string | null> {
  if (!isSupabaseConfigured || !supabase) return null;
  try {
    const {
      data: { session },
    } = await supabase.auth.getSession();
    return session?.user?.id || null;
  } catch {
    return null;
  }
}

/**
 * Loads sessions from local cache first and merges with Supabase `chat_sessions` + `chat_messages`
 * when authenticated.
 */
export async function syncChatSessions(): Promise<ChatSessionRecord[]> {
  const local = loadLocalChatSessions();
  const uid = await getAuthenticatedUserId();
  if (!uid || !supabase) return local;

  try {
    const { data: remoteSessions, error: sErr } = await supabase
      .from('chat_sessions')
      .select('id, user_id, title, is_public, share_token, created_at, updated_at')
      .eq('user_id', uid)
      .order('updated_at', { ascending: false })
      .limit(MAX_LOCAL_SESSIONS);

    if (sErr || !remoteSessions || remoteSessions.length === 0) return local;

    const sessionIds = remoteSessions.map((r) => r.id);
    const { data: remoteMessages, error: mErr } = await supabase
      .from('chat_messages')
      .select('id, session_id, role, content_json, created_at')
      .in('session_id', sessionIds)
      .order('created_at', { ascending: true })
      .limit(1500);

    if (mErr) return local;

    const msgMap = new Map<string, ChatMessageRecord[]>();
    for (const m of remoteMessages || []) {
      const list = msgMap.get(m.session_id) || [];
      list.push({
        id: m.id,
        session_id: m.session_id,
        role: m.role as 'user' | 'assistant',
        content_json: m.content_json,
        created_at: m.created_at,
      });
      msgMap.set(m.session_id, list);
    }

    const merged = new Map<string, ChatSessionRecord>();
    for (const ls of local) merged.set(ls.id, ls);
    for (const rs of remoteSessions) {
      const existing = merged.get(rs.id);
      const remoteMsgs = msgMap.get(rs.id) || [];
      if (
        !existing ||
        new Date(rs.updated_at).getTime() >= new Date(existing.updated_at).getTime()
      ) {
        merged.set(rs.id, {
          id: rs.id,
          user_id: rs.user_id,
          title: rs.title,
          is_public: Boolean(rs.is_public),
          share_token: rs.share_token,
          created_at: rs.created_at,
          updated_at: rs.updated_at,
          messages: remoteMsgs.length > 0 ? remoteMsgs : existing?.messages || [],
        });
      }
    }

    const sorted = Array.from(merged.values()).sort(
      (a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
    );
    saveLocalChatSessions(sorted);
    return sorted;
  } catch {
    return local;
  }
}

export async function persistNewSessionRemote(session: ChatSessionRecord): Promise<boolean> {
  const uid = await getAuthenticatedUserId();
  if (!uid || !supabase) return false;
  try {
    const { error } = await supabase.from('chat_sessions').upsert(
      {
        id: session.id,
        user_id: uid,
        title: session.title,
        is_public: session.is_public,
        share_token: session.share_token,
        created_at: session.created_at,
        updated_at: session.updated_at,
      },
      { onConflict: 'id' }
    );
    return !error;
  } catch {
    return false;
  }
}

function sanitizeMessageContentForRemote(message: ChatMessageRecord) {
  if (message.role === 'user' && (message.content_json as ChatUserContent)?.attachment?.previewUrl) {
    const u = message.content_json as ChatUserContent;
    return {
      ...u,
      attachment: {
        name: u.attachment!.name,
        mimeType: u.attachment!.mimeType,
      },
    };
  }
  return message.content_json;
}

export async function persistMessageRemote(
  session: ChatSessionRecord,
  message: ChatMessageRecord
): Promise<boolean> {
  const uid = await getAuthenticatedUserId();
  if (!uid || !supabase) return false;
  try {
    const okSession = await persistNewSessionRemote(session);
    if (!okSession) return false;
    const safeContent = sanitizeMessageContentForRemote(message);

    const { error: msgErr } = await supabase.from('chat_messages').upsert(
      {
        id: message.id,
        session_id: message.session_id,
        role: message.role,
        content_json: safeContent,
        created_at: message.created_at,
      },
      { onConflict: 'id' }
    );
    if (msgErr) return false;

    const { error: updErr } = await supabase
      .from('chat_sessions')
      .update({ title: session.title, updated_at: session.updated_at })
      .eq('id', session.id)
      .eq('user_id', uid);
    return !updErr;
  } catch {
    return false;
  }
}

export async function deleteSessionRemote(sessionId: string): Promise<boolean> {
  const uid = await getAuthenticatedUserId();
  if (!uid || !supabase) return false;
  try {
    const { error } = await supabase
      .from('chat_sessions')
      .delete()
      .eq('id', sessionId)
      .eq('user_id', uid);
    return !error;
  } catch {
    return false;
  }
}

export async function updateSessionShareRemote(
  session: ChatSessionRecord
): Promise<{ syncedToCloud: boolean }> {
  const uid = await getAuthenticatedUserId();
  if (!uid || !supabase) return { syncedToCloud: false };
  try {
    const okSession = await persistNewSessionRemote(session);
    if (!okSession) return { syncedToCloud: false };

    // Ensure every message in the session is persisted remotely before publishing
    if (session.is_public && session.messages.length > 0) {
      const rows = session.messages.slice(-40).map((m) => ({
        id: m.id,
        session_id: session.id,
        role: m.role,
        content_json: sanitizeMessageContentForRemote(m),
        created_at: m.created_at,
      }));
      const { error: msgsErr } = await supabase
        .from('chat_messages')
        .upsert(rows, { onConflict: 'id' });
      if (msgsErr) return { syncedToCloud: false };
    }

    const { error } = await supabase
      .from('chat_sessions')
      .update({
        is_public: session.is_public,
        share_token: session.share_token,
        updated_at: session.updated_at,
      })
      .eq('id', session.id)
      .eq('user_id', uid);
    return { syncedToCloud: !error };
  } catch {
    return { syncedToCloud: false };
  }
}

// ============================================================================
// Public Read-Only Share Encoding & Loading (/share/[share_token])
// ============================================================================

export interface SharedChatPayload {
  title: string;
  share_token: string;
  created_at: string;
  updated_at: string;
  messages: ChatMessageRecord[];
  source: 'supabase' | 'local' | 'snapshot';
}

function toBase64Url(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(encoded: string): string {
  const padded = encoded.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((encoded.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

function buildSanitizedSnapshot(session: ChatSessionRecord) {
  // Strictly strip user_id, email, full name, and base64 images
  return {
    t: session.title,
    c: session.created_at,
    m: session.messages.slice(-10).map((msg) => {
      if (msg.role === 'user') {
        const u = msg.content_json as ChatUserContent;
        return { r: 'u', x: String(u?.text || '').slice(0, 400) };
      }
      const a = msg.content_json as GeneralMedicalAnswer;
      return {
        r: 'a',
        d: {
          response_type: a.response_type,
          router_mode: a.router_mode,
          text: a.text,
          intro: a.intro,
          clarification_status: a.clarification_status,
          clarification_summary: a.clarification_summary,
          title: a.title,
          directAnswer: a.directAnswer,
          thinking_steps: (a.thinking_steps || []).slice(0, 4),
          red_flags: (a.red_flags || a.redFlags || []).slice(0, 4),
          summary_points: (a.summary_points || []).slice(0, 5),
          verifiedCalculations: (a.verifiedCalculations || []).slice(0, 3),
          safetyAlerts: (a.safetyAlerts || []).slice(0, 3),
          sources: (a.sources || []).slice(0, 5).map((s) => ({
            id: s.id,
            tier: s.tier,
            title: s.title,
            journalOrSource: s.journalOrSource,
            year: s.year,
            pmid: s.pmid,
            url: s.url,
            excerpt: String(s.excerpt || '').slice(0, 180),
          })),
          has_local_rag_match: a.has_local_rag_match,
          general_knowledge_warning: a.general_knowledge_warning,
          clinicalPearl: a.clinicalPearl,
          evidenceConfidence: a.evidenceConfidence,
        },
      };
    }),
  };
}

export function buildPublicShareUrl(session: ChatSessionRecord, syncedToCloud: boolean): string {
  const origin =
    Capacitor.isNativePlatform() || typeof window === 'undefined'
      ? PRODUCTION_ORIGIN
      : window.location.origin;

  const base = `${origin}/share/${encodeURIComponent(session.share_token)}`;
  if (syncedToCloud) return base;

  try {
    // Trim progressively if guest snapshot exceeds 12KB URL budget so link always stays valid
    const counts = [10, 6, 4, 2];
    for (const maxMsgs of counts) {
      const trimmedSession =
        session.messages.length > maxMsgs
          ? { ...session, messages: session.messages.slice(-maxMsgs) }
          : session;
      const encoded = toBase64Url(JSON.stringify(buildSanitizedSnapshot(trimmedSession)));
      if (encoded.length <= 12000) {
        return `${base}#p=${encoded}`;
      }
    }
  } catch {
    // Fallback to bare link
  }
  return base;
}

export async function loadSharedChatByToken(
  shareToken: string,
  hashString?: string
): Promise<SharedChatPayload | null> {
  const cleanToken = shareToken.trim();
  if (!cleanToken) return null;

  // 1. Try Supabase secure RPC first (enforces is_public = true, omits user_id/email)
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase.rpc('get_shared_chat', {
        p_share_token: cleanToken,
      });
      if (!error && data && typeof data === 'object') {
        const d = data as {
          session?: { title?: string; share_token?: string; created_at?: string; updated_at?: string };
          messages?: ChatMessageRecord[];
        };
        if (d.session && Array.isArray(d.messages)) {
          return {
            title: d.session.title || 'محادثة طبية مُشارَكة',
            share_token: d.session.share_token || cleanToken,
            created_at: d.session.created_at || new Date().toISOString(),
            updated_at: d.session.updated_at || new Date().toISOString(),
            messages: d.messages.map((m) => ({ ...m, session_id: m.session_id || cleanToken })),
            source: 'supabase',
          };
        }
      }
    } catch {
      // Fall through to local/snapshot checks
    }
  }

  // 2. Check local sessions (respects local revoke!)
  const localSessions = loadLocalChatSessions();
  const localMatch = localSessions.find((s) => s.share_token === cleanToken);
  if (localMatch) {
    if (!localMatch.is_public) {
      return null;
    }
    return {
      title: localMatch.title,
      share_token: localMatch.share_token,
      created_at: localMatch.created_at,
      updated_at: localMatch.updated_at,
      messages: localMatch.messages,
      source: 'local',
    };
  }

  // 3. Decode read-only sanitized hash snapshot (#p=...) when opened on another device in guest mode
  const rawHash = hashString ?? (typeof window !== 'undefined' ? window.location.hash : '');
  const match = rawHash.match(/[#&]p=([A-Za-z0-9_-]+)/);
  if (match?.[1]) {
    try {
      const parsed = JSON.parse(fromBase64Url(match[1])) as {
        t?: string;
        c?: string;
        m?: Array<{ r: 'u' | 'a'; x?: string; d?: Partial<GeneralMedicalAnswer> }>;
      };
      if (parsed && Array.isArray(parsed.m) && parsed.m.length > 0) {
        const created = parsed.c || new Date().toISOString();
        const messages: ChatMessageRecord[] = parsed.m.map((item, idx) =>
          item.r === 'u'
            ? {
                id: `sh-u-${idx}`,
                session_id: cleanToken,
                role: 'user',
                content_json: { text: item.x || '' },
                created_at: created,
              }
            : {
                id: `sh-a-${idx}`,
                session_id: cleanToken,
                role: 'assistant',
                content_json: {
                  id: `sh-ans-${idx}`,
                  response_type: item.d?.response_type,
                  router_mode: item.d?.router_mode,
                  text: item.d?.text,
                  intro: item.d?.intro,
                  clarification_status: item.d?.clarification_status,
                  clarification_summary: item.d?.clarification_summary,
                  question: '',
                  title: item.d?.title || parsed.t || 'ملخص سريري',
                  directAnswer: item.d?.directAnswer || item.d?.text || '',
                  thinking_steps: item.d?.thinking_steps || [],
                  red_flags: item.d?.red_flags || [],
                  redFlags: item.d?.red_flags || [],
                  summary_points: item.d?.summary_points || [],
                  keyPoints: (item.d?.summary_points || []).map((sp) => ({
                    heading: sp.heading || 'نقطة عملية',
                    detail: sp.text,
                    whyNote: sp.why_detail,
                    citations: sp.citations,
                  })),
                  verifiedCalculations: item.d?.verifiedCalculations || [],
                  safetyAlerts: item.d?.safetyAlerts || [],
                  sources: item.d?.sources || [],
                  has_local_rag_match: item.d?.has_local_rag_match,
                  general_knowledge_warning: item.d?.general_knowledge_warning,
                  egyptianExamples: [],
                  clinicalPearl: item.d?.clinicalPearl || '',
                  evidenceConfidence: item.d?.evidenceConfidence || 'moderate',
                  relatedQuestions: [],
                  glossary: [],
                  canConvertToStudyDeck: false,
                  createdAt: created,
                },
                created_at: created,
              }
        );
        return {
          title: parsed.t || 'محادثة طبية مُشارَكة',
          share_token: cleanToken,
          created_at: created,
          updated_at: created,
          messages,
          source: 'snapshot',
        };
      }
    } catch {
      return null;
    }
  }

  return null;
}

export function formatClinicalReplyText(answer: GeneralMedicalAnswer, appUrl = PRODUCTION_ORIGIN): string {
  if (
    answer.response_type === 'clarification_card' &&
    answer.clarification_summary &&
    answer.clarification_summary.length > 0
  ) {
    return `البيانات المحددة: ${answer.clarification_summary.join(' • ')}`;
  }
  if (
    answer.response_type === 'conversational' ||
    answer.router_mode === 'CONVERSATIONAL' ||
    answer.responseMode === 'chat'
  ) {
    return String(answer.text || answer.directAnswer || '').trim();
  }
  const lines: string[] = [];
  lines.push(`🩺 ${answer.title || 'ملخص سريري — اطمئن'}`);
  const redFlags = answer.red_flags || answer.redFlags || [];
  if (redFlags.length > 0) {
    lines.push('');
    lines.push('⚠️ علامات خطرة تستدعي تدخل فوري:');
    for (const rf of redFlags) lines.push(`• ${rf}`);
  }
  if (answer.directAnswer) {
    lines.push('');
    lines.push(answer.directAnswer);
  }
  const points = answer.summary_points || [];
  if (points.length > 0) {
    lines.push('');
    lines.push('📌 المختصر المفيد:');
    for (const p of points) {
      lines.push(`• ${p.heading ? `${p.heading}: ` : ''}${p.text}`);
    }
  }
  if (answer.verifiedCalculations && answer.verifiedCalculations.length > 0) {
    lines.push('');
    lines.push('🧮 حساب دوائي مُتحقّق:');
    for (const c of answer.verifiedCalculations) {
      lines.push(`• ${c.title}: ${c.result} (${c.egyptianPractical})`);
    }
  }
  if (answer.clinicalPearl) {
    lines.push('');
    lines.push(`💡 القاعدة الذهبية: ${answer.clinicalPearl}`);
  }
  if (answer.sources && answer.sources.length > 0) {
    lines.push('');
    lines.push(
      `📚 المصادر: ${answer.sources
        .slice(0, 4)
        .map((s) => `${s.journalOrSource}${s.year ? ` (${s.year})` : ''}`)
        .join(' · ')}`
    );
  }
  lines.push('');
  lines.push(`— تطبيق «اطمئن» لأطباء الامتياز: ${appUrl}`);
  lines.push('تنبيه: للتعليم ودعم القرار السريري فقط ولا يُغني عن التقييم المباشر.');
  return lines.join('\n');
}
