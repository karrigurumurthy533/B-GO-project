import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { CheckIcon, DocIcon } from '@/components/bgo/Icons';
import { PartnerColors } from '@/components/partner/PartnerUI';

const CHECKS = [
  'Personal Details',
  'Documents Verification',
  'Vehicle Details',
  'Bank Account Verification',
];

export default function PartnerVerifyingScreen() {
  const [doneCount, setDoneCount] = useState(2);

  useEffect(() => {
    const t1 = setTimeout(() => setDoneCount(3), 900);
    const t2 = setTimeout(() => setDoneCount(4), 1800);
    const t3 = setTimeout(() => router.replace('/partner/register-success'), 2600);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />

      <View style={styles.ringOuter}>
        <View style={styles.ringInner}>
          <DocIcon size={44} color={PartnerColors.primary} />
          <View style={styles.miniCheck}>
            <CheckIcon size={14} color="#fff" strokeWidth={3} />
          </View>
        </View>
      </View>

      <Text style={styles.title}>Verifying Your Details</Text>
      <Text style={styles.sub}>
        We are checking your documents and bank details. This usually takes a few seconds.
      </Text>

      <View style={styles.card}>
        {CHECKS.map((label, idx) => {
          const done = idx < doneCount;
          const active = idx === doneCount;
          return (
            <View
              key={label}
              style={[styles.row, idx < CHECKS.length - 1 && styles.rowBorder]}>
              <View style={[styles.dot, done && styles.dotDone]}>
                {done ? (
                  <CheckIcon size={11} color="#fff" strokeWidth={3.2} />
                ) : active ? (
                  <ActivityIndicator size="small" color={PartnerColors.primary} />
                ) : null}
              </View>
              <Text style={styles.rowLabel}>{label}</Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    gap: 14,
  },
  ringOuter: {
    width: 142,
    height: 142,
    borderRadius: 71,
    borderWidth: 6,
    borderColor: '#98c181',
    borderTopColor: PartnerColors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  ringInner: {
    width: 108,
    height: 108,
    borderRadius: 54,
    backgroundColor: PartnerColors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  miniCheck: {
    position: 'absolute',
    right: 22,
    bottom: 24,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: PartnerColors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { fontSize: 23, fontWeight: '900', color: PartnerColors.ink, textAlign: 'center' },
  sub: { fontSize: 13.5, color: PartnerColors.muted, textAlign: 'center', lineHeight: 19, maxWidth: 280 },
  card: {
    width: '100%',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#e4e8de',
    backgroundColor: '#fcfcfa',
    marginTop: 10,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 13,
  },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: '#eceee8' },
  dot: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: '#cbd2c5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dotDone: { backgroundColor: PartnerColors.primary, borderColor: PartnerColors.primary },
  rowLabel: { fontSize: 14, fontWeight: '700', color: PartnerColors.ink },
});
