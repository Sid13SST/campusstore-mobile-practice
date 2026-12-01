# CampusStore (campusstore-mobile-practice)

CampusStore is a mobile campus-essentials browsing app for students: stationery,
hostel snacks, study gear, bottles and room essentials. It is a **browsing interface
only**: there is no login, backend, cart or checkout.

- **Stack:** Expo (SDK 58), React Native, TypeScript (TSX), Expo Router, `StyleSheet`
- **Data:** local mock arrays in `src/data/`
- **Scope:** Class 1 and Class 2 concepts only (no API, storage, Context or UI libraries)

For a step-by-step explanation of the code for a viva, see [WALKTHROUGH.md](WALKTHROUGH.md).

## Milestones

| Tag | Milestone | What it adds |
| --- | --- | --- |
| `assignment-1` | Static home shell | Header, search box, "Shop by Category" intro, safe area, ScrollView |
| `assignment-2` | Controlled search and category grid | `useState` search, Clear button, "Searching for" preview, `CategoryCard` grid |
| `assignment-3` | Category navigation with dynamic route | Root Stack + native tabs, `category/[id]`, `find`, "Category not found" |
| `assignment-4` | Typed products and reusable ProductCard | `Product` type, `filter` by `categoryId`, `ProductCard`, ADD alert |
| `assignment-5` | FlatList catalog with empty and invalid states | Two-column `FlatList`, header, empty state, distinct invalid view |

Each milestone builds on the previous one; all earlier features still work.

## How to run

```bash
npm install
```

```bash
npx expo start
```

Then press `a` for an Android emulator, `i` for an iOS simulator, or scan the QR code
with Expo Go on a phone.

Checks used before every milestone commit:

```bash
npx tsc --noEmit
```

```bash
npx expo export --platform android
```

## Navigation flow

```text
Root Stack (src/app/_layout.tsx)
├── (tabs)  — native bottom tabs, Stack header hidden
│   ├── Home     (src/app/(tabs)/index.tsx)
│   │     tap a CategoryCard
│   │     └── router.push({ pathname: '/category/[id]', params: { id } })
│   └── Explore  (src/app/(tabs)/explore.tsx)
└── category/[id]  (src/app/category/[id].tsx) — pushed on top of the tabs
      ├── valid id, has products  → 2-column FlatList of ProductCards
      ├── valid id, no products   → ListEmptyComponent ("No products in ... yet")
      └── unknown id (e.g. 999)   → "Category not found" view + Back to Home
```

The category screen opens in the root Stack, so it has a header with a back button
and no tab bar. Pressing back returns to Home with the tabs.

## Folder tree

```text
src/
  app/
    _layout.tsx            Root Stack
    (tabs)/
      _layout.tsx          Native tabs: Home, Explore
      index.tsx            Home: header, controlled search, category grid
      explore.tsx          Explore: static store guide
    category/
      [id].tsx             One dynamic screen for every category
  components/
    CategoryCard.tsx       Reusable category card (Pressable + Image + name)
    ProductCard.tsx        Reusable product card (image, name, size, ₹ price, ADD)
  data/
    categories.ts          Category type + 6 categories
    products.ts            Product type + 14 products
assets/images/             App icons and tab icons
docs/screenshots/          Screenshots used below
```

## TypeScript models

```ts
// src/data/categories.ts
export type Category = {
  id: string;
  name: string;
  image: string;
};

// src/data/products.ts
export type Product = {
  id: string;
  categoryId: string; // must equal a Category.id
  name: string;
  price: number;      // number in data, "₹" added in the UI
  quantity: string;   // pack size, e.g. "Pack of 5" or "500 ml"
  image: string;
};
```

Component props are typed too:

```ts
type CategoryCardProps = { category: Category; onPress: (category: Category) => void };
type ProductCardProps  = { product: Product;  onAdd: (product: Product) => void };
```

### Catalog

| Category ID | Name | Products |
| --- | --- | --- |
| `stationery` | Stationery | 3 |
| `snacks` | Hostel Snacks | 3 |
| `study-gear` | Study Gear | 3 |
| `bottles` | Bottles & Flasks | 2 |
| `room-essentials` | Room Essentials | 3 |
| `lab-gear` | Lab Gear | 0 (kept empty on purpose to test the empty state) |

14 products in total; every `categoryId` matches a real category `id`.

## Test scenarios

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the app | Home shows header (name, tagline, location), search box, "Shop by Category" and 6 cards |
| 2 | Scroll Home on a small phone | Content scrolls; text stays readable |
| 3 | Type `  gel pens  ` in search | "Clear" appears; preview shows "Searching for: gel pens" (trimmed); cards are not filtered |
| 4 | Type only spaces | "Clear" appears, but no preview (trimmed text is empty) |
| 5 | Tap "Clear" | Input empties; Clear button and preview disappear |
| 6 | Tap each category card | Opens `/category/<id>` with that category's name in the header |
| 7 | Open Stationery, Snacks, Study Gear, Bottles, Room Essentials | Only that category's products appear, two per row, with ₹ prices |
| 8 | Tap ADD on any product | Alert "Cart coming soon" naming that exact product and price; nothing else changes |
| 9 | Open Lab Gear | Header + "0 items available" + yellow "No products in Lab Gear yet" box |
| 10 | Open `/category/999` (deep link `campusstore://category/999`) | Different view: "404 / Category not found" + Back to Home; no crash |
| 11 | Press back from a category | Returns to Home; tabs visible; search text kept |
| 12 | Switch to Explore and back | Both tabs work; tab bar hidden on category screens |
| 13 | No network | Images show an accessible text/letter fallback instead of a blank box |

To test an unknown ID on a device, run `npx uri-scheme open campusstore://category/999 --android`
(or `--ios`), or open `http://localhost:8081/category/999` when running `npx expo start --web`.

## Screenshots

Screenshots were captured from the web build (`npx expo export --platform web`) in a
390 x 844 phone-sized browser window. On the web, Expo Router's native tabs appear as a
floating menu; it was moved to the bottom for these screenshots to match the phone layout.
The capture machine had no internet access, so product and category images show the
built-in text fallback instead of the remote images.

| Home + search preview | Category products | Empty category | Invalid category | Explore |
| --- | --- | --- | --- | --- |
| ![Home](docs/screenshots/01-home-search.png) | ![Products](docs/screenshots/02-category-products.png) | ![Empty](docs/screenshots/03-empty-category.png) | ![Invalid](docs/screenshots/04-invalid-category.png) | ![Explore](docs/screenshots/05-explore.png) |

## Change summary per milestone

- **A1:** Static Home in `SafeAreaView` + `ScrollView`; header row with `flexDirection: 'row'`; uncontrolled search `TextInput`; "Shop by Category" intro; all styles in `StyleSheet.create`.
- **A2:** Search controlled with `useState` (`value` + `onChangeText`); Clear button only for non-empty input; "Searching for: ..." preview when `trim()` is non-empty (no filtering); `Category` type and data; reusable `CategoryCard` with typed `onPress`; `categories.map` grid using `flexWrap`; tap shows an Alert with the category name.
- **A3:** Root `Stack` + native tabs kept for Home/Explore; one dynamic `category/[id].tsx`; `router.push` with `pathname` + `params`; typed `useLocalSearchParams`; `categories.find`; title `category?.name ?? 'Category'`; "Category not found" for unknown IDs.
- **A4:** `Product` type and 14 products; `products.filter` by `categoryId`; reusable `ProductCard` with typed `onAdd`; ScrollView + map; product-specific "Cart coming soon" alert.
- **A5:** Replaced ScrollView + map with a two-column `FlatList` (`data`, `renderItem`, `keyExtractor`, `numColumns={2}`, `columnWrapperStyle`, `ListHeaderComponent`, `ListEmptyComponent`); separate early-return view for invalid IDs; README and walkthrough completed.

## Out of scope (by design)

Authentication, APIs/fetch, backend, database, AsyncStorage, Redux, Context, cart or
quantity state, payments, checkout, animations and external UI libraries.
The ADD button only shows a placeholder alert.
