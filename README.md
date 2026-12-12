# CampusStore

CampusStore is a North Campus essentials catalog built with Expo, React Native and TypeScript. Home loads its categories live from Supabase, so the campus shop can add or rename a shelf without an app update. Home search previews the entered text, and each product’s **ADD** button opens a placeholder alert.

## Run the app

Use Node.js 22.13 or newer on the Node 22 line, and set up the database first (see [Set up the database](#set-up-the-database)).

```sh
npm ci
cp .env.example .env
```

Fill in `.env` with your project URL and **publishable** key (see [Keys](#keys)). The file is git-ignored.

```sh
EXPO_PUBLIC_SUPABASE_URL=https://<project-ref>.supabase.co
EXPO_PUBLIC_SUPABASE_KEY=sb_publishable_...
```

```sh
npx expo start
```

Open the project in Expo Go for SDK 58. Press `i` for the iOS simulator, `a` for Android, or `w` for a web preview. Expo copies `EXPO_PUBLIC_` values into the bundle when Metro starts. After changing `.env`, restart with `npx expo start --clear`. If either value is missing, Home shows a configuration error instead of crashing.

```sh
npx expo lint
npx tsc --noEmit
```

## Milestone submissions

Each tag points to the app, screenshots and demo for that assignment.

| Milestone | What changed | Screenshots | Demo |
| --- | --- | --- | --- |
| [Assignment 1](https://github.com/LakshyaBagani/React-Native-Assignments/tree/assignment-1) | Built the branded Home shell, safe-area layout and uncontrolled search field. | [Home](submissions/assignment-1/home.png) · [Search](submissions/assignment-1/search.png) | [Video](submissions/assignment-1/demo.mp4) |
| [Assignment 2](https://github.com/LakshyaBagani/React-Native-Assignments/tree/assignment-2) | Added controlled search, the clear button and five data-driven category cards with tap alerts. | [Home grid](submissions/assignment-2/home.png) · [Search preview](submissions/assignment-2/search.png) | [Video](submissions/assignment-2/demo.mp4) |
| [Assignment 3](https://github.com/LakshyaBagani/React-Native-Assignments/tree/assignment-3) | Added a root Stack and the dynamic category route with an invalid-ID screen. | [Category](submissions/assignment-3/category.png) · [Invalid ID](submissions/assignment-3/invalid.png) | [Video](submissions/assignment-3/demo.mp4) |
| [Assignment 4](https://github.com/LakshyaBagani/React-Native-Assignments/tree/assignment-4) | Added ten typed products, category filtering, reusable product cards and product-specific ADD alerts. | [Catalog](submissions/assignment-4/catalog.png) · [ADD alert](submissions/assignment-4/alert.png) | [Video](submissions/assignment-4/demo.mp4) |
| [Assignment 5](https://github.com/LakshyaBagani/React-Native-Assignments/tree/assignment-5) | Replaced the product ScrollView with a two-column FlatList, item count and empty state. | [Product grid](submissions/assignment-5/catalog.png) · [Empty shelf](submissions/assignment-5/empty.png) | [Video](submissions/assignment-5/demo.mp4) |
| [Assignment 6](https://github.com/LakshyaBagani/React-Native-Assignments/tree/assignment-6) | Added the Supabase schema: `category` and `products` with identity keys, a restricting foreign key, price and HTTPS checks, and RLS on both tables. The app still uses its local arrays. | [Schema](submissions/assignment-6/schema.png) · [Constraint test](submissions/assignment-6/constraints.png) | [Video](submissions/assignment-6/demo.mp4) |
| [Assignment 7](https://github.com/LakshyaBagani/React-Native-Assignments/tree/assignment-7) | Seeded 5 campus categories and 15 products by SQL, added Laundry Basket by hand in the Table Editor, and wrote the query exercises, including a one-row image update. | [Catalogue](submissions/assignment-7/catalogue.png) · [Per-category counts](submissions/assignment-7/queries.png) | [Video](submissions/assignment-7/demo.mp4) |
| [Assignment 8](https://github.com/LakshyaBagani/React-Native-Assignments/tree/assignment-8) | Made the catalogue read-only over the Data API: SELECT-only grants for `anon` and `authenticated` plus two read policies. A Postman collection checks reads and confirms guest writes are refused. | [Read policies](submissions/assignment-8/policies.png) · [Denied PATCH](submissions/assignment-8/postman.png) | [Video](submissions/assignment-8/demo.mp4) |
| [Assignment 9](https://github.com/LakshyaBagani/React-Native-Assignments/tree/assignment-9) | Connected Expo to Supabase with the publishable key. Home now fetches its categories, with loading, error, empty and missing-configuration states. | [Live categories](submissions/assignment-9/home.png) · [Config, error and empty states](submissions/assignment-9/states.png) | [Video](submissions/assignment-9/demo.mp4) |

Week 3 test output is saved as text next to each milestone's screenshots, for example [schema-checks.txt](submissions/assignment-6/schema-checks.txt).

## Screenshots

<img src="submissions/assignment-2/home.png" alt="CampusStore Home with category cards" width="230"> <img src="submissions/assignment-5/catalog.png" alt="Stationery showing four items in a two-column product grid" width="230">

## Catalogue database

The catalogue is moving to Supabase, a hosted PostgreSQL service. [schema.sql](database/schema.sql) creates two tables in the `public` schema.

```mermaid
erDiagram
    category ||--o{ products : "has many"
    category {
        bigint id PK "generated identity"
        text name "not null, unique"
        text image "not null, https only"
        timestamptz created_at "default now()"
    }
    products {
        bigint id PK "generated identity"
        bigint category_id FK "not null"
        text name "not null"
        text quantity "pack size, not null"
        numeric price "numeric(10,2), >= 0"
        text image "not null, https only"
        integer stock "default 0, >= 0"
        boolean is_available "default true"
        timestamptz created_at "default now()"
    }
```

One category has many products, and each product belongs to exactly one category. `products.category_id` is a foreign key to `category.id`, so a product can't point at a shelf that doesn't exist. `ON DELETE RESTRICT` blocks deleting a category while it still has products, and `ON UPDATE CASCADE` keeps references correct if a category's id changes. An index on `products.category_id` serves the per-category product query.

Price is `numeric(10,2)` with a `price >= 0` check, so it sorts and compares as a number and never stores a ₹ symbol. `quantity` is the pack size shown to students, such as “160 ruled pages”. It is separate from `stock`, the units on hand. Both tables have Row Level Security enabled. With RLS on and no policies, the app's public key can read nothing until read policies are added.

### Set up the database

1. Create a Supabase project. Keep the database password private.
2. In **Data API** settings, keep the Data API on and leave automatic exposure of new tables off.
3. Open the **SQL Editor** and run [database/schema.sql](database/schema.sql) once. It fails rather than creating the tables a second time.
4. Run [database/tests/schema-checks.sql](database/tests/schema-checks.sql). Every row should read PASS. The test rolls back, so it leaves no data behind.
5. Run [database/seed.sql](database/seed.sql). It adds 5 categories and 15 products and ends with a count per category. Running it again adds nothing.
6. In the **Table Editor**, open `products` and choose **Insert → Insert row**. Add the one product the seed leaves out:

   | Column | Value |
   | --- | --- |
   | name | Laundry Basket |
   | category_id | the `id` of Room essentials in your `category` table |
   | quantity | 45 L |
   | price | 299 |
   | image | `https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Clothes_in_green_laundry_basket.jpg/500px-Clothes_in_green_laundry_basket.jpg` |
   | stock | 10 |

7. Run [database/queries.sql](database/queries.sql) for the query exercises. Query 9 changes the Grid Notebook photo and nothing else.

### Seeded catalogue

| Category | Products | Items |
| --- | ---: | --- |
| Stationery | 5 | Lecture Notebook ₹129, Grid Notebook ₹149, Colour Pencil Set ₹89, Sticky Note Pad ₹49, Four-Colour Ballpoint Pen ₹45 |
| Study snacks | 3 | Roasted Almonds ₹79, Dark Chocolate Squares ₹65, Oat Granola Bar ₹35 |
| Study gear | 3 | Over-Ear Headphones ₹1299, Compact Wireless Mouse ₹499, Scientific Calculator ₹695 |
| Drinkware | 2 | Steel Water Bottle ₹479, Steel Travel Mug ₹599 |
| Room essentials | 3 | LED Desk Lamp ₹899, Cotton Bath Towel ₹349, Laundry Basket ₹299 (added by hand) |

Four categories have an odd number of products, which exercises the product grid's last row. The seed looks up each category's id by name, because generated ids are not guaranteed to be 1, 2, 3. In the local test project they are 21 to 25, because earlier test inserts used up lower values. Photos are Wikimedia Commons links, credited in [credits.md](assets/campusstore/credits.md).

### Query results

[query-results.txt](submissions/assignment-7/query-results.txt) holds the output of every query against the seeded data:

| Question | Result |
| --- | --- |
| Stationery products | 5 rows |
| Name contains “note”, any case | Grid Notebook, Lecture Notebook, Sticky Note Pad |
| Priced below ₹100, cheapest first | Oat Granola Bar ₹35, Four-Colour Ballpoint Pen ₹45, Sticky Note Pad ₹49, Dark Chocolate Squares ₹65, Roasted Almonds ₹79, Colour Pencil Set ₹89 |
| Products per category | 5, 3, 3, 2, 3. A temporary empty category shows 0 and is rolled back. |
| Products without a valid category | none |
| Grid Notebook image update | `UPDATE 1`, and only that row has the new URL |

## Data API security

Anyone may read the catalogue, but no client may change it.

### Keys

The app needs two values from the Supabase dashboard, both under **Connect** or **Project Settings → API Keys**:

- **Project URL**, such as `https://<project-ref>.supabase.co`. The Data API lives under `/rest/v1`.
- **Publishable key** (`sb_publishable_…`, or the legacy `anon` key). It identifies the project, not a person, and requests made with it run as the `anon` role.

The publishable key is designed to ship inside an app. Anyone can extract it from the bundle, so it grants nothing that the database doesn't already allow `anon`. The two private credentials never go in the client:

- The **database password** opens a direct Postgres connection as a privileged user. That bypasses the Data API, grants and RLS entirely.
- The **secret key** (`sb_secret_…`, or the legacy `service_role` key) maps to a role that bypasses RLS. Anyone who pulled it out of the app could rewrite prices or delete the catalogue.

### Three layers

[permissions.sql](database/permissions.sql) sets up each layer.

| Layer | Question it answers | CampusStore setting |
| --- | --- | --- |
| Exposure | Can the Data API reach this table? | The `public` schema is exposed. Automatic exposure of new tables is off, so a table is reachable only through explicit grants. |
| Privileges (`GRANT`) | Which operations may this role attempt? | `anon` and `authenticated` hold `SELECT` only on `category` and `products`. `INSERT`, `UPDATE` and `DELETE` fail with `42501 permission denied` before any row is checked. |
| Row policies (RLS) | Which rows does an allowed query see? | RLS is on for both tables. “Public can read categories” allows every category. “Public can read available products” allows only rows with `is_available = true`. There are no write policies. |

A grant without a policy returns no rows, and a policy without a grant is never reached. Studio labels these tables “custom Data API permissions” because clients can read but not write, which is the intent. The SQL Editor runs as a privileged role, so a query that works there proves nothing about client access. The client checks happen in [permission-checks.sql](database/tests/permission-checks.sql), which inspects the `anon` and `authenticated` privileges, and in Postman, which sends real requests with the publishable key.

### Postman checks

1. Run [database/permissions.sql](database/permissions.sql), then [database/tests/permission-checks.sql](database/tests/permission-checks.sql). Expect RLS on, two SELECT policies, and only `can_select` true.
2. Import [the collection](postman/CampusStore.postman_collection.json) and [the environment](postman/CampusStore.postman_environment.json) into Postman. Fill in `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` in your local copy only. The collection sends the key in the `apikey` header for every request.
3. Run the folders **1. Public reads** and **2. Guest writes are denied** in order.

| Request | Expected | Result |
| --- | --- | --- |
| `GET /rest/v1/category?select=id,name,image` | 200, 5 categories | 200 |
| `GET /rest/v1/products?select=…` | 200, every product | 200, 16 rows |
| `GET /rest/v1/products?category_id=eq.<Stationery id>` | 200, only Stationery | 200, 5 rows |
| `GET /rest/v1/products?price=lt.100&order=price.asc` | 200, cheapest first | 200, 6 rows from ₹35 |
| `PATCH /rest/v1/products?id=eq.<Sticky Note Pad id>` setting the same price | refused | 401, `42501` |
| `POST /rest/v1/products` | refused | 401, `42501` |
| `DELETE /rest/v1/products?id=eq.<Sticky Note Pad id>` | refused | 401, `42501` |
| `GET` the Sticky Note Pad again | price unchanged | 200, ₹49 |

All 24 assertions pass. The availability check hid Steel Travel Mug with `is_available = false`. Folder **3** then returned no rows, and after the product was restored it returned one. [postman-run.txt](submissions/assignment-8/postman-run.txt) holds the full run and redacted request/response pairs. Key values are replaced with `<redacted>` and no Postman file in the repository contains a key.

The same files run against a local Supabase stack. With Docker running, `npx supabase start` starts the project in [supabase/](supabase/), and `psql` can apply each file to the local database it prints.

## Navigation

- The root Stack opens the Home and Explore tabs. The tabs use native navigation on iOS and Android and Expo Router tabs on web.
- Home fetches categories with `supabase.from('category').select('id, name, image')` in a `useEffect` that runs once per mount. Numeric database ids become strings before they are stored, because route params are strings.
- Tapping a Home category pushes `/category/[id]` with that id. The screen calls `find` for the title and `filter` for the products.
- **Assignment 9 checkpoint:** the category screen still reads the local arrays in `src/data`. Their ids are set to the local test project's seeded ids, 21 to 25, so live Home cards open the matching shelf. A project with different ids shows “Category not found” until Assignment 10 replaces the local data with live queries.
- The category route uses the Stack header’s Back action to return to Home. An unknown ID also offers a **Back to Home** link.

## Source tree

```text
database/            schema, seed, queries, permissions and their tests
postman/             Data API collection and an empty environment
utils/
  supabase.ts        Supabase client from EXPO_PUBLIC_ variables
src/
  app/
    _layout.tsx
    (tabs)/
      _layout.tsx
      index.tsx      Home: live categories
      explore.tsx
    category/
      [id].tsx
  components/
    app-tabs.tsx
    app-tabs.web.tsx
    CategoryCard.tsx
    ProductCard.tsx
    StatusMessage.tsx  loading, error, empty and not-found card
  constants/
    theme.ts
  data/              temporary local products (removed in Assignment 10)
    catalog-images.ts
    categories.ts
    products.ts
  types/
    category.ts
  utils/
    alert.ts
    alert.web.ts
supabase/            local Supabase CLI project
assets/campusstore/
submissions/
.env.example
```

## TypeScript models

```ts
// src/types/category.ts
type Category = {
  id: string;
  name: string;
  image: string;
};

type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};
```

A category's `image` is now an HTTPS URL from the database, which `CategoryCard` loads with `{ uri }`. Each local `Product.categoryId` matches a seeded category id, and the product image strings still identify bundled photos in `catalog-images.ts` until Assignment 10. `ProductCard` adds the ₹ symbol when displaying the numeric price. [Photography credits](assets/campusstore/credits.md)

## Test scenarios

| Scenario | Expected result |
| --- | --- |
| Type `  notes  ` on Home. Then enter only spaces and tap Clear. | The first input shows `Searching for: notes` with the same five categories. Spaces hide the preview. Clear resets the field and removes its button. |
| Open Stationery, Study snacks, Study gear and Drinkware. | Their counts are 4, 2, 2 and 2. Each grid shows the matching products, two per row. |
| Tap **ADD** on the Grid Notebook. | The alert title is “Grid Notebook” and the message is “Cart is coming soon.” |
| Open Room essentials. | The category has a title, “0 items” and “No products yet.” |
| Open `/category/999` directly, for example in the web preview. | The screen reads “Category not found.” **Back to Home** opens the Home tab. |
| Back out of a category, then switch between Home and Explore. | The tabs are available on both tab screens. The search preview is still present on returning to Home. |
| Launch with a working `.env`. | “Loading categories…”, then the five categories from Supabase. |
| Rename a category in the Table Editor, then reload the app. | Home shows the new name with no code change. |
| Start Metro without `.env`. | “Supabase is not configured…” and no crash. |
| Point the URL at a server that isn't running. | “Couldn’t load categories”, the network error and **Try again**. |
| Return an empty category list, for example by dropping the read policy in a test project. | “No categories yet.” Re-run `permissions.sql` afterwards. |

[test-evidence.txt](submissions/assignment-9/test-evidence.txt) records the Assignment 9 runs.

To verify the empty case with a stocked category, temporarily change the filter in `src/app/category/[id].tsx` to `products.filter(() => false)`. Open Stationery and check for “0 items” and “No products yet,” then restore the original filter.

## Viva practice

- Explain how `value` and `onChangeText` connect the search field to `useState`.
- Follow the typed `onAdd` callback from a product card to the alert.
- Explain how `[id].tsx` uses `id` to open different categories.
- Explain what `renderItem` receives and what `keyExtractor` returns.

[Assignment brief and rubric](assignments/1.md)
