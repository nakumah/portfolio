/**
 * Types for the colour mode feature.
 *
 * @module features/theme/types
 */

/**
 * The two colour modes. `light` is always the default.
 *
 * @category Theme
 */
export type ColorMode = 'light' | 'dark';

/**
 * What {@link features/theme/useTheme!useTheme | useTheme} returns.
 *
 * @category Theme
 */
export interface ThemeContextValue {
  /** The mode currently applied to the page. */
  mode: ColorMode;
  /** Switches to the given mode and remembers it for the next visit. */
  setMode: (mode: ColorMode) => void;
  /** Switches light to dark or dark to light, and remembers it. */
  toggleMode: () => void;
}
