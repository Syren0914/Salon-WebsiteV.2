-- Simpler admin access: one list of allowed emails.
--
-- Anyone on this list who signs in with Google is an admin immediately.
-- No password to create, and no need to sign in first and then run SQL.
-- Existing admins in admin_users keep working exactly as before.
--
-- Safe to run more than once.

create table if not exists public.admin_emails (
  email text primary key check (email = lower(email))
);

-- No policies on purpose: the list can only be read or changed from the
-- Supabase dashboard / SQL editor, never from the website.
alter table public.admin_emails enable row level security;

-- True when the signed-in user is an admin.
--  * listed in admin_users (the original method), or
--  * signed in with Google using an email on admin_emails.
-- The Google requirement matters: Google verifies the address, so nobody can
-- become an admin by registering a password account under her email.
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select
    exists (
      select 1 from public.admin_users u where u.user_id = (select auth.uid())
    )
    or exists (
      select 1
      from public.admin_emails a
      where a.email = lower(coalesce((select auth.jwt()) ->> 'email', ''))
        and coalesce((select auth.jwt()) -> 'app_metadata' -> 'providers', '[]'::jsonb) ? 'google'
    );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

-- Point the menu policies at is_admin().
drop policy if exists "admins update categories" on public.service_categories;
drop policy if exists "admins update items" on public.service_items;
drop policy if exists "admins insert categories" on public.service_categories;
drop policy if exists "admins insert items" on public.service_items;
drop policy if exists "admins delete categories" on public.service_categories;
drop policy if exists "admins delete items" on public.service_items;

create policy "admins update categories" on public.service_categories
  for update using ((select public.is_admin()));
create policy "admins update items" on public.service_items
  for update using ((select public.is_admin()));
create policy "admins insert categories" on public.service_categories
  for insert with check ((select public.is_admin()));
create policy "admins insert items" on public.service_items
  for insert with check ((select public.is_admin()));
create policy "admins delete categories" on public.service_categories
  for delete using ((select public.is_admin()));
create policy "admins delete items" on public.service_items
  for delete using ((select public.is_admin()));

-- Add admins here (lowercase). Example:
-- insert into public.admin_emails (email) values
--   ('owner@example.com'),
--   ('developer@example.com')
-- on conflict do nothing;
