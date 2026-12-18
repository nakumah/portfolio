/**
 * Dashed reminder box for content that hasn't been written yet.
 *
 * @module components/ui/Placeholder
 */
import { IS_DEVELOPMENT } from '@/lib/env';

/**
 * Props for {@link Placeholder}.
 *
 * @category UI
 */
export interface PlaceholderProps {
  /** What should go here, e.g. `"Add an overview: two or three sentences."` */
  hint: string;
}

/**
 * Shows a dashed box describing missing content, **in development only**.
 * In a production build it renders nothing, so unfinished sections simply
 * disappear from the live site.
 *
 * @category UI
 */
export function Placeholder({ hint }: PlaceholderProps) {
  if (!IS_DEVELOPMENT) return null;
  return (
    <div className="rounded-xl border border-dashed border-[var(--art-4)] bg-surface px-4 py-3.5 text-[15px] text-muted">
      <strong className="font-semibold text-ink">To do:</strong> {hint}
    </div>
  );
}
