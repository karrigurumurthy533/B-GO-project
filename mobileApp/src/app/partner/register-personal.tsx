import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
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

import {
  PartnerBtn,
  PartnerColors,
  PartnerHeader,
  PartnerProgressBar,
} from '@/components/partner/PartnerUI';
import { useApp } from '@/context/AppContext';
import { usePartner, type PartnerGender } from '@/context/PartnerContext';

const GENDERS: PartnerGender[] = ['Male', 'Female', 'Other'];

export default function PartnerRegisterPersonalScreen() {
  const { kyc, updateKyc } = usePartner();
  const { showToast } = useApp();
  const insets = useSafeAreaInsets();

  const handleNext = () => {
    if (!kyc.fullName.trim() || !kyc.dob.trim()) {
      showToast('Please enter your full name and date of birth');
      return;
    }
    router.push('/partner/register-docs');
  };

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <PartnerHeader title="Step 1 of 4" dark={false} />
      <View style={styles.progPad}>
        <PartnerProgressBar step={1} />
      </View>

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.flex}>
        <ScrollView
          contentContainerStyle={[styles.content, { paddingBottom: Math.max(insets.bottom, 16) + 24 }]}
          keyboardShouldPersistTaps="handled">
          <Text style={styles.title}>Personal Details</Text>

          <View style={styles.field}>
            <Text style={styles.label}>Full Name</Text>
            <TextInput
              value={kyc.fullName}
              onChangeText={(fullName) => updateKyc({ fullName })}
              placeholder="Enter full name"
              placeholderTextColor="#96a090"
              style={styles.input}
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Date of Birth</Text>
            <TextInput
              value={kyc.dob}
              onChangeText={(dob) => updateKyc({ dob })}
              placeholder="DD MMM YYYY"
              placeholderTextColor="#96a090"
              style={styles.input}
            />
          </View>

          <View style={styles.genderRow}>
            {GENDERS.map((g) => {
              const active = kyc.gender === g;
              return (
                <Pressable
                  key={g}
                  onPress={() => updateKyc({ gender: g })}
                  style={[styles.genderPill, active && styles.genderPillActive]}>
                  <View style={[styles.radio, active && styles.radioActive]}>
                    {active ? <View style={styles.radioDot} /> : null}
                  </View>
                  <Text style={[styles.genderText, active && styles.genderTextActive]}>{g}</Text>
                </Pressable>
              );
            })}
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Alternate Phone (Optional)</Text>
            <TextInput
              value={kyc.altPhone}
              onChangeText={(t) => updateKyc({ altPhone: t.replace(/\D/g, '').slice(0, 10) })}
              placeholder="Alternate 10-digit number"
              placeholderTextColor="#96a090"
              keyboardType="phone-pad"
              maxLength={10}
              style={styles.input}
            />
          </View>

          <View style={styles.ctaWrap}>
            <PartnerBtn label="Continue" onPress={handleNext} />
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
  content: { flexGrow: 1, paddingHorizontal: 20, paddingTop: 18, gap: 14 },
  title: { fontSize: 22, fontWeight: '900', color: PartnerColors.ink, textAlign: 'center', marginBottom: 6 },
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
  genderRow: { flexDirection: 'row', gap: 8, marginVertical: 4 },
  genderPill: {
    flex: 1,
    height: 44,
    borderRadius: 10,
    borderWidth: 1.2,
    borderColor: '#d7dbd1',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: '#ffffff',
  },
  genderPillActive: { borderColor: PartnerColors.primary, backgroundColor: PartnerColors.primarySoft },
  radio: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 1.8,
    borderColor: '#a6afa0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioActive: { borderColor: PartnerColors.primary },
  radioDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: PartnerColors.primary },
  genderText: { fontSize: 13, fontWeight: '700', color: PartnerColors.muted },
  genderTextActive: { color: PartnerColors.primary },
  ctaWrap: { marginTop: 'auto', paddingTop: 20 },
});
