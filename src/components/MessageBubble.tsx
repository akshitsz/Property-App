import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, fonts, textSizes, radius } from '../tokens';

export interface Message {
  id: string;
  text: string;
  fromMe: boolean;
  time: string;
}

interface MessageBubbleProps {
  message: Message;
}

const styles = StyleSheet.create({
  row: {
    alignItems: 'flex-start',
    marginBottom: 12,
    maxWidth: '78%',
  },
  rowMe: {
    alignSelf: 'flex-end',
    alignItems: 'flex-end',
  },
  bubble: {
    borderRadius: radius.lg,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  bubbleThem: {
    backgroundColor: colors.bg2,
    borderBottomLeftRadius: radius.xs,
  },
  bubbleMe: {
    backgroundColor: colors.ink,
    borderBottomRightRadius: radius.xs,
  },
  text: {
    fontFamily: fonts.sans,
    fontSize: textSizes.body,
    color: colors.fg1,
    lineHeight: textSizes.body * 1.45,
  },
  textMe: {
    color: colors.inkOnDark,
  },
  time: {
    fontFamily: fonts.mono,
    fontSize: textSizes.label,
    color: colors.fg4,
    marginTop: 4,
    letterSpacing: 0.04,
  },
});

export function MessageBubble({ message }: MessageBubbleProps) {
  const { text, fromMe, time } = message;
  return (
    <View style={[styles.row, fromMe && styles.rowMe]}>
      <View style={[styles.bubble, fromMe ? styles.bubbleMe : styles.bubbleThem]}>
        <Text style={[styles.text, fromMe && styles.textMe]}>{text}</Text>
      </View>
      <Text style={styles.time}>{time}</Text>
    </View>
  );
}
