/**
 * Featured projects on the home page.
 *
 * @module features/home/sections/SelectedWorkSection
 */
import { ButtonLink, Section, SectionHeading } from '@/components/ui';
import { projects } from '@/content';
import { getFeaturedProjects } from '@/lib/projects';
import { ALL_PROJECTS_PATH, ProjectGrid } from '@/features/projects';

/**
 * Grid of projects marked `featured`, with a link to the full list.
 * Has the id `work`.
 *
 * @category Home
 */
export function SelectedWorkSection() {
  const featured = getFeaturedProjects(projects);
  return (
    <Section id="work" labelledBy="work-heading">
      <SectionHeading
        id="work-heading"
        title="Selected work"
        description="Every project has its own case study page. Pick one to see the problem, what I built and the stack."
        action={<ButtonLink to={ALL_PROJECTS_PATH}>All projects</ButtonLink>}
      />
      <ProjectGrid projects={featured} />
    </Section>
  );
}
