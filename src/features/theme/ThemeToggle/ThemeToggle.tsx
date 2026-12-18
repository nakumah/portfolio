/**
 * The light/dark switch in the site header.
 *
 * @module features/theme/ThemeToggle
 */
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../useTheme';

/**
 * Icon button that switches between light and dark mode.
 *
 * @remarks
 * Shows a moon in light mode (meaning "go dark") and a sun in dark mode.
 * The accessible label always names the mode it switches *to*.
 *
 * @category Theme
 */
export function ThemeToggle() {
  const { mode, toggleMode } = useTheme();
  const isDark = mode === 'dark';
  const label = isDark ? 'Switch to light mode' : 'Switch to dark mode';
  const Icon = isDark ? Sun : Moon;

  return (
    <button
      type="button"
      onClick={toggleMode}
      aria-label={label}
      title={label}
      className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-[10px] border border-line bg-bg text-ink transition-colors hover:bg-surface"
    >
      <Icon className="size-5" aria-hidden="true" />
    </button>
  );
}
