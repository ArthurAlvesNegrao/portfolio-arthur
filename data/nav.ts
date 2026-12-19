import type { NavItem } from '@/types/content';

/**
 * GitHub/LinkedIn icons in the navbar are rendered directly from
 * data/person.ts (githubUrl/linkedinUrl) rather than duplicated here as
 * NavItems — one URL, one source (architecture review §16.2 duplication
 * rule applied to nav data too).
 */
export const navItems = [
  { id: 'nav-home', label: 'Home', href: '/', kind: 'route' },
  { id: 'nav-about', label: 'About', href: '#about', kind: 'anchor' },
  { id: 'nav-journey', label: 'Journey', href: '#journey', kind: 'anchor' },
  { id: 'nav-projects', label: 'Projects', href: '/projects', kind: 'route' },
  { id: 'nav-experience', label: 'Experience', href: '#experience', kind: 'anchor' },
  { id: 'nav-education', label: 'Education', href: '#education', kind: 'anchor' },
  { id: 'nav-skills', label: 'Skills', href: '#skills', kind: 'anchor' },
  { id: 'nav-resume', label: 'Resume', href: '/resume', kind: 'route' },
  { id: 'nav-recognition', label: 'Recognition', href: '/recognition', kind: 'route' },
  { id: 'nav-gallery', label: 'Gallery', href: '/gallery', kind: 'route' },
  { id: 'nav-contact', label: 'Contact', href: '#contact', kind: 'anchor' },
] as const satisfies NavItem[];
