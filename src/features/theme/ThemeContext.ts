/**
 * React context that carries the colour mode through the component tree.
 *
 * @module features/theme/context
 */
import { createContext } from 'react';
import type { ThemeContextValue } from './theme.types';

/**
 * Holds the current {@link ThemeContextValue}. `null` outside a
 * {@link features/theme/ThemeProvider!ThemeProvider | ThemeProvider}; read it with {@link features/theme/useTheme!useTheme | useTheme}, not directly.
 *
 * @category Theme
 */
export const ThemeContext = createContext<ThemeContextValue | null>(null);
