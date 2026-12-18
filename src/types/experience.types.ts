/**
 * Types describing work experience.
 *
 * @module types/experience
 */

/**
 * One position in the experience timeline.
 *
 * @category Content types
 */
export interface Job {
  /** Job title, e.g. `"Software engineer, intern"`. */
  title: string;
  /** Employer or project name. */
  organization: string;
  /** Optional scale note shown after the organization, e.g. `"50k+ users"`. */
  scale?: string;
  /** City and country. */
  location: string;
  /** Date range for display, e.g. `"Jun – Dec 2020"`. */
  period: string;
  /** Achievements, one string per bullet point. */
  highlights: string[];
}
