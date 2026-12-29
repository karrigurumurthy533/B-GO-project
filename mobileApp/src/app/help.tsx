import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import {
  CardIcon,
  ChatBubbleIcon,
  ChevronRightIcon,
  ImageIcon,
  LayersIcon,
  MailIcon,
  PhoneIcon,
} from '@/components/bgo/Icons';
import { BottomNav, HeaderBar, SearchBar } from '@/components/bgo/SharedUI';
import { useApp } from '@/context/AppContext';
import { HELP_TOPICS } from '@/data/bgo';
import { Colors, Shadows } from '@/theme/bgo';

function TopicIcon({ type }: { type: 'image' | 'layers' | 'card' }) {
  if (type === 'image') return <ImageIcon size={19} color={Colors.green} />;
  if (type === 'layers') return <LayersIcon size={19} color={Colors.green} />;
  return <CardIcon size={19} color={Colors.green} />;
}

export default function HelpScreen() {
  const { showToast } = useApp();
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return HELP_TOPICS;
    return HELP_TOPICS.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.subtitle.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <View style={styles.root}>
      <HeaderBar title="Help & Support" onBack={() => router.navigate('/home')} />

      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <LinearGradient
          colors={[Colors.tintGreen, Colors.tintGreenLight]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0.4 }}
          style={styles.banner}>
          <View style={styles.bannerIcon}>
            <ChatBubbleIcon size={24} color={Colors.green} />
          </View>
          <View style={styles.flex}>
            <Text style={styles.bannerTitle}>How can we help?</Text>
            <Text style={styles.bannerSub}>We’re here for you, every step of the way.</Text>
          </View>
        </LinearGradient>

        <SearchBar
          value={query}
          onChangeText={setQuery}
          placeholder="Search help topics..."
        />

        <Text style={styles.sectionLabel}>QUICK HELP</Text>

        <View style={styles.topicList}>
          {filtered.map((topic) => (
            <Pressable
              key={topic.id}
              onPress={() => {
                if ('route' in topic && topic.route) {
                  router.push(topic.route);
                } else if ('toast' in topic && topic.toast) {
                  showToast(topic.toast);
                }
              }}
              style={({ pressed }) => [
                styles.topicCard,
                Shadows.card,
                pressed && styles.pressed,
              ]}>
              <View style={styles.topicIconWrap}>
                <TopicIcon type={topic.icon} />
              </View>
              <View style={styles.flex}>
                <Text style={styles.topicTitle}>{topic.title}</Text>
                <Text style={styles.topicSub}>{topic.subtitle}</Text>
              </View>
              <ChevronRightIcon size={16} color={Colors.mutedLight} />
            </Pressable>
          ))}
        </View>

        <Text style={styles.sectionLabel}>CONTACT US</Text>

        <View style={styles.contactRow}>
          <Pressable
            onPress={() => showToast('Live chat support opening (demo)')}
            style={({ pressed }) => [
              styles.contactCard,
              Shadows.card,
              pressed && styles.pressed,
            ]}>
            <View style={styles.contactIcon}>
              <MailIcon size={18} color={Colors.green} />
            </View>
            <Text style={styles.contactTitle}>Chat with us</Text>
            <Text style={styles.contactSub}>Usually replies in a few minutes</Text>
          </Pressable>

          <Pressable
            onPress={() => showToast('Calling B-GO Support (demo)')}
            style={({ pressed }) => [
              styles.contactCard,
              Shadows.card,
              pressed && styles.pressed,
            ]}>
            <View style={styles.contactIcon}>
              <PhoneIcon size={18} color={Colors.green} />
            </View>
            <Text style={styles.contactTitle}>Call support</Text>
            <Text style={styles.contactSub}>9:00 AM – 9:00 PM</Text>
          </Pressable>
        </View>

        <Text style={styles.footerText}>B-GO Support · Here to help</Text>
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
    gap: 14,
  },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.borderGreen,
  },
  bannerIcon: {
    width: 50,
    height: 50,
    borderRadius: 15,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bannerTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: Colors.ink,
  },
  bannerSub: {
    fontSize: 12.5,
    color: Colors.muted,
    marginTop: 2,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '800',
    color: Colors.muted,
    letterSpacing: 0.6,
    marginTop: 2,
  },
  topicList: {
    gap: 10,
  },
  topicCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: Colors.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    padding: 14,
  },
  topicIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: Colors.tintGreen,
    alignItems: 'center',
    justifyContent: 'center',
  },
  topicTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: Colors.ink,
  },
  topicSub: {
    fontSize: 12,
    color: Colors.muted,
    marginTop: 2,
  },
  contactRow: {
    flexDirection: 'row',
    gap: 10,
  },
  contactCard: {
    flex: 1,
    backgroundColor: Colors.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    padding: 14,
    gap: 6,
  },
  contactIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: Colors.tintGreen,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
  },
  contactTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: Colors.ink,
  },
  contactSub: {
    fontSize: 11.5,
    color: Colors.muted,
    lineHeight: 16,
  },
  footerText: {
    textAlign: 'center',
    fontSize: 12,
    color: Colors.mutedLight,
    marginTop: 4,
  },
  pressed: { opacity: 0.86 },
});
