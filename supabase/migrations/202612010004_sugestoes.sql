create table public.suggestions (
  id bigint generated always as identity primary key,
  topic text not null check (topic in ('nova-jornada','correcao','melhoria','outro')),
  message text not null check (length(message) between 10 and 500),
  created_at timestamptz not null default now()
);
create index suggestions_recent on public.suggestions (created_at desc);

alter table public.suggestions enable row level security;
revoke all on public.suggestions from anon, authenticated;
grant select on public.suggestions to authenticated;
create policy suggestions_staff on public.suggestions for select to authenticated
  using (public.central_role_for_user() is not null);

create function public.submit_suggestion(p_requester text, p_topic text, p_message text)
returns boolean language plpgsql security definer set search_path = ''
as $$
declare count_after integer;
begin
  delete from public.feedback_limits where window_start < now() - interval '1 day';
  insert into public.feedback_limits as limits(requester) values (p_requester)
  on conflict(requester) do update set
    submission_count = case when limits.window_start < now() - interval '1 hour' then 1 else limits.submission_count + 1 end,
    window_start = case when limits.window_start < now() - interval '1 hour' then now() else limits.window_start end
  returning submission_count into count_after;
  if count_after > 5 then return false; end if;
  insert into public.suggestions(topic, message) values (p_topic, p_message);
  return true;
end $$;
revoke all on function public.submit_suggestion(text,text,text) from public;
grant execute on function public.submit_suggestion(text,text,text) to service_role;
