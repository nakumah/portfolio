/**
 * Types describing research publications.
 *
 * @module types/publication
 */

/**
 * The kind of publication, used to group the list.
 *
 * - `conference`: conference papers and abstracts (`@inproceedings`, `@conference`).
 * - `journal`: journal articles and papers (`@article`).
 * - `thesis`: theses (`@phdthesis`, `@mastersthesis`).
 * - `other`: anything else (`@misc`, `@techreport`, ...).
 *
 * @category Content types
 */
export type PublicationKind = 'conference' | 'journal' | 'thesis' | 'other';

/**
 * One author of a publication.
 *
 * @category Content types
 */
export interface PublicationAuthor {
  /** Given names, e.g. `"Jacob Z"`. May be empty. */
  given: string;
  /** Family name, e.g. `"Cloutier"`. */
  family: string;
  /** `true` when this author is the site owner, so the name can be highlighted. */
  isOwner: boolean;
}

/**
 * A publication, ready to display. Built from a BibTeX entry by
 * `src/lib/publications.ts`.
 *
 * @category Content types
 */
export interface Publication {
  /** The BibTeX citation key, e.g. `"rahmani2026towards"`. Unique. */
  id: string;
  /** Which group the publication is listed under. */
  kind: PublicationKind;
  /** Human-readable type, e.g. `"Conference paper"` or `"Master's thesis"`. */
  typeLabel: string;
  /** Title, with LaTeX markup removed. */
  title: string;
  /** Authors in the order given in the BibTeX entry. */
  authors: PublicationAuthor[];
  /** Publication year, or `undefined` if the entry has none. */
  year?: number;
  /** Where it appeared: conference, journal or university. */
  venue?: string;
  /** Publisher or organizing body, e.g. `"American Society of Mechanical Engineers"`. */
  publisher?: string;
  /** Page range or paper number, e.g. `"V009T11A033"`. */
  pages?: string;
  /** Link to the paper: `https://doi.org/<doi>` if a DOI is given, otherwise the `url` field. */
  link?: string;
}
