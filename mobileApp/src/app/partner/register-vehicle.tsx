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

import { CheckIcon, DocIcon, TruckIcon } from '@/components/bgo/Icons';
import {
  PartnerBtn,
  PartnerColors,
  PartnerHeader,
  PartnerProgressBar,
} from '@/components/partner/PartnerUI';
import { useApp } from '@/context/AppContext';
import { usePartner, type PartnerVehicleType } from '@/context/PartnerContext';

const TYPES: PartnerVehicleType[] = ['Bike', 'Scooter', 'E-Bike'];

export default function PartnerRegisterVehicleScreen() {
  const { kyc, updateKyc } = usePartner();
  const { showToast } = useApp();
  const insets = useSafeAreaInsets();

  const handleNext = () => {
    if (!kyc.vehicleNumber.trim() || !kyc.vehicleModel.trim()) {
      showToast('Please enter vehicle number and model');
      return;
    }
    router.push('/partner/register-bank');
  };

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <PartnerHeader title="Step 3 of 4" dark={false} />
      <View style={styles.progPad}>
        <PartnerProgressBar step={3} />
      </View>

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.flex}>
        <ScrollView
          contentContainerStyle={[styles.content, { paddingBottom: Math.max(insets.bottom, 16) + 24 }]}
          keyboardShouldPersistTaps="handled">
          <Text style={styles.title}>Vehicle Details</Text>

          <Text style={styles.label}>Vehicle Type</Text>
          <View style={styles.typeRow}>
            {TYPES.map((vt) => {
              const active = kyc.vehicleType === vt;
              return (
                <Pressable
                  key={vt}
                  onPress={() => updateKyc({ vehicleType: vt })}
                  style={[styles.typeCard, active && styles.typeCardActive]}>
                  <TruckIcon
                    size={24}
                    color={active ? PartnerColors.primary : '#596154'}
                  />
                  <Text style={[styles.typeText, active && styles.typeTextActive]}>{vt}</Text>
                </Pressable>
              );
            })}
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Vehicle Number</Text>
            <TextInput
              value={kyc.vehicleNumber}
              onChangeText={(t) => updateKyc({ vehicleNumber: t.toUpperCase() })}
              placeholder="AP04HG4567"
              placeholderTextColor="#96a090"
              autoCapitalize="characters"
              style={styles.input}
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Vehicle Model</Text>
            <TextInput
              value={kyc.vehicleModel}
              onChangeText={(vehicleModel) => updateKyc({ vehicleModel })}
              placeholder="e.g. Honda Activa / Yamaha FZS"
              placeholderTextColor="#96a090"
              style={styles.input}
            />
          </View>

          <Text style={styles.label}>Vehicle RC (Registration Certificate)*</Text>
          <Pressable
            onPress={() => {
              updateKyc({ rcUploaded: true });
              showToast('RC certificate verified (demo)');
            }}
            style={styles.rcCard}>
            <View style={styles.rcIcon}>
              <DocIcon size={20} color="#c64331" />
            </View>
            <View style={styles.flex}>
              <Text style={styles.rcName}>RC_{kyc.vehicleNumber || 'DOCUMENT'}.pdf</Text>
              <Text style={styles.rcMeta}>1.2 MB</Text>
            </View>
            <View style={styles.checkDone}>
              <CheckIcon size={12} color="#fff" strokeWidth={3} />
            </View>
          </Pressable>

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
  title: { fontSize: 22, fontWeight: '900', color: PartnerColors.ink, textAlign: 'center', marginBottom: 4 },
  label: { fontSize: 12.5, fontWeight: '700', color: PartnerColors.muted },
  typeRow: { flexDirection: 'row', gap: 10 },
  typeCard: {
    flex: 1,
    height: 76,
    borderRadius: 12,
    borderWidth: 1.3,
    borderColor: '#d7dbd1',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: '#fcfcfa',
  },
  typeCardActive: {
    borderColor: PartnerColors.primary,
    backgroundColor: PartnerColors.primarySoft,
    borderWidth: 1.8,
  },
  typeText: { fontSize: 13, fontWeight: '700', color: PartnerColors.muted },
  typeTextActive: { color: PartnerColors.primary, fontWeight: '800' },
  field: { gap: 6 },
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
  rcCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 13,
    borderRadius: 12,
    borderWidth: 1.2,
    borderColor: '#d7dbd1',
    backgroundColor: '#fcfcfa',
  },
  rcIcon: {
    width: 38,
    height: 38,
    borderRadius: 8,
    backgroundColor: '#ffefed',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rcName: { fontSize: 13.5, fontWeight: '800', color: PartnerColors.ink },
  rcMeta: { fontSize: 11.5, color: PartnerColors.muted },
  checkDone: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: PartnerColors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaWrap: { marginTop: 'auto', paddingTop: 20 },
});
