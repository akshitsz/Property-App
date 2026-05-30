import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, StyleSheet, Dimensions } from 'react-native';
import { colors, fonts, textSizes } from '../tokens';

interface SplashScreenProps {
  onDone: () => void;
}

const { width: W, height: H } = Dimensions.get('window');

// Styles defined first — same Hermes rule
const styles = StyleSheet.create({
  root: {
    position: 'absolute',
    top: 0, left: 0,
    width: W, height: H,
    backgroundColor: colors.bg1,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 9999,
  },
  brandWrap: {
    alignItems: 'center',
    gap: 16,
  },
  dot: {
    width: 10, height: 10,
    borderRadius: 5,
    backgroundColor: colors.ink,
  },
  wordmark: {
    alignItems: 'center',
    gap: 2,
  },
  wordmarkLine: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  wordProp: {
    fontFamily: fonts.display,
    fontSize: 38,
    color: colors.fg1,
    letterSpacing: -0.025 * 38,
    lineHeight: 38 * 1.0,
  },
  wordTheka: {
    fontFamily: fonts.displayItalic,
    fontSize: 38,
    color: colors.fg1,
    letterSpacing: -0.025 * 38,
    lineHeight: 38 * 1.0,
  },
  eyebrow: {
    fontFamily: fonts.mono,
    fontSize: textSizes.eyebrow,
    color: colors.fg4,
    textTransform: 'uppercase',
    letterSpacing: 0.12,
    marginTop: 6,
  },
});

export function SplashScreen({ onDone }: SplashScreenProps) {
  const opacity    = useRef(new Animated.Value(0)).current;
  const scale      = useRef(new Animated.Value(0.94)).current;
  const translateY = useRef(new Animated.Value(0)).current;
  const dotScale   = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // 1. Entrance — dot pops in, wordmark fades + scales up
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1, duration: 450, useNativeDriver: true,
      }),
      Animated.spring(scale, {
        toValue: 1, damping: 18, stiffness: 160, useNativeDriver: true,
      }),
      Animated.spring(dotScale, {
        toValue: 1, damping: 14, stiffness: 200, useNativeDriver: true,
      }),
    ]).start(() => {
      // 2. Hold
      setTimeout(() => {
        // 3. Exit — fade out + float up
        Animated.parallel([
          Animated.timing(opacity, {
            toValue: 0, duration: 380, useNativeDriver: true,
          }),
          Animated.timing(translateY, {
            toValue: -18, duration: 380, useNativeDriver: true,
          }),
        ]).start(() => onDone());
      }, 900);
    });
  }, []);

  return (
    <Animated.View style={[styles.root, { opacity, transform: [{ translateY }] }]}>
      <Animated.View style={[styles.brandWrap, { transform: [{ scale }] }]}>

        {/* Ink dot */}
        <Animated.View style={[styles.dot, { transform: [{ scale: dotScale }] }]} />

        {/* Wordmark */}
        <View style={styles.wordmark}>
          <View style={styles.wordmarkLine}>
            <Text style={styles.wordProp}>Property </Text>
            <Text style={styles.wordTheka}>Theka</Text>
          </View>
          <Text style={styles.eyebrow}>Mumbai · India</Text>
        </View>

      </Animated.View>
    </Animated.View>
  );
}
