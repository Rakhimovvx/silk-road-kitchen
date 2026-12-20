import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import BigButton from '@/components/big-button';
import Chip from '@/components/chip';
import Counter from '@/components/counter';
import { Colors, Sizes } from '@/constants/colors';
import { useBooking } from '@/context/booking-context';
import { dateLabel, nextDays, TIMES } from '@/data/dates';
import { findFreeTable, suggestTime } from '@/logic/booking';

// Book a table: date, time, guests, name and phone
export default function BookScreen() {
  const { draft, setDraft, allBookings } = useBooking();

  // Ask the booking service for a free table (sequence diagram)
  const table = findFreeTable(draft.date, draft.time, draft.guests, allBookings);
  const otherTime = table ? null : suggestTime(draft.date, draft.time, draft.guests, allBookings);
  const hasContact = draft.customer.name.trim() !== '' && draft.customer.phone.trim() !== '';

  return (
    <ScrollView contentContainerStyle={styles.page}>
      <Text style={styles.label}>Date</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {nextDays().map((d) => (
          <Chip key={d} label={dateLabel(d)} selected={d === draft.date}
            onPress={() => setDraft({ ...draft, date: d })} />
        ))}
      </ScrollView>

      <Text style={styles.label}>Time</Text>
      <View style={styles.wrap}>
        {TIMES.map((t) => (
          <Chip key={t} label={t} selected={t === draft.time}
            onPress={() => setDraft({ ...draft, time: t })} />
        ))}
      </View>

      <Text style={styles.label}>Guests</Text>
      <Counter value={draft.guests} min={1} max={8}
        onChange={(g) => setDraft({ ...draft, guests: g })} />

      <Text style={styles.label}>Your name</Text>
      <TextInput style={styles.input} value={draft.customer.name} placeholder="Name"
        onChangeText={(name) => setDraft({ ...draft, customer: { ...draft.customer, name } })} />
      <Text style={styles.label}>Phone</Text>
      <TextInput style={styles.input} value={draft.customer.phone} placeholder="+998 90 123 45 67"
        keyboardType="phone-pad"
        onChangeText={(phone) => setDraft({ ...draft, customer: { ...draft.customer, phone } })} />

      {table ? (
        <Text style={[styles.result, { color: Colors.green }]}>
          Table found for {draft.guests} guests (table {table.number})
        </Text>
      ) : (
        <View>
          <Text style={[styles.result, { color: Colors.red }]}>
            No table free on {dateLabel(draft.date)} at {draft.time}
          </Text>
          {otherTime && (
            <BigButton title={`Other time: ${otherTime}`} light
              onPress={() => setDraft({ ...draft, time: otherTime })} />
          )}
        </View>
      )}

      <BigButton title="Continue" disabled={!table || !hasContact}
        onPress={() => router.push('/pre-order')} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { padding: 20, paddingBottom: 40 },
  label: { fontSize: Sizes.text, color: Colors.grey, marginTop: 14, marginBottom: 6 },
  wrap: { flexDirection: 'row', flexWrap: 'wrap' },
  input: {
    fontSize: Sizes.text,
    backgroundColor: Colors.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#999',
    minHeight: 56,
    paddingHorizontal: 14,
  },
  result: { fontSize: Sizes.text, fontStyle: 'italic', textAlign: 'center', marginVertical: 14 },
});
