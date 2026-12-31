import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useMemo, useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  BgoBagSpeedIcon,
  ClockIcon,
  HeartIcon,
  ShoppingCartIcon,
  StarIcon,
} from '@/components/bgo/Icons';
import { HeaderBar, SearchBar, ZoomedImage } from '@/components/bgo/SharedUI';
import { useApp } from '@/context/AppContext';
import { ALL_PRODUCTS, FREE_DELIVERY_THRESHOLD, type ProductItem } from '@/data/bgo';
import { Colors, Radii, Shadows } from '@/theme/bgo';

const PAGE_PAD = 12;
const GRID_GAP = 8;

const FILTER_CATEGORIES = [
  'All',
  'Vegetables',
  'Fruits',
  'Groceries',
  'Milk & Dairy',
  'Bakery & Snacks',
  'Medical',
  'Food Orders',
  'Personal Care',
  'Home Needs',
] as const;

function GridCard({
  item,
  cardWidth,
  qty,
  liked,
  onToggleLike,
  onAdd,
  onDec,
}: {
  item: ProductItem;
  cardWidth: number;
  qty: number;
  liked: boolean;
  onToggleLike: () => void;
  onAdd: () => void;
  onDec: () => void;
}) {
  const imgBoxH = Math.round(cardWidth * 0.96);
  const openDetail = () => {
    router.push({ pathname: '/product-detail', params: { id: item.id } });
  };

  return (
    <View style={[styles.card, { width: cardWidth }]}>
      <Pressable onPress={openDetail} style={[styles.imgBox, { height: imgBoxH }]}>
        {item.zoomed ? (
          <ZoomedImage
            source={item.image}
            size={Math.round(cardWidth * 0.78)}
            zoom={4.1}
            radius={8}
          />
        ) : (
          <Image source={item.image} style={styles.img} resizeMode="contain" />
        )}

        <Pressable
          onPress={onToggleLike}
          hitSlop={6}
          accessibilityLabel={`Favorite ${item.name}`}
          style={styles.heartBtn}>
          <HeartIcon
            size={15}
            color={liked ? '#e51f5b' : '#b7c1ba'}
            strokeWidth={1.9}
            filled={liked}
          />
        </Pressable>

        {qty > 0 ? (
          <View style={styles.qtyPill}>
            <Pressable onPress={onDec} hitSlop={6} style={styles.qtyBtn}>
              <Text style={styles.qtySign}>−</Text>
            </Pressable>
            <Text style={styles.qtyVal}>{qty}</Text>
            <Pressable onPress={onAdd} hitSlop={6} style={styles.qtyBtn}>
              <Text style={styles.qtySign}>+</Text>
            </Pressable>
          </View>
        ) : (
          <Pressable
            onPress={onAdd}
            hitSlop={6}
            accessibilityLabel={`Add ${item.name}`}
            style={({ pressed }) => [styles.plusBtn, pressed && styles.pressed]}>
            <Text style={styles.plusText}>+</Text>
          </Pressable>
        )}
      </Pressable>

      <Pressable onPress={openDetail}>
        <View style={styles.priceRow}>
          <Text style={styles.price}>₹{item.price}</Text>
          {item.mrp ? <Text style={styles.mrp}>₹{item.mrp}</Text> : null}
          {item.discountPct ? (
            <View style={styles.offPill}>
              <Text style={styles.offText}>{item.discountPct}%</Text>
            </View>
          ) : null}
        </View>
        <Text style={styles.name} numberOfLines={2}>
          {item.name}
        </Text>
        <Text style={styles.unit}>{item.unit}</Text>
        <View style={styles.metaRow}>
          <StarIcon size={9.5} color="#2f9e44" />
          <Text style={styles.ratingText}>
            {item.rating}({item.reviews})
          </Text>
        </View>
        <View style={styles.metaRow}>
          <ClockIcon size={9.5} color={Colors.textMid} strokeWidth={2.1} />
          <Text style={styles.etaText}>{item.eta}</Text>
        </View>
      </Pressable>
    </View>
  );
}

export default function ProductsScreen() {
  const { activeCategory, setActiveCategory, cart, incItem, decItem, itemCount, itemsSubtotal } =
    useApp();
  const [query, setQuery] = useState('');
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();

  const cardWidth = Math.floor((width - PAGE_PAD * 2 - GRID_GAP * 2) / 3);
  const remaining = Math.max(0, FREE_DELIVERY_THRESHOLD - itemsSubtotal);
  const barPct = itemsSubtotal === 0 ? 0 : Math.min(100, Math.round((itemsSubtotal / FREE_DELIVERY_THRESHOLD) * 100));

  const categoryProducts = useMemo(() => {
    if (activeCategory === 'All' || activeCategory === 'Any Other Item') return ALL_PRODUCTS;
    return ALL_PRODUCTS.filter(
      (p) => p.category.toLowerCase() === activeCategory.toLowerCase(),
    );
  }, [activeCategory]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return categoryProducts;
    return categoryProducts.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q),
    );
  }, [query, categoryProducts]);

  return (
    <View style={styles.root}>
      <HeaderBar
        title={activeCategory === 'All' ? 'All Products' : activeCategory}
        subtitle={`${filtered.length} items available`}
        subtleBack
        onBack={() => router.back()}
        right={
          <Pressable
            onPress={() => router.push('/cart')}
            style={styles.cartBtn}
            accessibilityLabel="Open cart">
            <ShoppingCartIcon size={19} color={Colors.inkSoft} strokeWidth={2.1} />
            {itemCount > 0 ? (
              <View style={styles.cartBadge}>
                <Text style={styles.cartBadgeText}>{itemCount}</Text>
              </View>
            ) : null}
          </Pressable>
        }
      />

      {/* Search + Category Pills */}
      <View style={styles.topControls}>
        <SearchBar
          value={query}
          onChangeText={setQuery}
          placeholder={`Search in ${activeCategory.toLowerCase()}...`}
          style={styles.search}
        />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsScroll}>
          {FILTER_CATEGORIES.map((cat) => {
            const active = activeCategory.toLowerCase() === cat.toLowerCase();
            return (
              <Pressable
                key={cat}
                onPress={() => setActiveCategory(cat)}
                style={[styles.chip, active && styles.chipActive]}>
                <Text style={[styles.chipText, active && styles.chipTextActive]}>{cat}</Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      {/* 3-Column Compact Product Grid */}
      <ScrollView
        style={styles.flex}
        contentContainerStyle={[
          styles.content,
          { paddingBottom: Math.max(insets.bottom, 12) + 86 },
        ]}
        showsVerticalScrollIndicator={false}>
        {filtered.length === 0 ? (
          <View style={[styles.emptyCard, Shadows.card]}>
            <Text style={styles.emptyTitle}>No products found</Text>
            <Text style={styles.emptySub}>Try another search or switch category above.</Text>
          </View>
        ) : (
          <View style={styles.grid}>
            {filtered.map((item) => (
              <GridCard
                key={item.id}
                item={item}
                cardWidth={cardWidth}
                qty={cart[item.id] ?? 0}
                liked={!!likedIds[item.id]}
                onToggleLike={() =>
                  setLikedIds((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                }
                onAdd={() => incItem(item.id)}
                onDec={() => decItem(item.id)}
              />
            ))}
          </View>
        )}
      </ScrollView>

      {/* Sticky Bottom Cart Bar with Free-Delivery Progress */}
      <View style={[styles.bottomBar, { paddingBottom: Math.max(insets.bottom, 10) + 4 }]}>
        <View style={styles.freeStrip}>
          <BgoBagSpeedIcon size={24} />
          <View style={styles.flex}>
            <Text style={styles.freeText} numberOfLines={1}>
              {remaining === 0 ? (
                <Text style={styles.freeBold}>Free delivery unlocked!</Text>
              ) : (
                <>
                  Shop for <Text style={styles.freeBold}>₹{remaining}</Text> → Free delivery
                </>
              )}
            </Text>
            <View style={styles.track}>
              <LinearGradient
                colors={[Colors.greenStart, Colors.heroHeaderStart]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={[styles.fill, { width: `${barPct}%` }]}
              />
            </View>
          </View>
        </View>

        <Pressable
          onPress={() => router.push('/cart')}
          disabled={itemCount === 0}
          style={({ pressed }) => [
            styles.viewCartBtn,
            itemCount === 0 && styles.viewCartDisabled,
            pressed && itemCount > 0 && styles.pressed,
          ]}>
          <ShoppingCartIcon size={17} color={Colors.white} strokeWidth={2.2} />
          <Text style={styles.viewCartText}>
            {itemCount > 0 ? `Cart (${itemCount})` : 'Cart'}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  flex: { flex: 1 },
  cartBtn: {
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
    backgroundColor: '#ef2e6a',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  cartBadgeText: {
    fontSize: 10,
    fontWeight: '800',
    color: Colors.white,
  },
  topControls: {
    backgroundColor: Colors.white,
    paddingTop: 10,
    paddingBottom: 10,
    gap: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#edf1ee',
  },
  search: {
    marginHorizontal: PAGE_PAD,
    height: 42,
  },
  chipsScroll: {
    paddingHorizontal: PAGE_PAD,
    gap: 7,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: Radii.pill,
    borderWidth: 1,
    borderColor: '#d9e5dc',
    backgroundColor: Colors.white,
  },
  chipActive: {
    backgroundColor: Colors.heroHeaderStart,
    borderColor: Colors.heroHeaderStart,
  },
  chipText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: Colors.ink,
  },
  chipTextActive: {
    color: Colors.white,
    fontWeight: '800',
  },
  content: {
    paddingHorizontal: PAGE_PAD,
    paddingTop: 12,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: GRID_GAP,
    rowGap: 14,
  },
  card: {
    gap: 2,
  },
  imgBox: {
    width: '100%',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e6ece8',
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    marginBottom: 4,
    overflow: 'hidden',
  },
  img: {
    width: '86%',
    height: '86%',
  },
  heartBtn: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  plusBtn: {
    position: 'absolute',
    bottom: 5,
    right: 5,
    width: 30,
    height: 28,
    borderRadius: 8,
    backgroundColor: Colors.white,
    borderWidth: 1.5,
    borderColor: '#e51f5b',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  plusText: {
    fontSize: 19,
    fontWeight: '600',
    color: '#e51f5b',
    lineHeight: 21,
    marginTop: -1,
  },
  qtyPill: {
    position: 'absolute',
    bottom: 5,
    right: 5,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e51f5b',
    borderRadius: 8,
    height: 26,
    paddingHorizontal: 1,
  },
  qtyBtn: {
    width: 22,
    height: 26,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtySign: {
    fontSize: 14,
    fontWeight: '800',
    color: Colors.white,
    lineHeight: 16,
  },
  qtyVal: {
    minWidth: 15,
    textAlign: 'center',
    fontSize: 11.5,
    fontWeight: '800',
    color: Colors.white,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  price: {
    fontSize: 13.5,
    fontWeight: '900',
    color: Colors.ink,
  },
  mrp: {
    fontSize: 10,
    color: Colors.mutedLight,
    textDecorationLine: 'line-through',
  },
  offPill: {
    backgroundColor: '#d9f5d0',
    paddingHorizontal: 4,
    paddingVertical: 1,
    borderRadius: 3,
  },
  offText: {
    fontSize: 8.5,
    fontWeight: '800',
    color: '#13692a',
  },
  name: {
    fontSize: 11.5,
    fontWeight: '700',
    color: Colors.ink,
    lineHeight: 14.5,
  },
  unit: {
    fontSize: 10,
    fontWeight: '500',
    color: Colors.muted,
    marginTop: 1,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginTop: 1,
  },
  ratingText: {
    fontSize: 9.5,
    fontWeight: '700',
    color: '#2f9e44',
  },
  etaText: {
    fontSize: 9.5,
    fontWeight: '500',
    color: Colors.textMid,
  },
  emptyCard: {
    backgroundColor: Colors.canvas,
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
    gap: 6,
    marginTop: 20,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.ink,
  },
  emptySub: {
    fontSize: 13,
    color: Colors.muted,
    textAlign: 'center',
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: '#e9eeeb',
    paddingHorizontal: 12,
    paddingTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 10,
  },
  freeStrip: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  freeText: {
    fontSize: 11.5,
    color: Colors.inkSoft,
    marginBottom: 4,
  },
  freeBold: {
    fontWeight: '800',
    color: Colors.ink,
  },
  track: {
    height: 6,
    borderRadius: Radii.pill,
    backgroundColor: '#e6ebe8',
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: Radii.pill,
  },
  viewCartBtn: {
    height: 44,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: '#ef2e6a',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  viewCartDisabled: {
    backgroundColor: '#c9cfd1',
  },
  viewCartText: {
    color: Colors.white,
    fontSize: 13.5,
    fontWeight: '800',
  },
  pressed: { opacity: 0.85 },
});
