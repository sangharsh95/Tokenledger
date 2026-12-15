create table if not exists public.tl_reports(
 id uuid primary key default gen_random_uuid(),
 snapshot jsonb not null, created_at timestamptz default now());
create table if not exists public.tl_contacts(
 report_id uuid primary key references public.tl_reports(id) on delete cascade,
 contact jsonb not null);
create table if not exists public.tl_limits(
 client text not null, recipient text, at_time timestamptz not null);
alter table public.tl_reports enable row level security;
alter table public.tl_contacts enable row level security;
alter table public.tl_limits enable row level security;
revoke all on public.tl_reports,public.tl_contacts,public.tl_limits from public,anon,authenticated;
grant select on public.tl_reports to service_role;

create or replace function public.tl_save(p_snapshot jsonb,p_contact jsonb,p_client text,p_recipient text)
returns uuid language plpgsql security definer set search_path='' as $$
declare rid uuid; t timestamptz;
begin
 perform pg_catalog.pg_advisory_xact_lock(782311);
 t:=clock_timestamp();
 delete from public.tl_limits where at_time<=t-interval '24 hours';
 if (select count(*) from public.tl_limits)>=200 or
 (select count(*) from public.tl_limits where client=p_client and at_time>t-interval '10 minutes')>=5 or
 (p_recipient is not null and (select count(*) from public.tl_limits where recipient=p_recipient)>=3)
 then return null; end if;
 insert into public.tl_limits values(p_client,p_recipient,t);
 insert into public.tl_reports(snapshot) values(p_snapshot) returning id into rid;
 if p_contact is not null then
 insert into public.tl_contacts values(rid,p_contact);
 end if;
 return rid;
end;
$$;
revoke all on function public.tl_save(jsonb,jsonb,text,text) from public,anon,authenticated;
grant execute on function public.tl_save(jsonb,jsonb,text,text) to service_role;
