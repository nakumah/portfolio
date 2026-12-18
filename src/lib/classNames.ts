/**
 * Class name helper.
 *
 * @module lib/classNames
 */

/**
 * Joins class names, skipping falsy values. Lets components add classes
 * conditionally without string juggling.
 *
 * @param classes - Class strings, or `false`/`null`/`undefined` to skip.
 * @returns A single space-separated class string.
 *
 * @example
 * ```ts
 * classNames('btn', isActive && 'btn-active', undefined); // "btn btn-active"
 * ```
 *
 * @category Utilities
 */
export function classNames(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}
