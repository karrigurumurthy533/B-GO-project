import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  BellIcon,
  ChevronRightIcon,
  MenuIcon,
  MicIcon,
  PinIcon,
} from '@/components/bgo/Icons';
import { BottomNav, SearchBar, ZoomedImage } from '@/components/bgo/SharedUI';
import { useApp } from '@/context/AppContext';
import { BgoImages, CATEGORIES } from '@/data/bgo';
import { Colors, Radii, Shadows } from '@/theme/bgo';

export default function HomeScreen() {
  const { profile, setActiveCategory, setMenuOpen, showToast } = useApp();
  const [query, setQuery] = useState('');
  const insets = useSafeAreaInsets();

  const openCategory = (label: string) => {
    setActiveCategory(label);
    router.push('/products');
  };

  return (
    <View style={styles.root}>
      <View style={[styles.topBar, { paddingTop: Math.max(insets.top, 8) + 8 }]}>
        <Pressable
          style={styles.locWrap}
          onPress={() => router.push('/edit-profile')}>
          <PinIcon size={22} color={Colors.green} />
          <View style={styles.locText}>
            <Text style={styles.deliverTo}>Deliver to</Text>
            <Text style={styles.address} numberOfLines={1}>
              {profile.address}
            </Text>
          </View>
        </Pressable>
        <View style={styles.topActions}>
          <Pressable
            onPress={() => router.push('/notifications')}
            style={styles.iconBtn}
            accessibilityLabel="Notifications">
            <BellIcon size={22} color={Colors.inkSoft} />
          </Pressable>
          <Pressable
            onPress={() => setMenuOpen(true)}
            style={styles.iconBtn}
            accessibilityLabel="Open app menu">
            <MenuIcon size={23} color={Colors.inkSoft} />
          </Pressable>
        </View>
      </View>

      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <SearchBar
          value={query}
          onChangeText={setQuery}
          placeholder="Search for items..."
          right={
            <Pressable
              onPress={() => showToast('Voice search coming soon (demo)')}
              hitSlop={8}>
              <MicIcon size={19} color={Colors.green} />
            </Pressable>
          }
          style={styles.search}
        />

        {/* Yellow Promo Card */}
        <LinearGradient
          colors={[Colors.promoStart, Colors.promoEnd]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0.4 }}
          style={styles.promoCard}>
          <View style={styles.promoCopy}>
            <Text style={styles.promoTitle}>Pick up &amp; deliver anything</Text>
            <Text style={styles.promoSub}>
              Tell us the item.{'\n'}Our rider brings it to you.
            </Text>
            <Pressable
              onPress={() => router.push('/categories')}
              style={styles.promoPill}>
              <Text style={styles.promoPillText}>Order anything →</Text>
            </Pressable>
          </View>
          <Image
            source={BgoImages.trackScooty}
            style={styles.promoImg}
            resizeMode="contain"
          />
        </LinearGradient>

        {/* What do you need? */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>What do you need?</Text>
          <Pressable
            onPress={() => router.push('/categories')}
            style={styles.seeAllRow}>
            <Text style={styles.seeAllText}>See all 8</Text>
            <ChevronRightIcon size={14} color={Colors.green} strokeWidth={2.4} />
          </Pressable>
        </View>

        <View style={styles.quickGrid}>
          {CATEGORIES.map((cat) => (
            <Pressable
              key={cat.id}
              onPress={() => openCategory(cat.label)}
              style={({ pressed }) => [
                styles.quickCard,
                Shadows.card,
                pressed && styles.pressed,
              ]}>
              <ZoomedImage source={cat.image} size={50} zoom={4.1} radius={10} />
              <Text style={styles.quickLabel} numberOfLines={1}>
                {cat.shortLabel}
              </Text>
            </Pressable>
          ))}
        </View>

        {/* Special Offer Banner */}
        <Pressable
          onPress={() => router.push('/categories')}
          style={[styles.bannerWrap, Shadows.card]}>
          <Image
            source={BgoImages.offer}
            style={styles.offerImg}
            resizeMode="cover"
          />
        </Pressable>

        {/* Benefits Strip */}
        <View style={[styles.bannerWrap, Shadows.card]}>
          <Image
            source={BgoImages.cards}
            style={styles.cardsImg}
            resizeMode="cover"
          />
        </View>

        {/* Active Delivery Card */}
        <View style={styles.activeCard}>
          <Image
            source={BgoImages.trackScooty}
            style={styles.activeRider}
            resizeMode="contain"
          />
          <View style={styles.activeBody}>
            <Text style={styles.activeTitle}>Order #BG1042 is on the way</Text>
            <Text style={styles.activeSub}>Arriving in about 8 min</Text>
          </View>
          <Pressable
            onPress={() => router.push('/tracking')}
            style={styles.trackPill}>
            <Text style={styles.trackPillText}>Track</Text>
          </Pressable>
        </View>

        {/* Recent Orders */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Orders</Text>
          <Pressable
            onPress={() => router.push('/orders')}
            style={styles.seeAllRow}>
            <Text style={styles.seeAllText}>View All</Text>
            <ChevronRightIcon size={14} color={Colors.green} strokeWidth={2.4} />
          </Pressable>
        </View>

        <Pressable
          onPress={() => openCategory('Vegetables')}
          style={[styles.recentCard, Shadows.card]}>
          <ZoomedImage source={BgoImages.vegetables} width={76} height={54} zoom={4.1} radius={10} />
          <View style={styles.recentBody}>
            <Text style={styles.recentTitle}>Fresh Vegetables</Text>
            <Text style={styles.recentSub}>Delivered recently · 10:30 AM</Text>
          </View>
          <Pressable
            onPress={() => openCategory('Vegetables')}
            style={styles.reorderPill}>
            <Text style={styles.reorderText}>Reorder</Text>
          </Pressable>
          <ChevronRightIcon size={16} color={Colors.mutedLight} />
        </Pressable>
      </ScrollView>

      <BottomNav />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.canvas,
  },
  flex: { flex: 1 },
  topBar: {
    backgroundColor: Colors.white,
    paddingHorizontal: 14,
    paddingBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  locWrap: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  locText: { flex: 1 },
  deliverTo: {
    fontSize: 11,
    color: Colors.muted,
    fontWeight: '600',
  },
  address: {
    fontSize: 13.5,
    fontWeight: '800',
    color: Colors.ink,
    letterSpacing: -0.2,
  },
  topActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    paddingHorizontal: 14,
    paddingTop: 10,
    paddingBottom: 20,
    gap: 14,
  },
  search: {
    height: 44,
  },
  promoCard: {
    borderRadius: 18,
    minHeight: 138,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
  },
  promoCopy: {
    flex: 1,
    gap: 6,
    zIndex: 2,
  },
  promoTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: Colors.promoInk,
    letterSpacing: -0.4,
  },
  promoSub: {
    fontSize: 12.5,
    color: Colors.promoSub,
    lineHeight: 17,
  },
  promoPill: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.white,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: Radii.pill,
    marginTop: 6,
  },
  promoPillText: {
    fontSize: 12.5,
    fontWeight: '800',
    color: Colors.greenText,
  },
  promoImg: {
    width: 142,
    height: 128,
    marginRight: -10,
    marginBottom: -14,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: Colors.ink,
    letterSpacing: -0.3,
  },
  seeAllRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  seeAllText: {
    fontSize: 13,
    fontWeight: '800',
    color: Colors.green,
  },
  quickGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 10,
  },
  quickCard: {
    width: '23.3%',
    backgroundColor: Colors.white,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    paddingVertical: 10,
    paddingHorizontal: 4,
    alignItems: 'center',
    gap: 6,
  },
  quickLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: Colors.ink,
    textAlign: 'center',
  },
  bannerWrap: {
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },
  offerImg: {
    width: '100%',
    height: 108,
    transform: [{ scale: 1.04 }],
  },
  cardsImg: {
    width: '100%',
    height: 82,
    transform: [{ scale: 1.06 }],
  },
  activeCard: {
    backgroundColor: Colors.tintGreenSoft,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.borderSelected,
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  activeRider: {
    width: 48,
    height: 44,
  },
  activeBody: {
    flex: 1,
    gap: 2,
  },
  activeTitle: {
    fontSize: 13.5,
    fontWeight: '800',
    color: Colors.ink,
  },
  activeSub: {
    fontSize: 12,
    color: Colors.greenText,
    fontWeight: '600',
  },
  trackPill: {
    backgroundColor: Colors.green,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: Radii.pill,
  },
  trackPillText: {
    color: Colors.white,
    fontSize: 12.5,
    fontWeight: '800',
  },
  recentCard: {
    backgroundColor: Colors.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  recentBody: {
    flex: 1,
    gap: 2,
  },
  recentTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: Colors.ink,
  },
  recentSub: {
    fontSize: 11.5,
    color: Colors.muted,
  },
  reorderPill: {
    borderWidth: 1,
    borderColor: Colors.green,
    backgroundColor: Colors.tintGreenPale,
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: Radii.pill,
  },
  reorderText: {
    fontSize: 11.5,
    fontWeight: '800',
    color: Colors.greenDark,
  },
  pressed: {
    opacity: 0.86,
  },
});
