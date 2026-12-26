import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useAuth } from '../../src/auth/AuthContext';
import { FadeIn } from '../../src/motion';
import { colors, shadow } from '../../src/theme';
import { Card, PrimaryButton, Row, Screen } from '../../src/ui';

export default function ProfileScreen() {
  const { session, logout } = useAuth();
  const member = session?.member;
  const initial = (member?.memberName || 'M').trim().charAt(0).toUpperCase();

  return (
    <Screen>
      <ScrollView showsVerticalScrollIndicator={false}>
        <FadeIn style={[styles.hero, shadow]}>
          <View style={styles.avatar}>
            <Text style={styles.initial}>{initial}</Text>
          </View>
          <Text style={styles.name}>{member?.memberName}</Text>
          <Text style={styles.code}>{member?.memberCode}</Text>
          <View style={styles.pill}>
            <Ionicons name="shield-checkmark" size={14} color={colors.ok} />
            <Text style={styles.pillText}>{member?.status || 'Member'}</Text>
          </View>
        </FadeIn>

        <Card delay={120}>
          <Row label="Mobile" value={member?.mobileNumber || '—'} />
          <Row label="Email" value={member?.email || '—'} />
          <Row label="Branch" value={member?.branchName || '—'} />
          <Row label="Father / husband" value={member?.fatherHusbandName || '—'} />
          <Row label="Address" value={member?.address || '—'} />
        </Card>

        <PrimaryButton
          icon="log-out-outline"
          label="Sign out"
          onPress={() => {
            void logout().then(() => router.replace('/login'));
          }}
        />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: '#fff',
    borderRadius: 24,
    paddingVertical: 24,
    alignItems: 'center',
    marginBottom: 12,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 24,
    backgroundColor: colors.blue,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initial: { color: '#fff', fontSize: 28, fontWeight: '800' },
  name: { marginTop: 12, fontSize: 22, fontWeight: '800', color: colors.navy },
  code: { marginTop: 4, color: colors.muted, fontWeight: '700' },
  pill: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#d1fae5',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  pillText: { color: colors.ok, fontWeight: '800', fontSize: 12 },
});
