/**
 * Top of a case study page.
 *
 * @module features/case-study/CaseStudyHeader
 */
import { Breadcrumbs } from '@/components/ui';
import { ALL_PROJECTS_PATH } from '@/features/projects';
import type { Project } from '@/types';
import { CaseStudyMeta } from '../CaseStudyMeta';

/**
 * Props for {@link CaseStudyHeader}.
 *
 * @category Case study
 */
export interface CaseStudyHeaderProps {
  /** The project being described. */
  project: Project;
}

/**
 * Breadcrumbs, the project title (the page's `<h1>`), its summary and the
 * {@link CaseStudyMeta} facts row.
 *
 * @category Case study
 */
export function CaseStudyHeader({ project }: CaseStudyHeaderProps) {
  return (
    <header className="pt-[clamp(36px,5vw,64px)] pb-7">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Projects', to: ALL_PROJECTS_PATH },
          { label: project.title },
        ]}
      />
      <h1 className="m-0 text-[clamp(36px,5.2vw,56px)] font-extrabold">{project.title}</h1>
      <p className="mt-4 mb-0 max-w-[38em] text-[clamp(17px,1.6vw,20px)] text-muted">
        {project.summary}
      </p>
      <CaseStudyMeta project={project} />
    </header>
  );
}
