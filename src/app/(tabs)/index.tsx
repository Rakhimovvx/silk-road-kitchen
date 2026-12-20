import { router } from 'expo-router';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';

import BigButton from '@/components/big-button';
import { Colors, Sizes } from '@/constants/colors';

// Home screen: name, photo, opening hours and two big buttons
export default function HomeScreen() {
  return (
    <ScrollView contentContainerStyle={styles.page}>
      <Text style={styles.title}>Silk Road Kitchen</Text>
      <View style={styles.photo}>
        <Text style={styles.photoText}>🍚 Photo</Text>
      </View>
      <Text style={styles.hours}>Open daily 11:00–23:00</Text>
      <BigButton title="Book a table" onPress={() => Alert.alert('Coming in phase 3')} />
      <BigButton title="View menu" light onPress={() => router.navigate('/menu')} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { padding: 20 },
  title: { fontSize: Sizes.title, fontWeight: 'bold', color: Colors.red, textAlign: 'center' },
  photo: {
    height: 200,
    backgroundColor: '#ddd',
    borderRadius: 16,
    marginVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoText: { fontSize: 24, color: Colors.grey },
  hours: { fontSize: Sizes.text, color: Colors.text, textAlign: 'center', marginBottom: 16 },
});
