import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, fonts } from '../tokens';

interface PriceProps {
  value: number;
  unit: 'Cr' | 'L';
  size?: number;
  onDark?: boolean;
}

export function Price({ value, unit, size = 32, onDark = false }: PriceProps) {
  const textColor = onDark ? '#FFFFFF' : colors.fg1;
  const mutedColor = onDark ? 'rgba(255,255,255,0.55)' : colors.fg3;

  return (
    <View style={styles.row}>
      <Text style={[styles.currency, { fontSize: size * 0.45, color: mutedColor }]}>₹</Text>
      <Text style={[styles.value, { fontSize: size, color: textColor }]}>
        {value}
      </Text>
      <Text style={[styles.unit, { fontSize: size * 0.4, color: mutedColor }]}>{unit}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 3,
  },
  currency: {
    fontFamily: fonts.display,
    marginBottom: 4,
  },
  value: {
    fontFamily: fonts.display,
    letterSpacing: -0.02 * 32,
    lineHeight: 1.0 * 32,
  },
  unit: {
    fontFamily: fonts.sans,
    marginBottom: 4,
  },
});
