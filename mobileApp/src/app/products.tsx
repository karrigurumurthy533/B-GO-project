import { router } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CartBoxIcon } from '@/components/bgo/Icons';
import {
  HeaderBar,
  PrimaryButton,
  QtyStepper,
  SearchBar,
  ZoomedImage,
} from '@/components/bgo/SharedUI';
import { useApp } from '@/context/AppContext';
import { DEMO_PRODUCTS } from '@/data/bgo';
import { Colors, Shadows } from '@/theme/bgo';

export default function ProductsScreen() {
  const { activeCategory, cart, incItem, decItem, itemCount, itemsSubtotal } = useApp();
  const [query, setQuery] = useState('');
  const insets = useSafeAreaInsets();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DEMO_PRODUCTS;
    return DEMO_PRODUCTS.filter((p) => p.name.toLowerCase().includes(q));
  }, [query]);

  return (
    <View style={styles.root}>
      <HeaderBar
        title={activeCategory}
        subtleBack
        onBack={() => router.back()}
        right={
          <Pressable
            onPress={() => router.push('/cart')}
            style={styles.cartIconBtn}
            accessibilityLabel="Open cart">
            <CartBoxIcon size={18} color={Colors.inkSoft} />
            {itemCount > 0 ? (
              <View style={styles.cartBadge}>
                <Text style={styles.cartBadgeText}>{itemCount}</Text>
              </View>
            ) : null}
          </Pressable>
        }
      />

      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <SearchBar
          value={query}
          onChangeText={setQuery}
          placeholder={`Search ${activeCategory.toLowerCase()}...`}
        />
        <Text style={styles.subNote}>Fresh picks from nearby stores</Text>

        <View style={styles.list}>
          {filtered.map((item) => {
            const qty = cart[item.id] ?? 0;
            return (
              <View key={item.id} style={[styles.rowCard, Shadows.card]}>
                <ZoomedImage source={item.image} size={58} zoom={4.1} radius={10} />
                <View style={styles.info}>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text style={styles.unit}>{item.unit}</Text>
                  <Text style={styles.price}>₹{item.price}</Text>
                </View>
                {qty > 0 ? (
                  <QtyStepper
                    qty={qty}
                    onDec={() => decItem(item.id)}
                    onInc={() => incItem(item.id)}
                  />
                ) : (
                  <Pressable
                    onPress={() => incItem(item.id)}
                    style={({ pressed }) => [styles.addBtn, pressed && styles.pressed]}>
                    <Text style={styles.addBtnText}>ADD</Text>
                  </Pressable>
                )}
              </View>
            );
          })}
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 10) + 4 }]}>
        <View>
          <Text style={styles.footerMeta}>{itemCount} items</Text>
          <Text style={styles.footerPrice}>₹{itemsSubtotal}</Text>
        </View>
        <PrimaryButton
          label="View cart →"
          compact
          disabled={itemCount === 0}
          onPress={() => router.push('/cart')}
          style={styles.footerBtn}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.canvas },
  flex: { flex: 1 },
  cartIconBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.tintGreenHeader,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cartBadge: {
    position: 'absolute',
    top: -2,
    right: -2,
    minWidth: 17,
    height: 17,
    borderRadius: 8.5,
    backgroundColor: Colors.green,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  cartBadgeText: {
    fontSize: 10,
    fontWeight: '800',
    color: Colors.white,
  },
  content: {
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: 20,
    gap: 10,
  },
  subNote: {
    fontSize: 12.5,
    color: Colors.muted,
    marginTop: 2,
  },
  list: {
    gap: 12,
  },
  rowCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: Colors.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    padding: 12,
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
  addBtn: {
    borderWidth: 1,
    borderColor: Colors.borderSelected,
    backgroundColor: Colors.white,
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 10,
  },
  addBtnText: {
    fontSize: 12.5,
    fontWeight: '800',
    color: Colors.greenDark,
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
    minWidth: 170,
  },
  pressed: { opacity: 0.85 },
});
