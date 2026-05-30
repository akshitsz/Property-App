import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  Image,
  Dimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, fonts, textSizes, space, radius } from '../tokens';
import { Icon } from '../components';
import { PROPERTIES } from '../tokens/data';
import type { Property } from '../tokens/data';

const SCREEN_WIDTH = Dimensions.get('window').width;
const CARD_HORIZONTAL_PAD = space[4];
const CARD_WIDTH = SCREEN_WIDTH - CARD_HORIZONTAL_PAD * 2;
const IMAGE_HEIGHT = Math.round(CARD_WIDTH * 0.72);
const DETAIL_HEIGHT = Math.round(CARD_WIDTH * 0.24);

interface SavedScreenProps {
  onOpenListing: (id: string) => void;
}

function SavedCard({ property, onRemove, onPress }: {
  property: Property;
  onRemove: (id: string) => void;
  onPress: (id: string) => void;
}) {
  const priceStr = property.unit === 'Cr' ? `₹${property.price} Cr` : `₹${property.price} L`;

  return (
    <Pressable
      onPress={() => onPress(property.id)}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      {/* Image — top 3/4 */}
      <View style={styles.imageWrap}>
        <Image source={{ uri: property.photo }} style={styles.image} resizeMode="cover" />

        {/* Remove / heart button overlaid on image */}
        <Pressable
          onPress={() => onRemove(property.id)}
          style={styles.heartBtn}
          hitSlop={8}
        >
          <Icon name="heart" size={16} color={colors.inkOnDark} />
        </Pressable>
      </View>

      {/* Details — bottom 1/4 */}
      <View style={styles.detail}>
        <View style={styles.detailLeft}>
          <Text style={styles.area} numberOfLines={1}>
            {property.area} · {property.city}
          </Text>
          <Text style={styles.title} numberOfLines={1}>
            {property.title}
          </Text>
          <View style={styles.metaRow}>
            <Text style={styles.price}>{priceStr}</Text>
            <View style={styles.dot} />
            <Text style={styles.meta}>{property.bhk} BHK</Text>
            <View style={styles.dot} />
            <Text style={styles.meta}>{property.sqft.toLocaleString()} ft²</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

export function SavedScreen({ onOpenListing }: SavedScreenProps) {
  const insets = useSafeAreaInsets();
  const [saved, setSaved] = useState<string[]>(PROPERTIES.map(p => p.id));

  const savedProperties = PROPERTIES.filter(p => saved.includes(p.id));

  const handleRemove = (id: string) => {
    setSaved(prev => prev.filter(s => s !== id));
  };

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Text style={styles.eyebrow}>Your collection</Text>
        <Text style={styles.heading}>
          Saved <Text style={styles.headingItalic}>homes</Text>
        </Text>
        {savedProperties.length > 0 && (
          <Text style={styles.countText}>
            {savedProperties.length} {savedProperties.length === 1 ? 'property' : 'properties'}
          </Text>
        )}
      </View>

      {savedProperties.length === 0 ? (
        <View style={styles.empty}>
          <View style={styles.emptyIcon}>
            <Icon name="heart" size={32} color={colors.fg4} />
          </View>
          <Text style={styles.emptyTitle}>Nothing saved yet</Text>
          <Text style={styles.emptyBody}>
            Tap the heart on any listing to save it here.
          </Text>
        </View>
      ) : (
        <ScrollView
          style={styles.list}
          contentContainerStyle={[
            styles.listContent,
            { paddingBottom: 120 + insets.bottom },
          ]}
          showsVerticalScrollIndicator={false}
        >
          {savedProperties.map(p => (
            <SavedCard
              key={p.id}
              property={p}
              onRemove={handleRemove}
              onPress={onOpenListing}
            />
          ))}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg1 },

  header: {
    paddingHorizontal: space[4],
    paddingBottom: space[5],
    borderBottomWidth: 1,
    borderBottomColor: colors.fg5,
    gap: 4,
    marginTop: space[2],
  },
  eyebrow: {
    fontFamily: fonts.mono,
    fontSize: textSizes.eyebrow,
    color: colors.fg3,
    textTransform: 'uppercase',
    letterSpacing: 0.08,
    marginBottom: 2,
  },
  heading: {
    fontFamily: fonts.display,
    fontSize: textSizes.h2,
    color: colors.fg1,
    letterSpacing: -0.025 * 36,
  },
  headingItalic: {
    fontFamily: fonts.displayItalic,
  },
  countText: {
    fontFamily: fonts.mono,
    fontSize: textSizes.eyebrow,
    color: colors.fg4,
    textTransform: 'uppercase',
    letterSpacing: 0.06,
    marginTop: 4,
  },

  list: { flex: 1 },
  listContent: {
    paddingHorizontal: CARD_HORIZONTAL_PAD,
    paddingTop: space[5],
    gap: space[4],
  },

  // Card
  card: {
    width: CARD_WIDTH,
    borderRadius: radius.xl,
    overflow: 'hidden',
    backgroundColor: colors.bg0,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 12,
    elevation: 3,
  },
  cardPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },

  // Image — top 3/4
  imageWrap: {
    width: CARD_WIDTH,
    height: IMAGE_HEIGHT,
    backgroundColor: colors.bg3,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  heartBtn: {
    position: 'absolute',
    top: space[3],
    right: space[3],
    width: 36,
    height: 36,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(10,10,10,0.45)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Details — bottom 1/4
  detail: {
    height: DETAIL_HEIGHT,
    paddingHorizontal: space[4],
    paddingVertical: space[3],
    justifyContent: 'center',
    backgroundColor: colors.bg0,
    gap: 2,
  },
  detailLeft: { gap: 2 },
  area: {
    fontFamily: fonts.mono,
    fontSize: textSizes.eyebrow,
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
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 2,
  },
  price: {
    fontFamily: fonts.display,
    fontSize: textSizes.bodyS,
    color: colors.fg2,
  },
  meta: {
    fontFamily: fonts.sans,
    fontSize: textSizes.caption,
    color: colors.fg3,
  },
  dot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: colors.fg5,
  },

  // Empty state
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    paddingHorizontal: 40,
    paddingBottom: 80,
  },
  emptyIcon: {
    width: 72,
    height: 72,
    borderRadius: radius.pill,
    backgroundColor: colors.bg2,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  emptyTitle: {
    fontFamily: fonts.display,
    fontSize: textSizes.h3,
    color: colors.fg2,
    letterSpacing: -0.02 * 28,
  },
  emptyBody: {
    fontFamily: fonts.sans,
    fontSize: textSizes.body,
    color: colors.fg4,
    textAlign: 'center',
    lineHeight: textSizes.body * 1.55,
  },
});
