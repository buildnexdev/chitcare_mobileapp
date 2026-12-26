import { useCallback } from 'react';
import { RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { memberApi } from '../../src/api/memberApp';
import { colors, money } from '../../src/theme';
import type { MemberReceipt } from '../../src/types';
import { Card, Chip, Empty, IconBadge, Loading, Row, Screen } from '../../src/ui';
import { useMemberQuery } from '../../src/useMemberQuery';

export default function ReceiptsScreen() {
  const loader = useCallback((token: string) => memberApi.receipts(token), []);
  const { data, error, loading, reload } = useMemberQuery(loader);

  if (loading && !data) return <Loading />;

  return (
    <Screen>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={() => void reload()} tintColor={colors.blue} />}
      >
        {error ? <Text style={styles.error}>{error}</Text> : null}
        {!data?.length ? <Empty text="No payment receipts yet." icon="receipt-outline" /> : null}
        {data?.map((item: MemberReceipt, index) => (
          <Card key={item.receiptId} delay={index * 70}>
            <View style={styles.head}>
              <IconBadge name="document-text-outline" />
              <View style={styles.headCopy}>
                <Text style={styles.number}>{item.receiptNumber}</Text>
                <Text style={styles.group}>{item.groupName}</Text>
              </View>
              <Chip label={item.mode} />
            </View>
            <Row label="Amount" value={money(item.amount)} />
            <Row label="Date" value={item.date} />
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
  number: { fontWeight: '800', color: colors.navy, fontSize: 16 },
  group: { color: colors.muted, marginTop: 2, fontSize: 13 },
});
