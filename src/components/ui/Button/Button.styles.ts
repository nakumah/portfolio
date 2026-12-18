/**
 * Shared class names for every button-like element.
 *
 * @module components/ui/Button/styles
 */
import { classNames } from '@/lib/classNames';

/**
 * Visual style of a button.
 *
 * - `primary`: blue gradient fill, for the main action on a screen.
 * - `secondary`: white with a border, for everything else.
 *
 * @category UI
 */
export type ButtonVariant = 'primary' | 'secondary';

const BASE =
  'inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[10px] px-5 font-semibold no-underline transition hover:brightness-105 cursor-pointer';

const VARIANTS: Record<ButtonVariant, string> = {
  primary: 'bg-linear-to-r from-brand-light to-brand-deep text-white',
  secondary: 'border border-line bg-bg text-ink hover:bg-surface',
};

/**
 * Builds the class string for a button.
 *
 * @param variant - Which style to use.
 * @param extra - Optional extra classes appended at the end.
 * @returns A Tailwind class string.
 *
 * @category UI
 */
export function buttonClasses(variant: ButtonVariant, extra?: string): string {
  return classNames(BASE, VARIANTS[variant], extra);
}
