import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CheckIcon, ChevronRightIcon } from '@/components/bgo/Icons';
import { PartnerBtn, PartnerColors, PartnerHeader } from '@/components/partner/PartnerUI';
import { useApp } from '@/context/AppContext';
import { usePartner } from '@/context/PartnerContext';
import { ProductPhotos } from '@/data/bgo';

const PICKUP_ITEMS = [
  { id: 't', name: 'Tomatoes', unit: '1 kg', qty: 1, image: ProductPhotos.tomatoes },
  { id: 'o', name: 'Onions', unit: '1 kg', qty: 2, image: ProductPhotos.onions },
  { id: 'p', name: 'Potatoes', unit: '1 kg', qty: 1, image: ProductPhotos.potatoes },
  { id: 'm', name: 'Milk', unit: '500 ml', qty: 2, image: ProductPhotos.milk },
];

export default function PartnerOrderItemsScreen() {
  const { activeOrder, confirmPickup } = usePartner();
  const { showToast } = useApp();
  const [checked, setChecked] = useState<Record<string, boolean>>({
    t: true,
    o: true,
    p: true,
    m: true,
  });
  const insets = useSafeAreaInsets();

  const handleConfirm = () => {
    confirmPickup();
    showToast('Pickup confirmed! Navigate to customer');
    router.push('/partner/navigate-customer');
  };

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <PartnerHeader title="Order Items" />

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.orderId}>Order {activeOrder.id}</Text>
        <View style={styles.bagPill}>
          <Text style={styles.bagText}>
            {activeOrder.itemCount} Items · {activeOrder.bagCount} Bags
          </Text>
        </View>

        <View style={styles.card}>
          {PICKUP_ITEMS.map((item, idx) => {
            const isChecked = !!checked[item.id];
            return (
              <Pressable
                key={item.id}
                onPress={() => setChecked((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
                style={[styles.row, idx < PICKUP_ITEMS.length - 1 && styles.rowBorder]}>
                <View style={[styles.checkBox, isChecked && styles.checkBoxDone]}>
                  {isChecked ? <CheckIcon size={11} color="#fff" strokeWidth={3} /> : null}
                </View>
                <Image source={item.image} style={styles.img} resizeMode="contain" />
                <View style={styles.flex}>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text style={styles.unit}>{item.unit}</Text>
                </View>
                <Text style={styles.qty}>× {item.qty}</Text>
              </Pressable>
            );
          })}

          <Pressable
            onPress={() => showToast('All 12 items packed and sealed in 2 bags')}
            style={styles.moreRow}>
            <Text style={styles.moreText}>+8 more items</Text>
            <ChevronRightIcon size={16} color={PartnerColors.muted} />
          </Pressable>
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 12) + 8 }]}>
        <PartnerBtn
          label="Confirm Pickup"
          onPress={handleConfirm}
          icon={<CheckIcon size={17} color="#fff" strokeWidth={3} />}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: PartnerColors.creamBg },
  flex: { flex: 1 },
  content: { padding: 14, gap: 12 },
  orderId: { fontSize: 16.5, fontWeight: '900', color: PartnerColors.ink },
  bagPill: {
    alignSelf: 'flex-start',
    backgroundColor: PartnerColors.primaryTint,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 8,
  },
  bagText: { fontSize: 12.5, fontWeight: '800', color: PartnerColors.primary },
  card: {
    backgroundColor: PartnerColors.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: PartnerColors.border,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: '#edf0e9' },
  checkBox: {
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: '#c3ccbc',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkBoxDone: { backgroundColor: PartnerColors.primary, borderColor: PartnerColors.primary },
  img: { width: 44, height: 44, borderRadius: 8 },
  name: { fontSize: 14.5, fontWeight: '800', color: PartnerColors.ink },
  unit: { fontSize: 12, color: PartnerColors.muted },
  qty: { fontSize: 14, fontWeight: '800', color: PartnerColors.ink },
  moreRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 14,
    backgroundColor: '#fafbf8',
  },
  moreText: { fontSize: 13.5, fontWeight: '800', color: PartnerColors.ink },
  footer: {
    paddingHorizontal: 14,
    paddingTop: 12,
    backgroundColor: PartnerColors.white,
    borderTopWidth: 1,
    borderTopColor: PartnerColors.border,
  },
});
