/**
 * Case study: Static Web Crawler.
 *
 * @module content/projects/web-crawler
 */
import type { Project } from '@/types';

/**
 * Static Web Crawler.
 *
 * @remarks
 * TODO: the summary and stack are placeholders. Fill in `caseStudy`
 * (overview, problem, built, outcome), add `links` and screenshots.
 * Empty sections show a reminder box in development and are hidden in production.
 *
 * @category Projects
 */
export const webCrawler: Project = {
  slug: 'web-crawler',
  title: 'Static Web Crawler',
  summary: 'Crawls a static site, maps its links and reports broken pages.',
  category: 'Desktop',
  period: 'Personal project',
  role: 'Solo developer',
  stack: ['Python', 'HTML'],
  motif: 'graph',
  featured: false,
  links: [
    {
      href: 'https://github.com/nakumah/CurlingDataExtractor',
      label: 'GitHub',
    },
  ],
  caseStudy: {
    overview: [
      'A data extraction tool built for a friend who needed help accessing curling tournament scores from the World Curling results website.',
      'Instead of building a complex web crawler, the solution pragmatically uses manually downloaded static HTML pages with Python extraction scripts to process and organize the data.',
    ],

    problem: [
      'Web scraping curling tournament results involves handling numerous edge cases and requires complex crawler infrastructure with a steeper learning curve.',
      'A simpler approach was needed within the available time frame that could reliably extract tournament data without brittleness.',
    ],

    built: [
      'Static HTML extraction pipeline that processes pre-downloaded tournament pages from results.worldcurling.org',
      'DataGrid class for structured tournament data management with support for multiple countries, draws, and games',
      'Two extraction modes: score box details (round-by-round scorecards per game) and tournament totals (country matchup results)',
      'Country name mapping system to standardize international team names and abbreviations',
      'CSV export functionality organized by tournament and draw for easy analysis',
      'Error logging and recovery to handle parsing edge cases gracefully',
    ],

    outcome: [
      'Successfully delivers a maintainable solution that prioritizes pragmatism over perfect automation. The manual step of downloading pages is tedious but trivial, while the extraction logic is robust and reusable.',
      "Demonstrates that sometimes 'manual labour has beauty' — an elegant, understandable solution beats overengineering for the problem at hand.",
      'The structured output makes curling tournament data accessible and analyzable in standard formats.',
    ],
    heroImage: {
      src: '/images/projects/web-crawler/1.svg',
      alt: 'World Curling results page showing tournament data and results tab',
    },

    gallery: [
      {
        src: '/images/projects/web-crawler/1.svg',
        alt: 'World Curling results page showing tournament data and results tab',
        caption: 'Data extraction',
      },
      {
        src: '/images/projects/web-crawler/image1.png',
        alt: 'Browser save dialog showing how to export a webpage for processing',
        caption: 'Browser save dialog showing how to export a webpage for processing',
      },
      {
        src: '/images/projects/web-crawler/image2.png',
        alt: 'Browser save dialog showing how to export a webpage for processing',
        caption: 'Browser save dialog showing how to export a webpage for processing',
      },
    ],
  },
};
