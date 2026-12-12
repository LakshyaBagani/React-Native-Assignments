-- Verify CampusStore Data API permissions (Assignment 8)
--
-- Read-only. The SQL Editor runs as a privileged role, so a SELECT working
-- here does not prove a client can read. These queries inspect what anon and
-- authenticated are actually allowed to do. Postman then tests the same
-- rules over HTTP with the publishable key.

-- 1. Row Level Security is on for both tables
select c.relname as table_name, c.relrowsecurity as rls_enabled
from pg_class as c
where c.oid in ('public.category'::regclass, 'public.products'::regclass)
order by 1;

-- 2. Policies: one SELECT policy per table, none for writes
select tablename, policyname, cmd, roles, qual as using_expression
from pg_policies
where schemaname = 'public' and tablename in ('category', 'products')
order by tablename, policyname;

-- 3. Privileges each client role holds on each table
select role_name, table_name,
  has_table_privilege(role_name, table_name, 'SELECT') as can_select,
  has_table_privilege(role_name, table_name, 'INSERT') as can_insert,
  has_table_privilege(role_name, table_name, 'UPDATE') as can_update,
  has_table_privilege(role_name, table_name, 'DELETE') as can_delete,
  has_table_privilege(role_name, table_name, 'TRUNCATE') as can_truncate
from (values ('anon'), ('authenticated')) as r (role_name)
cross join (values ('public.category'), ('public.products')) as t (table_name)
order by 1, 2;

-- 4. The same grants as listed by information_schema
select grantee, table_name, string_agg(privilege_type, ', ' order by privilege_type) as privileges
from information_schema.role_table_grants
where table_schema = 'public'
  and table_name in ('category', 'products')
  and grantee in ('anon', 'authenticated')
group by grantee, table_name
order by 1, 2;

-- 5. Rows anon can see, compared with all rows
select
  (select count(*) from public.products) as all_products,
  (select count(*) from public.products where is_available) as available_products;
