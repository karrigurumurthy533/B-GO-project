import { router } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { HeaderBar, SearchBar, ZoomedImage } from '@/components/bgo/SharedUI';
import { useApp } from '@/context/AppContext';
import { CATEGORIES } from '@/data/bgo';
import { Colors, Shadows } from '@/theme/bgo';

export default function CategoriesScreen() {
  const { setActiveCategory } = useApp();
  const [query, setQuery] = useState('');
  const insets = useSafeAreaInsets();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CATEGORIES;
    return CATEGORIES.filter(
      (c) => c.label.toLowerCase().includes(q) || c.shortLabel.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <View style={styles.root}>
      <HeaderBar title="Categories" onBack={() => router.back()} />
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingBottom: Math.max(insets.bottom, 16) + 20 },
        ]}
        showsVerticalScrollIndicator={false}>
        <SearchBar
          value={query}
          onChangeText={setQuery}
          placeholder="Search categories..."
        />

        <View style={styles.grid}>
          {filtered.map((cat) => (
            <Pressable
              key={cat.id}
              onPress={() => {
                setActiveCategory(cat.label);
                router.push('/products');
              }}
              style={({ pressed }) => [
                styles.tile,
                Shadows.card,
                pressed && styles.pressed,
              ]}>
              <ZoomedImage source={cat.image} size={62} zoom={4.1} radius={12} />
              <Text style={styles.tileLabel}>{cat.label}</Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.canvas,
  },
  content: {
    paddingHorizontal: 14,
    paddingTop: 12,
    gap: 14,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 12,
  },
  tile: {
    width: '48.2%',
    minHeight: 126,
    borderRadius: 15,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 8,
    gap: 10,
  },
  tileLabel: {
    fontSize: 13.5,
    fontWeight: '800',
    color: Colors.ink,
    textAlign: 'center',
  },
  pressed: {
    opacity: 0.88,
  },
});
