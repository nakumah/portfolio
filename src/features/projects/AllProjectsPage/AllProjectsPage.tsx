/**
 * The `/work` page: every project, filterable by category.
 *
 * @module features/projects/AllProjectsPage
 */
import { useMemo, useState } from 'react';
import { PageMeta } from '@/components/seo';
import { Breadcrumbs, Section, SectionHeading } from '@/components/ui';
import { projects } from '@/content';
import {
  ALL_CATEGORIES,
  filterProjectsByCategory,
  getCategoryFilters,
  type CategoryFilterValue,
} from '@/lib/projects';
import { CategoryFilter } from '../CategoryFilter';
import { ProjectGrid } from '../ProjectGrid';

/**
 * Lists every project with category filter buttons.
 *
 * @remarks
 * The filter is local state: it resets when the visitor leaves the page.
 *
 * @category Pages
 */
export function AllProjectsPage() {
  const [filter, setFilter] = useState<CategoryFilterValue>(ALL_CATEGORIES);
  const options = useMemo(() => getCategoryFilters(projects), []);
  const visible = useMemo(() => filterProjectsByCategory(projects, filter), [filter]);

  return (
    <>
      <PageMeta
        title="All projects"
        description="Research, desktop, web and mobile projects by Ndeh Akumah, each with its own case study."
      />
      <Section labelledBy="all-projects-heading">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'All projects' }]} />
        <SectionHeading
          id="all-projects-heading"
          level="h1"
          title="All projects"
          description={`${projects.length} projects across research, desktop and web. Filter by type.`}
        />
        <CategoryFilter options={options} selected={filter} onChange={setFilter} />
        <ProjectGrid projects={visible} />
      </Section>
    </>
  );
}
