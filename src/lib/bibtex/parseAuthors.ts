/**
 * Splits a BibTeX `author` field into names.
 *
 * @module lib/bibtex/parseAuthors
 */
import type { BibtexName } from './bibtex.types';
import { cleanLatex } from './cleanLatex';

/**
 * Splits one name into given and family parts.
 *
 * Accepts both BibTeX forms: `"Family, Given"` and `"Given Family"`.
 */
function splitName(name: string): BibtexName {
  const comma = name.indexOf(',');
  if (comma !== -1) {
    return { family: name.slice(0, comma).trim(), given: name.slice(comma + 1).trim() };
  }
  const parts = name.trim().split(/\s+/);
  const family = parts.pop() ?? '';
  return { family, given: parts.join(' ') };
}

/**
 * Parses an `author` (or `editor`) field into a list of names.
 *
 * @param field - The raw field, e.g. `"Rahmani, Zahra and Cloutier, Jacob Z"`.
 * @returns Names in order, with LaTeX markup removed.
 *
 * @example
 * ```ts
 * parseAuthors('Rahmani, Zahra and Ian A Frigaard');
 * // [{ family: 'Rahmani', given: 'Zahra' }, { family: 'Frigaard', given: 'Ian A' }]
 * ```
 *
 * @category BibTeX
 */
export function parseAuthors(field: string | undefined): BibtexName[] {
  if (!field) return [];
  return cleanLatex(field)
    .split(/\s+and\s+/i)
    .filter(Boolean)
    .map(splitName);
}

/**
 * Shortens given names to initials.
 *
 * @param given - Given names, e.g. `"Jacob Z"` or `"Jean-Luc"`.
 * @returns Initials, e.g. `"J. Z."` or `"J.-L."`. Empty input gives `""`.
 *
 * @category BibTeX
 */
export function toInitials(given: string): string {
  return given
    .split(/\s+/)
    .filter(Boolean)
    .map((part) =>
      part
        .split('-')
        .map((piece) => `${piece.charAt(0).toUpperCase()}.`)
        .join('-'),
    )
    .join(' ');
}
