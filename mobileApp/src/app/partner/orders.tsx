import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { CheckIcon, ChevronRightIcon } from '@/components/bgo/Icons';
import {
  PartnerBottomNav,
  PartnerColors,
  PartnerHeader,
} from '@/components/partner/PartnerUI';
import { usePartner } from '@/context/PartnerContext';

export default function PartnerOrdersScreen() {
  const { activeOrder, hasIncomingOrder, history } = usePartner();

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <PartnerHeader title="My Deliveries" />

      <ScrollView contentContainerStyle={styles.content}>
        {hasIncomingOrder && activeOrder.status !== 'delivered' ? (
          <>
            <Text style={styles.sectionLabel}>ACTIVE ORDER</Text>
            <Pressable
              onPress={() =>
                router.push(
                  activeOrder.status === 'incoming'
                    ? '/partner/order-request'
                    : activeOrder.status === 'accepted'
                      ? '/partner/order-details'
                      : '/partner/navigate-customer',
                )
              }
              style={styles.activeCard}>
              <View style={styles.flex}>
                <View style={styles.topRow}>
                  <Text style={styles.orderId}>{activeOrder.id}</Text>
                  <View style={styles.pill}>
                    <Text style={styles.pillText}>
                      {activeOrder.status === 'incoming' ? 'New Request' : 'In Progress'}
                    </Text>
                  </View>
                </View>
                <Text style={styles.route}>
                  {activeOrder.storeName} → {activeOrder.customerName}
                </Text>
                <Text style={styles.earn}>Earn ₹{activeOrder.earning} · {activeOrder.dropDistance}</Text>
              </View>
              <ChevronRightIcon size={18} color={PartnerColors.primary} />
            </Pressable>
          </>
        ) : null}

        <Text style={styles.sectionLabel}>COMPLETED DELIVERIES</Text>

        {history.map((item) => (
          <View key={item.id} style={styles.card}>
            <View style={styles.check}>
              <CheckIcon size={12} color="#fff" strokeWidth={3} />
            </View>
            <View style={styles.flex}>
              <Text style={styles.orderId}>{item.id}</Text>
              <Text style={styles.route}>
                {item.store} → {item.customer}
              </Text>
              <Text style={styles.meta}>
                {item.date} · {item.distance}
              </Text>
            </View>
            <View style={styles.right}>
              <Text style={styles.earnVal}>+₹{item.earning}</Text>
              <Text
                style={[
                  styles.codMeta,
                  item.paymentType !== 'COD' && { color: PartnerColors.primary, fontWeight: '700' },
                ]}>
                {item.paymentType === 'COD'
                  ? `COD ₹${item.codAmount}`
                  : item.paymentType === 'CARD'
                    ? 'Card Paid'
                    : 'UPI Paid'}
              </Text>
            </View>
          </View>
        ))}
      </ScrollView>

      <PartnerBottomNav />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: PartnerColors.creamBg },
  flex: { flex: 1 },
  content: { padding: 14, gap: 12, paddingBottom: 24 },
  sectionLabel: { fontSize: 11.5, fontWeight: '800', color: PartnerColors.muted, letterSpacing: 0.7 },
  activeCard: {
    backgroundColor: PartnerColors.primarySoft,
    borderWidth: 1.4,
    borderColor: '#b7d4a5',
    borderRadius: 14,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  topRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  pill: { backgroundColor: PartnerColors.primary, paddingHorizontal: 9, paddingVertical: 3, borderRadius: 999 },
  pillText: { color: '#fff', fontSize: 10.5, fontWeight: '800' },
  card: {
    backgroundColor: PartnerColors.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: PartnerColors.border,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  check: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: PartnerColors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  orderId: { fontSize: 14.5, fontWeight: '800', color: PartnerColors.ink },
  route: { fontSize: 12.5, color: PartnerColors.ink, marginTop: 2 },
  meta: { fontSize: 11.5, color: PartnerColors.muted, marginTop: 2 },
  earn: { fontSize: 12.5, fontWeight: '800', color: PartnerColors.primary, marginTop: 3 },
  right: { alignItems: 'flex-end' },
  earnVal: { fontSize: 15, fontWeight: '900', color: PartnerColors.primary },
  codMeta: { fontSize: 11, color: PartnerColors.muted },
});
