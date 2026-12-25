-- Read-only checks after approval and applying phase5_review_and_journal.sql.
select table_name,column_name,is_nullable,data_type
from information_schema.columns
where table_schema='public'
 and ((table_name='review_states' and column_name='started_on') or (table_name='error_logs' and column_name='review_on'))
order by table_name;

select p.proname, p.prosecdef as security_definer,
  has_function_privilege('anon',p.oid,'execute') as anon_can_execute,
  has_function_privilege('authenticated',p.oid,'execute') as user_can_execute,
  has_function_privilege('service_role',p.oid,'execute') as server_can_execute
from pg_proc p join pg_namespace n on n.oid=p.pronamespace
where n.nspname='public' and p.proname in ('english_add_review_card','english_review_card')
order by p.proname;
