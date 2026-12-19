import type { ScientificEvent } from '@/types/content';

/**
 * Years follow the spec's "Scientific Timeline" chapter, which explicitly
 * dates Bragantec, Bentotec, and Mostra 3M to 2023 (the project itself
 * started development in 2022 and was presented at these events the
 * following year).
 */
export const scientificEvents = [
  {
    id: 'sci-mostra3m',
    name: '11th 3M Science & Technology Fair (Mostra 3M)',
    year: 2023,
    description: 'Presented the Intelligent Irrigation for Clay Soils project.',
    projectId: 'intelligent-irrigation',
    certificateIds: ['cert-mostra3m'],
    // TODO: Replace placeholder. Expected: official Mostra 3M event
    // logo, PNG format. See ASSET_MANIFEST.md.
    logo: {
      src: '/assets/events/mostra3m/logo.png',
      alt: 'Mostra 3M logo',
      isPlaceholder: true,
    },
    gallery: [],
  },
  {
    id: 'sci-bragantec',
    name: 'BRAGANTEC',
    year: 2023,
    description: 'Presented project work at BRAGANTEC, a regional science and technology fair.',
    projectId: 'intelligent-irrigation',
    certificateIds: ['cert-bragantec'],
    // TODO: Replace placeholder. Expected: official BRAGANTEC event
    // logo, PNG format. See ASSET_MANIFEST.md.
    logo: {
      src: '/assets/events/bragantec/logo.png',
      alt: 'BRAGANTEC logo',
      isPlaceholder: true,
    },
    gallery: [],
  },
  {
    id: 'sci-bentotec',
    name: 'Bentotec',
    year: 2023,
    description: 'Presented project work at Bentotec.',
    result: '6th place — Industry category',
    projectId: 'intelligent-irrigation',
    certificateIds: ['cert-bentotec'],
    // TODO: Replace placeholder. Expected: official Bentotec event
    // logo, PNG format. See ASSET_MANIFEST.md.
    logo: {
      src: '/assets/events/bentotec/logo.png',
      alt: 'Bentotec logo',
      isPlaceholder: true,
    },
    gallery: [],
  },
  {
    id: 'sci-ifsp-mostra',
    name: 'IFSP Campinas — Mostra de Projetos',
    year: 2026,
    description:
      'Exhibited the Smart Greenhouse built for the Instrumentation & Control course, with a printed A0 technical banner.',
    location: 'IFSP Campinas',
    projectId: 'smart-greenhouse',
    certificateIds: [],
    // TODO: Replace placeholder. Expected: IFSP logo or a photo of the
    // exhibition stand, PNG/JPG. See ASSET_MANIFEST.md.
    logo: {
      src: '/assets/events/ifsp-mostra/logo.png',
      alt: 'IFSP Mostra de Projetos',
      isPlaceholder: true,
    },
    gallery: [],
  },
] as const satisfies ScientificEvent[];
