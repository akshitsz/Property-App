import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, Pressable,
  TextInput, Image, KeyboardAvoidingView, Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, fonts, textSizes, space, radius } from '../tokens';
import { Icon } from '../components';
import { PROPERTIES } from '../tokens/data';

interface ScheduleVisitScreenProps {
  propertyId: string;
  onBack: () => void;
  onConfirm: () => void;
}

// Generate next 7 days
function getNextDays(count: number) {
  const days = [];
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  for (let i = 1; i <= count; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    days.push({
      key: d.toISOString().split('T')[0],
      day: dayNames[d.getDay()],
      date: d.getDate(),
      month: monthNames[d.getMonth()],
    });
  }
  return days;
}

const TIME_SLOTS = ['10:00 AM', '11:30 AM', '1:00 PM', '2:30 PM', '4:00 PM', '5:30 PM'];
const DAYS = getNextDays(7);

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

  // Property preview card
  propertyCard: {
    flexDirection: 'row', gap: 12,
    backgroundColor: colors.bg0, borderRadius: radius.lg,
    borderWidth: 1, borderColor: colors.glassBorder, padding: 12,
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.07, shadowRadius: 8 },
      android: { elevation: 2 },
    }),
  },
  propertyPhoto: { width: 72, height: 64, borderRadius: radius.md, backgroundColor: colors.bg3 },
  propertyInfo: { flex: 1, justifyContent: 'center', gap: 4 },
  propertyArea: {
    fontFamily: fonts.mono, fontSize: textSizes.label,
    color: colors.fg4, textTransform: 'uppercase', letterSpacing: 0.06,
  },
  propertyTitle: {
    fontFamily: fonts.display, fontSize: textSizes.h4,
    color: colors.fg1, letterSpacing: -0.01 * 22,
  },
  propertyPrice: {
    fontFamily: fonts.display, fontSize: textSizes.body, color: colors.fg2,
  },

  sectionLabel: {
    fontFamily: fonts.mono, fontSize: textSizes.eyebrow,
    color: colors.fg4, textTransform: 'uppercase', letterSpacing: 0.08, marginBottom: 12,
  },

  daysRow: { flexDirection: 'row', gap: 8 },
  dayChip: {
    flex: 1, alignItems: 'center', paddingVertical: 12,
    borderRadius: radius.lg, borderWidth: 1, borderColor: colors.fg5,
    backgroundColor: colors.bg0, gap: 4,
  },
  dayChipActive: { backgroundColor: colors.ink, borderColor: colors.ink },
  dayName: { fontFamily: fonts.mono, fontSize: textSizes.label, color: colors.fg4, textTransform: 'uppercase' },
  dayNameActive: { color: 'rgba(255,255,255,0.65)' },
  dayNum: { fontFamily: fonts.display, fontSize: textSizes.h4, color: colors.fg1 },
  dayNumActive: { color: colors.inkOnDark },
  dayMonth: { fontFamily: fonts.mono, fontSize: 9, color: colors.fg4, textTransform: 'uppercase' },
  dayMonthActive: { color: 'rgba(255,255,255,0.5)' },

  timesGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  timeChip: {
    paddingHorizontal: 18, paddingVertical: 10,
    borderRadius: radius.pill, borderWidth: 1, borderColor: colors.fg5,
    backgroundColor: colors.bg0,
  },
  timeChipActive: { backgroundColor: colors.ink, borderColor: colors.ink },
  timeText: { fontFamily: fonts.sansMedium, fontSize: textSizes.bodyS, color: colors.fg2 },
  timeTextActive: { color: colors.inkOnDark },

  notesWrap: {
    backgroundColor: colors.bg0, borderRadius: radius.lg,
    borderWidth: 1, borderColor: colors.glassBorder,
    paddingHorizontal: 16, paddingTop: 14, paddingBottom: 12,
  },
  notesInput: {
    fontFamily: fonts.sans, fontSize: textSizes.body,
    color: colors.fg1, minHeight: 72, textAlignVertical: 'top', padding: 0,
  },

  confirmBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10,
    backgroundColor: colors.ink, borderRadius: radius.pill, paddingVertical: 16,
  },
  confirmBtnDisabled: { backgroundColor: colors.fg4 },
  confirmBtnText: {
    fontFamily: fonts.sansSemiBold, fontSize: textSizes.body, color: colors.inkOnDark,
  },
});

export function ScheduleVisitScreen({ propertyId, onBack, onConfirm }: ScheduleVisitScreenProps) {
  const insets = useSafeAreaInsets();
  const property = PROPERTIES.find(p => p.id === propertyId) ?? PROPERTIES[0];
  const priceStr = property.unit === 'Cr' ? `₹${property.price} Cr` : `₹${property.price} L`;

  const [selectedDay, setSelectedDay] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [notes, setNotes] = useState('');

  const canConfirm = !!selectedDay && !!selectedTime;

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={{ paddingTop: insets.top }}>
        <View style={styles.header}>
          <Pressable onPress={onBack} style={styles.backBtn} hitSlop={8}>
            <Icon name="arrow-left" size={20} color={colors.fg1} />
          </Pressable>
          <Text style={styles.headerTitle}>Schedule a visit</Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.content, { paddingBottom: 40 + insets.bottom }]}
      >
        {/* Property preview */}
        <View style={styles.propertyCard}>
          <Image source={{ uri: property.photo }} style={styles.propertyPhoto} resizeMode="cover" />
          <View style={styles.propertyInfo}>
            <Text style={styles.propertyArea} numberOfLines={1}>{property.area.toUpperCase()}</Text>
            <Text style={styles.propertyTitle} numberOfLines={1}>{property.title}</Text>
            <Text style={styles.propertyPrice}>{priceStr}</Text>
          </View>
        </View>

        {/* Select date */}
        <View>
          <Text style={styles.sectionLabel}>Select a date</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.daysRow}>
              {DAYS.map(d => {
                const active = selectedDay === d.key;
                return (
                  <Pressable
                    key={d.key}
                    onPress={() => setSelectedDay(d.key)}
                    style={[styles.dayChip, active && styles.dayChipActive]}
                  >
                    <Text style={[styles.dayName, active && styles.dayNameActive]}>{d.day}</Text>
                    <Text style={[styles.dayNum, active && styles.dayNumActive]}>{d.date}</Text>
                    <Text style={[styles.dayMonth, active && styles.dayMonthActive]}>{d.month}</Text>
                  </Pressable>
                );
              })}
            </View>
          </ScrollView>
        </View>

        {/* Select time */}
        <View>
          <Text style={styles.sectionLabel}>Select a time</Text>
          <View style={styles.timesGrid}>
            {TIME_SLOTS.map(t => {
              const active = selectedTime === t;
              return (
                <Pressable
                  key={t}
                  onPress={() => setSelectedTime(t)}
                  style={[styles.timeChip, active && styles.timeChipActive]}
                >
                  <Text style={[styles.timeText, active && styles.timeTextActive]}>{t}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* Notes */}
        <View>
          <Text style={styles.sectionLabel}>Notes (optional)</Text>
          <View style={styles.notesWrap}>
            <TextInput
              style={styles.notesInput}
              placeholder="Any specific requirements or questions for the agent…"
              placeholderTextColor={colors.fg4}
              value={notes}
              onChangeText={setNotes}
              multiline
            />
          </View>
        </View>

        <Pressable
          style={[styles.confirmBtn, !canConfirm && styles.confirmBtnDisabled]}
          onPress={canConfirm ? onConfirm : undefined}
          disabled={!canConfirm}
        >
          <Text style={styles.confirmBtnText}>
            {canConfirm ? 'Confirm visit' : 'Select date and time'}
          </Text>
          {canConfirm && <Icon name="check" size={18} color={colors.inkOnDark} />}
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
