/**
 * Build environment flags.
 *
 * @module lib/env
 */

/**
 * `true` while running `npm run dev`, `false` in a production build.
 *
 * @remarks
 * Used to show reminder placeholders for missing case study content during
 * development only.
 *
 * @category Utilities
 */
export const IS_DEVELOPMENT: boolean = import.meta.env.DEV;
