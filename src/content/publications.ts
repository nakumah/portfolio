/**
 * Research publications, read from `assets/references.bib` at build time.
 *
 * @remarks
 * To add a publication, add its BibTeX entry to `assets/references.bib`
 * (e.g. exported from Google Scholar) and rebuild. Add a `doi` or `url`
 * field to make the title a link.
 *
 * @module content/publications
 */
import bibtexSource from '../../assets/references.bib?raw';
import { parseBibtex } from '@/lib/bibtex';
import { toPublication } from '@/lib/publications';
import type { Publication, PublicationKind } from '@/types';

/**
 * The owner's family names as they appear in author lists. Authors with
 * these names are highlighted. Add any other spelling you publish under.
 *
 * @category Content
 */
export const OWNER_FAMILY_NAMES = ['Ndeh', 'Ndeh-Ngwa'];

/**
 * Group headings for the Publications section, in display order.
 *
 * @category Content
 */
export const PUBLICATION_GROUP_ORDER: Array<{ kind: PublicationKind; title: string }> = [
  { kind: 'journal', title: 'Journal articles & papers' },
  { kind: 'conference', title: 'Conference papers & abstracts' },
  { kind: 'thesis', title: 'Thesis' },
  { kind: 'other', title: 'Other' },
];

/**
 * Every publication in `assets/references.bib`, in file order.
 *
 * @category Content
 */
export const publications: Publication[] = parseBibtex(bibtexSource).map((entry) =>
  toPublication(entry, OWNER_FAMILY_NAMES),
);
