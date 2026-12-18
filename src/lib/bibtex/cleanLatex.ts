/**
 * Turns LaTeX-formatted BibTeX text into plain text.
 *
 * @module lib/bibtex/cleanLatex
 */

/** LaTeX accent commands and the Unicode combining mark each one adds. */
const ACCENTS: Record<string, string> = {
  "'": '\u0301', // acute: é
  '`': '\u0300', // grave: è
  '^': '\u0302', // circumflex: ê
  '"': '\u0308', // umlaut: ë
  '~': '\u0303', // tilde: ñ
};

/** Cedilla, only in its braced form `\c{c}` so commands like `\cite` are left alone. */
const CEDILLA = '\u0327';

/** Escaped characters and named symbols. */
const SYMBOLS: Array<[RegExp, string]> = [
  [/\\&/g, '&'],
  [/\\%/g, '%'],
  [/\\_/g, '_'],
  [/\\\$/g, '$'],
  [/\\#/g, '#'],
  [/---/g, '—'],
  [/--/g, '–'],
  [/~/g, '\u00a0'],
];

/**
 * Removes LaTeX markup from a BibTeX value so it can be shown on the page.
 *
 * - Accents: `\'{e}` and `\'e` become `é` (also grave, circumflex, umlaut, tilde);
 *   `\c{c}` becomes `ç`.
 * - Escapes: `\&` becomes `&`, `\%` becomes `%`, and so on.
 * - Dashes: `--` becomes an en dash, `---` an em dash; `~` becomes a non-breaking space.
 * - Case-protecting braces, e.g. `{ASME}`, are removed.
 * - Whitespace and line breaks are collapsed to single spaces.
 *
 * @param text - A raw BibTeX field value.
 * @returns Plain text.
 *
 * @example
 * ```ts
 * cleanLatex('Caf\\\'{e} {ASME} 2020--2021'); // "Café ASME 2020–2021"
 * ```
 *
 * @category BibTeX
 */
export function cleanLatex(text: string): string {
  let result = text
    .replace(/\\([`'^"~])\s*\{?([A-Za-z])\}?/g, (_match, command: string, letter: string) => {
      return `${letter}${ACCENTS[command]}`;
    })
    .replace(/\\c\{([A-Za-z])\}/g, (_match, letter: string) => `${letter}${CEDILLA}`);
  for (const [pattern, replacement] of SYMBOLS) result = result.replace(pattern, replacement);
  return result.replace(/[{}]/g, '').replace(/\s+/g, ' ').trim().normalize('NFC');
}
