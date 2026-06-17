import { Ionicons } from '@expo/vector-icons';
import { usePathname } from 'expo-router';
import { Platform, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Logo } from '../src/components/Logo';
import { ScreenRenderer } from '../src/components/ScreenRenderer';
import { getScreenConfig, roleEntryRoutes } from '../src/config/screens';
import { colors, radius, spacing } from '../src/theme';
import type { Role } from '../src/types';

const roles: { role: Role; title: string; description: string; icon: string }[] = [
  { role: 'patient', title: 'Patient App', description: 'Appointments, online consults and health records', icon: 'heart-outline' },
  { role: 'doctor', title: 'Doctor App', description: 'Queue, consultations, prescriptions and schedule', icon: 'medkit-outline' },
  { role: 'receptionist', title: 'Receptionist App', description: 'Check-in, walk-ins, queue and payments', icon: 'people-outline' },
  { role: 'admin', title: 'Clinic Admin App', description: 'Operations, staff, branches, billing and reports', icon: 'business-outline' },
];

function openRoute(route: string) {
  if (Platform.OS === 'web') {
    const browserLocation = (globalThis as { location?: { assign: (url: string) => void } }).location;
    if (browserLocation) {
      browserLocation.assign(route);
      return;
    }
  }
}

export default function RoleLauncher() {
  const expoPathname = usePathname();
  const browserPathname = Platform.OS === 'web'
    ? (globalThis as { location?: { pathname?: string } }).location?.pathname
    : undefined;
  const pathname = browserPathname || expoPathname || '/';
  const [roleSegment, screenSegment] = pathname.split('/').filter(Boolean);
  const screenConfig = getScreenConfig(roleSegment, screenSegment);

  // Browser fallback: on some Windows/Metro setups Expo Router updates the URL
  // but keeps the root route mounted. Render the requested screen from the URL.
  if (screenConfig) {
    return <ScreenRenderer config={screenConfig} />;
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.page}>
          <Logo />
          <View style={styles.heading}>
            <Text style={styles.title}>Select a role</Text>
            <Text style={styles.subtitle}>Development launcher for all four SehatCare experiences.</Text>
          </View>

          <View style={styles.grid}>
            {roles.map((item) => (
              <Pressable
                key={item.role}
                accessibilityRole="link"
                onPress={() => openRoute(roleEntryRoutes[item.role])}
                style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
              >
                <View style={styles.icon}>
                  <Ionicons name={item.icon as never} size={28} color={colors.primary} />
                </View>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardText}>{item.description}</Text>
                <View style={styles.open}>
                  <Text style={styles.openText}>Open app</Text>
                  <Ionicons name="arrow-forward" size={16} color={colors.primary} />
                </View>
              </Pressable>
            ))}
          </View>

          <Text style={styles.note}>
            This launcher is for development. Your backend can route users directly according to the authenticated role.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, paddingTop: 44, paddingBottom: 40 },
  page: { width: '100%', maxWidth: 1100, alignSelf: 'center' },
  heading: { marginTop: 22, gap: 7 },
  title: { fontSize: 28, fontWeight: '900', color: colors.text },
  subtitle: { color: colors.muted, lineHeight: 20 },
  grid: { marginTop: 24, gap: 14 },
  card: { backgroundColor: '#fff', borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border, padding: 18, cursor: 'pointer' as never },
  cardPressed: { opacity: 0.82 },
  icon: { width: 54, height: 54, borderRadius: 18, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' },
  cardTitle: { fontSize: 19, fontWeight: '900', color: colors.text, marginTop: 14 },
  cardText: { color: colors.muted, lineHeight: 20, marginTop: 5 },
  open: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 16 },
  openText: { color: colors.primary, fontWeight: '800' },
  note: { marginTop: 22, color: colors.muted, fontSize: 12, lineHeight: 18 },
});
