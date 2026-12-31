import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { PinIcon, ShoppingBagIcon, WalletIcon, ZapIcon } from '@/components/bgo/Icons';
import { PartnerColors, PartnerHeader } from '@/components/partner/PartnerUI';
import { useApp } from '@/context/AppContext';
import { usePartner } from '@/context/PartnerContext';

export default function PartnerOrderRequestScreen() {
  const { activeOrder, acceptOrder, declineOrder } = usePartner();
  const { showToast } = useApp();
  const [secsLeft, setSecsLeft] = useState(30);
  const insets = useSafeAreaInsets();

  useEffect(() => {
    if (secsLeft <= 0) {
      declineOrder();
      showToast('Order request expired');
      router.replace('/partner/dashboard');
      return;
    }
    const t = setTimeout(() => setSecsLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [secsLeft]);

  const handleAccept = () => {
    acceptOrder();
    showToast(`Order ${activeOrder.id} accepted!`);
    router.replace('/partner/order-details');
  };

  const handleDecline = () => {
    declineOrder();
    showToast('Order declined');
    router.replace('/partner/dashboard');
  };

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <PartnerHeader title="New Order Request" />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.timerBanner}>
          <ZapIcon size={15} color="#d97706" />
          <Text style={styles.timerText}>Accept within {secsLeft} sec</Text>
        </View>

        <View style={styles.routeCard}>
          <View style={styles.stopRow}>
            <View style={styles.storeIcon}>
              <ShoppingBagIcon size={18} color={PartnerColors.primary} />
            </View>
            <View style={styles.flex}>
              <Text style={styles.stopTitle}>{activeOrder.storeName}</Text>
              <Text style={styles.stopSub}>{activeOrder.storeAddress}</Text>
            </View>
            <Text style={styles.distText}>{activeOrder.pickupDistance}</Text>
          </View>

          <View style={styles.connector} />

          <View style={styles.stopRow}>
            <View style={styles.dropIcon}>
              <PinIcon size={18} color="#d93025" />
            </View>
            <View style={styles.flex}>
              <Text style={styles.dropLabel}>Deliver to</Text>
              <Text style={styles.stopTitle}>{activeOrder.customerName}</Text>
              <Text style={styles.stopSub}>{activeOrder.customerAddress}</Text>
            </View>
            <Text style={styles.distText}>{activeOrder.dropDistance}</Text>
          </View>
        </View>

        <View style={styles.chipsRow}>
          <View style={styles.infoChip}>
            <ShoppingBagIcon size={15} color={PartnerColors.ink} />
            <Text style={styles.infoChipText}>{activeOrder.itemCount} Items</Text>
          </View>
          <View
            style={[
              styles.infoChip,
              activeOrder.paymentType === 'COD' ? styles.codChip : null,
            ]}>
            <WalletIcon
              size={15}
              color={
                activeOrder.paymentType === 'COD'
                  ? PartnerColors.amberText
                  : PartnerColors.primary
              }
            />
            <Text
              style={[
                styles.infoChipText,
                {
                  color:
                    activeOrder.paymentType === 'COD'
                      ? PartnerColors.amberText
                      : PartnerColors.primary,
                },
              ]}>
              {activeOrder.paymentType === 'COD'
                ? 'COD'
                : activeOrder.paymentType === 'CARD'
                  ? 'Card Paid'
                  : 'UPI Paid'}
            </Text>
          </View>
        </View>

        <View style={styles.earningCard}>
          <Text style={styles.earningLabel}>Estimated Earning</Text>
          <Text style={styles.earningVal}>₹{activeOrder.earning}</Text>
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 12) + 8 }]}>
        <Pressable onPress={handleDecline} style={styles.declineBtn}>
          <Text style={styles.declineText}>Decline</Text>
        </Pressable>
        <Pressable onPress={handleAccept} style={styles.acceptBtn}>
          <Text style={styles.acceptText}>Accept</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: PartnerColors.creamBg },
  flex: { flex: 1 },
  content: { padding: 14, gap: 14 },
  timerBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    backgroundColor: PartnerColors.amberBg,
    borderWidth: 1,
    borderColor: PartnerColors.amberBorder,
    borderRadius: 12,
    paddingVertical: 12,
  },
  timerText: { fontSize: 15, fontWeight: '800', color: PartnerColors.amberText },
  routeCard: {
    backgroundColor: PartnerColors.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: PartnerColors.border,
    padding: 16,
    gap: 6,
  },
  stopRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  storeIcon: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: PartnerColors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dropIcon: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: '#ffefed',
    alignItems: 'center',
    justifyContent: 'center',
  },
  connector: {
    width: 2,
    height: 22,
    backgroundColor: '#d4dacd',
    marginLeft: 18,
  },
  dropLabel: { fontSize: 11, color: PartnerColors.muted, fontWeight: '600' },
  stopTitle: { fontSize: 15, fontWeight: '800', color: PartnerColors.ink },
  stopSub: { fontSize: 12.5, color: PartnerColors.muted },
  distText: { fontSize: 13.5, fontWeight: '800', color: PartnerColors.ink },
  chipsRow: { flexDirection: 'row', gap: 10 },
  infoChip: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    backgroundColor: PartnerColors.white,
    borderWidth: 1,
    borderColor: PartnerColors.border,
    borderRadius: 12,
    paddingVertical: 12,
  },
  codChip: { backgroundColor: PartnerColors.amberBg, borderColor: PartnerColors.amberBorder },
  infoChipText: { fontSize: 13.5, fontWeight: '800', color: PartnerColors.ink },
  earningCard: {
    backgroundColor: PartnerColors.primarySoft,
    borderWidth: 1,
    borderColor: '#cfe0c4',
    borderRadius: 14,
    paddingHorizontal: 18,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  earningLabel: { fontSize: 15, fontWeight: '700', color: PartnerColors.ink },
  earningVal: { fontSize: 26, fontWeight: '900', color: PartnerColors.primary },
  footer: {
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: 14,
    paddingTop: 12,
    backgroundColor: PartnerColors.white,
    borderTopWidth: 1,
    borderTopColor: PartnerColors.border,
  },
  declineBtn: {
    flex: 1,
    height: 50,
    borderRadius: 12,
    borderWidth: 1.4,
    borderColor: '#cdd3c7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  declineText: { fontSize: 15, fontWeight: '800', color: PartnerColors.ink },
  acceptBtn: {
    flex: 1.2,
    height: 50,
    borderRadius: 12,
    backgroundColor: PartnerColors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  acceptText: { fontSize: 15, fontWeight: '800', color: '#fff' },
});
