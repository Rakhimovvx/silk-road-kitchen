import { Stack } from 'expo-router';

import { Colors } from '@/constants/colors';
import { BookingProvider } from '@/context/booking-context';

// Root stack: the tabs plus the screens that open on top of them
export default function RootLayout() {
  return (
    <BookingProvider>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: Colors.red },
          headerTintColor: Colors.white,
          headerTitleStyle: { fontSize: 20 },
          contentStyle: { backgroundColor: Colors.sand },
        }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="book" options={{ title: 'Book a table' }} />
        <Stack.Screen name="dish/[id]" options={{ title: 'Dish' }} />
      </Stack>
    </BookingProvider>
  );
}
