/**
 * Keeps the scroll position sensible as the visitor moves around the site.
 *
 * @module hooks/useScrollToHash
 */
import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router';
import { scrollToId } from '@/lib/scroll';

/**
 * Handles scrolling after every navigation:
 *
 * - With a hash (`/#experience`, `#contact`): scrolls to that element.
 * - New page without a hash: jumps to the top.
 * - Same page, no hash: leaves the scroll position alone.
 *
 * @remarks
 * React Router does not scroll to hashes by itself. The scroll waits one
 * animation frame so the new page has rendered and the target exists.
 * Depending on `location.key` means clicking the same link twice scrolls again.
 *
 * Call it once, in the site layout.
 *
 * @category Hooks
 */
export function useScrollToHash(): void {
  const { pathname, hash, key } = useLocation();
  const previousPathname = useRef(pathname);

  useEffect(() => {
    const pageChanged = previousPathname.current !== pathname;
    previousPathname.current = pathname;

    const frame = requestAnimationFrame(() => {
      if (hash) scrollToId(decodeURIComponent(hash.slice(1)));
      else if (pageChanged) window.scrollTo({ top: 0 });
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash, key]);
}
