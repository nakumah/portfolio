/**
 * Types produced by the BibTeX reader.
 *
 * @module lib/bibtex/types
 */

/**
 * One raw entry from a `.bib` file.
 *
 * @example
 * For `@article{smith2024, title={A Study}, year={2024}}`:
 * ```ts
 * { type: 'article', key: 'smith2024', fields: { title: 'A Study', year: '2024' } }
 * ```
 *
 * @category BibTeX
 */
export interface BibtexEntry {
  /** Entry type in lower case, e.g. `"inproceedings"`. */
  type: string;
  /** Citation key, e.g. `"rahmani2026towards"`. */
  key: string;
  /**
   * Field values by lower-case field name. Values are the raw text between
   * the outer braces or quotes, with LaTeX markup still in place.
   */
  fields: Record<string, string>;
}

/**
 * A person's name split into parts.
 *
 * @category BibTeX
 */
export interface BibtexName {
  /** Given names, e.g. `"Ian A"`. May be empty. */
  given: string;
  /** Family name, e.g. `"Frigaard"`. */
  family: string;
}
