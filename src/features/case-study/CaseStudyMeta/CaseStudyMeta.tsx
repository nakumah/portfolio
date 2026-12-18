/**
 * Facts row under the case study title.
 *
 * @module features/case-study/CaseStudyMeta
 */
import { Placeholder } from '@/components/ui';
import type { Project } from '@/types';

/**
 * Props for {@link CaseStudyMeta}.
 *
 * @category Case study
 */
export interface CaseStudyMetaProps {
  /** The project being described. */
  project: Project;
}

/**
 * Role, dates, type and links in a four-column row (two columns on phones).
 *
 * @remarks
 * Uses a description list (`<dl>`) so each label is tied to its value.
 * The Links column is left out when there are no links (a reminder shows in
 * development).
 *
 * @category Case study
 */
export function CaseStudyMeta({ project }: CaseStudyMetaProps) {
  const facts = [
    { label: 'Role', value: project.role },
    { label: 'When', value: project.period },
    { label: 'Type', value: project.category },
  ];
  const hasLinks = project.links.length > 0;

  return (
    <dl className="mt-8 mb-0 grid grid-cols-2 gap-5 border-t border-line pt-[22px] md:grid-cols-4">
      {facts.map((fact) => (
        <div key={fact.label}>
          <dt className="mb-1 text-[13px] text-muted">{fact.label}</dt>
          <dd className="m-0">{fact.value}</dd>
        </div>
      ))}
      <div>
        <dt className="mb-1 text-[13px] text-muted">Links</dt>
        <dd className="m-0">
          {hasLinks ? (
            project.links.map((link, index) => (
              <span key={link.href}>
                {index > 0 && ' · '}
                <a href={link.href} target="_blank" rel="noreferrer">
                  {link.label}
                </a>
              </span>
            ))
          ) : (
            <Placeholder hint="add GitHub or demo links to `links`." />
          )}
        </dd>
      </div>
    </dl>
  );
}
