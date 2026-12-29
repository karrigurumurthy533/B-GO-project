import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { HeaderBar, PrimaryButton, SecondaryButton } from '@/components/bgo/SharedUI';
import { useApp } from '@/context/AppContext';
import { GENDER_OPTIONS } from '@/data/bgo';
import { Colors, Radii } from '@/theme/bgo';

export default function EditProfileScreen() {
  const { profile, updateProfile, showToast } = useApp();
  const [name, setName] = useState(profile.name);
  const [phone, setPhone] = useState(profile.phone);
  const [gender, setGender] = useState(profile.gender);
  const [address, setAddress] = useState(profile.address);
  const [genderPickerOpen, setGenderPickerOpen] = useState(false);
  const insets = useSafeAreaInsets();

  const handleSave = () => {
    if (!name.trim()) {
      showToast('Please enter your name');
      return;
    }
    const cleanPhone = phone.replace(/\D/g, '').slice(0, 10);
    if (cleanPhone.length !== 10) {
      showToast('Please enter a valid 10-digit phone number');
      return;
    }
    updateProfile({
      name: name.trim(),
      phone: cleanPhone,
      gender,
      address: address.trim() || profile.address,
    });
    router.back();
    showToast('Profile updated');
  };

  return (
    <View style={styles.root}>
      <HeaderBar title="Edit Profile" onBack={() => router.back()} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.flex}>
        <ScrollView
          contentContainerStyle={[
            styles.content,
            { paddingBottom: Math.max(insets.bottom, 16) + 20 },
          ]}
          keyboardShouldPersistTaps="handled">
          <Text style={styles.subNote}>
            Keep your details up to date for smooth deliveries.
          </Text>

          <Text style={styles.label}>Full name</Text>
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="Enter your name"
            placeholderTextColor={Colors.mutedLight}
            style={styles.input}
          />

          <Text style={styles.label}>Phone number</Text>
          <View style={styles.phoneRow}>
            <View style={styles.prefix}>
              <Text style={styles.prefixTop}>IN</Text>
              <Text style={styles.prefixCode}>+91</Text>
            </View>
            <TextInput
              value={phone}
              onChangeText={(t) => setPhone(t.replace(/\D/g, '').slice(0, 10))}
              placeholder="10-digit mobile number"
              placeholderTextColor={Colors.mutedLight}
              keyboardType="phone-pad"
              maxLength={10}
              style={styles.phoneInput}
            />
          </View>

          <Text style={styles.label}>Gender</Text>
          <Pressable
            onPress={() => setGenderPickerOpen(true)}
            style={styles.selectField}>
            <Text style={[styles.selectText, !gender && styles.selectPlaceholder]}>
              {gender || 'Select gender'}
            </Text>
            <Text style={styles.caret}>▼</Text>
          </Pressable>

          <Text style={styles.label}>Location address</Text>
          <TextInput
            value={address}
            onChangeText={setAddress}
            placeholder="House, street, area, city"
            placeholderTextColor={Colors.mutedLight}
            multiline
            style={styles.textArea}
          />

          <PrimaryButton label="Save changes" onPress={handleSave} style={styles.saveBtn} />
          <SecondaryButton label="Cancel" onPress={() => router.back()} />
        </ScrollView>
      </KeyboardAvoidingView>

      <Modal
        visible={genderPickerOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setGenderPickerOpen(false)}>
        <Pressable
          style={styles.modalBackdrop}
          onPress={() => setGenderPickerOpen(false)}>
          <View style={styles.sheet}>
            <Text style={styles.sheetTitle}>Select gender</Text>
            {GENDER_OPTIONS.map((option) => (
              <Pressable
                key={option}
                onPress={() => {
                  setGender(option);
                  setGenderPickerOpen(false);
                }}
                style={[styles.sheetOption, gender === option && styles.sheetOptionActive]}>
                <Text
                  style={[
                    styles.sheetOptionText,
                    gender === option && styles.sheetOptionTextActive,
                  ]}>
                  {option}
                </Text>
              </Pressable>
            ))}
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.white },
  flex: { flex: 1 },
  content: {
    paddingHorizontal: 18,
    paddingTop: 16,
    gap: 10,
  },
  subNote: {
    fontSize: 13,
    color: Colors.muted,
    marginBottom: 4,
  },
  label: {
    fontSize: 13.5,
    fontWeight: '700',
    color: Colors.inkSoft,
    marginTop: 4,
  },
  input: {
    height: 50,
    borderRadius: Radii.md,
    borderWidth: 1,
    borderColor: Colors.borderField,
    backgroundColor: Colors.white,
    paddingHorizontal: 14,
    fontSize: 14.5,
    color: Colors.ink,
  },
  phoneRow: {
    height: 50,
    borderRadius: Radii.md,
    borderWidth: 1,
    borderColor: Colors.borderField,
    backgroundColor: Colors.white,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    gap: 12,
  },
  prefix: {
    alignItems: 'center',
  },
  prefixTop: {
    fontSize: 9,
    fontWeight: '700',
    color: Colors.muted,
    lineHeight: 11,
  },
  prefixCode: {
    fontSize: 13.5,
    fontWeight: '800',
    color: Colors.inkSoft,
  },
  phoneInput: {
    flex: 1,
    fontSize: 14.5,
    color: Colors.ink,
    paddingVertical: 0,
  },
  selectField: {
    height: 50,
    borderRadius: Radii.md,
    borderWidth: 1,
    borderColor: Colors.borderField,
    backgroundColor: Colors.white,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  selectText: {
    fontSize: 14.5,
    color: Colors.ink,
  },
  selectPlaceholder: {
    color: Colors.inkSoft,
  },
  caret: {
    fontSize: 10,
    color: Colors.inkSoft,
  },
  textArea: {
    minHeight: 84,
    borderRadius: Radii.md,
    borderWidth: 1,
    borderColor: Colors.borderField,
    backgroundColor: Colors.white,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14.5,
    color: Colors.ink,
    textAlignVertical: 'top',
  },
  saveBtn: {
    marginTop: 14,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: Colors.drawerBackdrop,
    justifyContent: 'center',
    paddingHorizontal: 28,
  },
  sheet: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 16,
    gap: 8,
  },
  sheetTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.ink,
    marginBottom: 4,
  },
  sheetOption: {
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 10,
  },
  sheetOptionActive: {
    backgroundColor: Colors.tintGreen,
  },
  sheetOptionText: {
    fontSize: 14.5,
    color: Colors.inkSoft,
    fontWeight: '600',
  },
  sheetOptionTextActive: {
    color: Colors.greenDark,
    fontWeight: '800',
  },
});
