/**
 * Case study: Parallel algorithm visualizer.
 *
 * @module content/projects/parallel-algo-viz
 */
import type { Project } from '@/types';

/**
 * Parallel algorithm visualizer.
 *
 * @remarks
 * TODO: the summary and stack are placeholders. Fill in `caseStudy`
 * (overview, problem, built, outcome), add `links` and screenshots.
 * Empty sections show a reminder box in development and are hidden in production.
 *
 * @category Projects
 */
export const parallelAlgoViz: Project = {
  slug: 'parallel-algo-viz',
  title: 'Parallel algorithm visualizer',
  summary: 'Step through parallel sorting and search algorithms and watch each thread do its work.',
  category: 'Desktop',
  period: 'Personal project',
  role: 'Solo developer',
  stack: ['Python', "Erlang", ],
  motif: 'bars',
  featured: true,
  links: [
    {
      href: 'https://github.com/nakumah/VH-418',
      label: 'Github',
    },
  ],
  caseStudy: {
    heroImage: {
      alt: 'Snapshot of tool executing reduce computation',
      src: '/images/projects/parallel-algo-viz/image-1.png',
      caption: 'Snapshot of tool executing reduce computation',
    },
    gallery: [
      {
        alt: 'Snapshot of tool executing reduce computation',
        src: '/images/projects/parallel-algo-viz/image-1.png',
        caption: 'Snapshot of tool executing reduce computation',
      },
      {
        alt: 'Setting configuration',
        src: '/images/projects/parallel-algo-viz/image-7.png',
        caption: 'Server can be configured from UI',
      },
      {
        alt: 'An Empty workspace',
        src: '/images/projects/parallel-algo-viz/image.png',
        caption: 'Empty Workspace',
      },
    ],
    overview: [
      "This project was developed as part of a school curriculum to understand concurrent programming paradigms through Erlang. The goal was to build practical applications that leverage Erlang's lightweight process model and message-passing concurrency.",
      'Erlang was chosen for its robust approach to concurrency, fault-tolerance, and distributed computing. The project demonstrates how functional programming principles combined with the actor model can solve complex multi-threaded problems elegantly.',
    ],
    problem: [
      'Traditional multi-threading in imperative languages involves managing shared mutable state, which is error-prone and leads to race conditions, deadlocks, and difficult debugging. The project aimed to explore an alternative approach using the actor model.',
      "Understanding concurrent systems requires hands-on experience with process synchronization, inter-process communication, and distributed computation. This project provided practical exposure to these concepts through Erlang's proven concurrency model.",
    ],
    built: [
      "Implemented lightweight processes using Erlang's spawn mechanism",
      'Built message-passing communication patterns between concurrent processes',
      'Created fault-tolerant supervisor trees for process monitoring and restart strategies',
      'Developed a worker pool pattern for load distribution across processes',
      'Implemented pattern matching for elegant message handling',
      'Explored recursion-based process loops and tail-call optimization',
      'Built concurrent data processing pipelines',
      'Implemented distributed process coordination',
    ],
    outcome: [
      'Successfully demonstrated how the actor model eliminates many classes of concurrency bugs by avoiding shared mutable state. Message-passing concurrency proved simpler to reason about than traditional thread-based approaches.',
      "Key lessons included the power of pattern matching for concurrent code clarity, the importance of proper process hierarchy and supervision, and how Erlang's 'let it crash' philosophy simplifies error handling in distributed systems.",
      'The project reinforced that functional programming and immutability significantly reduce debugging complexity in concurrent applications, and that proper process design is critical for building scalable systems.',
    ],
  },
};
