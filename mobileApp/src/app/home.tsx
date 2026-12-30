import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useMemo, useRef, useState, type ComponentRef } from 'react';
import {
  Image,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  ArrowRightIcon,
  BellIcon,
  BgoBrandMark,
  ChevronDownIcon,
  ChevronRightIcon,
  ClockIcon,
  HeartIcon,
  MicIcon,
  PinIcon,
  ScanFrameIcon,
  SearchIcon,
  ShoppingCartIcon,
  StarIcon,
  SunburstBadgeSvg,
} from '@/components/bgo/Icons';
import { BottomNav, ZoomedImage } from '@/components/bgo/SharedUI';
import { useApp } from '@/context/AppContext';
import {
  ALL_PRODUCTS,
  BgoImages,
  CATEGORIES,
  HERO_SLIDES,
  HOME_SHELVES,
  type HomeShelf,
  type ProductItem,
} from '@/data/bgo';
import { Colors, Radii, Shadows } from '@/theme/bgo';

const GRID_GAP = 8;
const PAGE_PAD = 12;

function MiniStepper({
  qty,
  onDec,
  onInc,
}: {
  qty: number;
  onDec: () => void;
  onInc: () => void;
}) {
  return (
    <View style={styles.miniStepWrap}>
      <Pressable onPress={onDec} hitSlop={6} style={styles.miniStepBtn}>
        <Text style={styles.miniStepText}>−</Text>
      </Pressable>
      <Text style={styles.miniStepVal}>{qty}</Text>
      <Pressable onPress={onInc} hitSlop={6} style={styles.miniStepBtn}>
        <Text style={styles.miniStepText}>+</Text>
      </Pressable>
    </View>
  );
}

/** Compact Zepto-style vertical product card (3 cards per row) */
function ProductCard({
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
    <View style={[styles.productCard, { width: cardWidth }]}>
      {/* Rounded White Image Frame */}
      <Pressable onPress={openDetail} style={[styles.productImgBox, { height: imgBoxH }]}>
        {item.zoomed ? (
          <ZoomedImage source={item.image} size={Math.round(cardWidth * 0.78)} zoom={4.1} radius={8} />
        ) : (
          <Image source={item.image} style={styles.productImg} resizeMode="contain" />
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
          <View style={styles.qtyCornerWrap}>
            <MiniStepper qty={qty} onDec={onDec} onInc={onAdd} />
          </View>
        ) : (
          <Pressable
            onPress={onAdd}
            hitSlop={6}
            accessibilityRole="button"
            accessibilityLabel={`Add ${item.name}`}
            style={({ pressed }) => [styles.plusSquareBtn, pressed && styles.pressed]}>
            <Text style={styles.plusSquareText}>+</Text>
          </Pressable>
        )}
      </Pressable>

      {/* Price + Strikethrough */}
      <Pressable onPress={openDetail}>
        <View style={styles.priceGroup}>
          <Text style={styles.price}>₹{item.price}</Text>
          {item.mrp ? <Text style={styles.mrp}>₹{item.mrp}</Text> : null}
        </View>

        {/* Name & Unit */}
        <Text style={styles.productName} numberOfLines={2}>
          {item.name}
        </Text>
        <Text style={styles.productUnit}>{item.unit}</Text>
      </Pressable>

      {/* Rating & ETA stacked cleanly like Zepto */}
      <View style={styles.ratingRow}>
        <StarIcon size={9.5} color="#2f9e44" />
        <Text style={styles.metaText} numberOfLines={1}>
          {item.rating}({item.reviews})
        </Text>
      </View>
      <View style={styles.ratingRow}>
        <ClockIcon size={9.5} color={Colors.textMid} strokeWidth={2.1} />
        <Text style={styles.metaEtaText} numberOfLines={1}>
          {item.eta}
        </Text>
      </View>
    </View>
  );
}

/** First section: Horizontal side-scroll shelf showing related products for the tapped category */
function HorizontalRelatedShelf({
  shelf,
  cardWidth,
  cart,
  likedIds,
  onToggleLike,
  onAdd,
  onDec,
  onSeeAll,
}: {
  shelf: HomeShelf;
  cardWidth: number;
  cart: Record<string, number>;
  likedIds: Record<string, boolean>;
  onToggleLike: (id: string) => void;
  onAdd: (id: string) => void;
  onDec: (id: string) => void;
  onSeeAll: () => void;
}) {
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);
  const offsetRef = useRef(0);

  const nudgeRight = () => {
    const next = offsetRef.current + cardWidth * 1.5;
    scrollRef.current?.scrollTo({ x: next, animated: true });
    offsetRef.current = next;
  };

  return (
    <View style={styles.shelfCard}>
      <View style={styles.shelfHeader}>
        <View style={styles.shelfTitleGroup}>
          {shelf.iconZoomed ? (
            <ZoomedImage source={shelf.iconImage} size={22} zoom={4.1} radius={6} />
          ) : (
            <Image
              source={shelf.iconImage}
              style={{ width: 28, height: 22 }}
              resizeMode="contain"
            />
          )}
          <Text style={styles.shelfTitle}>{shelf.title}</Text>
        </View>
        <Pressable onPress={onSeeAll} hitSlop={8} style={styles.seeAllBtn}>
          <Text style={styles.seeAllText}>See All</Text>
          <ArrowRightIcon size={12} color={Colors.greenDark} strokeWidth={2.5} />
        </Pressable>
      </View>

      <View style={styles.shelfRowWrap}>
        <ScrollView
          ref={scrollRef}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.shelfScrollContent}
          onScroll={(e) => {
            offsetRef.current = e.nativeEvent.contentOffset.x;
          }}
          scrollEventThrottle={32}>
          {shelf.items.map((item) => (
            <ProductCard
              key={item.id}
              item={item}
              cardWidth={cardWidth}
              qty={cart[item.id] ?? 0}
              liked={!!likedIds[item.id]}
              onToggleLike={() => onToggleLike(item.id)}
              onAdd={() => onAdd(item.id)}
              onDec={() => onDec(item.id)}
            />
          ))}
        </ScrollView>

        <Pressable
          onPress={nudgeRight}
          accessibilityLabel={`Scroll ${shelf.title} right`}
          style={({ pressed }) => [styles.scrollArrowBtn, Shadows.card, pressed && styles.pressed]}>
          <ChevronRightIcon size={16} color={Colors.inkSoft} strokeWidth={2.4} />
        </Pressable>
      </View>
    </View>
  );
}

/** Bottom sections: NO side scroll — compact 3-column grid + "See All ▸" button */
function GridProductSection({
  shelf,
  cardWidth,
  cart,
  likedIds,
  onToggleLike,
  onAdd,
  onDec,
  onSeeAll,
}: {
  shelf: HomeShelf;
  cardWidth: number;
  cart: Record<string, number>;
  likedIds: Record<string, boolean>;
  onToggleLike: (id: string) => void;
  onAdd: (id: string) => void;
  onDec: (id: string) => void;
  onSeeAll: () => void;
}) {
  return (
    <View style={styles.gridSection}>
      <Text style={styles.gridSectionTitle}>{shelf.title}</Text>

      <View style={styles.gridWrap}>
        {shelf.items.map((item) => (
          <ProductCard
            key={item.id}
            item={item}
            cardWidth={cardWidth}
            qty={cart[item.id] ?? 0}
            liked={!!likedIds[item.id]}
            onToggleLike={() => onToggleLike(item.id)}
            onAdd={() => onAdd(item.id)}
            onDec={() => onDec(item.id)}
          />
        ))}
      </View>

      <Pressable
        onPress={onSeeAll}
        style={({ pressed }) => [styles.seeAllBar, pressed && styles.pressed]}>
        <Text style={styles.seeAllBarText}>See All</Text>
        <Text style={styles.seeAllBarArrow}>▸</Text>
      </Pressable>
    </View>
  );
}

export default function HomeScreen() {
  const { profile, setActiveCategory, cart, incItem, decItem, itemCount, showToast } = useApp();
  const [query, setQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState<string>('Vegetables');
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const [slideIndex, setSlideIndex] = useState(0);
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();

  const bannerWidth = width - PAGE_PAD * 2;
  // Exact 3-column card width inside PAGE_PAD * 2 + 2 gaps
  const gridCardWidth = Math.floor((width - PAGE_PAD * 2 - GRID_GAP * 2) / 3);
  // Side-scroll card width matches the exact compact 3-column size (minus inner shelf pad)
  const shelfCardWidth = Math.floor((width - PAGE_PAD * 2 - 20 - GRID_GAP * 2) / 3);

  const toggleLike = (id: string) => {
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const openCategoryPage = (label: string) => {
    setActiveCategory(label);
    router.push('/products');
  };

  const handleCategoryChipPress = (label: string) => {
    const hasShelf = HOME_SHELVES.some(
      (s) => s.categoryLabel.toLowerCase() === label.toLowerCase(),
    );
    if (hasShelf) {
      setSelectedCat(label);
    } else {
      // Categories without a dedicated home shelf open their Products screen directly
      openCategoryPage(label);
    }
  };

  // First shelf = selected category's related products (side-scroll enabled!)
  const featuredShelf = useMemo(() => {
    return (
      HOME_SHELVES.find((s) => s.categoryLabel.toLowerCase() === selectedCat.toLowerCase()) ??
      HOME_SHELVES[0]
    );
  }, [selectedCat]);

  // All remaining sections below = pure 3-column grid (NO side scroll!)
  const lowerShelves = useMemo(() => {
    return HOME_SHELVES.filter((s) => s.id !== featuredShelf.id);
  }, [featuredShelf]);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return null;
    return ALL_PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q),
    );
  }, [query]);

  const handleBannerScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const x = e.nativeEvent.contentOffset.x;
    const idx = Math.round(x / bannerWidth);
    if (idx !== slideIndex && idx >= 0 && idx < HERO_SLIDES.length) {
      setSlideIndex(idx);
    }
  };

  return (
    <View style={styles.root}>
      <StatusBar style="light" />

      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.pageContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled">
        {/* Emerald Gradient Header + Overlapping Banner Canvas */}
        <LinearGradient
          colors={[
            Colors.heroHeaderStart,
            Colors.heroHeaderMid,
            Colors.heroHeaderEnd,
            Colors.white,
          ]}
          locations={[0, 0.36, 0.68, 0.98]}
          style={[styles.topGradient, { paddingTop: Math.max(insets.top, 8) + 6 }]}>
          {/* Top Bar */}
          <View style={styles.topBar}>
            <View style={styles.brandBlock}>
              <BgoBrandMark width={30} height={24} />
              <Text style={styles.brandWord}>B-GO</Text>
            </View>

            <View style={styles.topDivider} />

            <Pressable
              onPress={() => router.push('/edit-profile')}
              style={styles.locationBlock}>
              <PinIcon size={17} color={Colors.white} />
              <View style={styles.flex}>
                <Text style={styles.deliverLabel}>Deliver to</Text>
                <View style={styles.addrRow}>
                  <Text style={styles.addrText} numberOfLines={1}>
                    {profile.address}
                  </Text>
                  <ChevronDownIcon size={13} color={Colors.white} />
                </View>
              </View>
            </Pressable>

            <View style={styles.topActions}>
              <Pressable
                onPress={() => router.push('/notifications')}
                style={styles.headerIconBtn}
                accessibilityLabel="Notifications">
                <BellIcon size={22} color={Colors.white} strokeWidth={2} />
                <View style={styles.notifDot} />
              </Pressable>

              <Pressable
                onPress={() => router.push('/cart')}
                style={styles.headerIconBtn}
                accessibilityLabel="Open cart">
                <ShoppingCartIcon size={22} color={Colors.white} strokeWidth={2} />
                {itemCount > 0 ? (
                  <View style={styles.cartBadge}>
                    <Text style={styles.cartBadgeText}>
                      {itemCount > 99 ? '99+' : itemCount}
                    </Text>
                  </View>
                ) : null}
              </Pressable>
            </View>
          </View>

          {/* Search Pill */}
          <View style={[styles.searchPill, Shadows.card]}>
            <SearchIcon size={18} color={Colors.inkSoft} strokeWidth={2.2} />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Search for vegetables, groceries, milk and more..."
              placeholderTextColor={Colors.mutedAlt}
              style={styles.searchInput}
              returnKeyType="search"
            />
            <Pressable
              onPress={() => showToast('Voice search coming soon (demo)')}
              hitSlop={8}>
              <MicIcon size={19} color={Colors.green} />
            </Pressable>
            <View style={styles.searchDivider} />
            <Pressable
              onPress={() => showToast('Scan product barcode coming soon (demo)')}
              hitSlop={8}>
              <ScanFrameIcon size={19} color={Colors.inkSoft} />
            </Pressable>
          </View>

          {/* Hero Promo Carousel */}
          <View style={styles.bannerOuter}>
            <ScrollView
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
              onMomentumScrollEnd={handleBannerScroll}
              decelerationRate="fast"
              snapToInterval={bannerWidth}
              style={{ width: bannerWidth }}>
              {HERO_SLIDES.map((slide) => (
                <View key={slide.id} style={[styles.bannerSlide, { width: bannerWidth }]}>
                  <Image
                    source={BgoImages.heroBanner}
                    style={styles.bannerBg}
                    resizeMode="cover"
                  />
                  <LinearGradient
                    colors={['rgba(247,252,240,0.92)', 'rgba(247,252,240,0.45)', 'transparent']}
                    start={{ x: 0, y: 0.5 }}
                    end={{ x: 0.65, y: 0.5 }}
                    style={StyleSheet.absoluteFill}
                  />

                  <View style={styles.bannerCopy}>
                    <Text style={styles.bannerTitle}>{slide.title}</Text>
                    <Text style={styles.bannerSub}>{slide.subtitle}</Text>
                    <Pressable
                      onPress={() => router.push('/categories')}
                      style={({ pressed }) => [styles.bannerCta, pressed && styles.pressed]}>
                      <LinearGradient
                        colors={[Colors.greenStart, Colors.heroHeaderStart]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0.4 }}
                        style={styles.bannerCtaGrad}>
                        <Text style={styles.bannerCtaText}>{slide.cta}</Text>
                        <ArrowRightIcon size={13} color={Colors.white} />
                      </LinearGradient>
                    </Pressable>
                  </View>

                  <View style={styles.sunburstWrap}>
                    <SunburstBadgeSvg size={82} />
                    <View style={styles.sunburstTextWrap}>
                      <Text style={styles.burstTop}>{slide.badgeTop}</Text>
                      <Text style={styles.burstMain}>{slide.badgeMain}</Text>
                      <Text style={styles.burstMid}>{slide.badgeMid}</Text>
                      <Text style={styles.burstBottom}>{slide.badgeBottom}</Text>
                    </View>
                  </View>
                </View>
              ))}
            </ScrollView>

            <View style={styles.bannerDots}>
              {HERO_SLIDES.map((s, idx) => (
                <View
                  key={s.id}
                  style={[styles.bannerDot, idx === slideIndex && styles.bannerDotActive]}
                />
              ))}
            </View>
          </View>
        </LinearGradient>

        {/* Horizontal Category Icon Strip (tapping updates the top related shelf!) */}
        <View style={[styles.catStripCard, Shadows.card]}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.catStripScroll}>
            {CATEGORIES.map((cat) => {
              const active =
                selectedCat.toLowerCase() === cat.label.toLowerCase();
              return (
                <Pressable
                  key={cat.id}
                  onPress={() => handleCategoryChipPress(cat.label)}
                  style={({ pressed }) => [styles.catStripItem, pressed && styles.pressed]}>
                  <View
                    style={[
                      styles.catStripIconWrap,
                      active && styles.catStripIconActive,
                    ]}>
                    {cat.zoomed ? (
                      <ZoomedImage source={cat.image} size={44} zoom={4.1} radius={10} />
                    ) : (
                      <Image
                        source={cat.image}
                        style={{ width: 46, height: 40 }}
                        resizeMode="contain"
                      />
                    )}
                  </View>
                  <Text
                    style={[styles.catStripLabel, active && styles.catStripLabelActive]}
                    numberOfLines={1}>
                    {cat.shortLabel}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>

        {/* Search Results Mode OR Top Horizontal Related Shelf + Lower 3-Col Grids */}
        {searchResults ? (
          <View style={styles.searchResultsWrap}>
            <View style={styles.searchResultHead}>
              <Text style={styles.shelfTitle}>
                Results for &ldquo;{query.trim()}&rdquo; ({searchResults.length})
              </Text>
              <Pressable onPress={() => setQuery('')}>
                <Text style={styles.seeAllText}>Clear</Text>
              </Pressable>
            </View>
            {searchResults.length === 0 ? (
              <View style={[styles.emptySearch, Shadows.card]}>
                <Text style={styles.emptySearchTitle}>No items found</Text>
                <Text style={styles.emptySearchSub}>
                  Try searching for tomatoes, milk, rice, bread or apples.
                </Text>
              </View>
            ) : (
              <View style={styles.gridWrap}>
                {searchResults.map((item) => (
                  <ProductCard
                    key={item.id}
                    item={item}
                    cardWidth={gridCardWidth}
                    qty={cart[item.id] ?? 0}
                    liked={!!likedIds[item.id]}
                    onToggleLike={() => toggleLike(item.id)}
                    onAdd={() => incItem(item.id)}
                    onDec={() => decItem(item.id)}
                  />
                ))}
              </View>
            )}
          </View>
        ) : (
          <View style={styles.shelvesWrap}>
            {/* FIRST section: Side-scroll related products for selected category */}
            <HorizontalRelatedShelf
              shelf={featuredShelf}
              cardWidth={shelfCardWidth}
              cart={cart}
              likedIds={likedIds}
              onToggleLike={toggleLike}
              onAdd={incItem}
              onDec={decItem}
              onSeeAll={() => openCategoryPage(featuredShelf.categoryLabel)}
            />

            {/* LOWER sections: NO side scroll — clean 3-column Zepto grids */}
            {lowerShelves.map((shelf) => (
              <GridProductSection
                key={shelf.id}
                shelf={shelf}
                cardWidth={gridCardWidth}
                cart={cart}
                likedIds={likedIds}
                onToggleLike={toggleLike}
                onAdd={incItem}
                onDec={decItem}
                onSeeAll={() => openCategoryPage(shelf.categoryLabel)}
              />
            ))}

            {/* Compact Live Order Tracking Strip */}
            <Pressable
              onPress={() => router.push('/tracking')}
              style={({ pressed }) => [styles.activeOrderBar, pressed && styles.pressed]}>
              <Image
                source={BgoImages.trackScooty}
                style={styles.activeRiderImg}
                resizeMode="contain"
              />
              <View style={styles.flex}>
                <Text style={styles.activeOrderTitle}>Order #BG1042 is on the way</Text>
                <Text style={styles.activeOrderSub}>Arriving in about 8 min · Live tracking</Text>
              </View>
              <View style={styles.trackPill}>
                <Text style={styles.trackPillText}>Track</Text>
              </View>
            </Pressable>

            {/* Bottom Brand Promise Footer (Zepto-style seamless full-bleed) */}
            <View style={styles.footerBannerWrap}>
              <Image
                source={BgoImages.homeFooterSeal}
                style={{
                  width: Math.round(width * 0.74),
                  height: Math.round(width * 0.74 * (592 / 1199)),
                }}
                resizeMode="contain"
              />
              <Image
                source={BgoImages.homeFooterSkyline}
                style={{
                  width,
                  height: Math.round(width * (395 / 1199)),
                  marginTop: 8,
                }}
                resizeMode="cover"
              />
            </View>
          </View>
        )}
      </ScrollView>

      <BottomNav />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  flex: { flex: 1 },
  pageContent: {
    paddingBottom: 8,
  },
  topGradient: {
    paddingHorizontal: PAGE_PAD,
    paddingBottom: 10,
    gap: 11,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  brandBlock: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  brandWord: {
    fontSize: 18,
    fontWeight: '900',
    color: Colors.brandYellow,
    letterSpacing: -0.4,
  },
  topDivider: {
    width: 1,
    height: 24,
    backgroundColor: 'rgba(255,255,255,0.35)',
    marginHorizontal: 2,
  },
  locationBlock: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  deliverLabel: {
    fontSize: 10.5,
    color: 'rgba(255,255,255,0.82)',
    fontWeight: '600',
  },
  addrRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  addrText: {
    flexShrink: 1,
    fontSize: 12.5,
    fontWeight: '800',
    color: Colors.white,
    letterSpacing: -0.2,
  },
  topActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  headerIconBtn: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  notifDot: {
    position: 'absolute',
    top: 4,
    right: 5,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.badgeRed,
    borderWidth: 1.2,
    borderColor: Colors.heroHeaderStart,
  },
  cartBadge: {
    position: 'absolute',
    top: 1,
    right: 0,
    minWidth: 17,
    height: 17,
    borderRadius: 8.5,
    backgroundColor: Colors.badgeRed,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
    borderWidth: 1.2,
    borderColor: Colors.heroHeaderStart,
  },
  cartBadgeText: {
    fontSize: 9.5,
    fontWeight: '800',
    color: Colors.white,
  },
  searchPill: {
    height: 44,
    borderRadius: 12,
    backgroundColor: Colors.white,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 13.5,
    color: Colors.ink,
    paddingVertical: 0,
  },
  searchDivider: {
    width: 1,
    height: 18,
    backgroundColor: Colors.borderField,
  },
  bannerOuter: {
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#e9f6df',
    ...Shadows.card,
  },
  bannerSlide: {
    height: 152,
    position: 'relative',
    justifyContent: 'center',
  },
  bannerBg: {
    ...StyleSheet.absoluteFill,
    width: '100%',
    height: '100%',
  },
  bannerCopy: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    maxWidth: '64%',
    gap: 5,
    zIndex: 2,
  },
  bannerTitle: {
    fontSize: 20,
    fontWeight: '900',
    fontStyle: 'italic',
    color: '#09381d',
    lineHeight: 23,
    letterSpacing: -0.4,
  },
  bannerSub: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#204930',
    lineHeight: 15,
  },
  bannerCta: {
    alignSelf: 'flex-start',
    borderRadius: Radii.pill,
    overflow: 'hidden',
    marginTop: 5,
  },
  bannerCtaGrad: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 13,
    paddingVertical: 7,
  },
  bannerCtaText: {
    fontSize: 12,
    fontWeight: '800',
    color: Colors.white,
  },
  sunburstWrap: {
    position: 'absolute',
    right: 8,
    top: 22,
    width: 82,
    height: 82,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  sunburstTextWrap: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  burstTop: {
    fontSize: 8.5,
    fontWeight: '800',
    color: '#1b3d24',
    lineHeight: 10,
  },
  burstMain: {
    fontSize: 18,
    fontWeight: '900',
    color: '#c63d12',
    lineHeight: 20,
  },
  burstMid: {
    fontSize: 10.5,
    fontWeight: '900',
    color: '#0a4b21',
    lineHeight: 11,
  },
  burstBottom: {
    fontSize: 7,
    fontWeight: '700',
    color: '#24422c',
    marginTop: 1,
  },
  bannerDots: {
    position: 'absolute',
    bottom: 8,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 5,
  },
  bannerDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(10,56,29,0.28)',
  },
  bannerDotActive: {
    width: 14,
    backgroundColor: Colors.greenDark,
  },
  catStripCard: {
    marginHorizontal: PAGE_PAD,
    marginTop: 2,
    backgroundColor: Colors.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.borderGreen,
    paddingVertical: 10,
  },
  catStripScroll: {
    paddingHorizontal: 10,
    gap: 10,
  },
  catStripItem: {
    width: 66,
    alignItems: 'center',
    gap: 5,
  },
  catStripIconWrap: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    backgroundColor: 'transparent',
  },
  catStripIconActive: {
    backgroundColor: 'transparent',
  },
  catStripLabel: {
    fontSize: 10.5,
    fontWeight: '700',
    color: Colors.ink,
    textAlign: 'center',
  },
  catStripLabelActive: {
    color: Colors.greenDark,
    fontWeight: '800',
  },
  shelvesWrap: {
    paddingHorizontal: PAGE_PAD,
    marginTop: 12,
    gap: 18,
  },
  // Top Horizontal Related Shelf
  shelfCard: {
    backgroundColor: Colors.shelfBg,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.shelfBorder,
    paddingTop: 10,
    paddingBottom: 12,
    gap: 9,
  },
  shelfHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    gap: 8,
  },
  shelfTitleGroup: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  shelfTitle: {
    fontSize: 15.5,
    fontWeight: '900',
    color: Colors.ink,
    letterSpacing: -0.3,
  },
  seeAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  seeAllText: {
    fontSize: 12,
    fontWeight: '800',
    color: Colors.greenDark,
  },
  shelfRowWrap: {
    position: 'relative',
  },
  shelfScrollContent: {
    paddingHorizontal: 9,
    paddingRight: 28,
    gap: GRID_GAP,
  },
  scrollArrowBtn: {
    position: 'absolute',
    right: 6,
    top: '28%',
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // Lower 3-Column Grid Sections (NO horizontal scroll)
  gridSection: {
    gap: 10,
  },
  gridSectionTitle: {
    fontSize: 16.5,
    fontWeight: '900',
    color: Colors.ink,
    letterSpacing: -0.3,
  },
  gridWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: GRID_GAP,
  },
  seeAllBar: {
    height: 40,
    borderRadius: 10,
    backgroundColor: '#f2f4f3',
    borderWidth: 1,
    borderColor: '#e6eae7',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: 2,
  },
  seeAllBarText: {
    fontSize: 13,
    fontWeight: '800',
    color: Colors.ink,
  },
  seeAllBarArrow: {
    fontSize: 12,
    color: Colors.ink,
  },
  // Compact Zepto-style Product Card
  productCard: {
    gap: 2,
  },
  productImgBox: {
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
  productImg: {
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
  plusSquareBtn: {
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
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  plusSquareText: {
    fontSize: 19,
    fontWeight: '600',
    color: '#e51f5b',
    lineHeight: 21,
    marginTop: -1,
  },
  qtyCornerWrap: {
    position: 'absolute',
    bottom: 5,
    right: 5,
  },
  miniStepWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e51f5b',
    borderRadius: 8,
    height: 26,
    paddingHorizontal: 1,
  },
  miniStepBtn: {
    width: 22,
    height: 26,
    alignItems: 'center',
    justifyContent: 'center',
  },
  miniStepText: {
    fontSize: 14,
    fontWeight: '800',
    color: Colors.white,
    lineHeight: 16,
  },
  miniStepVal: {
    minWidth: 15,
    textAlign: 'center',
    fontSize: 11.5,
    fontWeight: '800',
    color: Colors.white,
  },
  priceGroup: {
    flexDirection: 'row',
    alignItems: 'baseline',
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
  productName: {
    fontSize: 11.5,
    fontWeight: '700',
    color: Colors.ink,
    lineHeight: 14.5,
  },
  productUnit: {
    fontSize: 10,
    fontWeight: '500',
    color: Colors.muted,
    marginTop: 1,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginTop: 1,
  },
  metaText: {
    fontSize: 9.5,
    fontWeight: '700',
    color: '#2f9e44',
  },
  metaEtaText: {
    fontSize: 9.5,
    fontWeight: '500',
    color: Colors.textMid,
  },
  searchResultsWrap: {
    paddingHorizontal: PAGE_PAD,
    marginTop: 14,
    gap: 10,
  },
  searchResultHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  emptySearch: {
    backgroundColor: Colors.white,
    borderRadius: 14,
    padding: 24,
    alignItems: 'center',
    gap: 6,
  },
  emptySearchTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.ink,
  },
  emptySearchSub: {
    fontSize: 12.5,
    color: Colors.muted,
    textAlign: 'center',
  },
  activeOrderBar: {
    backgroundColor: Colors.tintGreenSoft,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.borderSelected,
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 2,
  },
  activeRiderImg: {
    width: 44,
    height: 40,
  },
  activeOrderTitle: {
    fontSize: 13.5,
    fontWeight: '800',
    color: Colors.ink,
  },
  activeOrderSub: {
    fontSize: 11.5,
    color: Colors.greenText,
    fontWeight: '600',
  },
  trackPill: {
    backgroundColor: Colors.green,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: Radii.pill,
  },
  trackPillText: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: '800',
  },
  footerBannerWrap: {
    marginHorizontal: -PAGE_PAD,
    marginTop: 10,
    paddingTop: 12,
    backgroundColor: Colors.white,
    alignItems: 'center',
  },
  pressed: { opacity: 0.85 },
});
