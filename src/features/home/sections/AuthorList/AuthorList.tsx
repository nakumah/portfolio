/**
 * A publication's author line.
 *
 * @module features/home/sections/AuthorList
 */
import { Fragment } from 'react';
import { toInitials } from '@/lib/bibtex';
import type { PublicationAuthor } from '@/types';

/**
 * Props for {@link AuthorList}.
 *
 * @category Home
 */
export interface AuthorListProps {
  /** Authors in order. */
  authors: PublicationAuthor[];
}

/**
 * Authors as initials and family name, e.g. "Z. Rahmani, J. Z. Cloutier,
 * **A. Ndeh**", with the site owner in bold ink so they stand out.
 *
 * @category Home
 */
export function AuthorList({ authors }: AuthorListProps) {
  return (
    <p className="m-0 text-[15px] text-muted">
      {authors.map((author, index) => {
        const name = [toInitials(author.given), author.family].filter(Boolean).join(' ');
        return (
          <Fragment key={`${author.family}-${index}`}>
            {index > 0 && ', '}
            {author.isOwner ? <strong className="font-semibold text-ink">{name}</strong> : name}
          </Fragment>
        );
      })}
    </p>
  );
}
