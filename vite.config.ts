/**
 * Vite build configuration.
 *
 * - `@vitejs/plugin-react` enables JSX and Fast Refresh during development.
 * - `@tailwindcss/vite` compiles Tailwind CSS v4 from `src/styles`.
 * - The `@` alias maps to `src/`, so imports read `@/components/...`
 *   instead of long relative paths.
 */
import { fileURLToPath, URL } from 'node:url';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
});
