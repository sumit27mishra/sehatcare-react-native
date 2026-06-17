import { Ionicons } from '@expo/vector-icons';
import { usePathname, useRouter } from 'expo-router';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { bottomTabs } from '../config/screens';
import { colors } from '../theme';
import type { Role } from '../types';

export function BottomNav({ role }: { role: Role }) {
  const router = useRouter();
  const pathname = usePathname();
  const openTab = (route: string) => {
    if (Platform.OS === 'web') {
      const location = (globalThis as { location?: { replace: (url: string) => void } }).location;
      if (location) {
        location.replace(route);
        return;
      }
    }
    router.replace(route as never);
  };
  return (
    <View style={styles.container}>
      {bottomTabs[role].map((tab) => {
        const active = pathname === tab.route;
        const openTab = (route: string) => {
    if (Platform.OS === 'web') {
      const location = (globalThis as { location?: { replace: (url: string) => void } }).location;
      if (location) {
        location.replace(route);
        return;
      }
    }
    router.replace(route as never);
  };
  return (
          <Pressable key={tab.route} onPress={() => openTab(tab.route)} style={styles.item}>
            <Ionicons name={tab.icon as never} size={21} color={active ? colors.primary : colors.muted} />
            <Text numberOfLines={1} style={[styles.label, active && styles.active]}>{tab.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flexDirection: 'row', backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 8, paddingBottom: 10 },
  item: { flex: 1, alignItems: 'center', gap: 3, paddingHorizontal: 2 },
  label: { fontSize: 10, color: colors.muted, fontWeight: '600' },
  active: { color: colors.primary, fontWeight: '800' },
});
