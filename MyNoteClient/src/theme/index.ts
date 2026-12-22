/**
 * Single source of truth for theming — light, dark, and (via
 * ThemeProvider) system-follow. This is the one thing every screen's
 * app-chrome colors (background, text, borders, the search bar, etc.)
 * should read from.
 *
 * This is deliberately separate from src/legacy/noteColorPalettes.ts
 * (formerly EditorColors) — that's the palette a person picks for an
 * individual note's background (purple, sunset, forest...), a content
 * customization feature. This file is the app's own light/dark/system
 * chrome. Conflating the two would mean "I want a purple note" and "my
 * phone is in dark mode" fight over the same knob, which is not what
 * either feature is for.
 */
import { ViewStyle } from 'react-native';

export interface Theme {
  mode: 'light' | 'dark';
  colors: {
    background: string;
    surface: string;
    text: string;
    subText: string;
    border: string;
    placeholder: string;
    primary: string;
    danger: string;
  };
  typography: {
    fontFamily: string | undefined;
    sizes: { xs: number; sm: number; md: number; lg: number; xl: number; xxl: number };
    weights: { regular: string; medium: string; bold: string };
  };
  spacing: { xs: number; sm: number; md: number; lg: number; xl: number };
  radius: { sm: number; md: number; lg: number; full: number };
  shadow: { card: ViewStyle };
  statusBarStyle: 'dark-content' | 'light-content';
}

export const lightTheme: Theme = {
  mode: 'light',
  colors: {
    background: '#FFFFFF',
    surface: '#F7F7F9',
    text: '#000000',
    subText: '#777777',
    border: '#ececec',
    placeholder: '#bcb6b6',
    primary: '#4F6EF7',
    danger: '#E15353',
  },
  typography: {
    fontFamily: undefined, // system default until a brand font is chosen
    sizes: { xs: 12, sm: 14, md: 16, lg: 20, xl: 24, xxl: 32 },
    weights: { regular: '400', medium: '500', bold: '700' },
  },
  spacing: { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 },
  radius: { sm: 6, md: 12, lg: 20, full: 999 },
  shadow: {
    card: {
      shadowColor: '#000',
      shadowOpacity: 0.08,
      shadowRadius: 8,
      shadowOffset: { width: 0, height: 2 },
      elevation: 2,
    },
  },
  statusBarStyle: 'dark-content',
};

export const darkTheme: Theme = {
  mode: 'dark',
  colors: {
    background: '#121212',
    surface: '#1E1E1E',
    text: '#FFFFFF',
    subText: '#AAAAAA',
    border: '#2C2C2C',
    placeholder: '#6b6b6b',
    primary: '#7C90FF', // lightened from lightTheme.primary for AA contrast on a dark surface
    danger: '#FF6B6B', // lightened from lightTheme.danger for the same reason
  },
  typography: lightTheme.typography, // type scale/weights don't change between modes
  spacing: lightTheme.spacing,
  radius: lightTheme.radius,
  shadow: {
    // Shadows read as a soft glow on light backgrounds; on a near-black
    // background the same shadowColor is invisible, so dark mode relies
    // on the `elevation` (Android) / a subtle border instead — 0 opacity
    // here rather than deleting the key, so consumers don't need an
    // extra branch to check whether `shadow.card` exists.
    card: {
      shadowColor: '#000',
      shadowOpacity: 0,
      shadowRadius: 0,
      shadowOffset: { width: 0, height: 0 },
      elevation: 2,
    },
  },
  statusBarStyle: 'light-content',
};

export const themes = { light: lightTheme, dark: darkTheme };
