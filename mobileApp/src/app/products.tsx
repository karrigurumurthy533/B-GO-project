import { router } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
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
import { ALL_PRODUCTS } from '@/data/bgo';
import { Colors, Shadows } from '@/theme/bgo';

export default function ProductsScreen() {
  const { activeCategory, cart, incItem, decItem, itemCount, itemsSubtotal } = useApp();
  const [query, setQuery] = useState('');
  const insets = useSafeAreaInsets();

  const categoryProducts = useMemo(() => {
    const matched = ALL_PRODUCTS.filter(
      (p) => p.category.toLowerCase() === activeCategory.toLowerCase(),
    );
    return matched.length > 0 ? matched : ALL_PRODUCTS.filter((p) => p.category === 'Groceries');
  }, [activeCategory]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return categoryProducts;
    return categoryProducts.filter(
      (p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q),
    );
  }, [query, categoryProducts]);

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
              <Pressable
                key={item.id}
                onPress={() =>
                  router.push({ pathname: '/product-detail', params: { id: item.id } })
                }
                style={[styles.rowCard, Shadows.card]}>
                {item.zoomed ? (
                  <ZoomedImage source={item.image} size={68} zoom={4.1} radius={10} />
                ) : (
                  <Image source={item.image} style={styles.photo} resizeMode="contain" />
                )}
                <View style={styles.info}>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text style={styles.unit}>{item.unit}</Text>
                  <Text style={styles.desc} numberOfLines={2}>
                    {item.description}
                  </Text>
                  <View style={styles.priceRow}>
                    <Text style={styles.price}>₹{item.price}</Text>
                    {item.mrp ? <Text style={styles.mrp}>₹{item.mrp}</Text> : null}
                    {item.discountPct ? (
                      <View style={styles.discountBadge}>
                        <Text style={styles.discountText}>{item.discountPct}% OFF</Text>
                      </View>
                    ) : null}
                  </View>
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
                    <Text style={styles.addBtnText}>Add +</Text>
                  </Pressable>
                )}
              </Pressable>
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
    backgroundColor: Colors.badgeRed,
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
  photo: {
    width: 68,
    height: 68,
    borderRadius: 10,
    backgroundColor: Colors.white,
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
    fontSize: 11.5,
    fontWeight: '600',
    color: Colors.muted,
  },
  desc: {
    fontSize: 11.5,
    color: Colors.textSub,
    lineHeight: 15,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 3,
  },
  price: {
    fontSize: 14.5,
    fontWeight: '800',
    color: Colors.ink,
  },
  mrp: {
    fontSize: 12,
    color: Colors.mutedLight,
    textDecorationLine: 'line-through',
  },
  discountBadge: {
    backgroundColor: Colors.discountBg,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 5,
  },
  discountText: {
    fontSize: 9.5,
    fontWeight: '800',
    color: Colors.discountText,
  },
  addBtn: {
    backgroundColor: Colors.addBtnStart,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 9,
  },
  addBtnText: {
    fontSize: 12.5,
    fontWeight: '800',
    color: Colors.white,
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
