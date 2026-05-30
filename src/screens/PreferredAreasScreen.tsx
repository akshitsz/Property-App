import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, fonts, textSizes, space, radius } from '../tokens';
import { Icon } from '../components';

interface PreferredAreasScreenProps {
  onBack: () => void;
}

const MUMBAI_AREAS = [
  'Bandra West', 'Bandra East', 'Juhu', 'Versova', 'Andheri West',
  'Andheri East', 'Powai', 'Vikhroli', 'Lower Parel', 'Worli',
  'Dadar West', 'Dadar East', 'Prabhadevi', 'Parel', 'Matunga',
  'Chembur', 'Ghatkopar', 'Mulund', 'Thane', 'Navi Mumbai',
  'Goregaon West', 'Goregaon East', 'Malad West', 'Borivali', 'Kandivali',
];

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
  content: { paddingHorizontal: space[4], paddingTop: space[5] },
  hint: {
    fontFamily: fonts.sans, fontSize: textSizes.bodyS,
    color: colors.fg4, lineHeight: textSizes.bodyS * 1.5,
    marginBottom: space[5],
  },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: space[8] },
  chip: {
    paddingHorizontal: 16, paddingVertical: 10,
    borderRadius: radius.pill, borderWidth: 1,
    borderColor: colors.fg5, backgroundColor: colors.bg0,
  },
  chipActive: { backgroundColor: colors.ink, borderColor: colors.ink },
  chipText: { fontFamily: fonts.sansMedium, fontSize: textSizes.bodyS, color: colors.fg2 },
  chipTextActive: { color: colors.inkOnDark },
  saveBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10,
    backgroundColor: colors.ink, borderRadius: radius.pill, paddingVertical: 16,
  },
  saveBtnText: {
    fontFamily: fonts.sansSemiBold, fontSize: textSizes.body, color: colors.inkOnDark,
  },
});

export function PreferredAreasScreen({ onBack }: PreferredAreasScreenProps) {
  const insets = useSafeAreaInsets();
  const [selected, setSelected] = useState<string[]>(['Bandra West', 'Juhu', 'Lower Parel']);

  const toggle = (area: string) =>
    setSelected(prev =>
      prev.includes(area) ? prev.filter(a => a !== area) : [...prev, area]
    );

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Pressable onPress={onBack} style={styles.backBtn} hitSlop={8}>
          <Icon name="arrow-left" size={20} color={colors.fg1} />
        </Pressable>
        <Text style={styles.headerTitle}>Preferred areas</Text>
        <View style={styles.countBadge}>
          <Text style={styles.countText}>{selected.length} selected</Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.content, { paddingBottom: 40 + insets.bottom }]}
      >
        <Text style={styles.hint}>
          Select the Mumbai neighbourhoods you are interested in. We will prioritise listings from these areas.
        </Text>

        <View style={styles.grid}>
          {MUMBAI_AREAS.map(area => {
            const active = selected.includes(area);
            return (
              <Pressable
                key={area}
                onPress={() => toggle(area)}
                style={[styles.chip, active && styles.chipActive]}
              >
                <Text style={[styles.chipText, active && styles.chipTextActive]}>{area}</Text>
              </Pressable>
            );
          })}
        </View>

        <Pressable style={styles.saveBtn} onPress={onBack}>
          <Text style={styles.saveBtnText}>Save {selected.length} areas</Text>
          <Icon name="check" size={18} color={colors.inkOnDark} />
        </Pressable>
      </ScrollView>
    </View>
  );
}
