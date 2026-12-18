/**
 * One degree in the Education section.
 *
 * @module features/home/sections/DegreeCard
 */
import type { Degree } from '@/types';

/**
 * Props for {@link DegreeCard}.
 *
 * @category Home
 */
export interface DegreeCardProps {
  /** The degree to show. */
  degree: Degree;
}

/**
 * White card with the degree, school, location and dates.
 *
 * @category Home
 */
export function DegreeCard({ degree }: DegreeCardProps) {
  return (
    <li className="rounded-2xl border border-line bg-bg p-[22px]">
      <h3 className="m-0 text-[19px] font-bold">{degree.degree}</h3>
      <p className="mt-1.5 mb-0 text-muted">
        {degree.school} · {degree.location}
        <br />
        {degree.period}
      </p>
    </li>
  );
}
