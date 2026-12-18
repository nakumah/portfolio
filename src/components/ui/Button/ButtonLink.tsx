/**
 * Button-styled link to a page inside the site.
 *
 * @module components/ui/Button/ButtonLink
 */
import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { buttonClasses, type ButtonVariant } from './Button.styles';

/**
 * Props for {@link ButtonLink}.
 *
 * @category UI
 */
export interface ButtonLinkProps {
  /** Router destination, e.g. `"/work"` or `"/#work"`. */
  to: string;
  /** Visual style. Defaults to `"secondary"`. */
  variant?: ButtonVariant;
  /** Button text and optional icon. */
  children: ReactNode;
}

/**
 * A React Router `<Link>` that looks like a button. Use it for navigation
 * within the site; use {@link components/ui/Button/ButtonAnchor!ButtonAnchor | ButtonAnchor} for files and external sites.
 *
 * @example
 * ```tsx
 * <ButtonLink to="/work" variant="primary">See all projects</ButtonLink>
 * ```
 *
 * @category UI
 */
export function ButtonLink({ to, variant = 'secondary', children }: ButtonLinkProps) {
  return (
    <Link to={to} className={buttonClasses(variant)}>
      {children}
    </Link>
  );
}
