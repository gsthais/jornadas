create table public.journey_comparisons (
  slug text primary key references public.contents on delete restrict,
  current_flow text not null check (length(trim(current_flow)) between 1 and 8000),
  proposed_flow text not null check (length(trim(proposed_flow)) between 1 and 8000),
  difficulties text not null default '' check (length(difficulties) <= 4000),
  eliminated text not null default '' check (length(eliminated) <= 4000),
  simplified text not null default '' check (length(simplified) <= 4000),
  automated text not null default '' check (length(automated) <= 4000),
  expected_benefits text not null default '' check (length(expected_benefits) <= 4000),
  measured_results text not null default '' check (length(measured_results) <= 4000),
  evidence text not null default '' check (length(evidence) <= 4000),
  public_record boolean not null default false,
  updated_by uuid references auth.users on delete set null,
  updated_at timestamptz not null default now()
);
alter table public.journey_comparisons enable row level security;
revoke all on public.journey_comparisons from anon, authenticated;
grant select on public.journey_comparisons to authenticated;
create policy comparisons_staff on public.journey_comparisons for select to authenticated
  using(public.central_role_for_user() is not null);

create function public.save_comparison(p_slug text, p_data jsonb, p_public boolean, p_previous timestamptz)
returns void language plpgsql security definer set search_path = '' as $$
declare role public.central_role := public.central_role_for_user();
begin
  if role is null or role = 'gerencial' then raise insufficient_privilege; end if;
  if role = 'editor' and (p_public or exists(select 1 from public.journey_comparisons where slug = p_slug and public_record))
    then raise insufficient_privilege; end if;
  if not exists(select 1 from public.contents where slug = p_slug and kind = 'jornada') then raise foreign_key_violation; end if;
  if p_previous is null then
    insert into public.journey_comparisons
      (slug,current_flow,proposed_flow,difficulties,eliminated,simplified,automated,expected_benefits,measured_results,evidence,public_record,updated_by)
    values(p_slug,p_data->>'current_flow',p_data->>'proposed_flow',p_data->>'difficulties',p_data->>'eliminated',
      p_data->>'simplified',p_data->>'automated',p_data->>'expected_benefits',p_data->>'measured_results',p_data->>'evidence',p_public,auth.uid());
  else
    update public.journey_comparisons set current_flow=p_data->>'current_flow',proposed_flow=p_data->>'proposed_flow',
      difficulties=p_data->>'difficulties',eliminated=p_data->>'eliminated',simplified=p_data->>'simplified',
      automated=p_data->>'automated',expected_benefits=p_data->>'expected_benefits',measured_results=p_data->>'measured_results',
      evidence=p_data->>'evidence',public_record=p_public,updated_by=auth.uid(),updated_at=now()
    where slug=p_slug and updated_at=p_previous;
    if not found then raise serialization_failure; end if;
  end if;
end $$;
revoke all on function public.save_comparison(text,jsonb,boolean,timestamptz) from public;
grant execute on function public.save_comparison(text,jsonb,boolean,timestamptz) to authenticated;

create function public.published_comparison(p_slug text)
returns table (current_flow text, proposed_flow text, difficulties text, eliminated text, simplified text, automated text, expected_benefits text, measured_results text)
language sql stable security definer set search_path = '' as $$
  select j.current_flow,j.proposed_flow,j.difficulties,j.eliminated,j.simplified,j.automated,j.expected_benefits,j.measured_results
    from public.journey_comparisons j join public.contents c using(slug)
    where j.slug=p_slug and j.public_record and c.published is not null
$$;
revoke all on function public.published_comparison(text) from public;
grant execute on function public.published_comparison(text) to anon,authenticated;
