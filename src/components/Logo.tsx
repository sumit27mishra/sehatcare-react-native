import { Ionicons } from '@expo/vector-icons';
import { Text, View } from 'react-native';
import { colors } from '../theme';

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 9 }}>
      <View style={{ width: compact ? 30 : 42, height: compact ? 30 : 42, borderRadius: 12, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' }}>
        <Ionicons name="shield-checkmark" size={compact ? 17 : 23} color="#fff" />
      </View>
      <Text style={{ fontSize: compact ? 18 : 24, fontWeight: '800', color: colors.primaryDark }}>SehatCare</Text>
    </View>
  );
}
