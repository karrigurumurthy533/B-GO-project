import { router } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CardIcon, CheckIcon, TruckIcon } from '@/components/bgo/Icons';
import { HeaderBar, PrimaryButton } from '@/components/bgo/SharedUI';
import { useApp } from '@/context/AppContext';
import { PRICING } from '@/data/bgo';
import { Colors, Shadows } from '@/theme/bgo';

export default function OrderDetailsScreen() {
  const { activeOrder, profile } = useApp();
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.root}>
      <HeaderBar title="Order details" onBack={() => router.back()} />

      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <View style={styles.statusBanner}>
          <View style={styles.statusIcon}>
            <CheckIcon size={19} color={Colors.white} strokeWidth={2.8} />
          </View>
          <View>
            <Text style={styles.statusTitle}>Rider is on the way</Text>
            <Text style={styles.statusSub}>Estimated arrival in about 8 min</Text>
          </View>
        </View>

        <View style={[styles.card, Shadows.card]}>
          <View style={styles.rowBetween}>
            <Text style={styles.orderId}>Order {activeOrder.id}</Text>
            <Text style={styles.muted}>{activeOrder.placedAt}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.rowBetween}>
            <Text style={styles.category}>{activeOrder.category}</Text>
            <Text style={styles.muted}>{activeOrder.itemCount} items</Text>
          </View>
          {activeOrder.lines.map(({ product, qty }) => (
            <View key={product.id} style={styles.rowBetween}>
              <Text style={styles.lineText}>
                {product.name} × {qty}
              </Text>
              <Text style={styles.linePrice}>₹{product.price * qty}</Text>
            </View>
          ))}
        </View>

        <View style={[styles.card, Shadows.card]}>
          <View style={styles.iconHeading}>
            <TruckIcon size={18} color={Colors.green} />
            <Text style={styles.cardTitle}>Pickup &amp; delivery</Text>
          </View>
          <View style={styles.block}>
            <Text style={styles.boldLabel}>Sri Lakshmi Kirana</Text>
            <Text style={styles.muted}>Bazaar Street</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.block}>
            <Text style={styles.boldLabel}>Deliver to</Text>
            <Text style={styles.muted}>{profile.address}</Text>
          </View>
        </View>

        <View style={[styles.card, Shadows.card]}>
          <View style={styles.iconHeading}>
            <CardIcon size={18} color={Colors.green} />
            <Text style={styles.cardTitle}>Payment &amp; bill</Text>
          </View>
          <View style={styles.rowBetween}>
            <Text style={styles.lineText}>Items total</Text>
            <Text style={styles.linePrice}>₹{activeOrder.itemsSubtotal}</Text>
          </View>
          <View style={styles.rowBetween}>
            <Text style={styles.lineText}>Delivery fee</Text>
            <Text style={styles.linePrice}>₹{PRICING.deliveryFee}</Text>
          </View>
          <View style={styles.dashedDivider} />
          <View style={styles.rowBetween}>
            <Text style={styles.totalLabel}>Total paid</Text>
            <Text style={styles.totalVal}>₹{activeOrder.total}</Text>
          </View>
          <View style={styles.rowBetween}>
            <Text style={styles.muted}>Payment method</Text>
            <Text style={styles.boldLabel}>
              {activeOrder.paymentMethod === 'cod'
                ? 'Cash on Delivery'
                : 'UPI / Online payment'}
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 10) + 6 }]}>
        <PrimaryButton
          label="Track live order →"
          onPress={() => router.push('/tracking')}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.canvas },
  flex: { flex: 1 },
  content: {
    paddingHorizontal: 14,
    paddingTop: 14,
    paddingBottom: 24,
    gap: 12,
  },
  statusBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: Colors.tintGreen,
    borderRadius: 15,
    padding: 14,
  },
  statusIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.green,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.ink,
  },
  statusSub: {
    fontSize: 12,
    color: Colors.textSub,
    marginTop: 2,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    padding: 14,
    gap: 10,
  },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  iconHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  cardTitle: {
    fontSize: 14.5,
    fontWeight: '800',
    color: Colors.ink,
  },
  orderId: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.ink,
  },
  category: {
    fontSize: 13.5,
    fontWeight: '800',
    color: Colors.greenDark,
  },
  muted: {
    fontSize: 12.5,
    color: Colors.muted,
  },
  boldLabel: {
    fontSize: 13.5,
    fontWeight: '800',
    color: Colors.ink,
  },
  block: {
    gap: 2,
  },
  lineText: {
    fontSize: 13.5,
    color: Colors.textBody,
  },
  linePrice: {
    fontSize: 13.5,
    fontWeight: '700',
    color: Colors.ink,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.borderLight,
  },
  dashedDivider: {
    borderTopWidth: 1,
    borderStyle: 'dashed',
    borderColor: Colors.borderDashed,
  },
  totalLabel: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.ink,
  },
  totalVal: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.ink,
  },
  footer: {
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
    paddingHorizontal: 14,
    paddingTop: 12,
  },
});
