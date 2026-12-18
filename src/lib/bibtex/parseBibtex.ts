/**
 * A small BibTeX reader.
 *
 * @remarks
 * Handles what reference managers and Google Scholar export: entries with
 * `{braced}` or `"quoted"` values (nested braces allowed) and bare numbers.
 * `@comment`, `@string` and `@preamble` blocks are skipped. Not supported:
 * `@string` macros and `#` concatenation; such values are kept as written.
 *
 * @module lib/bibtex/parseBibtex
 */
import type { BibtexEntry } from './bibtex.types';

/** Entry types that are not references and are skipped. */
const SKIPPED_TYPES = new Set(['comment', 'string', 'preamble']);

/**
 * Reads the text of a balanced `{...}` group.
 *
 * @param source - The whole file.
 * @param start - Index of the opening `{`.
 * @returns The text inside the braces and the index just after the closing `}`.
 */
function readBraced(source: string, start: number): { value: string; end: number } {
  let depth = 0;
  for (let index = start; index < source.length; index++) {
    const char = source[index];
    if (char === '\\') {
      index++; // skip escaped character, e.g. \{
    } else if (char === '{') {
      depth++;
    } else if (char === '}') {
      depth--;
      if (depth === 0) return { value: source.slice(start + 1, index), end: index + 1 };
    }
  }
  throw new SyntaxError(`Unclosed "{" starting at position ${start} in the BibTeX file.`);
}

/**
 * Reads the text of a `"..."` value. Quotes inside braces don't end it.
 *
 * @param source - The whole file.
 * @param start - Index of the opening `"`.
 * @returns The text inside the quotes and the index just after the closing `"`.
 */
function readQuoted(source: string, start: number): { value: string; end: number } {
  let depth = 0;
  for (let index = start + 1; index < source.length; index++) {
    const char = source[index];
    if (char === '{') depth++;
    else if (char === '}') depth--;
    else if (char === '"' && depth === 0)
      return { value: source.slice(start + 1, index), end: index + 1 };
  }
  throw new SyntaxError(`Unclosed '"' starting at position ${start} in the BibTeX file.`);
}

/**
 * Reads a bare value (a number or macro name), up to the next `,` or `}`.
 */
function readBare(source: string, start: number): { value: string; end: number } {
  let end = start;
  while (end < source.length && source[end] !== ',' && source[end] !== '}') end++;
  return { value: source.slice(start, end).trim(), end };
}

/**
 * Reads the fields of one entry, starting just after its citation key.
 *
 * @returns The fields and the index just after the entry's closing `}`.
 */
function readFields(
  source: string,
  start: number,
): { fields: Record<string, string>; end: number } {
  const fields: Record<string, string> = {};
  let index = start;

  while (index < source.length) {
    // Skip whitespace and the commas between fields.
    while (index < source.length && /[\s,]/.test(source[index])) index++;
    if (source[index] === '}') return { fields, end: index + 1 };

    const equals = source.indexOf('=', index);
    if (equals === -1) break;
    const name = source.slice(index, equals).trim().toLowerCase();

    index = equals + 1;
    while (/\s/.test(source[index])) index++;

    const reader =
      source[index] === '{' ? readBraced : source[index] === '"' ? readQuoted : readBare;
    const { value, end } = reader(source, index);
    fields[name] = value.trim();
    index = end;
  }
  throw new SyntaxError('A BibTeX entry is missing its closing "}".');
}

/**
 * Parses the text of a `.bib` file into entries.
 *
 * @param source - Contents of the `.bib` file.
 * @returns Entries in file order. Field values keep their LaTeX markup; pass
 *   them through {@link lib/bibtex/cleanLatex!cleanLatex | cleanLatex} before display.
 * @throws SyntaxError if braces or quotes are unbalanced.
 *
 * @example
 * ```ts
 * parseBibtex('@article{key, title={Hello {W}orld}, year=2024}');
 * // [{ type: 'article', key: 'key', fields: { title: 'Hello {W}orld', year: '2024' } }]
 * ```
 *
 * @category BibTeX
 */
export function parseBibtex(source: string): BibtexEntry[] {
  const entries: BibtexEntry[] = [];
  let index = source.indexOf('@');

  while (index !== -1) {
    const open = source.indexOf('{', index);
    if (open === -1) break;
    const type = source
      .slice(index + 1, open)
      .trim()
      .toLowerCase();

    if (SKIPPED_TYPES.has(type)) {
      index = source.indexOf('@', readBraced(source, open).end);
      continue;
    }

    const comma = source.indexOf(',', open);
    const key = source.slice(open + 1, comma).trim();
    const { fields, end } = readFields(source, comma + 1);
    entries.push({ type, key, fields });
    index = source.indexOf('@', end);
  }
  return entries;
}
