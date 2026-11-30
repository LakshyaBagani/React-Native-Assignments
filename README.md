# CampusStore

CampusStore is a mock campus-essentials catalog for North Campus. The assignment series builds one Expo and TypeScript app over five milestones.

## Run the app

Use Node.js 22.13 or newer on the Node 22 line.

```sh
npm ci
npx expo start
```

Open the app in Expo Go with SDK 58, or press `i` for an iOS simulator, `a` for Android, or `w` for web.

```sh
npx expo lint
npx tsc --noEmit
```

## Assignment 1

Home introduces CampusStore and North Campus, with an uncontrolled search field and a scrollable “Shop by Category” introduction. The existing Expo Router tabs provide the Home and Explore screens.

[Home screenshot](submissions/assignment-1/home.png) · [Search screenshot](submissions/assignment-1/search.png) · [Demo](submissions/assignment-1/demo.mp4)

## Assignment 2

Search now shows a trimmed preview and a clear button. Five reusable category cards come from the local `Category[]` catalog. Tapping a card shows its category name in an alert.

[Category grid screenshot](submissions/assignment-2/home.png) · [Search preview screenshot](submissions/assignment-2/search.png) · [Demo](submissions/assignment-2/demo.mp4)

[Photography credits](assets/campusstore/credits.md)

## Assignment 3

Home opens `/category/[id]` in the root Stack and keeps Home and Explore in tabs. The detail screen looks up the category by ID and gives unknown IDs a way back to Home.

[Category screenshot](submissions/assignment-3/category.png) · [Invalid category screenshot](submissions/assignment-3/invalid.png) · [Demo](submissions/assignment-3/demo.mp4)

## Assignment 4

Ten products belong to four stocked categories. The category screen filters products by `categoryId` and renders them in a ScrollView using reusable `ProductCard` components. **ADD** shows the product name and a cart-coming-soon alert.

[Product list screenshot](submissions/assignment-4/catalog.png) · [ADD alert screenshot](submissions/assignment-4/alert.png) · [Demo](submissions/assignment-4/demo.mp4)
