/**
 * Header navigation links.
 *
 * @module content/navigation
 */
import type { NavItem } from '@/types';

/**
 * Links shown in the site header, left to right.
 *
 * @category Content
 */
export const navItems: NavItem[] = [
  { label: 'Work', to: '/#work' },
  { label: 'Experience', to: '/#experience' },
  { label: 'Publications', to: '/#publications' },
  { label: 'Skills', to: '/#skills' },
  { label: 'Contact', to: '#contact' },
  { label: 'All projects', to: '/work', showOnMobile: true },
];
