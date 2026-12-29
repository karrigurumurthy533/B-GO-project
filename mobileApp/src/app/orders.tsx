import { router } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { DocIcon } from '@/components/bgo/Icons';
import { BottomNav, HeaderBar } from '@/components/bgo/SharedUI';
import { useApp } from '@/context/AppContext';
import { PAST_ORDERS } from '@/data/bgo';
import { Colors, Radii, Shadows } from '@/theme/bgo';

export default function OrdersScreen() {
  const { activeOrder, profile } = useApp();

  return (
    <View style={styles.root}>
      <HeaderBar title="My Orders" onBack={() => router.navigate('/home')} />

      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionLabel}>CURRENT ORDER</Text>

        <View style={[styles.card, Shadows.card]}>
          <View style={styles.topRow}>
            <View>
              <Text style={styles.orderId}>Order {activeOrder.id}</Text>
              <Text style={styles.date}>{activeOrder.placedAt}</Text>
            </View>
            <View style={styles.statusActive}>
              <Text style={styles.statusActiveText}>On the way</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.detailBlock}>
            <Text style={styles.summaryTitle}>
              {activeOrder.category} · {activeOrder.itemCount} items
            </Text>
            <Text style={styles.detailLine}>Pickup: Sri Lakshmi Kirana, Bazaar Street</Text>
            <Text style={styles.detailLine}>Deliver to: {profile.address}</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.bottomRow}>
            <View>
              <Text style={styles.paidLabel}>Total paid</Text>
              <Text style={styles.paidVal}>₹{activeOrder.total}</Text>
            </View>
            <View style={styles.btnRow}>
              <Pressable
                onPress={() => router.push('/tracking')}
                style={styles.btnOutline}>
                <Text style={styles.btnOutlineText}>Track order</Text>
              </Pressable>
              <Pressable
                onPress={() => router.push('/order-details')}
                style={styles.btnSolid}>
                <Text style={styles.btnSolidText}>View details</Text>
              </Pressable>
            </View>
          </View>
        </View>

        <Text style={[styles.sectionLabel, styles.sectionSpaced]}>PAST ORDERS</Text>

        {PAST_ORDERS.map((order) => (
          <View key={order.id} style={[styles.card, Shadows.card]}>
            <View style={styles.topRow}>
              <View>
                <Text style={styles.orderId}>Order {order.id}</Text>
                <Text style={styles.date}>{order.date}</Text>
              </View>
              <View style={styles.statusDone}>
                <Text style={styles.statusDoneText}>{order.status}</Text>
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.pastRow}>
              <View style={styles.docBadge}>
                <DocIcon size={18} color={Colors.green} />
              </View>
              <View style={styles.flex}>
                <Text style={styles.summaryTitle}>{order.summary}</Text>
                <Text style={styles.detailLine}>{order.destination}</Text>
              </View>
              <Text style={styles.paidVal}>₹{order.total}</Text>
            </View>
          </View>
        ))}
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
  sectionLabel: {
    fontSize: 12,
    fontWeight: '800',
    color: Colors.muted,
    letterSpacing: 0.6,
  },
  sectionSpaced: {
    marginTop: 6,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    padding: 14,
    gap: 12,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  orderId: {
    fontSize: 14.5,
    fontWeight: '800',
    color: Colors.ink,
  },
  date: {
    fontSize: 11.5,
    color: Colors.muted,
    marginTop: 2,
  },
  statusActive: {
    backgroundColor: Colors.tintGreen,
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: Radii.pill,
  },
  statusActiveText: {
    fontSize: 11.5,
    fontWeight: '800',
    color: Colors.green,
  },
  statusDone: {
    backgroundColor: Colors.pillGreyBg,
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: Radii.pill,
  },
  statusDoneText: {
    fontSize: 11.5,
    fontWeight: '800',
    color: Colors.pillGreyText,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.borderLight,
  },
  detailBlock: {
    gap: 3,
  },
  summaryTitle: {
    fontSize: 13.5,
    fontWeight: '800',
    color: Colors.ink,
  },
  detailLine: {
    fontSize: 12,
    color: Colors.textSub,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  paidLabel: {
    fontSize: 11.5,
    color: Colors.muted,
  },
  paidVal: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.ink,
  },
  btnRow: {
    flexDirection: 'row',
    gap: 8,
  },
  btnOutline: {
    borderWidth: 1,
    borderColor: Colors.borderGreen,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 9,
    backgroundColor: Colors.white,
  },
  btnOutlineText: {
    fontSize: 12,
    fontWeight: '800',
    color: Colors.greenDark,
  },
  btnSolid: {
    backgroundColor: Colors.green,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 9,
  },
  btnSolidText: {
    fontSize: 12,
    fontWeight: '800',
    color: Colors.white,
  },
  pastRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  docBadge: {
    width: 40,
    height: 40,
    borderRadius: 11,
    backgroundColor: Colors.tintGreen,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
