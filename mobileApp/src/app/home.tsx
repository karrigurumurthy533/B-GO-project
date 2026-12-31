import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useMemo, useRef, useState, type ComponentRef } from 'react';
import {
  Animated,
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
  ChevronDownIcon,
  ChevronRightIcon,
  ClockIcon,
  HeartIcon,
  MicIcon,
  PinOutlineIcon,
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
const DASHBOARD_PROMO_CARDS = [
  { id: 'flash-deals', title: 'Flash Deals', category: 'Groceries', image: BgoImages.fruits, offer: 'UP TO 50% OFF', badgeColor: '#f2c542', badgeTextColor: '#4b1d69', backgroundColor: '#652a91' },
  { id: 'rice-pulses', title: 'Rice & Pulses', category: 'Groceries', image: ALL_PRODUCTS.find((item) => item.id === 'rice')?.image ?? BgoImages.groceries, offer: '10% OFF', badgeColor: '#43a36d', badgeTextColor: '#ffffff', backgroundColor: '#e7ad38' },
  { id: 'snacks', title: 'Snacks & Munchies', category: 'Bakery & Snacks', image: BgoImages.bakerySnacks, offer: '25% OFF', badgeColor: '#ffd24d', badgeTextColor: '#5a1720', backgroundColor: '#8c2023' },
  { id: 'oil', title: 'Sona Sikka Oil', category: 'Groceries', image: ALL_PRODUCTS.find((item) => item.id === 'oil')?.image ?? BgoImages.groceries, offer: 'BEST PRICE', badgeColor: '#f2c542', badgeTextColor: '#49320b', backgroundColor: '#e7ad38' },
  { id: 'fruits-vegetables', title: 'Fruits & Vegetables', category: 'Vegetables', image: BgoImages.vegetables, offer: 'FRESH DEAL', badgeColor: '#8c49be', badgeTextColor: '#ffffff', backgroundColor: '#e7ad38' },
] as const;
const TRUSTED_VENDOR_CARDS = [
  { id: 'vendor-1', image: require('../../assets/venders/v1.png') },
  { id: 'vendor-2', image: require('../../assets/venders/v2.png') },
  { id: 'vendor-3', image: require('../../assets/venders/v3.png') },
  { id: 'vendor-4', image: require('../../assets/venders/v4.png') },
  { id: 'vendor-5', image: require('../../assets/venders/v5.png') },
  { id: 'vendor-6', image: require('../../assets/venders/v6.png') },
  { id: 'vendor-7', image: require('../../assets/venders/v7.png') },
  { id: 'vendor-8', image: require('../../assets/venders/v8.png') },
  { id: 'vendor-9', image: require('../../assets/venders/v9.png') },
  { id: 'vendor-10', image: require('../../assets/venders/v10.png') },
  { id: 'vendor-11', image: require('../../assets/venders/v11.png') },
] as const;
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
  imageHeightMultiplier = 0.82,
}: {
  item: ProductItem;
  cardWidth: number;
  qty: number;
  liked: boolean;
  onToggleLike: () => void;
  onAdd: () => void;
  onDec: () => void;
  imageHeightMultiplier?: number;
}) {
  const imgBoxH = Math.round(cardWidth * imageHeightMultiplier);

  const openDetail = () => {
    router.push({ pathname: '/product-detail', params: { id: item.id } });
  };

  return (
    <View style={[styles.productCard, { width: cardWidth }]}>
      {/* Rounded White Image Frame */}
      <Pressable onPress={openDetail} style={[styles.productImgBox, { height: imgBoxH }]}>
        {item.zoomed ? (
          <ZoomedImage source={item.image} size={Math.round(cardWidth * 0.92)} zoom={4.1} radius={8} />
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
            color={Colors.green}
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

      <Pressable onPress={openDetail} style={styles.productTextBlock}>
        <View style={styles.productTopLine}>
          <Text style={styles.productName} numberOfLines={1}>{item.name}</Text>
          <View style={styles.priceGroup}>
            <Text style={styles.price}>₹{item.price}</Text>
            {item.mrp ? <Text style={styles.mrp}>₹{item.mrp}</Text> : null}
          </View>
        </View>
        <View style={styles.productMetaLine}>
          <Text style={styles.productUnit} numberOfLines={1}>{item.unit}</Text>
          <View style={styles.metaEtaLine}>
            <ClockIcon size={9.5} color={Colors.textMid} strokeWidth={2.1} />
            <Text style={styles.metaEtaText} numberOfLines={1}>{item.eta}</Text>
          </View>
        </View>
        <View style={styles.ratingRow}>
          <StarIcon size={9.5} color="#2f9e44" />
          <Text style={styles.metaText} numberOfLines={1}>{item.rating}({item.reviews})</Text>
        </View>
      </Pressable>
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
          {shelf.categoryLabel.toLowerCase() !== 'vegetables' && (
            <>
              {shelf.iconZoomed ? (
                <ZoomedImage source={shelf.iconImage} size={22} zoom={4.1} radius={6} />
              ) : (
                <Image
                  source={shelf.iconImage}
                  style={{ width: 28, height: 22 }}
                  resizeMode="contain"
                />
              )}
            </>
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
              imageHeightMultiplier={0.82}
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

function PromoCardsCarousel() {
  const scrollRef = useRef<ScrollView>(null);
  const indexRef = useRef(0);
  const interval = 152;

  useEffect(() => {
    const timer = setInterval(() => {
      const nextIndex = indexRef.current + 1;
      indexRef.current = nextIndex;
      scrollRef.current?.scrollTo({ x: nextIndex * interval, y: 0, animated: true });
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  return (
    <View style={styles.quickCardsCarouselBand}>
      <Text style={styles.quickCardsCarouselTitle}>Near My Trusted Vendors</Text>
      <ScrollView
        ref={scrollRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={interval}
        snapToAlignment="start"
        decelerationRate="fast"
        disableIntervalMomentum
        contentContainerStyle={styles.quickCardsCarouselContent}
        onMomentumScrollEnd={(event) => {
          const index = Math.round(event.nativeEvent.contentOffset.x / interval);
          if (index >= TRUSTED_VENDOR_CARDS.length) {
            indexRef.current = 0;
            scrollRef.current?.scrollTo({ x: 0, y: 0, animated: false });
          } else {
            indexRef.current = Math.max(0, index);
          }
        }}>
        {[...TRUSTED_VENDOR_CARDS, ...TRUSTED_VENDOR_CARDS].map((vendor, index) => (
          <View
            key={`${vendor.id}-${index}`}
            style={[styles.quickPromoCard, { backgroundColor: ['#F4C742', '#7841A5', '#203A74'][index % 3] }]}>
            <Image source={vendor.image} style={styles.trustedVendorCarouselImage} resizeMode="contain" />
          </View>
        ))}
      </ScrollView>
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
  const categoryScrollRef = useRef<ScrollView>(null);
  const categoryIndexRef = useRef(0);
  const offerBadgeScale = useRef(new Animated.Value(1)).current;

  const bannerWidth = width - PAGE_PAD * 2;
  // Exact 3-column card width inside PAGE_PAD * 2 + 2 gaps
  const gridCardWidth = Math.floor((width - PAGE_PAD * 2 - GRID_GAP * 2) / 3);
  // Side-scroll card width matches the exact compact 3-column size (minus inner shelf pad)
  const shelfCardWidth = gridCardWidth;

  useEffect(() => {
    const timer = setInterval(() => {
      const nextIndex = categoryIndexRef.current + 1;
      categoryIndexRef.current = nextIndex;
      categoryScrollRef.current?.scrollTo({
        x: nextIndex * 86,
        y: 0,
        animated: true,
      });
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(offerBadgeScale, { toValue: 1.12, duration: 650, useNativeDriver: true }),
        Animated.timing(offerBadgeScale, { toValue: 1, duration: 650, useNativeDriver: true }),
      ]),
    );
    pulse.start();
    return () => pulse.stop();
  }, [offerBadgeScale]);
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
              <Image source={BgoImages.logo} style={styles.brandLogo} resizeMode="contain" />
            </View>

            <View style={styles.topDivider} />

            <Pressable
              onPress={() => router.push('/edit-profile')}
              style={styles.locationBlock}>
              <PinOutlineIcon size={17} color={Colors.white} strokeWidth={2} />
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

                <View style={styles.quickCardsBoard}>
          <Pressable
            onPress={() => openCategoryPage(DASHBOARD_PROMO_CARDS[0].category)}
            style={({ pressed }) => [styles.quickGridCard, styles.quickGridFeaturedCard, { backgroundColor: DASHBOARD_PROMO_CARDS[0].backgroundColor }, pressed && styles.pressed]}>
            <Image source={DASHBOARD_PROMO_CARDS[0].image} style={[styles.quickCardBackground, styles.quickGridFeaturedImage]} resizeMode="cover" />
            <LinearGradient
              colors={['rgba(101,42,145,0.28)', 'rgba(47,17,71,0.68)']}
              style={StyleSheet.absoluteFill}
            />
            <Animated.View style={[styles.quickOfferBadge, styles.quickGridFeaturedBadge, { backgroundColor: DASHBOARD_PROMO_CARDS[0].badgeColor, transform: [{ scale: offerBadgeScale }] }]}>
              <Text style={[styles.quickOfferBadgeText, { color: DASHBOARD_PROMO_CARDS[0].badgeTextColor }]}>{DASHBOARD_PROMO_CARDS[0].offer}</Text>
            </Animated.View>
            <Text style={styles.quickCardTitle} numberOfLines={2}>{DASHBOARD_PROMO_CARDS[0].title}</Text>
          </Pressable>
          <View style={styles.quickGridCardsRight}>
            {DASHBOARD_PROMO_CARDS.slice(1).map((card) => (
              <Pressable
                key={card.id}
                onPress={() => openCategoryPage(card.category)}
                style={({ pressed }) => [styles.quickGridCard, styles.quickGridSmallCard, { backgroundColor: card.backgroundColor }, pressed && styles.pressed]}>
                <Image
                  source={card.image}
                  style={[styles.quickCardBackground, (card.id === 'oil' || card.id === 'snacks') && styles.quickCardBackgroundLarge]}
                  resizeMode="cover"
                />
                <LinearGradient
                  colors={card.id === 'snacks' ? ['rgba(140,32,35,0.08)', 'rgba(62,12,20,0.48)'] : ['rgba(17,10,30,0.04)', 'rgba(17,10,30,0.66)']}
                  style={StyleSheet.absoluteFill}
                />
                <Animated.View style={[styles.quickOfferBadge, { backgroundColor: card.badgeColor, transform: [{ scale: offerBadgeScale }] }]}>
                  <Text style={[styles.quickOfferBadgeText, { color: card.badgeTextColor }]}>{card.offer}</Text>
                </Animated.View>
                <Text style={[styles.quickCardTitle, { color: card.backgroundColor === '#e7ad38' ? '#3D2B08' : Colors.white, textShadowRadius: 0 }]} numberOfLines={2}>{card.title}</Text>
              </Pressable>
            ))}
          </View>
        </View>


        {/* Horizontal Category Icon Strip (tapping updates the top related shelf!) */}
        <View style={[styles.catStripCard, Shadows.card]}>
          <ScrollView
            ref={categoryScrollRef}
            horizontal
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={(event) => {
              const index = Math.round(event.nativeEvent.contentOffset.x / 86);
              if (index >= CATEGORIES.length) {
                categoryIndexRef.current = 0;
                categoryScrollRef.current?.scrollTo({ x: 0, y: 0, animated: false });
              } else {
                categoryIndexRef.current = Math.max(0, index);
              }
            }}
            snapToInterval={86}
            snapToAlignment="start"
            decelerationRate="fast"
            disableIntervalMomentum
            contentContainerStyle={styles.catStripScroll}>
            {[...CATEGORIES, ...CATEGORIES].map((cat, index) => {
              const active =
                selectedCat.toLowerCase() === cat.label.toLowerCase();
              return (
                <Pressable
                  key={`${cat.id}-${index}`}
                  onPress={() => handleCategoryChipPress(cat.label)}
                  style={({ pressed }) => [styles.catStripItem, pressed && styles.pressed]}>
                  <View
                    style={[
                      styles.catStripIconWrap,
                      active && styles.catStripIconActive,
                    ]}>
                    {cat.zoomed ? (
                      <ZoomedImage source={cat.image} size={56} zoom={4.1} radius={10} />
                    ) : (
                      <Image
                        source={cat.image}
                        style={{ width: 58, height: 52 }}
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
            {featuredShelf.id === 'groceries' ? (
              <PromoCardsCarousel />
            ) : null}
            {lowerShelves.map((shelf) => (
              <React.Fragment key={shelf.id}>
                <GridProductSection
                  shelf={shelf}
                  cardWidth={gridCardWidth}
                  cart={cart}
                  likedIds={likedIds}
                  onToggleLike={toggleLike}
                  onAdd={incItem}
                  onDec={decItem}
                  onSeeAll={() => openCategoryPage(shelf.categoryLabel)}
                />
                {shelf.id === 'groceries' && featuredShelf.id !== 'groceries' ? (
                  <PromoCardsCarousel />
                ) : null}
              </React.Fragment>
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
  brandLogo: {
    width: 38,
    height: 38,
    borderRadius: 8,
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
  quickCardsBoard: {
    marginTop: 4,
    paddingHorizontal: PAGE_PAD,
    paddingVertical: 8,
    flexDirection: 'row',
    gap: 8,
    backgroundColor: '#fff6d8',
  },
  quickGridCard: {
    borderRadius: 11,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#e7ad38',
  },
  quickGridFeaturedCard: {
    width: '31%',
    height: 260,
  },
  quickGridFeaturedImage: {
    transform: [{ scale: 1.08 }],
  },
  quickGridFeaturedBadge: {
    left: 7,
    right: 7,
    paddingVertical: 5,
    borderRadius: 9,
  },
  quickGridCardsRight: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 8,
  },
  quickGridSmallCard: {
    width: '48.3%',
    height: 126,
  },
  quickCardsCarouselBand: {
    marginTop: 4,
    paddingVertical: 8,
    backgroundColor: '#fff6d8',
  },
  quickCardsCarouselTitle: {
    marginHorizontal: PAGE_PAD,
    marginBottom: 8,
    fontSize: 15,
    fontWeight: '900',
    color: Colors.ink,
  },
  trustedVendorCarouselImage: {
    width: '110%',
    height: '110%',
    borderRadius: 16,
  },
  quickCardsCarouselContent: {
    paddingHorizontal: PAGE_PAD,
    gap: 10,
  },
  quickPromoCard: {
    width: 142,
    height: 168,
    borderRadius: 22,
    overflow: 'hidden',
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
    backgroundColor: '#e7ad38',
  },
  quickCardBackground: {
    position: 'absolute',
    top: '4%',
    left: '4%',
    width: '92%',
    height: '92%',
    borderRadius: 8,
    transform: [{ scale: 1.08 }],
  },
  quickCardBackgroundLarge: {
    transform: [{ scale: 2.8 }],
  },
  quickOfferBadge: {
    position: 'absolute',
    top: 7,
    left: 6,
    zIndex: 2,
    paddingHorizontal: 6,
    paddingVertical: 4,
    borderRadius: 7,
  },
  quickOfferBadgeText: {
    fontSize: 8.5,
    fontWeight: '900',
    letterSpacing: 0.2,
  },
  quickCardTitle: {
    position: 'absolute',
    left: 6,
    right: 6,
    bottom: 7,
    color: Colors.white,
    fontSize: 10.5,
    fontWeight: '900',
    lineHeight: 12.5,
    textAlign: 'center',
    textTransform: 'uppercase',
    textShadowColor: 'rgba(0,0,0,0.35)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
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
    width: 76,
    alignItems: 'center',
    gap: 5,
  },
  catStripIconWrap: {
    width: 60,
    height: 60,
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
    gap: 3,
    padding: 7,
    borderRadius: 14,
    backgroundColor: Colors.white,
    shadowColor: '#173e24',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.13,
    shadowRadius: 7,
    elevation: 3,
  },
  productImgBox: {
    width: '100%',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    marginBottom: 4,
    overflow: 'hidden',
  },
  productImg: {
    width: '96%',
    height: '96%',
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
    borderColor: Colors.green,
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
    color: Colors.green,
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
    backgroundColor: Colors.green,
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
  productTextBlock: {
    gap: 3,
  },
  productTopLine: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 4,
  },
  priceGroup: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 3,
    flexShrink: 0,
  },
  price: {
    fontSize: 12.5,
    fontWeight: '900',
    color: Colors.ink,
  },
  mrp: {
    fontSize: 9,
    color: Colors.mutedLight,
    textDecorationLine: 'line-through',
  },
  productName: {
    flex: 1,
    fontSize: 11.5,
    fontWeight: '700',
    color: Colors.ink,
    lineHeight: 14,
  },
  productMetaLine: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 4,
  },
  productUnit: {
    flex: 1,
    fontSize: 9.5,
    fontWeight: '500',
    color: Colors.muted,
  },
  metaEtaLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  metaText: {
    fontSize: 10.5,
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
