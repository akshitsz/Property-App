import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, fonts, textSizes, space, radius, shadows } from '../tokens';
import { Icon } from '../components';

export type ProfileNav = 'editProfile' | 'budget' | 'alerts' | 'preferredAreas' | 'kyc' | 'messages' | 'preferences';

interface ProfileScreenProps {
  onNavigate: (screen: ProfileNav) => void;
}

const MENU_ITEMS: { icon: Parameters<typeof Icon>[0]['name']; label: string; sub?: string; nav: ProfileNav }[] = [
  { icon: 'sliders',      label: 'My budget',       sub: '₹2 – 3.5 Cr', nav: 'budget' },
  { icon: 'bell',         label: 'Alerts',           sub: '4 active',     nav: 'alerts' },
  { icon: 'map-pin',      label: 'Preferred areas',  sub: '3 areas',      nav: 'preferredAreas' },
  { icon: 'shield-check', label: 'KYC',              sub: 'Verified',     nav: 'kyc' },
  { icon: 'send',         label: 'Inbox',            sub: '2 new',        nav: 'messages' },
  { icon: 'settings',     label: 'Preferences',                           nav: 'preferences' },
];

const menuStyles = StyleSheet.create({
  pressable: {
    borderBottomWidth: 1,
    borderBottomColor: colors.fg5,
  },
  pressableLast: {
    borderBottomWidth: 0,
  },
  pressablePressed: { opacity: 0.65 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    minHeight: 56,
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: radius.md,
    backgroundColor: colors.bg2,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    marginRight: 12,
  },
  textBlock: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
    gap: 2,
    marginRight: 8,
  },
  label: {
    fontFamily: fonts.sansMedium,
    fontSize: textSizes.body,
    color: colors.fg1,
  },
  sub: {
    fontFamily: fonts.sans,
    fontSize: textSizes.bodyS,
    color: colors.fg3,
  },
});

function MenuItem({
  icon, label, sub, isLast, onPress,
}: {
  icon: Parameters<typeof Icon>[0]['name'];
  label: string;
  sub?: string;
  isLast: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) =>
        pressed ? menuStyles.pressablePressed : isLast ? menuStyles.pressableLast : menuStyles.pressable
      }
    >
      <View style={menuStyles.row}>
        <View style={menuStyles.iconWrap}>
          <Icon name={icon} size={18} color={colors.fg2} />
        </View>
        <View style={menuStyles.textBlock}>
          <Text style={menuStyles.label} numberOfLines={1}>{label}</Text>
          {sub ? <Text style={menuStyles.sub} numberOfLines={1}>{sub}</Text> : null}
        </View>
        <Icon name="chevron-right" size={16} color={colors.fg4} />
      </View>
    </Pressable>
  );
}

export function ProfileScreen({ onNavigate }: ProfileScreenProps) {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={styles.root}
      contentContainerStyle={[
        styles.content,
        { paddingTop: insets.top + 16, paddingBottom: 120 + insets.bottom },
      ]}
      showsVerticalScrollIndicator={false}
    >
      {/* Header eyebrow */}
      <Text style={styles.eyebrow}>Your account</Text>

      {/* Avatar + name */}
      <View style={styles.avatarBlock}>
        <View style={styles.avatar}>
          <Text style={styles.avatarInitial}>A</Text>
        </View>
        <View style={styles.nameBlock}>
          <Text style={styles.name}>Akshit Singh</Text>
          <Text style={styles.email}>akshit1742@gmail.com</Text>
        </View>
        <Pressable style={styles.editBtn} hitSlop={8} onPress={() => onNavigate('editProfile')}>
          <Icon name="pencil" size={16} color={colors.fg2} />
        </Pressable>
      </View>

      {/* Stats row */}
      <View style={styles.statsRow}>
        {[
          { label: 'Saved', value: '6' },
          { label: 'Enquiries', value: '5' },
          { label: 'Visits', value: '2' },
        ].map((s, i, arr) => (
          <View key={s.label} style={[styles.statCell, i === arr.length - 1 && { borderRightWidth: 0 }]}>
            <Text style={styles.statValue}>{s.value}</Text>
            <Text style={styles.statLabel}>{s.label}</Text>
          </View>
        ))}
      </View>

      {/* Menu */}
      <View style={styles.menuCard}>
        {MENU_ITEMS.map((item, i) => (
          <MenuItem
            key={item.label}
            icon={item.icon}
            label={item.label}
            sub={item.sub}
            isLast={i === MENU_ITEMS.length - 1}
            onPress={() => onNavigate(item.nav)}
          />
        ))}
      </View>

      {/* App version */}
      <Text style={styles.version}>Property Theka · v1.0.0</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg1 },
  content: {
    paddingHorizontal: space[4],
    gap: 20,
  },

  eyebrow: {
    fontFamily: fonts.mono,
    fontSize: textSizes.eyebrow,
    color: colors.fg3,
    textTransform: 'uppercase',
    letterSpacing: 0.08,
    marginBottom: -8,
  },

  // Avatar block
  avatarBlock: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: radius.pill,
    backgroundColor: colors.bg3,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.glassBorder,
  },
  avatarInitial: {
    fontFamily: fonts.display,
    fontSize: textSizes.h2,
    color: colors.fg1,
    letterSpacing: -0.02 * 36,
  },
  nameBlock: { flex: 1, gap: 3 },
  name: {
    fontFamily: fonts.display,
    fontSize: textSizes.h3,
    color: colors.fg1,
    letterSpacing: -0.02 * 28,
  },
  email: {
    fontFamily: fonts.sans,
    fontSize: textSizes.caption,
    color: colors.fg3,
  },
  editBtn: {
    width: 36,
    height: 36,
    borderRadius: radius.pill,
    backgroundColor: colors.bg2,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Stats
  statsRow: {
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
    borderRightWidth: 1,
    borderRightColor: colors.fg5,
    gap: 4,
  },
  statValue: {
    fontFamily: fonts.display,
    fontSize: textSizes.h2,
    color: colors.fg1,
    letterSpacing: -0.025 * 36,
  },
  statLabel: {
    fontFamily: fonts.mono,
    fontSize: textSizes.label,
    color: colors.fg4,
    textTransform: 'uppercase',
    letterSpacing: 0.06,
  },

  // Menu card
  menuCard: {
    backgroundColor: colors.bg0,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    paddingHorizontal: 16,
    ...shadows.sm,
  },
  version: {
    fontFamily: fonts.mono,
    fontSize: textSizes.label,
    color: colors.fg5,
    textTransform: 'uppercase',
    letterSpacing: 0.06,
    textAlign: 'center',
    marginTop: 4,
  },
});
