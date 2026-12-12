-- CampusStore Data API permissions (Assignment 8)
--
-- Makes the catalogue publicly readable and nothing else. Run after
-- schema.sql. It can be run again: grants are reset first, and each policy
-- is dropped by name before it is created, so no duplicate policies build up.
--
-- Three separate layers decide what a client can do:
--   1. Exposure: the public schema is served by the Data API, and a table is
--      reachable only if the client's role holds a privilege on it.
--   2. Privileges (GRANT): which operations a role may attempt at all.
--      anon and authenticated get SELECT only, so INSERT, UPDATE and DELETE
--      fail with "permission denied" before any row is considered.
--   3. Row Level Security policies: which rows a permitted SELECT returns.

begin;

-- Start from no privileges for the client roles, then grant read access.
revoke all privileges on table public.category, public.products
  from public, anon, authenticated;

grant usage on schema public to anon, authenticated;
grant select on table public.category, public.products to anon, authenticated;

-- RLS stays on. Without a policy, a granted SELECT still returns no rows.
alter table public.category enable row level security;
alter table public.products enable row level security;

drop policy if exists "Public can read categories" on public.category;
create policy "Public can read categories"
  on public.category
  for select
  to anon, authenticated
  using (true);

-- Hidden products (is_available = false) disappear from public reads
-- without being deleted.
drop policy if exists "Public can read available products" on public.products;
create policy "Public can read available products"
  on public.products
  for select
  to anon, authenticated
  using (is_available);

-- No INSERT, UPDATE or DELETE policies exist for client roles. Catalogue
-- changes are made in the dashboard or SQL Editor, which run as a
-- privileged role.

commit;
