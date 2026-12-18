/**
 * Work history timeline.
 *
 * @module features/home/sections/ExperienceSection
 */
import { Section, SectionHeading } from '@/components/ui';
import { experience } from '@/content';
import { ExperienceItem } from '../ExperienceItem';

/**
 * Lists every {@link types/experience!Job | Job} from `src/content/experience.ts`, on an off-white
 * band. Has the id `experience`.
 *
 * @category Home
 */
export function ExperienceSection() {
  return (
    <Section id="experience" tone="tinted" labelledBy="experience-heading">
      <SectionHeading id="experience-heading" title="Experience" />
      <ol className="m-0 list-none p-0">
        {experience.map((job) => (
          <ExperienceItem key={`${job.organization}-${job.period}`} job={job} />
        ))}
      </ol>
    </Section>
  );
}
