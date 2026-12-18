/**
 * Button-styled plain link, for files and other websites.
 *
 * @module components/ui/Button/ButtonAnchor
 */
import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { buttonClasses, type ButtonVariant } from './Button.styles';

/**
 * Props for {@link ButtonAnchor}. Accepts every normal `<a>` attribute
 * (`href`, `download`, `target`, ...) plus a `variant`.
 *
 * @category UI
 */
export interface ButtonAnchorProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Visual style. Defaults to `"secondary"`. */
  variant?: ButtonVariant;
  /** Button text and optional icon. */
  children: ReactNode;
}

/**
 * An `<a>` that looks like a button. Use it to download a file or open
 * another website.
 *
 * @example
 * ```tsx
 * <ButtonAnchor href="/resume.pdf" download>Download resume</ButtonAnchor>
 * ```
 *
 * @category UI
 */
export function ButtonAnchor({
  variant = 'secondary',
  className,
  children,
  ...rest
}: ButtonAnchorProps) {
  return (
    <a className={buttonClasses(variant, className)} {...rest}>
      {children}
    </a>
  );
}
