/**
 * A wrapping row of {@link Tag}s.
 *
 * @module components/ui/TagList
 */
import { classNames } from '@/lib/classNames';
import { Tag } from '../Tag';

/**
 * Props for {@link TagList}.
 *
 * @category UI
 */
export interface TagListProps {
  /** One label per tag, shown in order. */
  labels: string[];
  /** Accessible name for the list, e.g. `"Tech stack"`. */
  ariaLabel?: string;
  /** Extra classes for the list element. */
  className?: string;
}

/**
 * Renders labels as a list of tags that wraps onto new lines.
 *
 * @example
 * ```tsx
 * <TagList labels={['React', 'TypeScript']} ariaLabel="Tech stack" />
 * ```
 *
 * @category UI
 */
export function TagList({ labels, ariaLabel, className }: TagListProps) {
  return (
    <ul
      aria-label={ariaLabel}
      className={classNames('m-0 flex list-none flex-wrap gap-1.5 p-0', className)}
    >
      {labels.map((label) => (
        <Tag key={label} label={label} />
      ))}
    </ul>
  );
}
