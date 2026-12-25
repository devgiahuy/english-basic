-- Read-only queries used in the Dashboard after the owner executed the seed.
-- Run each SELECT separately in Dashboard (only the last result set is shown).
select 'lessons' as check_item, count(*) as actual, 12 as expected from public.lessons
union all select 'study_sessions', count(*), 72 from public.study_sessions
union all select 'vocabulary_cards', count(*), 98 from public.vocabulary_cards
union all select 'exercises', count(*), 77 from public.exercises
union all select 'exercise_answer_keys', count(*), 68 from public.exercise_answer_keys
union all select 'MCQ questions', coalesce(sum(jsonb_array_length(questions)),0), 34 from public.exercises where kind='quiz'
union all select 'RLS-enabled tables', count(*), 12 from pg_class c join pg_namespace n on n.oid=c.relnamespace where n.nspname='public' and c.relkind='r' and c.relrowsecurity
union all select 'anon SELECT', count(*), 0 from pg_class c join pg_namespace n on n.oid=c.relnamespace where n.nspname='public' and c.relkind='r' and has_table_privilege('anon',c.oid,'SELECT')
union all select 'authenticated answer-key SELECT', count(*), 0 from pg_class c join pg_namespace n on n.oid=c.relnamespace where n.nspname='public' and c.relname='exercise_answer_keys' and has_table_privilege('authenticated',c.oid,'SELECT')
union all select 'auth users (initial state)', count(*), 0 from auth.users;

select count(*) as policies, bool_and(roles = array['authenticated']::name[]) as auth_only,
  bool_and(case when policyname like 'own_%' then
    (case when cmd in ('SELECT','UPDATE','DELETE') then coalesce(qual,'') like '%auth.uid()%' else true end)
    and (case when cmd in ('INSERT','UPDATE') then coalesce(with_check,'') like '%auth.uid()%' else true end)
  else true end) as own_uid_verified
from pg_policies where schemaname='public';
