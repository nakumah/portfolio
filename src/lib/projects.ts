/**
 * Pure helper functions for looking up and filtering projects.
 *
 * @remarks
 * These take the project list as an argument instead of importing it, so they
 * are easy to test and reuse.
 *
 * @module lib/projects
 */
import type { Project, ProjectCategory } from '@/types';

/**
 * Value of the "show everything" filter on the All projects page.
 *
 * @category Projects
 */
export const ALL_CATEGORIES = 'All' as const;

/**
 * A category filter value: a real category, or {@link ALL_CATEGORIES}.
 *
 * @category Projects
 */
export type CategoryFilterValue = ProjectCategory | typeof ALL_CATEGORIES;

/**
 * Finds a project by its slug.
 *
 * @param projects - The list to search.
 * @param slug - The slug from the URL, e.g. `"mesh-tool"`.
 * @returns The matching project, or `undefined` if none matches.
 *
 * @example
 * ```ts
 * findProjectBySlug(projects, 'mesh-tool')?.title; // "3D Mesh Manipulation Tool"
 * ```
 *
 * @category Projects
 */
export function findProjectBySlug(
  projects: Project[],
  slug: string | undefined,
): Project | undefined {
  if (!slug) return undefined;
  return projects.find((project) => project.slug === slug);
}

/**
 * Returns the projects before and after the given one, wrapping around the
 * ends of the list. Used for the previous/next links on case study pages.
 *
 * @param projects - The ordered project list.
 * @param current - The project currently shown. Must be in `projects`.
 * @returns The previous and next projects. With a single project, both are that project.
 *
 * @category Projects
 */
export function getAdjacentProjects(
  projects: Project[],
  current: Project,
): { previous: Project; next: Project } {
  const index = projects.indexOf(current);
  const count = projects.length;
  return {
    previous: projects[(index - 1 + count) % count],
    next: projects[(index + 1) % count],
  };
}

/**
 * Lists the distinct categories in the order they first appear, preceded by
 * {@link ALL_CATEGORIES}.
 *
 * @param projects - The project list.
 * @returns e.g. `["All", "Research", "Desktop", "Web & mobile"]`.
 *
 * @category Projects
 */
export function getCategoryFilters(projects: Project[]): CategoryFilterValue[] {
  const categories = new Set(projects.map((project) => project.category));
  return [ALL_CATEGORIES, ...categories];
}

/**
 * Keeps only the projects in the chosen category.
 *
 * @param projects - The project list.
 * @param filter - A category, or {@link ALL_CATEGORIES} to keep everything.
 * @returns A new array; the input is not changed.
 *
 * @category Projects
 */
export function filterProjectsByCategory(
  projects: Project[],
  filter: CategoryFilterValue,
): Project[] {
  if (filter === ALL_CATEGORIES) return [...projects];
  return projects.filter((project) => project.category === filter);
}

/**
 * Returns the projects marked `featured`, for the home page grid.
 *
 * @param projects - The project list.
 * @returns Featured projects, in their original order.
 *
 * @category Projects
 */
export function getFeaturedProjects(projects: Project[]): Project[] {
  return projects.filter((project) => project.featured);
}
