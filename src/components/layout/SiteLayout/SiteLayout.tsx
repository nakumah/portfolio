/**
 * The frame around every page.
 *
 * @module components/layout/SiteLayout
 */
import { Outlet } from 'react-router';
import { ContactSection } from '@/features/contact';
import { useScrollToHash } from '@/hooks/useScrollToHash';
import { PageTransition } from '../PageTransition';
import { SiteFooter } from '../SiteFooter';
import { SiteHeader } from '../SiteHeader';

/**
 * Header, the current page, the contact section and the footer.
 *
 * @remarks
 * Used as the parent route in `src/app/router.tsx`; React Router renders the
 * matched page in place of `<Outlet />`. The contact section sits here, not on
 * each page, so every page ends with a way to get in touch.
 *
 * @category Layout
 */
export function SiteLayout() {
  useScrollToHash();
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-20 focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-bg"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <PageTransition>
          <Outlet />
        </PageTransition>
      </main>
      <ContactSection />
      <SiteFooter />
    </>
  );
}
