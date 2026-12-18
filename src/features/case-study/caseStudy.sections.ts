/**
 * Which sections a case study page has, in what order, and how each is shown.
 *
 * @module features/case-study/sections
 */
import type { CaseStudy, Project } from '@/types';

/**
 * How a text section's strings are rendered.
 *
 * - `paragraphs`: one `<p>` per string.
 * - `bullets`: one list item per string.
 *
 * @category Case study
 */
export type TextSectionFormat = 'paragraphs' | 'bullets';

/**
 * Configuration for one section of the case study page.
 *
 * @category Case study
 */
export interface CaseStudySectionConfig {
  /** Anchor id on the page, used by the table of contents. */
  id: string;
  /** Heading shown on the page and in the table of contents. */
  title: string;
  /**
   * What the section shows: a text field of {@link CaseStudy}, or one of the
   * special sections `stack` (tags from `project.stack`) and `gallery`.
   */
  source: 'overview' | 'problem' | 'built' | 'outcome' | 'stack' | 'gallery';
  /** For text sections: paragraphs or bullets. */
  format?: TextSectionFormat;
  /** Reminder shown in development when the section is empty. */
  hint: string;
}

/**
 * The sections of every case study page, top to bottom. Reorder or rename
 * them here; the page and table of contents both follow this list.
 *
 * @category Case study
 */
export const CASE_STUDY_SECTIONS: CaseStudySectionConfig[] = [
  {
    id: 'overview',
    title: 'Overview',
    source: 'overview',
    format: 'paragraphs',
    hint: 'what it is and who it is for, in two or three sentences.',
  },
  {
    id: 'problem',
    title: 'The problem',
    source: 'problem',
    format: 'paragraphs',
    hint: 'what was slow, annoying or missing before you built this.',
  },
  {
    id: 'built',
    title: 'What I built',
    source: 'built',
    format: 'bullets',
    hint: 'the key features, how it works, and one or two decisions you are proud of.',
  },
  { id: 'stack', title: 'Tech stack', source: 'stack', hint: 'list the technologies in `stack`.' },
  {
    id: 'outcome',
    title: 'Outcome',
    source: 'outcome',
    format: 'paragraphs',
    hint: 'results, numbers if you have them, what you learned and what you would do next.',
  },
  {
    id: 'gallery',
    title: 'Gallery',
    source: 'gallery',
    hint: 'add screenshots to `caseStudy.gallery` (files go in public/images/projects/<slug>/).',
  },
];

/**
 * Whether a section has any content for the given project.
 *
 * @param project - The project shown on the page.
 * @param section - The section to check.
 * @returns `true` if there is something to show.
 *
 * @category Case study
 */
export function sectionHasContent(project: Project, section: CaseStudySectionConfig): boolean {
  if (section.source === 'stack') return project.stack.length > 0;
  const value: CaseStudy[keyof CaseStudy] = project.caseStudy[section.source];
  return Array.isArray(value) && value.length > 0;
}

/**
 * The sections to render for a project.
 *
 * @param project - The project shown on the page.
 * @param includeEmpty - `true` in development, to show placeholders for empty sections.
 * @returns Section configs in page order.
 *
 * @category Case study
 */
export function getVisibleSections(
  project: Project,
  includeEmpty: boolean,
): CaseStudySectionConfig[] {
  return CASE_STUDY_SECTIONS.filter(
    (section) => includeEmpty || sectionHasContent(project, section),
  );
}
