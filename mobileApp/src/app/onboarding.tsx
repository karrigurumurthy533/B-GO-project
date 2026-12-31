import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BackButton, BgoLogoBadge } from '@/components/bgo/SharedUI';
import { BgoImages } from '@/data/bgo';
import { Colors } from '@/theme/bgo';

export default function OnboardingScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <Image source={BgoImages.onboarding} style={styles.image} resizeMode="cover" />

      <View style={[styles.topLeftRow, { top: Math.max(insets.top, 12) + 6 }]}>
        <BackButton onPress={() => router.replace('/')} />
        <BgoLogoBadge size={30} />
      </View>

      {/* Matches the Get Started button inside img2.png */}
      <Pressable
        onPress={() => router.push('/choose-service')}
        accessibilityRole="button"
        accessibilityLabel="Get started"
        style={[styles.getStartedHotspot, { bottom: Math.max(insets.bottom, 12) + 56 }]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  topLeftRow: {
    position: 'absolute',
    left: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  getStartedHotspot: {
    position: 'absolute',
    left: '8%',
    right: '8%',
    height: '10.5%',
    borderRadius: 999,
  },
});
