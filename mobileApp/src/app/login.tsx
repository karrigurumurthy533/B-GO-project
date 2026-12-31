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
import { BackButton, PrimaryButton, SecondaryButton } from '@/components/bgo/SharedUI';
import { useApp } from '@/context/AppContext';
import { usePartner } from '@/context/PartnerContext';
import { BgoImages } from '@/data/bgo';
import { Colors, Radii, Shadows } from '@/theme/bgo';

const ROLE_LABELS = {
  customer: 'Customer',
  agent: 'Delivery Partner',
  vendor: 'Vendor',
} as const;

export default function LoginScreen() {
  const { selectedService, phone, setPhone, showToast } = useApp();
  const { updateKyc, isRegistered } = usePartner();
  const [mobileInput, setMobileInput] = useState(phone === '9876543210' ? '' : phone);
  const insets = useSafeAreaInsets();

  const roleLabel = ROLE_LABELS[selectedService];

  const handleGetOtp = () => {
    const digits = mobileInput.replace(/\D/g, '');
    if (digits.length !== 10) {
      showToast('Please enter a valid 10-digit mobile number');
      return;
    }
    setPhone(digits);
    if (selectedService === 'agent') {
      updateKyc({ mobile: digits });
    }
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
          <View style={styles.topRow}>
            <BackButton onPress={() => router.replace('/choose-service')} />
            <View style={styles.rolePill}>
              <Text style={styles.rolePillText}>{roleLabel}</Text>
            </View>
          </View>

          <View style={styles.logoWrap}>
            <View style={[styles.logoRing, Shadows.card]}>
              <Image source={BgoImages.logo} style={styles.logo} resizeMode="contain" />
            </View>
            <Text style={styles.heading}>Welcome Back</Text>
            <Text style={styles.subtitle}>
              {selectedService === 'agent' && !isRegistered
                ? 'Log in with OTP to register & start delivering'
                : 'Log in with OTP to continue'}
            </Text>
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
              We’ll send a 6-digit OTP to verify your number.
              {selectedService === 'agent' && !isRegistered
                ? ' New delivery partners will complete a quick 4-step registration.'
                : ''}
            </Text>

            <PrimaryButton
              label="Get OTP →"
              onPress={handleGetOtp}
              style={styles.primaryBtn}
            />

            {selectedService === 'agent' ? (
              <>
                <View style={styles.orRow}>
                  <View style={styles.orLine} />
                  <Text style={styles.orText}>new delivery partner?</Text>
                  <View style={styles.orLine} />
                </View>
                <SecondaryButton
                  label="Register as New Partner →"
                  onPress={() => router.push('/partner/register-overview')}
                />
              </>
            ) : null}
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
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rolePill: {
    backgroundColor: Colors.tintGreen,
    borderWidth: 1,
    borderColor: Colors.borderSelected,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: Radii.pill,
  },
  rolePillText: {
    fontSize: 12,
    fontWeight: '800',
    color: Colors.greenDark,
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
    fontSize: 14.5,
    color: Colors.muted,
    marginTop: 4,
    textAlign: 'center',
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
  orRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginVertical: 12,
  },
  orLine: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.borderLight,
  },
  orText: {
    fontSize: 12,
    color: Colors.muted,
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
