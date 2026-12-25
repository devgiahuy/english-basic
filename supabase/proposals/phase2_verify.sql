-- READ-ONLY verification after approved schema and seed execution.
select 'lessons' as table_name, count(*) as row_count from public.lessons
union all select 'study_sessions', count(*) from public.study_sessions
union all select 'vocabulary_cards', count(*) from public.vocabulary_cards
union all select 'exercises', count(*) from public.exercises
union all select 'exercise_answer_keys', count(*) from public.exercise_answer_keys;

select c.relname as table_name, c.relrowsecurity as rls_enabled,
  has_table_privilege('anon', c.oid, 'select') as anon_select,
  has_table_privilege('authenticated', c.oid, 'select') as authenticated_select,
  has_table_privilege('authenticated', c.oid, 'insert') as authenticated_insert
from pg_class c join pg_namespace n on n.oid = c.relnamespace
where n.nspname = 'public' and c.relkind = 'r'
and c.relname in ('profiles','lessons','study_sessions','exercises','exercise_answer_keys','attempts','session_progress','vocabulary_cards','review_states','review_events','drafts','error_logs')
order by c.relname;

select tablename, policyname, roles, cmd, qual, with_check
from pg_policies where schemaname = 'public' order by tablename, policyname;
