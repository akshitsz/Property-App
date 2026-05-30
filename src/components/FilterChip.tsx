import React from 'react';
import { Pressable, Text, View, StyleSheet } from 'react-native';
import { colors, fonts, textSizes, radius } from '../tokens';

interface FilterChipProps {
  children: React.ReactNode;
  active?: boolean;
  onPress?: () => void;
}

const styles = StyleSheet.create({
  pressed: {
    transform: [{ scale: 0.97 }],
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: radius.pill,
    borderWidth: 1,
  },
  inactive: {
    backgroundColor: colors.bg0,
    borderColor: colors.fg5,
  },
  active: {
    backgroundColor: colors.ink,
    borderColor: colors.ink,
  },
  label: {
    fontFamily: fonts.sansMedium,
    fontSize: textSizes.bodyS,
  },
  labelInactive: {
    color: colors.fg2,
  },
  labelActive: {
    color: colors.inkOnDark,
    fontFamily: fonts.sansSemiBold,
  },
});

export function FilterChip({ children, active = false, onPress }: FilterChipProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => pressed ? styles.pressed : undefined}
    >
      <View style={[styles.chip, active ? styles.active : styles.inactive]}>
        <Text style={[styles.label, active ? styles.labelActive : styles.labelInactive]}>
          {children}
        </Text>
      </View>
    </Pressable>
  );
}
