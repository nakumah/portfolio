# Portfolio website: development and design plan

Owner: Ndeh Akumah
Status: phases 0–4 done (mock approved; site runs locally with placeholder case studies). Next: phase 5 polish.

## 1. Goals

- Simple, fast and functional. A recruiter should understand who you are in about 10 seconds.
- Content comes from the resume (`assets/ndeh_akumah_resume.pdf`), with room to grow every project into a full case study.
- Easy to update: all content lives in typed TypeScript data files, not inside components.
- Static build that runs on your shared cPanel host.

## 2. Decisions so far

| Topic               | Decision                                                                                                                                           |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Structure           | Hybrid: single-page home plus one case study page per project                                                                                      |
| Style               | Clean and minimal. White is the primary colour, with blue accents (from `logo_blue.png`) and off-white/cream shades for bands, cards and chips     |
| Theme               | Light mode is forced by default (device setting ignored). Dark mode only through a manual toggle in the nav; the choice is saved in `localStorage` |
| Public contact info | Email, phone, downloadable resume PDF (no contact form)                                                                                            |
| Hosting             | Own domain on shared hosting (cPanel/FTP), static files                                                                                            |
| Placeholder content | Screenshots, project write-ups, GitHub/LinkedIn URLs and photo come later                                                                          |
| Stack               | Vite + React + TypeScript + Tailwind CSS + React Router + Motion                                                                                   |

## 3. Site map

```
/                         Home (single scrolling page)
  #about                  Hero + short summary + resume/contact buttons
  #work                   Featured projects grid (links to case studies)
  #experience             Timeline: UBC, Zitopay, Quesers, Findie
  #skills                 Grouped skill chips
  #education              UBC MASc, University of Buea BEng
  #contact                Email, phone, GitHub, LinkedIn, resume download
/work                     All projects, filterable by category (Desktop, Web/Mobile, Research)
/work/:slug               Case study page (one per project)
/resume.pdf               The PDF, served as a static file
*                         404 page
```

Projects that each get a case study (10):

1. Well cementing simulation platform (UBC Complex Fluids Group)
2. Live Wallpaper Engine
3. Parallel algorithm visualization tool
4. 3D Mesh Manipulation Tool
5. Static Web Crawler
6. Natural Language Translator (VS Code extension)
7. Joke Teller
8. 3D File Explorer
9. Spotify music recommendation system
10. Potato-chip taste tracker

Quesers, Findie and Zitopay "Scan to Pay" can be added as case studies later. They sit under Experience for now.

## 4. Case study template

Every case study page uses the same sections, so a project can start short and grow later:

1. Header: title, one-line summary, role, timeframe, category, tech tags, links (GitHub, demo)
2. Hero image or video (placeholder until provided)
3. Overview: what it is and who it's for
4. The problem
5. What I built: key features, architecture, interesting decisions
6. Tech stack
7. Outcome / what I learned
8. Gallery (optional)
9. Previous / next project navigation

A missing section is simply hidden, so a project with only a summary still looks finished.

## 5. Design system

**Colour** (from the logo gradient)

| Token         | Light     | Dark      | Use                                     |
| ------------- | --------- | --------- | --------------------------------------- |
| `bg`          | `#ffffff` | `#0a0f1c` | Page background (primary)               |
| `surface`     | `#faf7f0` | `#121a2e` | Off-white bands (Experience, Education) |
| `cream`       | `#f4efe3` | `#16213d` | Tags/chips, illustration grounds        |
| `line`        | `#ebe4d4` | `#232d45` | Borders and dividers                    |
| `ink`         | `#14161f` | `#e9edf7` | Body text                               |
| `muted`       | `#5d6170` | `#9aa4bb` | Secondary text                          |
| `brand`       | `#2a52c9` | `#7a9dff` | Links, buttons, highlights              |
| `brand-deep`  | `#001a66` | `#001a66` | Gradient end                            |
| `brand-light` | `#6b96ff` | `#6b96ff` | Gradient start                          |

**Type**

- Headings: Plus Jakarta Sans 700/800
- Body: Inter 400/500, 16–17px, max ~68 characters per line
- The brush-script logo is used as an image only (nav and footer), never as a text font

**Layout**

- Max content width 1200px, 8px spacing scale
- Mobile-first, tested at 360px, 768px and 1280px
- Theme: `<html data-mode="dark">` switches tokens. A tiny inline script in `<head>` applies the saved choice before first paint, so there's no flash. No `prefers-color-scheme` anywhere
- Light motion only (fade/slide on route change, hover lift on cards), turned off under `prefers-reduced-motion`

**Components**
`Navbar`, `ThemeToggle`, `Hero`, `Section`, `ProjectCard`, `ExperienceItem`, `SkillGroup`, `Tag`, `Button`, `CaseStudyLayout`, `ProjectNav`, `Footer`

## 6. Tech stack

| Concern   | Choice                                                                   | Why                                                                                                                                |
| --------- | ------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| Build     | Vite                                                                     | Fast and simple; outputs plain static files                                                                                        |
| UI        | React 19 + TypeScript                                                    | Your listed skills; typed content data                                                                                             |
| Styling   | Tailwind CSS v4                                                          | Fast to build a consistent minimal look; design tokens as CSS variables                                                            |
| Routing   | React Router v7 (data/library mode)                                      | `/work/:slug` pages                                                                                                                |
| Content   | Typed TypeScript data files, one per project                             | Matches the fixed case study template, type-checked, empty sections hide automatically. MDX can be added later for free-form posts |
| Animation | Motion (`motion/react`)                                                  | Small route and hover transitions                                                                                                  |
| Icons     | lucide-react + simple-icons                                              | Clean line icons, brand logos for GitHub/LinkedIn                                                                                  |
| SEO       | React 19 native `<title>`/`<meta>`, plus prerendering (`vite-react-ssg`) | Each page is real HTML, so link previews and search work                                                                           |
| Quality   | ESLint, Prettier, Vitest + Testing Library (light)                       | Keep it tidy without heavy test overhead                                                                                           |

## 7. Project structure

See the **Folder structure** section of `README.md` for the full, current layout. In short:
`src/app` (router), `src/components` (shared UI, layout, illustrations, icons, SEO),
`src/content` (all text, one file per project), `src/features` (home, projects, case-study,
contact, theme, not-found), `src/hooks`, `src/lib`, `src/styles`, `src/types`.
Every component has its own folder; every exported item has a TSDoc comment and
`npm run docs` builds the reference into `docs/api/`.

## 8. Deployment (shared cPanel hosting)

1. `npm run build` produces `dist/` (prerendered HTML for every route).
2. Upload `dist/` contents to `public_html/` using cPanel File Manager or FTP.
3. `.htaccess` sends unknown paths to `index.html` (for client routing) and sets long cache headers on hashed assets.
4. Optional, later: a GitHub Action (`SamKirkland/FTP-Deploy-Action`) deploys automatically on push to `main`.
5. Enable free SSL (AutoSSL / Let's Encrypt) in cPanel and force HTTPS in `.htaccess`.

## 9. Phases

| Phase           | Work                                                                                                              | Output                                   |
| --------------- | ----------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| 0. Review       | You review the plan and the mock pages                                                                            | Approved design direction                |
| 1. Setup        | Vite + TS + Tailwind + Router + lint/format, tokens, base layout, theme toggle                                    | Running skeleton                         |
| 2. Content      | Move resume content into `src/content/*`, add the 10 project entries                                              | Typed content                            |
| 3. Home         | Hero, Work grid, Experience, Skills, Education, Contact                                                           | Finished home page                       |
| 4. Case studies | Case study page and section config, `/work` list with filters, prev/next nav                                      | 10 case study pages (placeholder bodies) |
| 5. Polish       | Responsive pass, accessibility (keyboard, contrast, alt text), dark mode, motion, 404, favicon, Open Graph images | Launch-ready                             |
| 6. Ship         | Prerender, `.htaccess`, upload to cPanel, SSL, Lighthouse check (target 95+)                                      | Live site                                |
| 7. Grow         | Fill in case studies, screenshots, photo; optional blog                                                           | Ongoing                                  |

## 10. What I need from you

- GitHub and LinkedIn URLs
- A photo (optional; the logo can stand in)
- For each project: 1–3 screenshots or a short video, GitHub/demo link, and a few sentences about the problem and your role
- Your domain name, and whether you have FTP credentials or only cPanel File Manager
- Confirmation that the phone number should be public (spam risk; it can be shown only on the resume PDF instead)

## 11. Open questions

- Should the site use the "awakedom" name anywhere, e.g. as the domain or footer brand?
- Should the green and red logo variants be used (e.g. per project category), or blue only?
