import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { BrandLogo } from './BrandLogo';
import { FadeIn, Pulse } from './motion';
import { colors } from './theme';

export function Splash() {
  return (
    <LinearGradient colors={[colors.navy, '#102a54', colors.blue]} style={styles.wrap}>
      <StatusBar style="light" />
      <FadeIn>
        <Pulse>
          <View style={styles.logoWrap}>
            <BrandLogo variant="lockup" size={176} />
          </View>
        </Pulse>
      </FadeIn>
      <FadeIn delay={280}>
        <Text style={styles.loading}>Loading…</Text>
      </FadeIn>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoWrap: {
    backgroundColor: 'transparent',
    shadowColor: '#e8c547',
    shadowOpacity: 0.35,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 6 },
  },
  loading: {
    marginTop: 22,
    color: 'rgba(255,255,255,0.85)',
    fontWeight: '700',
    letterSpacing: 1.6,
    textTransform: 'uppercase',
    fontSize: 12,
  },
});
