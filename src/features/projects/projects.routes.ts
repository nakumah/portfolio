/**
 * URL helpers for project pages.
 *
 * @module features/projects/routes
 */

/**
 * Path of the page listing every project.
 *
 * @category Projects
 */
export const ALL_PROJECTS_PATH = '/work';

/**
 * Builds the path of a project's case study page.
 *
 * @param slug - The project's slug.
 * @returns e.g. `"/work/mesh-tool"`.
 *
 * @category Projects
 */
export function getCaseStudyPath(slug: string): string {
  return `${ALL_PROJECTS_PATH}/${slug}`;
}
