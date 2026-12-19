/**
 * Case study: Natural Language Translator.
 *
 * @module content/projects/nl-translator
 */
import type { Project } from '@/types';

/**
 * Natural Language Translator.
 *
 * @remarks
 * TODO: the summary and stack are placeholders. Fill in `caseStudy`
 * (overview, problem, built, outcome), add `links` and screenshots.
 * Empty sections show a reminder box in development and are hidden in production.
 *
 * @category Projects
 */
export const nlTranslator: Project = {
  slug: 'nl-translator',
  title: 'Natural Language Translator',
  summary:
    'A VS Code extension that translates selected text and comments without leaving the editor.',
  category: 'Desktop',
  period: 'Personal project',
  role: 'Solo developer',
  stack: ['TypeScript', 'VS Code API'],
  motif: 'code',
  featured: true,
  links: [
    {
      href: 'https://marketplace.visualstudio.com/items?itemName=akumah47.easycomments',
      label: 'VS Code Marketplace',
    },
    {
      href: 'https://github.com/nakumah/easycomments',
      label: 'GitHub',
    },
  ],
  caseStudy: {
    overview: [
      'EasyComments is a VSCode extension that translates code comments from one language to another, enabling developers to collaborate across language barriers and understand code written in foreign languages.',
      "The extension targets multilingual development teams and developers who need to work with or learn from code in languages they don't speak fluently.",
    ],
    problem: [
      'Natural language barriers prevent effective collaboration in diverse development teams and make it difficult to understand codebases written in unfamiliar languages.',
      'Developers working with international colleagues or studying code in different languages face productivity loss when trying to comprehend comments and documentation they cannot read.',
    ],
    built: [
      'Multi-source translation architecture: Integrates Google Translate, DeepL, and Microsoft Translator to provide redundancy and language-specific quality.',
      'Semantic translation validation: Compares translations using reverse-translation and cosine similarity scoring via Cortical.io to automatically select the best result.',
      'Hover-based UI: Displays translations in VSCode hover tooltips with inline language and source switching without disrupting the editing workflow.',
      'Intelligent caching: Stores translation results keyed by content, language pair, and translation source to avoid redundant API calls.',
      'Comment parsing with language detection: Uses TextMate grammars to identify comments and distinguish between code and translatable text.',
      'Configuration management: Supports user preferences for target language (defaults to system language), translation source (google/deepL/microsoft/combined mode), and comment detection settings.',
      "Event-driven extension lifecycle: Hooks into VSCode's document change and editor switch events to dynamically parse and cache comments.",
    ],
    outcome: [
      'The project successfully demonstrates several software design patterns in production: the Strategy pattern for swappable translation providers, the Adapter pattern for normalizing API responses, the Decorator pattern for semantic scoring, and the Cache pattern for performance optimization.',
      'Key lessons: abstraction layers around external APIs enable easy provider switching and testing; semantic validation outweighs naive language detection for translation quality; intelligent caching is critical for minimizing API costs in real-time features.',
      'Future improvements identified include better JSDoc comment parsing, support for languages with different comment syntax, and machine learning-based translation selection instead of simple scoring.',
    ],
    heroImage: {
      src: '/images/projects/nl-translator/easycomments.gif',
      alt: 'Animated demonstration of EasyComments showing hover translation and changing target language',
    },
    gallery: [
      {
        src: '/images/projects/nl-translator/easycomments-logo.png',
        alt: 'EasyComments VSCode extension logo',
      },
      {
        src: '/images/projects/nl-translator/easycomments.gif',
        alt: 'Animated demonstration of EasyComments showing hover translation and changing target language',
      },
    ],
  },
};
