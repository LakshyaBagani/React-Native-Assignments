# CampusStore

CampusStore is a North Campus essentials catalog built with Expo, React Native and TypeScript. Browse four stocked categories and the Room essentials shelf. Home search previews the entered text, and each product’s **ADD** button opens a placeholder alert.

## Run the app

Use Node.js 22.13 or newer on the Node 22 line.

```sh
npm ci
npx expo start
```

Open the project in Expo Go for SDK 58. Press `i` for the iOS simulator, `a` for Android, or `w` for a web preview.

```sh
npx expo lint
npx tsc --noEmit
```

## Milestone submissions

Each tag points to the app, screenshots and demo for that assignment.

| Milestone | What changed | Screenshots | Demo |
| --- | --- | --- | --- |
| [Assignment 1](https://github.com/lakshyabagani-prog/campusstore-mobile/tree/assignment-1) | Built the branded Home shell, safe-area layout and uncontrolled search field. | [Home](submissions/assignment-1/home.png) · [Search](submissions/assignment-1/search.png) | [Video](submissions/assignment-1/demo.mp4) |
| [Assignment 2](https://github.com/lakshyabagani-prog/campusstore-mobile/tree/assignment-2) | Added controlled search, the clear button and five data-driven category cards with tap alerts. | [Home grid](submissions/assignment-2/home.png) · [Search preview](submissions/assignment-2/search.png) | [Video](submissions/assignment-2/demo.mp4) |
| [Assignment 3](https://github.com/lakshyabagani-prog/campusstore-mobile/tree/assignment-3) | Added a root Stack and the dynamic category route with an invalid-ID screen. | [Category](submissions/assignment-3/category.png) · [Invalid ID](submissions/assignment-3/invalid.png) | [Video](submissions/assignment-3/demo.mp4) |
| [Assignment 4](https://github.com/lakshyabagani-prog/campusstore-mobile/tree/assignment-4) | Added ten typed products, category filtering, reusable product cards and product-specific ADD alerts. | [Catalog](submissions/assignment-4/catalog.png) · [ADD alert](submissions/assignment-4/alert.png) | [Video](submissions/assignment-4/demo.mp4) |
| [Assignment 5](https://github.com/lakshyabagani-prog/campusstore-mobile/tree/assignment-5) | Replaced the product ScrollView with a two-column FlatList, item count and empty state. | [Product grid](submissions/assignment-5/catalog.png) · [Empty shelf](submissions/assignment-5/empty.png) | [Video](submissions/assignment-5/demo.mp4) |

## Screenshots

<img src="submissions/assignment-2/home.png" alt="CampusStore Home with category cards" width="230"> <img src="submissions/assignment-5/catalog.png" alt="Stationery showing four items in a two-column product grid" width="230">

## Navigation

- The root Stack opens the Home and Explore tabs. The tabs use native navigation on iOS and Android and Expo Router tabs on web.
- Tapping a Home category pushes `/category/[id]`. The screen calls `find` for the title and `filter` for the products.
- The category route uses the Stack header’s Back action to return to Home. An unknown ID also offers a **Back to Home** link.

## Source tree

```text
src/
  app/
    _layout.tsx
    (tabs)/
      _layout.tsx
      index.tsx
      explore.tsx
    category/
      [id].tsx
  components/
    app-tabs.tsx
    app-tabs.web.tsx
    CategoryCard.tsx
    ProductCard.tsx
  constants/
    theme.ts
  data/
    catalog-images.ts
    categories.ts
    products.ts
  utils/
    alert.ts
    alert.web.ts
assets/campusstore/
submissions/
```

## TypeScript models

```ts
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

Each `Product.categoryId` matches a `Category.id`. The image strings identify bundled photos in `catalog-images.ts`. `ProductCard` adds the ₹ symbol when displaying the numeric price. [Photography credits](assets/campusstore/credits.md)

## Test scenarios

| Scenario | Expected result |
| --- | --- |
| Type `  notes  ` on Home. Then enter only spaces and tap Clear. | The first input shows `Searching for: notes` with the same five categories. Spaces hide the preview. Clear resets the field and removes its button. |
| Open Stationery, Study snacks, Study gear and Drinkware. | Their counts are 4, 2, 2 and 2. Each grid shows the matching products, two per row. |
| Tap **ADD** on the Grid Notebook. | The alert title is “Grid Notebook” and the message is “Cart is coming soon.” |
| Open Room essentials. | The category has a title, “0 items” and “No products yet.” |
| Open `/category/999` directly, for example in the web preview. | The screen reads “Category not found.” **Back to Home** opens the Home tab. |
| Back out of a category, then switch between Home and Explore. | The tabs are available on both tab screens. The search preview is still present on returning to Home. |

To verify the empty case with a stocked category, temporarily change the filter in `src/app/category/[id].tsx` to `products.filter(() => false)`. Open Stationery and check for “0 items” and “No products yet,” then restore the original filter.

## Viva practice

- Explain how `value` and `onChangeText` connect the search field to `useState`.
- Follow the typed `onAdd` callback from a product card to the alert.
- Explain how `[id].tsx` uses `id` to open different categories.
- Explain what `renderItem` receives and what `keyExtractor` returns.

[Assignment brief and rubric](assignments/1.md)
