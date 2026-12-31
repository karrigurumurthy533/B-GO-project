import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useRef, useState, type ComponentRef } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ArrowLeftIcon, CheckIcon } from '@/components/bgo/Icons';
import { PartnerBtn, PartnerColors } from '@/components/partner/PartnerUI';
import { useApp } from '@/context/AppContext';
import { usePartner } from '@/context/PartnerContext';

export default function PartnerOtpScreen() {
  const { kyc } = usePartner();
  const { showToast } = useApp();
  const [digits, setDigits] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(23);
  const refs = useRef<(ComponentRef<typeof TextInput> | null)[]>([]);
  const insets = useSafeAreaInsets();

  useEffect(() => {
    if (timer <= 0) return;
    const t = setTimeout(() => setTimer((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [timer]);

  const handleChange = (idx: number, val: string) => {
    const clean = val.replace(/\D/g, '').slice(-1);
    const next = [...digits];
    next[idx] = clean;
    setDigits(next);
    if (clean && idx < 5) {
      refs.current[idx + 1]?.focus();
    }
  };

  const handleVerify = () => {
    const code = digits.join('');
    if (code.length < 6) {
      showToast('Enter any 6-digit OTP (demo)');
      return;
    }
    router.push('/partner/register-overview');
  };

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.flex}>
        <View
          style={[
            styles.content,
            { paddingTop: Math.max(insets.top, 14) + 6, paddingBottom: Math.max(insets.bottom, 16) + 20 },
          ]}>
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

          <Text style={styles.title}>Verify OTP</Text>
          <Text style={styles.sub}>
            Enter the 6-digit code sent to{'\n'}+91 {kyc.mobile}
          </Text>

          <View style={styles.boxes}>
            {digits.map((d, i) => (
              <TextInput
                key={i}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                value={d}
                onChangeText={(val) => handleChange(i, val)}
                keyboardType="number-pad"
                maxLength={1}
                placeholder="•"
                placeholderTextColor="#b6bdb1"
                style={[styles.box, d ? styles.boxFilled : null]}
              />
            ))}
          </View>

          <Pressable
            disabled={timer > 0}
            onPress={() => {
              setTimer(30);
              showToast('New OTP sent (demo)');
            }}>
            <Text style={styles.resend}>
              {timer > 0
                ? `Resend OTP in 00:${timer < 10 ? `0${timer}` : timer}`
                : 'Resend OTP'}
            </Text>
          </Pressable>

          <PartnerBtn label="Verify & Continue" onPress={handleVerify} />
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#ffffff' },
  flex: { flex: 1 },
  content: { flex: 1, paddingHorizontal: 22, gap: 16 },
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
  title: { fontSize: 25, fontWeight: '900', color: PartnerColors.ink, textAlign: 'center' },
  sub: { fontSize: 14, color: PartnerColors.muted, textAlign: 'center', lineHeight: 20, marginTop: -8 },
  boxes: { flexDirection: 'row', justifyContent: 'space-between', gap: 8, marginTop: 8 },
  box: {
    flex: 1,
    height: 54,
    borderRadius: 12,
    borderWidth: 1.3,
    borderColor: '#d4d8cd',
    textAlign: 'center',
    fontSize: 21,
    fontWeight: '800',
    color: PartnerColors.ink,
    backgroundColor: '#fcfcfa',
  },
  boxFilled: { borderColor: PartnerColors.primary, backgroundColor: PartnerColors.primarySoft },
  resend: {
    textAlign: 'center',
    fontSize: 13.5,
    fontWeight: '700',
    color: PartnerColors.primary,
    marginVertical: 4,
  },
});
