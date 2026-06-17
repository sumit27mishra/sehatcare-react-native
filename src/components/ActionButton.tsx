import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text } from 'react-native';
import { colors, radius } from '../theme';
import type { ScreenAction } from '../types';

export function ActionButton({ action, onPress, full = true }: { action: ScreenAction; onPress: () => void; full?: boolean }) {
  const danger = action.tone === 'danger';
  const ghost = action.tone === 'ghost';
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.base, full && styles.full, ghost && styles.ghost, danger && styles.danger, pressed && { opacity: 0.82 }]}>
      {action.icon ? <Ionicons name={action.icon as never} size={19} color={ghost ? colors.primary : '#fff'} /> : null}
      <Text style={[styles.label, ghost && styles.ghostLabel]}>{action.label}</Text>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  base: { minHeight: 48, paddingHorizontal: 18, borderRadius: radius.md, backgroundColor: colors.primary, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  full: { width: '100%' },
  label: { color: '#fff', fontSize: 15, fontWeight: '800' },
  ghost: { backgroundColor: '#fff', borderWidth: 1, borderColor: colors.primary },
  ghostLabel: { color: colors.primary },
  danger: { backgroundColor: colors.danger, borderColor: colors.danger },
});
