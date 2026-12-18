/**
 * Footer shown on every page.
 *
 * @module components/layout/SiteFooter
 */
import { profile } from '@/content';
import { Container } from '@/components/ui';

/**
 * Copyright line and location. The year updates automatically.
 *
 * @category Layout
 */
export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line py-7 text-sm text-muted">
      <Container className="flex flex-wrap justify-between gap-3">
        <span>
          © {year} {profile.name}
        </span>
        <span>{profile.location}, Canada</span>
      </Container>
    </footer>
  );
}
