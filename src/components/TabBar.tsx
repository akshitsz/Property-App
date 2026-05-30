import React from 'react';
import { View, Pressable, Text, StyleSheet, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, fonts, radius } from '../tokens';
import { Icon } from './Icon';

export type TabId = 'home' | 'map' | 'saved' | 'messages' | 'profile';

const TABS: { id: TabId; icon: Parameters<typeof Icon>[0]['name']; label: string }[] = [
  { id: 'home',     icon: 'home',           label: 'Home'     },
  { id: 'map',      icon: 'map',            label: 'Map'      },
  { id: 'saved',    icon: 'heart',          label: 'Saved'    },
  { id: 'messages', icon: 'message-circle', label: 'Messages' },
  { id: 'profile',  icon: 'user',           label: 'Profile'  },
];

interface TabBarProps {
  active: TabId;
  onChange: (id: TabId) => void;
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  bar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: 'rgba(10,10,10,0.88)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    borderRadius: radius.pill,
    paddingHorizontal: 6,
    paddingVertical: 8,
    width: '100%',
    ...Platform.select({
      ios: {
        shadowColor: '#0A0A0A',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.32,
        shadowRadius: 24,
      },
      android: { elevation: 12 },
    }),
  },
  // Pressable: only carries press scale, no layout
  tabPressable: {
    flex: 1,
  },
  tabPressed: {
    transform: [{ scale: 0.93 }],
  },
  // View: owns icon+label column alignment
  tab: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },
  iconPill: {
    width: 38,
    height: 26,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconPillActive: {
    backgroundColor: colors.bg0,
  },
  label: {
    fontFamily: fonts.sansMedium,
    fontSize: 9,
    color: 'rgba(255,255,255,0.55)',
  },
  labelActive: {
    color: colors.bg0,
    fontFamily: fonts.sansSemiBold,
  },
});

export function TabBar({ active, onChange }: TabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.wrapper, { paddingBottom: Math.max(insets.bottom, 8) }]}>
      <View style={styles.bar}>
        {TABS.map(tab => {
          const isActive = tab.id === active;
          return (
            <Pressable
              key={tab.id}
              onPress={() => onChange(tab.id)}
              style={({ pressed }) =>
                pressed ? [styles.tabPressable, styles.tabPressed] : styles.tabPressable
              }
              hitSlop={4}
            >
              <View style={styles.tab}>
                <View style={[styles.iconPill, isActive && styles.iconPillActive]}>
                  <Icon
                    name={tab.icon}
                    size={18}
                    color={isActive ? colors.fg1 : 'rgba(255,255,255,0.6)'}
                  />
                </View>
                <Text style={[styles.label, isActive && styles.labelActive]}>
                  {tab.label}
                </Text>
              </View>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
