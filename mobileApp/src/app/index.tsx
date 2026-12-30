import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useRef } from 'react';
import { Animated, Image, Pressable, StyleSheet } from 'react-native';

import { BgoImages } from '@/data/bgo';

const SPLASH_DURATION_MS = 2200;

export default function SplashScreen() {
  const hasNavigatedRef = useRef(false);
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.95)).current;

  const goToServicePage = () => {
    if (hasNavigatedRef.current) return;
    hasNavigatedRef.current = true;
    router.replace('/choose-service');
  };

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 420,
        useNativeDriver: true,
      }),
      Animated.spring(scale, {
        toValue: 1,
        friction: 7,
        tension: 60,
        useNativeDriver: true,
      }),
    ]).start();

    const timer = setTimeout(goToServicePage, SPLASH_DURATION_MS);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Pressable
      style={styles.root}
      onPress={goToServicePage}
      accessibilityLabel="Continue to service selection">
      <StatusBar style="light" />
      <Animated.View style={[styles.wrap, { opacity, transform: [{ scale }] }]}>
        <Image
          source={BgoImages.splashHero}
          style={styles.image}
          resizeMode="contain"
        />
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#00811e',
  },
  wrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
  },
});
