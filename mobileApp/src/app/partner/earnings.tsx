import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { ChevronRightIcon, WalletIcon } from '@/components/bgo/Icons';
import {
  PartnerBottomNav,
  PartnerBtn,
  PartnerColors,
  PartnerHeader,
} from '@/components/partner/PartnerUI';
import { useApp } from '@/context/AppContext';
import { usePartner, type EarningsPeriod } from '@/context/PartnerContext';
import { Colors } from '@/theme/bgo';

const PERIODS: EarningsPeriod[] = ['Today', 'Week', 'Month'];

export default function PartnerEarningsScreen() {
  const { earningsByPeriod, codCollected, settleCod, history } = usePartner();
  const { showToast } = useApp();
  const [period, setPeriod] = useState<EarningsPeriod>('Today');
  const [showHistory, setShowHistory] = useState(false);

  const data = earningsByPeriod[period];

  const handleSettle = () => {
    if (codCollected === 0) {
      showToast('All COD cash is already settled!');
      return;
    }
    const amt = codCollected;
    settleCod();
    showToast(`₹${amt} COD settled successfully (demo)`);
  };

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <PartnerHeader title="My Earnings" />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Period Tabs */}
        <View style={styles.tabsRow}>
          {PERIODS.map((p) => {
            const active = period === p;
            return (
              <Pressable
                key={p}
                onPress={() => setPeriod(p)}
                style={[styles.tabPill, active && styles.tabPillActive]}>
                <Text style={[styles.tabText, active && styles.tabTextActive]}>{p}</Text>
              </Pressable>
            );
          })}
        </View>

        {/* Big Green Earnings Card */}
        <LinearGradient
          colors={[Colors.greenStart, Colors.heroHeaderStart]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.heroCard}>
          <View>
            <Text style={styles.heroLabel}>{period}’s Earnings</Text>
            <Text style={styles.heroVal}>₹{data.earnings}</Text>
          </View>
          <Text style={styles.trendArrow}>↗</Text>
        </LinearGradient>

        {/* Stats Rows */}
        <View style={styles.statsCard}>
          <View style={[styles.statRow, styles.rowBorder]}>
            <Text style={styles.statLabel}>Completed Orders</Text>
            <Text style={styles.statVal}>{data.orders}</Text>
          </View>
          <View style={[styles.statRow, styles.rowBorder]}>
            <Text style={styles.statLabel}>Distance Covered</Text>
            <Text style={styles.statVal}>{data.distance} km</Text>
          </View>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>COD Collected</Text>
            <Text style={styles.statVal}>₹{data.cod}</Text>
          </View>
        </View>

        {/* Settle COD Button */}
        <PartnerBtn
          label={codCollected > 0 ? `Settle COD (₹${codCollected})` : 'COD Settled ✓'}
          onPress={handleSettle}
          icon={<WalletIcon size={18} color="#fff" />}
        />

        {/* Earning History Toggle */}
        <Pressable
          onPress={() => setShowHistory((v) => !v)}
          style={styles.historyHeader}>
          <Text style={styles.historyTitle}>Earning History</Text>
          <ChevronRightIcon size={18} color={PartnerColors.muted} />
        </Pressable>

        {showHistory ? (
          <View style={styles.historyCard}>
            {history.map((item, idx) => (
              <View
                key={`${item.id}-${idx}`}
                style={[styles.histRow, idx < history.length - 1 && styles.rowBorder]}>
                <View style={styles.flex}>
                  <Text style={styles.histId}>{item.id}</Text>
                  <Text style={styles.histMeta}>
                    {item.date} · {item.distance}
                  </Text>
                </View>
                <Text style={styles.histEarn}>+₹{item.earning}</Text>
              </View>
            ))}
          </View>
        ) : null}
      </ScrollView>

      <PartnerBottomNav />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: PartnerColors.creamBg },
  flex: { flex: 1 },
  content: { padding: 14, gap: 14, paddingBottom: 24 },
  tabsRow: { flexDirection: 'row', gap: 8 },
  tabPill: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: 999,
    backgroundColor: '#e8ebe2',
    alignItems: 'center',
  },
  tabPillActive: { backgroundColor: PartnerColors.primary },
  tabText: { fontSize: 13.5, fontWeight: '700', color: PartnerColors.muted },
  tabTextActive: { color: '#ffffff', fontWeight: '800' },
  heroCard: {
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  heroLabel: { fontSize: 13.5, color: 'rgba(255,255,255,0.82)', fontWeight: '600' },
  heroVal: { fontSize: 34, fontWeight: '900', color: '#ffffff', marginTop: 2 },
  trendArrow: { fontSize: 38, color: '#9ee86f', fontWeight: '800' },
  statsCard: {
    backgroundColor: PartnerColors.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: PartnerColors.border,
    paddingHorizontal: 16,
  },
  statRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 15 },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: '#edf0e9' },
  statLabel: { fontSize: 14.5, fontWeight: '600', color: PartnerColors.ink },
  statVal: { fontSize: 15, fontWeight: '900', color: PartnerColors.ink },
  historyHeader: {
    backgroundColor: PartnerColors.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: PartnerColors.border,
    paddingHorizontal: 16,
    paddingVertical: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  historyTitle: { fontSize: 15, fontWeight: '800', color: PartnerColors.ink },
  historyCard: {
    backgroundColor: PartnerColors.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: PartnerColors.border,
    paddingHorizontal: 16,
  },
  histRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 13 },
  histId: { fontSize: 14, fontWeight: '800', color: PartnerColors.ink },
  histMeta: { fontSize: 12, color: PartnerColors.muted, marginTop: 2 },
  histEarn: { fontSize: 15, fontWeight: '900', color: PartnerColors.primary },
});
