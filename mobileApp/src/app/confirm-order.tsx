import { router } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { PinOutlineIcon, PlusIcon } from '@/components/bgo/Icons';
import { HeaderBar, PrimaryButton, RadioCircle } from '@/components/bgo/SharedUI';
import { useApp } from '@/context/AppContext';
import { PRICING } from '@/data/bgo';
import { Colors, Radii, Shadows } from '@/theme/bgo';

export default function ConfirmOrderScreen() {
  const {
    activeCategory,
    profile,
    itemCount,
    itemsSubtotal,
    payableTotal,
    deliveryMode,
    paymentMethod,
    setPaymentMethod,
    confirmCurrentOrder,
    showToast,
  } = useApp();
  const insets = useSafeAreaInsets();

  const handleConfirm = () => {
    confirmCurrentOrder();
    router.replace('/tracking');
    showToast('Order confirmed (demo)');
  };

  return (
    <View style={styles.root}>
      <HeaderBar
        title="Confirm order"
        subtleBack
        onBack={() => router.back()}
        right={
          <View style={styles.catTag}>
            <Text style={styles.catTagText}>{activeCategory}</Text>
          </View>
        }
      />

      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        {/* Pickup */}
        <View style={[styles.card, Shadows.card]}>
          <View style={styles.cardHeaderRow}>
            <Text style={styles.cardTitle}>Pickup</Text>
            <Text style={styles.metaText}>{PRICING.distanceLabel}</Text>
          </View>
          <View style={styles.row}>
            <View style={styles.iconSquare}>
              <PlusIcon size={16} color={Colors.green} />
            </View>
            <View>
              <Text style={styles.rowTitle}>Sri Lakshmi Kirana</Text>
              <Text style={styles.rowSub}>Bazaar Street</Text>
            </View>
          </View>
        </View>

        {/* Deliver to */}
        <View style={[styles.card, Shadows.card]}>
          <Text style={styles.cardTitle}>Deliver to</Text>
          <View style={styles.row}>
            <View style={styles.iconSquare}>
              <PinOutlineIcon size={16} color={Colors.green} />
            </View>
            <View style={styles.flex}>
              <Text style={styles.rowTitle}>Home</Text>
              <Text style={styles.rowSub}>
                {profile.address.replace(/^Home\s*·\s*/i, '')}
              </Text>
            </View>
          </View>
        </View>

        {/* Summary */}
        <View style={[styles.card, Shadows.card]}>
          <View style={styles.cardHeaderRow}>
            <Text style={styles.cardTitle}>
              {itemCount} items · {deliveryMode === 'now' ? 'Deliver now' : 'Scheduled'}
            </Text>
            <Pressable onPress={() => router.replace('/cart')}>
              <Text style={styles.linkText}>Edit</Text>
            </Pressable>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Items total</Text>
            <Text style={styles.summaryVal}>₹{itemsSubtotal}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Delivery fee</Text>
            <Text style={styles.summaryVal}>₹{PRICING.deliveryFee}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Coupon · {PRICING.couponCode}</Text>
            <Text style={styles.discountVal}>− ₹{PRICING.couponDiscount}</Text>
          </View>
          <View style={styles.dashedDivider} />
          <View style={styles.summaryRow}>
            <Text style={styles.totalLabel}>Payable total</Text>
            <Text style={styles.totalVal}>₹{payableTotal}</Text>
          </View>
        </View>

        {/* Pay with */}
        <View style={[styles.card, Shadows.card]}>
          <Text style={styles.cardTitle}>Pay with</Text>

          <Pressable
            onPress={() => setPaymentMethod('cod')}
            style={styles.payRow}>
            <RadioCircle selected={paymentMethod === 'cod'} />
            <Text style={styles.payText}>Cash on Delivery</Text>
          </Pressable>

          <View style={styles.payDivider} />

          <Pressable
            onPress={() => setPaymentMethod('upi')}
            style={styles.payRow}>
            <RadioCircle selected={paymentMethod === 'upi'} />
            <Text style={styles.payText}>UPI / Online payment</Text>
          </Pressable>
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 10) + 4 }]}>
        <View>
          <Text style={styles.footerMeta}>Payable amount</Text>
          <Text style={styles.footerPrice}>₹{payableTotal}</Text>
        </View>
        <PrimaryButton
          label="Confirm order"
          compact
          onPress={handleConfirm}
          style={styles.footerBtn}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.canvas },
  flex: { flex: 1 },
  catTag: {
    backgroundColor: Colors.tintGreen,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radii.pill,
  },
  catTagText: {
    fontSize: 11.5,
    fontWeight: '800',
    color: Colors.greenDark,
  },
  content: {
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: 24,
    gap: 12,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    padding: 14,
    gap: 10,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardTitle: {
    fontSize: 14.5,
    fontWeight: '800',
    color: Colors.ink,
  },
  metaText: {
    fontSize: 13,
    color: Colors.muted,
    fontWeight: '600',
  },
  linkText: {
    fontSize: 13,
    fontWeight: '800',
    color: Colors.green,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconSquare: {
    width: 38,
    height: 38,
    borderRadius: 11,
    backgroundColor: Colors.tintGreen,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: Colors.ink,
  },
  rowSub: {
    fontSize: 12.5,
    color: Colors.muted,
    marginTop: 1,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  summaryLabel: {
    fontSize: 13,
    color: Colors.textSub,
  },
  summaryVal: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.ink,
  },
  discountVal: {
    fontSize: 13,
    fontWeight: '800',
    color: Colors.green,
  },
  dashedDivider: {
    borderTopWidth: 1,
    borderStyle: 'dashed',
    borderColor: Colors.borderDashed,
    marginVertical: 2,
  },
  totalLabel: {
    fontSize: 15.5,
    fontWeight: '800',
    color: Colors.ink,
  },
  totalVal: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.ink,
  },
  payRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 6,
  },
  payDivider: {
    height: 1,
    backgroundColor: Colors.borderLight,
  },
  payText: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.ink,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
    paddingHorizontal: 16,
    paddingTop: 12,
    gap: 14,
  },
  footerMeta: {
    fontSize: 12,
    color: Colors.muted,
    fontWeight: '600',
  },
  footerPrice: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.ink,
  },
  footerBtn: {
    minWidth: 175,
  },
});
