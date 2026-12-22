/**
 * Vite plugin that writes each page's head tags into static HTML.
 *
 * Link preview crawlers don't run JavaScript, so tags rendered by React are
 * invisible to them. This replaces the `<!--page-meta-->` marker in
 * `index.html` with the home page's tags, and emits a copy of the built
 * `index.html` per sub-page under `prerendered/` (e.g. `prerendered/work.html`).
 * `public/.htaccess` serves those files at their clean URLs.
 */
import type { Plugin } from 'vite';
import { homeMeta, site, subPages } from '../src/content/seo';
import { buildPageHead, type PageDescription } from '../src/lib/pageMeta';

const MARKER = '<!--page-meta-->';

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function renderPage(template: string, page: PageDescription): string {
  if (!template.includes(MARKER)) throw new Error(`index.html is missing the ${MARKER} marker.`);
  const { title, tags } = buildPageHead(site, page);
  const lines = [
    `<title data-static-meta>${escapeHtml(title)}</title>`,
    ...tags.map(({ tag, attributes }) => {
      const pairs = Object.entries(attributes).map(
        ([key, value]) => `${key}="${escapeHtml(value)}"`,
      );
      return `<${tag} ${pairs.join(' ')} data-static-meta />`;
    }),
  ];
  return template.replace(MARKER, () => lines.join('\n    '));
}

export function pageMetaPlugin(): Plugin {
  return {
    name: 'page-meta',
    enforce: 'post',
    // Dev server only: during a build the marker must survive until generateBundle.
    transformIndexHtml: (html, context) => (context.server ? renderPage(html, homeMeta) : html),
    generateBundle(_options, bundle) {
      const index = bundle['index.html'];
      if (index?.type !== 'asset') throw new Error('page-meta: index.html was not generated.');
      const template = String(index.source);
      index.source = renderPage(template, homeMeta);
      for (const page of subPages) {
        this.emitFile({
          type: 'asset',
          fileName: `prerendered${page.path}.html`,
          source: renderPage(template, page),
        });
      }
    },
  };
}
