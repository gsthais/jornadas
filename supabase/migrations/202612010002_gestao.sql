create table public.analytics_events (
  id bigint generated always as identity primary key,
  event text not null check (event in ('visualizacao','download','compartilhamento','busca','busca_sem_resultados','link_oficial')),
  slug text references public.contents,
  created_at timestamptz not null default now(),
  check ((event in ('busca','busca_sem_resultados')) = (slug is null))
);
create index analytics_period on public.analytics_events (created_at, event, slug);
create table public.analytics_limits (
  requester text primary key,
  window_start timestamptz not null default now(),
  submission_count int not null default 1
);
alter table public.analytics_events enable row level security;
alter table public.analytics_limits enable row level security;
revoke all on public.analytics_events, public.analytics_limits from anon, authenticated;
grant select on public.analytics_events to authenticated;
create policy analytics_staff on public.analytics_events for select to authenticated
  using (public.central_role_for_user() is not null);

create function public.record_event(p_requester text,p_event text,p_slug text)
returns boolean language plpgsql security definer set search_path = '' as $$
declare count_after int;
begin
  if p_slug is not null and not exists(select 1 from public.contents where slug = p_slug and kind = 'jornada' and published is not null)
    then return false; end if;
  delete from public.analytics_limits where window_start < now() - interval '1 day';
  insert into public.analytics_limits as limits(requester) values(p_requester)
  on conflict(requester) do update set
    submission_count = case when limits.window_start < now() - interval '1 hour' then 1 else limits.submission_count + 1 end,
    window_start = case when limits.window_start < now() - interval '1 hour' then now() else limits.window_start end
  returning submission_count into count_after;
  if count_after > 120 then return false; end if;
  insert into public.analytics_events(event,slug) values(p_event,p_slug);
  return true;
end $$;
revoke all on function public.record_event(text,text,text) from public;
grant execute on function public.record_event(text,text,text) to service_role;

create function public.central_report(p_from timestamptz,p_until timestamptz,p_slug text)
returns table (tipo text, metrica text, jornada text, total bigint)
language sql stable security invoker set search_path = '' as $$
  select 'evento', event, slug, count(*) from public.analytics_events
    where created_at >= p_from and created_at < p_until and (p_slug is null or slug = p_slug)
    group by event,slug
  union all
  select 'avaliacao', rating, slug, count(*) from public.feedback
    where created_at >= p_from and created_at < p_until and (p_slug is null or slug = p_slug)
    group by rating,slug
$$;
revoke all on function public.central_report(timestamptz,timestamptz,text) from public;
grant execute on function public.central_report(timestamptz,timestamptz,text) to authenticated;

create type public.opportunity_status as enum ('identificada','em análise','planejada','em implementação','implementada','validada','arquivada');
create table public.improvement_opportunities (
  id bigint primary key generated always as identity,
  title text not null check (length(trim(title)) between 1 and 180),
  description text not null check (length(trim(description)) between 1 and 4000),
  slug text references public.contents,
  step int check (step between 1 and 100),
  source text not null check (source in ('feedback','busca','analise','revisao')),
  evidence text check (length(evidence) <= 4000),
  impact text check (length(impact) <= 1000),
  priority text not null check (priority in ('baixa','media','alta')),
  owner text check (length(owner) <= 180),
  due date,
  status public.opportunity_status not null default 'identificada',
  proposal text check (length(proposal) <= 4000),
  result text check (length(result) <= 4000),
  created_by uuid references auth.users on delete set null default auth.uid(),
  created_at timestamptz not null default now()
);
alter table public.improvement_opportunities enable row level security;
revoke all on public.improvement_opportunities from anon, authenticated;
grant select, insert, update on public.improvement_opportunities to authenticated;
create policy opportunities_read on public.improvement_opportunities for select to authenticated
  using (public.central_role_for_user() is not null);
create policy opportunities_write on public.improvement_opportunities for insert to authenticated
  with check (created_by = auth.uid() and public.central_role_for_user() in ('administrador','editor','revisor'));
create policy opportunities_update on public.improvement_opportunities for update to authenticated
  using (public.central_role_for_user() in ('administrador','editor','revisor'))
  with check (public.central_role_for_user() in ('administrador','editor','revisor'));

drop policy contents_staff on public.contents;
create policy contents_staff on public.contents for select to authenticated
  using (public.central_role_for_user() in ('administrador','editor','revisor'));

create function public.content_inventory()
returns table (slug text,kind text,status public.content_status,revision int,published_revision int,review_due date,titulo text)
language sql stable security definer set search_path = '' as $$
  select c.slug,c.kind,c.status,c.revision,c.published_revision,c.review_due,c.draft->>'titulo'
  from public.contents c where public.central_role_for_user() is not null order by c.slug
$$;
revoke all on function public.content_inventory() from public;
grant execute on function public.content_inventory() to authenticated;
