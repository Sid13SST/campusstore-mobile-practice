import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

// Root navigator: a Stack. The tab group lives inside it as one screen.
export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
    </>
  );
}
