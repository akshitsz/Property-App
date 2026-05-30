/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./App.tsx', './src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        fg1: '#0A0A0A',
        fg2: '#3A3A3C',
        fg3: '#6E6E73',
        fg4: '#A8A8AC',
        fg5: '#D2D2CF',
        bg0: '#FFFFFF',
        bg1: '#FAFAF9',
        bg2: '#F4F4F2',
        bg3: '#EBEBE8',
        ink: '#0A0A0A',
        success: '#2F7A4F',
        warning: '#8A6411',
        danger: '#B3261E',
      },
      fontFamily: {
        display: ['InstrumentSerif-Regular'],
        'display-italic': ['InstrumentSerif-Italic'],
        sans: ['Geist-Regular'],
        'sans-medium': ['Geist-Medium'],
        'sans-semibold': ['Geist-SemiBold'],
        mono: ['JetBrainsMono-Regular'],
      },
      borderRadius: {
        xs: 6,
        sm: 10,
        md: 16,
        lg: 22,
        xl: 28,
        '2xl': 36,
        pill: 999,
      },
    },
  },
  plugins: [],
};
