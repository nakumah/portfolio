/**
 * Case study: Joke Teller.
 *
 * @module content/projects/joke-teller
 */
import type { Project } from '@/types';

/**
 * Joke Teller.
 *
 * @remarks
 * TODO: the summary and stack are placeholders. Fill in `caseStudy`
 * (overview, problem, built, outcome), add `links` and screenshots.
 * Empty sections show a reminder box in development and are hidden in production.
 *
 * @category Projects
 */
export const jokeTeller: Project = {
  slug: 'joke-teller',
  title: 'Joke Teller',
  summary: 'A small desktop companion that fetches and reads out a joke on demand.',
  category: 'Desktop',
  period: 'Personal project',
  role: 'Solo developer',
  stack: ['Python', 'REST APIs'],
  motif: 'chat',
  featured: false,
  links: [
    {
      href: 'https://github.com/nakumah/RoastMe',
      label: 'GitHub',
    },
    {
      href: 'https://humorme.readthedocs.io',
      label: 'Documentation',
    },
  ],
  caseStudy: {
    overview: [
      "A desktop companion that whispers jokes and insults at you while you're drowning in code, because apparently suffering alone is so last season.",
      'Built with Python and PySide6, Humor Me floats around your screen like a tiny hype-person for your terminal sessions, ready to roast you or tickle your funny bone whenever things get too real.',
      "It's basically your coworker who shows up with a joke when you're one TypeScript error away from becoming one with your monitor.",
    ],
    problem: [
      "Deep in the programming trenches, there's a critical shortage of spontaneous humor to prevent mental meltdowns.",
      "Public API-based jokes exist, but they're just sitting there on the internet, completely ignoring the coder's existential crisis happening right here, right now.",
      "Sometimes you need a little bubble of levity to pop up uninvited and remind you that your 3-hour debugging session isn't actually the end of the world.",
    ],
    built: [
      'Floating bubble window that spawns at top-right of your screen like a friendly ghost',
      'Dual API integration: JokesAPI for the wholesome stuff and EvilInsults for when you need to roast yourself',
      'Customizable settings shrine: fetch interval, language preferences, joke categories, profanity filters, and joke type selection',
      'Auto-hiding bubbles that vanish after 60 seconds (or immediately if you reject their humor)',
      'System tray integration so you can quit the app without quitting life',
      "Copy-to-clipboard functionality because sharing is caring, even when it's insults",
      'Persistent local storage that remembers your preferences between sessions',
      'Live console that shows what your app is doing behind the scenes (transparency is key)',
      'Smooth window positioning with draggable bubbles that respect your screen boundaries',
    ],
    outcome: [
      "Successfully deployed as a Windows executable that actually doesn't trigger every antivirus on Earth (most of the time).",
      'Reached v2.0.0 stability after a complete refactoring, proving that even joke delivery apps deserve serious engineering.',
      "Proof of concept that desktop applications don't need to be boring—they can be whimsical, functional, and genuinely useful for mental health during programming marathons.",
      'Learned that Qt/PySide6 is surprisingly pleasant for rapid desktop UI development, and that the real treasure was the laughs we delivered along the way.',
    ],
    heroImage: {
      src: '/images/projects/joke-teller/bubble.png',
      alt: 'Demonstration of Joke Teller showing joke bubbles and interactions',
      caption: 'Demonstration of Joke Teller showing joke bubbles and interactions',
    },
    gallery: [
      {
        src: '/images/projects/joke-teller/bubble.png',
        alt: 'Joke Teller app showing a joke bubble',
        caption: 'Joke Teller app showing a joke bubble',
      },
      {
        src: '/images/projects/joke-teller/settings.png',
        alt: 'Joke Teller app showing the settings window',
        caption: 'Joke Teller app showing the settings window',
      },
    ],
  },
};
