/**
 * Sticky header shown on every page.
 *
 * @module components/layout/SiteHeader
 */
import { profile } from '@/content';
import { ThemeToggle } from '@/features/theme';
import { Container } from '@/components/ui';
import { Logo } from '../Logo';
import { MainNav } from '../MainNav';

/**
 * Logo, navigation, resume download and the light/dark toggle.
 *
 * @remarks
 * Stays at the top while scrolling, with a translucent blurred background.
 *
 * @category Layout
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-bg/90 backdrop-blur-md">
      <Container className="flex h-[68px] items-center gap-2">
        <Logo />
        <div className="ml-auto flex items-center gap-1">
          <MainNav />
          <a
            href={profile.resumePath}
            download={profile.resumeFileName}
            className="ml-1.5 flex min-h-11 items-center rounded-lg bg-brand px-3.5 font-semibold text-on-brand no-underline hover:brightness-110"
          >
            Resume
          </a>
          <ThemeToggle />
        </div>
      </Container>
    </header>
  );
}
