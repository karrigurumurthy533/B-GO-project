import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ArrowLeftIcon } from '@/components/bgo/Icons';
import { PartnerBtn, PartnerColors } from '@/components/partner/PartnerUI';

const WELCOME_HERO = require('@/assets/bgo/partner/welcome-hero.jpg');

export default function PartnerWelcomeScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <Image source={WELCOME_HERO} style={styles.heroImg} resizeMode="cover" />
      <LinearGradient
        colors={['rgba(16,44,18,0.65)', 'rgba(16,44,18,0.12)', 'transparent']}
        style={styles.topShade}
      />

      <Pressable
        onPress={() => router.replace('/choose-service')}
        style={[styles.backBtn, { top: Math.max(insets.top, 14) + 6 }]}>
        <ArrowLeftIcon size={20} color="#fff" />
      </Pressable>

      <View style={[styles.topBrand, { top: Math.max(insets.top, 14) + 38 }]}>
        <Text style={styles.brandWord}>
          B-<Text style={{ color: '#c4f24b' }}>GO</Text>
        </Text>
        <Text style={styles.brandSub}>Deliver Happy, Earn More</Text>
      </View>

      <View style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, 18) + 12 }]}>
        <Text style={styles.title}>Join as Delivery Partner</Text>
        <Text style={styles.sub}>
          Deliver orders, earn daily, and be part of the B-GO network.
        </Text>

        <PartnerBtn
          label="Register Now →"
          onPress={() => router.push('/partner/signup-phone')}
        />

        <Pressable
          onPress={() => router.push('/login')}
          style={styles.loginRow}>
          <Text style={styles.loginText}>
            Already have an account? <Text style={styles.loginLink}>Login</Text>
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#1a2f18' },
  heroImg: { width: '100%', height: '68%' },
  topShade: { position: 'absolute', top: 0, left: 0, right: 0, height: 220 },
  backBtn: {
    position: 'absolute',
    left: 16,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0,0,0,0.32)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  topBrand: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  brandWord: {
    fontSize: 42,
    fontWeight: '900',
    fontStyle: 'italic',
    color: '#ffffff',
    letterSpacing: -1,
  },
  brandSub: {
    fontSize: 15,
    fontWeight: '700',
    color: '#ffffff',
    marginTop: -2,
  },
  sheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    paddingHorizontal: 22,
    paddingTop: 24,
    gap: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: '900',
    color: PartnerColors.ink,
    textAlign: 'center',
  },
  sub: {
    fontSize: 13.5,
    color: PartnerColors.muted,
    textAlign: 'center',
    lineHeight: 19,
    marginBottom: 6,
  },
  loginRow: { alignItems: 'center', paddingVertical: 8 },
  loginText: { fontSize: 13.5, color: PartnerColors.muted, fontWeight: '600' },
  loginLink: { color: PartnerColors.primary, fontWeight: '800' },
});
