/**
 * Types describing education.
 *
 * @module types/education
 */

/**
 * One degree or programme.
 *
 * @category Content types
 */
export interface Degree {
  /** Short degree name, e.g. `"MASc, Mechanical Engineering"`. */
  degree: string;
  /** Awarding institution. */
  school: string;
  /** City and country/region. */
  location: string;
  /** Date range for display, e.g. `"Sept 2022 – Apr 2025"`. */
  period: string;
}
