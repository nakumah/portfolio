/**
 * Colour mode feature: light by default, dark only by manual toggle.
 *
 * @remarks
 * - {@link ThemeProvider} wraps the app and owns the state.
 * - {@link useTheme} reads or changes the mode.
 * - {@link ThemeToggle} is the header button.
 *
 * @module features/theme
 */
export { DEFAULT_MODE, THEME_STORAGE_KEY } from './theme.constants';
export type { ColorMode, ThemeContextValue } from './theme.types';
export { ThemeProvider } from './ThemeProvider';
export { ThemeToggle } from './ThemeToggle';
export { useTheme } from './useTheme';
