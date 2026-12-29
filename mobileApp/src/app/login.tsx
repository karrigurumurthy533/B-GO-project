import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { IndiaFlagIcon } from '@/components/bgo/Icons';
import { BackButton, PrimaryButton, SecondaryButton } from '@/components/bgo/SharedUI';
import { useApp } from '@/context/AppContext';
import { BgoImages } from '@/data/bgo';
import { Colors, Radii, Shadows } from '@/theme/bgo';

export default function LoginScreen() {
  const { phone, setPhone, showToast } = useApp();
  const [mode, setMode] = useState<'otp' | 'password'>('otp');
  const [mobileInput, setMobileInput] = useState(phone === '9876543210' ? '' : phone);
  const [password, setPassword] = useState('');
  const insets = useSafeAreaInsets();

  const handleSubmit = () => {
    if (mode === 'otp') {
      const digits = mobileInput.replace(/\D/g, '');
      if (digits.length !== 10) {
        showToast('Please enter a valid 10-digit mobile number');
        return;
      }
      setPhone(digits);
      router.push('/otp');
    } else {
      if (!password.trim()) {
        showToast('Please enter your password');
        return;
      }
      router.replace('/home');
      showToast('Logged in successfully (demo)');
    }
  };

  return (
    <LinearGradient
      colors={[Colors.tintBannerTop, Colors.white, Colors.canvasGreen]}
      locations={[0, 0.28, 1]}
      style={styles.root}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.flex}>
        <ScrollView
          contentContainerStyle={[
            styles.content,
            {
              paddingTop: Math.max(insets.top, 12) + 8,
              paddingBottom: Math.max(insets.bottom, 16) + 20,
            },
          ]}
          keyboardShouldPersistTaps="handled">
          <BackButton onPress={() => router.replace('/choose-service')} />

          <View style={styles.logoWrap}>
            <View style={[styles.logoRing, Shadows.card]}>
              <Image source={BgoImages.logo} style={styles.logo} resizeMode="contain" />
            </View>
            <Text style={styles.heading}>Welcome Back</Text>
            <Text style={styles.subtitle}>Log in to continue</Text>
          </View>

          <View style={styles.form}>
            <Text style={styles.label}>{mode === 'otp' ? 'Mobile number' : 'Password'}</Text>

            <View style={styles.fieldRow}>
              <View style={styles.prefix}>
                <IndiaFlagIcon width={21} height={14} />
                <Text style={styles.prefixCode}>+91</Text>
              </View>
              <View style={styles.prefixDivider} />
              {mode === 'otp' ? (
                <TextInput
                  value={mobileInput}
                  onChangeText={(t) => setMobileInput(t.replace(/\D/g, '').slice(0, 10))}
                  placeholder="Enter mobile number"
                  placeholderTextColor={Colors.mutedLight}
                  keyboardType="phone-pad"
                  maxLength={10}
                  style={styles.input}
                />
              ) : (
                <TextInput
                  value={password}
                  onChangeText={setPassword}
                  placeholder="Enter your password"
                  placeholderTextColor={Colors.mutedLight}
                  secureTextEntry
                  style={styles.input}
                />
              )}
            </View>

            <Text style={styles.helper}>
              {mode === 'otp'
                ? 'We’ll send a one-time password to verify your number.'
                : 'Enter the password linked to your account.'}
            </Text>

            <PrimaryButton
              label={mode === 'otp' ? 'Get OTP →' : 'Log in →'}
              onPress={handleSubmit}
              style={styles.primaryBtn}
            />

            <View style={styles.orRow}>
              <View style={styles.orLine} />
              <Text style={styles.orText}>or</Text>
              <View style={styles.orLine} />
            </View>

            <SecondaryButton
              label={mode === 'otp' ? 'Login with password' : 'Use mobile number instead'}
              onPress={() => setMode((m) => (m === 'otp' ? 'password' : 'otp'))}
            />
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>
              By continuing, you agree to B-GO’s{' '}
              <Text
                style={styles.footerLink}
                onPress={() => showToast('Terms of service (demo)')}>
                Terms
              </Text>{' '}
              and{' '}
              <Text
                style={styles.footerLink}
                onPress={() => showToast('Privacy policy (demo)')}>
                Privacy Policy
              </Text>
              .
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  flex: { flex: 1 },
  content: {
    paddingHorizontal: 22,
    flexGrow: 1,
  },
  logoWrap: {
    alignItems: 'center',
    marginTop: 18,
    marginBottom: 28,
  },
  logoRing: {
    width: 108,
    height: 108,
    borderRadius: 54,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#edf5ef',
  },
  logo: {
    width: 96,
    height: 96,
    borderRadius: 48,
  },
  heading: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors.ink,
    letterSpacing: -0.6,
  },
  subtitle: {
    fontSize: 15,
    color: Colors.muted,
    marginTop: 4,
  },
  form: {
    gap: 10,
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.inkSoft,
  },
  fieldRow: {
    height: 54,
    borderRadius: Radii.lg,
    borderWidth: 1,
    borderColor: Colors.borderField,
    backgroundColor: Colors.white,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    ...Shadows.card,
  },
  prefix: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  prefixCode: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.ink,
  },
  prefixDivider: {
    width: 1,
    height: 22,
    backgroundColor: Colors.borderField,
    marginHorizontal: 12,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: Colors.ink,
    paddingVertical: 0,
  },
  helper: {
    fontSize: 12.5,
    color: Colors.muted,
    marginTop: 2,
  },
  primaryBtn: {
    marginTop: 12,
  },
  orRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginVertical: 14,
  },
  orLine: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.borderLight,
  },
  orText: {
    fontSize: 13,
    color: Colors.mutedLight,
    fontWeight: '600',
  },
  footer: {
    marginTop: 'auto',
    paddingTop: 28,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12.5,
    color: Colors.muted,
    textAlign: 'center',
    lineHeight: 18,
  },
  footerLink: {
    color: Colors.green,
    fontWeight: '700',
  },
});
