import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ArrowLeftIcon } from '@/components/bgo/Icons';
import { PartnerBtn, PartnerColors } from '@/components/partner/PartnerUI';

const STEPS = [
  { num: 1, title: 'Personal Details', sub: 'Your basic information', active: true },
  { num: 2, title: 'Identity Verification', sub: 'Aadhaar / PAN / Driving License', active: false },
  { num: 3, title: 'Vehicle Details', sub: 'Your delivery vehicle information', active: false },
  { num: 4, title: 'Bank Details & Verification', sub: 'For earnings and settlements', active: false },
] as const;

export default function PartnerRegisterOverviewScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingTop: Math.max(insets.top, 14) + 6, paddingBottom: Math.max(insets.bottom, 16) + 20 },
        ]}>
        <Pressable onPress={() => router.back()} style={styles.back}>
          <ArrowLeftIcon size={22} color={PartnerColors.ink} />
        </Pressable>

        <Text style={styles.title}>Partner Registration</Text>
        <Text style={styles.sub}>Complete 4 simple steps to start delivering</Text>

        <View style={styles.list}>
          {STEPS.map((s) => (
            <View key={s.num} style={[styles.card, s.active && styles.cardActive]}>
              <View style={[styles.badge, s.active && styles.badgeActive]}>
                <Text style={[styles.badgeText, s.active && styles.badgeTextActive]}>{s.num}</Text>
              </View>
              <View style={styles.flex}>
                <Text style={styles.cardTitle}>{s.title}</Text>
                <Text style={styles.cardSub}>{s.sub}</Text>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.ctaWrap}>
          <PartnerBtn
            label="Get Started"
            onPress={() => router.push('/partner/register-personal')}
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#ffffff' },
  flex: { flex: 1 },
  content: { flexGrow: 1, paddingHorizontal: 20, gap: 14 },
  back: { width: 34, height: 34, justifyContent: 'center' },
  title: { fontSize: 26, fontWeight: '900', color: PartnerColors.ink, textAlign: 'center', marginTop: 10 },
  sub: { fontSize: 14, color: PartnerColors.muted, textAlign: 'center', marginTop: -8, marginBottom: 14 },
  list: { gap: 12 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 16,
    borderRadius: 14,
    backgroundColor: '#f6f7f4',
    borderWidth: 1,
    borderColor: '#e7eae2',
  },
  cardActive: {
    backgroundColor: PartnerColors.primarySoft,
    borderColor: '#b7d4a5',
  },
  badge: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#dadfd4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeActive: { backgroundColor: PartnerColors.primary },
  badgeText: { fontSize: 14, fontWeight: '800', color: '#4d5647' },
  badgeTextActive: { color: '#ffffff' },
  cardTitle: { fontSize: 15.5, fontWeight: '800', color: PartnerColors.ink },
  cardSub: { fontSize: 12.5, color: PartnerColors.muted, marginTop: 2 },
  ctaWrap: { marginTop: 'auto', paddingTop: 24 },
});
