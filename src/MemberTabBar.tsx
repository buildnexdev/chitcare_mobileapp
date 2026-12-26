import { Ionicons } from '@expo/vector-icons';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { router } from 'expo-router';
import type { ComponentProps } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, shadow } from './theme';

type IconName = ComponentProps<typeof Ionicons>['name'];

const ICONS: Record<string, { on: IconName; off: IconName; label: string }> = {
    groups: { on: 'people', off: 'people-outline', label: 'Groups' },
    collections: { on: 'wallet', off: 'wallet-outline', label: 'Paid' },
    dues: { on: 'alert-circle', off: 'alert-circle-outline', label: 'Dues' },
    receipts: { on: 'receipt', off: 'receipt-outline', label: 'Receipts' },
    profile: { on: 'person', off: 'person-outline', label: 'Profile' },
  };

export function MemberTabBar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.wrap, { paddingBottom: Math.max(insets.bottom, 10) }]}>
      <View style={[styles.bar, shadow]}>
        {state.routes.map((route, index) => {
          const meta = ICONS[route.name] ?? {
            on: 'ellipse' as const,
            off: 'ellipse-outline' as const,
            label: route.name,
          };
          const focused = state.index === index;
          return (
            <Pressable
              key={route.key}
              style={styles.item}
              onPress={() => {
                if (focused) return;
                if (typeof navigation?.navigate === 'function') {
                  navigation.navigate(route.name);
                  return;
                }
                router.navigate(`/${route.name}`);
              }}
            >
              <View style={[styles.iconWrap, focused && styles.iconWrapOn]}>
                <Ionicons
                  name={focused ? meta.on : meta.off}
                  size={22}
                  color={focused ? '#fff' : colors.muted}
                />
              </View>
              <Text style={[styles.label, focused && styles.labelOn]}>{meta.label}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: colors.page,
    paddingHorizontal: 12,
    paddingTop: 6,
  },
  bar: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 22,
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  item: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapOn: {
    backgroundColor: colors.blue,
  },
  label: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.muted,
  },
  labelOn: {
    color: colors.blue,
  },
});
