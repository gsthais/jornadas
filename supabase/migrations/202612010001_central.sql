create type public.central_role as enum ('administrador','editor','revisor','gerencial');
create type public.content_status as enum ('rascunho','revisao','publicado','arquivado');
create table public.profiles (
  id uuid primary key references auth.users on delete cascade,
  role public.central_role not null
);
create function public.central_role_for_user() returns public.central_role
language sql stable security definer set search_path = ''
as $$ select role from public.profiles where id = auth.uid() $$;
revoke all on function public.central_role_for_user() from public;
grant execute on function public.central_role_for_user() to authenticated;
alter table public.profiles enable row level security;
create policy profiles_read on public.profiles for select to authenticated
  using (id = auth.uid() or public.central_role_for_user() = 'administrador');

create table public.contents (
  slug text primary key check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and length(slug) <= 100),
  kind text not null check (kind in ('jornada','carta')),
  status public.content_status not null default 'rascunho',
  revision integer not null default 1 check (revision > 0),
  draft jsonb not null check (jsonb_typeof(draft) = 'object'),
  published jsonb check (jsonb_typeof(published) = 'object'),
  published_revision integer,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users on delete set null,
  review_due date,
  check ((published is null) = (published_revision is null))
);
create index contents_review on public.contents (review_due) where review_due is not null;
create table public.content_versions (
  slug text references public.contents on delete restrict,
  revision integer,
  kind text not null,
  status public.content_status not null,
  snapshot jsonb not null,
  description text not null,
  author uuid references auth.users on delete set null,
  created_at timestamptz not null default now(),
  primary key (slug,revision)
);
alter table public.contents enable row level security;
alter table public.content_versions enable row level security;
create policy contents_staff on public.contents for select to authenticated using (public.central_role_for_user() is not null);
create policy versions_staff on public.content_versions for select to authenticated
  using (public.central_role_for_user() in ('administrador','editor','revisor'));
revoke all on public.contents, public.content_versions, public.profiles from anon, authenticated;
grant select on public.contents, public.content_versions, public.profiles to authenticated;
grant update(role) on public.profiles to authenticated;
create policy profiles_change on public.profiles for update to authenticated
  using (public.central_role_for_user() = 'administrador' and id <> auth.uid())
  with check (public.central_role_for_user() = 'administrador' and id <> auth.uid());

create function public.public_contents() returns table (slug text, kind text, data jsonb)
language sql stable security definer set search_path = ''
as $$ select c.slug, c.kind, c.published from public.contents c where c.published is not null $$;
revoke all on function public.public_contents() from public;
grant execute on function public.public_contents() to anon, authenticated;

create function public.save_content(
  p_slug text, p_kind text, p_expected integer, p_status public.content_status,
  p_data jsonb, p_description text, p_review_due date
) returns integer language plpgsql security definer set search_path = ''
as $$
declare
  actor_role public.central_role := public.central_role_for_user();
  next_revision integer;
begin
  if actor_role is null or actor_role = 'gerencial' then raise insufficient_privilege; end if;
  if p_status in ('publicado','arquivado') and actor_role = 'editor' then raise insufficient_privilege; end if;
  if length(trim(p_description)) not between 1 and 500 then raise check_violation; end if;
  if jsonb_typeof(p_data) is distinct from 'object'
     or coalesce(length(trim(p_data->>'titulo')), 0) not between 1 and 180
     or coalesce(length(trim(p_data->>'descricao')), 0) not between 1 and 2000
     or p_kind not in ('jornada','carta') then raise check_violation; end if;
  if p_expected = 0 then
    insert into public.contents(slug,kind,status,draft,published,published_revision,updated_by,review_due)
    values (p_slug,p_kind,p_status,p_data,case when p_status = 'publicado' then p_data end,
      case when p_status = 'publicado' then 1 end,auth.uid(),p_review_due)
    returning revision into next_revision;
  else
    update public.contents c set
      status = p_status, draft = p_data, revision = c.revision + 1, updated_at = now(),
      updated_by = auth.uid(), review_due = p_review_due,
      published = case when p_status = 'publicado' then p_data
        when p_status = 'arquivado' or (p_status = 'rascunho' and actor_role <> 'editor') then null else c.published end,
      published_revision = case when p_status = 'publicado' then c.revision + 1
        when p_status = 'arquivado' or (p_status = 'rascunho' and actor_role <> 'editor') then null else c.published_revision end
    where c.slug = p_slug and c.revision = p_expected and c.kind = p_kind
    returning revision into next_revision;
    if not found then raise serialization_failure using message = 'Revisão desatualizada'; end if;
  end if;
  insert into public.content_versions values
    (p_slug,next_revision,p_kind,p_status,p_data,p_description,auth.uid(),now());
  return next_revision;
end $$;
revoke all on function public.save_content(text,text,integer,public.content_status,jsonb,text,date) from public;
grant execute on function public.save_content(text,text,integer,public.content_status,jsonb,text,date) to authenticated;

create table public.feedback (
  id bigint generated always as identity primary key,
  slug text not null references public.contents,
  rating text not null check (rating in ('sim','parcialmente','nao')),
  reason text check (reason in ('clareza','etapa','link','atualizacao','localizacao','outro')),
  step integer check (step between 1 and 100),
  comment text check (length(comment) <= 500),
  created_at timestamptz not null default now()
);
create index feedback_period on public.feedback (created_at desc, slug);
create table public.feedback_limits (
  requester text primary key,
  window_start timestamptz not null default now(),
  submission_count integer not null default 1
);
alter table public.feedback_limits enable row level security;
alter table public.feedback enable row level security;
revoke all on public.feedback_limits, public.feedback from anon, authenticated;
grant select on public.feedback to authenticated;
create policy feedback_staff on public.feedback for select to authenticated
  using (public.central_role_for_user() is not null);

create function public.submit_feedback(
  p_requester text, p_slug text, p_rating text, p_reason text, p_step integer, p_comment text
) returns boolean language plpgsql security definer set search_path = ''
as $$
declare count_after integer;
begin
  if not exists(select 1 from public.contents where slug = p_slug and kind = 'jornada' and published is not null)
    then return false; end if;
  delete from public.feedback_limits where window_start < now() - interval '1 day';
  insert into public.feedback_limits as limits(requester) values (p_requester)
  on conflict(requester) do update set
    submission_count = case when limits.window_start < now() - interval '1 hour' then 1 else limits.submission_count + 1 end,
    window_start = case when limits.window_start < now() - interval '1 hour' then now() else limits.window_start end
  returning submission_count into count_after;
  if count_after > 5 then return false; end if;
  insert into public.feedback(slug,rating,reason,step,comment)
    values (p_slug,p_rating,p_reason,p_step,p_comment);
  return true;
end $$;
revoke all on function public.submit_feedback(text,text,text,text,integer,text) from public;
grant execute on function public.submit_feedback(text,text,text,text,integer,text) to service_role;
