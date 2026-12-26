import { Redirect, Tabs } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { MemberTabBar } from '../../src/MemberTabBar';
import { useAuth } from '../../src/auth/AuthContext';
import { colors } from '../../src/theme';

export default function MemberLayout() {
  const { session, ready } = useAuth();
  if (ready && !session) {
    return <Redirect href="/login" />;
  }

  return (
    <>
      <StatusBar style="dark" />
      <Tabs
        tabBar={(props) => <MemberTabBar {...props} />}
        screenOptions={{
          headerStyle: {
            backgroundColor: colors.page,
            elevation: 0,
            shadowOpacity: 0,
            borderBottomWidth: 0,
          },
          headerTitleStyle: {
            fontWeight: '800',
            color: colors.navy,
            fontSize: 20,
          },
          headerShadowVisible: false,
        }}
      >
        <Tabs.Screen name="groups" options={{ headerShown: false }} />
        <Tabs.Screen name="collections" options={{ title: 'Collections' }} />
        <Tabs.Screen name="dues" options={{ title: 'Dues' }} />
        <Tabs.Screen name="receipts" options={{ title: 'Receipts' }} />
        <Tabs.Screen name="profile" options={{ title: 'Profile' }} />
      </Tabs>
    </>
  );
}
