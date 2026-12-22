/**
 * Search engine and link preview text for every page.
 *
 * @remarks
 * Also read by the Vite config, so imports here must be relative (type-only
 * imports may use `@/`).
 *
 * @module content/seo
 */
import type { Project } from '@/types';
import { ALL_PROJECTS_PATH, getCaseStudyPath } from '../features/projects/projects.routes';
import type { PageDescription, SiteDescription } from '../lib/pageMeta';
import { profile } from './profile';
import { projects } from './projects';

/**
 * Site-wide details. The image is a 1200x630 crop of the profile photo.
 *
 * @category Content
 */
export const site: SiteDescription = {
  url: 'https://ndehakumah.com',
  name: profile.name,
  homeTitle: `${profile.name} · ${profile.title}`,
  image: {
    path: '/og-image.jpg',
    type: 'image/jpeg',
    width: 1200,
    height: 630,
    alt: `Portrait of ${profile.name}`,
  },
};

/**
 * The home page.
 *
 * @category Content
 */
export const homeMeta: PageDescription = {
  path: '/',
  description:
    'Ndeh Akumah, software engineer in Vancouver, BC. Engineering software, data integration systems, REST APIs and 3D tools.',
};

/**
 * The "All projects" page.
 *
 * @category Content
 */
export const allProjectsMeta: PageDescription = {
  path: ALL_PROJECTS_PATH,
  title: 'All projects',
  description:
    'Research, desktop, web and mobile projects by Ndeh Akumah, each with its own case study.',
};

/**
 * Describes a project's case study page.
 *
 * @param project - The project shown on the page.
 * @returns Its title, summary and address.
 *
 * @category Content
 */
export function getProjectMeta(project: Project): PageDescription {
  return {
    path: getCaseStudyPath(project.slug),
    title: project.title,
    description: project.summary,
  };
}

/**
 * Every page that gets its own HTML file at build time, besides the home page.
 *
 * @category Content
 */
export const subPages: PageDescription[] = [allProjectsMeta, ...projects.map(getProjectMeta)];
