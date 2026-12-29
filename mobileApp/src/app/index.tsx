import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { Image, Pressable, StyleSheet } from 'react-native';

import { BgoImages } from '@/data/bgo';
import { Colors } from '@/theme/bgo';

export default function WelcomeScreen() {
  return (
    <Pressable
      style={styles.root}
      onPress={() => router.push('/onboarding')}
      accessibilityRole="button"
      accessibilityLabel="Continue to onboarding">
      <StatusBar style="light" />
      <Image source={BgoImages.splash} style={styles.image} resizeMode="cover" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.deep,
  },
  image: {
    width: '100%',
    height: '100%',
  },
});
