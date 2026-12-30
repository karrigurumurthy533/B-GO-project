import { router } from 'expo-router';
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { HeaderBar, PrimaryButton, QtyStepper, ZoomedImage } from '@/components/bgo/SharedUI';
import { useApp } from '@/context/AppContext';
import { PRICING } from '@/data/bgo';
import { Colors, Radii, Shadows } from '@/theme/bgo';

export default function CartScreen() {
  const {
    activeCategory,
    cartLines,
    incItem,
    decItem,
    itemCount,
    itemsSubtotal,
    payableTotal,
  } = useApp();
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.root}>
      <HeaderBar
        title="My Cart"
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
        {cartLines.length === 0 ? (
          <View style={[styles.emptyCard, Shadows.card]}>
            <Text style={styles.emptyTitle}>Your cart is empty</Text>
            <Text style={styles.emptySub}>Add items from {activeCategory} to continue.</Text>
            <PrimaryButton
              label="Browse items"
              compact
              onPress={() => router.replace('/products')}
              style={styles.emptyBtn}
            />
          </View>
        ) : (
          <>
            <View style={styles.list}>
              {cartLines.map(({ product, qty }) => (
                <View key={product.id} style={styles.itemRow}>
                  {product.zoomed ? (
                    <ZoomedImage source={product.image} size={58} zoom={4.1} radius={10} />
                  ) : (
                    <Image
                      source={product.image}
                      style={{ width: 58, height: 58, borderRadius: 10, backgroundColor: Colors.white }}
                      resizeMode="contain"
                    />
                  )}
                  <View style={styles.info}>
                    <Text style={styles.name}>{product.name}</Text>
                    <Text style={styles.unit}>{product.unit}</Text>
                    <Text style={styles.price}>₹{product.price * qty}</Text>
                  </View>
                  <QtyStepper
                    qty={qty}
                    onDec={() => decItem(product.id)}
                    onInc={() => incItem(product.id)}
                  />
                </View>
              ))}
            </View>

            <View style={[styles.summaryCard, Shadows.card]}>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Items subtotal</Text>
                <Text style={styles.summaryValue}>₹{itemsSubtotal}</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Delivery charge</Text>
                <Text style={styles.summaryValue}>₹{PRICING.deliveryFee}</Text>
              </View>
              <View style={styles.dashedDivider} />
              <View style={styles.summaryRow}>
                <Text style={styles.totalLabel}>Total</Text>
                <Text style={styles.totalValue}>₹{payableTotal}</Text>
              </View>
            </View>
          </>
        )}
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 10) + 4 }]}>
        <View>
          <Text style={styles.footerMeta}>{itemCount} items</Text>
          <Text style={styles.footerPrice}>₹{itemCount > 0 ? payableTotal : 0}</Text>
        </View>
        <PrimaryButton
          label="Proceed to checkout"
          compact
          disabled={itemCount === 0}
          onPress={() => router.push('/checkout')}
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
    paddingTop: 14,
    paddingBottom: 24,
    gap: 16,
  },
  list: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    paddingHorizontal: 12,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  info: {
    flex: 1,
    gap: 2,
  },
  name: {
    fontSize: 14.5,
    fontWeight: '800',
    color: Colors.ink,
  },
  unit: {
    fontSize: 12,
    color: Colors.muted,
  },
  price: {
    fontSize: 14,
    fontWeight: '800',
    color: Colors.ink,
    marginTop: 2,
  },
  summaryCard: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    padding: 16,
    gap: 10,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  summaryLabel: {
    fontSize: 13.5,
    color: Colors.textSub,
  },
  summaryValue: {
    fontSize: 13.5,
    fontWeight: '700',
    color: Colors.ink,
  },
  dashedDivider: {
    borderTopWidth: 1,
    borderStyle: 'dashed',
    borderColor: Colors.borderDashed,
    marginVertical: 4,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.ink,
  },
  totalValue: {
    fontSize: 17,
    fontWeight: '800',
    color: Colors.ink,
  },
  emptyCard: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 28,
    alignItems: 'center',
    gap: 8,
    marginTop: 24,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: Colors.ink,
  },
  emptySub: {
    fontSize: 13.5,
    color: Colors.muted,
    textAlign: 'center',
  },
  emptyBtn: {
    marginTop: 10,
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
    minWidth: 180,
  },
});
