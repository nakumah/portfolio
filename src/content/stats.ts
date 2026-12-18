/**
 * Headline numbers for the stats bar. Every figure comes from the resume.
 *
 * @module content/stats
 */
import type { Stat } from '@/types';
import { projects } from './projects';

/**
 * Figures shown under the hero, in display order.
 *
 * @remarks
 * The project count is computed, so it stays correct as projects are added.
 *
 * @category Content
 */
export const stats: Stat[] = [
  { value: '6+', label: 'years building software' },
  { value: '50k+', label: 'users at Zitopay' },
  { value: '100+', label: 'research papers turned into software' },
  { value: String(projects.length), label: 'projects with case studies' },
];
