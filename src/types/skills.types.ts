/**
 * Types describing skills.
 *
 * @module types/skills
 */

/**
 * A named group of related skills, e.g. "Databases".
 *
 * @category Content types
 */
export interface SkillGroup {
  /** Group heading. */
  name: string;
  /** Individual skills in the group, shown as tags. */
  skills: string[];
}
