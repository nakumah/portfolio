/**
 * Gentle fade between pages.
 *
 * @module components/layout/PageTransition
 */
import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { useLocation } from 'react-router';

/**
 * Props for {@link PageTransition}.
 *
 * @category Layout
 */
export interface PageTransitionProps {
  /** The current page. */
  children: ReactNode;
}

/**
 * Fades and lifts each new page into view when the path changes.
 *
 * @remarks
 * Keyed on the path only, so jumping between sections of the same page
 * (`/#work` to `/#skills`) does not replay the animation. Motion skips the
 * animation for visitors who prefer reduced motion (see `MotionConfig` in `App`).
 *
 * @category Layout
 */
export function PageTransition({ children }: PageTransitionProps) {
  const { pathname } = useLocation();
  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}
