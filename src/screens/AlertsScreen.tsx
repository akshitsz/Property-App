import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Switch, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, fonts, textSizes, space, radius } from '../tokens';
import { Icon } from '../components';

interface AlertsScreenProps {
  onBack: () => void;
}

interface Alert {
  id: string;
  area: string;
  bhk: string;
  priceRange: string;
  type: string;
  enabled: boolean;
}

const INITIAL_ALERTS: Alert[] = [
  { id: 'a1', area: 'Bandra West', bhk: '3 BHK', priceRange: '2–4 Cr', type: 'Buy', enabled: true },
  { id: 'a2', area: 'Juhu', bhk: '4 BHK', priceRange: '4 Cr+', type: 'Buy', enabled: true },
  { id: 'a3', area: 'Lower Parel', bhk: '2 BHK', priceRange: '1–2 Cr', type: 'Buy', enabled: false },
];

const alertStyles = StyleSheet.create({
  pressable: {},
  pressablePressed: { opacity: 0.75 },
  card: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: colors.bg0,
    borderRadius: radius.lg, borderWidth: 1,
    borderColor: colors.glassBorder, padding: 14,
    gap: 12,
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.06, shadowRadius: 6 },
      android: { elevation: 2 },
    }),
  },
  iconWrap: {
    width: 40, height: 40, borderRadius: radius.md,
    backgroundColor: colors.bg2, alignItems: 'center', justifyContent: 'center', flexShrink: 0,
  },
  body: { flex: 1, gap: 3 },
  area: {
    fontFamily: fonts.sansSemiBold, fontSize: textSizes.body, color: colors.fg1,
  },
  meta: {
    fontFamily: fonts.mono, fontSize: textSizes.label,
    color: colors.fg4, textTransform: 'uppercase', letterSpacing: 0.06,
  },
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
    color: colors.fg1, letterSpacing: -0.02 * 28, flex: 1,
  },
  countBadge: {
    backgroundColor: colors.bg3, borderRadius: radius.pill,
    paddingHorizontal: 10, paddingVertical: 4,
  },
  countText: {
    fontFamily: fonts.mono, fontSize: textSizes.label,
    color: colors.fg3, textTransform: 'uppercase', letterSpacing: 0.06,
  },
  content: {
    paddingHorizontal: space[4], paddingTop: space[5], gap: 12,
  },
  sectionLabel: {
    fontFamily: fonts.mono, fontSize: textSizes.eyebrow,
    color: colors.fg4, textTransform: 'uppercase', letterSpacing: 0.08,
  },
  addBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
    borderRadius: radius.lg, borderWidth: 1.5, borderColor: colors.fg5,
    borderStyle: 'dashed', paddingVertical: 16,
    backgroundColor: colors.bg0,
  },
  addBtnText: {
    fontFamily: fonts.sansMedium, fontSize: textSizes.body, color: colors.fg3,
  },
  empty: {
    alignItems: 'center', paddingTop: 60, gap: 12,
  },
  emptyTitle: {
    fontFamily: fonts.display, fontSize: textSizes.h3,
    color: colors.fg3, letterSpacing: -0.02 * 28,
  },
  emptyBody: {
    fontFamily: fonts.sans, fontSize: textSizes.body,
    color: colors.fg4, textAlign: 'center', lineHeight: textSizes.body * 1.5,
  },
});

export function AlertsScreen({ onBack }: AlertsScreenProps) {
  const insets = useSafeAreaInsets();
  const [alerts, setAlerts] = useState<Alert[]>(INITIAL_ALERTS);

  const toggle = (id: string) =>
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, enabled: !a.enabled } : a));

  const remove = (id: string) =>
    setAlerts(prev => prev.filter(a => a.id !== id));

  const activeCount = alerts.filter(a => a.enabled).length;

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Pressable onPress={onBack} style={styles.backBtn} hitSlop={8}>
          <Icon name="arrow-left" size={20} color={colors.fg1} />
        </Pressable>
        <Text style={styles.headerTitle}>Alerts</Text>
        <View style={styles.countBadge}>
          <Text style={styles.countText}>{activeCount} active</Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.content, { paddingBottom: 40 + insets.bottom }]}
      >
        <Text style={styles.sectionLabel}>Your search alerts</Text>

        {alerts.length === 0 ? (
          <View style={styles.empty}>
            <Icon name="bell" size={40} color={colors.fg5} />
            <Text style={styles.emptyTitle}>No alerts yet</Text>
            <Text style={styles.emptyBody}>
              Create a search alert to get notified when new properties match your criteria.
            </Text>
          </View>
        ) : (
          alerts.map(alert => (
            <Pressable
              key={alert.id}
              style={({ pressed }) => pressed ? alertStyles.pressablePressed : alertStyles.pressable}
            >
              <View style={alertStyles.card}>
                <View style={alertStyles.iconWrap}>
                  <Icon name="bell" size={18} color={colors.fg2} />
                </View>
                <View style={alertStyles.body}>
                  <Text style={alertStyles.area}>{alert.area}</Text>
                  <Text style={alertStyles.meta}>
                    {alert.type} · {alert.bhk} · ₹{alert.priceRange}
                  </Text>
                </View>
                <Switch
                  value={alert.enabled}
                  onValueChange={() => toggle(alert.id)}
                  trackColor={{ false: colors.fg5, true: colors.ink }}
                  thumbColor={colors.bg0}
                />
              </View>
            </Pressable>
          ))
        )}

        <Pressable style={styles.addBtn}>
          <Icon name="bell" size={18} color={colors.fg4} />
          <Text style={styles.addBtnText}>Add new alert</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}
