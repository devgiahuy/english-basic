-- Approved cleanup: remove only the temporary todos table and its test row.
begin;

lock table public.todos in access exclusive mode;

do $$
begin
  if (select count(*) from public.todos) <> 1
     or not exists (select 1 from public.todos
                    where id = 1 and title = 'Supabase hosted connected') then
    raise exception 'The probe table contains unexpected data; review before deleting.';
  end if;
end
$$;

drop table public.todos;

commit;
