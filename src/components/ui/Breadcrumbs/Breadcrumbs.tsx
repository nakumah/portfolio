/**
 * "Home / Projects / Current page" trail.
 *
 * @module components/ui/Breadcrumbs
 */
import { Fragment } from 'react';
import { Link } from 'react-router';

/**
 * One step in the trail. Steps without `to` are shown as plain text
 * (normally the current page).
 *
 * @category UI
 */
export interface Crumb {
  /** Text shown. */
  label: string;
  /** Router destination. Omit for the current page. */
  to?: string;
}

/**
 * Props for {@link Breadcrumbs}.
 *
 * @category UI
 */
export interface BreadcrumbsProps {
  /** Steps from the home page down to the current page. */
  items: Crumb[];
}

/**
 * Navigation trail shown above page headings.
 *
 * @category UI
 */
export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4 text-[15px] text-muted">
      {items.map((item, index) => (
        <Fragment key={item.label}>
          {index > 0 && <span aria-hidden="true"> / </span>}
          {item.to ? (
            <Link to={item.to} className="text-muted">
              {item.label}
            </Link>
          ) : (
            <span aria-current="page">{item.label}</span>
          )}
        </Fragment>
      ))}
    </nav>
  );
}
