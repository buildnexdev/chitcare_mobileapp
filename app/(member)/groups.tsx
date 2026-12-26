import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
// Home header uses the member avatar, not BrandLogo.
import { useCallback } from 'react';
import { Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { memberApi } from '../../src/api/memberApp';
import { useAuth } from '../../src/auth/AuthContext';
import { FadeIn } from '../../src/motion';
import { colors, money, shadow } from '../../src/theme';
import type { MemberGroup } from '../../src/types';
import { Card, Chip, Empty, IconBadge, Loading, Screen } from '../../src/ui';
import { useMemberQuery } from '../../src/useMemberQuery';

export default function GroupsScreen() {
  const insets = useSafeAreaInsets();
  const { session } = useAuth();
  const loader = useCallback((token: string) => memberApi.groups(token), []);
  const { data, error, loading, reload } = useMemberQuery(loader);
  const memberName = session?.member.memberName ?? 'there';
  const initial = memberName.trim().charAt(0).toUpperCase() || 'M';
  const running = data?.filter((g) => g.status === 'Running').length ?? 0;
  const monthly = data?.reduce((sum, g) => sum + g.monthlySubscription, 0) ?? 0;

  if (loading && !data) return <Loading />;

  return (
    <Screen>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 12 }}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={() => void reload()} tintColor={colors.blue} />}
      >
        <FadeIn style={[styles.hero, { paddingTop: insets.top + 8 }, shadow]}>
          <Pressable onPress={() => router.navigate('/profile')} style={styles.avatar}>
            <Text style={styles.initial}>{initial}</Text>
          </Pressable>
          <View style={styles.heroCopy}>
            <Text style={styles.hello}>Welcome back</Text>
            <Text style={styles.name}>{memberName}</Text>
          </View>
          <View style={styles.bell}>
            <Ionicons name="notifications-outline" size={20} color={colors.blue} />
          </View>
        </FadeIn>

        <View style={styles.stats}>
          <FadeIn delay={80} style={[styles.stat, shadow]}>
            <Ionicons name="layers" size={18} color={colors.blue} />
            <Text style={styles.statValue}>{data?.length ?? 0}</Text>
            <Text style={styles.statLabel}>Groups</Text>
          </FadeIn>
          <FadeIn delay={140} style={[styles.stat, shadow]}>
            <Ionicons name="flash" size={18} color={colors.ok} />
            <Text style={styles.statValue}>{running}</Text>
            <Text style={styles.statLabel}>Running</Text>
          </FadeIn>
          <FadeIn delay={200} style={[styles.stat, shadow]}>
            <Ionicons name="cash-outline" size={18} color={colors.warn} />
            <Text style={styles.statValue}>{money(monthly)}</Text>
            <Text style={styles.statLabel}>Monthly</Text>
          </FadeIn>
        </View>

        <Text style={styles.section}>Your chit groups</Text>
        {error ? <Text style={styles.error}>{error}</Text> : null}
        {!data?.length ? <Empty text="No groups found for this member." icon="people-outline" /> : null}
        {data?.map((group: MemberGroup, index) => (
          <Card key={group.groupId} delay={220 + index * 70}>
            <View style={styles.head}>
              <IconBadge name="people-outline" />
              <View style={styles.headCopy}>
                <Text style={styles.groupName}>{group.groupName}</Text>
                <Text style={styles.code}>{group.groupCode}</Text>
              </View>
              <Chip label={group.status} tone={group.status === 'Running' ? 'ok' : 'muted'} />
            </View>
            <View style={styles.metrics}>
              <View style={styles.metric}>
                <Ionicons name="diamond-outline" size={14} color={colors.blue} />
                <Text style={styles.metricLabel}>Chit value</Text>
                <Text style={styles.metricValue}>{money(group.chitValue)}</Text>
              </View>
              <View style={styles.metric}>
                <Ionicons name="calendar-outline" size={14} color={colors.blue} />
                <Text style={styles.metricLabel}>Monthly</Text>
                <Text style={styles.metricValue}>{money(group.monthlySubscription)}</Text>
              </View>
              <View style={styles.metric}>
                <Ionicons name="ticket-outline" size={14} color={colors.blue} />
                <Text style={styles.metricLabel}>Ticket</Text>
                <Text style={styles.metricValue}>{group.ticketNumber || '—'}</Text>
              </View>
            </View>
          </Card>
        ))}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: '#fff',
    borderRadius: 22,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: colors.blue,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initial: { color: '#fff', fontSize: 22, fontWeight: '800' },
  heroCopy: { flex: 1 },
  hello: { color: colors.muted, fontWeight: '700', fontSize: 13 },
  name: { color: colors.navy, fontWeight: '800', fontSize: 20, marginTop: 2 },
  bell: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: colors.blueSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stats: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  stat: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 12,
    gap: 4,
  },
  statValue: { fontWeight: '800', color: colors.navy, fontSize: 15 },
  statLabel: { color: colors.muted, fontSize: 11, fontWeight: '700' },
  section: {
    fontWeight: '800',
    color: colors.navy,
    marginBottom: 10,
    fontSize: 16,
  },
  error: { color: colors.danger, marginBottom: 8, fontWeight: '600' },
  head: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  headCopy: { flex: 1 },
  groupName: { fontWeight: '800', color: colors.navy, fontSize: 16 },
  code: { color: colors.muted, marginTop: 2, fontSize: 12, fontWeight: '600' },
  metrics: {
    flexDirection: 'row',
    marginTop: 14,
    backgroundColor: colors.page,
    borderRadius: 14,
    padding: 12,
    gap: 8,
  },
  metric: { flex: 1, gap: 4 },
  metricLabel: { color: colors.muted, fontSize: 11, fontWeight: '700' },
  metricValue: { color: colors.ink, fontWeight: '800', fontSize: 13 },
});
