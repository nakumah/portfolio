/**
 * Case study: Spotify recommendation system.
 *
 * @module content/projects/spotify-recommender
 */
import type { Project } from '@/types';

/**
 * Spotify recommendation system.
 *
 * @remarks
 * TODO: the summary and stack are placeholders. Fill in `caseStudy`
 * (overview, problem, built, outcome), add `links` and screenshots.
 * Empty sections show a reminder box in development and are hidden in production.
 *
 * @category Projects
 */
export const spotifyRecommender: Project = {
  slug: 'spotify-recommender',
  title: 'Spotify recommendation system',
  summary: 'Suggests new tracks from your listening history using audio features.',
  category: 'Web & mobile',
  period: 'Personal project',
  role: 'Solo developer',
  stack: ['TypeScript', 'REST APIs', 'Node.js', 'Firebase', 'Railway'],
  motif: 'music',
  featured: true,
  links: [
    {
      href: 'https://github.com/nakumah/song-begger',
      label: 'Github-Client',
    },
    {
      href: 'https://github.com/nakumah/song-begger-server',
      label: 'Github-Server',
    },
    {
      href: 'https://songbeggar.web.app',
      label: 'Website',
    },
  ],
  caseStudy: {
    overview: [
      'SongBegger is an Ionic/Firebase app that lets you search for songs and crowdsource recommendations from your contacts.',
      'Because asking friends directly is so 2010s. Now you just share a link and let them flex their taste in a shared feed.',
    ],
    problem: [
      'Musicians and music lovers want recommendations, but texting back and forth is friction city.',
    ],
    built: [
      'React + Ionic for cross-platform mobile',
      'Firebase for auth and real-time recommendations',
      'Spotify API integration for song metadata',
      'Audio player built-in so you can preview before you commit',
    ],
    outcome: ['A delightfully chaotic playlist from your entire crew, all in one app.'],
    heroImage: {
      src: '/images/projects/spotify-recommender/beggar2.png',
      alt: 'SongBegger hero screenshot',
      caption: 'SongBegger hero screenshot',
    },
    gallery: [
      {
        src: '/images/projects/spotify-recommender/beggar1.png',
        alt: 'SongBegger query spotify screenshot',
        caption: 'SongBegger query spotify screenshot',
      },
      {
        src: '/images/projects/spotify-recommender/beggar2.png',
        alt: 'SongBegger recommendation screenshot',
        caption: 'SongBegger recommendation screenshot',
      },
      {
        src: '/images/projects/spotify-recommender/beggar3.png',
        alt: 'SongBeggar contact page',
        caption: 'SongBeggar contact page',
      },
    ],
  },
};
