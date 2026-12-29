import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import {
  CardIcon,
  ChevronRightIcon,
  CrosshairIcon,
  DocIcon,
  HelpNavIcon,
  LogoutIcon,
  PinOutlineIcon,
} from '@/components/bgo/Icons';
import { BottomNav, HeaderBar, RiderAvatar } from '@/components/bgo/SharedUI';
import { useApp } from '@/context/AppContext';
import { Colors, Radii, Shadows } from '@/theme/bgo';

function MenuRow({
  icon,
  label,
  onPress,
  danger = false,
  last = false,
}: {
  icon: React.ReactNode;
  label: string;
  onPress: () => void;
  danger?: boolean;
  last?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.menuRow,
        !last && styles.menuRowBorder,
        pressed && styles.pressed,
      ]}>
      <View style={[styles.menuIconWrap, danger && styles.menuIconDanger]}>{icon}</View>
      <Text style={[styles.menuLabel, danger && styles.menuLabelDanger]}>{label}</Text>
      <ChevronRightIcon size={16} color={danger ? Colors.danger : Colors.mutedLight} />
    </Pressable>
  );
}

export default function ProfileScreen() {
  const { profile, maskedPhone, resetCart, showToast } = useApp();

  const handleLogout = () => {
    resetCart();
    router.replace('/');
    showToast('You have been logged out (demo)');
  };

  return (
    <View style={styles.root}>
      <HeaderBar title="My Profile" onBack={() => router.navigate('/home')} />

      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <LinearGradient
          colors={[Colors.tintGreenSoft, Colors.tintGreenLight]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0.4 }}
          style={styles.heroCard}>
          <RiderAvatar size={60} />
          <View style={styles.flex}>
            <Text style={styles.name}>{profile.name}</Text>
            <Text style={styles.phone}>{maskedPhone}</Text>
          </View>
          <Pressable
            onPress={() => router.push('/edit-profile')}
            style={[styles.editBtn, Shadows.card]}>
            <Text style={styles.editText}>Edit</Text>
          </Pressable>
        </LinearGradient>

        <View style={[styles.locPill, Shadows.card]}>
          <CrosshairIcon size={15} color={Colors.green} />
          <Text style={styles.locText} numberOfLines={1}>
            {profile.address}
          </Text>
        </View>

        <Text style={styles.sectionLabel}>YOUR ACCOUNT</Text>
        <View style={[styles.groupCard, Shadows.card]}>
          <MenuRow
            icon={<DocIcon size={18} color={Colors.green} />}
            label="My orders"
            onPress={() => router.push('/orders')}
          />
          <MenuRow
            icon={<PinOutlineIcon size={18} color={Colors.green} />}
            label="Saved addresses"
            onPress={() => showToast('Saved addresses (demo)')}
          />
          <MenuRow
            icon={<CardIcon size={18} color={Colors.green} />}
            label="Payment methods"
            onPress={() => showToast('Payment methods (demo)')}
            last
          />
        </View>

        <Text style={styles.sectionLabel}>SUPPORT</Text>
        <View style={[styles.groupCard, Shadows.card]}>
          <MenuRow
            icon={<HelpNavIcon size={18} color={Colors.green} />}
            label="Help & support"
            onPress={() => router.push('/help')}
          />
          <MenuRow
            icon={<DocIcon size={18} color={Colors.green} />}
            label="Terms & privacy"
            onPress={() => showToast('Terms & privacy (demo)')}
            last
          />
        </View>

        <Text style={styles.sectionLabel}>MORE</Text>
        <View style={[styles.groupCard, Shadows.card]}>
          <MenuRow
            icon={<LogoutIcon size={18} color={Colors.danger} />}
            label="Log out"
            onPress={handleLogout}
            danger
            last
          />
        </View>

        <Text style={styles.version}>B-GO · Version 1.0</Text>
      </ScrollView>

      <BottomNav />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.canvas },
  flex: { flex: 1 },
  content: {
    paddingHorizontal: 14,
    paddingTop: 14,
    paddingBottom: 24,
    gap: 12,
  },
  heroCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.borderGreen,
    padding: 16,
  },
  name: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.ink,
  },
  phone: {
    fontSize: 13,
    color: Colors.muted,
    marginTop: 2,
  },
  editBtn: {
    backgroundColor: Colors.white,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: Radii.sm,
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },
  editText: {
    fontSize: 12.5,
    fontWeight: '800',
    color: Colors.greenDark,
  },
  locPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Colors.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    paddingHorizontal: 12,
    paddingVertical: 11,
  },
  locText: {
    flex: 1,
    fontSize: 12.5,
    fontWeight: '600',
    color: Colors.inkSoft,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '800',
    color: Colors.muted,
    letterSpacing: 0.6,
    marginTop: 4,
  },
  groupCard: {
    backgroundColor: Colors.white,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    overflow: 'hidden',
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 13,
  },
  menuRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  menuIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: Colors.tintGreen,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuIconDanger: {
    backgroundColor: Colors.dangerBg,
  },
  menuLabel: {
    flex: 1,
    fontSize: 14,
    fontWeight: '700',
    color: Colors.ink,
  },
  menuLabelDanger: {
    color: Colors.danger,
  },
  version: {
    textAlign: 'center',
    fontSize: 12,
    color: Colors.mutedLight,
    marginTop: 6,
  },
  pressed: { opacity: 0.85 },
});
