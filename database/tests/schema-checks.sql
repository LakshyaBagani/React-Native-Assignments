-- Controlled constraint test for the CampusStore schema (Assignment 6)
--
-- Safe to run in the SQL Editor or psql at any time. Every test row is
-- written inside one transaction that ends in ROLLBACK, so no catalogue
-- data is changed. Identity values used by the test are not reused, which
-- is one reason the app never assumes sequential IDs.
--
-- Each check records PASS or FAIL in a temporary table, and the final
-- SELECT shows the results.

begin;

create temporary table schema_check (
  step integer generated always as identity,
  check_name text not null,
  outcome text not null,
  detail text
) on commit drop;

-- The results table is temporary and private to this session. RLS is enabled
-- anyway so the SQL Editor's "table without RLS" warning does not interrupt.
alter table schema_check enable row level security;

-- 1. Generated IDs: insert without an id and read the ids back.
do $$
declare
  test_category_id bigint;
  test_product_id bigint;
begin
  insert into public.category (name, image)
  values ('Schema check shelf', 'https://example.com/shelf.png')
  returning id into test_category_id;

  insert into public.products (name, category_id, quantity, price, image)
  values ('Schema check item', test_category_id, '1 unit', 10, 'https://example.com/item.png')
  returning id into test_product_id;

  insert into schema_check (check_name, outcome, detail)
  values ('new rows receive generated ids', 'PASS',
          format('category id %s, product id %s', test_category_id, test_product_id));
end $$;

-- 2. Primary keys are unique.
do $$
declare
  existing_id bigint;
begin
  select id into existing_id from public.category where name = 'Schema check shelf';
  insert into public.category (id, name, image)
  values (existing_id, 'Duplicate id shelf', 'https://example.com/dup.png');
  insert into schema_check (check_name, outcome, detail)
  values ('duplicate category id rejected', 'FAIL', 'duplicate id was accepted');
exception when unique_violation then
  insert into schema_check (check_name, outcome, detail)
  values ('duplicate category id rejected', 'PASS', sqlerrm);
end $$;

-- 3. Category names are unique.
do $$
begin
  insert into public.category (name, image)
  values ('Schema check shelf', 'https://example.com/again.png');
  insert into schema_check (check_name, outcome, detail)
  values ('duplicate category name rejected', 'FAIL', 'duplicate name was accepted');
exception when unique_violation then
  insert into schema_check (check_name, outcome, detail)
  values ('duplicate category name rejected', 'PASS', sqlerrm);
end $$;

-- 4. Required fields cannot be null.
do $$
begin
  insert into public.category (name, image) values ('Imageless shelf', null);
  insert into schema_check (check_name, outcome, detail)
  values ('category image is required', 'FAIL', 'null image was accepted');
exception when not_null_violation then
  insert into schema_check (check_name, outcome, detail)
  values ('category image is required', 'PASS', sqlerrm);
end $$;

do $$
begin
  insert into public.products (name, category_id, quantity, price, image)
  select 'Priceless item', id, '1 unit', null, 'https://example.com/item.png'
  from public.category where name = 'Schema check shelf';
  insert into schema_check (check_name, outcome, detail)
  values ('product price is required', 'FAIL', 'null price was accepted');
exception when not_null_violation then
  insert into schema_check (check_name, outcome, detail)
  values ('product price is required', 'PASS', sqlerrm);
end $$;

do $$
begin
  insert into public.products (name, category_id, quantity, price, image)
  values ('Orphan item', null, '1 unit', 10, 'https://example.com/item.png');
  insert into schema_check (check_name, outcome, detail)
  values ('product category_id is required', 'FAIL', 'null category_id was accepted');
exception when not_null_violation then
  insert into schema_check (check_name, outcome, detail)
  values ('product category_id is required', 'PASS', sqlerrm);
end $$;

-- 5. A negative price is rejected.
do $$
begin
  insert into public.products (name, category_id, quantity, price, image)
  select 'Negative price item', id, '1 unit', -1, 'https://example.com/item.png'
  from public.category where name = 'Schema check shelf';
  insert into schema_check (check_name, outcome, detail)
  values ('negative price rejected', 'FAIL', 'price -1 was accepted');
exception when check_violation then
  insert into schema_check (check_name, outcome, detail)
  values ('negative price rejected', 'PASS', sqlerrm);
end $$;

-- 6. A product cannot reference a category that does not exist.
do $$
declare
  missing_id bigint;
begin
  select coalesce(max(id), 0) + 1000000 into missing_id from public.category;
  insert into public.products (name, category_id, quantity, price, image)
  values ('Orphan item', missing_id, '1 unit', 10, 'https://example.com/item.png');
  insert into schema_check (check_name, outcome, detail)
  values ('invalid category reference rejected', 'FAIL', 'orphan product was accepted');
exception when foreign_key_violation then
  insert into schema_check (check_name, outcome, detail)
  values ('invalid category reference rejected', 'PASS', sqlerrm);
end $$;

-- 7. A category with products cannot be deleted.
do $$
begin
  delete from public.category where name = 'Schema check shelf';
  insert into schema_check (check_name, outcome, detail)
  values ('referenced category delete blocked', 'FAIL', 'category with products was deleted');
exception when foreign_key_violation then
  insert into schema_check (check_name, outcome, detail)
  values ('referenced category delete blocked', 'PASS', sqlerrm);
end $$;

-- 8. Image URLs must use HTTPS.
do $$
begin
  insert into public.category (name, image) values ('Plain HTTP shelf', 'http://example.com/shelf.png');
  insert into schema_check (check_name, outcome, detail)
  values ('non-HTTPS image rejected', 'FAIL', 'http URL was accepted');
exception when check_violation then
  insert into schema_check (check_name, outcome, detail)
  values ('non-HTTPS image rejected', 'PASS', sqlerrm);
end $$;

-- 9. Row Level Security is enabled on both tables.
insert into schema_check (check_name, outcome, detail)
select 'RLS enabled on ' || relname,
       case when relrowsecurity then 'PASS' else 'FAIL' end,
       'relrowsecurity = ' || relrowsecurity
from pg_class
where oid in ('public.category'::regclass, 'public.products'::regclass)
order by relname;

select step, check_name, outcome, detail from schema_check order by step;

rollback;
