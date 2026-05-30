import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, fonts, textSizes, space, radius } from '../tokens';
import { Icon } from '../components';
import { MessageBubble } from '../components/MessageBubble';
import type { Message } from '../components/MessageBubble';

interface Conversation {
  id: string;
  agentName: string;
  agentInitial: string;
  propertyTitle: string;
  lastMessage: string;
  time: string;
  unread: number;
  messages: Message[];
}

const CONVERSATIONS: Conversation[] = [
  {
    id: 'conv-1',
    agentName: 'Rahul Mehta',
    agentInitial: 'R',
    propertyTitle: 'The Marlow Penthouse',
    lastMessage: 'We can schedule a visit this Saturday.',
    time: '10:42 AM',
    unread: 2,
    messages: [
      { id: 'm1', text: 'Hi, I am interested in the Marlow Penthouse listing.', fromMe: true, time: '10:30 AM' },
      { id: 'm2', text: 'Hello! Great choice. It is still available. Would you like to schedule a visit?', fromMe: false, time: '10:35 AM' },
      { id: 'm3', text: 'Yes, when are you available?', fromMe: true, time: '10:38 AM' },
      { id: 'm4', text: 'We can schedule a visit this Saturday.', fromMe: false, time: '10:42 AM' },
    ],
  },
  {
    id: 'conv-2',
    agentName: 'Priya Nair',
    agentInitial: 'P',
    propertyTitle: 'Juhu Skydeck Villa',
    lastMessage: 'The builder offers a 2% discount on early booking.',
    time: 'Yesterday',
    unread: 0,
    messages: [
      { id: 'm1', text: 'Is there any flexibility on the Juhu Villa price?', fromMe: true, time: '2:10 PM' },
      { id: 'm2', text: 'The builder offers a 2% discount on early booking.', fromMe: false, time: '2:45 PM' },
    ],
  },
  {
    id: 'conv-3',
    agentName: 'Aditya Shah',
    agentInitial: 'A',
    propertyTitle: 'Lower Parel Loft',
    lastMessage: 'RERA registration number is MH01234567.',
    time: 'Mon',
    unread: 0,
    messages: [
      { id: 'm1', text: 'Can you share the RERA details for the Lower Parel Loft?', fromMe: true, time: '11:00 AM' },
      { id: 'm2', text: 'RERA registration number is MH01234567.', fromMe: false, time: '11:15 AM' },
    ],
  },
];

// ─── Conversation row styles (before component) ───────────────────────────────
const convStyles = StyleSheet.create({
  pressable: {
    backgroundColor: colors.bg1,
  },
  pressablePressed: {
    backgroundColor: colors.bg2,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: space[4],
    paddingVertical: 14,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: radius.pill,
    backgroundColor: colors.bg3,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  initial: {
    fontFamily: fonts.display,
    fontSize: textSizes.h4,
    color: colors.fg1,
  },
  body: {
    flex: 1,
    flexDirection: 'column',
    gap: 2,
  },
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
  },
  agentName: {
    fontFamily: fonts.sansSemiBold,
    fontSize: textSizes.body,
    color: colors.fg1,
  },
  time: {
    fontFamily: fonts.mono,
    fontSize: textSizes.label,
    color: colors.fg4,
    letterSpacing: 0.04,
  },
  property: {
    fontFamily: fonts.mono,
    fontSize: textSizes.label,
    color: colors.fg4,
    textTransform: 'uppercase',
    letterSpacing: 0.06,
  },
  lastMsg: {
    fontFamily: fonts.sans,
    fontSize: textSizes.bodyS,
    color: colors.fg3,
  },
  badge: {
    minWidth: 20,
    height: 20,
    borderRadius: radius.pill,
    backgroundColor: colors.ink,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
  },
  badgeText: {
    fontFamily: fonts.sansSemiBold,
    fontSize: textSizes.label,
    color: colors.inkOnDark,
  },
});

function ConversationRow({ conv, onPress }: { conv: Conversation; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => pressed ? convStyles.pressablePressed : convStyles.pressable}
    >
      <View style={convStyles.row}>
        <View style={convStyles.avatar}>
          <Text style={convStyles.initial}>{conv.agentInitial}</Text>
        </View>
        <View style={convStyles.body}>
          <View style={convStyles.top}>
            <Text style={convStyles.agentName}>{conv.agentName}</Text>
            <Text style={convStyles.time}>{conv.time}</Text>
          </View>
          <Text style={convStyles.property} numberOfLines={1}>
            {conv.propertyTitle}
          </Text>
          <Text style={convStyles.lastMsg} numberOfLines={1}>
            {conv.lastMessage}
          </Text>
        </View>
        {conv.unread > 0 && (
          <View style={convStyles.badge}>
            <Text style={convStyles.badgeText}>{conv.unread}</Text>
          </View>
        )}
      </View>
    </Pressable>
  );
}

// ─── Thread view styles (before component) ────────────────────────────────────
const threadStyles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: space[4],
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.fg5,
    backgroundColor: colors.bg0,
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8 },
      android: { elevation: 4 },
    }),
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: radius.pill,
    backgroundColor: colors.bg2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerInfo: {
    flex: 1,
    flexDirection: 'column',
    gap: 2,
  },
  agentName: {
    fontFamily: fonts.sansSemiBold,
    fontSize: textSizes.body,
    color: colors.fg1,
  },
  property: {
    fontFamily: fonts.mono,
    fontSize: textSizes.label,
    color: colors.fg4,
    textTransform: 'uppercase',
    letterSpacing: 0.06,
  },
  callBtn: {
    width: 36,
    height: 36,
    borderRadius: radius.pill,
    backgroundColor: colors.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: { flex: 1 },
  scrollContent: {
    padding: space[4],
    paddingTop: 20,
  },
  composeBar: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 10,
    paddingHorizontal: space[4],
    paddingTop: 12,
    backgroundColor: colors.bg0,
    borderTopWidth: 1,
    borderTopColor: colors.glassBorder,
  },
  input: {
    flex: 1,
    fontFamily: fonts.sans,
    fontSize: textSizes.body,
    color: colors.fg1,
    backgroundColor: colors.bg2,
    borderRadius: radius.lg,
    paddingHorizontal: 14,
    paddingVertical: 10,
    maxHeight: 120,
  },
  sendBtn: {
    width: 42,
    height: 42,
    borderRadius: radius.pill,
    backgroundColor: colors.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendBtnDisabled: {
    backgroundColor: colors.fg5,
  },
});

function ThreadView({ conv, onBack }: { conv: Conversation; onBack: () => void }) {
  const insets = useSafeAreaInsets();
  const [draft, setDraft] = useState('');
  const [messages, setMessages] = useState<Message[]>(conv.messages);

  const send = () => {
    const text = draft.trim();
    if (!text) return;
    const now = new Date();
    const time = `${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`;
    setMessages(prev => [...prev, { id: `m${Date.now()}`, text, fromMe: true, time }]);
    setDraft('');
  };

  return (
    <KeyboardAvoidingView
      style={threadStyles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={0}
    >
      <View style={[threadStyles.header, { paddingTop: insets.top + 8 }]}>
        <Pressable onPress={onBack} hitSlop={8} style={threadStyles.backBtn}>
          <Icon name="arrow-left" size={20} color={colors.fg1} />
        </Pressable>
        <View style={threadStyles.headerInfo}>
          <Text style={threadStyles.agentName}>{conv.agentName}</Text>
          <Text style={threadStyles.property} numberOfLines={1}>{conv.propertyTitle}</Text>
        </View>
        <Pressable style={threadStyles.callBtn} hitSlop={8}>
          <Icon name="phone" size={18} color={colors.inkOnDark} />
        </Pressable>
      </View>

      <ScrollView
        style={threadStyles.scroll}
        contentContainerStyle={threadStyles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {messages.map(m => (
          <MessageBubble key={m.id} message={m} />
        ))}
      </ScrollView>

      <View style={[threadStyles.composeBar, { paddingBottom: Math.max(insets.bottom, 16) }]}>
        <TextInput
          style={threadStyles.input}
          placeholder="Type a message…"
          placeholderTextColor={colors.fg4}
          value={draft}
          onChangeText={setDraft}
          multiline
        />
        <Pressable
          onPress={send}
          style={[threadStyles.sendBtn, !draft.trim() && threadStyles.sendBtnDisabled]}
          disabled={!draft.trim()}
        >
          <Icon name="send" size={18} color={colors.inkOnDark} />
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

// ─── Screen-level styles (before MessagesScreen) ──────────────────────────────
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: space[4],
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.fg5,
    marginTop: 8,
  },
  headerBack: {
    width: 36,
    height: 36,
    borderRadius: radius.pill,
    backgroundColor: colors.bg2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  eyebrow: {
    fontFamily: fonts.mono,
    fontSize: textSizes.eyebrow,
    color: colors.fg3,
    textTransform: 'uppercase',
    letterSpacing: 0.08,
    marginBottom: 2,
  },
  heading: {
    fontFamily: fonts.display,
    fontSize: textSizes.h2,
    color: colors.fg1,
    letterSpacing: -0.025 * 36,
  },
  list: { paddingTop: 4 },
  separator: {
    height: 1,
    backgroundColor: colors.fg5,
    marginLeft: 76,
  },
  empty: {
    alignItems: 'center',
    paddingTop: 80,
    gap: 12,
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontFamily: fonts.display,
    fontSize: textSizes.h3,
    color: colors.fg3,
    letterSpacing: -0.02 * 28,
  },
  emptyBody: {
    fontFamily: fonts.sans,
    fontSize: textSizes.body,
    color: colors.fg4,
    textAlign: 'center',
    lineHeight: textSizes.body * 1.55,
  },
});

interface MessagesScreenProps {
  onBack?: () => void;
}

export function MessagesScreen({ onBack }: MessagesScreenProps) {
  const insets = useSafeAreaInsets();
  const [activeConvId, setActiveConvId] = useState<string | null>(null);

  const activeConv = CONVERSATIONS.find(c => c.id === activeConvId);

  if (activeConv) {
    return <ThreadView conv={activeConv} onBack={() => setActiveConvId(null)} />;
  }

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        {onBack && (
          <Pressable onPress={onBack} hitSlop={8} style={styles.headerBack}>
            <Icon name="arrow-left" size={20} color={colors.fg1} />
          </Pressable>
        )}
        <View>
          <Text style={styles.eyebrow}>Your conversations</Text>
          <Text style={styles.heading}>Messages</Text>
        </View>
      </View>

      <FlatList
        data={CONVERSATIONS}
        keyExtractor={c => c.id}
        renderItem={({ item }) => (
          <ConversationRow conv={item} onPress={() => setActiveConvId(item.id)} />
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        contentContainerStyle={[styles.list, { paddingBottom: 120 + insets.bottom }]}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Icon name="message-circle" size={40} color={colors.fg5} />
            <Text style={styles.emptyTitle}>No messages yet</Text>
            <Text style={styles.emptyBody}>
              Enquire about a listing to start a conversation.
            </Text>
          </View>
        }
      />
    </View>
  );
}
