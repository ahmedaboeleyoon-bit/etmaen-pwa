-- ============================================================================
-- اطمئن (Etmaen — ليطمئن قلبك) — Supabase Database Schema
-- انسخ هذا الملف بالكامل والصقه في Supabase SQL Editor ثم اضغط Run
-- الجداول: profiles, topics, did_you_know, user_srs_progress, activation_codes
-- ============================================================================

create extension if not exists "pgcrypto";

-- ----------------------------------------------------------------------------
-- 1. جدول الملفات الشخصية والتجربة المجانية 7 أيام والاشتراك (profiles)
-- ----------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text,
  full_name text not null default 'دكتور امتياز',
  current_rotation text not null default 'emergency'
    check (current_rotation in ('emergency', 'internal', 'pediatrics', 'surgery', 'obgyn')),
  trial_ends_at timestamptz not null default (now() + interval '7 days'),
  is_subscribed boolean not null default false,
  subscribed_at timestamptz,
  activated_code text,
  alarm_time text not null default '21:00',
  mistakes_json jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists "Users can view own profile" on public.profiles;
create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

drop policy if exists "Users can update own non-billing profile fields" on public.profiles;
create policy "Users can update own non-billing profile fields"
  on public.profiles for update
  using (auth.uid() = id)
  with check (
    auth.uid() = id
    and is_subscribed = (select p.is_subscribed from public.profiles p where p.id = auth.uid())
    and trial_ends_at = (select p.trial_ends_at from public.profiles p where p.id = auth.uid())
  );

-- تفعيل تلقائي لفترة تجربة مجانية 7 أيام عند إنشاء أي حساب جديد في Supabase Auth
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, trial_ends_at)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'full_name', 'دكتور امتياز'),
    now() + interval '7 days'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ----------------------------------------------------------------------------
-- 2. جدول المواضيع الإكلينيكية المولّدة والمستوردة (topics)
-- ----------------------------------------------------------------------------
create table if not exists public.topics (
  id text primary key,
  slug text unique not null,
  title text not null,
  rotation text not null default 'emergency'
    check (rotation in ('emergency', 'internal', 'pediatrics', 'surgery', 'obgyn')),
  summary text not null default '',
  cards jsonb not null,
  questions jsonb not null default '[]'::jsonb,
  stages jsonb not null default '{}'::jsonb,
  glossary jsonb not null default '[]'::jsonb,
  source text not null default 'gemini'
    check (source in ('seed', 'gemini', 'imported')),
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now()
);

create index if not exists idx_topics_rotation on public.topics (rotation);
create index if not exists idx_topics_title on public.topics (title);

alter table public.topics enable row level security;

drop policy if exists "Anyone can read cached topics" on public.topics;
create policy "Anyone can read cached topics"
  on public.topics for select
  using (true);

drop policy if exists "Authenticated users can insert topics" on public.topics;
create policy "Authenticated users can insert topics"
  on public.topics for insert
  to authenticated
  with check (true);

drop policy if exists "Creator can update own topic" on public.topics;
create policy "Creator can update own topic"
  on public.topics for update
  to authenticated
  using (auth.uid() = created_by or created_by is null);

-- ----------------------------------------------------------------------------
-- 3. جدول بطاقات "هل تعلم؟ (طبية)" — مجاني دائماً حتى بعد انتهاء التجربة (did_you_know)
-- ----------------------------------------------------------------------------
create table if not exists public.did_you_know (
  id text primary key,
  title text not null,
  content text not null,
  category text not null default 'طوارئ',
  rotation text check (rotation in ('emergency', 'internal', 'pediatrics', 'surgery', 'obgyn')),
  glossary jsonb not null default '[]'::jsonb,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.did_you_know enable row level security;

drop policy if exists "Public can read active did_you_know" on public.did_you_know;
create policy "Public can read active did_you_know"
  on public.did_you_know for select
  using (is_active = true);

-- ----------------------------------------------------------------------------
-- 4. جدول تقدم المراجعة المتباعدة SM-2 لكل مستخدم (user_srs_progress)
-- ----------------------------------------------------------------------------
create table if not exists public.user_srs_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  topic_id text not null,
  stage smallint not null default 1 check (stage between 1 and 5),
  ease_factor numeric(4,2) not null default 2.50,
  interval_days integer not null default 1,
  repetitions integer not null default 1,
  lapses integer not null default 0,
  last_reviewed_at timestamptz not null default now(),
  next_review_at timestamptz not null default (now() + interval '1 day'),
  mastered boolean not null default false,
  updated_at timestamptz not null default now(),
  unique (user_id, topic_id)
);

create index if not exists idx_srs_user_next on public.user_srs_progress (user_id, next_review_at);

alter table public.user_srs_progress enable row level security;

drop policy if exists "Users manage own SRS progress" on public.user_srs_progress;
create policy "Users manage own SRS progress"
  on public.user_srs_progress for all
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- ----------------------------------------------------------------------------
-- 5. جدول أكواد التفعيل بعد التحويل عبر InstaPay / فودافون كاش (activation_codes)
-- ----------------------------------------------------------------------------
create table if not exists public.activation_codes (
  code text primary key,
  plan_days integer not null default 365,
  is_used boolean not null default false,
  used_by uuid references auth.users (id) on delete set null,
  used_at timestamptz,
  notes text,
  created_at timestamptz not null default now()
);

alter table public.activation_codes enable row level security;
-- لا توجد سياسة SELECT للمستخدمين العاديين لحماية الأكواد غير المستخدمة؛
-- التحقق والتفعيل يتم حصرياً عبر الدالة الآمنة redeem_activation_code أدناه.

create or replace function public.redeem_activation_code(p_code text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_clean text := upper(trim(coalesce(p_code, '')));
  v_row public.activation_codes%rowtype;
begin
  if v_uid is null then
    return jsonb_build_object('ok', false, 'message', 'يرجى تسجيل الدخول أولاً قبل إدخال كود التفعيل.');
  end if;

  if v_clean = '' then
    return jsonb_build_object('ok', false, 'message', 'من فضلك أدخل كود التفعيل.');
  end if;

  -- قفل الصف لمنع استخدام نفس الكود مرتين في نفس اللحظة
  select * into v_row
  from public.activation_codes
  where code = v_clean
  for update;

  if not found then
    return jsonb_build_object('ok', false, 'message', 'كود التفعيل غير صحيح، تأكد من الحروف وحاول مرة أخرى.');
  end if;

  if v_row.is_used then
    return jsonb_build_object('ok', false, 'message', 'تم استخدام هذا الكود مسبقاً.');
  end if;

  update public.activation_codes
  set is_used = true,
      used_by = v_uid,
      used_at = now()
  where code = v_clean;

  update public.profiles
  set is_subscribed = true,
      subscribed_at = now(),
      activated_code = v_clean,
      updated_at = now()
  where id = v_uid;

  return jsonb_build_object(
    'ok', true,
    'message', 'تم تفعيل اشتراكك بنجاح! مرحباً بك في «اطمئن» بدون حدود ✨'
  );
end;
$$;

grant execute on function public.redeem_activation_code(text) to authenticated;

-- ----------------------------------------------------------------------------
-- بيانات مبدئية (Seed) لجدول did_you_know وأكواد تفعيل تجريبية
-- ----------------------------------------------------------------------------
insert into public.did_you_know (id, title, content, category, rotation)
values
  (
    'dyk-db-1',
    'أول فحص قبل الأسبرين في CVA',
    'لا تعطِ أسبرين أبداً لمريض بأعراض CVA قبل عمل CT Brain بدون صبغة للتفريق بين الجلطة والنزيف المخي!',
    'طوارئ',
    'emergency'
  ),
  (
    'dyk-db-2',
    'بوتاسيوم DKA أولاً',
    'في DKA لو البوتاسيوم أقل من 3.3 mEq/L أوقف/أجّل الإنسولين وعوّض البوتاسيوم أولاً لمنع Hypokalemia قاتلة.',
    'باطنة وطوارئ',
    'emergency'
  )
on conflict (id) do nothing;

insert into public.activation_codes (code, plan_days, notes)
values
  ('ETMAEN-WELCOME-001', 365, 'كود تجريبي أول — InstaPay / Vodafone Cash'),
  ('ETMAEN-INTERN-2026', 365, 'كود تفعيل سنة الامتياز 2026')
on conflict (code) do nothing;

-- ----------------------------------------------------------------------------
-- 6. جداول محادثات «اسألني» متعددة الأدوار والمشاركة العامة (chat_sessions / chat_messages)
-- ----------------------------------------------------------------------------
create table if not exists public.chat_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null default 'محادثة طبية جديدة',
  is_public boolean not null default false,
  share_token uuid unique not null default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_chat_sessions_user_updated
  on public.chat_sessions (user_id, updated_at desc);

create index if not exists idx_chat_sessions_share_token
  on public.chat_sessions (share_token)
  where is_public = true;

alter table public.chat_sessions enable row level security;

drop policy if exists "Users view own chat sessions" on public.chat_sessions;
create policy "Users view own chat sessions"
  on public.chat_sessions for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Users insert own chat sessions" on public.chat_sessions;
create policy "Users insert own chat sessions"
  on public.chat_sessions for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Users update own chat sessions" on public.chat_sessions;
create policy "Users update own chat sessions"
  on public.chat_sessions for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users delete own chat sessions" on public.chat_sessions;
create policy "Users delete own chat sessions"
  on public.chat_sessions for delete
  to authenticated
  using (auth.uid() = user_id);

create table if not exists public.chat_messages (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.chat_sessions (id) on delete cascade,
  role text not null check (role in ('user', 'assistant')),
  content_json jsonb not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_chat_messages_session_created
  on public.chat_messages (session_id, created_at asc);

alter table public.chat_messages enable row level security;

drop policy if exists "Users manage messages of own chat sessions" on public.chat_messages;
create policy "Users manage messages of own chat sessions"
  on public.chat_messages for all
  to authenticated
  using (
    exists (
      select 1
      from public.chat_sessions s
      where s.id = session_id and s.user_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1
      from public.chat_sessions s
      where s.id = session_id and s.user_id = auth.uid()
    )
  );

-- دالة آمنة لقراءة المحادثة المُشارَكة فقط عبر share_token دون كشف user_id أو البريد الإلكتروني
create or replace function public.get_shared_chat(p_share_token uuid)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_session public.chat_sessions%rowtype;
  v_messages jsonb;
begin
  select * into v_session
  from public.chat_sessions
  where share_token = p_share_token
    and is_public = true
  limit 1;

  if not found then
    return null;
  end if;

  select coalesce(
    jsonb_agg(
      jsonb_build_object(
        'id', m.id,
        'role', m.role,
        'content_json', m.content_json,
        'created_at', m.created_at
      )
      order by m.created_at asc
    ),
    '[]'::jsonb
  )
  into v_messages
  from public.chat_messages m
  where m.session_id = v_session.id;

  return jsonb_build_object(
    'session', jsonb_build_object(
      'id', v_session.id,
      'title', v_session.title,
      'share_token', v_session.share_token,
      'created_at', v_session.created_at,
      'updated_at', v_session.updated_at
    ),
    'messages', v_messages
  );
end;
$$;

grant execute on function public.get_shared_chat(uuid) to anon, authenticated;
