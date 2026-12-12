-- CampusStore seed data (Assignment 7)
--
-- Run after schema.sql. It is safe to run again: categories are skipped by
-- their unique name, and a product is skipped when its category already has
-- a product with the same name. Product rows look up their category id by
-- name, so nothing depends on ids being 1, 2, 3...
--
-- One more product, Laundry Basket in Room essentials, is not in this file.
-- It is added by hand in the Table Editor (see README) to practise a manual
-- insert without duplicating any row seeded here.
--
-- Photos are Wikimedia Commons thumbnails, credited in
-- assets/campusstore/credits.md. They illustrate the item rather than show
-- CampusStore's exact stock.

begin;

insert into public.category (name, image)
values
  ('Stationery',
   'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Colouring_pencils.jpg/500px-Colouring_pencils.jpg'),
  ('Study snacks',
   'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Bowl_of_Cashews_and_Almonds_%2848140118636%29.jpg/500px-Bowl_of_Cashews_and_Almonds_%2848140118636%29.jpg'),
  ('Study gear',
   'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Wireless_computer_keyboard_with_mouse_an_USB_receiver.jpg/500px-Wireless_computer_keyboard_with_mouse_an_USB_receiver.jpg'),
  ('Drinkware',
   'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Polar_Bottle%C2%AE_Insulated_Bottles.JPG/500px-Polar_Bottle%C2%AE_Insulated_Bottles.JPG'),
  ('Room essentials',
   'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Warsaw_Sunrise_%28Unsplash%29.jpg/500px-Warsaw_Sunrise_%28Unsplash%29.jpg')
on conflict (name) do nothing;

insert into public.products (name, category_id, quantity, price, image, stock)
select v.name, c.id, v.quantity, v.price, v.image, v.stock
from (
  values
    -- Stationery: 5 products (an odd count, for the grid's empty-cell test)
    ('Stationery', 'Lecture Notebook', '160 ruled pages', 129.00,
     'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Moleskine_Evernote_Smart_Notebook_and_pen_%288401944314%29.jpg/500px-Moleskine_Evernote_Smart_Notebook_and_pen_%288401944314%29.jpg', 60),
    -- queries.sql later replaces this photo with a closer match.
    ('Stationery', 'Grid Notebook', '120 graph pages', 149.00,
     'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Spiralblock-aufgeschlagen.jpg/500px-Spiralblock-aufgeschlagen.jpg', 40),
    ('Stationery', 'Colour Pencil Set', '6 pencils', 89.00,
     'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Colored_pencils_%281%29%2C_USSR_1979.jpg/500px-Colored_pencils_%281%29%2C_USSR_1979.jpg', 35),
    ('Stationery', 'Sticky Note Pad', '80 sheets', 49.00,
     'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Sticky_Notes_in_different_colors.jpg/500px-Sticky_Notes_in_different_colors.jpg', 120),
    ('Stationery', 'Four-Colour Ballpoint Pen', '1 pen', 45.00,
     'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Bic_4_couleurs.jpg/500px-Bic_4_couleurs.jpg', 90),

    -- Study snacks: 3 products
    ('Study snacks', 'Roasted Almonds', '45 g pouch', 79.00,
     'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Liat_Portal_for_Foodie_Disorder_-_Raw_almonds_in_a_bowl.jpg/500px-Liat_Portal_for_Foodie_Disorder_-_Raw_almonds_in_a_bowl.jpg', 50),
    ('Study snacks', 'Dark Chocolate Squares', '40 g pack', 65.00,
     'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Righteously_Raw_chocolate.jpg/500px-Righteously_Raw_chocolate.jpg', 45),
    ('Study snacks', 'Oat Granola Bar', '1 bar, 40 g', 35.00,
     'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Vegan_Granola_Bar_%283458591198%29.jpg/500px-Vegan_Granola_Bar_%283458591198%29.jpg', 80),

    -- Study gear: 3 products
    ('Study gear', 'Over-Ear Headphones', '1 pair', 1299.00,
     'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Bose_QuietComfort_25_Acoustic_Noise_Cancelling_Headphones_with_Carry_Case.jpg/500px-Bose_QuietComfort_25_Acoustic_Noise_Cancelling_Headphones_with_Carry_Case.jpg', 8),
    ('Study gear', 'Compact Wireless Mouse', '1 mouse', 499.00,
     'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/A_wireless_computer_mouse.jpg/500px-A_wireless_computer_mouse.jpg', 15),
    ('Study gear', 'Scientific Calculator', '1 calculator', 695.00,
     'https://upload.wikimedia.org/wikipedia/commons/8/81/Casio_fx-991MS_scientific_calculator_1aa.jpg', 20),

    -- Drinkware: 2 products
    ('Drinkware', 'Steel Water Bottle', '650 ml', 479.00,
     'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Stainless_Steel_Water_Bottle.jpg/500px-Stainless_Steel_Water_Bottle.jpg', 25),
    ('Drinkware', 'Steel Travel Mug', '350 ml', 599.00,
     'https://upload.wikimedia.org/wikipedia/commons/6/63/Coffeecup.jpg', 18),

    -- Room essentials: 2 products here, plus Laundry Basket added by hand
    ('Room essentials', 'LED Desk Lamp', '1 rechargeable lamp', 899.00,
     'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Battery_powered_LED_desk_lamp-7420.jpg/500px-Battery_powered_LED_desk_lamp-7420.jpg', 12),
    ('Room essentials', 'Cotton Bath Towel', '70 × 140 cm', 349.00,
     'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Towels-2822910_960_720.jpg/500px-Towels-2822910_960_720.jpg', 30)
) as v (category_name, name, quantity, price, image, stock)
join public.category as c on c.name = v.category_name
where not exists (
  select 1
  from public.products as p
  where p.category_id = c.id and p.name = v.name
);

commit;

-- Check the result. A fresh seed gives 5 categories and 15 products:
-- Stationery 5, Study snacks 3, Study gear 3, Drinkware 2, Room essentials 2.
select c.id, c.name, count(p.id) as products
from public.category as c
left join public.products as p on p.category_id = c.id
group by c.id, c.name
order by c.id;
