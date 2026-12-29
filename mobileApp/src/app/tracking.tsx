import { router } from 'expo-router';
import React from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  CartBoxIcon,
  CheckIcon,
  LifeBuoyIcon,
  LiveTrackingMap,
  PhoneIcon,
} from '@/components/bgo/Icons';
import { HeaderBar } from '@/components/bgo/SharedUI';
import { useApp } from '@/context/AppContext';
import { BgoImages } from '@/data/bgo';
import { Colors, Radii, Shadows } from '@/theme/bgo';

const STEPS = [
  { label: 'Order placed', state: 'done' as const },
  { label: 'Rider assigned', state: 'done' as const },
  { label: 'Picked up', state: 'done' as const },
  { label: 'On the way', state: 'active' as const },
  { label: 'Delivered', state: 'pending' as const },
];

export default function TrackingScreen() {
  const { activeOrder, showToast } = useApp();
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.root}>
      <HeaderBar
        title="Track order"
        subtitle={`Order ${activeOrder.id}`}
        subtleBack
        onBack={() => router.navigate('/home')}
      />

      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingBottom: Math.max(insets.bottom, 16) + 20 },
        ]}
        showsVerticalScrollIndicator={false}>
        {/* Status Banner */}
        <View style={styles.statusBanner}>
          <View style={styles.statusIcon}>
            <CheckIcon size={20} color={Colors.white} strokeWidth={2.8} />
          </View>
          <View style={styles.flex}>
            <Text style={styles.statusTitle}>Rider is on the way</Text>
            <Text style={styles.statusSub}>Arriving in about 8 min</Text>
          </View>
          <View style={styles.otpBadge}>
            <Text style={styles.otpLabel}>Delivery OTP</Text>
            <Text style={styles.otpCode}>4729</Text>
          </View>
        </View>

        {/* 5-step Horizontal Stepper */}
        <View style={styles.stepper}>
          {STEPS.map((s, idx) => (
            <View key={s.label} style={styles.stepCol}>
              <View style={styles.stepTrackRow}>
                <View
                  style={[
                    styles.trackLine,
                    idx === 0 && styles.trackLineHidden,
                    (s.state === 'done' || s.state === 'active') && styles.trackLineDone,
                  ]}
                />
                <View
                  style={[
                    styles.dot,
                    s.state === 'done' && styles.dotDone,
                    s.state === 'active' && styles.dotDone,
                  ]}>
                  {s.state === 'done' ? (
                    <CheckIcon size={12} color={Colors.white} strokeWidth={3} />
                  ) : s.state === 'active' ? (
                    <View style={styles.dotPulse} />
                  ) : null}
                </View>
                <View
                  style={[
                    styles.trackLine,
                    idx === STEPS.length - 1 && styles.trackLineHidden,
                    s.state === 'done' && styles.trackLineDone,
                  ]}
                />
              </View>
              <Text
                style={[
                  styles.stepLabel,
                  s.state === 'pending' && styles.stepLabelPending,
                ]}
                numberOfLines={2}>
                {s.label}
              </Text>
            </View>
          ))}
        </View>

        {/* Vector Map */}
        <View style={[styles.mapCard, Shadows.card]}>
          <LiveTrackingMap />
          <View style={styles.etaBadge}>
            <Text style={styles.etaText}>8 min</Text>
          </View>
          <Text style={styles.pickupTag}>Pickup</Text>
          <Text style={styles.homeTag}>Home</Text>
        </View>

        {/* Rider Card */}
        <View style={[styles.riderCard, Shadows.card]}>
          <Image
            source={BgoImages.trackScooty}
            style={styles.riderAvatar}
            resizeMode="contain"
          />
          <View style={styles.flex}>
            <Text style={styles.riderName}>Ravi Kumar</Text>
            <Text style={styles.riderMeta}>B-GO rider · AP 04 XX 0000</Text>
          </View>
          <Pressable
            onPress={() => showToast('Calling Ravi Kumar (demo)')}
            style={styles.callBtn}
            accessibilityLabel="Call rider">
            <PhoneIcon size={19} color={Colors.green} strokeWidth={2.2} />
          </Pressable>
        </View>

        {/* Bottom Actions */}
        <View style={styles.actionRow}>
          <Pressable
            onPress={() => showToast('Support is here to help (demo)')}
            style={[styles.outlineBtn, Shadows.card]}>
            <LifeBuoyIcon size={15} color={Colors.green} />
            <Text style={styles.outlineBtnText}>Need help?</Text>
          </Pressable>

          <Pressable
            onPress={() => showToast('Delivery photo will appear here')}
            style={[styles.outlineBtn, Shadows.card]}>
            <CartBoxIcon size={14} color={Colors.green} />
            <Text style={styles.outlineBtnText}>View bill photo</Text>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.white },
  flex: { flex: 1 },
  content: {
    paddingHorizontal: 14,
    paddingTop: 14,
    gap: 16,
  },
  statusBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: Colors.tintGreen,
    borderRadius: 15,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  statusIcon: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: Colors.green,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.ink,
  },
  statusSub: {
    fontSize: 12,
    color: Colors.textSub,
    marginTop: 2,
  },
  otpBadge: {
    backgroundColor: Colors.white,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 7,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.borderGreen,
  },
  otpLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: Colors.muted,
  },
  otpCode: {
    fontSize: 17,
    fontWeight: '800',
    color: Colors.green,
    letterSpacing: 1.5,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  stepCol: {
    flex: 1,
    alignItems: 'center',
    gap: 6,
  },
  stepTrackRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
  },
  trackLine: {
    flex: 1,
    height: 2,
    backgroundColor: Colors.pendingStep,
  },
  trackLineHidden: {
    backgroundColor: 'transparent',
  },
  trackLineDone: {
    backgroundColor: Colors.borderSelected,
  },
  dot: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.6,
    borderColor: Colors.pendingStep,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dotDone: {
    backgroundColor: Colors.green,
    borderColor: Colors.green,
  },
  dotPulse: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: Colors.white,
  },
  stepLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: Colors.ink,
    textAlign: 'center',
  },
  stepLabelPending: {
    color: Colors.mutedLight,
    fontWeight: '600',
  },
  mapCard: {
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.border,
    position: 'relative',
    height: 205,
  },
  etaBadge: {
    position: 'absolute',
    top: '44%',
    left: '41%',
    backgroundColor: Colors.green,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: Radii.pill,
    ...Shadows.cta,
  },
  etaText: {
    color: Colors.white,
    fontSize: 13,
    fontWeight: '800',
  },
  pickupTag: {
    position: 'absolute',
    left: 24,
    bottom: 24,
    fontSize: 11.5,
    fontWeight: '700',
    color: Colors.inkSoft,
  },
  homeTag: {
    position: 'absolute',
    right: 36,
    top: 90,
    fontSize: 11.5,
    fontWeight: '700',
    color: Colors.inkSoft,
  },
  riderCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: Colors.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    padding: 12,
  },
  riderAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: Colors.canvasGreen,
  },
  riderName: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.ink,
  },
  riderMeta: {
    fontSize: 12,
    color: Colors.muted,
    marginTop: 2,
  },
  callBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: Colors.tintGreen,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionRow: {
    flexDirection: 'row',
    gap: 10,
  },
  outlineBtn: {
    flex: 1,
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.borderSelected,
    backgroundColor: Colors.white,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },
  outlineBtnText: {
    fontSize: 12.5,
    fontWeight: '800',
    color: Colors.greenDark,
  },
});
