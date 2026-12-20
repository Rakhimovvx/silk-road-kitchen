import { StyleSheet, Text, View } from 'react-native';

// Menu tab: built in phase 2
export default function MenuScreen() {
  return (
    <View style={styles.page}>
      <Text style={styles.text}>Menu</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  text: { fontSize: 24 },
});
