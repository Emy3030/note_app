import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  ReactNode,
} from 'react';
import { Appearance, ColorSchemeName } from 'react-native';
import { lightTheme, darkTheme, Theme } from './index';

export type ThemeMode = 'light' | 'dark' | 'system';

interface ThemeContextValue {
  theme: Theme;
  themeMode: ThemeMode;
  setThemeMode: (mode: ThemeMode) => void;
}

function resolveTheme(mode: ThemeMode, systemScheme: ColorSchemeName): Theme {
  const effective = mode === 'system' ? systemScheme : mode;
  return effective === 'dark' ? darkTheme : lightTheme;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: lightTheme,
  themeMode: 'system',
  setThemeMode: () => {},
});

/**
 * Reads the device's light/dark preference via Appearance and reacts
 * live if it changes while the app is open (e.g. a scheduled dark-mode
 * switch at sunset). Defaults to 'system' — a person can override to a
 * fixed 'light' or 'dark' via setThemeMode, which a future Settings
 * screen will expose; not persisted across app restarts yet (no local
 * storage layer exists until Phase 7's SQLite work — that's a
 * reasonable thing to wire up alongside it, not before).
 */
export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [themeMode, setThemeMode] = useState<ThemeMode>('system');
  const [systemScheme, setSystemScheme] = useState<ColorSchemeName>(
    Appearance.getColorScheme(),
  );

  useEffect(() => {
    const subscription = Appearance.addChangeListener(({ colorScheme }) => {
      setSystemScheme(colorScheme);
    });
    return () => subscription.remove();
  }, []);

  const theme = useMemo(
    () => resolveTheme(themeMode, systemScheme),
    [themeMode, systemScheme],
  );

  const value = useMemo(
    () => ({ theme, themeMode, setThemeMode }),
    [theme, themeMode],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

/** Returns just the resolved Theme — what almost every screen wants. */
export const useTheme = (): Theme => useContext(ThemeContext).theme;

/** Returns the full context — for a future Settings screen to read/change the mode. */
export const useThemeMode = (): ThemeContextValue => useContext(ThemeContext);
