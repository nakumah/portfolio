/**
 * Barrel file: re-exports every content type so the rest of the app can write
 * `import type { Project } from '@/types'`.
 *
 * @module types
 */
export type * from './education.types';
export type * from './experience.types';
export type * from './navigation.types';
export type * from './profile.types';
export type * from './project.types';
export type * from './publication.types';
export type * from './skills.types';
export type * from './stats.types';
