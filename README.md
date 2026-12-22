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

| To change...                         | Edit                                                                      |
| ------------------------------------ | ------------------------------------------------------------------------- |
| Name, summary, email, phone, socials | `src/content/profile.ts`                                                  |
| Work history                         | `src/content/experience.ts`                                               |
| Skills                               | `src/content/skills.ts`                                                   |
| Degrees                              | `src/content/education.ts`                                                |
| Publications                         | add BibTeX entries to `assets/references.bib` (add `doi` to link a title) |
| Headline numbers                     | `src/content/stats.ts`                                                    |
| Header links                         | `src/content/navigation.ts`                                               |
| A project or its case study          | `src/content/projects/<slug>.ts`                                          |
| Project order / add a project        | `src/content/projects/index.ts`                                           |
| Page titles, link preview text       | `src/content/seo.ts`                                                      |
| Link preview image                   | replace `public/og-image.jpg` (1200x630, ideally under 300 KB)            |
| Browser tab icon                     | replace `public/favicon.png` and `public/apple-icon.png`                  |
| Resume PDF                           | replace `public/resume.pdf`                                               |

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
build/                   Vite plugin that writes each page's meta tags into static HTML
src/
  app/                   App root and route table
  components/            Shared building blocks that know nothing about features
    ui/                  Button, Tag, Section, Container, Placeholder, Breadcrumbs...
    layout/              SiteLayout, SiteHeader, SiteFooter, Logo, MainNav, PageTransition
    illustrations/       HeroArt and ProjectArt (one file per motif in motifs/)
    icons/               GitHub / LinkedIn marks (other icons come from lucide-react)
    seo/                 PageMeta (<title>, description, canonical and link preview tags)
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
   serves `/work/mesh-tool` from `prerendered/work/mesh-tool.html` (other paths fall back to
   `index.html`), and sets cache headers.

## Automatic deploys (GitHub Actions + FTP)

`.github/workflows/deploy.yml` builds the site on every push and pull request. On a push to
`main` (or **Actions → Build and deploy → Run workflow**) it also uploads `dist/` to your host
over FTP. Only changed files are uploaded. Pull requests are built and checked but never deployed.

### One-time setup

1. **Create an FTP account in cPanel** (_Files → FTP Accounts_). A dedicated account, e.g.
   `deploy@yourdomain.com`, limited to the `public_html` folder is safest.
   Note the **FTP server** name cPanel shows under _Configure FTP Client_ (often `ftp.yourdomain.com`).
2. **Push this repo to GitHub** (a private repository is fine).
3. In the GitHub repo open **Settings → Secrets and variables → Actions** and add:

   | Kind     | Name             | Value                                                                                   |
   | -------- | ---------------- | --------------------------------------------------------------------------------------- |
   | Secret   | `FTP_SERVER`     | e.g. `ftp.yourdomain.com`                                                               |
   | Secret   | `FTP_USERNAME`   | e.g. `deploy@yourdomain.com`                                                            |
   | Secret   | `FTP_PASSWORD`   | the account's password                                                                  |
   | Variable | `FTP_SERVER_DIR` | optional; default `./public_html/`. Use `./` if the account's home **is** `public_html` |
   | Variable | `FTP_PROTOCOL`   | optional; default `ftps` (encrypted). Use `ftp` only if your host has no FTPS           |

4. Push to `main` and watch the **Actions** tab. The first deploy uploads everything; later ones
   upload only what changed.

### Good to know

- The deploy keeps a `.ftp-deploy-sync-state.json` file in the target folder to track what it
  uploaded. Don't delete it, or the next deploy re-uploads everything.
- Files that the deploy never uploaded (e.g. other folders you put in `public_html` yourself)
  are left alone.
- If the upload fails with a TLS or certificate error, your host may only support plain FTP:
  set the `FTP_PROTOCOL` variable to `ftp`. Your password is then sent unencrypted, so prefer
  asking your host to enable FTPS.
