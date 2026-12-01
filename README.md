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

## A1: Static home shell

- `src/app/(tabs)/index.tsx` renders the Home screen inside a `SafeAreaView` and a `ScrollView`.
- Header: app name, tagline "Ready for your next class" and campus location, laid out with `flexDirection: 'row'`.
- Search `TextInput` with an informative placeholder (uncontrolled for now).
- "Shop by Category" section title with short introductory text (cards come in A2).
- All styles are in `StyleSheet.create`; all text is inside `Text`.
- Home and Explore tabs use the native tab navigator from Expo Router.

## How to run

```bash
npm install
npx expo start
```

Then press `a` (Android emulator), `i` (iOS simulator), or scan the QR code with Expo Go.
Type-check with `npx tsc --noEmit`.
