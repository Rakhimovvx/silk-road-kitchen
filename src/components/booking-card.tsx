import { StyleSheet, Text, View } from 'react-native';

import { Colors, Sizes } from '@/constants/colors';
import { dateLabel } from '@/data/dates';
import { formatUZS, getMenuItem } from '@/data/menu';
import { startCookingTime, total } from '@/logic/preorder';
import { Booking } from '@/types';

// Card with all details of one booking
export default function BookingCard({ booking }: { booking: Booking }) {
  return (
    <View style={styles.card}>
      <Text style={styles.number}>{booking.confirmationNo}</Text>
      <Text style={styles.text}>{dateLabel(booking.date)} at {booking.time}</Text>
      <Text style={styles.text}>Table {booking.tableNumber}, {booking.guests} guests</Text>
      <Text style={styles.text}>{booking.customer.name}, {booking.customer.phone}</Text>
      {booking.preOrder ? (
        <View style={{ marginTop: 6 }}>
          {booking.preOrder.items.map((i) => (
            <Text key={i.menuItemId} style={styles.text}>
              • {getMenuItem(i.menuItemId)?.name} × {i.quantity}
            </Text>
          ))}
          <Text style={styles.bold}>Total: {formatUZS(total(booking.preOrder))}</Text>
          <Text style={styles.small}>
            Kitchen starts at {startCookingTime(booking.preOrder, booking.time)}
          </Text>
        </View>
      ) : (
        <Text style={styles.small}>No pre-order</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: Colors.white, borderRadius: 16, padding: 16, marginBottom: 12 },
  number: { fontSize: 24, fontWeight: 'bold', color: Colors.red, marginBottom: 6 },
  text: { fontSize: Sizes.text, color: Colors.text },
  bold: { fontSize: Sizes.text, fontWeight: 'bold', color: Colors.text, marginTop: 6 },
  small: { fontSize: 16, color: Colors.grey, marginTop: 4 },
});
