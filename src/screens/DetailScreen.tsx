import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  Image,
  StyleSheet,
  Dimensions,
  Platform,
  Linking,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, fonts, textSizes, space, radius, shadows } from '../tokens';
import { Icon, Badge, Price } from '../components';
import { PROPERTIES } from '../tokens/data';

const { width: SCREEN_W } = Dimensions.get('window');

interface DetailScreenProps {
  propertyId: string;
  onBack: () => void;
  onChat?: () => void;
  onScheduleVisit?: (id: string) => void;
}

export function DetailScreen({ propertyId, onBack, onChat, onScheduleVisit }: DetailScreenProps) {
  const insets = useSafeAreaInsets();
  const property = PROPERTIES.find(p => p.id === propertyId) ?? PROPERTIES[0];
  const [saved, setSaved] = useState(false);

  return (
    <View style={styles.root}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={{ paddingBottom: 120 + insets.bottom }}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero photo */}
        <View style={styles.heroContainer}>
          <Image
            source={{ uri: property.photo }}
            style={styles.hero}
            resizeMode="cover"
          />
          {/* Gradient overlay at bottom */}
          <View style={styles.heroOverlay} />
          {/* Back button */}
          <Pressable
            onPress={onBack}
            style={[styles.backBtn, { top: insets.top + 12 }]}
            hitSlop={8}
          >
            <Icon name="arrow-left" size={20} color={colors.fg1} />
          </Pressable>
          {/* Heart — toggles saved state */}
          <Pressable
            style={[styles.heartBtn, { top: insets.top + 12 }, saved && styles.heartBtnSaved]}
            hitSlop={8}
            onPress={() => setSaved(s => !s)}
          >
            <Icon name="heart" size={20} color={saved ? colors.ink : '#FFFFFF'} />
          </Pressable>
          {/* Tags */}
          <View style={styles.heroBadges}>
            {property.tags.includes('hot') && <Badge tone="onPhoto" pulse>Hot</Badge>}
            {property.tags.includes('new') && <Badge tone="onPhoto">New</Badge>}
            {property.tags.includes('premium') && <Badge tone="onPhoto">Premium</Badge>}
          </View>
        </View>

        {/* Content */}
        <View style={styles.content}>
          {/* Title block */}
          <View style={styles.titleBlock}>
            <Text style={styles.area}>{property.area} · {property.city}</Text>
            <Text style={styles.title}>{property.title}</Text>
            <View style={styles.priceRow}>
              <Price value={property.price} unit={property.unit} size={36} />
              <View style={styles.verifiedBadge}>
                <Icon name="shield-check" size={14} color={colors.success} />
                <Text style={styles.verifiedText}>RERA Verified</Text>
              </View>
            </View>
          </View>

          {/* Stats grid */}
          <View style={styles.statsGrid}>
            {[
              { icon: 'layout', label: 'BHK', value: `${property.bhk} BHK` },
              { icon: 'maximize-2', label: 'Area', value: `${property.sqft.toLocaleString()} ft²` },
              { icon: 'layers', label: 'Floor', value: property.floor },
              { icon: 'building-2', label: 'City', value: property.city },
            ].map((stat, i, arr) => (
              <View
                key={stat.label}
                style={[styles.statCell, i === arr.length - 1 && { borderRightWidth: 0 }]}
              >
                <View style={styles.statIconWrap}>
                  <Icon name={stat.icon as any} size={18} color={colors.fg2} />
                </View>
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            ))}
          </View>

          {/* Features */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Features</Text>
            <View style={styles.featureWrap}>
              {property.features.map(f => (
                <View key={f} style={styles.featureChip}>
                  <Icon name="check" size={13} color={colors.fg2} />
                  <Text style={styles.featureText}>{f}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Agent card */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Listed by</Text>
            <View style={styles.agentCard}>
              <View style={styles.agentAvatar}>
                <Text style={styles.agentInitial}>R</Text>
              </View>
              <View style={styles.agentBody}>
                <Text style={styles.agentName}>Rahul Mehta</Text>
                <Text style={styles.agentMeta}>Senior Property Consultant · 8 yrs</Text>
              </View>
              <Pressable
                style={styles.agentCall}
                hitSlop={4}
                onPress={() => Linking.openURL('tel:+919876543210')}
              >
                <Icon name="phone" size={18} color="#FFFFFF" />
              </Pressable>
            </View>
          </View>

          {/* ID row */}
          <Text style={styles.idText}>Property ID: {property.id}</Text>
        </View>
      </ScrollView>

      {/* Sticky CTA */}
      <View style={[styles.ctaBar, { paddingBottom: Math.max(insets.bottom, 16) }]}>
        <Pressable style={styles.ctaSecondary} hitSlop={4} onPress={onChat}>
          <Icon name="message-circle" size={20} color={colors.fg1} />
          <Text style={styles.ctaSecondaryText}>Chat</Text>
        </Pressable>
        <Pressable style={styles.ctaPrimary} onPress={() => onScheduleVisit?.(property.id)}>
          <Text style={styles.ctaPrimaryText}>Schedule Visit</Text>
          <Icon name="arrow-right" size={18} color="#FFFFFF" />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg1 },
  scroll: { flex: 1 },

  // Hero
  heroContainer: {
    height: 340,
    position: 'relative',
  },
  hero: {
    width: SCREEN_W,
    height: 340,
  },
  heroOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 120,
    backgroundColor: 'rgba(10,10,10,0.18)',
  },
  backBtn: {
    position: 'absolute',
    left: 16,
    width: 40,
    height: 40,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(255,255,255,0.92)',
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.14, shadowRadius: 8 },
      android: { elevation: 4 },
    }),
  },
  heartBtn: {
    position: 'absolute',
    right: 16,
    width: 40,
    height: 40,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(10,10,10,0.45)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heartBtnSaved: {
    backgroundColor: colors.bg0,
  },
  heroBadges: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    flexDirection: 'row',
    gap: 6,
  },

  // Content
  content: {
    padding: space[4],
    gap: 24,
  },

  // Title
  titleBlock: { gap: 6 },
  area: {
    fontFamily: fonts.mono,
    fontSize: textSizes.eyebrow,
    color: colors.fg3,
    textTransform: 'uppercase',
    letterSpacing: 0.08,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: 32,
    color: colors.fg1,
    letterSpacing: -0.02 * 32,
    lineHeight: 32 * 1.05,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(47,122,79,0.1)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: radius.pill,
  },
  verifiedText: {
    fontFamily: fonts.mono,
    fontSize: textSizes.label,
    color: colors.success,
    letterSpacing: 0.06,
  },

  // Stats grid
  statsGrid: {
    flexDirection: 'row',
    backgroundColor: colors.bg0,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    overflow: 'hidden',
    ...shadows.sm,
  },
  statCell: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 16,
    gap: 4,
    borderRightWidth: 1,
    borderRightColor: colors.fg5,
  },
  statIconWrap: {
    width: 36,
    height: 36,
    borderRadius: radius.md,
    backgroundColor: colors.bg2,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
  },
  statValue: {
    fontFamily: fonts.display,
    fontSize: textSizes.bodyS,
    color: colors.fg1,
    letterSpacing: -0.01 * 14,
  },
  statLabel: {
    fontFamily: fonts.mono,
    fontSize: textSizes.label,
    color: colors.fg4,
    textTransform: 'uppercase',
    letterSpacing: 0.06,
  },

  // Section
  section: { gap: 12 },
  sectionTitle: {
    fontFamily: fonts.display,
    fontSize: textSizes.h4,
    color: colors.fg1,
    letterSpacing: -0.01 * 22,
  },

  // Features
  featureWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  featureChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.bg2,
    borderRadius: radius.pill,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  featureText: {
    fontFamily: fonts.sansMedium,
    fontSize: textSizes.caption,
    color: colors.fg2,
  },

  // Agent
  agentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.bg0,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    padding: 16,
    ...shadows.sm,
  },
  agentAvatar: {
    width: 48,
    height: 48,
    borderRadius: radius.pill,
    backgroundColor: colors.bg3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  agentInitial: {
    fontFamily: fonts.display,
    fontSize: textSizes.h4,
    color: colors.fg1,
  },
  agentBody: { flex: 1, gap: 3 },
  agentName: {
    fontFamily: fonts.sansSemiBold,
    fontSize: textSizes.body,
    color: colors.fg1,
  },
  agentMeta: {
    fontFamily: fonts.sans,
    fontSize: textSizes.caption,
    color: colors.fg3,
  },
  agentCall: {
    width: 40,
    height: 40,
    borderRadius: radius.pill,
    backgroundColor: colors.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // ID
  idText: {
    fontFamily: fonts.mono,
    fontSize: textSizes.label,
    color: colors.fg4,
    textTransform: 'uppercase',
    letterSpacing: 0.06,
    textAlign: 'center',
    marginTop: -8,
  },

  // CTA bar
  ctaBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: space[4],
    paddingTop: 16,
    backgroundColor: colors.bg0,
    borderTopWidth: 1,
    borderTopColor: colors.glassBorder,
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: -4 }, shadowOpacity: 0.06, shadowRadius: 16 },
      android: { elevation: 8 },
    }),
  },
  ctaSecondary: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: radius.lg,
    borderWidth: 1.5,
    borderColor: colors.glassBorder,
    backgroundColor: colors.bg0,
  },
  ctaSecondaryText: {
    fontFamily: fonts.sansMedium,
    fontSize: textSizes.body,
    color: colors.fg1,
  },
  ctaPrimary: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: radius.lg,
    backgroundColor: colors.ink,
  },
  ctaPrimaryText: {
    fontFamily: fonts.sansSemiBold,
    fontSize: textSizes.body,
    color: '#FFFFFF',
  },
});
