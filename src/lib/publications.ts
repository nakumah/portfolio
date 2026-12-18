/**
 * Turns BibTeX entries into display-ready publications, and sorts and groups them.
 *
 * @module lib/publications
 */
import type { Publication, PublicationKind } from '@/types';
import { cleanLatex, parseAuthors, type BibtexEntry } from './bibtex';

/**
 * How each BibTeX entry type is classified and labelled. Types not listed
 * here become `other` / "Publication".
 *
 * @category Publications
 */
export const ENTRY_TYPES: Record<string, { kind: PublicationKind; label: string }> = {
  inproceedings: { kind: 'conference', label: 'Conference paper' },
  conference: { kind: 'conference', label: 'Conference paper' },
  proceedings: { kind: 'conference', label: 'Proceedings' },
  article: { kind: 'journal', label: 'Article' },
  mastersthesis: { kind: 'thesis', label: 'Master’s thesis' },
  phdthesis: { kind: 'thesis', label: 'Thesis' },
  thesis: { kind: 'thesis', label: 'Thesis' },
};

/**
 * Lower-cases and strips accents and spaces, so names compare loosely.
 */
function normalizeName(name: string): string {
  return name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, '')
    .toLowerCase();
}

/**
 * Builds the link for an entry: a DOI link if there is a DOI, else the `url` field.
 */
function getLink(fields: Record<string, string>): string | undefined {
  const doi = fields.doi && cleanLatex(fields.doi).replace(/^https?:\/\/(dx\.)?doi\.org\//, '');
  if (doi) return `https://doi.org/${doi}`;
  return fields.url ? cleanLatex(fields.url) : undefined;
}

/**
 * Converts one BibTeX entry into a {@link Publication}.
 *
 * @param entry - A parsed BibTeX entry.
 * @param ownerFamilyNames - The site owner's family names as they appear in
 *   bibliographies (e.g. `["Ndeh", "Ndeh-Ngwa"]`). Matching authors are marked
 *   `isOwner` so they can be highlighted. Comparison ignores case and accents.
 * @returns The publication, with all text cleaned of LaTeX markup.
 *
 * @category Publications
 */
export function toPublication(entry: BibtexEntry, ownerFamilyNames: string[]): Publication {
  const { fields } = entry;
  const type = ENTRY_TYPES[entry.type] ?? { kind: 'other', label: 'Publication' };
  const owners = new Set(ownerFamilyNames.map(normalizeName));
  const year = Number.parseInt(fields.year ?? '', 10);
  const venue = fields.booktitle ?? fields.journal ?? fields.school ?? fields.howpublished;
  const publisher = fields.organization ?? fields.publisher ?? fields.institution;

  return {
    id: entry.key,
    kind: type.kind,
    typeLabel: type.label,
    title: cleanLatex(fields.title ?? 'Untitled'),
    authors: parseAuthors(fields.author).map((name) => ({
      ...name,
      isOwner: owners.has(normalizeName(name.family)),
    })),
    year: Number.isNaN(year) ? undefined : year,
    venue: venue ? cleanLatex(venue) : undefined,
    publisher: publisher ? cleanLatex(publisher) : undefined,
    pages: fields.pages ? cleanLatex(fields.pages) : undefined,
    link: getLink(fields),
  };
}

/**
 * Sorts publications newest first; same-year items by title.
 * Items without a year go last.
 *
 * @param publications - The list to sort.
 * @returns A new sorted array; the input is not changed.
 *
 * @category Publications
 */
export function sortPublications(publications: Publication[]): Publication[] {
  return [...publications].sort(
    (a, b) => (b.year ?? -Infinity) - (a.year ?? -Infinity) || a.title.localeCompare(b.title),
  );
}

/**
 * A titled group of publications, e.g. "Conference papers & abstracts".
 *
 * @category Publications
 */
export interface PublicationGroup {
  /** The kind every item in the group has. */
  kind: PublicationKind;
  /** Group heading. */
  title: string;
  /** Items, newest first. */
  items: Publication[];
}

/**
 * Splits publications into groups in the given order, dropping empty groups.
 *
 * @param publications - All publications.
 * @param order - Group kinds and headings, in display order.
 * @returns Non-empty groups, each sorted newest first.
 *
 * @category Publications
 */
export function groupPublications(
  publications: Publication[],
  order: Array<{ kind: PublicationKind; title: string }>,
): PublicationGroup[] {
  return order
    .map(({ kind, title }) => ({
      kind,
      title,
      items: sortPublications(publications.filter((item) => item.kind === kind)),
    }))
    .filter((group) => group.items.length > 0);
}
