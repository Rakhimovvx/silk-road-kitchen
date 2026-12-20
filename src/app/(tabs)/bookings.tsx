import { StyleSheet, Text, View } from 'react-native';

// My Bookings tab: built in phase 5
export default function BookingsScreen() {
  return (
    <View style={styles.page}>
      <Text style={styles.text}>My Bookings</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  text: { fontSize: 24 },
});
