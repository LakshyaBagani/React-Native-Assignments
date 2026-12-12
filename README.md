# CampusStore

CampusStore is a North Campus essentials catalog built with Expo, React Native and TypeScript. Every category, product, price and photo comes live from Supabase, so the campus shop can add a product or change a price without an app update. The app is a read-only catalogue: Home search previews the entered text, and each product’s **ADD** button opens a placeholder alert.

## Architecture

```mermaid
flowchart LR
    subgraph app["Expo app (Expo Router)"]
        home["Home<br/>(tabs)/index.tsx"]
        cat["Category screen<br/>category/[id].tsx"]
        client["utils/supabase.ts<br/>supabase-js, publishable key"]
    end
    subgraph supa["Supabase project"]
        api["Data API<br/>/rest/v1"]
        db[("PostgreSQL<br/>category 1 — n products")]
    end
    home --> client
    cat --> client
    client -- "HTTPS GET, apikey header" --> api
    api -- "role anon: GRANT SELECT, then RLS" --> db
```

- [utils/supabase.ts](utils/supabase.ts) creates one client from `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_KEY`. If either is missing, it exports `null` and a message, and each screen shows that message instead of crashing.
- **Home** requests `category` (`id, name, image`, ordered by id) once per mount and renders a card per row.
- **Category screen** reads the `id` route param and starts two independent requests together with `Promise.all`: the category with `.eq('id', id).maybeSingle()`, and its products with `.eq('category_id', id)`. The database does the filtering, so only that shelf's rows are downloaded.
- [src/utils/catalogue.ts](src/utils/catalogue.ts) normalizes every row: bigint ids become strings (route params and list keys are strings) and `price` becomes a number. Images are the HTTPS URLs stored in the database, loaded with `{ uri }`.
- No catalogue data ships in the app. The `src/data` arrays and bundled product photos were deleted in Assignment 10.

## Run the app

Use Node.js 22.13 or newer on the Node 22 line, and set up the database first (see [Set up the database](#set-up-the-database)).

```sh
npm ci
cp .env.example .env
```

Fill in `.env` with your project URL and **publishable** key (see [Keys](#keys)). The file is git-ignored, and [.env.example](.env.example) keeps the names with empty values.

```sh
EXPO_PUBLIC_SUPABASE_URL=https://<project-ref>.supabase.co
EXPO_PUBLIC_SUPABASE_KEY=sb_publishable_...
```

```sh
npx expo start
```

Open the project in Expo Go for SDK 58. Press `i` for the iOS simulator, `a` for Android, or `w` for a web preview. Expo copies `EXPO_PUBLIC_` values into the bundle when Metro starts. After changing `.env`, restart with `npx expo start --clear`. If either value is missing, Home and the category screen show a configuration error instead of crashing.

For a local Supabase stack, `npx supabase status` prints the URL (`http://127.0.0.1:54321`) and the publishable key. The iOS simulator can reach `127.0.0.1`. A phone running Expo Go cannot, so use a hosted project or the computer's LAN address there.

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
| [Assignment 10](https://github.com/LakshyaBagani/React-Native-Assignments/tree/assignment-10) | Moved products to Supabase. The category screen fetches its category and products in parallel with `eq`, `maybeSingle` and `Promise.all`, separates loading, error, not-found and empty states, and pads odd grids with a layout-only cell. Local catalogue data and bundled photos are removed. | [Live products](submissions/assignment-10/catalogue.png) · [Empty, not found and error](submissions/assignment-10/states.png) | [Video](submissions/assignment-10/demo.mp4) |

Week 3 test output is saved as text next to each milestone's screenshots, for example [schema-checks.txt](submissions/assignment-6/schema-checks.txt).

## Screenshots

<img src="submissions/assignment-9/home.png" alt="Home with five live categories from Supabase" width="230"> <img src="submissions/assignment-10/catalogue.png" alt="Room essentials with three live products; the third card stays half width" width="230">

<img src="submissions/assignment-10/states.png" alt="A valid empty category, Category not found, and a failed request with Try again" width="700">

## Catalogue database

The catalogue lives in Supabase, a hosted PostgreSQL service. [schema.sql](database/schema.sql) creates two tables in the `public` schema.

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

## Navigation and screen states

- The root Stack opens the Home and Explore tabs. The tabs use native navigation on iOS and Android and Expo Router tabs on web.
- Tapping a Home category pushes `/category/[id]` with the category's string id. The Stack header's Back action returns to Home, with its search text and scroll position intact.
- The category screen renders an inner component keyed by the route id. A new id remounts it, so the previous category's products never show under the next title. The effect depends on `[routeId, attempt]`: it fetches again when the id changes or **Try again** is pressed.
- Each fetch sets `active = false` in its cleanup. A response that arrives after the screen closed or after a newer request is ignored.
- A route id that isn't a positive whole number, such as `abc`, can't match a row, so it shows “Category not found” without a request.

| State | When | Screen |
| --- | --- | --- |
| Loading | Requests in flight | Spinner and “Loading products…” |
| Request failed | Network error, or the API returns an error | “Couldn’t load this category”, the error text and **Try again** |
| Not found | The id is not a positive whole number, or `maybeSingle` returns `null` | “Category not found” and **Back to Home** |
| Empty | The category exists with no products | Title, “0 items” and “No products yet” |
| Ready | Category and products loaded | Title, real item count and the two-column grid |

The grid is a two-column `FlatList` keyed by product id. Both cells in a row use `flex: 1`. When the count is odd, one layout-only cell (key `layout-cell`, `product: null`) fills the last row, so the final card keeps its width. That cell is hidden from screen readers. It is never stored in the database or counted in the item total.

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
      [id].tsx       Category: live products
  components/
    app-tabs.tsx
    app-tabs.web.tsx
    CategoryCard.tsx
    ProductCard.tsx
    StatusMessage.tsx  loading, error, empty and not-found card
  constants/
    theme.ts
  types/
    category.ts
    product.ts
  utils/
    alert.ts         ADD placeholder alert (native)
    alert.web.ts
    catalogue.ts     row normalizers, id check, price format
supabase/            local Supabase CLI project
assets/campusstore/  app icon and photo credits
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

// src/types/product.ts
type Product = {
  id: string;
  name: string;
  image: string;
  category_id: string;
  quantity: string;
  price: number;
};
```

The field names match the database columns, including `category_id`. Ids are strings in the app because route params and list keys are strings, and `price` is a number so it can be compared and formatted. `ProductCard` shows it as `₹49`, or `₹12.50` when there are paise. [Photography credits](assets/campusstore/credits.md)

## Test scenarios

| Scenario | Expected result |
| --- | --- |
| Launch with a working `.env`. | “Loading categories…”, then the five categories from Supabase. |
| Type `  notes  ` on Home, then tap Clear. | `Searching for: notes` appears under the field. Clear empties it. |
| Open each category. | Only its own products, in id order. Counts are 5, 3, 3, 2 and 3. |
| Open Stationery or Room essentials (odd counts). | The last card keeps half width. The count shows 5 or 3, not 6 or 4. |
| Tap **ADD** on Grid Notebook. | An alert titled “Grid Notebook” says “Cart is coming soon.” Nothing is written. |
| Go Back, open another category, then switch tabs. | Each category shows its own products. Home keeps its search text. |
| Insert a product into Stationery in the Table Editor, then reopen Stationery. | The new product is last, and the count goes up by one. No source file changes. |
| Change a product's price or name, then reopen its category. | The card shows the new value. |
| Add a category with no products, relaunch, and open it. | “0 items” and “No products yet.” Delete the test category afterwards. |
| Open `/category/999999`. | “Category not found” and **Back to Home**. |
| Open `/category/abc`. | “Category not found”, with no request sent. |
| Revoke `SELECT` on `products` from `anon`, or stop the API, then open a category. | “Couldn’t load this category” and **Try again**. Re-run `permissions.sql`, and Try again loads the shelf. |
| Start Metro without `.env`. | “Supabase is not configured…” on Home and category screens, with no crash. |

[Assignment 10 test evidence](submissions/assignment-10/test-evidence.txt) has the screen text of every run next to the matching database rows. Each earlier milestone has its own evidence file in `submissions/`.

## Known limitations

- **Images depend on the network.** Product and category photos are HTTPS links to Wikimedia Commons. Offline, or if a link breaks or the host refuses the request, the card keeps its lime placeholder; the name, price and **ADD** still work. The schema checks that a link starts with `https://`, not that it loads.
- **Data loads when a screen opens.** A change in Supabase appears after reopening the category, or after relaunching for Home. There is no pull-to-refresh or realtime subscription.
- **Hidden products disappear.** The read policy returns only `is_available = true`, so a hidden product is missing from its category and its count.
- **Local stack addresses.** `127.0.0.1` works in the simulator, not on a physical phone.

## Viva practice

### Weeks 1–2

- Explain how `value` and `onChangeText` connect the search field to `useState`.
- Follow the typed `onAdd` callback from a product card to the alert.
- Explain how `[id].tsx` uses `id` to open different categories.
- Explain what `renderItem` receives and what `keyExtractor` returns.

### Week 3 answers (30 words or fewer)

1. **Hosted database vs bundled arrays?** Bundled arrays change only with an app release. A hosted database is edited once and every app sees it on its next load, while keys and constraints keep data valid.
2. **Supabase vs PostgreSQL?** PostgreSQL is the database engine: tables, SQL, constraints. Supabase is a platform that hosts PostgreSQL and adds the Data API, API keys, authentication and the Studio dashboard.
3. **How do primary and foreign keys protect products?** The primary key gives every row one unique id. The foreign key makes `products.category_id` match an existing category, and RESTRICT blocks deleting a category that still has products.
4. **Why numeric price and text quantity?** Price is numeric so it sorts, compares and adds exactly, with no ₹ symbol or rounding errors. Quantity is descriptive pack text like “160 ruled pages”, never used in maths.
5. **Grant vs RLS policy?** A grant decides which operations a role may attempt on a table, like SELECT. An RLS policy then decides which rows that allowed operation can see or change.
6. **Why may the publishable key ship in the app?** It only identifies the project and runs requests as `anon`. Anyone can extract it, so it can do only what our grants and policies allow: read the catalogue.
7. **Why test with the guest key, not the secret key?** The app ships with the guest key, so tests must see what students see. A secret key bypasses RLS, so writes would succeed and hide security mistakes.
8. **Why doesn't a SQL Editor query prove API access?** The SQL Editor runs as the privileged `postgres` role, which bypasses RLS and anon's grants. Only a request with the publishable key shows what clients can do.
9. **What does the `useEffect` dependency array control?** It controls when the effect runs again. Our category effect lists `[routeId, attempt]`, so it refetches when the route id changes or Try again is pressed, and cleans up first.
10. **`eq` and `maybeSingle` vs `filter` and `find`?** `filter` and `find` search an array already in the app. `eq` makes the database filter before sending, and `maybeSingle` returns one row or `null` when none matches.
11. **Why normalize numeric ids before navigation?** Route params are always strings, but the database returns numeric ids. Converting once with `String()` keeps keys, comparisons and URLs consistent, so `'21'` never fails to match `21`.
12. **How does `Promise.all` help?** The two queries don't depend on each other, so `Promise.all` sends both at once. The screen waits for one combined result instead of two sequential round trips.
13. **Why separate loading, error, empty and not-found?** Each needs a different message and action: wait, retry, the shelf is empty, or go home. Merging them would show “No products” during a network failure, misleading students.
14. **Why is the empty grid cell UI-only?** It only keeps an odd last card at half width. It is not a product, so it stays out of the database, the item count and ADD.
15. **Does ADD write to the database?** No. ADD only shows a product-specific alert, “Cart is coming soon.” The app has SELECT-only access, so any write would be refused with `42501` anyway.

Briefs and rubrics: [Weeks 1–2](assignments/1.md) · [Week 3](https://github.com/mrinal1224/React-Native-2028/blob/main/assignments/2.md)
