import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import {
  BankIcon,
  ChevronRightIcon,
  DocIcon,
  HelpNavIcon,
  LogoutIcon,
  StarIcon,
  TruckIcon,
} from '@/components/bgo/Icons';
import { RiderAvatar } from '@/components/bgo/SharedUI';
import {
  PartnerBottomNav,
  PartnerColors,
  PartnerHeader,
} from '@/components/partner/PartnerUI';
import { useApp } from '@/context/AppContext';
import { usePartner } from '@/context/PartnerContext';

export default function PartnerProfileScreen() {
  const { kyc, rating, todayOrders } = usePartner();
  const { showToast } = useApp();

  const rows = [
    {
      label: 'Vehicle Details',
      sub: `${kyc.vehicleType} · ${kyc.vehicleModel} (${kyc.vehicleNumber})`,
      Icon: TruckIcon,
      onPress: () => router.push('/partner/register-vehicle'),
    },
    {
      label: 'KYC & Documents',
      sub: 'Aadhaar, PAN, License Verified',
      Icon: DocIcon,
      onPress: () => router.push('/partner/register-docs'),
    },
    {
      label: 'Bank Account',
      sub: `${kyc.bankName} · ****${kyc.accountNumber.slice(-4)}`,
      Icon: BankIcon,
      onPress: () => router.push('/partner/register-bank'),
    },
    {
      label: 'Help & Support',
      sub: '24/7 Rider Assistance',
      Icon: HelpNavIcon,
      onPress: () => router.push('/help'),
    },
  ];

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <PartnerHeader title="Partner Profile" />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.heroCard}>
          <RiderAvatar size={62} />
          <View style={styles.flex}>
            <Text style={styles.name}>{kyc.fullName}</Text>
            <Text style={styles.phone}>+91 {kyc.mobile}</Text>
            <View style={styles.ratingRow}>
              <StarIcon size={13} color="#f5a623" />
              <Text style={styles.ratingText}>
                {rating} Rating · {todayOrders} orders today
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.card}>
          {rows.map(({ label, sub, Icon, onPress }, idx) => (
            <Pressable
              key={label}
              onPress={onPress}
              style={[styles.row, idx < rows.length - 1 && styles.rowBorder]}>
              <View style={styles.rowIcon}>
                <Icon size={19} color={PartnerColors.primary} />
              </View>
              <View style={styles.flex}>
                <Text style={styles.rowLabel}>{label}</Text>
                <Text style={styles.rowSub}>{sub}</Text>
              </View>
              <ChevronRightIcon size={16} color={PartnerColors.muted} />
            </Pressable>
          ))}
        </View>

        <Pressable
          onPress={() => {
            router.replace('/choose-service');
            showToast('Switched to role selector');
          }}
          style={styles.switchBtn}>
          <Text style={styles.switchText}>Switch Role (Customer / Vendor)</Text>
        </Pressable>

        <Pressable
          onPress={() => {
            router.replace('/choose-service');
            showToast('Logged out of Partner mode');
          }}
          style={styles.logoutBtn}>
          <LogoutIcon size={18} color={PartnerColors.danger} />
          <Text style={styles.logoutText}>Log Out</Text>
        </Pressable>
      </ScrollView>

      <PartnerBottomNav />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: PartnerColors.creamBg },
  flex: { flex: 1 },
  content: { padding: 14, gap: 14, paddingBottom: 24 },
  heroCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: PartnerColors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: PartnerColors.border,
    padding: 16,
  },
  name: { fontSize: 18, fontWeight: '900', color: PartnerColors.ink },
  phone: { fontSize: 13, color: PartnerColors.muted, marginTop: 1 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 4 },
  ratingText: { fontSize: 12, fontWeight: '700', color: PartnerColors.primary },
  card: {
    backgroundColor: PartnerColors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: PartnerColors.border,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: '#edf0e9' },
  rowIcon: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: PartnerColors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowLabel: { fontSize: 14.5, fontWeight: '800', color: PartnerColors.ink },
  rowSub: { fontSize: 12, color: PartnerColors.muted, marginTop: 1 },
  switchBtn: {
    height: 48,
    borderRadius: 12,
    backgroundColor: PartnerColors.primarySoft,
    borderWidth: 1,
    borderColor: '#c5dcae',
    alignItems: 'center',
    justifyContent: 'center',
  },
  switchText: { fontSize: 14, fontWeight: '800', color: PartnerColors.primary },
  logoutBtn: {
    height: 48,
    borderRadius: 12,
    backgroundColor: '#fff5f3',
    borderWidth: 1,
    borderColor: '#f3d0c9',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  logoutText: { fontSize: 14, fontWeight: '800', color: PartnerColors.danger },
});
