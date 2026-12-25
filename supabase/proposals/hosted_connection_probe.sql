-- Proposed temporary connection test. Apply only after the project owner
-- reviews the inspection results and explicitly approves this change.
begin;

do $$
begin
  if exists (select 1 from information_schema.tables
             where table_schema = 'public' and table_type = 'BASE TABLE') then
    raise exception 'The public schema already contains tables. Inspect and choose an existing table instead.';
  end if;
end
$$;

create table public.todos (
  id bigint generated always as identity primary key,
  title text not null
);

alter table public.todos enable row level security;
revoke all on table public.todos from public, anon, authenticated;
grant select on table public.todos to anon;

create policy "Anonymous users read the connection probe"
  on public.todos for select to anon using (true);

insert into public.todos (title) values ('Supabase hosted connected');

commit;
