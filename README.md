# Ndeh Akumah: portfolio website

Personal portfolio built with **Vite + React 19 + TypeScript + Tailwind CSS v4 + React Router 7**.
It has a single scrolling home page, an "All projects" page and a case study page for every project.

See [`PLAN.md`](./PLAN.md) for the design and development plan.

## Quick start

```bash
npm install       # once
npm run dev       # local dev server at http://localhost:5173
```

| Script              | What it does                                                         |
| ------------------- | -------------------------------------------------------------------- |
| `npm run dev`       | Dev server with hot reload. Shows "To do" boxes for missing content. |
| `npm run build`     | Type-checks, then builds the production site into `dist/`.           |
| `npm run preview`   | Serves `dist/` locally to check the production build.                |
| `npm run typecheck` | TypeScript only.                                                     |
| `npm run lint`      | ESLint.                                                              |
| `npm run format`    | Prettier (also sorts Tailwind classes).                              |
| `npm run docs`      | Generates the code reference into `docs/api/` with TypeDoc.          |

## Editing content

All text lives in **`src/content/`**. Components never hard-code it.

| To change...                         | Edit                             |
| ------------------------------------ | -------------------------------- |
| Name, summary, email, phone, socials | `src/content/profile.ts`         |
| Work history                         | `src/content/experience.ts`      |
| Skills                               | `src/content/skills.ts`          |
| Degrees                              | `src/content/education.ts`       |
| Headline numbers                     | `src/content/stats.ts`           |
| Header links                         | `src/content/navigation.ts`      |
| A project or its case study          | `src/content/projects/<slug>.ts` |
| Project order / add a project        | `src/content/projects/index.ts`  |
| Resume PDF                           | replace `public/resume.pdf`      |

### Adding a project

1. Copy any file in `src/content/projects/` to `<new-slug>.ts` and change its fields.
2. Import it in `src/content/projects/index.ts` and add it to the `projects` array.
3. Put screenshots in `public/images/projects/<new-slug>/` and reference them as
   `/images/projects/<new-slug>/1.png` in `caseStudy.heroImage` or `caseStudy.gallery`.

Case study sections are all optional. In `npm run dev` an empty section shows a dashed
**To do** box; in the production build it is hidden.

## Folder structure

```
public/                  Copied as-is into the build: logo, resume.pdf, .htaccess
src/
  app/                   App root and route table
  components/            Shared building blocks that know nothing about features
    ui/                  Button, Tag, Section, Container, Placeholder, Breadcrumbs...
    layout/              SiteLayout, SiteHeader, SiteFooter, Logo, MainNav, PageTransition
    illustrations/       HeroArt and ProjectArt (one file per motif in motifs/)
    icons/               GitHub / LinkedIn marks (other icons come from lucide-react)
    seo/                 PageMeta (<title> and description)
  content/               All site text and data (see above)
  features/              One folder per feature, each with its own components
    home/                Home page and its sections
    projects/            Project card, grid, category filter, All projects page
    case-study/          Case study page and its parts; section config in caseStudy.sections.ts
    contact/             Contact band shown on every page
    theme/               Light/dark mode: provider, hook, toggle, storage
    not-found/           404 page
  hooks/                 Shared React hooks (useScrollToHash)
  lib/                   Pure helper functions (no React)
  styles/                tokens.css (colours), theme.css (Tailwind mapping), base.css
  types/                 Content type definitions, one file per type
```

Conventions:

- **One component per folder**: `ComponentName/ComponentName.tsx` plus an `index.ts` that re-exports it.
- **Each feature folder has an `index.ts`** listing what other code may import from it.
- **Imports use the `@/` alias** for `src/`, e.g. `import { profile } from '@/content'`.
- **Colours come from tokens** (`bg-surface`, `text-brand`...), never raw hex values in components.

## Theme

Light mode is the default and is forced: the device's dark-mode setting is ignored.
Visitors can switch to dark mode with the moon button in the header, and the choice is saved
in `localStorage` (`site-mode`). A small script in `index.html` applies a saved choice before
the first paint, so there is no flash. Colours for both modes are in `src/styles/tokens.css`.

## Documentation comments

Every exported function, component, type and constant has a **TSDoc** comment (`/** ... */`).
`npm run docs` turns them into an HTML reference in `docs/api/` (open `docs/api/index.html`).

When adding code, follow the same pattern:

````ts
/**
 * One-line summary of what it does.
 *
 * @remarks Longer notes: why it exists, edge cases, where it is used.
 *
 * @param name - What the parameter means.
 * @returns What comes back.
 *
 * @example
 * ```ts
 * doSomething('value');
 * ```
 *
 * @category Group name in the docs sidebar
 */
````

Every file also starts with a `@module` comment describing its purpose.

## Deploying to cPanel (shared hosting)

1. `npm run build`
2. Upload **the contents of** `dist/` (including the hidden `.htaccess`) into `public_html/`
   with cPanel File Manager or FTP.
3. In cPanel, turn on AutoSSL / Let's Encrypt. `.htaccess` then redirects all traffic to HTTPS,
   sends paths like `/work/mesh-tool` to `index.html`, and sets cache headers.
