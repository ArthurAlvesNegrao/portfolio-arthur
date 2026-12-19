import type { Person } from '@/types/content';
import { scientificEvents } from './scientific-events';

export const person = {
  name: 'Arthur Alves Negrão',
  title: 'Electrical Engineering Student',
  tagline:
    'Designing intelligent systems, automating industrial processes and transforming engineering ideas into practical solutions.',
  location: 'Campinas, São Paulo, Brazil',
  // TODO: add a public contact email here (e.g. 'arthur@example.com').
  // Intentionally left out until confirmed — while absent, the Contact
  // section routes visitors to LinkedIn instead of a mailto link.
  linkedinUrl: 'https://www.linkedin.com/in/arthur-alves-negr%C3%A3o-8ba538252/',
  githubUrl: 'https://github.com/ArthurAlvesNegrao',
  availability: ['Open to Internship', 'Open to Graduate Opportunities', 'Open to Research'],
  // Draft copy built from confirmed facts only — review and adjust the
  // wording so it reads in Arthur's own voice before launch.
  bio: [
    'Electrical Engineering student at IFSP Campinas and Quality & Uniformity intern at Pirelli, where I analyze tire uniformity data and build the automations and dashboards that turn it into daily decisions.',
    'My path started as an Electronics technician at ETEC Bento Quirino, with an ESP32 irrigation project that took me to three science fairs. Since then I have kept building: PCBs milled at the IFSP lab, an instrumented greenhouse, and interactive modules for university extension projects.',
    // TODO: personal "why engineering" paragraph — should be written by
    // Arthur in his own voice rather than authored on his behalf.
  ],
  // TODO: draft principles — Arthur should rewrite these in his own words.
  philosophy: [
    'Engineering is problem solving grounded in measurement — if it is not measured, it is an opinion.',
    'Prototype early, test honestly, document what failed as carefully as what worked.',
    'Tools should remove repetitive work from people, not add another screen to check.',
  ],
  stats: [
    { label: 'Engineering student since', value: '2024' },
    { label: 'Electronics technician', value: 'ETEC' },
    { label: 'Science fairs', value: String(scientificEvents.filter((e) => e.year < 2026).length) },
    { label: 'Industry', value: 'Pirelli' },
  ],
  languages: [
    { name: 'Portuguese', level: 'Native' },
    // TODO: add English (and any other language) with a confirmed level.
  ],
  // TODO: Replace placeholder. Expected: professional portrait (collared
  // shirt/polo), clean neutral background, vertical 4:5 crop, ~1200x1500px,
  // WebP preferred. See ASSET_MANIFEST.md.
  heroImage: {
    src: '/assets/profile/hero-profile.jpg',
    alt: 'Arthur Alves Negrão — professional portrait',
    isPlaceholder: true,
  },
  // TODO: Replace placeholder. Expected: natural/candid portrait, lab or
  // academic setting, vertical 4:5 crop, ~1200x1500px. See ASSET_MANIFEST.md.
  aboutImage: {
    src: '/assets/profile/about-photo.jpg',
    alt: 'Arthur Alves Negrão in a lab/academic setting',
    isPlaceholder: true,
  },
} as const satisfies Person;
