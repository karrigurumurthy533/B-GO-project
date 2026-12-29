import { router } from 'expo-router';
import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ClockIcon, PinOutlineIcon, PlusIcon, ZapIcon } from '@/components/bgo/Icons';
import { HeaderBar, PrimaryButton } from '@/components/bgo/SharedUI';
import { useApp } from '@/context/AppContext';
import { PRICING } from '@/data/bgo';
import { Colors, Radii, Shadows } from '@/theme/bgo';

export default function CheckoutScreen() {
  const {
    activeCategory,
    profile,
    itemCount,
    itemsSubtotal,
    deliveryMode,
    setDeliveryMode,
    instructions,
    setInstructions,
    showToast,
  } = useApp();
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.root}>
      <HeaderBar
        title="Order details"
        subtleBack
        onBack={() => router.back()}
        right={
          <View style={styles.catTag}>
            <Text style={styles.catTagText}>{activeCategory}</Text>
          </View>
        }
      />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.flex}>
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled">
          {/* What should we bring? */}
          <View style={[styles.card, Shadows.card]}>
            <View style={styles.cardHeaderRow}>
              <Text style={styles.cardTitle}>What should we bring?</Text>
              <Text style={styles.cardMeta}>{itemCount} items</Text>
            </View>
            <View style={styles.pickupRow}>
              <View style={styles.iconSquare}>
                <PlusIcon size={16} color={Colors.green} />
              </View>
              <View style={styles.flex}>
                <Text style={styles.rowTitle}>Pickup from</Text>
                <Text style={styles.rowSub}>Sri Lakshmi Kirana, Bazaar Street</Text>
              </View>
              <Pressable
                onPress={() => showToast('Photo upload coming soon (demo)')}
                style={styles.photoBtn}>
                <Text style={styles.photoBtnText}>Add photo</Text>
              </Pressable>
            </View>
          </View>

          {/* Pickup & delivery */}
          <View style={[styles.card, Shadows.card]}>
            <View style={styles.cardHeaderRow}>
              <Text style={styles.cardTitle}>Pickup &amp; delivery</Text>
              <Pressable onPress={() => showToast('Address picker coming soon (demo)')}>
                <Text style={styles.linkText}>Change</Text>
              </Pressable>
            </View>

            <View style={styles.addrRow}>
              <View style={styles.iconSquare}>
                <PlusIcon size={15} color={Colors.green} />
              </View>
              <View style={styles.flex}>
                <Text style={styles.rowTitle}>Pickup from</Text>
                <Text style={styles.rowSub}>
                  Sri Lakshmi Kirana, Bazaar Street · {PRICING.distanceLabel}
                </Text>
              </View>
            </View>

            <View style={styles.addrRow}>
              <View style={styles.iconSquare}>
                <PinOutlineIcon size={16} color={Colors.green} />
              </View>
              <View style={styles.flex}>
                <Text style={styles.rowTitle}>Deliver to</Text>
                <Text style={styles.rowSub}>{profile.address}</Text>
              </View>
            </View>
          </View>

          {/* When do you need it? */}
          <View style={[styles.card, Shadows.card]}>
            <Text style={styles.cardTitle}>When do you need it?</Text>
            <View style={styles.modeRow}>
              <Pressable
                onPress={() => setDeliveryMode('now')}
                style={[styles.modeCard, deliveryMode === 'now' && styles.modeCardActive]}>
                <View style={styles.modeTitleRow}>
                  <ZapIcon size={13} color={deliveryMode === 'now' ? Colors.greenActive : Colors.muted} />
                  <Text
                    style={[
                      styles.modeTitle,
                      deliveryMode === 'now' && styles.modeTitleActive,
                    ]}>
                    Deliver now
                  </Text>
                </View>
                <Text
                  style={[
                    styles.modeSub,
                    deliveryMode === 'now' && styles.modeSubActive,
                  ]}>
                  About 8 min
                </Text>
              </Pressable>

              <Pressable
                onPress={() => setDeliveryMode('schedule')}
                style={[styles.modeCard, deliveryMode === 'schedule' && styles.modeCardActive]}>
                <View style={styles.modeTitleRow}>
                  <ClockIcon
                    size={13}
                    color={deliveryMode === 'schedule' ? Colors.greenActive : Colors.muted}
                  />
                  <Text
                    style={[
                      styles.modeTitle,
                      deliveryMode === 'schedule' && styles.modeTitleActive,
                    ]}>
                    Schedule
                  </Text>
                </View>
                <Text
                  style={[
                    styles.modeSub,
                    deliveryMode === 'schedule' && styles.modeSubActive,
                  ]}>
                  Choose a time
                </Text>
              </Pressable>
            </View>
          </View>

          {/* Instructions */}
          <View style={[styles.card, Shadows.card]}>
            <Text style={styles.cardTitle}>Instructions for the rider</Text>
            <TextInput
              value={instructions}
              onChangeText={setInstructions}
              placeholder="e.g. Call before delivery"
              placeholderTextColor={Colors.mutedLight}
              multiline
              style={styles.textArea}
            />
          </View>

          {/* Price Breakdown */}
          <View style={[styles.card, Shadows.card]}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Items · {itemCount}</Text>
              <Text style={styles.summaryVal}>₹{itemsSubtotal}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Base fee</Text>
              <Text style={styles.summaryVal}>₹{PRICING.baseFee}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Distance ({PRICING.distanceLabel})</Text>
              <Text style={styles.summaryVal}>₹{PRICING.distanceFee}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Coupon · {PRICING.couponCode}</Text>
              <Text style={styles.discountVal}>− ₹{PRICING.couponDiscount}</Text>
            </View>
            <View style={styles.dashedDivider} />
            <View style={styles.summaryRow}>
              <Text style={styles.totalLabel}>You pay for delivery</Text>
              <Text style={styles.totalVal}>₹{PRICING.deliveryFee}</Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 10) + 4 }]}>
        <View>
          <Text style={styles.footerMeta}>Delivery total</Text>
          <Text style={styles.footerPrice}>₹{PRICING.deliveryFee}</Text>
        </View>
        <PrimaryButton
          label="Continue to payment →"
          compact
          onPress={() => router.push('/confirm-order')}
          style={styles.footerBtn}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.canvas },
  flex: { flex: 1 },
  catTag: {
    backgroundColor: Colors.tintGreen,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radii.pill,
  },
  catTagText: {
    fontSize: 11.5,
    fontWeight: '800',
    color: Colors.greenDark,
  },
  content: {
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: 24,
    gap: 12,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    padding: 14,
    gap: 10,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardTitle: {
    fontSize: 14.5,
    fontWeight: '800',
    color: Colors.ink,
  },
  cardMeta: {
    fontSize: 13,
    fontWeight: '800',
    color: Colors.ink,
  },
  linkText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.green,
  },
  pickupRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  addrRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconSquare: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: Colors.tintGreen,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowTitle: {
    fontSize: 13.5,
    fontWeight: '800',
    color: Colors.ink,
  },
  rowSub: {
    fontSize: 12,
    color: Colors.muted,
    marginTop: 1,
  },
  photoBtn: {
    borderWidth: 1,
    borderColor: Colors.borderField,
    backgroundColor: '#f3f5f3',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  photoBtnText: {
    fontSize: 12,
    fontWeight: '800',
    color: Colors.ink,
  },
  modeRow: {
    flexDirection: 'row',
    gap: 10,
  },
  modeCard: {
    flex: 1,
    borderRadius: 12,
    borderWidth: 1.2,
    borderColor: Colors.border,
    backgroundColor: Colors.white,
    paddingVertical: 11,
    paddingHorizontal: 10,
    alignItems: 'center',
    gap: 3,
  },
  modeCardActive: {
    borderColor: Colors.greenActive,
    backgroundColor: Colors.tintGreenPale,
  },
  modeTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  modeTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: Colors.inkSoft,
  },
  modeTitleActive: {
    color: Colors.greenDark,
  },
  modeSub: {
    fontSize: 11.5,
    color: Colors.muted,
  },
  modeSubActive: {
    color: Colors.greenText,
    fontWeight: '600',
  },
  textArea: {
    minHeight: 62,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.borderField,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 13.5,
    color: Colors.ink,
    textAlignVertical: 'top',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  summaryLabel: {
    fontSize: 13,
    color: Colors.textSub,
  },
  summaryVal: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.ink,
  },
  discountVal: {
    fontSize: 13,
    fontWeight: '800',
    color: Colors.green,
  },
  dashedDivider: {
    borderTopWidth: 1,
    borderStyle: 'dashed',
    borderColor: Colors.borderDashed,
    marginVertical: 2,
  },
  totalLabel: {
    fontSize: 14.5,
    fontWeight: '800',
    color: Colors.ink,
  },
  totalVal: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.ink,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
    paddingHorizontal: 16,
    paddingTop: 12,
    gap: 14,
  },
  footerMeta: {
    fontSize: 12,
    color: Colors.muted,
    fontWeight: '600',
  },
  footerPrice: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.ink,
  },
  footerBtn: {
    minWidth: 190,
  },
});
