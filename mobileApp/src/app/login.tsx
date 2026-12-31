import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { IndiaFlagIcon } from '@/components/bgo/Icons';
import { BackButton, BgoLogoBadge, PrimaryButton } from '@/components/bgo/SharedUI';
import { useApp } from '@/context/AppContext';
import { BgoImages } from '@/data/bgo';
import { Colors, Radii, Shadows } from '@/theme/bgo';

export default function LoginScreen() {
  const { phone, setPhone, showToast } = useApp();
  const [mobileInput, setMobileInput] = useState(phone === '9876543210' ? '' : phone);
  const insets = useSafeAreaInsets();

  const handleGetOtp = () => {
    const digits = mobileInput.replace(/\D/g, '');
    if (digits.length !== 10) {
      showToast('Please enter a valid 10-digit mobile number');
      return;
    }
    setPhone(digits);
    router.push('/otp');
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
          <View style={styles.topBrandRow}>
            <BackButton onPress={() => router.replace('/choose-service')} />
            <BgoLogoBadge size={32} />
          </View>

          <View style={styles.logoWrap}>
            <View style={[styles.logoRing, Shadows.card]}>
              <Image source={BgoImages.logo} style={styles.logo} resizeMode="contain" />
            </View>
            <Text style={styles.heading}>Welcome Back</Text>
            <Text style={styles.subtitle}>Log in with OTP to continue</Text>
          </View>

          <View style={styles.form}>
            <Text style={styles.label}>Mobile number</Text>

            <View style={styles.fieldRow}>
              <View style={styles.prefix}>
                <IndiaFlagIcon width={21} height={14} />
                <Text style={styles.prefixCode}>+91</Text>
              </View>
              <View style={styles.prefixDivider} />
              <TextInput
                value={mobileInput}
                onChangeText={(t) => setMobileInput(t.replace(/\D/g, '').slice(0, 10))}
                placeholder="Enter mobile number"
                placeholderTextColor={Colors.mutedLight}
                keyboardType="phone-pad"
                maxLength={10}
                style={styles.input}
                returnKeyType="done"
                onSubmitEditing={handleGetOtp}
              />
            </View>

            <Text style={styles.helper}>
              We’ll send a 6-digit one-time password (OTP) to verify your number.
            </Text>

            <PrimaryButton
              label="Get OTP →"
              onPress={handleGetOtp}
              style={styles.primaryBtn}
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
  topBrandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logoWrap: {
    alignItems: 'center',
    marginTop: 22,
    marginBottom: 30,
  },
  logoRing: {
    width: 112,
    height: 112,
    borderRadius: 56,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#edf5ef',
  },
  logo: {
    width: 100,
    height: 100,
    borderRadius: 50,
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
    lineHeight: 18,
  },
  primaryBtn: {
    marginTop: 14,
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
