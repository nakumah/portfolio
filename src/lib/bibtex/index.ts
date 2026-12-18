/**
 * A small BibTeX toolkit: parse `.bib` files, clean LaTeX, split author names.
 *
 * @module lib/bibtex
 */
export type { BibtexEntry, BibtexName } from './bibtex.types';
export { cleanLatex } from './cleanLatex';
export { parseAuthors, toInitials } from './parseAuthors';
export { parseBibtex } from './parseBibtex';
