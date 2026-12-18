/**
 * Constants for the colour mode feature.
 *
 * @module features/theme/constants
 */
import type { ColorMode } from './theme.types';

/**
 * `localStorage` key holding the visitor's chosen mode.
 *
 * @remarks
 * The inline script in `index.html` reads the same key before the first
 * paint. If you rename it, change it there too.
 *
 * @category Theme
 */
export const THEME_STORAGE_KEY = 'site-mode';

/**
 * Mode used when the visitor has never chosen one. Device settings
 * (`prefers-color-scheme`) are deliberately ignored.
 *
 * @category Theme
 */
export const DEFAULT_MODE: ColorMode = 'light';

/**
 * Attribute on `<html>` that switches the design tokens in `src/styles/tokens.css`.
 * Set to `"dark"` for dark mode; removed for light mode.
 *
 * @category Theme
 */
export const MODE_ATTRIBUTE = 'data-mode';
