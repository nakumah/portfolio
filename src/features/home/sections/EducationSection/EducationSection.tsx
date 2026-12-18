/**
 * Degrees.
 *
 * @module features/home/sections/EducationSection
 */
import { Section, SectionHeading } from '@/components/ui';
import { education } from '@/content';
import { DegreeCard } from '../DegreeCard';

/**
 * Cards for every {@link types/education!Degree | Degree} in `src/content/education.ts`, on an
 * off-white band. Has the id `education`.
 *
 * @category Home
 */
export function EducationSection() {
  return (
    <Section id="education" tone="tinted" labelledBy="education-heading">
      <SectionHeading id="education-heading" title="Education" />
      <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] gap-5 p-0">
        {education.map((degree) => (
          <DegreeCard key={degree.degree} degree={degree} />
        ))}
      </ul>
    </Section>
  );
}
