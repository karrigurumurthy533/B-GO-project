import { LinearGradient } from 'expo-linear-gradient';
import { router, usePathname } from 'expo-router';
import React from 'react';
import {
  Image,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  type ImageSourcePropType,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  ChevronLeftIcon,
  CloseIcon,
  GridNavIcon,
  HelpNavIcon,
  HomeNavIcon,
  OrdersNavIcon,
  ProfileNavIcon,
  SearchIcon,
  ShoppingCartIcon,
} from '@/components/bgo/Icons';
import { useApp } from '@/context/AppContext';
import { BgoImages } from '@/data/bgo';
import { Colors, Radii, Shadows } from '@/theme/bgo';

export function BackButton({
  onPress,
  subtle = false,
  style,
}: {
  onPress?: () => void;
  subtle?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const handlePress = () => {
    if (onPress) {
      onPress();
    } else if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/home');
    }
  };

  return (
    <Pressable
      onPress={handlePress}
      hitSlop={8}
      accessibilityRole="button"
      accessibilityLabel="Go back"
      style={({ pressed }) => [
        styles.backBtn,
        subtle ? styles.backBtnSubtle : styles.backBtnBordered,
        pressed && styles.pressed,
        style,
      ]}>
      <ChevronLeftIcon size={18} color={subtle ? '#24382d' : Colors.deep} />
    </Pressable>
  );
}

export function BgoLogoBadge({ size = 30 }: { size?: number }) {
  return (
    <View
      style={[
        styles.logoBadge,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
        },
      ]}>
      <Image
        source={BgoImages.logo}
        style={{
          width: size - 4,
          height: size - 4,
          borderRadius: (size - 4) / 2,
        }}
        resizeMode="contain"
      />
    </View>
  );
}

export function HeaderBar({
  title,
  subtitle,
  onBack,
  subtleBack = false,
  right,
  showLogo = false,
}: {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  subtleBack?: boolean;
  right?: React.ReactNode;
  showLogo?: boolean;
}) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.header, { paddingTop: Math.max(insets.top, 8) + 6 }]}>
      <BackButton onPress={onBack} subtle={subtleBack} />
      {showLogo ? <BgoLogoBadge size={28} /> : null}
      <View style={styles.headerText}>
        <Text style={styles.headerTitle} numberOfLines={1}>
          {title}
        </Text>
        {subtitle ? (
          <Text style={styles.headerSubtitle} numberOfLines={1}>
            {subtitle}
          </Text>
        ) : null}
      </View>
      {right ? <View style={styles.headerRight}>{right}</View> : <View style={styles.headerSpacer} />}
    </View>
  );
}

export function PrimaryButton({
  label,
  onPress,
  disabled = false,
  style,
  compact = false,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  compact?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.ctaWrap,
        compact && styles.ctaCompactWrap,
        !disabled && Shadows.cta,
        disabled && styles.ctaDisabled,
        pressed && !disabled && styles.pressed,
        style,
      ]}>
      <LinearGradient
        colors={disabled ? ['#8ec5a3', '#8ec5a3'] : [Colors.greenStart, Colors.greenEnd]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0.25 }}
        style={[styles.ctaGradient, compact && styles.ctaCompactGradient]}>
        <Text style={[styles.ctaText, compact && styles.ctaCompactText]}>{label}</Text>
      </LinearGradient>
    </Pressable>
  );
}

export function SecondaryButton({
  label,
  onPress,
  style,
}: {
  label: string;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [styles.secondaryBtn, pressed && styles.pressed, style]}>
      <Text style={styles.secondaryBtnText}>{label}</Text>
    </Pressable>
  );
}

export function SearchBar({
  value,
  onChangeText,
  placeholder,
  right,
  style,
}: {
  value: string;
  onChangeText: (text: string) => void;
  placeholder: string;
  right?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <View style={[styles.searchBar, style]}>
      <SearchIcon size={16} color={Colors.mutedLight} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={Colors.mutedLight}
        style={styles.searchInput}
        returnKeyType="search"
      />
      {right}
    </View>
  );
}

export function QtyStepper({
  qty,
  onDec,
  onInc,
}: {
  qty: number;
  onDec: () => void;
  onInc: () => void;
}) {
  return (
    <View style={styles.qtyWrap}>
      <Pressable onPress={onDec} hitSlop={6} style={styles.qtyBtn}>
        <Text style={styles.qtyBtnText}>−</Text>
      </Pressable>
      <Text style={styles.qtyValue}>{qty}</Text>
      <Pressable onPress={onInc} hitSlop={6} style={styles.qtyBtn}>
        <Text style={styles.qtyBtnText}>+</Text>
      </Pressable>
    </View>
  );
}

export function RadioCircle({ selected }: { selected: boolean }) {
  return (
    <View style={[styles.radioOuter, selected && styles.radioOuterSelected]}>
      {selected ? <View style={styles.radioInner} /> : null}
    </View>
  );
}

export function ZoomedImage({
  source,
  size,
  zoom = 4.1,
  radius = 12,
  width,
  height,
}: {
  source: ImageSourcePropType;
  size?: number;
  width?: number;
  height?: number;
  zoom?: number;
  radius?: number;
}) {
  const w = width ?? size ?? 52;
  const h = height ?? size ?? 52;
  return (
    <View style={[styles.zoomFrame, { width: w, height: h, borderRadius: radius }]}>
      <Image
        source={source}
        resizeMode="cover"
        style={{
          width: Math.max(w, h) * zoom,
          height: Math.max(w, h) * zoom,
        }}
      />
    </View>
  );
}

export function RiderAvatar({ size = 54 }: { size?: number }) {
  return (
    <View style={[styles.avatarFrame, { width: size, height: size, borderRadius: size / 2 }]}>
      <Image
        source={BgoImages.trackScooty}
        resizeMode="cover"
        style={{
          position: 'absolute',
          width: size * 2.55,
          height: size * 2.55,
          left: -size * 0.78,
          top: -size * 0.08,
        }}
      />
    </View>
  );
}

export function BottomNav() {
  const pathname = usePathname();
  const insets = useSafeAreaInsets();
  const { itemCount } = useApp();

  const leftItems = [
    { key: 'home', label: 'Home', route: '/home' as const, Icon: HomeNavIcon },
    { key: 'categories', label: 'Categories', route: '/categories' as const, Icon: GridNavIcon },
  ];
  const rightItems = [
    { key: 'orders', label: 'Orders', route: '/orders' as const, Icon: OrdersNavIcon },
    { key: 'profile', label: 'Profile', route: '/profile' as const, Icon: ProfileNavIcon },
  ];

  const renderTab = ({
    key,
    label,
    route,
    Icon,
  }: {
    key: string;
    label: string;
    route: '/home' | '/categories' | '/orders' | '/help' | '/profile';
    Icon: typeof HomeNavIcon;
  }) => {
    const active = pathname === route;
    const color = active ? Colors.greenDark : Colors.textNav;
    return (
      <Pressable
        key={key}
        onPress={() => {
          if (!active) router.navigate(route);
        }}
        style={styles.navItem}>
        <Icon size={20} color={color} strokeWidth={active ? 2.2 : 1.85} />
        <Text style={[styles.navLabel, active && styles.navLabelActive]} numberOfLines={1}>
          {label}
        </Text>
      </Pressable>
    );
  };

  return (
    <View style={[styles.bottomNavOuter, { paddingBottom: Math.max(insets.bottom, 8) }]}>
      <View style={styles.bottomNavRow}>
        {leftItems.map(renderTab)}

        <View style={styles.navCenterSlot}>
          <Pressable
            onPress={() => router.push('/cart')}
            accessibilityLabel="Open cart"
            style={({ pressed }) => [styles.cartFabWrap, pressed && styles.pressed]}>
            <LinearGradient
              colors={[Colors.greenStart, Colors.heroHeaderStart]}
              start={{ x: 0, y: 0 }}
              end={{ x: 0.4, y: 1 }}
              style={styles.cartFab}>
              <ShoppingCartIcon size={23} color={Colors.white} strokeWidth={2.1} />
            </LinearGradient>
            {itemCount > 0 ? (
              <View style={styles.cartFabBadge}>
                <Text style={styles.cartFabBadgeText}>{itemCount > 99 ? '99+' : itemCount}</Text>
              </View>
            ) : null}
          </Pressable>
          <Text style={[styles.navLabel, styles.cartFabLabel]}>Cart</Text>
        </View>

        {rightItems.map(renderTab)}
      </View>
    </View>
  );
}

export function AppMenuDrawer() {
  const { menuOpen, setMenuOpen } = useApp();
  const pathname = usePathname();
  const insets = useSafeAreaInsets();

  const items = [
    { label: 'Home', route: '/home' as const, Icon: HomeNavIcon },
    { label: 'Orders', route: '/orders' as const, Icon: OrdersNavIcon },
    { label: 'Help', route: '/help' as const, Icon: HelpNavIcon },
    { label: 'Profile', route: '/profile' as const, Icon: ProfileNavIcon },
    { label: 'Categories', route: '/categories' as const, Icon: GridNavIcon },
  ];

  return (
    <Modal
      visible={menuOpen}
      transparent
      animationType="fade"
      onRequestClose={() => setMenuOpen(false)}>
      <View style={styles.drawerRoot}>
        <Pressable style={styles.drawerBackdrop} onPress={() => setMenuOpen(false)} />
        <View style={[styles.drawerPanel, { paddingTop: Math.max(insets.top, 16) + 8 }]}>
          <View style={styles.drawerHeader}>
            <View style={styles.drawerBrand}>
              <Image source={BgoImages.logo} style={styles.drawerLogo} resizeMode="contain" />
              <Text style={styles.drawerTitle}>B-GO menu</Text>
            </View>
            <Pressable
              onPress={() => setMenuOpen(false)}
              style={styles.drawerClose}
              accessibilityLabel="Close menu">
              <CloseIcon size={18} color={Colors.inkSoft} />
            </Pressable>
          </View>
          <View style={styles.drawerDivider} />
          <View style={styles.drawerLinks}>
            {items.map(({ label, route, Icon }) => {
              const active = pathname === route;
              return (
                <Pressable
                  key={label}
                  onPress={() => {
                    setMenuOpen(false);
                    if (!active) router.navigate(route);
                  }}
                  style={[styles.drawerLink, active && styles.drawerLinkActive]}>
                  <Icon
                    size={21}
                    color={active ? Colors.green : Colors.inkSoft}
                    strokeWidth={active ? 2.1 : 1.85}
                  />
                  <Text style={[styles.drawerLinkText, active && styles.drawerLinkTextActive]}>
                    {label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      </View>
    </Modal>
  );
}

export function ToastOverlay() {
  const { toastMessage } = useApp();
  const insets = useSafeAreaInsets();
  if (!toastMessage) return null;

  return (
    <View
      pointerEvents="none"
      style={[styles.toastWrap, { bottom: Math.max(insets.bottom, 16) + 22 }]}>
      <View style={[styles.toastPill, Shadows.toast]}>
        <Text style={styles.toastText}>{toastMessage}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backBtnBordered: {
    backgroundColor: '#ffffffdf',
    borderWidth: 1,
    borderColor: Colors.borderBtn,
    ...Shadows.backBtn,
  },
  backBtnSubtle: {
    backgroundColor: Colors.tintGreenHeader,
  },
  logoBadge: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#e4efe7',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#06361e',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    paddingHorizontal: 14,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
    gap: 9,
  },
  headerText: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.ink,
    letterSpacing: -0.3,
  },
  headerSubtitle: {
    fontSize: 12,
    color: Colors.muted,
    marginTop: 1,
  },
  headerRight: {
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  headerSpacer: {
    width: 12,
  },
  ctaWrap: {
    borderRadius: Radii.xl,
    overflow: 'hidden',
  },
  ctaCompactWrap: {
    borderRadius: Radii.md,
  },
  ctaDisabled: {
    opacity: 0.72,
  },
  ctaGradient: {
    minHeight: 52,
    paddingHorizontal: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaCompactGradient: {
    minHeight: 44,
    paddingHorizontal: 18,
  },
  ctaText: {
    color: Colors.white,
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: -0.2,
  },
  ctaCompactText: {
    fontSize: 13.5,
  },
  secondaryBtn: {
    minHeight: 50,
    borderRadius: Radii.xl,
    borderWidth: 1,
    borderColor: Colors.borderField,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
  },
  secondaryBtnText: {
    color: Colors.ink,
    fontSize: 14.5,
    fontWeight: '700',
  },
  searchBar: {
    height: 44,
    borderRadius: Radii.md,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.white,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: Colors.ink,
    paddingVertical: 0,
  },
  qtyWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.borderSelected,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: Colors.tintGreenPale,
  },
  qtyBtn: {
    width: 30,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyBtnText: {
    fontSize: 17,
    fontWeight: '800',
    color: Colors.greenDark,
    lineHeight: 19,
  },
  qtyValue: {
    minWidth: 24,
    textAlign: 'center',
    backgroundColor: Colors.white,
    height: 32,
    lineHeight: 32,
    fontSize: 13.5,
    fontWeight: '800',
    color: Colors.ink,
  },
  radioOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.8,
    borderColor: '#b7c3ba',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.white,
  },
  radioOuterSelected: {
    borderColor: Colors.green,
    borderWidth: 2,
  },
  radioInner: {
    width: 11,
    height: 11,
    borderRadius: 5.5,
    backgroundColor: Colors.green,
  },
  zoomFrame: {
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.white,
  },
  avatarFrame: {
    overflow: 'hidden',
    backgroundColor: Colors.white,
    borderWidth: 2,
    borderColor: Colors.white,
    ...Shadows.backBtn,
  },
  bottomNavOuter: {
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
    paddingTop: 6,
    shadowColor: '#0b291b',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 10,
  },
  bottomNavRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 4,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
    paddingBottom: 2,
  },
  navCenterSlot: {
    flex: 1.1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: -22,
  },
  cartFabWrap: {
    position: 'relative',
  },
  cartFab: {
    width: 54,
    height: 54,
    borderRadius: 27,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: Colors.white,
    shadowColor: '#06361e',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.28,
    shadowRadius: 8,
    elevation: 8,
  },
  cartFabBadge: {
    position: 'absolute',
    top: -1,
    right: -1,
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: Colors.badgeRed,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
    borderWidth: 1.5,
    borderColor: Colors.white,
  },
  cartFabBadgeText: {
    color: Colors.white,
    fontSize: 10,
    fontWeight: '800',
  },
  cartFabLabel: {
    marginTop: 2,
    color: Colors.greenDark,
    fontWeight: '700',
    paddingBottom: 2,
  },
  navLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: Colors.textNav,
  },
  navLabelActive: {
    color: Colors.greenDark,
    fontWeight: '800',
  },
  drawerRoot: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  drawerBackdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: Colors.drawerBackdrop,
  },
  drawerPanel: {
    width: '78%',
    maxWidth: 320,
    backgroundColor: Colors.white,
    height: '100%',
    paddingHorizontal: 18,
  },
  drawerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 14,
  },
  drawerBrand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  drawerLogo: {
    width: 38,
    height: 38,
    borderRadius: 19,
  },
  drawerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.ink,
  },
  drawerClose: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.tintGreenHeader,
    alignItems: 'center',
    justifyContent: 'center',
  },
  drawerDivider: {
    height: 1,
    backgroundColor: Colors.borderLight,
    marginBottom: 14,
  },
  drawerLinks: {
    gap: 8,
  },
  drawerLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 14,
    backgroundColor: '#f8fbf9',
  },
  drawerLinkActive: {
    backgroundColor: Colors.tintGreenMenu,
  },
  drawerLinkText: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.inkSoft,
  },
  drawerLinkTextActive: {
    color: Colors.green,
    fontWeight: '800',
  },
  toastWrap: {
    position: 'absolute',
    left: 24,
    right: 24,
    alignItems: 'center',
    zIndex: 999,
  },
  toastPill: {
    backgroundColor: Colors.toastBg,
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: Radii.md,
  },
  toastText: {
    color: Colors.white,
    fontSize: 13.5,
    fontWeight: '700',
    textAlign: 'center',
  },
  pressed: {
    opacity: 0.85,
  },
});
