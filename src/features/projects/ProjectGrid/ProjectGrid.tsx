/**
 * Responsive grid of project cards.
 *
 * @module features/projects/ProjectGrid
 */
import type { Project } from '@/types';
import { ProjectCard } from '../ProjectCard';

/**
 * Props for {@link ProjectGrid}.
 *
 * @category Projects
 */
export interface ProjectGridProps {
  /** Projects to show, in order. */
  projects: Project[];
}

/**
 * Lays out {@link ProjectCard}s in as many columns as fit (each at least
 * 270px wide), down to one column on phones.
 *
 * @category Projects
 */
export function ProjectGrid({ projects }: ProjectGridProps) {
  return (
    <ul className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(min(100%,270px),1fr))] gap-5 p-0">
      {projects.map((project) => (
        <li key={project.slug} className="flex">
          <ProjectCard project={project} />
        </li>
      ))}
    </ul>
  );
}
