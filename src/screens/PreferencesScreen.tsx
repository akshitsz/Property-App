import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Switch, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, fonts, textSizes, space, radius } from '../tokens';
import { Icon } from '../components';

interface PreferencesScreenProps {
  onBack: () => void;
}

interface PrefRow {
  id: string;
  icon: 'bell' | 'heart' | 'sparkle' | 'send';
  label: string;
  sub: string;
}

const NOTIF_PREFS: PrefRow[] = [
  { id: 'push', icon: 'bell', label: 'Push notifications', sub: 'New listings and updates' },
  { id: 'priceDrop', icon: 'sparkle', label: 'Price drop alerts', sub: 'When a saved property drops in price' },
  { id: 'newMatch', icon: 'heart', label: 'New listing alerts', sub: 'Matches your search criteria' },
  { id: 'newsletter', icon: 'send', label: 'Market digest', sub: 'Weekly Mumbai market insights' },
];

const prefStyles = StyleSheet.create({
  row: {
    flexDirection: 'row', alignItems: 'center', gap: 14,
    paddingVertical: 14,
  },
  rowBorder: {
    borderBottomWidth: 1, borderBottomColor: colors.fg5,
  },
  iconWrap: {
    width: 36, height: 36, borderRadius: radius.md,
    backgroundColor: colors.bg2, alignItems: 'center', justifyContent: 'center', flexShrink: 0,
  },
  textBlock: { flex: 1, gap: 2 },
  label: { fontFamily: fonts.sansMedium, fontSize: textSizes.body, color: colors.fg1 },
  sub: { fontFamily: fonts.sans, fontSize: textSizes.bodyS, color: colors.fg3 },
});

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg1 },
  header: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    paddingHorizontal: space[4], paddingBottom: 16,
    borderBottomWidth: 1, borderBottomColor: colors.fg5, marginTop: 8,
  },
  backBtn: {
    width: 36, height: 36, borderRadius: radius.pill,
    backgroundColor: colors.bg2, alignItems: 'center', justifyContent: 'center',
  },
  headerTitle: {
    fontFamily: fonts.display, fontSize: textSizes.h3,
    color: colors.fg1, letterSpacing: -0.02 * 28,
  },

  content: { paddingHorizontal: space[4], paddingTop: space[5], gap: space[6] },
  sectionLabel: {
    fontFamily: fonts.mono, fontSize: textSizes.eyebrow,
    color: colors.fg4, textTransform: 'uppercase', letterSpacing: 0.08, marginBottom: 4,
  },
  card: {
    backgroundColor: colors.bg0, borderRadius: radius.lg,
    borderWidth: 1, borderColor: colors.glassBorder,
    paddingHorizontal: 16,
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4 },
      android: { elevation: 1 },
    }),
  },

  dangerBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10,
    borderRadius: radius.pill, paddingVertical: 15,
    borderWidth: 1, borderColor: colors.fg5, backgroundColor: colors.bg0,
  },
  dangerBtnText: {
    fontFamily: fonts.sansMedium, fontSize: textSizes.body, color: colors.danger,
  },

  versionRow: { alignItems: 'center', gap: 4 },
  versionText: {
    fontFamily: fonts.mono, fontSize: textSizes.label,
    color: colors.fg5, textTransform: 'uppercase', letterSpacing: 0.06,
  },
});

export function PreferencesScreen({ onBack }: PreferencesScreenProps) {
  const insets = useSafeAreaInsets();
  const [prefs, setPrefs] = useState<Record<string, boolean>>({
    push: true, priceDrop: true, newMatch: true, newsletter: false,
  });

  const toggle = (id: string) =>
    setPrefs(prev => ({ ...prev, [id]: !prev[id] }));

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Pressable onPress={onBack} style={styles.backBtn} hitSlop={8}>
          <Icon name="arrow-left" size={20} color={colors.fg1} />
        </Pressable>
        <Text style={styles.headerTitle}>Preferences</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.content, { paddingBottom: 40 + insets.bottom }]}
      >
        {/* Notifications */}
        <View>
          <Text style={styles.sectionLabel}>Notifications</Text>
          <View style={styles.card}>
            {NOTIF_PREFS.map((p, i) => (
              <View
                key={p.id}
                style={[prefStyles.row, i < NOTIF_PREFS.length - 1 && prefStyles.rowBorder]}
              >
                <View style={prefStyles.iconWrap}>
                  <Icon name={p.icon} size={18} color={colors.fg2} />
                </View>
                <View style={prefStyles.textBlock}>
                  <Text style={prefStyles.label}>{p.label}</Text>
                  <Text style={prefStyles.sub}>{p.sub}</Text>
                </View>
                <Switch
                  value={prefs[p.id]}
                  onValueChange={() => toggle(p.id)}
                  trackColor={{ false: colors.fg5, true: colors.ink }}
                  thumbColor={colors.bg0}
                />
              </View>
            ))}
          </View>
        </View>

        {/* Account actions */}
        <View>
          <Text style={styles.sectionLabel}>Account</Text>
          <Pressable style={styles.dangerBtn}>
            <Icon name="log-out" size={18} color={colors.danger} />
            <Text style={styles.dangerBtnText}>Log out</Text>
          </Pressable>
        </View>

        {/* Version */}
        <View style={styles.versionRow}>
          <Text style={styles.versionText}>Property Theka · v1.0.0</Text>
          <Text style={styles.versionText}>Mumbai · India</Text>
        </View>
      </ScrollView>
    </View>
  );
}
