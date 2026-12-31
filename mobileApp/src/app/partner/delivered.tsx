import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CheckIcon, WalletIcon } from '@/components/bgo/Icons';
import { PartnerBtn, PartnerColors } from '@/components/partner/PartnerUI';
import { usePartner } from '@/context/PartnerContext';

export default function PartnerDeliveredScreen() {
  const { activeOrder } = usePartner();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.root,
        { paddingTop: Math.max(insets.top, 24) + 20, paddingBottom: Math.max(insets.bottom, 20) + 12 },
      ]}>
      <StatusBar style="dark" />

      <View style={styles.parcelWrap}>
        <View style={styles.boxBody}>
          <View style={styles.tape} />
        </View>
        <View style={styles.checkFloat}>
          <CheckIcon size={24} color="#fff" strokeWidth={3.2} />
        </View>
      </View>

      <Text style={styles.title}>Order Delivered!</Text>
      <Text style={styles.sub}>Order {activeOrder.id}</Text>

      <View style={styles.summaryCard}>
        <View style={styles.row}>
          <View style={styles.rowLeft}>
            <WalletIcon size={19} color={PartnerColors.primary} />
            <Text style={styles.label}>Your Earning</Text>
          </View>
          <Text style={styles.valGreen}>₹{activeOrder.earning}</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.row}>
          <View style={styles.rowLeft}>
            <WalletIcon size={19} color={PartnerColors.ink} />
            <Text style={styles.label}>
              {activeOrder.paymentType === 'COD' ? 'COD Collected' : 'Payment Mode'}
            </Text>
          </View>
          <Text style={styles.val}>
            {activeOrder.paymentType === 'COD'
              ? `₹${activeOrder.collectAmount}`
              : activeOrder.paymentType === 'CARD'
                ? 'Card Paid'
                : 'UPI Paid'}
          </Text>
        </View>
      </View>

      <View style={styles.actions}>
        <PartnerBtn
          label="View Order Details"
          variant="outline"
          onPress={() => router.push('/partner/order-details')}
        />
        <PartnerBtn
          label="Done"
          onPress={() => router.replace('/partner/dashboard')}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: PartnerColors.creamBg,
    paddingHorizontal: 22,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  parcelWrap: {
    width: 112,
    height: 102,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    marginBottom: 8,
  },
  boxBody: {
    width: 82,
    height: 76,
    borderRadius: 12,
    backgroundColor: '#d7a25f',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#bc8644',
  },
  tape: { width: 18, height: 34, backgroundColor: '#f2dfb8' },
  checkFloat: {
    position: 'absolute',
    right: 6,
    bottom: 6,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: PartnerColors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#fff',
  },
  title: { fontSize: 26, fontWeight: '900', color: PartnerColors.ink },
  sub: { fontSize: 14, color: PartnerColors.muted, fontWeight: '600', marginBottom: 8 },
  summaryCard: {
    width: '100%',
    backgroundColor: PartnerColors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: PartnerColors.border,
    padding: 18,
    gap: 12,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  rowLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  label: { fontSize: 15, fontWeight: '700', color: PartnerColors.ink },
  valGreen: { fontSize: 20, fontWeight: '900', color: PartnerColors.primary },
  val: { fontSize: 20, fontWeight: '900', color: PartnerColors.ink },
  divider: { height: 1, backgroundColor: '#eceee8' },
  actions: { width: '100%', gap: 10, marginTop: 14 },
});
