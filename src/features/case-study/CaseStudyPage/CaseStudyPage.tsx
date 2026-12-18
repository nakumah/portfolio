/**
 * The `/work/:slug` page.
 *
 * @module features/case-study/CaseStudyPage
 */
import { useParams } from 'react-router';
import { PageMeta } from '@/components/seo';
import { Container } from '@/components/ui';
import { projects } from '@/content';
import { NotFoundPage } from '@/features/not-found';
import { IS_DEVELOPMENT } from '@/lib/env';
import { findProjectBySlug, getAdjacentProjects } from '@/lib/projects';
import { getVisibleSections } from '../caseStudy.sections';
import { CaseStudyCover } from '../CaseStudyCover';
import { CaseStudyHeader } from '../CaseStudyHeader';
import { CaseStudyToc } from '../CaseStudyToc';
import { ProjectPager } from '../ProjectPager';
import { CaseStudyBody } from './CaseStudyBody';

/**
 * Looks up the project from the `:slug` in the URL and shows its case study:
 * header, cover image, table of contents, sections and previous/next links.
 *
 * @remarks
 * - Unknown slugs show the {@link NotFoundPage}.
 * - In development every section is shown, with reminders for empty ones.
 *   In production empty sections (and their table of contents entries) are left out.
 *
 * @category Pages
 */
export function CaseStudyPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = findProjectBySlug(projects, slug);

  if (!project) return <NotFoundPage />;

  const sections = getVisibleSections(project, IS_DEVELOPMENT);
  const { previous, next } = getAdjacentProjects(projects, project);

  return (
    <Container>
      <PageMeta title={project.title} description={project.summary} />
      <CaseStudyHeader project={project} />
      <CaseStudyCover project={project} />
      <div className="grid gap-[clamp(24px,5vw,72px)] py-14 min-[820px]:grid-cols-[minmax(0,220px)_minmax(0,1fr)]">
        <CaseStudyToc sections={sections} />
        <CaseStudyBody project={project} sections={sections} />
      </div>
      <ProjectPager previous={previous} next={next} />
    </Container>
  );
}
