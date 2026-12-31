import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useRef } from 'react';
import { Animated, Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { BgoImages } from '@/data/bgo';
import { Colors } from '@/theme/bgo';

const SPLASH_DURATION_MS = 2200;

export default function SplashScreen() {
  const hasNavigatedRef = useRef(false);
  const logoScale = useRef(new Animated.Value(0.6)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const textOpacity = useRef(new Animated.Value(0)).current;
  const textY = useRef(new Animated.Value(16)).current;

  const goToServicePage = () => {
    if (hasNavigatedRef.current) return;
    hasNavigatedRef.current = true;
    router.replace('/choose-service');
  };

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.spring(logoScale, {
          toValue: 1,
          friction: 6,
          tension: 70,
          useNativeDriver: true,
        }),
        Animated.timing(logoOpacity, {
          toValue: 1,
          duration: 380,
          useNativeDriver: true,
        }),
      ]),
      Animated.parallel([
        Animated.timing(textOpacity, {
          toValue: 1,
          duration: 380,
          useNativeDriver: true,
        }),
        Animated.spring(textY, {
          toValue: 0,
          friction: 7,
          tension: 65,
          useNativeDriver: true,
        }),
      ]),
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
      <LinearGradient
        colors={['#06441f', Colors.green, '#055e28']}
        locations={[0, 0.5, 1]}
        style={styles.bg}>
        <Animated.View
          style={[
            styles.logoBadge,
            { opacity: logoOpacity, transform: [{ scale: logoScale }] },
          ]}>
          <Image source={BgoImages.logo} style={styles.logoImg} resizeMode="contain" />
        </Animated.View>

        <Animated.View
          style={[
            styles.textWrap,
            { opacity: textOpacity, transform: [{ translateY: textY }] },
          ]}>
          <View style={styles.underline} />
          <Text style={styles.tagline}>Your Needs, Our Delivery</Text>
        </Animated.View>
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  bg: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
    paddingHorizontal: 24,
  },
  logoBadge: {
    width: 176,
    height: 176,
    borderRadius: 88,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.28,
    shadowRadius: 22,
    elevation: 12,
  },
  logoImg: {
    width: 158,
    height: 158,
    borderRadius: 79,
  },
  textWrap: {
    alignItems: 'center',
    gap: 6,
  },
  brandWord: {
    fontSize: 48,
    fontWeight: '900',
    fontStyle: 'italic',
    color: Colors.white,
    letterSpacing: -1,
  },
  brandGo: {
    color: Colors.brandYellow,
  },
  underline: {
    width: 82,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.white,
    marginTop: -4,
    marginBottom: 4,
    opacity: 0.9,
  },
  tagline: {
    fontSize: 18,
    fontWeight: '700',
    fontStyle: 'italic',
    color: 'rgba(255,255,255,0.95)',
    textAlign: 'center',
  },
});
