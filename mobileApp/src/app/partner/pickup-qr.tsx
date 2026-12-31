import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { PartnerBtn, PartnerColors, PartnerHeader } from '@/components/partner/PartnerUI';
import { useApp } from '@/context/AppContext';
import { usePartner } from '@/context/PartnerContext';

export default function PartnerPickupQrScreen() {
  const { activeOrder } = usePartner();
  const { showToast } = useApp();
  const [otpModal, setOtpModal] = useState(false);
  const [otpInput, setOtpInput] = useState('');
  const scanY = useRef(new Animated.Value(0)).current;
  const insets = useSafeAreaInsets();

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(scanY, { toValue: 165, duration: 1500, useNativeDriver: true }),
        Animated.timing(scanY, { toValue: 0, duration: 1500, useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, []);

  const handleQrSuccess = () => {
    showToast('Store QR verified! Check items before pickup');
    router.push('/partner/order-items');
  };

  const handleOtpSubmit = () => {
    if (otpInput.replace(/\D/g, '').length < 4) {
      showToast(`Enter 4-digit pickup OTP (hint: ${activeOrder.pickupOtp})`);
      return;
    }
    setOtpModal(false);
    showToast('Pickup OTP verified!');
    router.push('/partner/order-items');
  };

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <PartnerHeader title="Pickup Order" />

      <View style={[styles.body, { paddingBottom: Math.max(insets.bottom, 16) + 16 }]}>
        {/* Simulated Camera QR Frame */}
        <Pressable onPress={handleQrSuccess} style={styles.cameraBox}>
          <Text style={styles.boxTag}>B-GO</Text>
          <View style={styles.qrMock}>
            {Array.from({ length: 25 }).map((_, idx) => (
              <View
                key={idx}
                style={[
                  styles.qrCell,
                  (idx % 2 === 0 || idx % 5 === 0 || idx === 6 || idx === 18) && styles.qrCellDark,
                ]}
              />
            ))}
          </View>
          <Animated.View style={[styles.laser, { transform: [{ translateY: scanY }] }]} />

          <View style={[styles.corner, styles.cTL]} />
          <View style={[styles.corner, styles.cTR]} />
          <View style={[styles.corner, styles.cBL]} />
          <View style={[styles.corner, styles.cBR]} />
        </Pressable>

        <Text style={styles.title}>Scan the Store QR</Text>
        <Text style={styles.sub}>Tap the QR box above to simulate scanning the store parcel</Text>

        <Text style={styles.or}>or</Text>

        <Pressable onPress={() => setOtpModal(true)} style={styles.otpBtn}>
          <Text style={styles.otpBtnText}>Enter Pickup OTP</Text>
        </Pressable>

        <Text style={styles.hint}>Demo pickup OTP: {activeOrder.pickupOtp}</Text>
      </View>

      <Modal visible={otpModal} transparent animationType="fade" onRequestClose={() => setOtpModal(false)}>
        <Pressable style={styles.modalBackdrop} onPress={() => setOtpModal(false)}>
          <Pressable style={styles.modalCard} onPress={() => {}}>
            <Text style={styles.modalTitle}>Enter Store Pickup OTP</Text>
            <Text style={styles.modalSub}>Ask {activeOrder.storeName} for the 4-digit code</Text>
            <TextInput
              value={otpInput}
              onChangeText={(t) => setOtpInput(t.replace(/\D/g, '').slice(0, 4))}
              placeholder={activeOrder.pickupOtp}
              keyboardType="number-pad"
              maxLength={4}
              autoFocus
              style={styles.modalInput}
            />
            <PartnerBtn label="Verify Pickup OTP" onPress={handleOtpSubmit} />
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#1f261b' },
  body: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 26, gap: 14 },
  cameraBox: {
    width: 232,
    height: 210,
    borderRadius: 18,
    backgroundColor: '#7a5f42',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    position: 'relative',
    marginBottom: 10,
  },
  boxTag: { fontSize: 16, fontWeight: '900', color: '#2b2116', marginBottom: 8, letterSpacing: 1 },
  qrMock: {
    width: 112,
    height: 112,
    backgroundColor: '#f6f3ee',
    padding: 8,
    borderRadius: 8,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 2,
  },
  qrCell: { width: '18%', height: '18%', backgroundColor: 'transparent' },
  qrCellDark: { backgroundColor: '#1a1f16', borderRadius: 2 },
  laser: {
    position: 'absolute',
    top: 22,
    left: 16,
    right: 16,
    height: 3,
    backgroundColor: '#7bff4c',
    shadowColor: '#7bff4c',
    shadowOpacity: 0.9,
    shadowRadius: 8,
  },
  corner: { position: 'absolute', width: 28, height: 28, borderColor: '#ffffff' },
  cTL: { top: 10, left: 10, borderTopWidth: 4, borderLeftWidth: 4, borderTopLeftRadius: 8 },
  cTR: { top: 10, right: 10, borderTopWidth: 4, borderRightWidth: 4, borderTopRightRadius: 8 },
  cBL: { bottom: 10, left: 10, borderBottomWidth: 4, borderLeftWidth: 4, borderBottomLeftRadius: 8 },
  cBR: { bottom: 10, right: 10, borderBottomWidth: 4, borderRightWidth: 4, borderBottomRightRadius: 8 },
  title: { fontSize: 21, fontWeight: '900', color: '#ffffff' },
  sub: { fontSize: 13, color: 'rgba(255,255,255,0.72)', textAlign: 'center', lineHeight: 18 },
  or: { fontSize: 13, color: 'rgba(255,255,255,0.55)', marginVertical: 4 },
  otpBtn: {
    width: '100%',
    height: 50,
    borderRadius: 12,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  otpBtnText: { fontSize: 15, fontWeight: '800', color: PartnerColors.ink },
  hint: { fontSize: 12, color: 'rgba(255,255,255,0.5)' },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  modalCard: { backgroundColor: '#fff', borderRadius: 18, padding: 20, gap: 12 },
  modalTitle: { fontSize: 18, fontWeight: '900', color: PartnerColors.ink },
  modalSub: { fontSize: 13, color: PartnerColors.muted },
  modalInput: {
    height: 52,
    borderRadius: 12,
    borderWidth: 1.4,
    borderColor: '#d0d7ca',
    textAlign: 'center',
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: 12,
    color: PartnerColors.ink,
  },
});
