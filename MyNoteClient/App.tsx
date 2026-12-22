import React from 'react';
import { View, StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { NoteProvider } from './src/context/NoteContext';
import { ThemeProvider, useTheme } from './src/theme/ThemeProvider';
import AppNavigator from './src/navigation/AppNavigator';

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
