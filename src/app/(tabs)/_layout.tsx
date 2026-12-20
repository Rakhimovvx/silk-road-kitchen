import { Tabs } from 'expo-router';
import { Text } from 'react-native';

import { Colors } from '@/constants/colors';

// Small icon made from an emoji, so we need no icon library
function icon(emoji: string) {
  return () => <Text style={{ fontSize: 22 }}>{emoji}</Text>;
}

// Tab bar with Home, Menu and My Bookings
export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: Colors.red },
        headerTintColor: Colors.white,
        tabBarActiveTintColor: Colors.red,
        tabBarLabelStyle: { fontSize: 14, fontWeight: 'bold' },
        tabBarStyle: { height: 70, paddingBottom: 8 },
        sceneStyle: { backgroundColor: Colors.sand },
      }}>
      <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: icon('🏠') }} />
      <Tabs.Screen name="menu" options={{ title: 'Menu', tabBarIcon: icon('🍽️') }} />
      <Tabs.Screen name="bookings" options={{ title: 'My Bookings', tabBarIcon: icon('📅') }} />
    </Tabs>
  );
}
