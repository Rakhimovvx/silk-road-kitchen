import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors } from '@/constants/colors';

type Props = { value: number; min: number; max: number; onChange: (v: number) => void };

// − value + buttons
export default function Counter({ value, min, max, onChange }: Props) {
  return (
    <View style={styles.row}>
      <Pressable style={styles.button} onPress={() => value > min && onChange(value - 1)}>
        <Text style={styles.sign}>−</Text>
      </Pressable>
      <Text style={styles.value}>{value}</Text>
      <Pressable style={styles.button} onPress={() => value < max && onChange(value + 1)}>
        <Text style={styles.sign}>+</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  button: {
    width: 56,
    height: 56,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: Colors.red,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sign: { fontSize: 28, color: Colors.red, fontWeight: 'bold' },
  value: { fontSize: 26, fontWeight: 'bold', minWidth: 50, textAlign: 'center', color: Colors.text },
});
