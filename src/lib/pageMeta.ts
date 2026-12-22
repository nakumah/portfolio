/**
 * Builds the `<head>` tags that describe a page to search engines and link previews.
 *
 * @remarks
 * Used twice with the same input: by the `PageMeta` component in the browser,
 * and by `build/pageMetaPlugin.ts`, which writes the tags into the HTML files.
 * Imports here must be relative, because the Vite config cannot resolve `@/`.
 *
 * @module lib/pageMeta
 */

/**
 * What a single page says about itself.
 *
 * @category SEO
 */
export interface PageDescription {
  /** Page name, e.g. `"All projects"`. Omit on the home page. */
  title?: string;
  /** One or two sentences, 50 to 160 characters. */
  description?: string;
  /**
   * The page's address, e.g. `"/work"`. Omit for pages that should not be
   * indexed (404): they get `noindex` and no canonical link.
   */
  path?: string;
}

/**
 * Details shared by every page.
 *
 * @category SEO
 */
export interface SiteDescription {
  /** Origin without a trailing slash, e.g. `"https://example.com"`. */
  url: string;
  /** Brand name shown on link preview cards. */
  name: string;
  /** Title of the home page. */
  homeTitle: string;
  /** Image shown on link preview cards. */
  image: { path: string; type: string; width: number; height: number; alt: string };
}

/**
 * One `<meta>` or `<link>` tag.
 *
 * @category SEO
 */
export interface HeadTag {
  tag: 'meta' | 'link';
  attributes: Record<string, string>;
}

/**
 * Turns a page description into a title and a list of tags, one per property.
 *
 * @param site - Details shared by every page.
 * @param page - The page to describe.
 * @returns The full `<title>` text and the `<meta>`/`<link>` tags.
 *
 * @category SEO
 */
export function buildPageHead(
  site: SiteDescription,
  page: PageDescription,
): { title: string; tags: HeadTag[] } {
  const title = page.title ? `${page.title} · ${site.name}` : site.homeTitle;
  const imageUrl = site.url + site.image.path;
  const tags: HeadTag[] = [];

  const named = (name: string, content: string) =>
    tags.push({ tag: 'meta', attributes: { name, content } });
  const property = (key: string, content: string) =>
    tags.push({ tag: 'meta', attributes: { property: key, content } });

  if (page.description) named('description', page.description);
  if (page.path) {
    tags.push({ tag: 'link', attributes: { rel: 'canonical', href: site.url + page.path } });
    property('og:url', site.url + page.path);
  } else {
    named('robots', 'noindex');
  }

  property('og:type', 'website');
  property('og:site_name', site.name);
  property('og:title', title);
  if (page.description) property('og:description', page.description);
  property('og:image', imageUrl);
  property('og:image:type', site.image.type);
  property('og:image:width', String(site.image.width));
  property('og:image:height', String(site.image.height));
  property('og:image:alt', site.image.alt);

  named('twitter:card', 'summary_large_image');
  named('twitter:title', title);
  if (page.description) named('twitter:description', page.description);
  named('twitter:image', imageUrl);
  named('twitter:image:alt', site.image.alt);

  return { title, tags };
}
