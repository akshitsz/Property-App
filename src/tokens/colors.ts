// Property Theka — color tokens (source: design-system/colors_and_type.css)
// NEVER use hex values outside this file. Always import from here.

export const colors = {
  // Foreground / ink tonal ramp
  fg1: '#0A0A0A', // ink — primary text, headings
  fg2: '#3A3A3C', // body text
  fg3: '#6E6E73', // labels, captions
  fg4: '#A8A8AC', // muted / placeholder
  fg5: '#D2D2CF', // hairline borders

  // Backgrounds / surface ramp
  bg0: '#FFFFFF', // sheet / card
  bg1: '#FAFAF9', // canvas (default app bg)
  bg2: '#F4F4F2', // raised surface
  bg3: '#EBEBE8', // sunken / trough

  // Ink — primary action / premium surface
  ink: '#0A0A0A',
  inkOnDark: '#FFFFFF',

  // Glass surface backgrounds (use with BlurView)
  glass1: 'rgba(255,255,255,0.45)', // Glass 1 — lightest
  glass2: 'rgba(255,255,255,0.65)', // Glass 2 — default
  glass3: 'rgba(255,255,255,0.82)', // Glass 3 — sheet
  inkGlass: 'rgba(10,10,10,0.72)', // Ink glass — over photos

  // Borders
  glassBorder: 'rgba(10,10,10,0.08)',
  inkBorder: 'rgba(255,255,255,0.12)',

  // Semantic (muted, not accent)
  success: '#2F7A4F',
  warning: '#8A6411',
  danger: '#B3261E',
} as const;

export type ColorToken = keyof typeof colors;
