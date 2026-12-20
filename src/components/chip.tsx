import { Pressable, StyleSheet, Text } from 'react-native';

import { Colors } from '@/constants/colors';

type Props = { label: string; selected: boolean; onPress: () => void };

// A choice button for a date or a time
export default function Chip({ label, selected, onPress }: Props) {
  return (
    <Pressable onPress={onPress} style={[styles.chip, selected && styles.selected]}>
      <Text style={[styles.text, selected && styles.selectedText]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    minHeight: 56,
    justifyContent: 'center',
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: Colors.red,
    backgroundColor: Colors.white,
    marginRight: 8,
    marginBottom: 8,
  },
  selected: { backgroundColor: Colors.red },
  text: { fontSize: 18, color: Colors.red, fontWeight: 'bold' },
  selectedText: { color: Colors.white },
});
