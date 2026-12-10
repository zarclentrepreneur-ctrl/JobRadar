-- Préparation de schéma. À valider en environnement isolé avant toute migration.
begin;

create table public.jobradar_jobs (
  id bigint generated always as identity primary key,
  title text not null,
  company text not null,
  city text not null,
  contract text not null,
  mode text not null,
  field text not null,
  min integer check (min >= 0),
  max integer check (max >= min),
  experience text,
  skills text[] not null default '{}',
  mission text not null,
  published boolean not null default false,
  check ((min is null) = (max is null))
);
alter table public.jobradar_jobs enable row level security;
revoke all on public.jobradar_jobs from public, anon, authenticated;
grant select on public.jobradar_jobs to anon, authenticated;
create policy jobradar_jobs_read_published on public.jobradar_jobs
  for select to anon, authenticated using (published);
create index jobradar_jobs_published_idx on public.jobradar_jobs (id) where published;

create table public.jobradar_candidate_profiles (
  user_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  target_role text not null default '',
  target_city text not null default '',
  skills text[] not null default '{}'
);
alter table public.jobradar_candidate_profiles enable row level security;
revoke all on public.jobradar_candidate_profiles from public, anon, authenticated;
grant select, insert, update, delete on public.jobradar_candidate_profiles to authenticated;
create policy jobradar_candidate_profiles_owner on public.jobradar_candidate_profiles
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

commit;
