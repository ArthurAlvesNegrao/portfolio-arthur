import type { Experience } from '@/types/content';

/**
 * Responsibilities list only work Arthur has confirmed doing — review and
 * extend before launch rather than padding it.
 */
export const experience = [
  {
    id: 'exp-pirelli',
    company: 'Pirelli',
    role: 'Quality & Uniformity Intern',
    location: 'Campinas, São Paulo, Brazil',
    period: { start: '2025-08' },
    responsibilities: [
      'Analyze tire uniformity measurements (RFV and related metrics) to support quality decisions on the production floor',
      'Build Python and VBA automations that replace manual, spreadsheet-based daily quality reports',
      'Develop HTML dashboards for uniformity, scrap and delivery indicators used by the quality team',
      'Support maintenance planning by organizing machine maintenance (MPM) schedules',
    ],
    technologies: ['Python', 'VBA', 'Excel', 'HTML / CSS / JavaScript', 'Data analysis'],
    skillsDeveloped: [
      'Industrial quality processes',
      'Statistical analysis of process data',
      'Report and workflow automation',
      'Communicating data to operations teams',
    ],
    // TODO: Replace placeholder. Expected: official Pirelli logo, SVG
    // format. See ASSET_MANIFEST.md.
    logo: {
      src: '/assets/logos/pirelli.svg',
      alt: 'Pirelli logo',
      isPlaceholder: true,
    },
    // TODO: Replace placeholders below with real industrial-environment
    // photographs from the Pirelli internship, ~1600x900 (16:9),
    // JPG/WebP — only photos the company allows to be published. Each
    // filename indicates the shot expected: factory-01/02 (general factory
    // floor), quality-analysis (workstation), night-photo (facility
    // exterior, night). See ASSET_MANIFEST.md.
    gallery: [
      {
        src: '/assets/experience/pirelli/factory-01.jpg',
        alt: 'Pirelli factory environment',
        isPlaceholder: true,
      },
      {
        src: '/assets/experience/pirelli/factory-02.jpg',
        alt: 'Pirelli factory environment',
        isPlaceholder: true,
      },
      {
        src: '/assets/experience/pirelli/quality-analysis.jpg',
        alt: 'Quality analysis workstation',
        isPlaceholder: true,
      },
      {
        src: '/assets/experience/pirelli/night-photo.jpg',
        alt: 'Pirelli facility, exterior night photo',
        isPlaceholder: true,
      },
    ],
  },
] as const satisfies Experience[];
