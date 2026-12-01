# CampusStore (campusstore-mobile-practice)

CampusStore is a mobile campus-essentials browsing app for students: stationery,
snacks, study gear, bottles and room essentials. It is a browsing interface only,
not an e-commerce checkout.

Built with Expo, React Native, TypeScript (TSX), Expo Router and `StyleSheet`,
using only Class 1 and Class 2 concepts.

## Milestone status

| Tag | Milestone | Status |
| --- | --- | --- |
| `assignment-1` | Static home shell | Done |
| `assignment-2` | Controlled search and category grid | Done |
| `assignment-3` | Category navigation with dynamic route | Done |
| `assignment-4` | Typed products and reusable ProductCard | Done |

## A1: Static home shell

- `src/app/(tabs)/index.tsx` renders the Home screen inside a `SafeAreaView` and a `ScrollView`.
- Header: app name, tagline "Ready for your next class" and campus location, laid out with `flexDirection: 'row'`.
- Search `TextInput` with an informative placeholder (uncontrolled for now).
- "Shop by Category" section title with short introductory text (cards come in A2).
- All styles are in `StyleSheet.create`; all text is inside `Text`.
- Home and Explore tabs use the native tab navigator from Expo Router.

## A2: Controlled search and category grid

- Search is now controlled: `searchQuery` lives in `useState`, bound with `value` and `onChangeText`.
- A "Clear" button appears only when the input is not empty.
- When `searchQuery.trim()` is not empty, Home shows "Searching for: ...". Data is not filtered yet.
- `src/data/categories.ts` exports the `Category` type and six campus categories.
- `src/components/CategoryCard.tsx` takes `category: Category` and `onPress: (category: Category) => void`.
- Home renders the grid with `categories.map` (key = `category.id`) in two columns using `flexWrap`.
- Tapping a card shows an `Alert` with that category's name (navigation comes in A3).
- If a category image fails to load, the card shows an accessible letter fallback.

## A3: Category navigation with dynamic route

- `src/app/_layout.tsx` is the root `Stack`; `src/app/(tabs)/_layout.tsx` keeps the native Home/Explore tabs.
- One dynamic screen, `src/app/category/[id].tsx`, serves every category (no per-category files).
- Home uses `useRouter()` and `router.push({ pathname: '/category/[id]', params: { id: category.id } })`.
- The category screen reads `id` with typed `useLocalSearchParams<{ id: string }>()` and looks it up with `categories.find(...)`.
- Header title is `category?.name ?? 'Category'`; a "Products coming next" placeholder is shown.
- An unknown ID such as `/category/999` shows "Category not found" with a Back to Home button, without crashing.

## A4: Typed products and reusable ProductCard

- `src/data/products.ts` exports the `Product` type and 14 campus products across 5 categories (2 or more each).
- Every `product.categoryId` points to a real `category.id`. `price` is a number; `₹` is added in the UI.
- `src/components/ProductCard.tsx` takes `product: Product` and `onAdd: (product: Product) => void`, and shows
  image (with fallback), name (max 2 lines), pack size, `₹` price and an ADD button.
- The category screen uses `products.filter((product) => product.categoryId === id)` and renders cards with
  `ScrollView` + `map` (key = `product.id`).
- ADD shows a product-specific "Cart coming soon" alert. There is no cart state, counter or storage.
- `lab-gear` intentionally has no products yet, so its screen shows a "No products yet" message.
- Unknown category IDs still show "Category not found".

## How to run

```bash
npm install
npx expo start
```

Then press `a` (Android emulator), `i` (iOS simulator), or scan the QR code with Expo Go.
Type-check with `npx tsc --noEmit`.
