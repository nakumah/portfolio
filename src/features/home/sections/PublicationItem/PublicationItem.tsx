/**
 * One entry in the Publications section.
 *
 * @module features/home/sections/PublicationItem
 */
import { ArrowUpRight } from 'lucide-react';
import { Placeholder } from '@/components/ui';
import type { Publication } from '@/types';
import { AuthorList } from '../AuthorList';

/**
 * Props for {@link PublicationItem}.
 *
 * @category Home
 */
export interface PublicationItemProps {
  /** The publication to show. */
  publication: Publication;
}

/**
 * Builds a Google Scholar search link for a title, used when an entry has
 * no DOI or URL.
 */
function scholarSearchUrl(title: string): string {
  return `https://scholar.google.com/scholar?q=${encodeURIComponent(`"${title}"`)}`;
}

/**
 * Year on the left; type, title, authors and venue on the right. Stacks
 * into one column on phones.
 *
 * @remarks
 * With a `doi` or `url`, the title links to the paper. Without one, a
 * "Find on Google Scholar" link searches for the exact title instead.
 * The author line is left out when the site owner is the only author
 * (e.g. a thesis). An entry with no venue shows a reminder in development.
 *
 * @category Home
 */
export function PublicationItem({ publication }: PublicationItemProps) {
  const { title, link, year, typeLabel, venue, publisher, pages, authors } = publication;
  const venueLine = [venue, publisher, pages].filter(Boolean).join(' · ');
  const isSoleAuthor = authors.length === 1 && authors[0].isOwner;

  return (
    <li className="grid gap-1.5 border-t border-line py-6 first:border-t-0 sm:grid-cols-[minmax(0,120px)_minmax(0,1fr)] sm:gap-6">
      <div className="font-display text-2xl leading-none font-extrabold text-brand">
        {year ?? '—'}
      </div>
      <div className="grid gap-1.5">
        <span className="text-[13px] font-semibold text-brand">{typeLabel}</span>
        <h4 className="m-0 font-display text-lg leading-snug font-bold">
          {link ? (
            <a href={link} target="_blank" rel="noreferrer" className="text-ink hover:text-brand">
              {title}
            </a>
          ) : (
            title
          )}
        </h4>
        {!isSoleAuthor && <AuthorList authors={authors} />}
        {venueLine ? (
          <p className="m-0 text-[15px] text-muted italic">{venueLine}</p>
        ) : (
          <Placeholder hint="add a `journal` or `booktitle` field to this entry in assets/references.bib." />
        )}
        {!link && (
          <a
            href={scholarSearchUrl(title)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-fit items-center gap-1 text-[15px] font-medium"
          >
            Find on Google Scholar <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        )}
      </div>
    </li>
  );
}
