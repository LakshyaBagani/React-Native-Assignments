-- CampusStore query exercises (Assignment 7)
--
-- Run after seed.sql and the manual Laundry Basket insert. Queries 1 to 8
-- only read. Query 9 updates one product's image, and running it again
-- changes nothing further. Query 10 adds a temporary empty shelf inside a
-- transaction that is rolled back.

-- 1a. All categories
select id, name, image, created_at
from public.category
order by id;

-- 1b. All products
select id, name, category_id, quantity, price, stock, is_available
from public.products
order by id;

-- 2. Products in one category, found by name rather than a guessed id
select p.id, p.name, p.quantity, p.price
from public.products as p
where p.category_id = (select c.id from public.category as c where c.name = 'Stationery')
order by p.name;

-- 3. Case-insensitive partial name search: "NOTE" finds notebooks and notes
select id, name, price
from public.products
where name ilike '%note%'
order by name;

-- 4a. Products priced below ₹100
select id, name, price
from public.products
where price < 100
order by price asc, name;

-- 4b. Every product sorted by ascending price
select id, name, price
from public.products
order by price asc, name;

-- 5. Products with their category names
select p.id, p.name as product, c.name as category, p.price
from public.products as p
join public.category as c on c.id = p.category_id
order by c.name, p.name;

-- 6. Products per category. LEFT JOIN keeps a category even with no products.
select c.id, c.name as category, count(p.id) as products
from public.category as c
left join public.products as p on p.category_id = c.id
group by c.id, c.name
order by c.id;

-- 7. Referential integrity: products whose category is missing (expect none)
select p.id, p.name, p.category_id
from public.products as p
left join public.category as c on c.id = p.category_id
where c.id is null;

-- 8. Image URLs before the update: the Grid Notebook row only
select p.id, p.name, p.image
from public.products as p
join public.category as c on c.id = p.category_id
where c.name = 'Stationery' and p.name = 'Grid Notebook';

-- 9. Targeted update. The WHERE clause names one product by its category and
-- name. If that ever matched more than one row the subquery would raise an
-- error instead of updating several products.
update public.products
set image = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Graph-ruled_composition_book%2C_4_squares_per_inch%2C_80_pages.jpg/500px-Graph-ruled_composition_book%2C_4_squares_per_inch%2C_80_pages.jpg'
where id = (
  select p.id
  from public.products as p
  join public.category as c on c.id = p.category_id
  where c.name = 'Stationery' and p.name = 'Grid Notebook'
)
returning id, name, image;

-- 9b. Verify: only the Grid Notebook uses the new photo
select p.id, p.name, p.image
from public.products as p
where p.image like '%Graph-ruled_composition_book%';

-- 10. LEFT JOIN with an empty category, without keeping test data
begin;

insert into public.category (name, image)
values ('Exam week kits', 'https://placehold.co/500x300/png?text=Exam+week+kits');

select c.name as category, count(p.id) as products
from public.category as c
left join public.products as p on p.category_id = c.id
group by c.id, c.name
order by c.id;

rollback;
