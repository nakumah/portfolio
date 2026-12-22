/**
 * Per-page `<title>`, description, canonical link and link preview tags.
 *
 * @module components/seo/PageMeta
 */
import { useLayoutEffect } from 'react';
import { site } from '@/content';
import { buildPageHead, type PageDescription } from '@/lib/pageMeta';

/**
 * Props for {@link PageMeta}.
 *
 * @category SEO
 */
export type PageMetaProps = PageDescription;

/**
 * Sets the head tags for the current page.
 *
 * @remarks
 * React 19 moves `<title>`, `<meta>` and `<link>` rendered anywhere into
 * `<head>`, so no extra library is needed. Most link preview crawlers don't
 * run JavaScript, so `build/pageMetaPlugin.ts` also writes the same tags into
 * the HTML files. Those copies are marked `data-static-meta` and removed here
 * once React's own tags are in place, which keeps one tag per property.
 *
 * @example
 * ```tsx
 * <PageMeta path="/work" title="All projects" description="Every project, filterable by type." />
 * ```
 *
 * @category SEO
 */
export function PageMeta(props: PageMetaProps) {
  const { title, tags } = buildPageHead(site, props);

  useLayoutEffect(() => {
    document.head.querySelectorAll('[data-static-meta]').forEach((element) => element.remove());
  }, []);

  return (
    <>
      <title>{title}</title>
      {tags.map(({ tag: Tag, attributes }) => (
        <Tag key={attributes.name ?? attributes.property ?? attributes.rel} {...attributes} />
      ))}
    </>
  );
}
