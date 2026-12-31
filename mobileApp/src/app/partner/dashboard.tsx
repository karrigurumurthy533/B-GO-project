import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  BellIcon,
  ChevronRightIcon,
  ClockIcon,
  DocIcon,
  HelpNavIcon,
  PinIcon,
  StarIcon,
  TruckIcon,
  WalletIcon,
} from '@/components/bgo/Icons';
import { RiderAvatar } from '@/components/bgo/SharedUI';
import { PartnerBottomNav, PartnerColors } from '@/components/partner/PartnerUI';
import { useApp } from '@/context/AppContext';
import { usePartner } from '@/context/PartnerContext';
import { Colors, Radii, Shadows } from '@/theme/bgo';

export default function PartnerDashboardScreen() {
  const {
    kyc,
    isOnline,
    toggleOnline,
    todayEarnings,
    todayOrders,
    todayDistance,
    rating,
    codCollected,
    hasIncomingOrder,
    activeOrder,
    resetIncomingOrder,
  } = usePartner();
  const { showToast } = useApp();
  const insets = useSafeAreaInsets();
  const firstName = kyc.fullName.split(' ').slice(-2, -1)[0] || 'Gopi';

  const handleOpenActiveOrder = () => {
    if (activeOrder.status === 'incoming') {
      router.push('/partner/order-request');
    } else if (activeOrder.status === 'accepted') {
      router.push('/partner/order-details');
    } else {
      router.push('/partner/navigate-customer');
    }
  };

  return (
    <View style={styles.root}>
      <StatusBar style="light" />

      {/* Unified B-GO Emerald Gradient Header */}
      <LinearGradient
        colors={[Colors.heroHeaderStart, Colors.heroHeaderMid]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0.9 }}
        style={[styles.header, { paddingTop: Math.max(insets.top, 12) + 8 }]}>
        <View style={styles.headerRow}>
          <RiderAvatar size={46} />
          <View style={styles.flex}>
            <Text style={styles.greet}>Hi, {firstName}</Text>
            <Text style={styles.role}>B-GO Delivery Partner · Rajampeta</Text>
          </View>
          <Pressable
            onPress={() => showToast('You are all caught up!')}
            style={styles.bellBtn}
            accessibilityLabel="Notifications">
            <BellIcon size={21} color="#fff" />
          </Pressable>
        </View>
      </LinearGradient>

      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        {/* Online / Offline Duty Switch */}
        <View style={[styles.statusCard, Shadows.card]}>
          <View style={styles.statusLeft}>
            <View
              style={[
                styles.statusDot,
                { backgroundColor: isOnline ? Colors.greenBright : '#9eaaa2' },
              ]}
            />
            <View>
              <Text style={styles.statusText}>
                {isOnline ? 'You are Online' : 'You are Offline'}
              </Text>
              <Text style={styles.statusHint}>
                {isOnline
                  ? 'Accepting nearby delivery requests'
                  : 'Turn on to start receiving orders'}
              </Text>
            </View>
          </View>
          <Switch
            value={isOnline}
            onValueChange={() => {
              toggleOnline();
              showToast(!isOnline ? 'You are now Online' : 'You are now Offline');
            }}
            trackColor={{ false: '#cfd9d2', true: Colors.green }}
            thumbColor="#ffffff"
          />
        </View>

        {/* Live Order Request / Active Job Banner */}
        {isOnline && hasIncomingOrder && activeOrder.status !== 'delivered' ? (
          <Pressable
            onPress={handleOpenActiveOrder}
            style={({ pressed }) => [styles.requestCard, Shadows.card, pressed && styles.pressed]}>
            <View style={styles.reqTopRow}>
              <View style={styles.reqBadge}>
                <Text style={styles.reqBadgeText}>
                  {activeOrder.status === 'incoming'
                    ? 'NEW ORDER REQUEST'
                    : activeOrder.status === 'accepted'
                      ? 'READY FOR PICKUP'
                      : 'OUT FOR DELIVERY'}
                </Text>
              </View>
              <Text style={styles.reqEarn}>+₹{activeOrder.earning}</Text>
            </View>
            <Text style={styles.reqRoute}>
              {activeOrder.storeName} → {activeOrder.customerName}
            </Text>
            <View style={styles.reqMetaRow}>
              <ClockIcon size={12} color={PartnerColors.amberText} />
              <Text style={styles.reqSub}>
                {activeOrder.itemCount} items · {activeOrder.dropDistance} · {activeOrder.paymentType}
              </Text>
              <ChevronRightIcon size={16} color={PartnerColors.amberText} />
            </View>
          </Pressable>
        ) : (
          <Pressable
            onPress={() => {
              if (!isOnline) {
                toggleOnline();
              } else {
                resetIncomingOrder();
                showToast('New order request arrived (demo)');
              }
            }}
            style={styles.idleCard}>
            <Text style={styles.idleTitle}>
              {isOnline ? 'Ready for your next delivery' : 'Go Online to earn today'}
            </Text>
            <Text style={styles.idleSub}>
              {isOnline
                ? 'Tap here to simulate an incoming order request'
                : 'Flip the duty toggle above to start'}
            </Text>
          </Pressable>
        )}

        {/* Today's Performance Overview (2x2 clean grid) */}
        <Text style={styles.sectionTitle}>Today’s Overview</Text>
        <View style={styles.metricsGrid}>
          <View style={[styles.metricCard, Shadows.card]}>
            <View style={styles.metricIcon}>
              <WalletIcon size={18} color={Colors.green} />
            </View>
            <Text style={styles.metricVal}>₹{todayEarnings}</Text>
            <Text style={styles.metricLabel}>Earned Today</Text>
          </View>

          <View style={[styles.metricCard, Shadows.card]}>
            <View style={styles.metricIcon}>
              <TruckIcon size={18} color={Colors.green} />
            </View>
            <Text style={styles.metricVal}>{todayOrders}</Text>
            <Text style={styles.metricLabel}>Completed Trips</Text>
          </View>

          <View style={[styles.metricCard, Shadows.card]}>
            <View style={styles.metricIcon}>
              <PinIcon size={17} color={Colors.green} />
            </View>
            <Text style={styles.metricVal}>{todayDistance} km</Text>
            <Text style={styles.metricLabel}>Distance Driven</Text>
          </View>

          <View style={[styles.metricCard, Shadows.card]}>
            <View style={[styles.metricIcon, { backgroundColor: '#fff6da' }]}>
              <StarIcon size={16} color="#f59f00" />
            </View>
            <Text style={styles.metricVal}>{rating}</Text>
            <Text style={styles.metricLabel}>Partner Rating</Text>
          </View>
        </View>

        {/* Cash-in-Hand COD Settlement Card (no duplicate Orders/Earnings!) */}
        <Pressable
          onPress={() => router.push('/partner/earnings')}
          style={[styles.codCard, Shadows.card]}>
          <View style={styles.codLeft}>
            <Text style={styles.codLabel}>Cash in Hand (COD)</Text>
            <Text style={styles.codAmount}>₹{codCollected}</Text>
            <Text style={styles.codHint}>
              {codCollected > 0 ? 'Tap to review & settle COD balance' : 'All cash settled'}
            </Text>
          </View>
          <View style={styles.codBtn}>
            <Text style={styles.codBtnText}>{codCollected > 0 ? 'Settle' : 'Done ✓'}</Text>
          </View>
        </Pressable>

        {/* Unique Quick Actions (NO duplicate Orders / Earnings tabs!) */}
        <Text style={styles.sectionTitle}>Quick Tools</Text>
        <View style={styles.toolsRow}>
          <Pressable
            onPress={() =>
              hasIncomingOrder && activeOrder.status !== 'delivered'
                ? router.push('/partner/navigate-customer')
                : showToast('No active route right now')
            }
            style={[styles.toolCard, Shadows.card]}>
            <View style={styles.toolIcon}>
              <PinIcon size={19} color={Colors.green} />
            </View>
            <Text style={styles.toolTitle}>Active Route</Text>
          </Pressable>

          <Pressable
            onPress={() => router.push('/partner/register-docs')}
            style={[styles.toolCard, Shadows.card]}>
            <View style={styles.toolIcon}>
              <DocIcon size={19} color={Colors.green} />
            </View>
            <Text style={styles.toolTitle}>KYC Docs</Text>
          </Pressable>

          <Pressable
            onPress={() => router.push('/help')}
            style={[styles.toolCard, Shadows.card]}>
            <View style={styles.toolIcon}>
              <HelpNavIcon size={19} color={Colors.green} />
            </View>
            <Text style={styles.toolTitle}>Support</Text>
          </Pressable>
        </View>
      </ScrollView>

      <PartnerBottomNav />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#f6fbf7' },
  flex: { flex: 1 },
  header: {
    paddingHorizontal: 16,
    paddingBottom: 18,
  },
  headerRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  greet: { fontSize: 20, fontWeight: '800', color: '#ffffff', letterSpacing: -0.3 },
  role: { fontSize: 12, color: 'rgba(232,252,238,0.82)', marginTop: 1, fontWeight: '500' },
  bellBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255,255,255,0.16)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: { padding: 14, gap: 14, paddingBottom: 26 },
  statusCard: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e2ece5',
    paddingHorizontal: 15,
    paddingVertical: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  statusLeft: { flexDirection: 'row', alignItems: 'center', gap: 12, flex: 1 },
  statusDot: { width: 12, height: 12, borderRadius: 6 },
  statusText: { fontSize: 15.5, fontWeight: '800', color: Colors.ink },
  statusHint: { fontSize: 11.5, color: Colors.muted, marginTop: 1 },
  requestCard: {
    backgroundColor: '#fff9e6',
    borderWidth: 1.4,
    borderColor: '#f4d678',
    borderRadius: 16,
    padding: 15,
    gap: 6,
  },
  reqTopRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  reqBadge: {
    backgroundColor: '#f59f00',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: Radii.pill,
  },
  reqBadgeText: { fontSize: 10, fontWeight: '800', color: '#ffffff', letterSpacing: 0.4 },
  reqEarn: { fontSize: 19, fontWeight: '900', color: Colors.greenDark },
  reqRoute: { fontSize: 15, fontWeight: '800', color: Colors.ink, marginTop: 2 },
  reqMetaRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  reqSub: { flex: 1, fontSize: 12, color: '#7a590c', fontWeight: '600' },
  idleCard: {
    backgroundColor: Colors.tintGreen,
    borderWidth: 1,
    borderColor: Colors.borderSelected,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    gap: 3,
  },
  idleTitle: { fontSize: 15, fontWeight: '800', color: Colors.greenDark },
  idleSub: { fontSize: 12, color: Colors.textSub },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.ink,
    marginTop: 2,
    marginBottom: -4,
    paddingHorizontal: 2,
  },
  metricsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 10 },
  metricCard: {
    width: '48.4%',
    backgroundColor: Colors.white,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#e2ece5',
    padding: 14,
    gap: 5,
  },
  metricIcon: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: Colors.tintGreen,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
  },
  metricVal: { fontSize: 21, fontWeight: '900', color: Colors.ink },
  metricLabel: { fontSize: 12, color: Colors.muted, fontWeight: '600' },
  codCard: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e2ece5',
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  codLeft: { flex: 1, gap: 2 },
  codLabel: { fontSize: 12.5, fontWeight: '700', color: Colors.muted },
  codAmount: { fontSize: 22, fontWeight: '900', color: Colors.ink },
  codHint: { fontSize: 11.5, color: Colors.textSub },
  codBtn: {
    backgroundColor: Colors.green,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 11,
  },
  codBtnText: { fontSize: 13, fontWeight: '800', color: '#ffffff' },
  toolsRow: { flexDirection: 'row', gap: 10 },
  toolCard: {
    flex: 1,
    backgroundColor: Colors.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#e2ece5',
    paddingVertical: 14,
    alignItems: 'center',
    gap: 7,
  },
  toolIcon: {
    width: 38,
    height: 38,
    borderRadius: 11,
    backgroundColor: Colors.tintGreen,
    alignItems: 'center',
    justifyContent: 'center',
  },
  toolTitle: { fontSize: 12, fontWeight: '700', color: Colors.ink },
  pressed: { opacity: 0.86 },
});
