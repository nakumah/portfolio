/**
 * Per-page `<title>` and description.
 *
 * @module components/seo/PageMeta
 */
import { profile } from '@/content';

/**
 * Props for {@link PageMeta}.
 *
 * @category SEO
 */
export interface PageMetaProps {
  /** Page name, e.g. `"All projects"`. Omit on the home page. */
  title?: string;
  /** One or two sentences for search results and link previews. */
  description?: string;
}

/**
 * Sets the browser tab title and meta description for the current page.
 *
 * @remarks
 * React 19 moves `<title>` and `<meta>` rendered anywhere into `<head>`, so
 * no extra library is needed. Titles read `"<page> · Ndeh Akumah"`; the
 * home page shows the name and job title.
 *
 * @example
 * ```tsx
 * <PageMeta title="All projects" description="Every project, filterable by type." />
 * ```
 *
 * @category SEO
 */
export function PageMeta({ title, description }: PageMetaProps) {
  const fullTitle = title ? `${title} · ${profile.name}` : `${profile.name} · ${profile.title}`;
  return (
    <>
      <title>{fullTitle}</title>
      {description && <meta name="description" content={description} />}
    </>
  );
}
