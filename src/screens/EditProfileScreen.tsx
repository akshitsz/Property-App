import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, Pressable,
  TextInput, KeyboardAvoidingView, Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, fonts, textSizes, space, radius, shadows } from '../tokens';
import { Icon } from '../components';

interface EditProfileScreenProps {
  onBack: () => void;
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: space[4],
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.fg5,
    marginTop: 8,
  },
  backBtn: {
    width: 36, height: 36,
    borderRadius: radius.pill,
    backgroundColor: colors.bg2,
    alignItems: 'center', justifyContent: 'center',
  },
  headerTitle: {
    fontFamily: fonts.display,
    fontSize: textSizes.h3,
    color: colors.fg1,
    letterSpacing: -0.02 * 28,
  },

  content: { paddingHorizontal: space[4], paddingTop: space[6] },

  avatarRow: { alignItems: 'center', marginBottom: space[8] },
  avatar: {
    width: 88, height: 88,
    borderRadius: radius.pill,
    backgroundColor: colors.bg3,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 1, borderColor: colors.glassBorder,
  },
  avatarInitial: {
    fontFamily: fonts.display,
    fontSize: textSizes.h1,
    color: colors.fg1,
    letterSpacing: -0.025 * 48,
  },
  avatarEdit: {
    position: 'absolute',
    bottom: 0, right: 0,
    width: 28, height: 28,
    borderRadius: radius.pill,
    backgroundColor: colors.ink,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 2, borderColor: colors.bg1,
  },

  section: { gap: 16, marginBottom: space[6] },
  sectionLabel: {
    fontFamily: fonts.mono,
    fontSize: textSizes.eyebrow,
    color: colors.fg4,
    textTransform: 'uppercase',
    letterSpacing: 0.08,
    marginBottom: 4,
  },

  fieldWrap: {
    backgroundColor: colors.bg0,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    paddingHorizontal: 16,
    paddingVertical: 13,
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4 },
      android: { elevation: 1 },
    }),
  },
  fieldLabel: {
    fontFamily: fonts.mono,
    fontSize: textSizes.label,
    color: colors.fg4,
    textTransform: 'uppercase',
    letterSpacing: 0.06,
    marginBottom: 4,
  },
  fieldInput: {
    fontFamily: fonts.sans,
    fontSize: textSizes.body,
    color: colors.fg1,
    padding: 0,
  },

  saveBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: colors.ink,
    borderRadius: radius.pill,
    paddingVertical: 16,
    marginTop: 8,
  },
  saveBtnText: {
    fontFamily: fonts.sansSemiBold,
    fontSize: textSizes.body,
    color: colors.inkOnDark,
  },
});

export function EditProfileScreen({ onBack }: EditProfileScreenProps) {
  const insets = useSafeAreaInsets();
  const [name, setName] = useState('Akshit Singh');
  const [phone, setPhone] = useState('+91 98765 43210');
  const [email, setEmail] = useState('akshit1742@gmail.com');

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
          <Text style={styles.headerTitle}>Edit profile</Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.content, { paddingBottom: 40 + insets.bottom }]}
      >
        <View style={styles.avatarRow}>
          <View>
            <View style={styles.avatar}>
              <Text style={styles.avatarInitial}>A</Text>
            </View>
            <View style={styles.avatarEdit}>
              <Icon name="pencil" size={12} color={colors.inkOnDark} />
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Personal details</Text>

          <View style={styles.fieldWrap}>
            <Text style={styles.fieldLabel}>Full name</Text>
            <TextInput
              style={styles.fieldInput}
              value={name}
              onChangeText={setName}
              placeholderTextColor={colors.fg4}
            />
          </View>

          <View style={styles.fieldWrap}>
            <Text style={styles.fieldLabel}>Phone</Text>
            <TextInput
              style={styles.fieldInput}
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
              placeholderTextColor={colors.fg4}
            />
          </View>

          <View style={styles.fieldWrap}>
            <Text style={styles.fieldLabel}>Email</Text>
            <TextInput
              style={styles.fieldInput}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholderTextColor={colors.fg4}
            />
          </View>
        </View>

        <Pressable style={styles.saveBtn} onPress={onBack}>
          <Text style={styles.saveBtnText}>Save changes</Text>
          <Icon name="check" size={18} color={colors.inkOnDark} />
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
