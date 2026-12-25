-- FitForAll — Supabase PostgreSQL Initial Schema & RLS Policies
-- Matches Step 15 ERD: profiles, exercises, programs, workout_logs, squads, squad_members

create extension if not exists "pgcrypto";

-- 1. PROFILES
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null default 'Athlete',
  avatar_url text,
  goal text check (goal in ('Strength', 'Hypertrophy', 'Fat Loss', 'General Health')) default 'Hypertrophy',
  equipment text[] not null default array['Barbell', 'Dumbbells'],
  reminder_time time default '07:00',
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users can view own profile"
  on public.profiles for select using (auth.uid() = id);
create policy "Users can insert own profile"
  on public.profiles for insert with check (auth.uid() = id);
create policy "Users can update own profile"
  on public.profiles for update using (auth.uid() = id);
create policy "Users can delete own profile"
  on public.profiles for delete using (auth.uid() = id);

-- 2. EXERCISES (Public catalog)
create table if not exists public.exercises (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  primary_muscle text not null,
  secondary_muscles text[] not null default '{}',
  equipment text not null,
  difficulty text not null check (difficulty in ('Beginner', 'Intermediate', 'Advanced')),
  video_url text,
  how_to text[] not null default '{}',
  common_mistakes text[] not null default '{}'
);

alter table public.exercises enable row level security;
create policy "Exercises are publicly readable"
  on public.exercises for select using (true);

-- 3. PROGRAMS
create table if not exists public.programs (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles (id) on delete cascade,
  title text not null,
  schedule_json jsonb not null default '{}'::jsonb,
  is_public boolean not null default false,
  updated_at timestamptz not null default now()
);

alter table public.programs enable row level security;
create policy "Read own or public programs"
  on public.programs for select using (is_public = true or auth.uid() = owner_id);
create policy "Insert own programs"
  on public.programs for insert with check (auth.uid() = owner_id);
create policy "Update own programs"
  on public.programs for update using (auth.uid() = owner_id);
create policy "Delete own programs"
  on public.programs for delete using (auth.uid() = owner_id);

-- 4. WORKOUT LOGS (Client-generated UUID for idempotent offline sync)
create table if not exists public.workout_logs (
  id uuid primary key,
  user_id uuid not null references public.profiles (id) on delete cascade,
  program_id uuid references public.programs (id) on delete set null,
  exercise_id uuid not null references public.exercises (id) on delete restrict,
  set_number int not null check (set_number > 0),
  weight_kg numeric(7,2) not null check (weight_kg >= 0),
  reps int not null check (reps > 0),
  rpe numeric(3,1) check (rpe between 1 and 10),
  logged_at timestamptz not null default now()
);

create index if not exists workout_logs_user_date_idx
  on public.workout_logs (user_id, logged_at desc);

alter table public.workout_logs enable row level security;
create policy "Users manage own workout logs"
  on public.workout_logs for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 5. SQUADS
create table if not exists public.squads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text not null default '',
  avatar_url text,
  goal_tag text not null default 'General Health',
  challenge jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.squads enable row level security;
create policy "Squads are publicly readable"
  on public.squads for select using (true);

-- 6. SQUAD MEMBERS
create table if not exists public.squad_members (
  squad_id uuid not null references public.squads (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  role text not null default 'member' check (role in ('member', 'moderator', 'creator')),
  joined_at timestamptz not null default now(),
  primary key (squad_id, user_id)
);

alter table public.squad_members enable row level security;
create policy "Squad members are readable by authenticated users"
  on public.squad_members for select using (auth.uid() is not null);
create policy "Users can join squads"
  on public.squad_members for insert with check (auth.uid() = user_id);
create policy "Users can leave squads"
  on public.squad_members for delete using (auth.uid() = user_id);
