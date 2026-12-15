-- Run once in the Supabase SQL editor. No raw addresses or workload text.
create table if not exists public.intake_slots (
  reserved_at timestamptz not null default clock_timestamp(),
  client_hash text not null
);
alter table public.intake_slots enable row level security;
revoke all on public.intake_slots from public, anon, authenticated;
create or replace function public.reserve_intake(client_hash text)
returns boolean language plpgsql security definer set search_path = '' as $$
declare t timestamptz;
begin
  perform pg_catalog.pg_advisory_xact_lock(41952011);
  t := clock_timestamp();
  delete from public.intake_slots where reserved_at <= t - interval '24 hours';
  if (select count(*) from public.intake_slots) >= 40 or
     (select count(*) from public.intake_slots s where s.client_hash=$1
       and s.reserved_at > t - interval '1 minute') >= 3 then
    return false;
  end if;
  insert into public.intake_slots values(t,$1);
  return true;
end;
$$;
revoke all on function public.reserve_intake(text) from public,anon,authenticated;
grant execute on function public.reserve_intake(text) to service_role;
