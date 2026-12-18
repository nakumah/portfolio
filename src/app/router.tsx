/**
 * Every page of the site and the address it lives at.
 *
 * @module app/router
 */
import { createBrowserRouter } from 'react-router';
import { SiteLayout } from '@/components/layout';
import { CaseStudyPage } from '@/features/case-study';
import { HomePage } from '@/features/home';
import { NotFoundPage } from '@/features/not-found';
import { AllProjectsPage } from '@/features/projects';

/**
 * The route table.
 *
 * | Path          | Page                |
 * | ------------- | ------------------- |
 * | `/`           | {@link HomePage}        |
 * | `/work`       | {@link AllProjectsPage} |
 * | `/work/:slug` | {@link CaseStudyPage}   |
 * | anything else | {@link NotFoundPage}    |
 *
 * @remarks
 * All pages render inside {@link SiteLayout} (header, contact, footer).
 * Clean URLs like `/work/mesh-tool` need the server to fall back to
 * `index.html`; `public/.htaccess` does that on Apache/cPanel.
 *
 * @category App
 */
export const router = createBrowserRouter([
  {
    element: <SiteLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'work', element: <AllProjectsPage /> },
      { path: 'work/:slug', element: <CaseStudyPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
