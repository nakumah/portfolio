/**
 * Centred, width-limited wrapper used by every section.
 *
 * @module components/ui/Container
 */
import type { ReactNode } from 'react';
import { classNames } from '@/lib/classNames';

/**
 * Props for {@link Container}.
 *
 * @category UI
 */
export interface ContainerProps {
  /** Content to centre. */
  children: ReactNode;
  /** Extra classes. */
  className?: string;
}

/**
 * Limits content to 1200px wide and adds side padding (at least 16px, about
 * 5% of the screen on wider displays).
 *
 * @category UI
 */
export function Container({ children, className }: ContainerProps) {
  return (
    <div className={classNames('mx-auto w-full max-w-[1200px] px-[max(5vw,16px)]', className)}>
      {children}
    </div>
  );
}
