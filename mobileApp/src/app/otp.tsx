import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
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
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { MailIcon } from '@/components/bgo/Icons';
import { BackButton, PrimaryButton } from '@/components/bgo/SharedUI';
import { useApp } from '@/context/AppContext';
import { usePartner } from '@/context/PartnerContext';
import { Colors, Radii, Shadows } from '@/theme/bgo';

export default function OtpScreen() {
  const { selectedService, maskedPhone, showToast } = useApp();
  const { isRegistered } = usePartner();
  const [otp, setOtp] = useState('');
  const insets = useSafeAreaInsets();

  const handleVerify = () => {
    const clean = otp.replace(/\D/g, '');
    if (clean.length !== 6) {
      showToast('Please enter a 6-digit OTP code');
      return;
    }
    if (selectedService === 'agent') {
      if (isRegistered) {
        router.replace('/partner/dashboard');
        showToast('Welcome back! Logged in as Delivery Partner');
      } else {
        router.replace('/partner/register-overview');
        showToast('OTP verified! Complete your 4-step registration');
      }
      return;
    }
    router.replace('/home');
    showToast('OTP verified successfully (demo)');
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
          <BackButton onPress={() => router.back()} />

          <View style={styles.hero}>
            <View style={styles.iconBadge}>
              <MailIcon size={34} color={Colors.green} strokeWidth={2.1} />
            </View>
            <Text style={styles.heading}>Verify your number</Text>
            <Text style={styles.sub}>Enter the 6-digit code sent to</Text>
            <Text style={styles.phone}>{maskedPhone}</Text>
          </View>

          <View style={styles.form}>
            <Text style={styles.label}>One-time password</Text>
            <TextInput
              value={otp}
              onChangeText={(t) => setOtp(t.replace(/\D/g, '').slice(0, 6))}
              placeholder="······"
              placeholderTextColor={Colors.mutedLight}
              keyboardType="number-pad"
              maxLength={6}
              style={[styles.otpInput, Shadows.card]}
            />

            <PrimaryButton label="Verify & continue →" onPress={handleVerify} style={styles.cta} />

            <Pressable
              onPress={() => showToast('New OTP sent (demo)')}
              style={styles.resendBtn}>
              <Text style={styles.resendText}>Resend code</Text>
            </Pressable>

            <Text style={styles.demoNote}>For this demo, enter any 6-digit code.</Text>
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
  topBrandText: {
    fontSize: 18,
    fontWeight: '900',
    fontStyle: 'italic',
    color: Colors.greenDark,
    letterSpacing: -0.4,
  },
  hero: {
    alignItems: 'center',
    marginTop: 28,
    marginBottom: 28,
  },
  iconBadge: {
    width: 82,
    height: 82,
    borderRadius: 26,
    backgroundColor: Colors.tintGreenMid,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 22,
  },
  heading: {
    fontSize: 27,
    fontWeight: '800',
    color: Colors.ink,
    letterSpacing: -0.6,
  },
  sub: {
    fontSize: 14.5,
    color: Colors.muted,
    marginTop: 8,
  },
  phone: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.ink,
    marginTop: 3,
  },
  form: {
    gap: 12,
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.inkSoft,
  },
  otpInput: {
    height: 60,
    borderRadius: Radii.lg,
    borderWidth: 1,
    borderColor: Colors.borderField,
    backgroundColor: Colors.white,
    textAlign: 'center',
    fontSize: 24,
    fontWeight: '800',
    color: Colors.ink,
    letterSpacing: 14,
  },
  cta: {
    marginTop: 6,
  },
  resendBtn: {
    alignItems: 'center',
    paddingVertical: 10,
  },
  resendText: {
    color: Colors.green,
    fontSize: 14.5,
    fontWeight: '800',
  },
  demoNote: {
    textAlign: 'center',
    fontSize: 13.5,
    color: Colors.muted,
  },
});
