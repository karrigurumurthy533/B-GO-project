import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { PhoneIcon, PinIcon } from '@/components/bgo/Icons';
import {
  PartnerBtn,
  PartnerColors,
  PartnerHeader,
  PartnerNavMap,
} from '@/components/partner/PartnerUI';
import { useApp } from '@/context/AppContext';
import { usePartner } from '@/context/PartnerContext';

export default function PartnerNavigateCustomerScreen() {
  const { activeOrder } = usePartner();
  const { showToast } = useApp();
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <PartnerHeader title="Navigate to Customer" />

      <View style={styles.mapWrap}>
        <PartnerNavMap />
        <View style={styles.etaChip}>
          <Text style={styles.etaText}>
            {activeOrder.dropDistance} · {activeOrder.etaMins} mins
          </Text>
        </View>
      </View>

      <View style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, 14) + 10 }]}>
        <View style={styles.custCard}>
          <PinIcon size={20} color={PartnerColors.ink} />
          <View style={styles.flex}>
            <Text style={styles.label}>Deliver to</Text>
            <Text style={styles.name}>{activeOrder.customerName}</Text>
            <Text style={styles.addr}>{activeOrder.customerAddress}</Text>
          </View>
          <Pressable
            onPress={() => showToast(`Calling ${activeOrder.customerName} (demo)`)}
            style={styles.callBtn}>
            <PhoneIcon size={18} color={PartnerColors.primary} />
          </Pressable>
        </View>

        <PartnerBtn
          label="Open in Maps"
          variant="outline"
          onPress={() => showToast('Opening Google Maps directions (demo)')}
        />

        <PartnerBtn
          label="Arrived · Collect Payment →"
          onPress={() => router.push('/partner/collect-payment')}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: PartnerColors.creamBg },
  flex: { flex: 1 },
  mapWrap: { flex: 1, position: 'relative', backgroundColor: '#eaece4', justifyContent: 'center' },
  etaChip: {
    position: 'absolute',
    top: 14,
    left: 14,
    backgroundColor: PartnerColors.darkHeader,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
  },
  etaText: { color: '#fff', fontSize: 13, fontWeight: '800' },
  sheet: {
    backgroundColor: PartnerColors.white,
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    paddingHorizontal: 16,
    paddingTop: 18,
    gap: 12,
  },
  custCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#f6f8f4',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: '#e6eadf',
  },
  label: { fontSize: 11, color: PartnerColors.muted, fontWeight: '600' },
  name: { fontSize: 16, fontWeight: '900', color: PartnerColors.ink },
  addr: { fontSize: 12.5, color: PartnerColors.muted },
  callBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: PartnerColors.primaryTint,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
