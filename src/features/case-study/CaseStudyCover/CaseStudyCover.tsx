/**
 * Wide image at the top of a case study.
 *
 * @module features/case-study/CaseStudyCover
 */
import { ProjectArt } from '@/components/illustrations';
import { IS_DEVELOPMENT } from '@/lib/env';
import type { Project } from '@/types';

/**
 * Props for {@link CaseStudyCover}.
 *
 * @category Case study
 */
export interface CaseStudyCoverProps {
  /** The project being described. */
  project: Project;
}

/**
 * Shows `caseStudy.heroImage` if set; otherwise the project's drawn motif,
 * with a "screenshot goes here" note in development.
 *
 * @category Case study
 */
export function CaseStudyCover({ project }: CaseStudyCoverProps) {
  const image = project.caseStudy.heroImage;

  return (
    <figure className="relative m-0 aspect-[16/7] overflow-hidden rounded-[20px] bg-cream">
      {image ? (
        <img
          src={image.src}
          alt={image.alt}
          className="h-full w-full border border-line object-cover"
        />
      ) : (
        <ProjectArt motif={project.motif} />
      )}
      {!image && IS_DEVELOPMENT && (
        <figcaption className="absolute bottom-3.5 left-4 rounded-full bg-bg px-2.5 py-1 text-[13px] text-muted">
          To do: add `caseStudy.heroImage`
        </figcaption>
      )}
    </figure>
  );
}
