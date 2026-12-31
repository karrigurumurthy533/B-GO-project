import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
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

import { ArrowLeftIcon, CheckIcon, IndiaFlagIcon } from '@/components/bgo/Icons';
import { PartnerBtn, PartnerColors } from '@/components/partner/PartnerUI';
import { useApp } from '@/context/AppContext';
import { usePartner } from '@/context/PartnerContext';

export default function PartnerSignupPhoneScreen() {
  const { kyc, updateKyc } = usePartner();
  const { showToast } = useApp();
  const [phone, setPhone] = useState(kyc.mobile);
  const insets = useSafeAreaInsets();

  const handleSend = () => {
    const clean = phone.replace(/\D/g, '').slice(0, 10);
    if (clean.length !== 10) {
      showToast('Enter a valid 10-digit mobile number');
      return;
    }
    updateKyc({ mobile: clean });
    router.push('/partner/otp');
  };

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.flex}>
        <ScrollView
          contentContainerStyle={[
            styles.content,
            { paddingTop: Math.max(insets.top, 14) + 6, paddingBottom: Math.max(insets.bottom, 16) + 20 },
          ]}
          keyboardShouldPersistTaps="handled">
          <Pressable onPress={() => router.back()} style={styles.back}>
            <ArrowLeftIcon size={22} color={PartnerColors.ink} />
          </Pressable>

          <View style={styles.iconCircle}>
            <View style={styles.phoneFrame}>
              <View style={styles.checkBadge}>
                <CheckIcon size={12} color="#fff" strokeWidth={3} />
              </View>
            </View>
          </View>

          <Text style={styles.title}>Create Your Account</Text>
          <Text style={styles.sub}>Enter your mobile number to get started</Text>

          <View style={styles.fieldRow}>
            <IndiaFlagIcon width={22} height={15} />
            <Text style={styles.code}>+91</Text>
            <TextInput
              value={phone}
              onChangeText={(t) => setPhone(t.replace(/\D/g, '').slice(0, 10))}
              placeholder="10-digit mobile number"
              placeholderTextColor="#96a090"
              keyboardType="phone-pad"
              maxLength={10}
              style={styles.input}
            />
          </View>

          <PartnerBtn label="Send OTP" onPress={handleSend} />

          <Text style={styles.terms}>
            By continuing, you agree to our{' '}
            <Text style={styles.link} onPress={() => showToast('Partner Terms (demo)')}>
              Terms &amp; Conditions
            </Text>{' '}
            and{' '}
            <Text style={styles.link} onPress={() => showToast('Privacy Policy (demo)')}>
              Privacy Policy
            </Text>
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#ffffff' },
  flex: { flex: 1 },
  content: { paddingHorizontal: 22, gap: 16 },
  back: { width: 34, height: 34, justifyContent: 'center' },
  iconCircle: {
    width: 108,
    height: 108,
    borderRadius: 54,
    backgroundColor: PartnerColors.primaryTint,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 14,
  },
  phoneFrame: {
    width: 38,
    height: 54,
    borderRadius: 8,
    borderWidth: 2.5,
    borderColor: PartnerColors.primary,
    position: 'relative',
  },
  checkBadge: {
    position: 'absolute',
    right: -10,
    bottom: -4,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: PartnerColors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 25,
    fontWeight: '900',
    color: PartnerColors.ink,
    textAlign: 'center',
    marginTop: 4,
  },
  sub: {
    fontSize: 14,
    color: PartnerColors.muted,
    textAlign: 'center',
    marginTop: -8,
    marginBottom: 8,
  },
  fieldRow: {
    height: 54,
    borderRadius: 12,
    borderWidth: 1.2,
    borderColor: '#d4d8cd',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    gap: 10,
    marginBottom: 6,
  },
  code: { fontSize: 15, fontWeight: '800', color: PartnerColors.ink },
  input: { flex: 1, fontSize: 15.5, fontWeight: '600', color: PartnerColors.ink },
  terms: {
    textAlign: 'center',
    fontSize: 12,
    color: PartnerColors.muted,
    lineHeight: 18,
    marginTop: 4,
  },
  link: { color: PartnerColors.primary, fontWeight: '700' },
});
