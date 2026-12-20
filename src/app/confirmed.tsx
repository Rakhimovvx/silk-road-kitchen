import { router, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text } from 'react-native';

import BigButton from '@/components/big-button';
import BookingCard from '@/components/booking-card';
import { Colors } from '@/constants/colors';
import { useBooking } from '@/context/booking-context';

// "Booking confirmed": the confirmation number and the details
export default function ConfirmedScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { bookings } = useBooking();
  const booking = bookings.find((b) => b.id === id);

  // Go back to the tabs and open one of them
  function openTab(tab: '/' | '/bookings') {
    router.dismissAll();
    router.navigate(tab);
  }

  return (
    <ScrollView contentContainerStyle={styles.page}>
      <Text style={styles.check}>✅</Text>
      <Text style={styles.title}>Your table is booked!</Text>
      {booking && <BookingCard booking={booking} />}
      <BigButton title="My bookings" onPress={() => openTab('/bookings')} />
      <BigButton title="Home" light onPress={() => openTab('/')} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { padding: 20 },
  check: { fontSize: 64, textAlign: 'center' },
  title: { fontSize: 26, fontWeight: 'bold', color: Colors.green, textAlign: 'center', marginBottom: 16 },
});
