/**
 * "On this page" links beside the case study body.
 *
 * @module features/case-study/CaseStudyToc
 */
import { Link } from 'react-router';
import type { CaseStudySectionConfig } from '../caseStudy.sections';

/**
 * Props for {@link CaseStudyToc}.
 *
 * @category Case study
 */
export interface CaseStudyTocProps {
  /** The sections shown on the page, in order. */
  sections: CaseStudySectionConfig[];
}

/**
 * A sticky list of links to each section. Hidden below 820px, where the
 * page is a single column.
 *
 * @remarks
 * Links are `#id` hashes on the current page; `useScrollToHash` handles the
 * scrolling.
 *
 * @category Case study
 */
export function CaseStudyToc({ sections }: CaseStudyTocProps) {
  return (
    <nav aria-label="On this page" className="sticky top-24 hidden self-start min-[820px]:block">
      <ul className="m-0 grid list-none gap-0.5 p-0">
        {sections.map((section) => (
          <li key={section.id}>
            <Link
              to={`#${section.id}`}
              className="block py-1.5 text-[15px] text-muted no-underline hover:text-brand"
            >
              {section.title}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
