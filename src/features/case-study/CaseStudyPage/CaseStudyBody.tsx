/**
 * Picks the right renderer for each case study section.
 *
 * @module features/case-study/CaseStudyPage/CaseStudyBody
 */
import type { Project } from '@/types';
import type { CaseStudySectionConfig } from '../caseStudy.sections';
import { CaseStudyGallery } from '../CaseStudyGallery';
import { CaseStudyStack } from '../CaseStudyStack';
import { CaseStudyTextSection } from '../CaseStudyTextSection';

/**
 * Props for {@link CaseStudyBody}.
 *
 * @category Case study
 */
export interface CaseStudyBodyProps {
  /** The project being described. */
  project: Project;
  /** The sections to render, in order. */
  sections: CaseStudySectionConfig[];
}

/**
 * Renders each section as a heading plus the matching body: tags for the
 * stack, a grid for the gallery, and paragraphs or bullets for text.
 *
 * @category Case study
 */
export function CaseStudyBody({ project, sections }: CaseStudyBodyProps) {
  return (
    <div>
      {sections.map((section) => (
        <section
          key={section.id}
          id={section.id}
          aria-labelledby={`${section.id}-heading`}
          className="mb-11 max-w-[68ch]"
        >
          <h2
            id={`${section.id}-heading`}
            className="mt-0 mb-3.5 text-[clamp(24px,2.6vw,30px)] font-extrabold"
          >
            {section.title}
          </h2>
          {section.source === 'stack' ? (
            <CaseStudyStack stack={project.stack} hint={section.hint} />
          ) : section.source === 'gallery' ? (
            <CaseStudyGallery images={project.caseStudy.gallery} hint={section.hint} />
          ) : (
            <CaseStudyTextSection
              items={project.caseStudy[section.source]}
              format={section.format ?? 'paragraphs'}
              hint={section.hint}
            />
          )}
        </section>
      ))}
    </div>
  );
}
