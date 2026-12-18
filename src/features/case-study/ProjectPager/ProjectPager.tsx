/**
 * Previous / next project links at the end of a case study.
 *
 * @module features/case-study/ProjectPager
 */
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import { getCaseStudyPath } from '@/features/projects';
import type { Project } from '@/types';

/**
 * Props for {@link ProjectPager}.
 *
 * @category Case study
 */
export interface ProjectPagerProps {
  /** The project before this one (wraps around from the first). */
  previous: Project;
  /** The project after this one (wraps around from the last). */
  next: Project;
}

/** Shared classes for both pager links. */
const LINK =
  'block rounded-2xl border border-line px-5 py-[18px] text-ink no-underline transition-colors hover:border-brand';

/**
 * Two large links side by side, so visitors can read case studies in a row.
 *
 * @category Case study
 */
export function ProjectPager({ previous, next }: ProjectPagerProps) {
  return (
    <nav aria-label="More projects" className="grid grid-cols-2 gap-4 pb-16">
      <Link to={getCaseStudyPath(previous.slug)} className={LINK}>
        <span className="flex items-center gap-1 text-[13px] text-muted">
          <ArrowLeft className="size-3.5" aria-hidden="true" /> Previous
        </span>
        <span className="font-display font-bold">{previous.title}</span>
      </Link>
      <Link to={getCaseStudyPath(next.slug)} className={`${LINK} text-right`}>
        <span className="flex items-center justify-end gap-1 text-[13px] text-muted">
          Next <ArrowRight className="size-3.5" aria-hidden="true" />
        </span>
        <span className="font-display font-bold">{next.title}</span>
      </Link>
    </nav>
  );
}
