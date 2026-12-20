import { router } from 'expo-router';
import { Alert, FlatList, Platform, StyleSheet, Text, View } from 'react-native';

import BigButton from '@/components/big-button';
import BookingCard from '@/components/booking-card';
import { Colors, Sizes } from '@/constants/colors';
import { useBooking } from '@/context/booking-context';

// Ask "Are you sure?" (Alert buttons do not work in a web browser)
function askToCancel(onYes: () => void) {
  if (Platform.OS === 'web') {
    if (window.confirm('Cancel this booking?')) onYes();
    return;
  }
  Alert.alert('Cancel this booking?', 'The table will be free for other guests.', [
    { text: 'No' },
    { text: 'Yes, cancel', style: 'destructive', onPress: onYes },
  ]);
}

// My Bookings: list of bookings with their status and a Cancel button
export default function BookingsScreen() {
  const { bookings, cancel } = useBooking();

  if (bookings.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.text}>You have no bookings yet.</Text>
        <BigButton title="Book a table" onPress={() => router.push('/book')} />
      </View>
    );
  }

  return (
    <FlatList
      data={bookings}
      keyExtractor={(b) => b.id}
      contentContainerStyle={{ padding: 16 }}
      renderItem={({ item }) => (
        <View style={item.status === 'cancelled' && styles.cancelled}>
          <Text style={[styles.status, item.status === 'cancelled' ? styles.red : styles.green]}>
            {item.status === 'cancelled' ? 'Cancelled' : 'Confirmed'}
          </Text>
          <BookingCard booking={item} />
          {item.status === 'confirmed' && (
            <BigButton title="Cancel booking" light onPress={() => askToCancel(() => cancel(item.id))} />
          )}
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  empty: { flex: 1, justifyContent: 'center', padding: 20 },
  text: { fontSize: Sizes.text, textAlign: 'center', marginBottom: 12, color: Colors.text },
  status: { fontSize: Sizes.text, fontWeight: 'bold', marginTop: 12, marginBottom: 4 },
  green: { color: Colors.green },
  red: { color: Colors.red },
  cancelled: { opacity: 0.6 },
});
