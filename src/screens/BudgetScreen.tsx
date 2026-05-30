import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, fonts, textSizes, space, radius } from '../tokens';
import { Icon } from '../components';

interface BudgetScreenProps {
  onBack: () => void;
}

const PROPERTY_TYPES = ['Buy', 'Rent', 'PG'] as const;
const PRICE_RANGES = [
  { label: '< 50L', sub: 'Under ₹50 Lakhs' },
  { label: '50L – 1Cr', sub: '₹50L to ₹1 Crore' },
  { label: '1 – 2Cr', sub: '₹1 to ₹2 Crore' },
  { label: '2 – 5Cr', sub: '₹2 to ₹5 Crore' },
  { label: '5Cr+', sub: 'Above ₹5 Crore' },
];
const BHK_OPTIONS = ['1 BHK', '2 BHK', '3 BHK', '4+ BHK'];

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
  content: { paddingHorizontal: space[4], paddingTop: space[6], gap: space[8] },
  sectionLabel: {
    fontFamily: fonts.mono, fontSize: textSizes.eyebrow,
    color: colors.fg4, textTransform: 'uppercase', letterSpacing: 0.08, marginBottom: 12,
  },

  typeRow: { flexDirection: 'row', gap: 10 },
  typeChip: {
    flex: 1, paddingVertical: 12, borderRadius: radius.lg,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 1, borderColor: colors.fg5, backgroundColor: colors.bg0,
  },
  typeChipActive: { backgroundColor: colors.ink, borderColor: colors.ink },
  typeChipText: { fontFamily: fonts.sansMedium, fontSize: textSizes.bodyS, color: colors.fg2 },
  typeChipTextActive: { color: colors.inkOnDark },

  priceList: { gap: 10 },
  priceRow: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: colors.bg0, borderRadius: radius.lg,
    borderWidth: 1, borderColor: colors.glassBorder,
    paddingHorizontal: 16, paddingVertical: 14,
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4 },
      android: { elevation: 1 },
    }),
  },
  priceRowActive: { borderColor: colors.ink, backgroundColor: colors.bg0 },
  priceInfo: { flex: 1 },
  priceLabel: {
    fontFamily: fonts.display, fontSize: textSizes.h4,
    color: colors.fg1, letterSpacing: -0.01 * 22,
  },
  priceSub: {
    fontFamily: fonts.sans, fontSize: textSizes.caption, color: colors.fg4, marginTop: 2,
  },
  radioOuter: {
    width: 20, height: 20, borderRadius: 10,
    borderWidth: 1.5, borderColor: colors.fg5,
    alignItems: 'center', justifyContent: 'center',
  },
  radioOuterActive: { borderColor: colors.ink },
  radioInner: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.ink },

  bhkRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  bhkChip: {
    paddingHorizontal: 20, paddingVertical: 10,
    borderRadius: radius.pill, borderWidth: 1,
    borderColor: colors.fg5, backgroundColor: colors.bg0,
  },
  bhkChipActive: { backgroundColor: colors.ink, borderColor: colors.ink },
  bhkChipText: { fontFamily: fonts.sansMedium, fontSize: textSizes.bodyS, color: colors.fg2 },
  bhkChipTextActive: { color: colors.inkOnDark },

  saveBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10,
    backgroundColor: colors.ink, borderRadius: radius.pill, paddingVertical: 16,
  },
  saveBtnText: {
    fontFamily: fonts.sansSemiBold, fontSize: textSizes.body, color: colors.inkOnDark,
  },
});

export function BudgetScreen({ onBack }: BudgetScreenProps) {
  const insets = useSafeAreaInsets();
  const [activeType, setActiveType] = useState<string>('Buy');
  const [activePrice, setActivePrice] = useState<string>('1 – 2Cr');
  const [activeBhk, setActiveBhk] = useState<string[]>(['3 BHK']);

  const toggleBhk = (b: string) =>
    setActiveBhk(prev => prev.includes(b) ? prev.filter(x => x !== b) : [...prev, b]);

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Pressable onPress={onBack} style={styles.backBtn} hitSlop={8}>
          <Icon name="arrow-left" size={20} color={colors.fg1} />
        </Pressable>
        <Text style={styles.headerTitle}>My budget</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.content, { paddingBottom: 40 + insets.bottom }]}
      >
        {/* Property type */}
        <View>
          <Text style={styles.sectionLabel}>I am looking to</Text>
          <View style={styles.typeRow}>
            {PROPERTY_TYPES.map(t => (
              <Pressable
                key={t}
                onPress={() => setActiveType(t)}
                style={[styles.typeChip, activeType === t && styles.typeChipActive]}
              >
                <Text style={[styles.typeChipText, activeType === t && styles.typeChipTextActive]}>
                  {t}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Price range */}
        <View>
          <Text style={styles.sectionLabel}>Price range</Text>
          <View style={styles.priceList}>
            {PRICE_RANGES.map(p => {
              const active = activePrice === p.label;
              return (
                <Pressable
                  key={p.label}
                  onPress={() => setActivePrice(p.label)}
                  style={[styles.priceRow, active && styles.priceRowActive]}
                >
                  <View style={styles.priceInfo}>
                    <Text style={styles.priceLabel}>{p.label}</Text>
                    <Text style={styles.priceSub}>{p.sub}</Text>
                  </View>
                  <View style={[styles.radioOuter, active && styles.radioOuterActive]}>
                    {active && <View style={styles.radioInner} />}
                  </View>
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* BHK */}
        <View>
          <Text style={styles.sectionLabel}>Bedroom type</Text>
          <View style={styles.bhkRow}>
            {BHK_OPTIONS.map(b => {
              const active = activeBhk.includes(b);
              return (
                <Pressable
                  key={b}
                  onPress={() => toggleBhk(b)}
                  style={[styles.bhkChip, active && styles.bhkChipActive]}
                >
                  <Text style={[styles.bhkChipText, active && styles.bhkChipTextActive]}>{b}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <Pressable style={styles.saveBtn} onPress={onBack}>
          <Text style={styles.saveBtnText}>Save budget</Text>
          <Icon name="check" size={18} color={colors.inkOnDark} />
        </Pressable>
      </ScrollView>
    </View>
  );
}
