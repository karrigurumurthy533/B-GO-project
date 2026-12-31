import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useRef, useState, type ComponentRef } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CheckIcon, WalletIcon } from '@/components/bgo/Icons';
import { PartnerBtn, PartnerColors, PartnerHeader } from '@/components/partner/PartnerUI';
import { useApp } from '@/context/AppContext';
import { usePartner } from '@/context/PartnerContext';

export default function PartnerCollectPaymentScreen() {
  const { activeOrder, completeDelivery } = usePartner();
  const { showToast } = useApp();
  const [otp, setOtp] = useState(['4', '8', '2', '1']);
  const refs = useRef<(ComponentRef<typeof TextInput> | null)[]>([]);
  const insets = useSafeAreaInsets();

  const handleDigit = (idx: number, val: string) => {
    const clean = val.replace(/\D/g, '').slice(-1);
    const next = [...otp];
    next[idx] = clean;
    setOtp(next);
    if (clean && idx < 3) refs.current[idx + 1]?.focus();
  };

  const handleConfirm = () => {
    if (otp.join('').length < 4) {
      showToast('Enter the 4-digit customer OTP');
      return;
    }
    completeDelivery();
    showToast(`Delivery completed! +₹${activeOrder.earning} earned`);
    router.replace('/partner/delivered');
  };

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <PartnerHeader title="Collect Payment" />

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.flex}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Text style={styles.orderId}>Order {activeOrder.id}</Text>

          <View style={styles.typeBox}>
            <WalletIcon
              size={22}
              color={activeOrder.paymentType === 'COD' ? PartnerColors.amberText : PartnerColors.primary}
            />
            <View>
              <Text style={styles.typeLabel}>Payment Type</Text>
              <Text style={styles.typeVal}>
                {activeOrder.paymentType === 'COD'
                  ? 'Cash on Delivery (COD)'
                  : activeOrder.paymentType === 'CARD'
                    ? 'Paid Online (Card)'
                    : 'Paid Online (UPI)'}
              </Text>
            </View>
          </View>

          <View style={styles.amountCard}>
            <Text style={styles.amountLabel}>
              {activeOrder.paymentType === 'COD' ? 'Collect Amount' : 'Amount to Collect'}
            </Text>
            <Text style={styles.amountVal}>
              ₹{activeOrder.paymentType === 'COD' ? activeOrder.collectAmount : 0}
            </Text>
            {activeOrder.paymentType !== 'COD' ? (
              <Text style={styles.paidNote}>Already paid online — just verify OTP!</Text>
            ) : null}
          </View>

          <Text style={styles.otpLabel}>Enter Customer OTP</Text>
          <View style={styles.otpRow}>
            {otp.map((d, i) => (
              <TextInput
                key={i}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                value={d}
                onChangeText={(v) => handleDigit(i, v)}
                keyboardType="number-pad"
                maxLength={1}
                style={styles.otpBox}
              />
            ))}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 12) + 8 }]}>
        <PartnerBtn
          label="Confirm Delivery"
          onPress={handleConfirm}
          icon={<CheckIcon size={17} color="#fff" strokeWidth={3} />}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: PartnerColors.creamBg },
  flex: { flex: 1 },
  content: { padding: 16, gap: 14 },
  orderId: { fontSize: 16.5, fontWeight: '900', color: PartnerColors.ink },
  typeBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: PartnerColors.amberBg,
    borderWidth: 1,
    borderColor: PartnerColors.amberBorder,
    borderRadius: 14,
    padding: 15,
  },
  typeLabel: { fontSize: 11.5, color: '#7a5813', fontWeight: '600' },
  typeVal: { fontSize: 15, fontWeight: '800', color: PartnerColors.ink },
  amountCard: {
    backgroundColor: PartnerColors.primarySoft,
    borderWidth: 1,
    borderColor: '#cfe0c4',
    borderRadius: 16,
    paddingVertical: 22,
    alignItems: 'center',
    gap: 4,
  },
  amountLabel: { fontSize: 13.5, fontWeight: '700', color: PartnerColors.ink },
  amountVal: { fontSize: 38, fontWeight: '900', color: PartnerColors.ink },
  paidNote: { fontSize: 12.5, fontWeight: '700', color: PartnerColors.primary, marginTop: 4 },
  otpLabel: { fontSize: 14, fontWeight: '800', color: PartnerColors.ink, marginTop: 6 },
  otpRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
  otpBox: {
    flex: 1,
    height: 60,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: '#cbd3c4',
    backgroundColor: '#fff',
    textAlign: 'center',
    fontSize: 24,
    fontWeight: '900',
    color: PartnerColors.ink,
  },
  footer: {
    paddingHorizontal: 16,
    paddingTop: 12,
    backgroundColor: PartnerColors.white,
    borderTopWidth: 1,
    borderTopColor: PartnerColors.border,
  },
});
