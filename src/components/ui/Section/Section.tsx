/**
 * A full-width band of the page.
 *
 * @module components/ui/Section
 */
import type { ReactNode } from 'react';
import { classNames } from '@/lib/classNames';
import { Container } from '../Container';

/**
 * Background of a {@link Section}.
 *
 * - `plain`: white page background.
 * - `tinted`: off-white band, used to separate alternating sections.
 *
 * @category UI
 */
export type SectionTone = 'plain' | 'tinted';

/**
 * Props for {@link Section}.
 *
 * @category UI
 */
export interface SectionProps {
  /** Element id, used for `/#id` links from the header. */
  id?: string;
  /** Background. Defaults to `"plain"`. */
  tone?: SectionTone;
  /** Section content. Already wrapped in a {@link Container}. */
  children: ReactNode;
  /** Id of the heading that names this section, for screen readers. */
  labelledBy?: string;
}

/**
 * A full-width band with vertical padding and a centred {@link Container}.
 *
 * @example
 * ```tsx
 * <Section id="skills" tone="tinted" labelledBy="skills-heading">...</Section>
 * ```
 *
 * @category UI
 */
export function Section({ id, tone = 'plain', children, labelledBy }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={classNames('py-[clamp(48px,7vw,96px)]', tone === 'tinted' && 'bg-surface')}
    >
      <Container>{children}</Container>
    </section>
  );
}
