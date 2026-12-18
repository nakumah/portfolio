/**
 * Clickable summary of one project.
 *
 * @module features/projects/ProjectCard
 */
import { Link } from 'react-router';
import { ProjectArt } from '@/components/illustrations';
import { TagList } from '@/components/ui';
import { getCaseStudyPath } from '../projects.routes';
import type { Project } from '@/types';

/**
 * Props for {@link ProjectCard}.
 *
 * @category Projects
 */
export interface ProjectCardProps {
  /** The project to summarise. */
  project: Project;
}

/**
 * A card with the project's picture, category, title, summary and stack.
 * The whole card links to the case study page.
 *
 * @remarks
 * Shows the case study's hero screenshot if there is one, otherwise the
 * drawn {@link ProjectArt} motif.
 *
 * @category Projects
 */
export function ProjectCard({ project }: ProjectCardProps) {
  const { heroImage } = project.caseStudy;

  return (
    <Link
      to={getCaseStudyPath(project.slug)}
      className="group flex w-full flex-col overflow-hidden rounded-2xl border border-line bg-bg text-ink no-underline transition duration-200 hover:-translate-y-[3px] hover:shadow-[0_14px_30px_-18px_rgb(0_26_102/0.45)]"
    >
      <div className="aspect-[16/10] bg-cream">
        {heroImage ? (
          <img src={heroImage.src} alt="" className="h-full w-full object-cover" loading="lazy" />
        ) : (
          <ProjectArt motif={project.motif} />
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 px-[18px] pt-4 pb-5">
        <span className="text-[13px] font-semibold text-brand">{project.category}</span>
        <h3 className="m-0 text-[19px] font-bold">{project.title}</h3>
        <p className="m-0 text-[15px] text-muted">{project.summary}</p>
        <TagList labels={project.stack} ariaLabel="Tech stack" className="mt-auto pt-1.5" />
      </div>
    </Link>
  );
}
