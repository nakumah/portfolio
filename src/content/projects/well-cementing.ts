/**
 * Case study: well cementing simulation platform (UBC Complex Fluids Group).
 *
 * @module content/projects/well-cementing
 */
import type { Project } from '@/types';

/**
 * The flagship research project. Written from the resume; add screenshots and
 * an outcome when available.
 *
 * @remarks
 * TODO: confirm the `stack` list, add a hero image and gallery, and write the outcome.
 *
 * @category Projects
 */
export const wellCementing: Project = {
  slug: 'well-cementing',
  title: 'Well cementing simulation platform',
  summary:
    'A cross-platform engineering GUI that brings 1D, 2D and 3D numerical solvers for primary and remedial well cementing into one tool.',
  category: 'Research',
  period: '2022 – present',
  role: 'Software engineer, researcher',
  stack: ['Julia', 'Python', 'PySide6', 'OpenGL'],
  motif: 'wellbore',
  featured: true,
  links: [
    {
      href: 'https://complex.mech.ubc.ca/research/cementing/seal/',
      label: 'Complex Fluids Group',
    },
  ],
  caseStudy: {
    heroImage: {
      alt: 'Screenshot of well cementing software',
      src: '/images/projects/well-cementing/1.png',
      caption: 'See full details at the complex fluids laboratory website',
    },
    gallery: [
      {
        alt: 'Screenshot coallage of well cemeting software',
        src: '/images/projects/well-cementing/2.png',
        caption: 'Collage of well cementing software',
      },
      {
        alt: 'Screenshot showing sample numerical models',
        src: '/images/projects/well-cementing/3.png',
        caption: 'Sample numerical models',
      },
      {
        alt: 'Screenshot  showing different measurement systems',
        src: '/images/projects/well-cementing/4.png',
        caption: 'Different measurement systems',
      },
    ],
    overview: [
      'The Complex Fluids Group at UBC has spent more than 25 years studying how cement slurries displace drilling fluid in oil and gas wells. This platform packages that research, over 100 journal publications, into software engineers can use to plan primary and remedial cementing jobs.',
    ],
    problem: [
      'The models existed as separate 1D, 2D and 3D solvers, each with its own inputs and units. Field engineers needed one tool that could set up a well, run the right solver and show the results in context.',
    ],
    built: [
      'Integrated high-performance 1D, 2D and 3D numerical solvers behind a single interface.',
      'Real-time 2D/3D rendering of subsurface wellbore trajectories.',
      'A multi-unit measurement system, so users work in field or SI units.',
      'Ran large simulations on Compute Canada and UBC’s ARC Sockeye cluster, and coordinated distributed development across the team.',
    ],
    outcome: ['Brought the platform to technology readiness level 6/7.'],
  },
};
