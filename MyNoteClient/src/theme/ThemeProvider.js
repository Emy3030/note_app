import React, { createContext, useContext } from 'react';
import { lightTheme } from './index';

const ThemeContext = createContext(lightTheme);

/**
 * Phase 2: always provides `lightTheme`, matching the existing forced
 * `Appearance.setColorScheme('light')` lock in App.js. Both are removed
 * together in Phase 4, once dark mode has been audited screen-by-screen —
 * removing one without the other would leave the app in a half-dark,
 * unreadable state, which is exactly the bug this refactor exists to fix.
 *
 * Phase 4 turns this into: read Appearance / a user-selected preference,
 * pick lightTheme or darkTheme, expose a `themeMode` + setter for the
 * settings screen.
 */
export const ThemeProvider = ({ children }) => (
  <ThemeContext.Provider value={lightTheme}>{children}</ThemeContext.Provider>
);

export const useTheme = () => useContext(ThemeContext);
