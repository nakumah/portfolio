/**
 * The header's list of page and section links.
 *
 * @module components/layout/MainNav
 */
import { Link } from 'react-router';
import { navItems } from '@/content';
import { classNames } from '@/lib/classNames';

/**
 * Renders {@link navItems} as a horizontal list.
 *
 * @remarks
 * Below 720px only items with `showOnMobile` stay visible, to keep the
 * header on one line. Section links (e.g. "Experience") still work from any
 * page: they return to the home page and scroll there.
 *
 * @category Layout
 */
export function MainNav() {
  return (
    <nav aria-label="Main">
      <ul className="m-0 flex list-none items-center gap-1 p-0">
        {navItems.map((item) => (
          <li key={item.to} className={classNames(!item.showOnMobile && 'max-[720px]:hidden')}>
            <Link
              to={item.to}
              className="flex min-h-11 items-center rounded-lg px-3 font-medium text-ink no-underline hover:bg-surface"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
