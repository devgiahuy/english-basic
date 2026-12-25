-- Phase 5 proposal. Apply ONLY after explicit hosted approval.
-- Keeps the 12 existing tables, rows and RLS policies. Adds two fields and two restricted RPCs.
begin;

alter table public.review_states add column if not exists started_on date;
-- A legacy state lacks D0; use its earliest known review day if there is one.
-- New states will always use the exact day when the learner adds the card.
update public.review_states as s
set started_on = coalesce(
  (select (min(e.reviewed_at) at time zone 'Asia/Ho_Chi_Minh')::date
   from public.review_events as e where e.user_id=s.user_id and e.card_id=s.card_id),
  (s.updated_at at time zone 'Asia/Ho_Chi_Minh')::date)
where s.started_on is null;
alter table public.review_states alter column started_on set not null;
alter table public.error_logs add column if not exists review_on date;

-- Invoker runs with service_role privileges. No user-facing role may execute it.
create or replace function public.english_add_review_card(p_user_id uuid, p_card_id text)
returns jsonb language plpgsql security invoker set search_path = ''
as $$
declare
  v_now timestamptz;
  v_today date;
  v_state public.review_states%rowtype;
begin
  if p_user_id is null or p_card_id is null then
    raise exception using errcode='22023', message='Invalid review card';
  end if;
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended('english-review:' || p_user_id::text, 0));
  if not exists (select 1 from public.vocabulary_cards where id=p_card_id) then
    raise exception using errcode='P0002', message='Card not found';
  end if;
  v_now := clock_timestamp();
  v_today := (v_now at time zone 'Asia/Ho_Chi_Minh')::date;
  insert into public.review_states(user_id,card_id,stage,started_on,due_at,updated_at)
  values(p_user_id,p_card_id,0,v_today,((v_today+1)::timestamp at time zone 'Asia/Ho_Chi_Minh'),v_now)
  on conflict(user_id,card_id) do nothing;
  select * into strict v_state from public.review_states where user_id=p_user_id and card_id=p_card_id;
  return to_jsonb(v_state) - 'user_id';
end;
$$;

create or replace function public.english_review_card(
  p_user_id uuid, p_card_id text, p_request_id uuid, p_outcome text, p_expected_updated_at timestamptz
)
returns jsonb language plpgsql security invoker set search_path = ''
as $$
declare
  v_state public.review_states%rowtype;
  v_existing public.review_events%rowtype;
  v_now timestamptz;
  v_today date;
  v_prior smallint;
  v_next smallint;
  v_due date;
begin
  if p_user_id is null or p_card_id is null or p_request_id is null
     or p_expected_updated_at is null or p_outcome is null or p_outcome not in ('again','remembered') then
    raise exception using errcode='22023', message='Invalid review';
  end if;
  -- Serializes all review requests for the same account, including reuse across cards.
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended('english-review:' || p_user_id::text, 0));
  select * into v_existing from public.review_events where user_id=p_user_id and request_id=p_request_id;
  if found then
    if v_existing.card_id <> p_card_id or v_existing.outcome <> p_outcome then
      raise exception using errcode='PT409', message='Request already used';
    end if;
    select * into strict v_state from public.review_states where user_id=p_user_id and card_id=p_card_id;
    return jsonb_build_object('state',to_jsonb(v_state)-'user_id','duplicate',true);
  end if;

  select * into v_state from public.review_states where user_id=p_user_id and card_id=p_card_id for update;
  if not found then raise exception using errcode='P0002', message='Card is not enrolled'; end if;
  v_now := clock_timestamp();
  v_today := (v_now at time zone 'Asia/Ho_Chi_Minh')::date;
  if v_state.updated_at <> p_expected_updated_at or v_state.stage=4
     or v_state.due_at is null or (v_state.due_at at time zone 'Asia/Ho_Chi_Minh')::date > v_today then
    raise exception using errcode='PT409', message='Card has changed or is not due';
  end if;
  v_prior := v_state.stage;
  v_next := case when p_outcome='remembered' then v_prior+1 else v_prior end;
  if v_next=4 then
    v_due := null;
  elsif p_outcome='again' then
    v_due := v_today+1;
  else
    -- Stage 0=D1, stage 1=D3, stage 2=D7, stage 3=D14.
    -- Advance by the original D0-based schedule, but never schedule before tomorrow.
    v_due := greatest(v_today+1, v_state.started_on + case v_next when 1 then 3 when 2 then 7 when 3 then 14 else 1 end);
  end if;
  update public.review_states
    set stage=v_next, due_at=case when v_due is null then null else (v_due::timestamp at time zone 'Asia/Ho_Chi_Minh') end,
        updated_at=v_now
    where user_id=p_user_id and card_id=p_card_id returning * into v_state;
  insert into public.review_events(user_id,card_id,request_id,outcome,stage_before,stage_after,reviewed_at)
    values(p_user_id,p_card_id,p_request_id,p_outcome,v_prior,v_next,v_now);
  return jsonb_build_object('state',to_jsonb(v_state)-'user_id','duplicate',false);
end;
$$;

revoke all on function public.english_add_review_card(uuid,text) from public, anon, authenticated;
revoke all on function public.english_review_card(uuid,text,uuid,text,timestamptz) from public, anon, authenticated;
grant execute on function public.english_add_review_card(uuid,text) to service_role;
grant execute on function public.english_review_card(uuid,text,uuid,text,timestamptz) to service_role;

commit;
