/**
 * Vite build configuration.
 *
 * - `@vitejs/plugin-react` enables JSX and Fast Refresh during development.
 * - `@tailwindcss/vite` compiles Tailwind CSS v4 from `src/styles`.
 * - `pageMetaPlugin` writes each page's title and link preview tags into static HTML.
 * - The `@` alias maps to `src/`, so imports read `@/components/...`
 *   instead of long relative paths.
 */
import { fileURLToPath, URL } from 'node:url';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';
import { pageMetaPlugin } from './build/pageMetaPlugin';

export default defineConfig({
  plugins: [react(), tailwindcss(), pageMetaPlugin()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
});
