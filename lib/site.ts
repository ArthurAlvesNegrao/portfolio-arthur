import packageJson from '../package.json';

/**
 * Site-wide constants. Values that differ per environment come from
 * NEXT_PUBLIC_* variables (see .env.example), with production defaults.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '/portfolio-arthur';

export const SITE = {
  /** Canonical origin, without basePath. */
  origin: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://arthuralvesnegrao.github.io',
  basePath,
  name: 'Arthur Alves Negrão',
  shortName: 'Arthur Negrão',
  initials: 'AN',
  title: 'Arthur Alves Negrão | Electrical Engineering Portfolio',
  description:
    'Electrical Engineering student specializing in Automation, Embedded Systems and Industrial Quality — projects, experience and academic journey.',
  keywords: [
    'Arthur Alves Negrão',
    'Electrical Engineering',
    'Embedded Systems',
    'ESP32',
    'Industrial Automation',
    'Industrial Quality',
    'PCB Design',
    'IFSP Campinas',
    'Pirelli',
    'Portfolio',
  ],
  version: packageJson.version,
  /**
   * Preview builds (e.g. v2 published next to v1 for review) set
   * NEXT_PUBLIC_NOINDEX=1 so search engines don't index two copies.
   */
  noindex: process.env.NEXT_PUBLIC_NOINDEX === '1',
  /** Formspree form id for the contact form (optional, see Contact). */
  formspreeId: process.env.NEXT_PUBLIC_FORMSPREE_ID ?? '',
  footerMessage:
    'Engineering is not only about building systems. It is about continuously learning, improving and creating solutions that make a difference.',
} as const;

/** Absolute URL for a site path, including basePath (canonical/OG/sitemap). */
export function absoluteUrl(path = '/'): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${SITE.origin}${SITE.basePath}${normalized}`;
}

/** Build timestamp — on a static export this is the "Last updated" date. */
export const BUILD_DATE = new Date();
