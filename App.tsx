import './global.css';

import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  Platform,
  StatusBar,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  SplashScreen,
  HomeScreen,
  DetailScreen,
  MapScreen,
  SavedScreen,
  MessagesScreen,
  ProfileScreen,
  SearchScreen,
  EditProfileScreen,
  BudgetScreen,
  AlertsScreen,
  PreferredAreasScreen,
  ScheduleVisitScreen,
  PreferencesScreen,
} from './src/screens';
import { TabBar, type TabId } from './src/components';
import { colors } from './src/tokens';
import type { ProfileNav } from './src/screens/ProfileScreen';

// ─── Navigation state ─────────────────────────────────────────────────────────
type ModalScreen =
  | { type: 'detail'; propertyId: string }
  | { type: 'scheduleVisit'; propertyId: string }
  | { type: 'editProfile' }
  | { type: 'budget' }
  | { type: 'alerts' }
  | { type: 'preferredAreas' }
  | { type: 'preferences' };

function useNativeFontsReady() {
  const [ready, setReady] = useState(Platform.OS === 'android');
  React.useEffect(() => {
    if (Platform.OS === 'ios') {
      const id = setTimeout(() => setReady(true), 50);
      return () => clearTimeout(id);
    }
  }, []);
  return ready;
}

function AppContent() {
  const insets = useSafeAreaInsets();
  const fontsReady = useNativeFontsReady();
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [modal, setModal] = useState<ModalScreen | null>(null);

  if (!fontsReady) {
    return (
      <View style={styles.splash}>
        <ActivityIndicator color={colors.fg3} />
      </View>
    );
  }

  const openListing = (id: string) => setModal({ type: 'detail', propertyId: id });
  const closeModal = () => setModal(null);

  const handleProfileNav = (screen: ProfileNav) => {
    if (screen === 'messages') {
      setActiveTab('messages');
      return;
    }
    setModal({ type: screen } as ModalScreen);
  };

  // ── Modal screens (full-screen overlays) ──────────────────────────────────
  if (modal) {
    switch (modal.type) {
      case 'detail':
        return (
          <View style={styles.root}>
            <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
            <DetailScreen
              propertyId={modal.propertyId}
              onBack={closeModal}
              onChat={() => { closeModal(); setActiveTab('messages'); }}
              onScheduleVisit={(id) => setModal({ type: 'scheduleVisit', propertyId: id })}
            />
          </View>
        );
      case 'scheduleVisit':
        return (
          <View style={styles.root}>
            <StatusBar barStyle="dark-content" backgroundColor={colors.bg1} />
            <ScheduleVisitScreen
              propertyId={modal.propertyId}
              onBack={closeModal}
              onConfirm={closeModal}
            />
          </View>
        );
      case 'editProfile':
        return (
          <View style={styles.root}>
            <StatusBar barStyle="dark-content" backgroundColor={colors.bg1} />
            <EditProfileScreen onBack={closeModal} />
          </View>
        );
      case 'budget':
        return (
          <View style={styles.root}>
            <StatusBar barStyle="dark-content" backgroundColor={colors.bg1} />
            <BudgetScreen onBack={closeModal} />
          </View>
        );
      case 'alerts':
        return (
          <View style={styles.root}>
            <StatusBar barStyle="dark-content" backgroundColor={colors.bg1} />
            <AlertsScreen onBack={closeModal} />
          </View>
        );
      case 'preferredAreas':
        return (
          <View style={styles.root}>
            <StatusBar barStyle="dark-content" backgroundColor={colors.bg1} />
            <PreferredAreasScreen onBack={closeModal} />
          </View>
        );
      case 'preferences':
        return (
          <View style={styles.root}>
            <StatusBar barStyle="dark-content" backgroundColor={colors.bg1} />
            <PreferencesScreen onBack={closeModal} />
          </View>
        );
    }
  }

  // ── Tab screens ───────────────────────────────────────────────────────────
  const renderTab = () => {
    switch (activeTab) {
      case 'home':
        return (
          <HomeScreen
            onOpenListing={openListing}
            onShowSearch={() => setActiveTab('map')}
          />
        );
      case 'map':
        return <MapScreen onOpenListing={openListing} />;
      case 'saved':
        return <SavedScreen onOpenListing={openListing} />;
      case 'messages':
        return <MessagesScreen />;
      case 'profile':
        return <ProfileScreen onNavigate={handleProfileNav} />;
    }
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.bg1} />
      {renderTab()}
      <TabBar active={activeTab} onChange={setActiveTab} />
    </View>
  );
}

export default function App() {
  const [splashDone, setSplashDone] = useState(false);

  return (
    <SafeAreaProvider>
      {splashDone ? (
        <AppContent />
      ) : (
        <SplashScreen onDone={() => setSplashDone(true)} />
      )}
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg1 },
  splash: {
    flex: 1, alignItems: 'center', justifyContent: 'center',
    backgroundColor: colors.bg1,
  },
});
