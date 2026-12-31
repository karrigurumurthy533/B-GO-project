import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CheckIcon, DocIcon } from '@/components/bgo/Icons';
import {
  PartnerBtn,
  PartnerColors,
  PartnerHeader,
  PartnerProgressBar,
} from '@/components/partner/PartnerUI';
import { useApp } from '@/context/AppContext';
import { usePartner } from '@/context/PartnerContext';

export default function PartnerRegisterDocsScreen() {
  const { kyc, updateKyc } = usePartner();
  const { showToast } = useApp();
  const insets = useSafeAreaInsets();

  const docs = [
    { key: 'aadhaarUploaded' as const, title: 'Aadhaar Card*', sub: 'Front & Back', done: kyc.aadhaarUploaded },
    { key: 'panUploaded' as const, title: 'PAN Card*', sub: 'Front Side', done: kyc.panUploaded },
    { key: 'dlUploaded' as const, title: 'Driving License*', sub: 'Front & Back', done: kyc.dlUploaded },
  ];

  const handleToggle = (key: 'aadhaarUploaded' | 'panUploaded' | 'dlUploaded', title: string) => {
    updateKyc({ [key]: true });
    showToast(`${title.replace('*', '')} verified (demo)`);
  };

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <PartnerHeader title="Step 2 of 4" dark={false} />
      <View style={styles.progPad}>
        <PartnerProgressBar step={2} />
      </View>

      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: Math.max(insets.bottom, 16) + 24 }]}>
        <Text style={styles.title}>Identity Verification</Text>
        <Text style={styles.sub}>Upload clear photos of your documents</Text>

        <View style={styles.list}>
          {docs.map((doc) => (
            <Pressable
              key={doc.key}
              onPress={() => handleToggle(doc.key, doc.title)}
              style={styles.docCard}>
              <View style={styles.docIcon}>
                <DocIcon size={20} color={PartnerColors.primary} />
              </View>
              <View style={styles.flex}>
                <Text style={styles.docTitle}>{doc.title}</Text>
                <Text style={styles.docSub}>{doc.sub}</Text>
              </View>
              <View style={[styles.checkCircle, doc.done && styles.checkDone]}>
                {doc.done ? <CheckIcon size={13} color="#fff" strokeWidth={3} /> : null}
              </View>
            </Pressable>
          ))}
        </View>

        <View style={styles.secureBox}>
          <CheckIcon size={18} color={PartnerColors.primary} strokeWidth={2.4} />
          <Text style={styles.secureText}>
            Your documents are encrypted and kept 100% secure.
          </Text>
        </View>

        <View style={styles.ctaWrap}>
          <PartnerBtn
            label="Continue"
            onPress={() => router.push('/partner/register-vehicle')}
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#ffffff' },
  flex: { flex: 1 },
  progPad: { paddingHorizontal: 20, paddingTop: 10 },
  content: { flexGrow: 1, paddingHorizontal: 20, paddingTop: 18, gap: 14 },
  title: { fontSize: 22, fontWeight: '900', color: PartnerColors.ink, textAlign: 'center' },
  sub: { fontSize: 13.5, color: PartnerColors.muted, textAlign: 'center', marginTop: -8, marginBottom: 8 },
  list: { gap: 12 },
  docCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 15,
    borderRadius: 14,
    borderWidth: 1.2,
    borderColor: '#dde2d7',
    backgroundColor: '#fcfcfa',
  },
  docIcon: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: PartnerColors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  docTitle: { fontSize: 15, fontWeight: '800', color: PartnerColors.ink },
  docSub: { fontSize: 12.5, color: PartnerColors.muted, marginTop: 2 },
  checkCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 1.5,
    borderColor: '#c7cfc1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkDone: { backgroundColor: PartnerColors.primary, borderColor: PartnerColors.primary },
  secureBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#f5f9f2',
    borderWidth: 1,
    borderColor: '#dbe7d3',
    padding: 14,
    borderRadius: 12,
    marginTop: 6,
  },
  secureText: { flex: 1, fontSize: 12.5, fontWeight: '600', color: '#394c31' },
  ctaWrap: { marginTop: 'auto', paddingTop: 20 },
});
