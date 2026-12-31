import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { PinIcon, ShoppingBagIcon } from '@/components/bgo/Icons';
import { PartnerBtn, PartnerColors, PartnerHeader } from '@/components/partner/PartnerUI';
import { usePartner } from '@/context/PartnerContext';

export default function PartnerOrderDetailsScreen() {
  const { activeOrder } = usePartner();
  const insets = useSafeAreaInsets();

  const metaRows = [
    { label: 'Items', value: `${activeOrder.itemCount} items` },
    {
      label: 'Payment',
      value:
        activeOrder.paymentType === 'COD'
          ? `Cash on Delivery (₹${activeOrder.collectAmount})`
          : activeOrder.paymentType === 'CARD'
            ? 'Paid Online (Card)'
            : 'Paid Online (UPI)',
    },
    { label: 'Distance', value: activeOrder.dropDistance },
    { label: 'Earning', value: `₹${activeOrder.earning}` },
  ];

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <PartnerHeader title="Order Details" />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <View style={styles.topRow}>
            <Text style={styles.orderId}>Order {activeOrder.id}</Text>
            <View style={styles.statusPill}>
              <Text style={styles.statusText}>
                {activeOrder.status === 'delivered'
                  ? 'Delivered'
                  : activeOrder.status === 'picked_up'
                    ? 'Picked Up'
                    : 'Accepted'}
              </Text>
            </View>
          </View>

          <View style={styles.stopRow}>
            <View style={styles.storeIcon}>
              <ShoppingBagIcon size={17} color={PartnerColors.primary} />
            </View>
            <View style={styles.flex}>
              <Text style={styles.metaLabel}>Pickup from</Text>
              <Text style={styles.stopTitle}>{activeOrder.storeName}</Text>
              <Text style={styles.stopSub}>{activeOrder.storeAddress}</Text>
            </View>
          </View>

          <View style={styles.connector} />

          <View style={styles.stopRow}>
            <View style={styles.dropIcon}>
              <PinIcon size={17} color="#d93025" />
            </View>
            <View style={styles.flex}>
              <Text style={styles.metaLabel}>Deliver to</Text>
              <Text style={styles.stopTitle}>{activeOrder.customerName}</Text>
              <Text style={styles.stopSub}>{activeOrder.customerAddress}</Text>
            </View>
          </View>
        </View>

        <View style={styles.card}>
          {metaRows.map((row, idx) => (
            <View
              key={row.label}
              style={[styles.infoRow, idx < metaRows.length - 1 && styles.rowBorder]}>
              <Text style={styles.infoLabel}>{row.label}</Text>
              <Text style={styles.infoVal}>{row.value}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 12) + 8 }]}>
        <PartnerBtn
          label={
            activeOrder.status === 'delivered'
              ? 'Back to Dashboard'
              : activeOrder.status === 'picked_up'
                ? 'Navigate to Customer →'
                : 'Navigate to Pickup →'
          }
          onPress={() => {
            if (activeOrder.status === 'delivered') {
              router.replace('/partner/dashboard');
            } else if (activeOrder.status === 'picked_up') {
              router.push('/partner/navigate-customer');
            } else {
              router.push('/partner/pickup-qr');
            }
          }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: PartnerColors.creamBg },
  flex: { flex: 1 },
  content: { padding: 14, gap: 14 },
  card: {
    backgroundColor: PartnerColors.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: PartnerColors.border,
    padding: 16,
    gap: 10,
  },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  orderId: { fontSize: 16, fontWeight: '900', color: PartnerColors.ink },
  statusPill: {
    backgroundColor: PartnerColors.primary,
    paddingHorizontal: 11,
    paddingVertical: 4,
    borderRadius: 999,
  },
  statusText: { color: '#fff', fontSize: 11.5, fontWeight: '800' },
  stopRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  storeIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: PartnerColors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dropIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#ffefed',
    alignItems: 'center',
    justifyContent: 'center',
  },
  connector: { width: 2, height: 18, backgroundColor: '#d4dacd', marginLeft: 17 },
  metaLabel: { fontSize: 11, color: PartnerColors.muted, fontWeight: '600' },
  stopTitle: { fontSize: 14.5, fontWeight: '800', color: PartnerColors.ink },
  stopSub: { fontSize: 12.5, color: PartnerColors.muted },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 11,
  },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: '#edf0e9' },
  infoLabel: { fontSize: 14, color: PartnerColors.muted, fontWeight: '600' },
  infoVal: { fontSize: 14, color: PartnerColors.ink, fontWeight: '800' },
  footer: {
    paddingHorizontal: 14,
    paddingTop: 12,
    backgroundColor: PartnerColors.white,
    borderTopWidth: 1,
    borderTopColor: PartnerColors.border,
  },
});
