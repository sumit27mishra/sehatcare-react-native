import { Link, Stack } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing } from '../src/theme';

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Screen not found' }} />
      <View style={styles.container}>
        <Text style={styles.title}>Screen not found</Text>
        <Text style={styles.message}>The requested SehatCare screen does not exist.</Text>
        <Link href="/" style={styles.link}>Return to role selector</Link>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.lg, backgroundColor: colors.background },
  title: { fontSize: 28, fontWeight: '900', color: colors.text },
  message: { marginTop: 10, color: colors.muted, textAlign: 'center' },
  link: { marginTop: 20, color: colors.primary, fontWeight: '800' },
});
