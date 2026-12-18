/**
 * Work history, newest first. Taken from the resume.
 *
 * @module content/experience
 */
import type { Job } from '@/types';

/**
 * Positions shown in the Experience timeline, newest first.
 *
 * @category Content
 */
export const experience: Job[] = [
  {
    title: 'Software engineer, researcher',
    organization: 'Complex Fluids Group, UBC',
    location: 'Vancouver, Canada',
    period: 'Sept 2022 – present',
    highlights: [
      'Oversaw the integration of high-performance 1D, 2D and 3D numerical solvers to optimize primary and remedial well cementing operations.',
      'Built an interactive, cross-platform engineering GUI with real-time 2D/3D subsurface wellbore trajectory rendering and multi-unit measurement systems.',
      'Worked with multidisciplinary teams to turn 25+ years of peer-reviewed fluid mechanics research (100+ journal publications) into a TRL 6/7 software platform.',
      'Managed the lab’s remote computing resources (Compute Canada, UBC ARC Sockeye) and coordinated distributed development for high-performance simulations.',
    ],
  },
  {
    title: 'Software engineer, intern',
    organization: 'Zitopay',
    scale: '50k+ users',
    location: 'Limbe, Cameroon',
    period: 'Jun – Dec 2020',
    highlights: [
      'Developed and maintained web applications and Flutter/NPM packages for payment APIs.',
      'Built “Scan to Pay” features and contributed to customer onboarding documentation.',
      'Worked with cross-functional teams on API design and integration.',
    ],
  },
  {
    title: 'Software engineer, cofounder',
    organization: 'Quesers',
    scale: '300+ users',
    location: 'Buea, Cameroon',
    period: '2019 – 2023',
    highlights: [
      'Led product architecture and API development for mobile and web apps.',
      'Built search algorithms and managed backend infrastructure for scalability.',
    ],
  },
  {
    title: 'Software engineer, cofounder',
    organization: 'Findie',
    scale: '200+ users',
    location: 'Buea, Cameroon',
    period: '2019 – 2023',
    highlights: [
      'Designed and developed mobile app interfaces; integrated MapBox and OpenStreetMap.',
      'Managed project direction, quality assurance and system maintenance.',
    ],
  },
];
