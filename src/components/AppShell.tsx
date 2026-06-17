import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { KeyboardAvoidingView, Platform, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors, spacing } from '../theme';
import type { Role } from '../types';
import { BottomNav } from './BottomNav';
import { Logo } from './Logo';

export function AppShell({ role, title, subtitle, showBack = true, showBottomNav = true, children }: React.PropsWithChildren<{ role: Role; title: string; subtitle?: string; showBack?: boolean; showBottomNav?: boolean }>) {
  const router = useRouter();
  const goBack = () => {
    if (Platform.OS === 'web') {
      const browser = globalThis as { history?: { length: number; back: () => void }; location?: { assign: (url: string) => void } };
      if (browser.history && browser.history.length > 1) {
        browser.history.back();
      } else {
        browser.location?.assign('/');
      }
      return;
    }
    router.back();
  };
  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView style={styles.safe} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.header}>
          <View style={styles.headerTop}>
            {showBack ? <Pressable onPress={goBack} style={styles.iconButton}><Ionicons name="arrow-back" size={21} color={colors.text} /></Pressable> : <Logo compact />}
            <View style={{ flex: 1 }} />
            <Pressable style={styles.iconButton}><Ionicons name="notifications-outline" size={21} color={colors.text} /></Pressable>
          </View>
          {showBack ? <Text style={styles.title}>{title}</Text> : null}
          {showBack && subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        </View>
        <ScrollView style={styles.scroll} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          {children}
        </ScrollView>
        {showBottomNav ? <BottomNav role={role} /> : null}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  header: { paddingHorizontal: spacing.md, paddingTop: 8, paddingBottom: 10, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: colors.border },
  headerTop: { flexDirection: 'row', alignItems: 'center', minHeight: 40 },
  iconButton: { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background },
  title: { marginTop: 6, fontSize: 24, fontWeight: '800', color: colors.text },
  subtitle: { marginTop: 5, color: colors.muted, lineHeight: 20 },
  scroll: { flex: 1 },
  content: { padding: spacing.md, paddingBottom: spacing.xl, gap: spacing.md },
});
