/**
 * Skills grouped by area. Taken from the resume.
 *
 * @module content/skills
 */
import type { SkillGroup } from '@/types';

/**
 * Skill groups shown in the Skills section, in display order.
 *
 * @category Content
 */
export const skillGroups: SkillGroup[] = [
  {
    name: 'Languages & frameworks',
    skills: [
      'Julia',
      'Python',
      'React',
      'TypeScript',
      'C',
      'C++',
      'JavaScript',
      'Ionic',
      'HTML',
      'CSS',
      'NSIS',
      'Qt',
      'PySide6',
      'Erlang',
      'OpenGL',
    ],
  },
  { name: 'Data & integration', skills: ['REST APIs', 'SQL', 'JSON', 'XML'] },
  { name: 'Tools & platforms', skills: ['Git', 'JetBrains', 'Postman', 'Docker', 'AWS', 'Azure'] },
  { name: 'Databases', skills: ['PostgreSQL', 'MySQL', 'SQLite', 'Firebase'] },
  {
    name: 'Development',
    skills: [
      'API integration',
      'Interface development',
      'Data structures & algorithms',
      'Testing',
      'CI/CD',
      'Automation',
    ],
  },
];
