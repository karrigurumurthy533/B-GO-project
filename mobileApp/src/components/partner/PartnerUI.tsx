import { LinearGradient } from 'expo-linear-gradient';
import { router, usePathname } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle, Path } from 'react-native-svg';

import {
  ArrowLeftIcon,
  HomeNavIcon,
  OrdersNavIcon,
  ProfileNavIcon,
  WalletIcon,
} from '@/components/bgo/Icons';
import { Colors, Shadows } from '@/theme/bgo';

/** Unified B-GO emerald palette shared across Customer, Delivery Partner & Vendor */
export const PartnerColors = {
  darkHeader: Colors.heroHeaderStart,
  darkHeaderDeep: Colors.deep,
  primary: Colors.green,
  primaryBright: Colors.greenEnd,
  primarySoft: Colors.tintGreenSelected,
  primaryTint: Colors.tintGreen,
  creamBg: '#f6fbf7',
  amberBg: '#fff8e1',
  amberBorder: '#f4d678',
  amberText: '#946200',
  ink: Colors.ink,
  muted: Colors.muted,
  border: '#e2ece5',
  white: Colors.white,
  danger: Colors.danger,
} as const;

export function PartnerHeader({
  title,
  onBack,
  right,
  dark = true,
}: {
  title: string;
  onBack?: () => void;
  right?: React.ReactNode;
  dark?: boolean;
}) {
  const insets = useSafeAreaInsets();
  const handleBack = () => {
    if (onBack) onBack();
    else if (router.canGoBack()) router.back();
    else router.replace('/partner/dashboard');
  };

  if (dark) {
    return (
      <LinearGradient
        colors={[Colors.heroHeaderStart, Colors.heroHeaderMid]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0.9 }}
        style={[styles.header, { paddingTop: Math.max(insets.top, 10) + 6 }]}>
        <Pressable onPress={handleBack} hitSlop={8} style={styles.backBtnDark}>
          <ArrowLeftIcon size={20} color="#ffffff" />
        </Pressable>
        <Text style={styles.headerTitle} numberOfLines={1}>
          {title}
        </Text>
        <View style={styles.rightSlot}>{right}</View>
      </LinearGradient>
    );
  }

  return (
    <View
      style={[
        styles.header,
        styles.headerLight,
        { paddingTop: Math.max(insets.top, 10) + 6 },
      ]}>
      <Pressable onPress={handleBack} hitSlop={8} style={styles.backBtnLight}>
        <ArrowLeftIcon size={20} color={Colors.ink} />
      </Pressable>
      <Text style={[styles.headerTitle, styles.headerTitleLight]} numberOfLines={1}>
        {title}
      </Text>
      <View style={styles.rightSlot}>{right}</View>
    </View>
  );
}

export function PartnerBottomNav() {
  const pathname = usePathname();
  const insets = useSafeAreaInsets();
  const tabs = [
    { key: 'home', label: 'Home', route: '/partner/dashboard' as const, Icon: HomeNavIcon },
    { key: 'orders', label: 'Orders', route: '/partner/orders' as const, Icon: OrdersNavIcon },
    { key: 'earnings', label: 'Earnings', route: '/partner/earnings' as const, Icon: WalletIcon },
    { key: 'profile', label: 'Profile', route: '/partner/profile' as const, Icon: ProfileNavIcon },
  ];

  return (
    <View style={[styles.navWrap, { paddingBottom: Math.max(insets.bottom, 8) }]}>
      {tabs.map(({ key, label, route, Icon }) => {
        const active = pathname === route;
        const color = active ? Colors.greenDark : '#56645b';
        return (
          <Pressable
            key={key}
            onPress={() => {
              if (!active) router.navigate(route);
            }}
            style={styles.navItem}>
            <View style={[styles.navIconPill, active && styles.navIconPillActive]}>
              <Icon size={20} color={color} strokeWidth={active ? 2.2 : 1.85} />
            </View>
            <Text style={[styles.navLabel, active && styles.navLabelActive]}>{label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export function PartnerProgressBar({ step, total = 4 }: { step: number; total?: number }) {
  const pct = Math.min(100, Math.round((step / total) * 100));
  return (
    <View style={styles.progTrack}>
      <LinearGradient
        colors={[Colors.greenStart, Colors.greenEnd]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={[styles.progFill, { width: `${pct}%` }]}
      />
    </View>
  );
}

export function PartnerNavMap() {
  return (
    <Svg width="100%" height={250} viewBox="0 0 360 250" preserveAspectRatio="xMidYMid slice">
      <Path d="M0 0h360v250H0z" fill="#e9f2eb" />
      <Path
        d="M0 44L120 70L240 24L360 56M0 165L108 134L224 176L360 128M72 0L108 134L128 250M250 0L240 24L214 250M318 0L300 250"
        stroke="#d5e2d8"
        strokeWidth={14}
        strokeLinecap="round"
        fill="none"
      />
      <Path
        d="M0 44L120 70L240 24L360 56M0 165L108 134L224 176L360 128M72 0L108 134L128 250M250 0L240 24L214 250M318 0L300 250"
        stroke="#ffffff"
        strokeWidth={9}
        strokeLinecap="round"
        fill="none"
      />
      <Path
        d="M84 188 L128 148 L194 128 L236 92 L262 74"
        stroke={Colors.green}
        strokeWidth={6}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <Circle cx={84} cy={188} r={14} fill={Colors.greenDark} />
      <Path d="M84 179l6 15-6-3.5-6 3.5 6-15z" fill="#ffffff" />
      <Path
        d="M262 42c-8 0-14 6-14 14 0 10 14 24 14 24s14-14 14-24c0-8-6-14-14-14z"
        fill="#df2f2f"
      />
      <Circle cx={262} cy={56} r={5} fill="#ffffff" />
    </Svg>
  );
}

export function PartnerBtn({
  label,
  onPress,
  variant = 'primary',
  icon,
}: {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'outline';
  icon?: React.ReactNode;
}) {
  if (variant === 'outline') {
    return (
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [styles.btnOutline, pressed && styles.pressed]}>
        {icon}
        <Text style={styles.btnOutlineText}>{label}</Text>
      </Pressable>
    );
  }

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.btnPrimaryWrap, Shadows.cta, pressed && styles.pressed]}>
      <LinearGradient
        colors={[Colors.greenStart, Colors.greenEnd]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0.3 }}
        style={styles.btnPrimaryGrad}>
        {icon}
        <Text style={styles.btnPrimaryText}>{label}</Text>
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingBottom: 13,
    gap: 10,
  },
  headerLight: {
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  backBtnDark: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.16)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backBtnLight: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.tintGreenHeader,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    flex: 1,
    fontSize: 17.5,
    fontWeight: '800',
    color: '#ffffff',
    textAlign: 'center',
  },
  headerTitleLight: {
    color: Colors.ink,
  },
  rightSlot: {
    width: 36,
    alignItems: 'flex-end',
  },
  navWrap: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
    paddingTop: 7,
    shadowColor: '#06361e',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 8,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  navIconPill: {
    paddingHorizontal: 14,
    paddingVertical: 4,
    borderRadius: 999,
  },
  navIconPillActive: {
    backgroundColor: Colors.tintGreen,
  },
  navLabel: {
    fontSize: 10.5,
    fontWeight: '600',
    color: '#56645b',
  },
  navLabelActive: {
    color: Colors.greenDark,
    fontWeight: '800',
  },
  progTrack: {
    height: 6,
    borderRadius: 999,
    backgroundColor: '#e2ece5',
    overflow: 'hidden',
  },
  progFill: {
    height: '100%',
    borderRadius: 999,
  },
  btnPrimaryWrap: {
    borderRadius: 13,
    overflow: 'hidden',
  },
  btnPrimaryGrad: {
    height: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 18,
  },
  btnOutline: {
    height: 50,
    borderRadius: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 18,
    backgroundColor: Colors.white,
    borderWidth: 1.4,
    borderColor: '#cdded1',
  },
  btnPrimaryText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '800',
  },
  btnOutlineText: {
    color: Colors.ink,
    fontSize: 14.5,
    fontWeight: '800',
  },
  pressed: { opacity: 0.85 },
});
