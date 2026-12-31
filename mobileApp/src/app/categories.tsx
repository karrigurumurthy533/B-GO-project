import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useMemo, useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';

import {
  ArrowLeftIcon,
  BasketIcon,
  BgoBagSpeedIcon,
  CloseIcon,
  HeartIcon,
  MedicalCrossIcon,
  SearchIcon,
  SparkleHomeIcon,
  TeaCupIcon,
  UtensilsIcon,
} from '@/components/bgo/Icons';
import { BottomNav } from '@/components/bgo/SharedUI';
import { useApp } from '@/context/AppContext';
import {
  CATEGORY_GROUPS,
  CategoryGroupImages,
  FREE_DELIVERY_THRESHOLD,
} from '@/data/bgo';
import { Colors, Radii, Shadows } from '@/theme/bgo';

export default function CategoriesScreen() {
  const { setActiveCategory, itemsSubtotal, showToast } = useApp();
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const insets = useSafeAreaInsets();

  const remaining = Math.max(0, FREE_DELIVERY_THRESHOLD - itemsSubtotal);
  const progress = Math.min(1, itemsSubtotal / FREE_DELIVERY_THRESHOLD);
  // Show a gentle starter bar fill on empty cart matching the visual cue, else exact live %
  const barPct = itemsSubtotal === 0 ? 34 : Math.max(12, Math.round(progress * 100));

  const filteredGroups = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CATEGORY_GROUPS;
    return CATEGORY_GROUPS.map((g) => ({
      ...g,
      items: g.items.filter(
        (item) =>
          item.label.toLowerCase().includes(q) ||
          item.targetCategory.toLowerCase().includes(q),
      ),
    })).filter((g) => g.items.length > 0);
  }, [query]);

  return (
    <View style={styles.root}>
      <StatusBar style="light" />

      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled">
        {/* Curved Emerald Header */}
        <View style={styles.headerWrap}>
          <LinearGradient
            colors={[Colors.heroHeaderStart, Colors.heroHeaderMid, '#12703a']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0.9 }}
            style={[styles.headerGrad, { paddingTop: Math.max(insets.top, 10) + 6 }]}>
            {/* Decorative Basket Artwork on Right */}
            <View style={styles.basketWrap} pointerEvents="none">
              <Image
                source={CategoryGroupImages.headerBasket}
                style={styles.basketImg}
                resizeMode="cover"
              />
              <LinearGradient
                colors={['#0b5c2f', 'rgba(11,92,47,0.55)', 'transparent']}
                start={{ x: 0, y: 0.5 }}
                end={{ x: 0.45, y: 0.5 }}
                style={StyleSheet.absoluteFill}
              />
              <LinearGradient
                colors={['#0b5c2f', 'transparent']}
                start={{ x: 0.5, y: 0 }}
                end={{ x: 0.5, y: 0.35 }}
                style={StyleSheet.absoluteFill}
              />
            </View>

            {/* Row 1: Back + B-GO + Heart + Search */}
            <View style={styles.topRow}>
              <View style={styles.topLeft}>
                <Pressable
                  onPress={() => router.back()}
                  hitSlop={8}
                  accessibilityLabel="Go back"
                  style={styles.iconBtn}>
                  <ArrowLeftIcon size={22} color={Colors.white} />
                </Pressable>
              </View>

              <View style={styles.topRight}>
                <Pressable
                  onPress={() => showToast('Saved favorites coming soon (demo)')}
                  hitSlop={8}
                  accessibilityLabel="Favorites"
                  style={styles.iconBtn}>
                  <HeartIcon size={22} color={Colors.white} />
                </Pressable>
                <Pressable
                  onPress={() => {
                    setSearchOpen((v) => !v);
                    if (searchOpen) setQuery('');
                  }}
                  hitSlop={8}
                  accessibilityLabel="Search categories"
                  style={styles.iconBtn}>
                  {searchOpen ? (
                    <CloseIcon size={21} color={Colors.white} />
                  ) : (
                    <SearchIcon size={22} color={Colors.white} strokeWidth={2.2} />
                  )}
                </Pressable>
              </View>
            </View>

            {/* Row 2: Heading */}
            <View style={styles.titleBlock}>
              <Text style={styles.headerTitle}>All Categories</Text>
              <Text style={styles.headerSub}>
                Explore all product categories and shop your daily needs
              </Text>
            </View>

            {searchOpen ? (
              <View style={styles.searchPill}>
                <SearchIcon size={17} color={Colors.muted} />
                <TextInput
                  value={query}
                  onChangeText={setQuery}
                  placeholder="Search categories..."
                  placeholderTextColor={Colors.mutedLight}
                  autoFocus
                  style={styles.searchInput}
                />
              </View>
            ) : null}
          </LinearGradient>

          {/* Curved Wave Bottom Transition */}
          <Svg
            width="100%"
            height={28}
            viewBox="0 0 360 28"
            preserveAspectRatio="none"
            style={styles.wave}>
            <Path d="M0 0 Q180 34 360 0 L360 28 L0 28 Z" fill="#f7fcf8" />
          </Svg>
        </View>

        {/* Category Sections */}
        <View style={styles.body}>
          {filteredGroups.length === 0 ? (
            <View style={[styles.emptyCard, Shadows.card]}>
              <Text style={styles.emptyTitle}>No categories found</Text>
              <Text style={styles.emptySub}>Try searching for dairy, snacks, rice or drinks.</Text>
            </View>
          ) : (
            filteredGroups.map((group) => (
              <View key={group.id} style={styles.section}>
                <View style={styles.sectionHead}>
                  {group.id === 'grocery' ? (
                    <BasketIcon size={21} color={Colors.greenDark} strokeWidth={2.1} />
                  ) : group.id === 'snacks' ? (
                    <TeaCupIcon size={21} color={Colors.greenDark} strokeWidth={2.1} />
                  ) : group.id === 'medical' ? (
                    <MedicalCrossIcon size={20} color={Colors.greenDark} strokeWidth={2.1} />
                  ) : group.id === 'food' ? (
                    <UtensilsIcon size={20} color={Colors.greenDark} strokeWidth={2.1} />
                  ) : (
                    <SparkleHomeIcon size={20} color={Colors.greenDark} strokeWidth={2.1} />
                  )}
                  <Text style={styles.sectionTitle}>{group.title}</Text>
                </View>

                <View style={styles.grid}>
                  {group.items.map((item) => (
                    <Pressable
                      key={item.id}
                      onPress={() => {
                        setActiveCategory(item.targetCategory);
                        router.push('/products');
                      }}
                      style={({ pressed }) => [
                        styles.tile,
                        Shadows.card,
                        pressed && styles.pressed,
                      ]}>
                      <View style={styles.tileImgWrap}>
                        <Image
                          source={item.image}
                          style={styles.tileImg}
                          resizeMode="contain"
                        />
                      </View>
                      <Text style={styles.tileLabel} numberOfLines={2}>
                        {item.label}
                      </Text>
                    </Pressable>
                  ))}
                </View>
              </View>
            ))
          )}

          {/* Free Delivery Progress Bar Card */}
          <Pressable
            onPress={() => router.push('/cart')}
            style={[styles.freeBarCard, Shadows.card]}>
            <BgoBagSpeedIcon size={30} />
            <View style={styles.flex}>
              <Text style={styles.freeBarText}>
                {remaining === 0 ? (
                  <Text style={styles.freeBarBold}>Free delivery unlocked on your order!</Text>
                ) : (
                  <>
                    Shop for <Text style={styles.freeBarBold}>₹{remaining}</Text> →{' '}
                    <Text style={styles.freeBarBold}>Unlock free delivery</Text>
                  </>
                )}
              </Text>
              <View style={styles.progressTrack}>
                <LinearGradient
                  colors={[Colors.greenStart, Colors.heroHeaderStart]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={[styles.progressFill, { width: `${barPct}%` }]}
                />
              </View>
            </View>
          </Pressable>
        </View>
      </ScrollView>

      <BottomNav />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#f7fcf8',
  },
  flex: { flex: 1 },
  scrollContent: {
    paddingBottom: 24,
  },
  headerWrap: {
    position: 'relative',
    backgroundColor: '#0f6a34',
  },
  headerGrad: {
    paddingHorizontal: 14,
    paddingBottom: 34,
    overflow: 'hidden',
    position: 'relative',
  },
  basketWrap: {
    position: 'absolute',
    right: -6,
    bottom: 6,
    width: 175,
    height: 112,
    overflow: 'hidden',
    borderTopLeftRadius: 16,
  },
  basketImg: {
    width: '100%',
    height: '100%',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    zIndex: 2,
  },
  topLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  topRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  iconBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  brandText: {
    fontSize: 20,
    fontWeight: '900',
    fontStyle: 'italic',
    color: Colors.brandYellow,
    letterSpacing: -0.4,
  },
  titleBlock: {
    marginTop: 14,
    maxWidth: '64%',
    zIndex: 2,
    gap: 4,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '900',
    color: Colors.white,
    letterSpacing: -0.6,
  },
  headerSub: {
    fontSize: 12,
    fontWeight: '500',
    color: 'rgba(235, 252, 240, 0.9)',
    lineHeight: 16,
  },
  searchPill: {
    marginTop: 12,
    height: 42,
    borderRadius: 12,
    backgroundColor: Colors.white,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    gap: 8,
    zIndex: 3,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: Colors.ink,
    paddingVertical: 0,
  },
  wave: {
    position: 'absolute',
    bottom: -1,
    left: 0,
    right: 0,
  },
  body: {
    paddingHorizontal: 12,
    paddingTop: 2,
    gap: 14,
  },
  section: {
    gap: 8,
  },
  sectionHead: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingHorizontal: 2,
  },
  sectionTitle: {
    fontSize: 16.5,
    fontWeight: '900',
    color: Colors.ink,
    letterSpacing: -0.3,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tile: {
    width: '23.1%',
    backgroundColor: Colors.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5efe7',
    paddingTop: 6,
    paddingBottom: 7,
    paddingHorizontal: 3,
    alignItems: 'center',
    gap: 5,
    shadowColor: '#063d27',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 5,
    elevation: 2,
  },
  tileImgWrap: {
    width: '100%',
    height: 58,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    borderRadius: 8,
    backgroundColor: Colors.white,
  },
  tileImg: {
    width: '94%',
    height: '94%',
  },
  tileLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: Colors.ink,
    textAlign: 'center',
    lineHeight: 12.5,
  },
  freeBarCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: Colors.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#e2eee5',
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginTop: 4,
  },
  freeBarText: {
    fontSize: 13,
    color: Colors.inkSoft,
    marginBottom: 7,
  },
  freeBarBold: {
    fontWeight: '800',
    color: Colors.ink,
  },
  progressTrack: {
    height: 7,
    borderRadius: Radii.pill,
    backgroundColor: '#e6ebe8',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: Radii.pill,
  },
  emptyCard: {
    backgroundColor: Colors.white,
    borderRadius: 14,
    padding: 24,
    alignItems: 'center',
    gap: 6,
  },
  emptyTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.ink,
  },
  emptySub: {
    fontSize: 12.5,
    color: Colors.muted,
    textAlign: 'center',
  },
  pressed: { opacity: 0.86 },
});
