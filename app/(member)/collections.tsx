import { useCallback } from 'react';
import { RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { memberApi } from '../../src/api/memberApp';
import { colors, money } from '../../src/theme';
import type { MemberCollection } from '../../src/types';
import { Card, Chip, Empty, IconBadge, Loading, Row, Screen } from '../../src/ui';
import { useMemberQuery } from '../../src/useMemberQuery';

export default function CollectionsScreen() {
  const loader = useCallback((token: string) => memberApi.collections(token), []);
  const { data, error, loading, reload } = useMemberQuery(loader);

  if (loading && !data) return <Loading />;

  return (
    <Screen>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={() => void reload()} tintColor={colors.blue} />}
      >
        {error ? <Text style={styles.error}>{error}</Text> : null}
        {!data?.length ? <Empty text="No collections yet." icon="wallet-outline" /> : null}
        {data?.map((item: MemberCollection, index) => (
          <Card key={item.id} delay={index * 70}>
            <View style={styles.head}>
              <IconBadge name="checkmark-circle-outline" tone="ok" />
              <View style={styles.headCopy}>
                <Text style={styles.amount}>{money(item.amount)}</Text>
                <Text style={styles.group}>{item.groupName}</Text>
              </View>
              <Chip label={item.status} tone="ok" />
            </View>
            <Row label="Date" value={item.date} />
            <Row label="Mode" value={item.mode} />
          </Card>
        ))}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  error: { color: colors.danger, marginBottom: 8, fontWeight: '600' },
  head: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 4 },
  headCopy: { flex: 1 },
  amount: { fontWeight: '800', color: colors.navy, fontSize: 20 },
  group: { color: colors.muted, marginTop: 2, fontSize: 13 },
});
