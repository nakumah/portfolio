/**
 * Types describing headline numbers.
 *
 * @module types/stats
 */

/**
 * A headline number shown in the stats bar under the hero, e.g. "6+ years".
 *
 * @category Content types
 */
export interface Stat {
  /** The figure itself, e.g. `"50k+"`. Kept as text so it can include symbols. */
  value: string;
  /** What the figure measures, e.g. `"users at Zitopay"`. */
  label: string;
}
