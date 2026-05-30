import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, fonts, textSizes, radius } from '../tokens';

type BadgeTone = 'ink' | 'outline' | 'ghost' | 'onPhoto' | 'verified';

interface BadgeProps {
  children: React.ReactNode;
  tone?: BadgeTone;
  pulse?: boolean;
}

export function Badge({ children, tone = 'ink', pulse = false }: BadgeProps) {
  const containerStyle = [styles.base, styles[tone]];

  return (
    <View style={containerStyle}>
      {pulse && <View style={[styles.dot, tone === 'onPhoto' && styles.dotWhite]} />}
      <Text style={[styles.text, styles[`text_${tone}` as keyof typeof styles]]} numberOfLines={1}>
        {children}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: 'transparent',
    alignSelf: 'flex-start',
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: radius.pill,
    backgroundColor: colors.fg1,
  },
  dotWhite: {
    backgroundColor: '#FFFFFF',
  },
  // Tone backgrounds
  ink: {
    backgroundColor: colors.fg1,
    borderColor: 'transparent',
  },
  outline: {
    backgroundColor: colors.bg0,
    borderColor: colors.fg1,
  },
  ghost: {
    backgroundColor: colors.bg2,
    borderColor: colors.fg5,
  },
  onPhoto: {
    backgroundColor: 'rgba(10,10,10,0.72)',
    borderColor: 'rgba(255,255,255,0.12)',
  },
  verified: {
    backgroundColor: colors.bg0,
    borderColor: 'rgba(47,122,79,0.3)',
  },
  // Text colors per tone
  text_ink: {
    color: '#FFFFFF',
    fontFamily: fonts.sansSemiBold,
    fontSize: textSizes.eyebrow,
    letterSpacing: 0.08,
    textTransform: 'uppercase',
  },
  text_outline: {
    color: colors.fg1,
    fontFamily: fonts.sansSemiBold,
    fontSize: textSizes.eyebrow,
    letterSpacing: 0.08,
    textTransform: 'uppercase',
  },
  text_ghost: {
    color: colors.fg2,
    fontFamily: fonts.sansMedium,
    fontSize: textSizes.caption,
  },
  text_onPhoto: {
    color: '#FFFFFF',
    fontFamily: fonts.sansSemiBold,
    fontSize: textSizes.eyebrow,
    letterSpacing: 0.08,
    textTransform: 'uppercase',
  },
  text_verified: {
    color: colors.success,
    fontFamily: fonts.sansSemiBold,
    fontSize: textSizes.eyebrow,
    letterSpacing: 0.08,
    textTransform: 'uppercase',
  },
  // text style for unknown tone
  text: {},
});
