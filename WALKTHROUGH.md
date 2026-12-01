# CampusStore: Code Walkthrough (Viva Guide)

This guide explains the CampusStore app in simple English, one milestone at a time.
For each milestone it says **what was built**, **why**, and then explains the key code
line by line. The last section answers the 10 classroom viva prompts.

Files you should know:

| File | Job |
| --- | --- |
| `src/app/_layout.tsx` | Root **Stack** navigator |
| `src/app/(tabs)/_layout.tsx` | Native **tabs**: Home and Explore |
| `src/app/(tabs)/index.tsx` | **Home** screen |
| `src/app/(tabs)/explore.tsx` | **Explore** screen (static guide) |
| `src/app/category/[id].tsx` | **One dynamic screen** for every category |
| `src/components/CategoryCard.tsx` | Reusable category card |
| `src/components/ProductCard.tsx` | Reusable product card |
| `src/data/categories.ts` | `Category` type + data |
| `src/data/products.ts` | `Product` type + data |

---

## A1: Static home shell

### What was built
A Home screen with:
- a header (logo badge, app name "CampusStore", tagline "Ready for your next class",
  and the campus location "Hostel Block C, North Campus"),
- a search box (`TextInput`) with a helpful placeholder,
- a "Shop by Category" title with a short intro paragraph,
- everything inside a `SafeAreaView` and a `ScrollView`.

### Why
A1 is about the building blocks of every React Native screen: `View` (a box),
`Text` (all words), `TextInput` (typing), `ScrollView` (scrolling), `SafeAreaView`
(avoid the notch / status bar) and `StyleSheet` + Flexbox (layout and look).

### Key code

```tsx
<SafeAreaView style={styles.safeArea} edges={['top']}>
  <ScrollView contentContainerStyle={styles.content}>
```
- `SafeAreaView` adds padding so content is not hidden under the notch or status bar.
- `edges={['top']}` means "only protect the top edge"; the bottom is used by the tab bar.
- `ScrollView` lets the whole page scroll on small phones.
- `contentContainerStyle` styles the **inside** of the ScrollView (padding, background).

```tsx
<View style={styles.headerRow}>
  <View style={styles.logoBadge}>
    <Text style={styles.logoText}>CS</Text>
  </View>
  <View style={styles.headerTextBlock}>
    <Text style={styles.appName}>CampusStore</Text>
    <Text style={styles.tagline}>Ready for your next class</Text>
  </View>
</View>
```
- `headerRow` has `flexDirection: 'row'`, so the logo and the text sit **side by side**
  (the default in React Native is `column`, i.e. top to bottom).
- `alignItems: 'center'` lines them up vertically in the middle.
- `headerTextBlock` has `flex: 1` so it takes the remaining width.
- Every word is inside a `<Text>`; there is no raw text inside a `View`.

```tsx
const styles = StyleSheet.create({
  appName: { fontSize: 26, fontWeight: '800', color: '#FFFFFF' },
  ...
});
```
- `StyleSheet.create` keeps all styles in one organised object at the bottom of the file.
- Strong contrast: white text on navy (`#1E3A5F`), yellow accent (`#F5B700`).

In A1 the `TextInput` was **uncontrolled** (it had only `placeholder`); React did not
track its value yet.

---

## A2: Controlled search and category grid

### What was built
- The search box became **controlled** with `useState`.
- A **Clear** button appears only when the input is not empty.
- When the trimmed text is not empty, a preview line shows `Searching for: ...`.
  (The spec says do **not** filter data yet, so nothing is filtered.)
- `src/data/categories.ts` with a `Category` type and 6 categories.
- `src/components/CategoryCard.tsx`, a reusable card with a typed `onPress` callback.
- Home renders the cards with `categories.map(...)` in a 2-column grid (`flexWrap`).
- Tapping a card showed an `Alert` with the category name (in A3 this became navigation).

### Why
To learn state (`useState`), conditional rendering (`&&`), typed data, props,
callbacks, and drawing a UI from an array instead of copy-pasting JSX.

### Key code: controlled TextInput with useState

```tsx
const [searchQuery, setSearchQuery] = useState('');
const trimmedQuery = searchQuery.trim();
```
- `useState('')` creates a piece of state that starts as an empty string.
- `searchQuery` is the current value; `setSearchQuery` is the function that changes it.
- Calling `setSearchQuery` re-renders the screen with the new value.
- `trimmedQuery` removes spaces at the start and end, so `"   "` becomes `""`.

```tsx
<TextInput
  value={searchQuery}
  onChangeText={setSearchQuery}
  placeholder="Search notebooks, snacks, bottles..."
/>
```
- `value={searchQuery}`: the box always **shows what is in state**.
- `onChangeText={setSearchQuery}`: every key press sends the new text to state.
- Because state is the single source of truth, this is a **controlled** input.

```tsx
{searchQuery.length > 0 && (
  <Pressable onPress={() => setSearchQuery('')} accessibilityLabel="Clear search">
    <Text style={styles.clearText}>Clear</Text>
  </Pressable>
)}
```
- `condition && <JSX>` renders the button **only when** the condition is true.
- Pressing it sets state back to `''`; the input empties and the button disappears.

```tsx
{trimmedQuery.length > 0 && (
  <Text style={styles.searchPreview}>Searching for: {trimmedQuery}</Text>
)}
```
- The preview appears only when there is real text (not just spaces).

### Key code: typed Category model

```ts
export type Category = {
  id: string;
  name: string;
  image: string;
};

export const categories: Category[] = [
  { id: 'stationery', name: 'Stationery', image: 'https://...' },
  ...
];
```
- `type Category` describes the **shape** of one category.
- `Category[]` means "an array where every item is a Category".
- If someone forgets `name` or writes `id: 5`, TypeScript shows an error before the app runs.

### Key code: CategoryCard with a typed onPress callback

```tsx
type CategoryCardProps = {
  category: Category;
  onPress: (category: Category) => void;
};

export default function CategoryCard({ category, onPress }: CategoryCardProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <Pressable onPress={() => onPress(category)} accessibilityRole="button"
      accessibilityLabel={`Open ${category.name} category`}>
      {imageFailed ? (
        <View accessible accessibilityRole="image"
          accessibilityLabel={`${category.name} image unavailable`}>
          <Text>{category.name.charAt(0)}</Text>
        </View>
      ) : (
        <Image source={{ uri: category.image }} onError={() => setImageFailed(true)} />
      )}
      <Text numberOfLines={2}>{category.name}</Text>
    </Pressable>
  );
}
```
- `CategoryCardProps` lists the props the card needs.
- `onPress: (category: Category) => void` is a **function prop**: it receives a Category
  and returns nothing. The card does not decide *what* happens on tap; the parent does.
- `onPress={() => onPress(category)}` calls the parent's function with **this** card's
  category, so each tap reports the correct item.
- `accessibilityRole` and `accessibilityLabel` let screen readers announce the card.
- **Image fallback:** if the remote image fails (no internet), `onError` sets
  `imageFailed` to `true`, and the card shows the first letter of the name in a
  coloured box with an accessible label. No extra library needed.

### Key code: rendering the grid with map

```tsx
<View style={styles.grid}>
  {categories.map((category) => (
    <CategoryCard key={category.id} category={category} onPress={handleCategoryPress} />
  ))}
</View>
```
- `map` turns each Category object into one `<CategoryCard>`.
- `key={category.id}` is a stable, unique key so React can track each card.
- `styles.grid` uses `flexDirection: 'row'`, `flexWrap: 'wrap'` and
  `justifyContent: 'space-between'`; each card is `width: '48%'`, so two fit per row.

---

## A3: Category navigation with a dynamic route

### What was built
- `src/app/_layout.tsx`: the root **Stack**.
- `src/app/(tabs)/_layout.tsx`: native tabs (Home, Explore) kept from before.
- `src/app/category/[id].tsx`: **one** screen for **all** categories.
- Home now navigates instead of showing an Alert.
- Unknown IDs show "Category not found".

### Why
Real apps move between screens. Expo Router uses **files as routes**. A file name in
square brackets, `[id].tsx`, is a **dynamic route**: `/category/snacks`,
`/category/bottles`, and so on all use the same file.

### Key code: layouts

```tsx
// src/app/_layout.tsx
<Stack screenOptions={{ headerStyle: { backgroundColor: '#1E3A5F' }, headerTintColor: '#FFFFFF' }}>
  <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
  <Stack.Screen name="category/[id]" options={{ title: 'Category', headerBackTitle: 'Home' }} />
</Stack>
```
- The root navigator is a Stack: new screens are pushed **on top**, and Back pops them off.
- `(tabs)` is a **group** (brackets mean the name is not part of the URL). Its Stack
  header is hidden because the tabs have their own UI.
- `category/[id]` is pushed on top of the tabs, so it shows a header with a back
  button and the tab bar is hidden there.

```tsx
// src/app/(tabs)/_layout.tsx
<NativeTabs>
  <NativeTabs.Trigger name="index">  ...Home...    </NativeTabs.Trigger>
  <NativeTabs.Trigger name="explore">...Explore... </NativeTabs.Trigger>
</NativeTabs>
```
- Expo Router's native bottom tab navigator. `name="index"` is `index.tsx` (Home),
  `name="explore"` is `explore.tsx`.

### Key code: router.push with params

```tsx
const router = useRouter();

const handleCategoryPress = (category: Category) => {
  router.push({ pathname: '/category/[id]', params: { id: category.id } });
};
```
- `useRouter()` gives the `router` object.
- `pathname: '/category/[id]'` names the dynamic route file.
- `params: { id: category.id }` fills in `[id]`, so tapping "Hostel Snacks" opens
  `/category/snacks`.
- This function is passed to `CategoryCard` as `onPress`, so it runs **only on tap**.

### Key code: reading the id and finding the category

```tsx
const { id } = useLocalSearchParams<{ id: string }>();
const category = categories.find((item) => item.id === id);
```
- `useLocalSearchParams` reads the URL parameters of **this** screen.
- `<{ id: string }>` tells TypeScript that `id` is a string.
- `find` returns the **first** category whose `id` matches, or `undefined` if none does.

```tsx
<Stack.Screen options={{ title: category?.name ?? 'Category' }} />
```
- `Stack.Screen` inside a screen changes that screen's header.
- `category?.name` (**optional chaining**): if `category` is `undefined`, this gives
  `undefined` instead of crashing.
- `?? 'Category'` (**nullish fallback**): if the left side is `undefined` or `null`,
  use `'Category'`.

```tsx
if (!category) {
  return ( ... <Text>Category not found</Text> ... <Pressable onPress={goBack}> ... );
}
```
- If the ID is unknown (for example `/category/999`), we show a friendly message and a
  "Back to Home" button instead of crashing.

```tsx
const goBack = () => {
  if (router.canGoBack()) {
    router.back();
  } else {
    router.replace('/');
  }
};
```
- Normally we go back. If the user opened the bad link directly (no history), we
  replace the screen with Home instead.

---

## A4: Typed products and a reusable ProductCard

### What was built
- `src/data/products.ts` with a `Product` type and 14 products.
- `src/components/ProductCard.tsx` with a typed `onAdd` callback.
- The category screen shows only that category's products (ScrollView + map in A4).
- ADD shows a product-specific "Cart coming soon" alert.

### Why
To model a **relationship** between two arrays (products belong to categories),
filter data, and reuse one card component for every product.

### Key code: typed Product model

```ts
export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

{ id: 'p7', categoryId: 'study-gear', name: 'Scientific Calculator', price: 899, quantity: '1 unit', image: '...' }
```
- `categoryId` holds the `id` of the category the product belongs to (like a foreign key).
- `price` is a **number** (`899`), not `'₹899'`. The rupee sign is added only when
  displaying, so the number can still be compared or added later.
- `quantity` is the pack size, for example `'Pack of 5, 180 pages each'` or `'500 ml'`.

### Key code: filter by categoryId

```tsx
const categoryProducts = products.filter((product) => product.categoryId === id);
```
- `filter` goes through **every** product and keeps all that match.
- The result is always an array: several items, or `[]` (empty) if none match.
- A product with `categoryId: 'snacks'` can only appear on the snacks screen.

### Key code: ProductCard and the typed onAdd callback

```tsx
type ProductCardProps = {
  product: Product;
  onAdd: (product: Product) => void;
};

export default function ProductCard({ product, onAdd }: ProductCardProps) {
  ...
  <Text numberOfLines={2}>{product.name}</Text>
  <Text>{product.quantity}</Text>
  <Text>₹{product.price}</Text>
  <Pressable onPress={() => onAdd(product)} accessibilityLabel={`Add ${product.name}`}>
    <Text>ADD</Text>
  </Pressable>
}
```
- `onAdd: (product: Product) => void` means the parent must pass a function that
  accepts a Product.
- `numberOfLines={2}` limits long names to two lines with "...".
- `₹{product.price}` adds the currency sign in the UI.
- `onPress={() => onAdd(product)}` sends **this** product to the parent.
- The card has the same image fallback idea as `CategoryCard` (the name in a box).

```tsx
const handleAdd = (product: Product) => {
  Alert.alert('Cart coming soon', `${product.name} (₹${product.price}) can be added once the cart is ready.`);
};
```
- The parent decides what ADD does. Here it only shows an alert with the **correct**
  product name and price. There is no cart state, counter or storage.

---

## A5: FlatList catalog with empty and invalid states

### What was built
- The ScrollView + map product list was replaced with a **two-column FlatList**.
- The title and item count moved into `ListHeaderComponent`.
- A valid category with zero products (Lab Gear) shows `ListEmptyComponent`.
- An unknown category ID shows a **different** "404 / Category not found" view.
- README and this walkthrough were completed.

### Why
`FlatList` only renders the items that are on (or near) the screen, so it stays fast
for long lists. It also has built-in props for columns, headers and empty states.

### Key code: the FlatList

```tsx
<FlatList
  data={categoryProducts}
  renderItem={({ item }) => <ProductCard product={item} onAdd={handleAdd} />}
  keyExtractor={(item) => item.id}
  numColumns={2}
  columnWrapperStyle={styles.row}
  contentContainerStyle={styles.listContent}
  ListHeaderComponent={
    <View style={styles.listHeader}>
      <Text style={styles.title}>{category.name}</Text>
      <Text style={styles.count}>{categoryProducts.length} items available</Text>
    </View>
  }
  ListEmptyComponent={
    <View style={styles.emptyBox}>
      <Text style={styles.emptyTitle}>No products in {category.name} yet</Text>
      ...
    </View>
  }
/>
```
Line by line:
- `data={categoryProducts}`: the array to show (the filtered products).
- `renderItem={({ item }) => ...}`: called once per row item. It receives an object;
  we take out `item` (one `Product`) and return a `ProductCard` for it.
- `keyExtractor={(item) => item.id}`: returns a unique **string** key for each item,
  so React can track items without mix-ups.
- `numColumns={2}`: shows two cards per row.
- `columnWrapperStyle={styles.row}`: style for each row of two cards. We use
  `justifyContent: 'space-between'`, and each card is `width: '48%'`.
- `contentContainerStyle`: padding around the list; `flexGrow: 1` lets the empty
  state fill the space.
- `ListHeaderComponent`: content shown **above** the items (title and count). It
  scrolls together with the list.
- `ListEmptyComponent`: shown **only when `data` is empty**. This is for a category
  that exists but has no products.

### Empty vs invalid: two different outcomes

```tsx
if (!category) {
  // 1) invalid id -> "404 / Category not found" + Back to Home (no FlatList at all)
}
// 2) valid id -> FlatList; if categoryProducts is [] -> ListEmptyComponent
```
- **Invalid** (`/category/999`): `find` returned `undefined`. Red "404 / Category not
  found" view with a button.
- **Valid but empty** (`/category/lab-gear`): the category exists, `filter` returned
  `[]`. The header still shows "Lab Gear, 0 items available" and a yellow
  "No products in Lab Gear yet" box.
- Lab Gear is kept empty in the data on purpose so this state is easy to test.

Note: after the `if (!category)` early return, TypeScript already knows `category` is
defined, so `category?.name ?? 'Category'` in the title is just a safe habit kept from A3.

### `SafeAreaView` edges in A5
The category screen uses `edges={['bottom']}`: the Stack header already handles the
top, so we only protect the bottom (home indicator on newer phones).

---

## find vs filter (quick table)

| | `find` | `filter` |
| --- | --- | --- |
| Returns | **one** item or `undefined` | **an array** (possibly empty) |
| Stops early | yes, at the first match | no, checks every item |
| Used for | the selected **category** (IDs are unique) | the **products** in that category (many) |
| Code | `categories.find((item) => item.id === id)` | `products.filter((product) => product.categoryId === id)` |

---

## Classroom viva prompts: answers

**1. Why does a React Native screen use Text instead of raw text inside View?**
React Native does not draw HTML. A `View` is only a box; it cannot draw letters.
Only the `Text` component knows how to render strings on Android and iOS. Putting a raw
string directly inside a `View` causes an error ("Text strings must be rendered within
a `<Text>` component"). Using `Text` also lets us style the words (size, weight, colour,
`numberOfLines`).

**2. Why is the search TextInput called "controlled"?**
Because React state controls it. `value={searchQuery}` makes the box always show the
state value, and `onChangeText={setSearchQuery}` updates the state on every key press.
So the state is the single source of truth. That is why we can clear it with
`setSearchQuery('')` and show the "Searching for" preview from the same value.

**3. Why use Category[] and Product[] rather than untyped objects?**
The types describe exactly which fields each object must have and their kinds (for
example `price: number`). TypeScript then catches mistakes before the app runs: a
missing `name`, a typo like `categroyId`, or a price written as a string. Editors can
also autocomplete fields, and component props (`category: Category`) become clear and
safe to reuse.

**4. Why does product.categoryId refer to category.id?**
It links the two arrays. Each product stores the `id` of the category it belongs to,
just like a foreign key in a database. On the category screen we filter
`products` where `product.categoryId === id`, so each category shows only its own
items, and an item can never appear in the wrong category. We do not copy the whole
category into every product.

**5. What happens if a route uses an unknown category ID?**
`categories.find(...)` returns `undefined`. The screen checks `if (!category)` and
shows a "Category not found" view with a "Back to Home" button. The header title
falls back to `'Category'` using `category?.name ?? 'Category'`. Nothing crashes.

**6. Explain why router.push is called inside a press callback.**
Navigation should happen only when the user taps a card. If we wrote
`router.push(...)` directly in the component body, it would run on every render and
navigate immediately (or loop). Putting it inside `handleCategoryPress`, which is
passed as `onPress`, means it runs only on a tap, and it receives the tapped
`category` so we can push the correct `id`.

**7. Why find for the category but filter for products?**
Category IDs are unique, so we want exactly **one** category: `find` returns that one
object (or `undefined`) and stops at the first match. A category can contain **many**
products, so we need **all** matches: `filter` returns an array (possibly empty),
which is exactly what the FlatList needs as `data`.

**8. What does renderItem receive and what does keyExtractor return?**
`renderItem` receives an object with information about one row, mainly `item` (the
data element, here one `Product`) and also `index`. We destructure `({ item })` and
return the JSX for that item (`<ProductCard product={item} ... />`).
`keyExtractor` receives an item and returns a unique **string** key for it
(`item.id`), so React can keep track of each row when the list updates.

**9. When would FlatList be better than ScrollView + map?**
When the list is long or can grow. ScrollView + map renders **every** item at once,
which uses more memory and is slow for hundreds of items. FlatList renders only what
is visible (virtualisation) and recycles off-screen rows. It also gives ready-made
props: `numColumns`, `ListHeaderComponent`, `ListEmptyComponent`, `keyExtractor`.
ScrollView + map is fine for a few fixed items, like our 6 category cards on Home.

**10. Why is ADD only an Alert in this two-class project?**
A real cart needs things not taught yet: shared state across screens (Context or a
store), quantity management, persistent storage, and usually a backend and payments.
Those are out of scope for Class 1 and 2. The Alert proves the typed `onAdd` callback
works and passes the correct product, without inventing an unfinished cart feature.
