-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ============================================================
-- CATEGORIES
-- ============================================================
create table categories (
  id          uuid primary key default uuid_generate_v4(),
  user_id     uuid not null references auth.users(id) on delete cascade,
  name        text not null,
  color       text not null default '#F0A500',
  light_color text not null default '#FEF3DC',
  icon        text not null default '⭐',
  sort_order  int  not null default 0,
  created_at  timestamptz not null default now()
);

alter table categories enable row level security;

create policy "categories: user owns" on categories
  for all using (auth.uid() = user_id);

-- ============================================================
-- GOALS
-- ============================================================
create table goals (
  id          uuid primary key default uuid_generate_v4(),
  user_id     uuid not null references auth.users(id) on delete cascade,
  category_id uuid references categories(id) on delete set null,
  title       text not null,
  description text,
  target_date date,
  status      text not null default 'active' check (status in ('active', 'completed', 'paused')),
  created_at  timestamptz not null default now()
);

alter table goals enable row level security;

create policy "goals: user owns" on goals
  for all using (auth.uid() = user_id);

-- ============================================================
-- PROJECTS
-- ============================================================
create table projects (
  id          uuid primary key default uuid_generate_v4(),
  user_id     uuid not null references auth.users(id) on delete cascade,
  category_id uuid references categories(id) on delete set null,
  goal_id     uuid references goals(id) on delete set null,
  title       text not null,
  description text,
  status      text not null default 'active' check (status in ('active', 'completed', 'archived')),
  created_at  timestamptz not null default now()
);

alter table projects enable row level security;

create policy "projects: user owns" on projects
  for all using (auth.uid() = user_id);

-- ============================================================
-- TASKS
-- ============================================================
create table tasks (
  id           uuid primary key default uuid_generate_v4(),
  user_id      uuid not null references auth.users(id) on delete cascade,
  category_id  uuid references categories(id) on delete set null,
  project_id   uuid references projects(id) on delete set null,
  goal_id      uuid references goals(id) on delete set null,
  title        text not null,
  notes        text,
  status       text not null default 'pending' check (status in ('pending', 'in_progress', 'completed', 'cancelled')),
  priority     int  not null default 2 check (priority between 1 and 4),
  scheduled_at timestamptz,
  duration_min int,
  gcal_event_id text,
  cooldown_until timestamptz,
  completed_at timestamptz,
  created_at   timestamptz not null default now()
);

alter table tasks enable row level security;

create policy "tasks: user owns" on tasks
  for all using (auth.uid() = user_id);

create index tasks_user_scheduled on tasks(user_id, scheduled_at);
create index tasks_user_status on tasks(user_id, status);

-- ============================================================
-- CHAT MESSAGES
-- ============================================================
create table chat_messages (
  id           uuid primary key default uuid_generate_v4(),
  user_id      uuid not null references auth.users(id) on delete cascade,
  role         text not null check (role in ('user', 'assistant')),
  content      text not null,
  message_type text not null default 'chat' check (message_type in ('chat', 'morning_briefing', 'evening_recap', 'gcal_reaction')),
  metadata     jsonb,
  created_at   timestamptz not null default now()
);

alter table chat_messages enable row level security;

create policy "chat_messages: user owns" on chat_messages
  for all using (auth.uid() = user_id);

create index chat_messages_user_created on chat_messages(user_id, created_at desc);

-- ============================================================
-- DAILY LOGS
-- ============================================================
create table daily_logs (
  id         uuid primary key default uuid_generate_v4(),
  user_id    uuid not null references auth.users(id) on delete cascade,
  date       date not null,
  mood       int  check (mood between 1 and 5),
  energy     int  check (energy between 1 and 5),
  notes      text,
  summary    text,
  created_at timestamptz not null default now(),
  unique(user_id, date)
);

alter table daily_logs enable row level security;

create policy "daily_logs: user owns" on daily_logs
  for all using (auth.uid() = user_id);

-- ============================================================
-- CONVERSATION MEMORY
-- ============================================================
create table conversation_memory (
  id         uuid primary key default uuid_generate_v4(),
  user_id    uuid not null references auth.users(id) on delete cascade,
  summary    text not null,
  period_start timestamptz not null,
  period_end   timestamptz not null,
  created_at timestamptz not null default now()
);

alter table conversation_memory enable row level security;

create policy "conversation_memory: user owns" on conversation_memory
  for all using (auth.uid() = user_id);

-- ============================================================
-- USER INTEGRATIONS
-- ============================================================
create table user_integrations (
  id                      uuid primary key default uuid_generate_v4(),
  user_id                 uuid not null references auth.users(id) on delete cascade,
  provider                text not null,
  access_token_encrypted  text,
  refresh_token_encrypted text,
  token_expires_at        timestamptz,
  calendar_id             text,
  created_at              timestamptz not null default now(),
  updated_at              timestamptz not null default now(),
  unique(user_id, provider)
);

alter table user_integrations enable row level security;

create policy "user_integrations: user owns" on user_integrations
  for all using (auth.uid() = user_id);

-- ============================================================
-- REALTIME: enable for chat_messages
-- ============================================================
alter publication supabase_realtime add table chat_messages;
