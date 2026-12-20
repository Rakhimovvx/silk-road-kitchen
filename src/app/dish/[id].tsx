import { Stack, useLocalSearchParams } from 'expo-router';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';

import BigButton from '@/components/big-button';
import { Colors, Sizes } from '@/constants/colors';
import { useBooking } from '@/context/booking-context';
import { formatUZS, getMenuItem } from '@/data/menu';

// Dish details: photo, name, description, price and preparation time
export default function DishScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const dish = getMenuItem(id);
  const { addToPreOrder } = useBooking();

  if (!dish) {
    return <Text style={styles.text}>Dish not found</Text>;
  }

  return (
    <ScrollView contentContainerStyle={styles.page}>
      <Stack.Screen options={{ title: dish.name }} />
      <View style={styles.photo}>
        <Text style={{ fontSize: 80 }}>{dish.emoji}</Text>
      </View>
      <Text style={styles.name}>{dish.name}</Text>
      <Text style={styles.price}>{formatUZS(dish.price)}</Text>
      <Text style={styles.text}>{dish.description}</Text>
      <Text style={styles.text}>Ready in {dish.prepMinutes} minutes</Text>
      <BigButton
        title="Add to pre-order"
        onPress={() => {
          addToPreOrder(dish.id);
          Alert.alert(`${dish.name} added to your pre-order`);
        }}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { padding: 20 },
  photo: {
    height: 200,
    borderRadius: 16,
    backgroundColor: '#eee',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  name: { fontSize: Sizes.title, fontWeight: 'bold', color: Colors.text },
  price: { fontSize: 22, color: Colors.red, fontWeight: 'bold', marginVertical: 8 },
  text: { fontSize: Sizes.text, color: Colors.text, marginBottom: 8 },
});
