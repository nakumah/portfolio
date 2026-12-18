/**
 * Root component.
 *
 * @module app/App
 */
import { MotionConfig } from 'motion/react';
import { RouterProvider } from 'react-router';
import { ThemeProvider } from '@/features/theme';
import { router } from './router';

/**
 * Wraps the router in the app-wide providers:
 *
 * - {@link ThemeProvider}: light/dark mode.
 * - `MotionConfig reducedMotion="user"`: turns off animations for visitors
 *   who ask their device for reduced motion.
 *
 * @category App
 */
export function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <RouterProvider router={router} />
      </MotionConfig>
    </ThemeProvider>
  );
}
