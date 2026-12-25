-- PROPOSED ONLY. Apply to the hosted project only after owner approval.
-- Dashboard execution does not record a CLI migration history entry.
begin;

create table public.profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text check (char_length(display_name) <= 100),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.lessons (
  code text primary key check (code ~ '^T(0[1-9]|1[0-2])$'),
  week_number smallint unique not null check (week_number between 1 and 12),
  title text not null,
  objective text not null,
  content_markdown text not null
);

create table public.study_sessions (
  code text primary key,
  lesson_code text not null references public.lessons(code),
  session_number smallint not null check (session_number between 1 and 6),
  title text not null,
  task text not null,
  unique (lesson_code, session_number),
  check (code = lesson_code || '-B' || session_number::text)
);

create table public.exercises (
  id text primary key,
  session_code text references public.study_sessions(code),
  kind text not null check (kind in ('quiz', 'listening', 'speaking', 'writing', 'reading')),
  checkpoint_code text check (checkpoint_code in ('placement', 'week4', 'week8', 'week12')),
  title text not null,
  prompt_markdown text not null,
  questions jsonb not null default '[]' check (jsonb_typeof(questions) = 'array'),
  rubric jsonb not null default '{}' check (jsonb_typeof(rubric) = 'object'),
  unique (id, session_code)
);
create index exercises_session_idx on public.exercises(session_code);

-- Never expose grading keys to the browser or anonymous visitors.
create table public.exercise_answer_keys (
  exercise_id text primary key references public.exercises(id) on delete cascade,
  answers jsonb not null check (jsonb_typeof(answers) = 'array')
);

create table public.attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  exercise_id text not null references public.exercises(id),
  session_code text references public.study_sessions(code),
  request_id uuid not null,
  response jsonb not null default '{}' check (jsonb_typeof(response) = 'object'),
  correct_count integer check (correct_count >= 0),
  question_count integer check (question_count > 0),
  rubric_scores jsonb check (rubric_scores is null or jsonb_typeof(rubric_scores) = 'object'),
  feedback text,
  duration_seconds integer check (duration_seconds >= 0),
  created_at timestamptz not null default now(),
  unique (user_id, request_id),
  unique (user_id, id, session_code),
  foreign key (exercise_id, session_code) references public.exercises(id, session_code),
  check ((correct_count is null) = (question_count is null)),
  check (correct_count <= question_count)
);
create index attempts_user_exercise_idx on public.attempts(user_id, exercise_id, created_at desc);
create index attempts_exercise_idx on public.attempts(exercise_id);
create index attempts_session_idx on public.attempts(session_code);

create table public.session_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  session_code text not null references public.study_sessions(code),
  status text not null default 'not_started' check (status in ('not_started', 'in_progress', 'completed')),
  minutes_spent integer not null default 0 check (minutes_spent >= 0),
  note text not null default '',
  completion_attempt_id uuid,
  completed_at timestamptz,
  updated_at timestamptz not null default now(),
  primary key (user_id, session_code),
  foreign key (user_id, completion_attempt_id, session_code) references public.attempts(user_id, id, session_code),
  check (status <> 'completed' or completion_attempt_id is not null or btrim(note) <> ''),
  check ((status = 'completed') = (completed_at is not null))
);
create index session_progress_session_idx on public.session_progress(session_code);

create table public.vocabulary_cards (
  id text primary key,
  lesson_code text not null references public.lessons(code),
  english text not null,
  vietnamese text not null,
  unique (lesson_code, english)
);
create index vocabulary_cards_lesson_idx on public.vocabulary_cards(lesson_code);

create table public.review_states (
  user_id uuid not null references auth.users(id) on delete cascade,
  card_id text not null references public.vocabulary_cards(id),
  stage smallint not null default 0 check (stage between 0 and 4),
  due_at timestamptz,
  updated_at timestamptz not null default now(),
  primary key (user_id, card_id),
  check ((stage = 4) = (due_at is null))
);
create index review_states_due_idx on public.review_states(user_id, due_at) where due_at is not null;
create index review_states_card_idx on public.review_states(card_id);

create table public.review_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  card_id text not null references public.vocabulary_cards(id),
  request_id uuid not null,
  outcome text not null check (outcome in ('again', 'remembered')),
  stage_before smallint not null check (stage_before between 0 and 4),
  stage_after smallint not null check (stage_after between 0 and 4),
  reviewed_at timestamptz not null default now(),
  unique (user_id, request_id)
);
create index review_events_user_card_idx on public.review_events(user_id, card_id, reviewed_at desc);
create index review_events_card_idx on public.review_events(card_id);

create table public.drafts (
  user_id uuid not null references auth.users(id) on delete cascade,
  exercise_id text not null references public.exercises(id),
  content text not null default '',
  updated_at timestamptz not null default now(),
  primary key (user_id, exercise_id)
);
create index drafts_exercise_idx on public.drafts(exercise_id);

create table public.error_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  original_text text not null,
  correction text not null,
  category text not null default 'other',
  note text not null default '',
  resolved boolean not null default false,
  created_at timestamptz not null default now()
);
create index error_logs_user_idx on public.error_logs(user_id, created_at desc);

-- Explicitly enable RLS and remove default grants, including any new-project defaults.
alter table public.profiles enable row level security;
alter table public.lessons enable row level security;
alter table public.study_sessions enable row level security;
alter table public.exercises enable row level security;
alter table public.exercise_answer_keys enable row level security;
alter table public.attempts enable row level security;
alter table public.session_progress enable row level security;
alter table public.vocabulary_cards enable row level security;
alter table public.review_states enable row level security;
alter table public.review_events enable row level security;
alter table public.drafts enable row level security;
alter table public.error_logs enable row level security;

do $$
declare table_name text;
begin
  foreach table_name in array array['profiles','lessons','study_sessions','exercises','exercise_answer_keys','attempts','session_progress','vocabulary_cards','review_states','review_events','drafts','error_logs'] loop
    execute format('revoke all on public.%I from public, anon, authenticated, service_role', table_name);
  end loop;
  foreach table_name in array array['lessons','study_sessions','exercises','vocabulary_cards'] loop
    execute format('grant select on public.%I to authenticated, service_role', table_name);
    execute format('create policy content_read on public.%I for select to authenticated using (true)', table_name);
  end loop;
  foreach table_name in array array['profiles','session_progress','drafts','error_logs'] loop
    execute format('grant select, insert, update on public.%I to authenticated, service_role', table_name);
    execute format('create policy own_read on public.%I for select to authenticated using ((select auth.uid()) = user_id)', table_name);
    execute format('create policy own_insert on public.%I for insert to authenticated with check ((select auth.uid()) = user_id)', table_name);
    execute format('create policy own_update on public.%I for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id)', table_name);
  end loop;
  foreach table_name in array array['attempts','review_states','review_events'] loop
    execute format('grant select on public.%I to authenticated', table_name);
    execute format('grant select, insert on public.%I to service_role', table_name);
    execute format('create policy own_read on public.%I for select to authenticated using ((select auth.uid()) = user_id)', table_name);
  end loop;
end $$;
grant update on public.review_states to service_role;
grant select on public.exercise_answer_keys to service_role;
grant delete on public.drafts, public.error_logs to authenticated;
create policy own_delete on public.drafts for delete to authenticated using ((select auth.uid()) = user_id);
create policy own_delete on public.error_logs for delete to authenticated using ((select auth.uid()) = user_id);

commit;
