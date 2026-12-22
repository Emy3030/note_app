/**
 * Single source of truth for theming. This replaces three previously
 * separate, inconsistent theme objects (App.js's `Themes`, HomeScreen's
 * `Themes.dark`, and screens/component/theme/Colors.js — the last one
 * is preserved for now at src/legacy/EditorColors.js since the editor
 * still reads note-background colors from it, and will be folded in
 * here in Phase 4).
 *
 * Phase 2: only `light` is populated and used (App.js still forces
 * light mode per project decision, until every screen has been
 * audited). Phase 4: adds `dark`, wires up ThemeProvider to
 * Appearance/system preference, and removes the forced light lock.
 */
export const lightTheme = {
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

// Placeholder — populated in Phase 4 alongside the full dark-mode audit
// of every screen. Left as an explicit stub (rather than omitted) so
// ThemeProvider's shape doesn't change again when it's filled in.
export const darkTheme = null;

export const themes = { light: lightTheme, dark: darkTheme };
