import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  TextInput,
  Image,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, fonts, textSizes, space, radius, shadows } from '../tokens';
import { Icon } from '../components';
import { PROPERTIES } from '../tokens/data';
import type { Property } from '../tokens/data';

interface SearchScreenProps {
  onOpenListing: (id: string) => void;
}

const PRICE_FILTERS = ['Any', '< 1 Cr', '1–2 Cr', '2–4 Cr', '4 Cr+'];
const BHK_FILTERS = ['Any', '1 BHK', '2 BHK', '3 BHK', '4+ BHK'];

function ResultCard({ property, onPress }: { property: Property; onPress: (id: string) => void }) {
  const priceStr = property.unit === 'Cr' ? `₹${property.price} Cr` : `₹${property.price} L`;
  return (
    <Pressable
      onPress={() => onPress(property.id)}
      style={({ pressed }) => [resStyles.card, pressed && resStyles.pressed]}
    >
      <Image source={{ uri: property.photo }} style={resStyles.photo} resizeMode="cover" />
      <View style={resStyles.body}>
        <Text style={resStyles.area} numberOfLines={1}>
          {property.area} · {property.city}
        </Text>
        <Text style={resStyles.title} numberOfLines={2}>
          {property.title}
        </Text>
        <View style={resStyles.meta}>
          <Text style={resStyles.price}>{priceStr}</Text>
          <View style={resStyles.dot} />
          <Text style={resStyles.metaText}>{property.bhk} BHK · {property.sqft.toLocaleString()} ft²</Text>
        </View>
      </View>
      <Icon name="chevron-right" size={16} color={colors.fg4} />
    </Pressable>
  );
}

const resStyles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.fg5,
  },
  pressed: { opacity: 0.75 },
  photo: {
    width: 72,
    height: 72,
    borderRadius: radius.md,
    backgroundColor: colors.bg3,
    flexShrink: 0,
  },
  body: { flex: 1, gap: 3 },
  area: {
    fontFamily: fonts.mono,
    fontSize: textSizes.label,
    color: colors.fg4,
    textTransform: 'uppercase',
    letterSpacing: 0.06,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: textSizes.h4,
    color: colors.fg1,
    letterSpacing: -0.01 * 22,
    lineHeight: 22 * 1.1,
  },
  meta: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 2 },
  price: {
    fontFamily: fonts.display,
    fontSize: textSizes.bodyS,
    color: colors.fg2,
  },
  metaText: {
    fontFamily: fonts.sans,
    fontSize: textSizes.caption,
    color: colors.fg3,
  },
  dot: { width: 3, height: 3, borderRadius: 1.5, backgroundColor: colors.fg5 },
});

export function SearchScreen({ onOpenListing }: SearchScreenProps) {
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');
  const [activePrice, setActivePrice] = useState('Any');
  const [activeBhk, setActiveBhk] = useState('Any');

  const filtered = PROPERTIES.filter(p => {
    const q = query.toLowerCase();
    const matchText = !q || p.title.toLowerCase().includes(q) || p.area.toLowerCase().includes(q);
    return matchText;
  });

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      {/* Search header */}
      <View style={styles.header}>
        <Text style={styles.eyebrow}>Mumbai · all listings</Text>
        <Text style={styles.heading}>Search</Text>

        <View style={styles.searchBar}>
          <Icon name="search" size={20} color={colors.fg3} />
          <TextInput
            style={styles.input}
            placeholder="Area, project or landmark…"
            placeholderTextColor={colors.fg4}
            value={query}
            onChangeText={setQuery}
            autoCorrect={false}
          />
          {query.length > 0 && (
            <Pressable onPress={() => setQuery('')} hitSlop={8}>
              <Icon name="x" size={18} color={colors.fg3} />
            </Pressable>
          )}
        </View>
      </View>

      {/* Filters */}
      <View style={styles.filtersBlock}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterRow}
        >
          <Text style={styles.filterLabel}>Price</Text>
          {PRICE_FILTERS.map(f => (
            <Pressable
              key={f}
              onPress={() => setActivePrice(f)}
              style={[styles.filterChip, activePrice === f && styles.filterChipActive]}
            >
              <Text style={[styles.filterChipText, activePrice === f && styles.filterChipTextActive]}>
                {f}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={[styles.filterRow, { marginTop: 0 }]}
        >
          <Text style={styles.filterLabel}>BHK</Text>
          {BHK_FILTERS.map(f => (
            <Pressable
              key={f}
              onPress={() => setActiveBhk(f)}
              style={[styles.filterChip, activeBhk === f && styles.filterChipActive]}
            >
              <Text style={[styles.filterChipText, activeBhk === f && styles.filterChipTextActive]}>
                {f}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      {/* Results count */}
      <View style={styles.resultsMeta}>
        <Text style={styles.resultsCount}>
          {filtered.length} {filtered.length === 1 ? 'property' : 'properties'}
        </Text>
        <Pressable style={styles.sortBtn}>
          <Icon name="arrows-up-down" size={14} color={colors.fg2} />
          <Text style={styles.sortText}>Sort</Text>
        </Pressable>
      </View>

      {/* Results */}
      <ScrollView
        style={styles.results}
        contentContainerStyle={[styles.resultsList, { paddingBottom: 120 + insets.bottom }]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {filtered.length === 0 ? (
          <View style={styles.empty}>
            <Icon name="search" size={40} color={colors.fg5} />
            <Text style={styles.emptyTitle}>No results</Text>
            <Text style={styles.emptyBody}>Try a different area or landmark.</Text>
          </View>
        ) : (
          filtered.map(p => (
            <ResultCard key={p.id} property={p} onPress={onOpenListing} />
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg1 },

  header: {
    paddingHorizontal: space[4],
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.fg5,
  },
  eyebrow: {
    fontFamily: fonts.mono,
    fontSize: textSizes.eyebrow,
    color: colors.fg3,
    textTransform: 'uppercase',
    letterSpacing: 0.08,
    marginBottom: 4,
    marginTop: 8,
  },
  heading: {
    fontFamily: fonts.display,
    fontSize: textSizes.h2,
    color: colors.fg1,
    letterSpacing: -0.025 * 36,
    marginBottom: 14,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.bg0,
    borderWidth: 1,
    borderColor: colors.fg5,
    borderRadius: radius.pill,
    paddingHorizontal: 16,
    paddingVertical: 12,
    ...shadows.sm,
  },
  input: {
    flex: 1,
    fontFamily: fonts.sans,
    fontSize: textSizes.body,
    color: colors.fg1,
    padding: 0,
  },

  filtersBlock: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.fg5,
    gap: 8,
  },
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: space[4],
  },
  filterLabel: {
    fontFamily: fonts.mono,
    fontSize: textSizes.label,
    color: colors.fg4,
    textTransform: 'uppercase',
    letterSpacing: 0.06,
    marginRight: 4,
  },
  filterChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radius.pill,
    backgroundColor: colors.bg2,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  filterChipActive: {
    backgroundColor: colors.ink,
    borderColor: colors.ink,
  },
  filterChipText: {
    fontFamily: fonts.sansMedium,
    fontSize: textSizes.caption,
    color: colors.fg2,
  },
  filterChipTextActive: {
    color: '#FFFFFF',
  },

  resultsMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: space[4],
    paddingVertical: 12,
  },
  resultsCount: {
    fontFamily: fonts.mono,
    fontSize: textSizes.eyebrow,
    color: colors.fg3,
    textTransform: 'uppercase',
    letterSpacing: 0.06,
  },
  sortBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radius.pill,
    backgroundColor: colors.bg2,
  },
  sortText: {
    fontFamily: fonts.sansMedium,
    fontSize: textSizes.caption,
    color: colors.fg2,
  },

  results: { flex: 1 },
  resultsList: {
    paddingHorizontal: space[4],
  },
  empty: {
    alignItems: 'center',
    paddingTop: 64,
    gap: 12,
  },
  emptyTitle: {
    fontFamily: fonts.display,
    fontSize: textSizes.h3,
    color: colors.fg3,
    letterSpacing: -0.02 * 28,
  },
  emptyBody: {
    fontFamily: fonts.sans,
    fontSize: textSizes.body,
    color: colors.fg4,
  },
});
