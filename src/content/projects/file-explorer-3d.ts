/**
 * Case study: 3D File Explorer.
 *
 * @module content/projects/file-explorer-3d
 */
import type { Project } from '@/types';

/**
 * 3D File Explorer.
 *
 * @remarks
 * TODO: the summary and stack are placeholders. Fill in `caseStudy`
 * (overview, problem, built, outcome), add `links` and screenshots.
 * Empty sections show a reminder box in development and are hidden in production.
 *
 * @category Projects
 */
export const fileExplorer3d: Project = {
  slug: 'file-explorer-3d',
  title: '3D File Explorer',
  summary: 'Browse your folders as a navigable 3D space, sized by what they hold.',
  category: 'Desktop',
  period: 'Personal project',
  role: 'Solo developer',
  stack: ['Python', 'OpenGL', 'Qt'],
  motif: 'cubes',
  featured: false,
  links: [
    {
      href: 'https://github.com/nakumah/3D-File-Explorer',
      label: 'GitHub',
    },
  ],
  caseStudy: {
    overview: [
      "File World is a 3D file explorer that transforms the mundane task of browsing your hard drive into an immersive, almost dystopian experience—because apparently, the Windows File Explorer wasn't quirky enough.",
      "Built with Python and OpenGL, this desktop application lets you navigate your file system like you're walking through a digital landscape. Files and folders become entities in a 3D space, complete with mouse controls that make you feel like you're piloting a spaceship through your Documents folder.",
    ],

    problem: [
      "Standard file managers are boring. Click folders, see lists, rinse and repeat. Where's the adventure? Where's the sense of exploration?",
      'We wanted to learn OpenGL and work with 3D scenes, so naturally, the logical solution was to build an entire file explorer instead of, you know, a simple tutorial project.',
    ],

    built: [
      'Full 3D navigation with right-click to rotate the world, left-click to open files/folders, and arrow keys to translate around the space',
      'Real-time folder properties panel showing file/folder information and size computation (with a healthy dose of lag for authenticity)',
      "Path navigation bar with history support—travel through your file tree like you're time traveling, except you're just going back to Desktop",
      "Contextual object highlighting in green when you hover over files, so you never forget what you're about to click on",
      "Press Escape to fit the entire world into view—your Zen button when you're lost in the digital wilderness",
      'PyInstaller-compiled executable for distribution on Windows (run as admin for the best experience)',
    ],

    outcome: [
      "We learned OpenGL, built something nobody asked for, and discovered that yes, it's technically possible to make a file browser in 3D. Is it practical? Absolutely not. Is it fun? Absolutely.",
      "The app has bugs 🐜🐞🪲 (heavily documented), hasn't been thoroughly tested, and some features don't work at all (looking at you, Options menu). But it works well enough to browse your files in gloriously unnecessary three dimensions.",
      "Next steps? Probably keeping this as a beautiful, impractical monument to 'just because we can.' Maybe add drive listings, fix the lag on folder size computation, and perhaps cache some things. Or we could just admire it from afar and appreciate the chaos.",
    ],

    heroImage: {
      src: '/images/projects/file-explorer-3d/preview.png',
      alt: '3D File Explorer showing a navigable 3D space with folders and files',
      caption: '3D File Explorer showing a navigable 3D space with folders and files',
    },
    gallery: [
      {
        src: '/images/projects/file-explorer-3d/preview.png',
        alt: '3D File Explorer showing a navigable 3D space with folders and files',
        caption: '3D File Explorer showing a navigable 3D space with folders and files',
      },
      {
        src: '/images/projects/file-explorer-3d/logo.png',
        alt: '3D File Explorer logo',
        caption: '3D File Explorer logo',
      },
    ],
  },
};
