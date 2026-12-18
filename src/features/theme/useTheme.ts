/**
 * Hook for reading and changing the colour mode.
 *
 * @module features/theme/useTheme
 */
import { useContext } from 'react';
import { ThemeContext } from './ThemeContext';
import type { ThemeContextValue } from './theme.types';

/**
 * Returns the current colour mode and functions to change it.
 *
 * @returns The {@link ThemeContextValue} from the nearest {@link features/theme/ThemeProvider!ThemeProvider | ThemeProvider}.
 * @throws Error if called outside a {@link features/theme/ThemeProvider!ThemeProvider | ThemeProvider}.
 *
 * @example
 * ```tsx
 * const { mode, toggleMode } = useTheme();
 * return <button onClick={toggleMode}>{mode === 'dark' ? 'Light' : 'Dark'}</button>;
 * ```
 *
 * @category Theme
 */
export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used inside <ThemeProvider>.');
  return context;
}
