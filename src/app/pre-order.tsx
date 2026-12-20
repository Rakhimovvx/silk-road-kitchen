import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import BigButton from '@/components/big-button';
import Counter from '@/components/counter';
import { Colors, Sizes } from '@/constants/colors';
import { useBooking } from '@/context/booking-context';
import { formatUZS, MENU } from '@/data/menu';
import { canPreOrder, startCookingTime, total } from '@/logic/preorder';

// Pre-order: dishes with − and +, total in UZS, and "Confirm booking"
export default function PreOrderScreen() {
  const { draft, items, setQuantity, confirm } = useBooking();
  const allowed = canPreOrder(draft.date, draft.time);
  const preOrder = { items };

  // How many of this dish are in the pre-order
  function quantityOf(id: string): number {
    return items.find((i) => i.menuItemId === id)?.quantity ?? 0;
  }

  // Confirm and open the "Booking confirmed" screen
  function onConfirm() {
    const booking = confirm();
    if (booking) router.replace({ pathname: '/confirmed', params: { id: booking.id } });
  }

  return (
    <ScrollView contentContainerStyle={styles.page}>
      {allowed ? (
        MENU.map((dish) => (
          <View key={dish.id} style={styles.row}>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{dish.emoji} {dish.name}</Text>
              <Text style={styles.price}>{formatUZS(dish.price)}</Text>
            </View>
            <Counter value={quantityOf(dish.id)} min={0} max={20}
              onChange={(q) => setQuantity(dish.id, q)} />
          </View>
        ))
      ) : (
        <Text style={styles.note}>
          The kitchen needs at least 2 hours, so a pre-order is not possible for this time.
          You can still book the table.
        </Text>
      )}

      <View style={styles.line} />
      <View style={styles.totalRow}>
        <Text style={styles.total}>Total</Text>
        <Text style={styles.total}>{formatUZS(allowed ? total(preOrder) : 0)}</Text>
      </View>
      {allowed && items.length > 0 && (
        <Text style={styles.note}>Kitchen starts cooking at {startCookingTime(preOrder, draft.time)}</Text>
      )}

      <BigButton title="Confirm booking" onPress={onConfirm} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { padding: 16, paddingBottom: 40 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
  },
  name: { fontSize: Sizes.text, fontWeight: 'bold', color: Colors.text },
  price: { fontSize: 16, color: Colors.grey },
  line: { borderBottomWidth: 2, borderStyle: 'dashed', borderColor: '#999', marginVertical: 12 },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between' },
  total: { fontSize: 24, fontWeight: 'bold', color: Colors.text },
  note: { fontSize: Sizes.text, color: Colors.grey, marginVertical: 10 },
});
