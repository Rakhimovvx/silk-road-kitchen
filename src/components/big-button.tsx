import { Pressable, StyleSheet, Text } from 'react-native';

import { Colors, Sizes } from '@/constants/colors';

type Props = {
  title: string;
  onPress: () => void;
  light?: boolean;
  disabled?: boolean;
};

// A big rounded button: at least 56 px high, 18 pt text
export default function BigButton({ title, onPress, light, disabled }: Props) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={[styles.button, light && styles.light, disabled && styles.disabled]}>
      <Text style={[styles.text, light && styles.lightText]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: Sizes.button,
    borderRadius: 28,
    backgroundColor: Colors.red,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    marginVertical: 8,
  },
  light: { backgroundColor: Colors.white, borderWidth: 2, borderColor: Colors.red },
  disabled: { opacity: 0.4 },
  text: { color: Colors.white, fontSize: Sizes.text, fontWeight: 'bold' },
  lightText: { color: Colors.red },
});
