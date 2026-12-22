/**
 * Case study: NIMO Care Association.
 *
 * @module content/projects/nimo-care
 */
import type { Project } from '@/types';

/**
 * NIMO Care Association.
 *
 * @remarks
 * NIMO Care Association is a community-focused nonprofit and humanitarian organization based in Buea, Southwest Region, Cameroon, operating under the motto 'Care With Wisdom.'
 *
 * @category Projects
 */
export const nimoCare: Project = {
  slug: 'nimo-care',
  title: 'NIMO Care Association',
  summary: 'Platform for managing and supporting NGO activities.',
  category: 'Web & mobile',
  period: 'Personal project',
  role: 'Solo developer',
  stack: ['Wordpress'],
  motif: 'chart',
  featured: false,
  links: [
    {
      label: 'Website',
      href: 'https://nimo.africa',
    },
  ],
  caseStudy: {
    overview: [
      "NIMO (NIMO Care Association) is a community-focused nonprofit and humanitarian organization based in Buea, Southwest Region, Cameroon, operating under the motto 'Care With Wisdom.'",
      "The website serves community members, donors, humanitarian partners, and volunteers by presenting NIMO's mission, areas of intervention, team capacities, and field activities across development, research, and cooperation.",
    ],
    problem: [
      'Communities in conflict-affected and crisis-prone regions of Cameroon face disrupted education, heightened gender-based violence (GBV) and child protection risks, and climate-driven emergencies such as flooding and landslides.',
      'NIMO needed a clear, credible digital home to communicate its grassroots model, highlight its multidisciplinary capacity, document ongoing field responses, and give potential partners and supporters a direct way to collaborate.',
    ],
    built: [
      "Clear mission-driven homepage introducing NIMO's 'Care With Wisdom' positioning, core values, vision, mission, and community testimonials.",
      'Structured Areas of Intervention highlighting Education in Emergencies (EiE), Protection (GBV and child protection), and evidence-based Research.',
      'About page detailing organizational objectives and a multidisciplinary roster of specialists (education, gender and development, data analysis, GBV and child protection focal points, medical doctor, and project managers).',
      "Dedicated Offerings page framing NIMO's development, environmental protection, biodiversity conservation, and humanitarian objectives.",
      'Events and news feed documenting field updates, including PSEA safeguarding training, GBV SOP development, Child-Friendly Space activities in Wonya Mavio, menstrual hygiene outreach, UNICEF Child MHPSS Referral Toolkit launch, and Limbe/Kumba emergency responses.',
      'Contact page with direct location, phone, and email details to streamline partnership and support inquiries.',
    ],
    outcome: [
      'Gives NIMO a transparent, public-facing hub that connects grassroots programming with institutional and humanitarian partners across Southwest Cameroon.',
      'Establishes social proof through documented field responses, partner collaborations, and community testimonials spanning education continuity, child safety, and research support.',
      'Optional next steps for the site include replacing anonymous testimonials with attributed partner stories, adding richer project metrics or annual reports, and expanding dedicated program pages as field operations grow.',
    ],
    heroImage: {
      src: '/images/projects/nimo-care/home.png',
      alt: 'NIMO Care Association Homepage',
      caption: 'NIMO Care Association Homepage',
    },
    gallery: [
      {
        src: '/images/projects/nimo-care/events.png',
        alt: 'NIMO Care Association Events',
        caption: 'NIMO Care Association Events',
      },
      {
        src: '/images/projects/nimo-care/mission.png',
        alt: 'NIMO Care Association Mission',
        caption: 'NIMO Care Association Mission',
      },
    ],
  },
};
