import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  TextInput,
  Image,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, fonts, textSizes, space, radius, shadows } from '../tokens';
import { FilterChip, ListingCard, Icon } from '../components';
import { PROPERTIES } from '../tokens/data';
import type { Property } from '../tokens/data';

type BuyRentTab = 'buy' | 'rent' | 'pg' | 'plot';

interface NearYouCardProps {
  property: Property;
  onPress: (id: string) => void;
}

// Styles must be declared before the component so the reference is always
// resolved when NearYouCard renders (avoids temporal dead zone on Hermes).
const nyStyles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: colors.bg0,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    padding: 12,
    ...shadows.sm,
  },
  cardPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
  imageWrap: {
    width: 100,
    height: 78,
    borderRadius: radius.md,
    overflow: 'hidden',
    backgroundColor: colors.bg3,
    flexShrink: 0,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  body: {
    flex: 1,
    flexDirection: 'column',
    gap: 4,
  },
  area: {
    fontFamily: fonts.mono,
    fontSize: textSizes.label,
    color: colors.fg4,
    textTransform: 'uppercase',
    letterSpacing: 0.08,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: 18,
    color: colors.fg1,
    letterSpacing: -0.01 * 18,
    lineHeight: 18 * 1.15,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
  },
  price: {
    fontFamily: fonts.display,
    fontSize: textSizes.body,
    color: colors.fg1,
    letterSpacing: -0.01 * 16,
  },
  bhk: {
    fontFamily: fonts.mono,
    fontSize: textSizes.label,
    color: colors.fg3,
    textTransform: 'uppercase',
    letterSpacing: 0.06,
  },
});

function NearYouCard({ property, onPress }: NearYouCardProps) {
  const priceStr = property.unit === 'Cr'
    ? `₹${property.price} Cr`
    : `₹${property.price} L`;

  return (
    <Pressable
      onPress={() => onPress(property.id)}
      style={({ pressed }) => pressed ? nyStyles.cardPressed : undefined}
    >
      <View style={nyStyles.card}>
        <View style={nyStyles.imageWrap}>
          <Image source={{ uri: property.photo }} style={nyStyles.image} resizeMode="cover" />
        </View>
        <View style={nyStyles.body}>
          <Text style={nyStyles.area} numberOfLines={1}>
            {property.area.toUpperCase()}
          </Text>
          <Text style={nyStyles.title} numberOfLines={1}>
            {property.title}
          </Text>
          <View style={nyStyles.footer}>
            <Text style={nyStyles.price}>{priceStr}</Text>
            <Text style={nyStyles.bhk}>{property.bhk} BHK</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

interface HomeScreenProps {
  onOpenListing: (id: string) => void;
  onShowSearch: () => void;
}

export function HomeScreen({ onOpenListing, onShowSearch }: HomeScreenProps) {
  const [tab, setTab] = useState<BuyRentTab>('buy');
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={[
        styles.content,
        { paddingTop: insets.top + space[4], paddingBottom: 120 + insets.bottom },
      ]}
      showsVerticalScrollIndicator={false}
    >
      {/* ── Header ─────────────────────────────────────────── */}
      <View style={styles.headerSection}>
        <Text style={styles.eyebrow}>Mumbai · for you</Text>
        <Text style={styles.greeting}>
          Find your{' '}
          <Text style={styles.greetingItalic}>place</Text>
        </Text>
      </View>

      {/* ── Search bar ─────────────────────────────────────── */}
      <View style={styles.searchBar}>
        <Icon name="search" size={20} color={colors.fg2} />
        <TextInput
          style={styles.searchInput}
          placeholder="Where do you want to live?"
          placeholderTextColor={colors.fg4}
          editable={false}
          pointerEvents="none"
        />
        <Icon name="sliders" size={20} color={colors.fg2} />
      </View>

      {/* ── Filter chips ───────────────────────────────────── */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.chipsScroll}
        contentContainerStyle={styles.chipsRow}
      >
        {(['buy', 'rent', 'pg', 'plot'] as BuyRentTab[]).map(t => (
          <FilterChip
            key={t}
            active={tab === t}
            onPress={() => setTab(t)}
          >
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </FilterChip>
        ))}
      </ScrollView>

      {/* ── Section: Featured ──────────────────────────────── */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Featured today</Text>
        <Pressable onPress={onShowSearch}>
          <Text style={styles.seeAll}>See all</Text>
        </Pressable>
      </View>

      {/* Horizontal scroll of featured cards */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.featuredScroll}
        contentContainerStyle={styles.featuredRow}
        decelerationRate="fast"
        snapToInterval={316}
        snapToAlignment="start"
      >
        {PROPERTIES.slice(0, 4).map(p => (
          <View key={p.id} style={styles.featuredCardWrapper}>
            <ListingCard property={p} onPress={onOpenListing} />
          </View>
        ))}
      </ScrollView>

      {/* ── Insight strip ──────────────────────────────────── */}
      <View style={styles.insightStrip}>
        <View style={styles.insightIcon}>
          <Icon name="sparkle" size={20} color={colors.ink} />
        </View>
        <View style={styles.insightBody}>
          <Text style={styles.insightEyebrow}>Market insight</Text>
          <Text style={styles.insightText}>
            Bandra West <Text style={styles.insightItalic}>up 4.2%</Text> this quarter.
          </Text>
        </View>
        <Icon name="chevron-right" size={18} color="rgba(255,255,255,0.5)" />
      </View>

      {/* ── Section: Near you ──────────────────────────────── */}
      <View style={[styles.sectionHeader, { marginTop: space[6] }]}>
        <Text style={styles.sectionTitle}>Near you</Text>
        <Pressable onPress={onShowSearch}>
          <Text style={styles.seeAll}>See all</Text>
        </Pressable>
      </View>

      <View style={styles.nearList}>
        {PROPERTIES.slice(3, 6).map(p => (
          <NearYouCard
            key={p.id}
            property={p}
            onPress={onOpenListing}
          />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg1,
  },
  content: {
    paddingHorizontal: space[4],
  },

  // Header
  headerSection: {
    marginBottom: space[5],
  },
  eyebrow: {
    fontFamily: fonts.mono,
    fontSize: textSizes.eyebrow,
    color: colors.fg3,
    letterSpacing: 0.08,
    textTransform: 'uppercase',
    marginBottom: 6,
  },
  greeting: {
    fontFamily: fonts.display,
    fontSize: 42,
    color: colors.fg1,
    letterSpacing: -0.025 * 42,
    lineHeight: 42 * 1.05,
  },
  greetingItalic: {
    fontFamily: fonts.displayItalic,
  },

  // Search
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.bg0,
    borderWidth: 1,
    borderColor: colors.fg5,
    borderRadius: radius.pill,
    paddingHorizontal: 18,
    paddingVertical: 13,
    marginBottom: space[4],
    ...shadows.sm,
  },
  searchInput: {
    flex: 1,
    fontFamily: fonts.sans,
    fontSize: textSizes.body,
    color: colors.fg1,
    padding: 0,
  },

  // Chips
  chipsScroll: {
    marginBottom: space[5],
    marginHorizontal: -space[4],
  },
  chipsRow: {
    flexDirection: 'row',
    gap: space[2],
    paddingHorizontal: space[4],
  },

  // Section headers
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: 14,
  },
  sectionTitle: {
    fontFamily: fonts.display,
    fontSize: textSizes.h3,
    color: colors.fg1,
    letterSpacing: -0.02 * 28,
  },
  seeAll: {
    fontFamily: fonts.sansMedium,
    fontSize: textSizes.bodyS,
    color: colors.fg1,
    borderBottomWidth: 1,
    borderBottomColor: colors.fg1,
    paddingBottom: 1,
  },

  // Featured horizontal scroll
  featuredScroll: {
    marginHorizontal: -space[4],
    marginBottom: space[5],
  },
  featuredRow: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: space[4],
  },
  featuredCardWrapper: {
    width: 300,
  },

  // Insight strip
  insightStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: colors.ink,
    borderRadius: radius.md,
    padding: 16,
  },
  insightIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  insightBody: {
    flex: 1,
  },
  insightEyebrow: {
    fontFamily: fonts.mono,
    fontSize: textSizes.label,
    color: 'rgba(255,255,255,0.55)',
    letterSpacing: 0.08,
    textTransform: 'uppercase',
  },
  insightText: {
    fontFamily: fonts.display,
    fontSize: textSizes.body,
    color: '#FFFFFF',
    lineHeight: textSizes.body * 1.25,
    marginTop: 2,
  },
  insightItalic: {
    fontFamily: fonts.displayItalic,
  },

  nearList: {
    gap: 10,
  },
});
