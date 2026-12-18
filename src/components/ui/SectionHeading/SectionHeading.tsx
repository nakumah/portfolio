/**
 * Heading row at the top of a section.
 *
 * @module components/ui/SectionHeading
 */
import type { ReactNode } from 'react';

/**
 * Props for {@link SectionHeading}.
 *
 * @category UI
 */
export interface SectionHeadingProps {
  /** Id for the heading, so the section can reference it. */
  id: string;
  /** Heading text. */
  title: string;
  /** Optional sentence under the heading. */
  description?: string;
  /** Optional element on the right, e.g. an "All projects" button. */
  action?: ReactNode;
  /** Use `h1` on standalone pages; `h2` (default) inside the home page. */
  level?: 'h1' | 'h2';
}

/**
 * Section title with an optional description and action, laid out in a row
 * that wraps on small screens.
 *
 * @category UI
 */
export function SectionHeading({
  id,
  title,
  description,
  action,
  level = 'h2',
}: SectionHeadingProps) {
  const Heading = level;
  const size = level === 'h1' ? 'text-[clamp(36px,5.2vw,56px)]' : 'text-[clamp(28px,3.4vw,40px)]';

  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <Heading id={id} className={`m-0 font-extrabold ${size}`}>
          {title}
        </Heading>
        {description && <p className="mt-2.5 mb-0 max-w-[40em] text-muted">{description}</p>}
      </div>
      {action}
    </div>
  );
}
