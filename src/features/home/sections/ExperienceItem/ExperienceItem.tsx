/**
 * One row of the experience timeline.
 *
 * @module features/home/sections/ExperienceItem
 */
import type { Job } from '@/types';

/**
 * Props for {@link ExperienceItem}.
 *
 * @category Home
 */
export interface ExperienceItemProps {
  /** The position to show. */
  job: Job;
}

/**
 * Dates and location on the left; title, organization and highlights on the
 * right. Stacks into one column on phones.
 *
 * @category Home
 */
export function ExperienceItem({ job }: ExperienceItemProps) {
  return (
    <li className="grid gap-1.5 border-t border-line py-[26px] first:border-t-0 sm:grid-cols-[minmax(0,220px)_minmax(0,1fr)] sm:gap-6">
      <div className="text-[15px] text-muted">
        <span className="block text-base font-semibold text-ink">{job.period}</span>
        {job.location}
      </div>
      <div>
        <h3 className="m-0 text-[19px] font-bold">{job.title}</h3>
        <p className="m-0 font-semibold text-brand">
          {job.organization}
          {job.scale && <span className="font-normal text-muted"> · {job.scale}</span>}
        </p>
        <ul className="mt-2.5 mb-0 pl-[18px] text-muted">
          {job.highlights.map((highlight, index) => (
            <li key={index} className="my-1">
              {highlight}
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}
