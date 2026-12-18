/**
 * Types describing portfolio projects and their case studies.
 *
 * @module types/project
 */

/**
 * The broad kind of a project. Used for the filter buttons on the
 * "All projects" page.
 *
 * @category Content types
 */
export type ProjectCategory = 'Research' | 'Desktop' | 'Web & mobile';

/**
 * The name of the drawn illustration used for a project until a real
 * screenshot exists. Each motif lives in
 * `src/components/illustrations/ProjectArt/motifs/`.
 *
 * @category Content types
 */
export type ArtMotif =
  'wellbore' | 'waves' | 'bars' | 'mesh' | 'graph' | 'code' | 'chat' | 'cubes' | 'music' | 'chart';

/**
 * An external link attached to a project, such as source code or a live demo.
 *
 * @category Content types
 */
export interface ProjectLink {
  /** Text shown for the link, e.g. `"GitHub"` or `"Live demo"`. */
  label: string;
  /** Full URL, including `https://`. */
  href: string;
}

/**
 * One image in a case study gallery or hero.
 *
 * @category Content types
 */
export interface ProjectImage {
  /** Image path relative to `public/`, e.g. `"/images/projects/mesh-tool/1.png"`. */
  src: string;
  /** Description for screen readers. Describe what the image shows. */
  alt: string;
  /** Optional caption shown under the image. */
  caption?: string;
}

/**
 * The long-form body of a project's case study page.
 *
 * @remarks
 * Every field is optional so a project can start with only a summary and grow
 * over time. In development, a missing section shows a dashed placeholder box
 * as a reminder; in a production build it is hidden.
 *
 * @category Content types
 */
export interface CaseStudy {
  /** What the project is and who it is for. One string per paragraph. */
  overview?: string[];
  /** The problem the project solves. One string per paragraph. */
  problem?: string[];
  /** Key features and decisions. One string per bullet point. */
  built?: string[];
  /** Results, lessons learned and next steps. One string per paragraph. */
  outcome?: string[];
  /** Screenshot shown at the top of the page. Falls back to the project's {@link ArtMotif}. */
  heroImage?: ProjectImage;
  /** Extra screenshots shown at the bottom of the page. */
  gallery?: ProjectImage[];
}

/**
 * A single portfolio project.
 *
 * @example
 * ```ts
 * const project: Project = {
 *   slug: 'mesh-tool',
 *   title: '3D Mesh Manipulation Tool',
 *   summary: 'Load, inspect and edit 3D meshes.',
 *   category: 'Desktop',
 *   period: 'Personal project',
 *   role: 'Solo developer',
 *   stack: ['C++', 'OpenGL'],
 *   motif: 'mesh',
 *   featured: true,
 *   links: [],
 *   caseStudy: {},
 * };
 * ```
 *
 * @category Content types
 */
export interface Project {
  /** URL-safe id, used in the address `/work/<slug>`. Must be unique. */
  slug: string;
  /** Project name shown on cards and as the case study heading. */
  title: string;
  /** One-sentence description shown on cards and under the case study heading. */
  summary: string;
  /** Kind of project, used for filtering. */
  category: ProjectCategory;
  /** When it was built, e.g. `"2022 – present"` or `"Personal project"`. */
  period: string;
  /** The owner's role, e.g. `"Solo developer"`. */
  role: string;
  /** Technologies used, shown as tags. */
  stack: string[];
  /** Illustration shown until a real screenshot is added. */
  motif: ArtMotif;
  /** Whether the project appears in the "Selected work" grid on the home page. */
  featured: boolean;
  /** Source code, demo or write-up links. May be empty. */
  links: ProjectLink[];
  /** Long-form content for the case study page. */
  caseStudy: CaseStudy;
}
