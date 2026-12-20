/**
 * The site owner's identity and contact details.
 *
 * @module content/profile
 */
import type { Profile } from '@/types';

/**
 * Single source of truth for name, summary and contact info.
 *
 * @remarks
 * TODO: replace the GitHub and LinkedIn `href`/`handle` values with the real profiles.
 *
 * @category Content
 */
export const profile: Profile = {
  name: 'Ndeh Akumah',
  title: 'Software Engineer',
  location: 'Vancouver, BC',
  summary:
    'I build engineering software, data integration systems and RESTful APIs, from 3D simulation GUIs used in well cementing research to payment apps with and more.',
  email: 'ndehngwa@gmail.com',
  phoneDisplay: '+1 (778) 957-6756',
  phoneHref: '+17789576756',
  resumePath: '/resume.pdf',
  resumeFileName: 'Ndeh-Akumah-Resume.pdf',
  socials: [
    {
      network: 'github',
      label: 'GitHub',
      href: 'https://github.com/nakumah',
      handle: 'github.com/nakumah',
    },
    {
      network: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/ndeh-akumah',
      handle: 'linkedin.com/in/ndeh-akumah',
    },
  ],
  image: {
    src: '/images/profile/profile-cropped.jpeg',
    alt: 'Ndeh Akumah headshot',
    caption: 'Ndeh Akumah headshot',
  },
};
