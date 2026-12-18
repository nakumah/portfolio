/**
 * Types describing site navigation.
 *
 * @module types/navigation
 */

/**
 * One link in the site header.
 *
 * @category Content types
 */
export interface NavItem {
  /** Text shown in the header. */
  label: string;
  /**
   * Router destination. Home-page sections use a hash, e.g. `"/#work"`;
   * other pages use a path, e.g. `"/work"`.
   */
  to: string;
  /** Keep the link visible on small screens, where most links are hidden. */
  showOnMobile?: boolean;
}
