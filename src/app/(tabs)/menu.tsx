import { router } from 'expo-router';
import { Pressable, SectionList, StyleSheet, Text, View } from 'react-native';

import { Colors, Sizes } from '@/constants/colors';
import { formatUZS, MENU } from '@/data/menu';

// Group the menu by category for the SectionList
const categories = [...new Set(MENU.map((item) => item.category))];
const sections = categories.map((c) => ({ title: c, data: MENU.filter((m) => m.category === c) }));

// Menu screen: dishes grouped by category
export default function MenuScreen() {
  return (
    <SectionList
      sections={sections}
      keyExtractor={(item) => item.id}
      contentContainerStyle={{ padding: 16 }}
      renderSectionHeader={({ section }) => <Text style={styles.header}>{section.title}</Text>}
      renderItem={({ item }) => (
        <Pressable style={styles.row} onPress={() => router.push(`/dish/${item.id}`)}>
          <View style={styles.photo}>
            <Text style={{ fontSize: 32 }}>{item.emoji}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.price}>{formatUZS(item.price)}</Text>
          </View>
          <Text style={styles.arrow}>›</Text>
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  header: { fontSize: 22, fontWeight: 'bold', color: Colors.red, marginTop: 12, marginBottom: 6 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 10,
    marginBottom: 8,
    minHeight: 76,
  },
  photo: {
    width: 60,
    height: 60,
    borderRadius: 8,
    backgroundColor: '#eee',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  name: { fontSize: Sizes.text, fontWeight: 'bold', color: Colors.text },
  price: { fontSize: Sizes.text, color: Colors.grey },
  arrow: { fontSize: 32, color: Colors.grey },
});
