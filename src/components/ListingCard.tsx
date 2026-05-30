import React from 'react';
import {
  View,
  Text,
  Pressable,
  Image,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { colors, fonts, textSizes, radius, shadows, space } from '../tokens';
import { Badge } from './Badge';
import { Price } from './Price';
import { Icon } from './Icon';
import type { Property } from '../tokens/data';

const CARD_WIDTH = Dimensions.get('window').width - space[4] * 2;

interface ListingCardProps {
  property: Property;
  onPress: (id: string) => void;
  compact?: boolean;
}

export function ListingCard({ property, onPress, compact = false }: ListingCardProps) {
  if (compact) {
    return (
      <Pressable
        onPress={() => onPress(property.id)}
        style={({ pressed }) => [styles.compactCard, pressed && styles.pressed]}
      >
        <Image
          source={{ uri: property.photo }}
          style={styles.compactPhoto}
          resizeMode="cover"
        />
        <View style={styles.compactBody}>
          <View>
            <Text style={styles.areaLabel} numberOfLines={1}>
              {property.area}
            </Text>
            <Text style={styles.compactTitle} numberOfLines={2}>
              {property.title}
            </Text>
          </View>
          <View style={styles.compactFooter}>
            <Price value={property.price} unit={property.unit} size={18} />
            <Text style={styles.metaText}>{property.bhk} BHK</Text>
          </View>
        </View>
      </Pressable>
    );
  }

  return (
    <Pressable
      onPress={() => onPress(property.id)}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      {/* Photo */}
      <View style={styles.photoContainer}>
        <Image
          source={{ uri: property.photo }}
          style={styles.photo}
          resizeMode="cover"
        />
        {/* Gradient overlay */}
        <View style={styles.photoGradient} />
        {/* Top badges */}
        <View style={styles.topBadges}>
          {property.tags.includes('hot') && (
            <Badge tone="onPhoto" pulse>Hot</Badge>
          )}
          {property.tags.includes('new') && (
            <Badge tone="onPhoto">New</Badge>
          )}
          {property.tags.includes('premium') && (
            <Badge tone="onPhoto">Premium</Badge>
          )}
        </View>
        {/* Heart icon */}
        <Pressable style={styles.heartBtn} hitSlop={8}>
          <Icon name="heart" size={18} color="#FFFFFF" />
        </Pressable>
      </View>

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.areaLabel}>
          {property.area} · {property.city}
        </Text>
        <Text style={styles.title} numberOfLines={2}>
          {property.title}
        </Text>
        <View style={styles.footer}>
          <Price value={property.price} unit={property.unit} size={28} />
          <Text style={styles.metaText}>
            {property.bhk} BHK · {property.sqft.toLocaleString()} ft²
          </Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    backgroundColor: colors.bg0,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    overflow: 'hidden',
    ...shadows.md,
  },
  pressed: {
    transform: [{ scale: 0.97 }],
  },
  photoContainer: {
    height: 220,
    position: 'relative',
  },
  photo: {
    width: '100%',
    height: '100%',
  },
  photoGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'transparent',
  },
  topBadges: {
    position: 'absolute',
    top: 12,
    left: 12,
    flexDirection: 'row',
    gap: 6,
  },
  heartBtn: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 34,
    height: 34,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(10,10,10,0.45)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    padding: space[4],
    gap: 6,
  },
  areaLabel: {
    fontFamily: fonts.mono,
    fontSize: textSizes.eyebrow,
    color: colors.fg3,
    letterSpacing: 0.1,
    textTransform: 'uppercase',
  },
  title: {
    fontFamily: fonts.display,
    fontSize: 26,
    color: colors.fg1,
    letterSpacing: -0.02 * 26,
    lineHeight: 26 * 1.05,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginTop: 4,
  },
  metaText: {
    fontFamily: fonts.sans,
    fontSize: textSizes.caption,
    color: colors.fg3,
  },
  // Compact variant
  compactCard: {
    flexDirection: 'row',
    backgroundColor: colors.bg0,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    overflow: 'hidden',
    padding: 12,
    gap: 12,
    ...shadows.sm,
  },
  compactPhoto: {
    width: 80,
    height: 80,
    borderRadius: 12,
  },
  compactBody: {
    flex: 1,
    justifyContent: 'space-between',
  },
  compactTitle: {
    fontFamily: fonts.display,
    fontSize: textSizes.h4,
    color: colors.fg1,
    letterSpacing: -0.01 * 22,
    lineHeight: 22 * 1.1,
  },
  compactFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
});
