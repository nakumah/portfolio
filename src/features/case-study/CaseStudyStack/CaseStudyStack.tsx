/**
 * The technologies used in a project.
 *
 * @module features/case-study/CaseStudyStack
 */
import { Placeholder, TagList } from '@/components/ui';

/**
 * Props for {@link CaseStudyStack}.
 *
 * @category Case study
 */
export interface CaseStudyStackProps {
  /** Technology names. */
  stack: string[];
  /** Reminder shown in development when `stack` is empty. */
  hint: string;
}

/**
 * The project's stack as tags.
 *
 * @category Case study
 */
export function CaseStudyStack({ stack, hint }: CaseStudyStackProps) {
  if (!stack.length) return <Placeholder hint={hint} />;
  return <TagList labels={stack} ariaLabel="Tech stack" />;
}
