import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CheckIcon } from '@/components/bgo/Icons';
import { PartnerBtn, PartnerColors } from '@/components/partner/PartnerUI';
import { BgoImages } from '@/data/bgo';
import { usePartner } from '@/context/PartnerContext';

const PERKS = [
  'Start Receiving Orders',
  'Earn Daily Payouts',
  'Track Your Earnings',
];

export default function PartnerRegisterSuccessScreen() {
  const insets = useSafeAreaInsets();
  const { setIsRegistered } = usePartner();

  return (
    <View
      style={[
        styles.root,
        { paddingTop: Math.max(insets.top, 24) + 18, paddingBottom: Math.max(insets.bottom, 20) + 12 },
      ]}>
      <StatusBar style="dark" />

      <View style={styles.heroWrap}>
        <Image source={BgoImages.trackScooty} style={styles.heroImg} resizeMode="contain" />
        <View style={styles.checkFloat}>
          <CheckIcon size={24} color="#fff" strokeWidth={3.2} />
        </View>
      </View>

      <Text style={styles.title}>Registration Completed!</Text>
      <Text style={styles.sub}>
        Your account is verified. You can now start delivering with B-GO.
      </Text>

      <View style={styles.perksCard}>
        {PERKS.map((p, idx) => (
          <View key={p} style={[styles.perkRow, idx < PERKS.length - 1 && styles.perkBorder]}>
            <View style={styles.perkIcon}>
              <CheckIcon size={12} color="#fff" strokeWidth={3} />
            </View>
            <Text style={styles.perkText}>{p}</Text>
          </View>
        ))}
      </View>

      <View style={styles.ctaWrap}>
        <PartnerBtn
          label="Go to Dashboard →"
          onPress={() => {
            setIsRegistered(true);
            router.replace('/partner/dashboard');
          }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingHorizontal: 22,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
  },
  heroWrap: {
    width: 190,
    height: 150,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    marginBottom: 8,
  },
  heroImg: { width: 170, height: 140 },
  checkFloat: {
    position: 'absolute',
    right: 6,
    bottom: 10,
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: PartnerColors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#fff',
  },
  title: { fontSize: 25, fontWeight: '900', color: PartnerColors.ink, textAlign: 'center' },
  sub: { fontSize: 13.5, color: PartnerColors.muted, textAlign: 'center', lineHeight: 20, maxWidth: 280 },
  perksCard: {
    width: '100%',
    borderRadius: 14,
    backgroundColor: '#f6f8f4',
    borderWidth: 1,
    borderColor: '#e4e8de',
    marginTop: 8,
    overflow: 'hidden',
  },
  perkRow: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14 },
  perkBorder: { borderBottomWidth: 1, borderBottomColor: '#e8ece3' },
  perkIcon: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: PartnerColors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  perkText: { fontSize: 14.5, fontWeight: '700', color: PartnerColors.ink },
  ctaWrap: { width: '100%', marginTop: 18 },
});
