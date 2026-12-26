import { useCallback } from 'react';
import { RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { memberApi } from '../../src/api/memberApp';
import { colors, money } from '../../src/theme';
import type { MemberDue } from '../../src/types';
import { Card, Chip, Empty, IconBadge, Loading, Row, Screen } from '../../src/ui';
import { useMemberQuery } from '../../src/useMemberQuery';

export default function DuesScreen() {
  const loader = useCallback((token: string) => memberApi.dues(token), []);
  const { data, error, loading, reload } = useMemberQuery(loader);
  const open = data?.filter((item) => item.balance > 0) ?? [];
  const paid = data?.filter((item) => item.balance <= 0) ?? [];

  if (loading && !data) return <Loading />;

  return (
    <Screen>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={() => void reload()} tintColor={colors.blue} />}
      >
        {error ? <Text style={styles.error}>{error}</Text> : null}
        {!data?.length ? <Empty text="No dues on file." icon="alert-circle-outline" /> : null}
        {open.map((item: MemberDue, index) => (
          <Card key={item.id} delay={index * 70}>
            <View style={styles.head}>
              <IconBadge name="time-outline" tone="warn" />
              <View style={styles.headCopy}>
                <Text style={styles.amount}>{money(item.balance)}</Text>
                <Text style={styles.group}>{item.groupName}</Text>
              </View>
              <Chip label="Due" tone="warn" />
            </View>
            <Row label="Installment" value={`#${item.installmentNo}`} />
            <Row label="Due date" value={item.dueDate} />
            <Row label="Amount" value={money(item.amount)} />
          </Card>
        ))}
        {paid.map((item: MemberDue, index) => (
          <Card key={item.id} delay={(open.length + index) * 70}>
            <View style={styles.head}>
              <IconBadge name="checkmark-circle-outline" tone="ok" />
              <View style={styles.headCopy}>
                <Text style={styles.amount}>{money(item.paid)}</Text>
                <Text style={styles.group}>{item.groupName}</Text>
              </View>
              <Chip label="Paid" tone="ok" />
            </View>
            <Row label="Installment" value={`#${item.installmentNo}`} />
            <Row label="Balance" value={money(0)} />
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
