/**
 * Reading, saving and applying the colour mode.
 *
 * @remarks
 * Storage can be unavailable (private browsing, blocked cookies), so every
 * access is wrapped in `try`/`catch` and falls back to {@link DEFAULT_MODE}.
 *
 * @module features/theme/storage
 */
import { DEFAULT_MODE, MODE_ATTRIBUTE, THEME_STORAGE_KEY } from './theme.constants';
import type { ColorMode } from './theme.types';

/**
 * Reads the saved mode.
 *
 * @returns The saved mode, or {@link DEFAULT_MODE} if nothing valid is saved.
 *
 * @category Theme
 */
export function readStoredMode(): ColorMode {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY) === 'dark' ? 'dark' : DEFAULT_MODE;
  } catch {
    return DEFAULT_MODE;
  }
}

/**
 * Saves the mode for the next visit. Fails silently if storage is blocked.
 *
 * @param mode - The mode to remember.
 *
 * @category Theme
 */
export function writeStoredMode(mode: ColorMode): void {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, mode);
  } catch {
    // Storage blocked: the choice simply isn't remembered.
  }
}

/**
 * Applies a mode to the page by setting or removing `data-mode` on `<html>`.
 *
 * @param mode - The mode to show.
 *
 * @category Theme
 */
export function applyModeToDocument(mode: ColorMode): void {
  const root = document.documentElement;
  if (mode === 'dark') root.setAttribute(MODE_ATTRIBUTE, 'dark');
  else root.removeAttribute(MODE_ATTRIBUTE);
}
