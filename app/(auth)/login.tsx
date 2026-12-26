import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Redirect, router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BrandLogo } from '../../src/BrandLogo';
import { useAuth } from '../../src/auth/AuthContext';
import { MOCK_PASSWORD } from '../../src/mock/memberData';
import { FadeIn, FloatY, Pulse } from '../../src/motion';
import { colors, shadow } from '../../src/theme';
import { PrimaryButton } from '../../src/ui';

const MOCK = process.env.EXPO_PUBLIC_MEMBER_MOCK === '1';

const RUPEES = [
  { left: '8%', top: 40, size: 22, delay: 0 },
  { left: '78%', top: 70, size: 18, delay: 400 },
  { left: '18%', top: 160, size: 16, delay: 800 },
  { left: '86%', top: 210, size: 26, delay: 200 },
  { left: '6%', top: 300, size: 14, delay: 600 },
  { left: '72%', top: 340, size: 20, delay: 1000 },
];

export default function LoginScreen() {
  const { session, login } = useAuth();
  const [mobileNumber, setMobileNumber] = useState('');
  const [password, setPassword] = useState('');
  const [hidePassword, setHidePassword] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  if (session) {
    return <Redirect href="/groups" />;
  }

  const onSubmit = async () => {
    setError(null);
    setBusy(true);
    try {
      await login(mobileNumber.trim(), password);
      router.replace('/groups');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to sign in.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <LinearGradient colors={[colors.navy, '#102a54', colors.blue]} style={styles.flex}>
      <StatusBar style="light" />
      {RUPEES.map((item, index) => (
        <FloatY
          key={index}
          delay={item.delay}
          distance={18}
          duration={2600 + index * 180}
          style={[styles.rupee, { left: item.left, top: item.top }]}
        >
          <Text style={[styles.rupeeText, { fontSize: item.size }]}>₹</Text>
        </FloatY>
      ))}

      <SafeAreaView style={styles.flex} edges={['top', 'bottom']}>
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 8 : 0}
        >
          <ScrollView
            style={styles.flex}
            contentContainerStyle={styles.scroll}
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="on-drag"
            automaticallyAdjustKeyboardInsets
          >
            <FadeIn>
              <View style={styles.hero}>
                <Pulse>
                  <View style={styles.logoGlow}>
                    <BrandLogo variant="lockup" size={156} />
                  </View>
                </Pulse>
                <Text style={styles.tag}>Save with a group. Grow with trust.</Text>
              </View>
            </FadeIn>

            <FadeIn delay={180} style={[styles.card, shadow]}>
              <Text style={styles.cardTitle}>Member sign in</Text>
              <Text style={styles.lead}>Use your registered mobile number and password.</Text>

              <Text style={styles.label}>Mobile number</Text>
              <View style={styles.field}>
                <Ionicons name="call-outline" size={18} color={colors.blue} />
                <TextInput
                  style={styles.input}
                  keyboardType="phone-pad"
                  maxLength={10}
                  value={mobileNumber}
                  onChangeText={setMobileNumber}
                  placeholder="10-digit number"
                  placeholderTextColor={colors.muted}
                  autoComplete="tel"
                  returnKeyType="next"
                />
              </View>

              <Text style={styles.label}>Password</Text>
              <View style={styles.field}>
                <Ionicons name="lock-closed-outline" size={18} color={colors.blue} />
                <TextInput
                  style={styles.input}
                  secureTextEntry={hidePassword}
                  value={password}
                  onChangeText={setPassword}
                  placeholder="Password"
                  placeholderTextColor={colors.muted}
                  returnKeyType="done"
                  onSubmitEditing={() => void onSubmit()}
                />
                <Pressable onPress={() => setHidePassword((v) => !v)} hitSlop={8}>
                  <Ionicons
                    name={hidePassword ? 'eye-outline' : 'eye-off-outline'}
                    size={18}
                    color={colors.muted}
                  />
                </Pressable>
              </View>

              {error ? <Text style={styles.error}>{error}</Text> : null}
              {MOCK ? (
                <Text style={styles.hint}>Demo: any 10-digit number · {MOCK_PASSWORD}</Text>
              ) : null}

              <PrimaryButton
                icon="arrow-forward-circle"
                label={busy ? 'Signing in…' : 'Continue'}
                onPress={() => void onSubmit()}
                disabled={busy}
              />
            </FadeIn>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  rupee: {
    position: 'absolute',
  },
  rupeeText: {
    color: 'rgba(255,255,255,0.16)',
    fontWeight: '800',
  },
  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 22,
    paddingBottom: 48,
  },
  hero: {
    alignItems: 'center',
    marginBottom: 22,
  },
  logoGlow: {
    backgroundColor: 'transparent',
    shadowColor: '#e8c547',
    shadowOpacity: 0.35,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 6 },
  },
  tag: {
    marginTop: 16,
    color: 'rgba(255,255,255,0.86)',
    textAlign: 'center',
    lineHeight: 22,
    fontWeight: '600',
    fontSize: 15,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 22,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.navy,
  },
  lead: {
    color: colors.muted,
    marginTop: 6,
    marginBottom: 8,
    lineHeight: 20,
  },
  label: {
    fontWeight: '700',
    color: colors.ink,
    marginTop: 12,
    marginBottom: 6,
    fontSize: 13,
  },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 14,
    paddingHorizontal: 12,
    backgroundColor: colors.page,
  },
  input: {
    flex: 1,
    paddingVertical: 12,
    color: colors.ink,
    fontSize: 16,
  },
  error: {
    color: colors.danger,
    marginTop: 10,
    fontWeight: '600',
  },
  hint: {
    color: colors.muted,
    marginTop: 10,
    fontSize: 12,
  },
});
