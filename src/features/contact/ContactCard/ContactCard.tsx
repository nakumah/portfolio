/**
 * One way to get in touch, shown as a tile.
 *
 * @module features/contact/ContactCard
 */
import type { AnchorHTMLAttributes, ReactNode } from 'react';

/**
 * Props for {@link ContactCard}. Accepts normal `<a>` attributes such as
 * `href`, `download` or `target`.
 *
 * @category Contact
 */
export interface ContactCardProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Small label above the value, e.g. `"Email"`. */
  label: string;
  /** The address, number or action, e.g. `"ndehngwa@gmail.com"`. */
  value: string;
  /** Optional icon shown before the label. */
  icon?: ReactNode;
}

/**
 * A translucent tile on the blue contact band. The visible text is the real
 * address or number, so it can be copied even where `mailto:` or `tel:`
 * links don't open an app.
 *
 * @category Contact
 */
export function ContactCard({ label, value, icon, ...linkProps }: ContactCardProps) {
  return (
    <a
      {...linkProps}
      className="block min-h-11 rounded-[14px] border border-white/25 bg-white/10 px-[18px] py-4 text-white no-underline transition hover:bg-white/20"
    >
      <span className="flex items-center gap-1.5 text-[13px] text-[#c4d2ff]">
        {icon}
        {label}
      </span>
      <span className="block font-semibold break-words">{value}</span>
    </a>
  );
}
