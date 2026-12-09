-- NANA OWEN site: initial Supabase schema
-- Apply this migration in Supabase SQL Editor.
-- Admin membership is managed manually by the project owner; never expose service_role keys.

create table if not exists public.citations (
  id text primary key,
  quote text not null check (length(trim(quote)) > 0),
  author text not null default 'NANA OWEN',
  source text not null default '',
  category text not null,
  date date not null default current_date,
  image text not null default '',
  image_alt text not null default '',
  featured boolean not null default false,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists citations_published_date_idx
  on public.citations (published, date desc);

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.citations enable row level security;
alter table public.admin_users enable row level security;

grant select on public.citations to anon, authenticated;
grant insert, update, delete on public.citations to authenticated;
grant select on public.admin_users to authenticated;

drop policy if exists "Public read published citations" on public.citations;
create policy "Public read published citations"
  on public.citations for select
  to anon, authenticated
  using (
    published = true
    or exists (
      select 1 from public.admin_users
      where admin_users.user_id = (select auth.uid())
    )
  );

drop policy if exists "Only listed admins insert citations" on public.citations;
create policy "Only listed admins insert citations"
  on public.citations for insert
  to authenticated
  with check (
    exists (
      select 1 from public.admin_users
      where admin_users.user_id = (select auth.uid())
    )
  );

drop policy if exists "Only listed admins update citations" on public.citations;
create policy "Only listed admins update citations"
  on public.citations for update
  to authenticated
  using (
    exists (
      select 1 from public.admin_users
      where admin_users.user_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1 from public.admin_users
      where admin_users.user_id = (select auth.uid())
    )
  );

drop policy if exists "Only listed admins delete citations" on public.citations;
create policy "Only listed admins delete citations"
  on public.citations for delete
  to authenticated
  using (
    exists (
      select 1 from public.admin_users
      where admin_users.user_id = (select auth.uid())
    )
  );

drop policy if exists "Users can read their own admin membership" on public.admin_users;
create policy "Users can read their own admin membership"
  on public.admin_users for select
  to authenticated
  using (user_id = (select auth.uid()));
