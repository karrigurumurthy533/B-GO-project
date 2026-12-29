import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { HeaderBar, PrimaryButton, RadioCircle } from '@/components/bgo/SharedUI';
import { useApp } from '@/context/AppContext';
import { SERVICE_OPTIONS } from '@/data/bgo';
import { Colors, Radii, Shadows } from '@/theme/bgo';

export default function ChooseServiceScreen() {
  const { selectedService, setSelectedService, setAgentModalOpen, showToast } = useApp();
  const insets = useSafeAreaInsets();

  const handleNext = () => {
    if (selectedService === 'agent') {
      setAgentModalOpen(true);
    } else if (selectedService === 'customer') {
      router.push('/login');
    } else {
      showToast('Vendor next steps will be added next.');
    }
  };

  return (
    <View style={styles.root}>
      <HeaderBar title="Choose your service" onBack={() => router.replace('/onboarding')} />
      <LinearGradient
        colors={[Colors.tintBannerTop, Colors.white, Colors.canvasGreen]}
        locations={[0, 0.25, 1]}
        style={styles.flex}>
        <ScrollView
          contentContainerStyle={[
            styles.content,
            { paddingBottom: Math.max(insets.bottom, 16) + 20 },
          ]}>
          <Text style={styles.eyebrow}>WELCOME TO B-GO</Text>
          <Text style={styles.heading}>How would you like to use B-GO?</Text>
          <Text style={styles.sub}>Select the option that works for you.</Text>

          <View style={styles.cardList}>
            {SERVICE_OPTIONS.map((item) => {
              const selected = selectedService === item.id;
              return (
                <Pressable
                  key={item.id}
                  onPress={() => setSelectedService(item.id)}
                  style={({ pressed }) => [
                    styles.card,
                    selected ? styles.cardSelected : Shadows.card,
                    pressed && styles.pressed,
                  ]}>
                  <View style={styles.thumbWrap}>
                    <Image source={item.image} style={styles.thumb} resizeMode="contain" />
                  </View>
                  <View style={styles.cardBody}>
                    <Text style={styles.cardTitle}>{item.title}</Text>
                    <Text style={styles.cardSub}>{item.subtitle}</Text>
                  </View>
                  <View style={styles.radioWrap}>
                    <RadioCircle selected={selected} />
                  </View>
                </Pressable>
              );
            })}
          </View>

          <PrimaryButton label="Next →" onPress={handleNext} style={styles.nextBtn} />
        </ScrollView>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.white },
  flex: { flex: 1 },
  content: {
    paddingHorizontal: 18,
    paddingTop: 22,
    gap: 10,
  },
  eyebrow: {
    fontSize: 11.5,
    fontWeight: '800',
    color: Colors.green,
    letterSpacing: 0.6,
  },
  heading: {
    fontSize: 27,
    fontWeight: '800',
    color: Colors.deepHeading,
    letterSpacing: -0.6,
    lineHeight: 33,
  },
  sub: {
    fontSize: 13.5,
    color: '#738178',
    marginBottom: 8,
  },
  cardList: {
    gap: 14,
  },
  card: {
    minHeight: 122,
    borderRadius: Radii.xl,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.white,
    paddingHorizontal: 14,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  cardSelected: {
    borderWidth: 1.8,
    borderColor: Colors.green,
    backgroundColor: Colors.tintGreenSelected,
  },
  thumbWrap: {
    width: 92,
    height: 92,
    borderRadius: 14,
    overflow: 'hidden',
    backgroundColor: '#f6fbf7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  thumb: {
    width: 88,
    height: 88,
  },
  cardBody: {
    flex: 1,
    gap: 4,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: Colors.ink,
    letterSpacing: -0.2,
  },
  cardSub: {
    fontSize: 13,
    color: Colors.muted,
    lineHeight: 18,
  },
  radioWrap: {
    alignSelf: 'flex-start',
    paddingTop: 2,
  },
  nextBtn: {
    marginTop: 14,
  },
  pressed: {
    opacity: 0.9,
  },
});
