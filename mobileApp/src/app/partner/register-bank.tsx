import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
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

import { BankIcon, CheckIcon } from '@/components/bgo/Icons';
import {
  PartnerBtn,
  PartnerColors,
  PartnerHeader,
  PartnerProgressBar,
} from '@/components/partner/PartnerUI';
import { useApp } from '@/context/AppContext';
import { usePartner } from '@/context/PartnerContext';

export default function PartnerRegisterBankScreen() {
  const { kyc, updateKyc } = usePartner();
  const { showToast } = useApp();
  const insets = useSafeAreaInsets();

  const handleVerify = () => {
    if (!kyc.accountHolder.trim() || !kyc.accountNumber.trim() || !kyc.ifsc.trim()) {
      showToast('Please fill in all bank details');
      return;
    }
    router.push('/partner/verifying');
  };

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <PartnerHeader title="Step 4 of 4" dark={false} />
      <View style={styles.progPad}>
        <PartnerProgressBar step={4} />
      </View>

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.flex}>
        <ScrollView
          contentContainerStyle={[styles.content, { paddingBottom: Math.max(insets.bottom, 16) + 24 }]}
          keyboardShouldPersistTaps="handled">
          <Text style={styles.title}>Bank Details</Text>
          <Text style={styles.sub}>Add your bank account to receive earnings</Text>

          <View style={styles.field}>
            <Text style={styles.label}>Account Holder Name</Text>
            <TextInput
              value={kyc.accountHolder}
              onChangeText={(accountHolder) => updateKyc({ accountHolder })}
              placeholder="Account holder name"
              placeholderTextColor="#96a090"
              style={styles.input}
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Bank Account Number</Text>
            <TextInput
              value={kyc.accountNumber}
              onChangeText={(t) => updateKyc({ accountNumber: t.replace(/\D/g, '') })}
              placeholder="Enter account number"
              placeholderTextColor="#96a090"
              keyboardType="number-pad"
              style={styles.input}
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>IFSC Code</Text>
            <TextInput
              value={kyc.ifsc}
              onChangeText={(t) => updateKyc({ ifsc: t.toUpperCase().slice(0, 11) })}
              placeholder="SBIN0001234"
              placeholderTextColor="#96a090"
              autoCapitalize="characters"
              maxLength={11}
              style={styles.input}
            />
          </View>

          <Text style={styles.label}>Bank Name</Text>
          <View style={styles.bankBox}>
            <BankIcon size={24} />
            <Text style={styles.bankName}>{kyc.bankName}</Text>
          </View>

          <View style={styles.ctaWrap}>
            <PartnerBtn
              label="Verify Bank Account"
              onPress={handleVerify}
              icon={<CheckIcon size={16} color="#fff" strokeWidth={2.8} />}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#ffffff' },
  flex: { flex: 1 },
  progPad: { paddingHorizontal: 20, paddingTop: 10 },
  content: { flexGrow: 1, paddingHorizontal: 20, paddingTop: 18, gap: 13 },
  title: { fontSize: 22, fontWeight: '900', color: PartnerColors.ink, textAlign: 'center' },
  sub: { fontSize: 13.5, color: PartnerColors.muted, textAlign: 'center', marginTop: -8, marginBottom: 4 },
  field: { gap: 6 },
  label: { fontSize: 12.5, fontWeight: '700', color: PartnerColors.muted },
  input: {
    height: 50,
    borderRadius: 12,
    borderWidth: 1.2,
    borderColor: '#d7dbd1',
    paddingHorizontal: 14,
    fontSize: 15,
    fontWeight: '600',
    color: PartnerColors.ink,
    backgroundColor: '#fdfdfa',
  },
  bankBox: {
    height: 52,
    borderRadius: 12,
    borderWidth: 1.2,
    borderColor: '#dbe5d4',
    backgroundColor: '#f5f9f2',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 14,
  },
  bankName: { fontSize: 14.5, fontWeight: '800', color: PartnerColors.ink },
  ctaWrap: { marginTop: 'auto', paddingTop: 20 },
});
