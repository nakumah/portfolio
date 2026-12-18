/**
 * Renders a section's text as paragraphs or bullets.
 *
 * @module features/case-study/CaseStudyTextSection
 */
import { Placeholder } from '@/components/ui';
import type { TextSectionFormat } from '../caseStudy.sections';

/**
 * Props for {@link CaseStudyTextSection}.
 *
 * @category Case study
 */
export interface CaseStudyTextSectionProps {
  /** The strings to show. Empty or missing shows the placeholder. */
  items?: string[];
  /** Paragraphs or bullet points. */
  format: TextSectionFormat;
  /** Reminder shown in development when `items` is empty. */
  hint: string;
}

/**
 * Body of a text section: one paragraph or one bullet per string, or a
 * {@link Placeholder} if there is nothing yet.
 *
 * @category Case study
 */
export function CaseStudyTextSection({ items, format, hint }: CaseStudyTextSectionProps) {
  if (!items?.length) return <Placeholder hint={hint} />;

  if (format === 'bullets') {
    return (
      <ul className="m-0 pl-5 text-muted">
        {items.map((item) => (
          <li key={item} className="my-1.5">
            {item}
          </li>
        ))}
      </ul>
    );
  }

  return (
    <>
      {items.map((item) => (
        <p key={item} className="mt-0 mb-3 text-muted">
          {item}
        </p>
      ))}
    </>
  );
}
