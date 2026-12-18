/**
 * Shown for any address that doesn't match a page.
 *
 * @module features/not-found/NotFoundPage
 */
import { PageMeta } from '@/components/seo';
import { ButtonLink, Section } from '@/components/ui';
import { ALL_PROJECTS_PATH } from '@/features/projects';

/**
 * A short "page not found" message with links back to the home page and
 * the project list.
 *
 * @remarks
 * Used by the router's catch-all route and by {@link features/case-study/CaseStudyPage!CaseStudyPage | CaseStudyPage} for
 * unknown project slugs.
 *
 * @category Pages
 */
export function NotFoundPage() {
  return (
    <>
      <PageMeta title="Page not found" />
      <Section labelledBy="not-found-heading">
        <h1 id="not-found-heading" className="m-0 text-[clamp(36px,5.2vw,56px)] font-extrabold">
          Page not found
        </h1>
        <p className="mt-4 mb-7 max-w-[36em] text-muted">
          That page doesn’t exist, or it has moved. Try the home page or the full list of projects.
        </p>
        <div className="flex flex-wrap gap-3">
          <ButtonLink to="/" variant="primary">
            Go home
          </ButtonLink>
          <ButtonLink to={ALL_PROJECTS_PATH}>All projects</ButtonLink>
        </div>
      </Section>
    </>
  );
}
