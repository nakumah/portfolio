/**
 * Scrolling helpers.
 *
 * @module lib/scroll
 */

/**
 * Scrolls smoothly to the element with the given id, unless the visitor
 * prefers reduced motion, in which case it jumps.
 *
 * @param id - Element id without `#`, e.g. `"experience"`.
 * @returns `true` if the element was found.
 *
 * @category Utilities
 */
export function scrollToId(id: string): boolean {
  const element = document.getElementById(id);
  if (!element) return false;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  element.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  return true;
}
