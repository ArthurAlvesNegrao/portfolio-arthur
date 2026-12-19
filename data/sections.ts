import type { SectionCopy } from '@/types/content';

/**
 * Headings, intros and call-to-action labels for every section and page.
 * Components never hardcode copy (project principle); they receive these
 * as props. Component chrome — small structural labels such as
 * "Responsibilities" or "Technologies" — stays in the component.
 */
export const sectionCopy = {
  about: {
    eyebrow: '01 / About',
    title: 'An engineer who likes to measure, build and improve things.',
  },
  journey: {
    eyebrow: '02 / Journey',
    title: 'From a technical course to the factory floor.',
    description:
      'Each step built on the last — electronics first, then automation, engineering and industry.',
  },
  featuredProject: {
    eyebrow: '03 / Featured project',
    title: 'Where it started: an irrigation system for clay soils.',
  },
  experience: {
    eyebrow: '04 / Experience',
    title: 'Industrial experience.',
    description:
      'Quality engineering inside a high-volume tire plant — where data has to become a decision on the same shift.',
  },
  education: {
    eyebrow: '05 / Education',
    title: 'Education.',
    description:
      'Three institutions, one direction: from electronics to industrial automation to electrical engineering.',
  },
  skills: {
    eyebrow: '06 / Skills',
    title: 'Technical skills.',
    description:
      'Each skill below comes from a project, course or job on this site — not from a list.',
  },
  partners: {
    eyebrow: '07 / Institutions',
    title: 'Where I have learned and worked.',
  },
  github: {
    eyebrow: '08 / GitHub',
    title: 'Code and repositories.',
    description: 'Source code, reports and course work are published on GitHub.',
  },
  explore: {
    eyebrow: '09 / Explore',
    title: 'Go deeper.',
  },
  contact: {
    eyebrow: '10 / Contact',
    title: "Let's talk engineering.",
    description:
      'Open to internships, graduate opportunities and research. The fastest way to reach me is below.',
  },
  projectsPage: {
    eyebrow: 'Projects',
    title: 'Engineering projects.',
    description:
      'Hardware, firmware and instrumentation — from a technical-course prototype to university extension work.',
  },
  resumePage: {
    eyebrow: 'Virtual Resume',
    title: 'Resume.',
    description: 'The full profile in one page — printable, shareable and always up to date.',
  },
  recognitionPage: {
    eyebrow: 'Scientific Recognition',
    title: 'Science fairs, exhibitions and certificates.',
    description:
      'A collection of scientific exhibitions, competitions and technical events that contributed to my academic and professional development.',
  },
  recognitionTimeline: {
    eyebrow: 'Timeline',
    title: 'Scientific timeline.',
  },
  recognitionLibrary: {
    eyebrow: 'Library',
    title: 'Certificates.',
  },
  galleryPage: {
    eyebrow: 'Gallery',
    title: 'Behind the projects.',
    description:
      'Prototypes, boards, labs and events — each image linked to the story it belongs to.',
  },
  downloadsPage: {
    eyebrow: 'Download Center',
    title: 'Downloads.',
    description: 'Resume, banners, presentations and reports in one place.',
  },
  toolboxPage: {
    eyebrow: 'Engineering Toolbox',
    title: 'Tools of the trade.',
    description: 'The software, hardware and instruments I use to design, build and measure.',
  },
} as const satisfies Record<string, SectionCopy>;

/** Hero call-to-action labels. */
export const heroCopy = {
  greeting: "Hello, I'm",
  focusAreas: ['Automation', 'Embedded Systems', 'Industrial Quality', 'PLC', 'Electronics'],
  ctaJourney: 'Explore my journey',
  ctaResume: 'Virtual resume',
  ctaDownload: 'Download CV',
  ctaContact: 'Contact',
  scrollLabel: 'Scroll',
} as const;

/** GitHub section text when the repository list could not be fetched at build time. */
export const githubFallbackCopy = 'Projects, reports and course work — browse them on GitHub.';

/** "Go deeper" links from the Home page into the dedicated sub-pages. */
export const exploreLinks = [
  {
    href: '/resume/',
    title: 'Virtual Resume',
    description: 'The complete profile — printable and shareable.',
    icon: 'resume',
  },
  {
    href: '/recognition/',
    title: 'Recognition',
    description: 'Science fairs, exhibitions and certificates.',
    icon: 'recognition',
  },
  {
    href: '/gallery/',
    title: 'Gallery',
    description: 'Prototypes, boards, labs and events.',
    icon: 'gallery',
  },
  {
    href: '/downloads/',
    title: 'Downloads',
    description: 'Resume, banners, presentations and reports.',
    icon: 'downloads',
  },
  {
    href: '/toolbox/',
    title: 'Toolbox',
    description: 'Software, hardware and lab instruments.',
    icon: 'toolbox',
  },
] as const;

/** Contact fallback, shown while no email / form service is configured. */
export const contactFallbackCopy = {
  title: 'The quickest way to reach me is LinkedIn.',
  text: 'Send a message about internships, projects or research — I read every one.',
  cta: 'Message me on LinkedIn',
} as const;
