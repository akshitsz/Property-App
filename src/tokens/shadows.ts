// Property Theka — shadow tokens (React Native format)
import { Platform } from 'react-native';

const ios = (offsetY: number, blur: number, opacity: number) =>
  Platform.OS === 'ios'
    ? {
        shadowColor: '#0A0A0A',
        shadowOffset: { width: 0, height: offsetY },
        shadowOpacity: opacity,
        shadowRadius: blur,
      }
    : { elevation: Math.round(blur / 2) };

export const shadows = {
  sm: ios(1, 4, 0.06),
  md: ios(4, 16, 0.1),
  lg: ios(8, 32, 0.14),
  xl: ios(16, 56, 0.18),
} as const;
