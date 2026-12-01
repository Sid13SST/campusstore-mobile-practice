import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

// Root navigator: a Stack.
// - "(tabs)" holds the Home and Explore tabs (no Stack header, tabs show instead).
// - "category/[id]" is one dynamic screen pushed on top of the tabs.
export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: '#1E3A5F' },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: { fontWeight: '700' },
          contentStyle: { backgroundColor: '#F4F6FA' },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="category/[id]" options={{ title: 'Category', headerBackTitle: 'Home' }} />
      </Stack>
    </>
  );
}
