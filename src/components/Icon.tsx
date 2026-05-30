import React from 'react';
import Svg, { Path, Circle, Rect, Line, Polyline } from 'react-native-svg';
import { colors } from '../tokens';

// Lucide icons — 1.8px stroke, round caps/joins, 24px viewBox
// Only the icons actually used by PT screens

const STROKE = 1.8;
const CAPS = 'round' as const;

type IconName =
  | 'home' | 'search' | 'map' | 'heart' | 'user'
  | 'chevron-right' | 'chevron-left' | 'chevron-down'
  | 'sliders' | 'bell' | 'share' | 'send'
  | 'map-pin' | 'bed' | 'layers' | 'shield' | 'sparkle'
  | 'close' | 'check' | 'arrow-right' | 'arrow-left'
  | 'area' | 'dumbbell' | 'trees' | 'pool'
  | 'building-2' | 'maximize-2' | 'layout'
  | 'arrows-up-down' | 'pencil' | 'shield-check'
  | 'phone' | 'message-circle' | 'x'
  | 'file-text' | 'settings' | 'help-circle' | 'log-out';

interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
}

export function Icon({ name, size = 22, color = colors.fg1 }: IconProps) {
  const props = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: color,
    strokeWidth: STROKE,
    strokeLinecap: CAPS,
    strokeLinejoin: CAPS,
  };

  switch (name) {
    case 'home':
      return (
        <Svg {...props}>
          <Path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <Path d="M9 22V12h6v10" />
        </Svg>
      );
    case 'search':
      return (
        <Svg {...props}>
          <Circle cx="11" cy="11" r="8" />
          <Path d="m21 21-4.3-4.3" />
        </Svg>
      );
    case 'map':
      return (
        <Svg {...props}>
          <Path d="m9 11-6 3v7l6-3 6 3 6-3v-7l-6 3-6-3z" />
          <Path d="M9 4v14M15 7v14" />
        </Svg>
      );
    case 'heart':
      return (
        <Svg {...props}>
          <Path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </Svg>
      );
    case 'user':
      return (
        <Svg {...props}>
          <Circle cx="12" cy="8" r="4" />
          <Path d="M4 21a8 8 0 0 1 16 0" />
        </Svg>
      );
    case 'chevron-right':
      return (
        <Svg {...props}>
          <Path d="m9 18 6-6-6-6" />
        </Svg>
      );
    case 'chevron-left':
      return (
        <Svg {...props}>
          <Path d="m15 18-6-6 6-6" />
        </Svg>
      );
    case 'chevron-down':
      return (
        <Svg {...props}>
          <Path d="m6 9 6 6 6-6" />
        </Svg>
      );
    case 'sliders':
      return (
        <Svg {...props}>
          <Line x1="4" y1="21" x2="4" y2="14" />
          <Line x1="4" y1="10" x2="4" y2="3" />
          <Line x1="12" y1="21" x2="12" y2="12" />
          <Line x1="12" y1="8" x2="12" y2="3" />
          <Line x1="20" y1="21" x2="20" y2="16" />
          <Line x1="20" y1="12" x2="20" y2="3" />
          <Line x1="1" y1="14" x2="7" y2="14" />
          <Line x1="9" y1="8" x2="15" y2="8" />
          <Line x1="17" y1="16" x2="23" y2="16" />
        </Svg>
      );
    case 'bell':
      return (
        <Svg {...props}>
          <Path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
          <Path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </Svg>
      );
    case 'share':
      return (
        <Svg {...props}>
          <Circle cx="18" cy="5" r="3" />
          <Circle cx="6" cy="12" r="3" />
          <Circle cx="18" cy="19" r="3" />
          <Path d="m8.59 13.51 6.83 3.98M15.41 6.51l-6.82 3.98" />
        </Svg>
      );
    case 'send':
      return (
        <Svg {...props}>
          <Path d="m22 2-7 20-4-9-9-4 20-7z" />
          <Path d="M22 2 11 13" />
        </Svg>
      );
    case 'map-pin':
      return (
        <Svg {...props}>
          <Path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <Circle cx="12" cy="10" r="3" />
        </Svg>
      );
    case 'bed':
      return (
        <Svg {...props}>
          <Path d="M2 4v16" />
          <Path d="M2 8h18a2 2 0 0 1 2 2v10" />
          <Path d="M2 17h20" />
          <Path d="M6 8v9" />
        </Svg>
      );
    case 'layers':
      return (
        <Svg {...props}>
          <Polyline points="12 2 2 7 12 12 22 7 12 2" />
          <Polyline points="2 17 12 22 22 17" />
          <Polyline points="2 12 12 17 22 12" />
        </Svg>
      );
    case 'shield':
      return (
        <Svg {...props}>
          <Path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </Svg>
      );
    case 'sparkle':
      return (
        <Svg {...props}>
          <Path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3z" />
        </Svg>
      );
    case 'close':
      return (
        <Svg {...props}>
          <Path d="M18 6 6 18M6 6l12 12" />
        </Svg>
      );
    case 'check':
      return (
        <Svg {...props}>
          <Path d="M20 6 9 17l-5-5" />
        </Svg>
      );
    case 'arrow-right':
      return (
        <Svg {...props}>
          <Path d="M5 12h14M12 5l7 7-7 7" />
        </Svg>
      );
    case 'arrow-left':
      return (
        <Svg {...props}>
          <Path d="M19 12H5M12 19l-7-7 7-7" />
        </Svg>
      );
    case 'area':
      return (
        <Svg {...props}>
          <Path d="M3 3h18v18H3z" />
          <Path d="M3 9h18M9 21V9" />
        </Svg>
      );
    case 'dumbbell':
      return (
        <Svg {...props}>
          <Path d="m6.5 6.5 11 11M6.5 17.5l11-11" />
          <Path d="M3 6.5h3.5v11H3zM17.5 6.5H21v11h-3.5z" />
        </Svg>
      );
    case 'trees':
      return (
        <Svg {...props}>
          <Path d="M10 10v.2A3 3 0 0 1 8.9 16v0H5v0h0a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0z" />
          <Path d="M7 16v6M13 19v3M12 19h8.5a1 1 0 0 0 .4-1.9l-6.7-5.6" />
          <Path d="M16 9v.2A3 3 0 0 1 14.9 15v0H13" />
        </Svg>
      );
    case 'pool':
      return (
        <Svg {...props}>
          <Path d="M2 12h20M2 16h20" />
          <Path d="M6 8v8M18 8v8" />
          <Circle cx="6" cy="6" r="2" />
          <Circle cx="18" cy="6" r="2" />
        </Svg>
      );
    case 'building-2':
      return (
        <Svg {...props}>
          <Path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18z" />
          <Path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
          <Path d="M10 6h4M10 10h4M10 14h4M10 18h4" />
        </Svg>
      );
    case 'maximize-2':
      return (
        <Svg {...props}>
          <Polyline points="15 3 21 3 21 9" />
          <Polyline points="9 21 3 21 3 15" />
          <Line x1="21" y1="3" x2="14" y2="10" />
          <Line x1="3" y1="21" x2="10" y2="14" />
        </Svg>
      );
    case 'layout':
      return (
        <Svg {...props}>
          <Rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
          <Line x1="3" y1="9" x2="21" y2="9" />
          <Line x1="9" y1="21" x2="9" y2="9" />
        </Svg>
      );
    case 'arrows-up-down':
      return (
        <Svg {...props}>
          <Path d="m7 16 4 4 4-4M7 8l4-4 4 4" />
        </Svg>
      );
    case 'pencil':
      return (
        <Svg {...props}>
          <Path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
        </Svg>
      );
    case 'shield-check':
      return (
        <Svg {...props}>
          <Path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <Path d="m9 12 2 2 4-4" />
        </Svg>
      );
    case 'phone':
      return (
        <Svg {...props}>
          <Path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.99 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4 1.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.06a16 16 0 0 0 6.85 6.85l1.22-1.22a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
        </Svg>
      );
    case 'message-circle':
      return (
        <Svg {...props}>
          <Path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </Svg>
      );
    case 'x':
      return (
        <Svg {...props}>
          <Path d="M18 6 6 18M6 6l12 12" />
        </Svg>
      );
    case 'file-text':
      return (
        <Svg {...props}>
          <Path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <Polyline points="14 2 14 8 20 8" />
          <Line x1="16" y1="13" x2="8" y2="13" />
          <Line x1="16" y1="17" x2="8" y2="17" />
          <Polyline points="10 9 9 9 8 9" />
        </Svg>
      );
    case 'settings':
      return (
        <Svg {...props}>
          <Circle cx="12" cy="12" r="3" />
          <Path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </Svg>
      );
    case 'help-circle':
      return (
        <Svg {...props}>
          <Circle cx="12" cy="12" r="10" />
          <Path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
          <Line x1="12" y1="17" x2="12.01" y2="17" />
        </Svg>
      );
    case 'log-out':
      return (
        <Svg {...props}>
          <Path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
          <Polyline points="16 17 21 12 16 7" />
          <Line x1="21" y1="12" x2="9" y2="12" />
        </Svg>
      );
    default:
      return null;
  }
}
