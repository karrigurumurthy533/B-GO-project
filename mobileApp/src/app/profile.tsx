import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import {
  BellIcon,
  CardStackIcon,
  ChatDotsIcon,
  ChevronRightIcon,
  GiftBoxIcon,
  HeartIcon,
  InfoCircleIcon,
  PinOutlineIcon,
  ProfileSilhouetteIcon,
  RefundIcon,
  ShoppingBagIcon,
  StarOutlineIcon,
  UserCircleIcon,
  WalletIcon,
} from '@/components/bgo/Icons';
import { BottomNav, HeaderBar } from '@/components/bgo/SharedUI';
import { useApp } from '@/context/AppContext';
import { Colors, Shadows } from '@/theme/bgo';

function formatDisplayPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(-10);
  if (digits.length !== 10) return `+91 ${digits || '98765 43210'}`;
  return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
}

function QuickTile({
  icon,
  label,
  onPress,
}: {
  icon: React.ReactNode;
  label: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.quickTile, Shadows.card, pressed && styles.pressed]}>
      {icon}
      <Text style={styles.quickTileLabel}>{label}</Text>
    </Pressable>
  );
}

function InfoRow({
  icon,
  label,
  sublabel,
  rightValue,
  onPress,
  last = false,
}: {
  icon: React.ReactNode;
  label: string;
  sublabel?: string;
  rightValue?: string;
  onPress: () => void;
  last?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.row,
        !last && styles.rowBorder,
        pressed && styles.pressedRow,
      ]}>
      <View style={styles.rowIcon}>{icon}</View>
      <View style={styles.rowBody}>
        <Text style={styles.rowLabel}>{label}</Text>
        {sublabel ? <Text style={styles.rowSub}>{sublabel}</Text> : null}
      </View>
      {rightValue ? <Text style={styles.rowValue}>{rightValue}</Text> : null}
      <ChevronRightIcon size={17} color="#6b7770" strokeWidth={2.1} />
    </Pressable>
  );
}

export default function ProfileScreen() {
  const { profile, resetCart, showToast } = useApp();

  const handleLogout = () => {
    resetCart();
    router.replace('/choose-service');
    showToast('You have been logged out (demo)');
  };

  return (
    <View style={styles.root}>
      <HeaderBar title="Profile" onBack={() => router.navigate('/home')} />

      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        {/* User Identity Header */}
        <Pressable
          onPress={() => router.push('/edit-profile')}
          style={({ pressed }) => [styles.identityRow, pressed && styles.pressed]}>
          <LinearGradient
            colors={[Colors.greenEnd, Colors.heroHeaderStart]}
            start={{ x: 0.2, y: 0 }}
            end={{ x: 0.8, y: 1 }}
            style={styles.avatar}>
            <ProfileSilhouetteIcon size={34} color={Colors.white} />
          </LinearGradient>
          <View style={styles.flex}>
            <Text style={styles.userName} numberOfLines={1}>
              {profile.name}
            </Text>
            <Text style={styles.userPhone}>{formatDisplayPhone(profile.phone)}</Text>
          </View>
        </Pressable>

        {/* 3 Quick Action Tiles */}
        <View style={styles.quickRow}>
          <QuickTile
            icon={<ShoppingBagIcon size={23} color={Colors.ink} />}
            label={'Your\nOrders'}
            onPress={() => router.push('/orders')}
          />
          <QuickTile
            icon={<ChatDotsIcon size={23} color={Colors.ink} />}
            label={'Help &\nSupport'}
            onPress={() => router.push('/help')}
          />
          <QuickTile
            icon={<HeartIcon size={22} color={Colors.ink} strokeWidth={1.85} />}
            label={'Your\nWishlist'}
            onPress={() => showToast('Your wishlist (demo)')}
          />
        </View>

        {/* Money Center */}
        <Text style={styles.sectionTitle}>Money Center</Text>
        <View style={[styles.card, Shadows.card]}>
          <InfoRow
            icon={<WalletIcon size={21} color={Colors.ink} />}
            label="B-GO Cash & Gift Card"
            rightValue="₹0"
            onPress={() => showToast('B-GO Cash balance: ₹0 (demo)')}
            last
          />
        </View>

        {/* Your Information */}
        <Text style={styles.sectionTitle}>Your Information</Text>
        <View style={[styles.card, Shadows.card]}>
          <InfoRow
            icon={<ChatDotsIcon size={20} color={Colors.ink} />}
            label="Review & Earn"
            onPress={() => showToast('Review & Earn rewards coming soon (demo)')}
          />
          <InfoRow
            icon={<RefundIcon size={20} color={Colors.ink} />}
            label="Your Refunds"
            onPress={() => showToast('No refunds yet (demo)')}
          />
          <InfoRow
            icon={<HeartIcon size={20} color={Colors.ink} strokeWidth={1.85} />}
            label="Your Wishlist"
            onPress={() => showToast('Your wishlist (demo)')}
          />
          <InfoRow
            icon={<CardStackIcon size={20} color={Colors.ink} />}
            label="E-Gift Cards"
            onPress={() => showToast('E-Gift Cards coming soon (demo)')}
          />
          <InfoRow
            icon={<ChatDotsIcon size={20} color={Colors.ink} />}
            label="Help & Support"
            onPress={() => router.push('/help')}
          />
          <InfoRow
            icon={<PinOutlineIcon size={20} color={Colors.ink} strokeWidth={1.85} />}
            label="Saved Addresses"
            sublabel="1 Address"
            onPress={() => router.push('/edit-profile')}
          />
          <InfoRow
            icon={<UserCircleIcon size={20} color={Colors.ink} />}
            label="Edit Profile"
            onPress={() => router.push('/edit-profile')}
          />
          <InfoRow
            icon={<GiftBoxIcon size={20} color={Colors.ink} />}
            label="Rewards"
            onPress={() => showToast('Rewards & coupons (demo)')}
          />
          <InfoRow
            icon={<CardStackIcon size={20} color={Colors.ink} />}
            label="Payment Management"
            onPress={() => showToast('Payment methods (demo)')}
            last
          />
        </View>

        {/* Other Information */}
        <Text style={styles.sectionTitle}>Other Information</Text>
        <View style={[styles.card, Shadows.card]}>
          <InfoRow
            icon={<StarOutlineIcon size={20} color={Colors.ink} />}
            label="Suggest Products"
            onPress={() => showToast('Suggest a product (demo)')}
          />
          <InfoRow
            icon={<BellIcon size={20} color={Colors.ink} strokeWidth={1.85} />}
            label="Notifications"
            onPress={() => router.push('/notifications')}
          />
          <InfoRow
            icon={<InfoCircleIcon size={20} color={Colors.ink} />}
            label="General Info"
            onPress={() => showToast('Terms, privacy & app info (demo)')}
            last
          />
        </View>

        {/* Log Out */}
        <Pressable
          onPress={handleLogout}
          style={({ pressed }) => [styles.logoutBtn, Shadows.card, pressed && styles.pressed]}>
          <Text style={styles.logoutText}>Log Out</Text>
        </Pressable>

        <Text style={styles.version}>App version 1.0.0</Text>
      </ScrollView>

      <BottomNav />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#f5f7f6',
  },
  flex: { flex: 1 },
  content: {
    paddingHorizontal: 14,
    paddingTop: 18,
    paddingBottom: 26,
    gap: 14,
  },
  identityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginBottom: 4,
  },
  avatar: {
    width: 58,
    height: 58,
    borderRadius: 29,
    alignItems: 'center',
    justifyContent: 'center',
  },
  userName: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.ink,
    letterSpacing: -0.3,
  },
  userPhone: {
    fontSize: 13.5,
    fontWeight: '500',
    color: Colors.muted,
    marginTop: 2,
  },
  quickRow: {
    flexDirection: 'row',
    gap: 10,
  },
  quickTile: {
    flex: 1,
    backgroundColor: Colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#eaefec',
    paddingVertical: 16,
    paddingHorizontal: 6,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  quickTileLabel: {
    fontSize: 12.5,
    fontWeight: '700',
    color: Colors.ink,
    textAlign: 'center',
    lineHeight: 16,
  },
  sectionTitle: {
    fontSize: 16.5,
    fontWeight: '800',
    color: Colors.ink,
    letterSpacing: -0.2,
    marginTop: 6,
    marginBottom: -4,
    paddingHorizontal: 2,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#eaefec',
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 15,
    gap: 13,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#edf1ee',
  },
  rowIcon: {
    width: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowBody: {
    flex: 1,
    gap: 2,
  },
  rowLabel: {
    fontSize: 14.5,
    fontWeight: '600',
    color: Colors.ink,
  },
  rowSub: {
    fontSize: 12,
    color: Colors.muted,
    fontWeight: '500',
  },
  rowValue: {
    fontSize: 14.5,
    fontWeight: '800',
    color: Colors.ink,
    marginRight: 4,
  },
  logoutBtn: {
    marginTop: 6,
    height: 50,
    borderRadius: 14,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#e2e8e4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoutText: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.ink,
  },
  version: {
    textAlign: 'center',
    fontSize: 12.5,
    color: Colors.muted,
    fontWeight: '500',
    marginTop: 2,
  },
  pressed: { opacity: 0.85 },
  pressedRow: { backgroundColor: '#f6faf7' },
});
