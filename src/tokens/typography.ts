// Property Theka — typography tokens
// Three fonts only. Never use system fonts for PT UI.

export const fonts = {
  display: 'InstrumentSerif-Regular',
  displayItalic: 'InstrumentSerif-Italic',
  sans: 'Geist-Regular',
  sansMedium: 'Geist-Medium',
  sansSemiBold: 'Geist-SemiBold',
  mono: 'JetBrainsMono-Regular',
} as const;

export const textSizes = {
  displayL: 88,
  displayM: 64,
  h1: 48,
  h2: 36,
  h3: 28,
  h4: 22,
  bodyL: 18,
  body: 16,
  bodyS: 14,
  caption: 12,
  eyebrow: 11,
  label: 10,
} as const;

export const lineHeights = {
  display: 1.0,
  heading: 1.05,
  body: 1.55,
  ui: 1.2,
} as const;

export const letterSpacing = {
  tight: -0.025,
  normal: 0,
  wide: 0.05,
  wider: 0.08,
  widest: 0.1,
} as const;
