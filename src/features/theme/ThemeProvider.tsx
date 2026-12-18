/**
 * Provider component for the colour mode.
 *
 * @module features/theme/ThemeProvider
 */
import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { ThemeContext } from './ThemeContext';
import { applyModeToDocument, readStoredMode, writeStoredMode } from './theme.storage';
import type { ColorMode, ThemeContextValue } from './theme.types';

/**
 * Props for {@link ThemeProvider}.
 *
 * @category Theme
 */
export interface ThemeProviderProps {
  /** The app. Everything inside can call {@link features/theme/useTheme!useTheme | useTheme}. */
  children: ReactNode;
}

/**
 * Owns the colour mode state, keeps `<html data-mode>` in sync with it and
 * saves the visitor's choice.
 *
 * @remarks
 * The initial value is read from storage, matching what the inline script in
 * `index.html` already applied, so the page never flashes the wrong mode.
 *
 * @example
 * ```tsx
 * <ThemeProvider>
 *   <App />
 * </ThemeProvider>
 * ```
 *
 * @category Theme
 */
export function ThemeProvider({ children }: ThemeProviderProps) {
  const [mode, setModeState] = useState<ColorMode>(readStoredMode);

  useEffect(() => {
    applyModeToDocument(mode);
  }, [mode]);

  const setMode = useCallback((next: ColorMode) => {
    setModeState(next);
    writeStoredMode(next);
  }, []);

  const toggleMode = useCallback(() => {
    setMode(mode === 'dark' ? 'light' : 'dark');
  }, [mode, setMode]);

  const value = useMemo<ThemeContextValue>(
    () => ({ mode, setMode, toggleMode }),
    [mode, setMode, toggleMode],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
