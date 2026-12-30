import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import {
  CheckIcon,
  ChevronRightIcon,
  ClockIcon,
  StarIcon,
} from '@/components/bgo/Icons';
import { BottomNav, HeaderBar, ZoomedImage } from '@/components/bgo/SharedUI';
import { useApp } from '@/context/AppContext';
import { ALL_PRODUCTS, PAST_ORDERS, type PastOrder } from '@/data/bgo';
import { Colors, Radii, Shadows } from '@/theme/bgo';

type FilterTab = 'all' | 'active' | 'delivered';

const PROGRESS_LABELS = ['Placed', 'Assigned', 'Picked', 'On way', 'Done'] as const;

export default function OrdersScreen() {
  const { activeOrder, profile, incItem, showToast } = useApp();
  const [filter, setFilter] = useState<FilterTab>('all');
  const [ratings, setRatings] = useState<Record<string, number>>({});

  const showActive = filter === 'all' || filter === 'active';
  const showPast = filter === 'all' || filter === 'delivered';

  const productMap = useMemo(() => {
    const map: Record<string, (typeof ALL_PRODUCTS)[number]> = {};
    for (const p of ALL_PRODUCTS) map[p.id] = p;
    return map;
  }, []);

  const handleReorder = (order: PastOrder) => {
    for (const id of order.itemIds) {
      incItem(id);
    }
    showToast(`${order.itemIds.length} items from ${order.id} added to cart`);
    router.push('/cart');
  };

  const handleRate = (orderId: string, stars: number) => {
    setRatings((prev) => ({ ...prev, [orderId]: stars }));
    showToast(`Thanks for rating ${orderId} (${stars}★)`);
  };

  return (
    <View style={styles.root}>
      <HeaderBar title="My Orders" onBack={() => router.navigate('/home')} />

      {/* Filter Pills */}
      <View style={styles.filterBar}>
        {(
          [
            { id: 'all', label: 'All Orders' },
            { id: 'active', label: 'Active (1)' },
            { id: 'delivered', label: `Delivered (${PAST_ORDERS.length})` },
          ] as const
        ).map((tab) => {
          const active = filter === tab.id;
          return (
            <Pressable
              key={tab.id}
              onPress={() => setFilter(tab.id)}
              style={[styles.filterPill, active && styles.filterPillActive]}>
              <Text style={[styles.filterText, active && styles.filterTextActive]}>
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        {/* Live Active Order Card */}
        {showActive ? (
          <>
            <Text style={styles.sectionLabel}>LIVE ORDER</Text>

            <View style={[styles.liveCard, Shadows.card]}>
              {/* Status + ETA + OTP */}
              <View style={styles.liveHeader}>
                <View style={styles.liveStatusPill}>
                  <View style={styles.liveDot} />
                  <Text style={styles.liveStatusText}>On the way · 8 min</Text>
                </View>
                <View style={styles.otpPill}>
                  <Text style={styles.otpLabel}>OTP</Text>
                  <Text style={styles.otpValue}>4729</Text>
                </View>
              </View>

              {/* Mini 5-Step Progress Rail */}
              <View style={styles.rail}>
                {PROGRESS_LABELS.map((label, idx) => {
                  const done = idx <= 2;
                  const current = idx === 3;
                  return (
                    <View key={label} style={styles.railCol}>
                      <View style={styles.railTrackRow}>
                        <View
                          style={[
                            styles.railLine,
                            idx === 0 && styles.railLineHidden,
                            (done || current) && styles.railLineDone,
                          ]}
                        />
                        <View
                          style={[
                            styles.railDot,
                            done && styles.railDotDone,
                            current && styles.railDotCurrent,
                          ]}>
                          {done ? <CheckIcon size={8} color={Colors.white} strokeWidth={3.4} /> : null}
                        </View>
                        <View
                          style={[
                            styles.railLine,
                            idx === PROGRESS_LABELS.length - 1 && styles.railLineHidden,
                            done && styles.railLineDone,
                          ]}
                        />
                      </View>
                      <Text
                        style={[
                          styles.railLabel,
                          (done || current) && styles.railLabelActive,
                        ]}>
                        {label}
                      </Text>
                    </View>
                  );
                })}
              </View>

              {/* Order Summary + Thumbnails */}
              <View style={styles.thumbStripRow}>
                <View style={styles.thumbsWrap}>
                  {activeOrder.lines.slice(0, 3).map(({ product }) => (
                    <View key={product.id} style={styles.thumbBox}>
                      {product.zoomed ? (
                        <ZoomedImage source={product.image} size={42} zoom={4.1} radius={7} />
                      ) : (
                        <Image
                          source={product.image}
                          style={styles.thumbImg}
                          resizeMode="contain"
                        />
                      )}
                    </View>
                  ))}
                  {activeOrder.lines.length > 3 ? (
                    <View style={styles.thumbMore}>
                      <Text style={styles.thumbMoreText}>+{activeOrder.lines.length - 3}</Text>
                    </View>
                  ) : null}
                </View>

                <View style={styles.flex}>
                  <Text style={styles.orderTitle}>
                    Order {activeOrder.id} · {activeOrder.itemCount} item
                    {activeOrder.itemCount > 1 ? 's' : ''}
                  </Text>
                  <Text style={styles.orderMeta} numberOfLines={1}>
                    Sri Lakshmi Kirana → {profile.address.split('·')[0].trim()}
                  </Text>
                  <View style={styles.metaRow}>
                    <ClockIcon size={11} color={Colors.muted} />
                    <Text style={styles.metaSub}>{activeOrder.placedAt}</Text>
                    <View style={styles.payBadge}>
                      <Text style={styles.payBadgeText}>
                        {activeOrder.paymentMethod === 'cod' ? 'COD' : 'UPI'}
                      </Text>
                    </View>
                  </View>
                </View>
              </View>

              <View style={styles.divider} />

              {/* Total + Actions */}
              <View style={styles.liveFooter}>
                <View>
                  <Text style={styles.paidLabel}>Total paid</Text>
                  <Text style={styles.paidVal}>₹{activeOrder.total}</Text>
                </View>
                <View style={styles.btnRow}>
                  <Pressable
                    onPress={() => router.push('/order-details')}
                    style={({ pressed }) => [styles.btnOutline, pressed && styles.pressed]}>
                    <Text style={styles.btnOutlineText}>View details</Text>
                  </Pressable>
                  <Pressable
                    onPress={() => router.push('/tracking')}
                    style={({ pressed }) => [styles.btnSolidWrap, pressed && styles.pressed]}>
                    <LinearGradient
                      colors={[Colors.greenStart, Colors.greenEnd]}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0.3 }}
                      style={styles.btnSolid}>
                      <Text style={styles.btnSolidText}>Track live →</Text>
                    </LinearGradient>
                  </Pressable>
                </View>
              </View>
            </View>
          </>
        ) : null}

        {/* Past Orders */}
        {showPast ? (
          <>
            <Text style={[styles.sectionLabel, showActive && styles.sectionSpaced]}>
              PAST ORDERS
            </Text>

            {PAST_ORDERS.map((order) => {
              const userRating = ratings[order.id] ?? 0;
              return (
                <View key={order.id} style={[styles.pastCard, Shadows.card]}>
                  {/* Top Status + Price Row */}
                  <Pressable
                    onPress={() => router.push('/order-details')}
                    style={styles.pastHeader}>
                    <View style={styles.deliveredBadge}>
                      <View style={styles.checkMini}>
                        <CheckIcon size={10} color={Colors.white} strokeWidth={3.2} />
                      </View>
                      <View>
                        <View style={styles.statusLine}>
                          <Text style={styles.deliveredText}>Order delivered</Text>
                          <View style={styles.payBadge}>
                            <Text style={styles.payBadgeText}>{order.paymentLabel}</Text>
                          </View>
                        </View>
                        <Text style={styles.pastDate}>
                          {order.id} · {order.date}
                        </Text>
                      </View>
                    </View>
                    <View style={styles.pastPriceRow}>
                      <Text style={styles.pastTotal}>₹{order.total}</Text>
                      <ChevronRightIcon size={16} color={Colors.mutedLight} />
                    </View>
                  </Pressable>

                  {/* Product Thumbnails + Summary */}
                  <View style={styles.pastThumbsRow}>
                    <View style={styles.thumbsWrap}>
                      {order.itemIds.map((id) => {
                        const prod = productMap[id];
                        if (!prod) return null;
                        return (
                          <View key={id} style={styles.thumbBox}>
                            {prod.zoomed ? (
                              <ZoomedImage source={prod.image} size={42} zoom={4.1} radius={7} />
                            ) : (
                              <Image
                                source={prod.image}
                                style={styles.thumbImg}
                                resizeMode="contain"
                              />
                            )}
                          </View>
                        );
                      })}
                    </View>
                    <View style={styles.flex}>
                      <Text style={styles.pastSummary} numberOfLines={2}>
                        {order.summary}
                      </Text>
                      <Text style={styles.orderMeta}>{order.store}</Text>
                    </View>
                  </View>

                  <View style={styles.divider} />

                  {/* Rate & Reorder Bar */}
                  <View style={styles.pastFooter}>
                    <View style={styles.rateGroup}>
                      <Text style={styles.rateLabel}>
                        {userRating > 0 ? 'Rated' : 'Rate order'}
                      </Text>
                      <View style={styles.starsRow}>
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Pressable
                            key={star}
                            onPress={() => handleRate(order.id, star)}
                            hitSlop={4}>
                            <StarIcon
                              size={16}
                              color={star <= userRating ? '#f59f00' : '#d5ddd8'}
                            />
                          </Pressable>
                        ))}
                      </View>
                    </View>

                    <Pressable
                      onPress={() => handleReorder(order)}
                      style={({ pressed }) => [styles.reorderBtn, pressed && styles.pressed]}>
                      <Text style={styles.reorderBtnText}>Reorder</Text>
                    </Pressable>
                  </View>
                </View>
              );
            })}
          </>
        ) : null}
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
  filterBar: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    paddingHorizontal: 14,
    paddingVertical: 10,
    gap: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#ebefec',
  },
  filterPill: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: Radii.pill,
    backgroundColor: '#f2f5f3',
    borderWidth: 1,
    borderColor: '#e4eae6',
  },
  filterPillActive: {
    backgroundColor: Colors.heroHeaderStart,
    borderColor: Colors.heroHeaderStart,
  },
  filterText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: Colors.inkSoft,
  },
  filterTextActive: {
    color: Colors.white,
    fontWeight: '800',
  },
  content: {
    paddingHorizontal: 14,
    paddingTop: 14,
    paddingBottom: 26,
    gap: 12,
  },
  sectionLabel: {
    fontSize: 11.5,
    fontWeight: '800',
    color: Colors.muted,
    letterSpacing: 0.7,
    paddingHorizontal: 2,
  },
  sectionSpaced: {
    marginTop: 6,
  },
  // Live Active Order Card
  liveCard: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    borderWidth: 1.4,
    borderColor: '#bce2c6',
    padding: 14,
    gap: 12,
  },
  liveHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  liveStatusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.tintGreen,
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: Radii.pill,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.greenBright,
  },
  liveStatusText: {
    fontSize: 12,
    fontWeight: '800',
    color: Colors.greenDark,
  },
  otpPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#f4f8f5',
    borderWidth: 1,
    borderColor: '#dce8df',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  otpLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: Colors.muted,
  },
  otpValue: {
    fontSize: 13,
    fontWeight: '900',
    color: Colors.greenDark,
    letterSpacing: 1,
  },
  rail: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 2,
  },
  railCol: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  railTrackRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
  },
  railLine: {
    flex: 1,
    height: 2.2,
    backgroundColor: '#e0e7e2',
  },
  railLineHidden: {
    backgroundColor: 'transparent',
  },
  railLineDone: {
    backgroundColor: Colors.green,
  },
  railDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 1.5,
    borderColor: '#cfd8d2',
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  railDotDone: {
    backgroundColor: Colors.green,
    borderColor: Colors.green,
  },
  railDotCurrent: {
    backgroundColor: Colors.white,
    borderWidth: 3.5,
    borderColor: Colors.green,
  },
  railLabel: {
    fontSize: 9.5,
    fontWeight: '600',
    color: Colors.mutedLight,
  },
  railLabelActive: {
    color: Colors.ink,
    fontWeight: '800',
  },
  thumbStripRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
  },
  thumbsWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  thumbBox: {
    width: 44,
    height: 44,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: '#e8eeea',
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  thumbImg: {
    width: 38,
    height: 38,
  },
  thumbMore: {
    width: 30,
    height: 44,
    borderRadius: 9,
    backgroundColor: '#f1f4f2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  thumbMoreText: {
    fontSize: 11,
    fontWeight: '800',
    color: Colors.inkSoft,
  },
  orderTitle: {
    fontSize: 13.5,
    fontWeight: '800',
    color: Colors.ink,
  },
  orderMeta: {
    fontSize: 11.5,
    color: Colors.textSub,
    marginTop: 1,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 3,
  },
  metaSub: {
    fontSize: 11,
    color: Colors.muted,
    marginRight: 4,
  },
  payBadge: {
    backgroundColor: '#eef3f0',
    paddingHorizontal: 6,
    paddingVertical: 1.5,
    borderRadius: 5,
  },
  payBadgeText: {
    fontSize: 9.5,
    fontWeight: '800',
    color: Colors.inkSoft,
  },
  divider: {
    height: 1,
    backgroundColor: '#edf1ee',
  },
  liveFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  paidLabel: {
    fontSize: 11,
    color: Colors.muted,
    fontWeight: '600',
  },
  paidVal: {
    fontSize: 17,
    fontWeight: '900',
    color: Colors.ink,
  },
  btnRow: {
    flexDirection: 'row',
    gap: 8,
  },
  btnOutline: {
    borderWidth: 1,
    borderColor: '#d5e2d9',
    borderRadius: 10,
    paddingHorizontal: 13,
    paddingVertical: 9,
    backgroundColor: Colors.white,
  },
  btnOutlineText: {
    fontSize: 12.5,
    fontWeight: '800',
    color: Colors.ink,
  },
  btnSolidWrap: {
    borderRadius: 10,
    overflow: 'hidden',
  },
  btnSolid: {
    paddingHorizontal: 15,
    paddingVertical: 9.5,
  },
  btnSolidText: {
    fontSize: 12.5,
    fontWeight: '800',
    color: Colors.white,
  },
  // Past Orders Card
  pastCard: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e8eeea',
    padding: 14,
    gap: 11,
  },
  pastHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  deliveredBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  checkMini: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.green,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  deliveredText: {
    fontSize: 13.5,
    fontWeight: '800',
    color: Colors.ink,
  },
  pastDate: {
    fontSize: 11.5,
    color: Colors.muted,
    marginTop: 1,
  },
  pastPriceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  pastTotal: {
    fontSize: 15,
    fontWeight: '900',
    color: Colors.ink,
  },
  pastThumbsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  pastSummary: {
    fontSize: 12.5,
    fontWeight: '700',
    color: Colors.ink,
    lineHeight: 16,
  },
  pastFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  rateGroup: {
    gap: 4,
  },
  rateLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.muted,
  },
  starsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  reorderBtn: {
    borderWidth: 1.5,
    borderColor: Colors.green,
    backgroundColor: Colors.tintGreenPale,
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 10,
  },
  reorderBtnText: {
    fontSize: 13,
    fontWeight: '800',
    color: Colors.greenDark,
  },
  pressed: { opacity: 0.85 },
});
