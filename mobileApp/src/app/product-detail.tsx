import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useMemo, useState } from 'react';
import {
  Image,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronUpIcon,
  ClockIcon,
  FastDeliveryBadgeIcon,
  HeartIcon,
  InfoCircleIcon,
  NoReturnBadgeIcon,
  SearchIcon,
  ShareIcon,
  ShoppingCartIcon,
  ZapIcon,
} from '@/components/bgo/Icons';
import { BgoLogoBadge, ZoomedImage } from '@/components/bgo/SharedUI';
import { useApp } from '@/context/AppContext';
import { ALL_PRODUCTS, type ProductItem } from '@/data/bgo';
import { Colors, Radii, Shadows } from '@/theme/bgo';

function getHighlights(item: ProductItem): { label: string; value: string }[] {
  const map: Record<string, { type: string; goodFor: string; nutrients: string }> = {
    Vegetables: {
      type: 'Fresh Farm Produce',
      goodFor: 'Daily Cooking & Immunity',
      nutrients: 'Vitamin C, Potassium & Fiber',
    },
    Fruits: {
      type: 'Seasonal Fresh Fruit',
      goodFor: 'Energy & Hydration',
      nutrients: 'Vitamins, Antioxidants & Fiber',
    },
    Groceries: {
      type: 'Kitchen Essential',
      goodFor: 'Everyday Family Meals',
      nutrients: 'Carbohydrates & Protein',
    },
    'Milk & Dairy': {
      type: 'Fresh Dairy Product',
      goodFor: 'Bone Health & Protein',
      nutrients: 'Calcium, Vitamin D & Protein',
    },
    'Bakery & Snacks': {
      type: 'Fresh Bakery & Snack',
      goodFor: 'Breakfast & Tea Time',
      nutrients: 'Energy & Carbohydrates',
    },
  };
  const meta = map[item.category] ?? map.Groceries;
  return [
    { label: 'Imported', value: 'No' },
    { label: 'Product Type', value: meta.type },
    { label: 'Good For', value: meta.goodFor },
    { label: 'Top Nutrients', value: meta.nutrients },
    { label: 'Brand', value: 'B-GO Fresh Picks' },
    { label: 'Dietary Preference', value: 'Veg' },
  ];
}

export default function ProductDetailScreen() {
  const params = useLocalSearchParams<{ id?: string }>();
  const { cart, incItem, decItem, itemCount, showToast } = useApp();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();

  const product = useMemo(() => {
    return ALL_PRODUCTS.find((p) => p.id === params.id) ?? ALL_PRODUCTS[0];
  }, [params.id]);

  const [liked, setLiked] = useState(false);
  const [likedRelated, setLikedRelated] = useState<Record<string, boolean>>({});
  const [slideIdx, setSlideIdx] = useState(0);
  const [showStickyHeader, setShowStickyHeader] = useState(false);
  const [highlightsOpen, setHighlightsOpen] = useState(true);
  const [highlightsExpanded, setHighlightsExpanded] = useState(false);
  const [infoOpen, setInfoOpen] = useState(true);
  const [infoExpanded, setInfoExpanded] = useState(false);

  const qty = cart[product.id] ?? 0;
  const savings = product.mrp ? Math.max(0, product.mrp - product.price) : 0;
  const highlights = useMemo(() => getHighlights(product), [product]);
  const visibleHighlights = highlightsExpanded ? highlights : highlights.slice(0, 2);

  const relatedProducts = useMemo(() => {
    const sameCat = ALL_PRODUCTS.filter(
      (p) => p.id !== product.id && p.category === product.category,
    );
    const others = ALL_PRODUCTS.filter(
      (p) => p.id !== product.id && p.category !== product.category,
    );
    return [...sameCat, ...others].slice(0, 6);
  }, [product]);

  const handleScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const y = e.nativeEvent.contentOffset.y;
    if (y > 240 && !showStickyHeader) {
      setShowStickyHeader(true);
    } else if (y <= 240 && showStickyHeader) {
      setShowStickyHeader(false);
    }
  };

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />

      {/* Floating / Sticky Header */}
      <View
        style={[
          styles.topBar,
          { paddingTop: Math.max(insets.top, 8) + 6 },
          showStickyHeader && styles.topBarSticky,
        ]}>
        <View style={styles.topLeftGroup}>
          <Pressable
            onPress={() => router.back()}
            style={[styles.circleBtn, !showStickyHeader && Shadows.backBtn]}
            accessibilityLabel="Go back">
            <ChevronLeftIcon size={20} color={Colors.ink} strokeWidth={2.2} />
          </Pressable>
          <BgoLogoBadge size={28} />
        </View>

        {showStickyHeader ? (
          <View style={styles.miniHeaderInfo}>
            <View style={styles.miniThumbBox}>
              {product.zoomed ? (
                <ZoomedImage source={product.image} size={32} zoom={4.1} radius={6} />
              ) : (
                <Image source={product.image} style={styles.miniThumb} resizeMode="contain" />
              )}
            </View>
            <View style={styles.flex}>
              <Text style={styles.miniTitle} numberOfLines={1}>
                {product.name}
              </Text>
              <View style={styles.miniPriceRow}>
                <Text style={styles.miniPrice}>₹{product.price}</Text>
                {product.mrp ? <Text style={styles.miniMrp}>₹{product.mrp}</Text> : null}
              </View>
            </View>
          </View>
        ) : (
          <View style={styles.flex} />
        )}

        <View style={styles.topRightActions}>
          <Pressable
            onPress={() => router.push('/categories')}
            style={[styles.circleBtn, !showStickyHeader && Shadows.backBtn]}
            accessibilityLabel="Search products">
            <SearchIcon size={18} color={Colors.ink} strokeWidth={2.1} />
          </Pressable>
          <Pressable
            onPress={() => showToast(`Share link copied for ${product.name}`)}
            style={[styles.circleBtn, !showStickyHeader && Shadows.backBtn]}
            accessibilityLabel="Share product">
            <ShareIcon size={18} color={Colors.ink} strokeWidth={2} />
          </Pressable>
        </View>
      </View>

      {/* Scrollable Body */}
      <ScrollView
        style={styles.flex}
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}>
        {/* Product Image Carousel */}
        <View style={styles.heroWrap}>
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={(e) => {
              setSlideIdx(Math.round(e.nativeEvent.contentOffset.x / width));
            }}>
            {[0, 1, 2, 3].map((idx) => (
              <View key={idx} style={[styles.heroSlide, { width }]}>
                {product.zoomed ? (
                  <ZoomedImage source={product.image} size={230} zoom={4.1} radius={16} />
                ) : (
                  <Image
                    source={product.image}
                    style={[
                      styles.heroImage,
                      idx === 1 && { transform: [{ scale: 1.12 }] },
                      idx === 2 && { transform: [{ scale: 0.92 }, { rotate: '-3deg' }] },
                      idx === 3 && { transform: [{ scale: 1.05 }] },
                    ]}
                    resizeMode="contain"
                  />
                )}
              </View>
            ))}
          </ScrollView>

          <Pressable
            onPress={() => showToast('Quality checked fresh stock from Rajampeta')}
            style={[styles.heroCornerBtn, styles.heroInfoPos, Shadows.backBtn]}>
            <InfoCircleIcon size={20} color={Colors.ink} />
          </Pressable>

          <Pressable
            onPress={() => {
              setLiked((v) => !v);
              showToast(!liked ? 'Added to wishlist' : 'Removed from wishlist');
            }}
            style={[styles.heroCornerBtn, styles.heroHeartPos, Shadows.backBtn]}>
            <HeartIcon
              size={20}
              color={liked ? '#ec165f' : Colors.ink}
              filled={liked}
              strokeWidth={2}
            />
          </Pressable>

          <View style={styles.dotsRow}>
            {[0, 1, 2, 3].map((i) => (
              <View key={i} style={[styles.dot, i === slideIdx && styles.dotActive]} />
            ))}
          </View>
        </View>

        <View style={styles.cardsContainer}>
          {/* Main Price & Info Card */}
          <View style={[styles.card, Shadows.card]}>
            <View style={styles.etaChip}>
              <ZapIcon size={11} color="#4d5b65" />
              <Text style={styles.etaChipText}>{product.eta}</Text>
            </View>

            <Text style={styles.productTitle}>{product.name}</Text>
            <Text style={styles.netQty}>Net quantity: {product.unit}</Text>

            <View style={styles.priceBadge}>
              <Text style={styles.priceBadgeText}>₹{product.price}</Text>
            </View>

            <View style={styles.mrpRow}>
              <Text style={styles.mrpText}>
                MRP{' '}
                {product.mrp ? (
                  <Text style={styles.mrpStrike}>₹{product.mrp}</Text>
                ) : (
                  `₹${product.price}`
                )}{' '}
                (incl. of all taxes)
              </Text>
              {savings > 0 ? <Text style={styles.savingsText}>₹{savings} OFF</Text> : null}
            </View>
          </View>

          {/* Policy / Delivery Badges */}
          <View style={[styles.card, Shadows.card, styles.badgesRow]}>
            <View style={styles.policyBox}>
              <NoReturnBadgeIcon size={38} />
              <Text style={styles.policyText}>No return or replacement</Text>
            </View>
            <View style={styles.policyBox}>
              <FastDeliveryBadgeIcon size={38} />
              <Text style={styles.policyText}>Fast Delivery</Text>
            </View>
          </View>

          {/* Highlights Accordion */}
          <View style={[styles.card, Shadows.card]}>
            <Pressable
              onPress={() => setHighlightsOpen((o) => !o)}
              style={styles.accordionHeader}>
              <Text style={styles.sectionTitle}>Highlights</Text>
              {highlightsOpen ? (
                <ChevronUpIcon size={18} color={Colors.inkSoft} />
              ) : (
                <ChevronDownIcon size={18} color={Colors.inkSoft} />
              )}
            </Pressable>

            {highlightsOpen ? (
              <View style={styles.accordionBody}>
                {visibleHighlights.map((row) => (
                  <View key={row.label} style={styles.specRow}>
                    <Text style={styles.specLabel}>{row.label}</Text>
                    <Text style={styles.specValue}>{row.value}</Text>
                  </View>
                ))}

                <Pressable
                  onPress={() => setHighlightsExpanded((v) => !v)}
                  style={styles.togglePill}>
                  <Text style={styles.togglePillText}>
                    {highlightsExpanded ? 'View less' : 'View more'}
                  </Text>
                  {highlightsExpanded ? (
                    <ChevronUpIcon size={14} color="#e51f5b" />
                  ) : (
                    <ChevronDownIcon size={14} color="#e51f5b" />
                  )}
                </Pressable>
              </View>
            ) : null}
          </View>

          {/* Information Accordion */}
          <View style={[styles.card, Shadows.card]}>
            <Pressable
              onPress={() => setInfoOpen((o) => !o)}
              style={styles.accordionHeader}>
              <Text style={styles.sectionTitle}>Information</Text>
              {infoOpen ? (
                <ChevronUpIcon size={18} color={Colors.inkSoft} />
              ) : (
                <ChevronDownIcon size={18} color={Colors.inkSoft} />
              )}
            </Pressable>

            {infoOpen ? (
              <View style={styles.accordionBody}>
                <View style={styles.specRow}>
                  <Text style={styles.specLabel}>Disclaimer</Text>
                  <Text style={styles.specValueLong}>
                    All images are for representational purposes only. It is advised that you
                    read batch and manufacturing details, directions for use, allergen
                    information, and nutritional claims mentioned on the label before consuming
                    the product.
                  </Text>
                </View>

                {infoExpanded ? (
                  <>
                    <View style={styles.specRow}>
                      <Text style={styles.specLabel}>Customer Care Details</Text>
                      <Text style={styles.specValueLong}>
                        In case of any issue, contact us{'\n'}E-mail address: support@b-go.in
                      </Text>
                    </View>
                    <View style={styles.specRow}>
                      <Text style={styles.specLabel}>Marketed By</Text>
                      <Text style={styles.specValueLong}>
                        B-GO Delivery Service, Main Road, Rajampeta, Andhra Pradesh.
                      </Text>
                    </View>
                  </>
                ) : null}

                <Pressable
                  onPress={() => setInfoExpanded((v) => !v)}
                  style={styles.togglePill}>
                  <Text style={styles.togglePillText}>
                    {infoExpanded ? 'View less' : 'View more'}
                  </Text>
                  {infoExpanded ? (
                    <ChevronUpIcon size={14} color="#e51f5b" />
                  ) : (
                    <ChevronDownIcon size={14} color="#e51f5b" />
                  )}
                </Pressable>
              </View>
            ) : null}
          </View>

          {/* You might also like */}
          <View style={[styles.card, Shadows.card, styles.relatedCard]}>
            <Text style={styles.sectionTitle}>You might also like</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.relatedRow}>
              {relatedProducts.map((rel) => {
                const relQty = cart[rel.id] ?? 0;
                const relLiked = !!likedRelated[rel.id];
                return (
                  <View key={rel.id} style={styles.relItem}>
                    <Pressable
                      onPress={() =>
                        router.push({ pathname: '/product-detail', params: { id: rel.id } })
                      }
                      style={styles.relImgBox}>
                      {rel.zoomed ? (
                        <ZoomedImage source={rel.image} size={88} zoom={4.1} radius={10} />
                      ) : (
                        <Image source={rel.image} style={styles.relImg} resizeMode="contain" />
                      )}
                      <Pressable
                        onPress={() =>
                          setLikedRelated((prev) => ({ ...prev, [rel.id]: !prev[rel.id] }))
                        }
                        style={styles.relHeart}>
                        <HeartIcon
                          size={15}
                          color={relLiked ? '#e51f5b' : '#b7c1ba'}
                          filled={relLiked}
                        />
                      </Pressable>

                      {relQty > 0 ? (
                        <View style={styles.relQtyPill}>
                          <Pressable onPress={() => decItem(rel.id)} style={styles.relQtyBtn}>
                            <Text style={styles.relQtyBtnText}>−</Text>
                          </Pressable>
                          <Text style={styles.relQtyVal}>{relQty}</Text>
                          <Pressable onPress={() => incItem(rel.id)} style={styles.relQtyBtn}>
                            <Text style={styles.relQtyBtnText}>+</Text>
                          </Pressable>
                        </View>
                      ) : (
                        <Pressable
                          onPress={() => incItem(rel.id)}
                          style={styles.relPlusBtn}>
                          <Text style={styles.relPlusText}>+</Text>
                        </Pressable>
                      )}
                    </Pressable>

                    <Pressable
                      onPress={() =>
                        router.push({ pathname: '/product-detail', params: { id: rel.id } })
                      }>
                      <View style={styles.relPriceRow}>
                        <Text style={styles.relPrice}>₹{rel.price}</Text>
                        {rel.mrp ? <Text style={styles.relMrp}>₹{rel.mrp}</Text> : null}
                      </View>
                      <Text style={styles.relName} numberOfLines={2}>
                        {rel.name}
                      </Text>
                      <Text style={styles.relUnit}>{rel.unit}</Text>
                      <View style={styles.relEtaRow}>
                        <ClockIcon size={10} color={Colors.textMid} />
                        <Text style={styles.relEtaText}>{rel.eta}</Text>
                      </View>
                    </Pressable>
                  </View>
                );
              })}
            </ScrollView>
          </View>
        </View>
      </ScrollView>

      {/* Sticky Bottom Cart Bar */}
      <View style={[styles.bottomBar, { paddingBottom: Math.max(insets.bottom, 10) + 4 }]}>
        <Pressable
          onPress={() => router.push('/cart')}
          style={({ pressed }) => [styles.viewCartBtn, pressed && styles.pressed]}>
          <View style={styles.cartIconWrap}>
            <ShoppingCartIcon size={20} color={Colors.ink} strokeWidth={2.1} />
            {itemCount > 0 ? (
              <View style={styles.viewCartBadge}>
                <Text style={styles.viewCartBadgeText}>{itemCount}</Text>
              </View>
            ) : null}
          </View>
          <Text style={styles.viewCartText}>View Cart</Text>
        </Pressable>

        {qty > 0 ? (
          <View style={styles.qtyActionBar}>
            <Pressable
              onPress={() => decItem(product.id)}
              style={styles.qtyActionBtn}
              accessibilityLabel="Decrease quantity">
              <Text style={styles.qtyActionSign}>−</Text>
            </Pressable>
            <Text style={styles.qtyActionVal}>{qty}</Text>
            <Pressable
              onPress={() => incItem(product.id)}
              style={styles.qtyActionBtn}
              accessibilityLabel="Increase quantity">
              <Text style={styles.qtyActionSign}>+</Text>
            </Pressable>
          </View>
        ) : (
          <Pressable
            onPress={() => {
              incItem(product.id);
              showToast(`${product.name} added to cart`);
            }}
            style={({ pressed }) => [styles.addActionBtn, pressed && styles.pressed]}>
            <Text style={styles.addActionText}>Add to cart</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#f3f5f4' },
  flex: { flex: 1 },
  topBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingBottom: 10,
    gap: 10,
  },
  topBarSticky: {
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: '#e9eeeb',
    ...Shadows.card,
  },
  circleBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#eaefec',
    alignItems: 'center',
    justifyContent: 'center',
  },
  topLeftGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  topRightActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  miniHeaderInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  miniThumbBox: {
    width: 36,
    height: 36,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e6ece8',
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  miniThumb: {
    width: 32,
    height: 32,
  },
  miniTitle: {
    fontSize: 13.5,
    fontWeight: '800',
    color: Colors.ink,
  },
  miniPriceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  miniPrice: {
    fontSize: 12.5,
    fontWeight: '800',
    color: Colors.ink,
  },
  miniMrp: {
    fontSize: 11,
    color: Colors.mutedLight,
    textDecorationLine: 'line-through',
  },
  heroWrap: {
    backgroundColor: Colors.white,
    position: 'relative',
    paddingTop: 58,
    paddingBottom: 24,
  },
  heroSlide: {
    height: 270,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.white,
  },
  heroImage: {
    width: '80%',
    height: 240,
  },
  heroCornerBtn: {
    position: 'absolute',
    bottom: 24,
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#eaefec',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroInfoPos: { left: 16 },
  heroHeartPos: { right: 16 },
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#cfd6d2',
  },
  dotActive: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: Colors.ink,
  },
  cardsContainer: {
    paddingHorizontal: 12,
    paddingTop: 10,
    gap: 12,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 15,
    borderWidth: 1,
    borderColor: '#eaf0ec',
  },
  etaChip: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#f1f4f6',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginBottom: 8,
  },
  etaChipText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#344652',
  },
  productTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: Colors.ink,
    letterSpacing: -0.3,
  },
  netQty: {
    fontSize: 13,
    color: Colors.muted,
    marginTop: 3,
    marginBottom: 10,
  },
  priceBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#1d7d34',
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: 7,
    marginBottom: 8,
  },
  priceBadgeText: {
    color: Colors.white,
    fontSize: 18,
    fontWeight: '900',
  },
  mrpRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },
  mrpText: {
    fontSize: 13,
    color: '#5b6b62',
    fontWeight: '500',
  },
  mrpStrike: {
    textDecorationLine: 'line-through',
  },
  savingsText: {
    fontSize: 12.5,
    fontWeight: '800',
    color: '#1d7d34',
  },
  badgesRow: {
    flexDirection: 'row',
    gap: 10,
    padding: 12,
  },
  policyBox: {
    flex: 1,
    backgroundColor: '#f4f8fa',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 10,
    alignItems: 'center',
    gap: 8,
  },
  policyText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.ink,
    textAlign: 'center',
  },
  accordionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    fontSize: 16.5,
    fontWeight: '800',
    color: Colors.ink,
    letterSpacing: -0.2,
  },
  accordionBody: {
    marginTop: 12,
    gap: 12,
  },
  specRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  specLabel: {
    width: '34%',
    fontSize: 13,
    color: '#7a8780',
    fontWeight: '500',
  },
  specValue: {
    flex: 1,
    fontSize: 13,
    color: Colors.ink,
    fontWeight: '600',
  },
  specValueLong: {
    flex: 1,
    fontSize: 13,
    color: Colors.ink,
    lineHeight: 19,
  },
  togglePill: {
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#fdf2f6',
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: Radii.pill,
    marginTop: 4,
  },
  togglePillText: {
    fontSize: 12.5,
    fontWeight: '800',
    color: '#e51f5b',
  },
  relatedCard: {
    gap: 12,
    paddingRight: 0,
  },
  relatedRow: {
    paddingRight: 14,
    gap: 10,
  },
  relItem: {
    width: 118,
    gap: 3,
  },
  relImgBox: {
    width: 118,
    height: 114,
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
  relImg: {
    width: '86%',
    height: '86%',
  },
  relHeart: {
    position: 'absolute',
    top: 4,
    right: 4,
    padding: 3,
  },
  relPlusBtn: {
    position: 'absolute',
    bottom: 5,
    right: 5,
    width: 30,
    height: 28,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: '#e51f5b',
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  relPlusText: {
    fontSize: 19,
    fontWeight: '600',
    color: '#e51f5b',
    lineHeight: 21,
    marginTop: -1,
  },
  relQtyPill: {
    position: 'absolute',
    bottom: 5,
    right: 5,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e51f5b',
    borderRadius: 8,
    height: 26,
  },
  relQtyBtn: {
    width: 22,
    height: 26,
    alignItems: 'center',
    justifyContent: 'center',
  },
  relQtyBtnText: {
    fontSize: 14,
    fontWeight: '800',
    color: Colors.white,
  },
  relQtyVal: {
    minWidth: 16,
    textAlign: 'center',
    fontSize: 11.5,
    fontWeight: '800',
    color: Colors.white,
  },
  relPriceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
  },
  relPrice: {
    fontSize: 13.5,
    fontWeight: '900',
    color: Colors.ink,
  },
  relMrp: {
    fontSize: 10.5,
    color: Colors.mutedLight,
    textDecorationLine: 'line-through',
  },
  relName: {
    fontSize: 11.5,
    fontWeight: '700',
    color: Colors.ink,
    lineHeight: 14.5,
  },
  relUnit: {
    fontSize: 10,
    color: Colors.muted,
  },
  relEtaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginTop: 1,
  },
  relEtaText: {
    fontSize: 9.5,
    color: Colors.textMid,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: '#e9eeeb',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingTop: 10,
    gap: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 10,
  },
  viewCartBtn: {
    flex: 0.9,
    height: 48,
    borderRadius: 12,
    borderWidth: 1.2,
    borderColor: '#dce3de',
    backgroundColor: Colors.white,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  cartIconWrap: {
    position: 'relative',
  },
  viewCartBadge: {
    position: 'absolute',
    top: -6,
    right: -7,
    minWidth: 17,
    height: 17,
    borderRadius: 8.5,
    backgroundColor: '#ef2e6a',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  viewCartBadgeText: {
    color: Colors.white,
    fontSize: 10,
    fontWeight: '800',
  },
  viewCartText: {
    fontSize: 14.5,
    fontWeight: '800',
    color: Colors.ink,
  },
  addActionBtn: {
    flex: 1.1,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#ef2e6a',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addActionText: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.white,
  },
  qtyActionBar: {
    flex: 1.1,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#ef2e6a',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
  },
  qtyActionBtn: {
    width: 34,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyActionSign: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.white,
    lineHeight: 24,
  },
  qtyActionVal: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.white,
  },
  pressed: { opacity: 0.85 },
});
