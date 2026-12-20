import { Stack } from 'expo-router';

import { Colors } from '@/constants/colors';

// Root stack: the tabs plus the screens that open on top of them
export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: Colors.red },
        headerTintColor: Colors.white,
        headerTitleStyle: { fontSize: 20 },
        contentStyle: { backgroundColor: Colors.sand },
      }}>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  );
}
