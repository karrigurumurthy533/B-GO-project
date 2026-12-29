import { router } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CheckIcon, PercentIcon, PinOutlineIcon } from '@/components/bgo/Icons';
import { HeaderBar } from '@/components/bgo/SharedUI';
import { NOTIFICATIONS } from '@/data/bgo';
import { Colors, Shadows } from '@/theme/bgo';

function NotifIcon({ type }: { type: 'pin' | 'percent' | 'check' }) {
  if (type === 'pin') return <PinOutlineIcon size={19} color={Colors.green} />;
  if (type === 'percent') return <PercentIcon size={18} color={Colors.green} />;
  return <CheckIcon size={19} color={Colors.green} strokeWidth={2.6} />;
}

export default function NotificationsScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.root}>
      <HeaderBar title="Notifications" onBack={() => router.back()} />

      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingBottom: Math.max(insets.bottom, 16) + 20 },
        ]}
        showsVerticalScrollIndicator={false}>
        {NOTIFICATIONS.map((item) => (
          <View key={item.id} style={[styles.card, Shadows.card]}>
            <View style={styles.iconWrap}>
              <NotifIcon type={item.type} />
            </View>
            <View style={styles.body}>
              <View style={styles.titleRow}>
                <Text style={styles.title} numberOfLines={1}>
                  {item.title}
                </Text>
                {item.unread ? <View style={styles.unreadDot} /> : null}
              </View>
              <Text style={styles.desc}>{item.body}</Text>
              <Text style={styles.time}>{item.time}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.canvas },
  content: {
    paddingHorizontal: 14,
    paddingTop: 14,
    gap: 12,
  },
  card: {
    flexDirection: 'row',
    gap: 12,
    backgroundColor: Colors.white,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    padding: 14,
  },
  iconWrap: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: Colors.tintGreen,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    flex: 1,
    gap: 4,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  title: {
    flex: 1,
    fontSize: 14,
    fontWeight: '800',
    color: Colors.greenDark,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.greenBright,
  },
  desc: {
    fontSize: 12.5,
    color: Colors.textSub,
    lineHeight: 17.5,
  },
  time: {
    fontSize: 11,
    color: Colors.mutedLight,
    marginTop: 2,
  },
});
