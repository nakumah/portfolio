/**
 * A small rounded label, e.g. one technology or skill.
 *
 * @module components/ui/Tag
 */

/**
 * Props for {@link Tag}.
 *
 * @category UI
 */
export interface TagProps {
  /** Text inside the tag. */
  label: string;
}

/**
 * A cream pill with a short label. Usually rendered through {@link components/ui/TagList!TagList | TagList}.
 *
 * @category UI
 */
export function Tag({ label }: TagProps) {
  return (
    <li className="rounded-full border border-line bg-cream px-2.5 py-0.5 text-[13px] text-ink">
      {label}
    </li>
  );
}
