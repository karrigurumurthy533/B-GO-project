import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';

import {
  ArrowRightIcon,
  BgoBrandMark,
  CheckIcon,
} from '@/components/bgo/Icons';
import { useApp } from '@/context/AppContext';
import { SERVICE_OPTIONS, type ServiceRole } from '@/data/bgo';
import { Colors, Radii, Shadows } from '@/theme/bgo';

const ROLE_META: Record<
  ServiceRole,
  { badge: string; badgeBg: string; badgeText: string; perks: string; cta: string }
> = {
  customer: {
    badge: 'Most Popular',
    badgeBg: '#dcf6d8',
    badgeText: '#146c2e',
    perks: '10-min delivery · Best local prices',
    cta: 'Continue as Customer',
  },
  agent: {
    badge: 'Earn Daily',
    badgeBg: '#fff3c4',
    badgeText: '#8a5a00',
    perks: 'Flexible hours · Weekly payouts',
    cta: 'Continue as Delivery Agent',
  },
  vendor: {
    badge: 'Grow Sales',
    badgeBg: '#e4f0ff',
    badgeText: '#184e9a',
    perks: 'Easy catalog · Instant local orders',
    cta: 'Continue as Vendor',
  },
};

export default function ChooseServiceScreen() {
  const { selectedService, setSelectedService, setAgentModalOpen, showToast } = useApp();
  const insets = useSafeAreaInsets();

  const handleNext = () => {
    if (selectedService === 'agent') {
      setAgentModalOpen(true);
    } else if (selectedService === 'customer') {
      router.push('/login');
    } else {
      showToast('Vendor onboarding will be added next.');
    }
  };

  // Show Customer first as the primary highlight, then Delivery Agent, then Vendor
  const orderedRoles = [
    SERVICE_OPTIONS.find((r) => r.id === 'customer')!,
    SERVICE_OPTIONS.find((r) => r.id === 'agent')!,
    SERVICE_OPTIONS.find((r) => r.id === 'vendor')!,
  ];

  const activeMeta = ROLE_META[selectedService];

  return (
    <View style={styles.root}>
      <StatusBar style="light" />

      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Curved Emerald Hero Header */}
        <View style={styles.headerWrap}>
          <LinearGradient
            colors={[Colors.heroHeaderStart, Colors.heroHeaderMid, Colors.green]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0.9 }}
            style={[styles.headerGrad, { paddingTop: Math.max(insets.top, 14) + 12 }]}>
            <View style={styles.brandRow}>
              <BgoBrandMark width={34} height={27} />
              <Text style={styles.brandWord}>B-GO</Text>
              <View style={styles.locationChip}>
                <Text style={styles.locationChipText}>Rajampeta</Text>
              </View>
            </View>

            <Text style={styles.eyebrow}>WELCOME TO B-GO</Text>
            <Text style={styles.heading}>How would you like{'\n'}to use B-GO?</Text>
            <Text style={styles.headerSub}>
              Choose your role to get started with fast doorstep delivery.
            </Text>
          </LinearGradient>

          <Svg
            width="100%"
            height={28}
            viewBox="0 0 360 28"
            preserveAspectRatio="none"
            style={styles.wave}>
            <Path d="M0 0 Q180 34 360 0 L360 28 L0 28 Z" fill="#f5faf6" />
          </Svg>
        </View>

        {/* Role Cards */}
        <View style={styles.cardsWrap}>
          {orderedRoles.map((item) => {
            const selected = selectedService === item.id;
            const meta = ROLE_META[item.id];
            return (
              <Pressable
                key={item.id}
                onPress={() => setSelectedService(item.id)}
                accessibilityRole="radio"
                accessibilityState={{ selected }}
                style={({ pressed }) => [
                  styles.card,
                  selected ? styles.cardSelected : Shadows.card,
                  pressed && styles.pressed,
                ]}>
                <View style={[styles.thumbWrap, selected && styles.thumbWrapSelected]}>
                  <Image source={item.image} style={styles.thumb} resizeMode="contain" />
                </View>

                <View style={styles.cardBody}>
                  <View style={styles.titleBadgeRow}>
                    <Text style={styles.cardTitle}>{item.title}</Text>
                  </View>
                  <View style={[styles.roleBadge, { backgroundColor: meta.badgeBg }]}>
                    <Text style={[styles.roleBadgeText, { color: meta.badgeText }]}>
                      {meta.badge}
                    </Text>
                  </View>
                  <Text style={styles.cardSub}>{item.subtitle}</Text>
                  <Text style={styles.cardPerks}>{meta.perks}</Text>
                </View>

                <View style={[styles.checkCircle, selected && styles.checkCircleActive]}>
                  {selected ? <CheckIcon size={13} color={Colors.white} strokeWidth={3} /> : null}
                </View>
              </Pressable>
            );
          })}

          <View style={styles.trustRow}>
            <Text style={styles.trustText}>Trusted by local shops &amp; riders across Rajampeta</Text>
          </View>
        </View>
      </ScrollView>

      {/* Sticky Bottom CTA */}
      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 12) + 8 }]}>
        <Pressable
          onPress={handleNext}
          style={({ pressed }) => [styles.ctaWrap, Shadows.cta, pressed && styles.pressed]}>
          <LinearGradient
            colors={[Colors.greenStart, Colors.heroHeaderStart]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0.4 }}
            style={styles.ctaGrad}>
            <Text style={styles.ctaText}>{activeMeta.cta}</Text>
            <ArrowRightIcon size={16} color={Colors.white} strokeWidth={2.6} />
          </LinearGradient>
        </Pressable>
        <Text style={styles.footerNote}>You can always switch roles later from Settings.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#f5faf6',
  },
  flex: { flex: 1 },
  scrollContent: {
    paddingBottom: 110,
  },
  headerWrap: {
    position: 'relative',
    backgroundColor: Colors.green,
  },
  headerGrad: {
    paddingHorizontal: 20,
    paddingBottom: 42,
    gap: 8,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  brandWord: {
    fontSize: 22,
    fontWeight: '900',
    fontStyle: 'italic',
    color: Colors.brandYellow,
    letterSpacing: -0.5,
  },
  locationChip: {
    marginLeft: 'auto',
    backgroundColor: 'rgba(255,255,255,0.18)',
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: Radii.pill,
  },
  locationChipText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: Colors.white,
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: '800',
    color: '#d9f83f',
    letterSpacing: 1,
    marginTop: 2,
  },
  heading: {
    fontSize: 28,
    fontWeight: '900',
    color: Colors.white,
    letterSpacing: -0.6,
    lineHeight: 33,
  },
  headerSub: {
    fontSize: 13.5,
    color: 'rgba(232, 252, 238, 0.88)',
    lineHeight: 19,
  },
  wave: {
    position: 'absolute',
    bottom: -1,
    left: 0,
    right: 0,
  },
  cardsWrap: {
    paddingHorizontal: 16,
    paddingTop: 12,
    gap: 14,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: 18,
    borderWidth: 1.2,
    borderColor: '#e4eee7',
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  cardSelected: {
    borderWidth: 2,
    borderColor: Colors.green,
    backgroundColor: '#f1fbf3',
    shadowColor: Colors.green,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.14,
    shadowRadius: 14,
    elevation: 4,
  },
  thumbWrap: {
    width: 86,
    height: 86,
    borderRadius: 16,
    backgroundColor: '#f6faf7',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  thumbWrapSelected: {
    backgroundColor: Colors.white,
  },
  thumb: {
    width: 80,
    height: 80,
  },
  cardBody: {
    flex: 1,
    gap: 4,
  },
  titleBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  cardTitle: {
    fontSize: 17.5,
    fontWeight: '800',
    color: Colors.ink,
    letterSpacing: -0.2,
  },
  roleBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 2.5,
    borderRadius: Radii.pill,
  },
  roleBadgeText: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.2,
  },
  cardSub: {
    fontSize: 12.5,
    color: Colors.textBody,
    fontWeight: '600',
    marginTop: 1,
  },
  cardPerks: {
    fontSize: 11,
    color: Colors.muted,
    fontWeight: '500',
  },
  checkCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.8,
    borderColor: '#c3cec6',
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
    marginTop: 2,
  },
  checkCircleActive: {
    borderColor: Colors.green,
    backgroundColor: Colors.green,
  },
  trustRow: {
    alignItems: 'center',
    marginTop: 6,
  },
  trustText: {
    fontSize: 12,
    color: Colors.muted,
    fontWeight: '600',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: '#e9efeb',
    paddingHorizontal: 16,
    paddingTop: 12,
    gap: 8,
  },
  ctaWrap: {
    borderRadius: 14,
    overflow: 'hidden',
  },
  ctaGrad: {
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  ctaText: {
    fontSize: 15.5,
    fontWeight: '800',
    color: Colors.white,
  },
  footerNote: {
    textAlign: 'center',
    fontSize: 11.5,
    color: Colors.muted,
  },
  pressed: { opacity: 0.88 },
});
