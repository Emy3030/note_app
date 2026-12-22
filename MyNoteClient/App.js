import React from 'react';
import { View, StatusBar, Appearance } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { NoteProvider } from './src/context/NoteContext';
import { ThemeProvider, useTheme } from './src/theme/ThemeProvider';
import AppNavigator from './src/navigation/AppNavigator';

// Forced light mode is intentional and temporary — kept until Phase 4,
// where the centralized theme system (src/theme/) is completed and
// every screen has been audited for Light/Dark/System support. Removing
// this before then would surface the pre-existing dark-mode bugs this
// refactor is specifically designed to fix. Do not remove ahead of
// Phase 4 — see src/theme/ThemeProvider.js for the paired flag.
Appearance.setColorScheme('light');

function AppShell() {
  const theme = useTheme();

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <StatusBar
        barStyle={theme.statusBarStyle}
        backgroundColor="transparent"
        translucent
      />
      <NoteProvider>
        <AppNavigator />
      </NoteProvider>
    </View>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <AppShell />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
