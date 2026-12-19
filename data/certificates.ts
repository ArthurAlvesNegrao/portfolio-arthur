import type { Certificate } from '@/types/content';

/**
 * Certificates are defined ONCE here and referenced by ID from
 * data/education.ts, data/projects.ts, and data/scientific-events.ts
 * (architecture blueprint §1.3 / CONTENT_GUIDE.md). No other data file
 * duplicates a certificate's title/issuer/date — if you're tempted to,
 * add the ID reference instead.
 */
export const certificates = [
  {
    id: 'cert-senai-plc',
    title: 'Electrical Panels & PLC Programming',
    issuer: 'SENAI',
    date: '2024',
    category: 'industrial',
    // TODO: Replace placeholder. Expected: scanned SENAI PLC
    // certificate, PNG format. See ASSET_MANIFEST.md.
    file: {
      src: '/assets/certificates/senai-plc.png',
      alt: 'SENAI certificate — Electrical Panels & PLC Programming',
      isPlaceholder: true,
    },
  },
  {
    id: 'cert-mostra3m',
    title: '11th 3M Science & Technology Fair — Certificate of Participation',
    issuer: 'Instituto 3M',
    date: '2023',
    category: 'science',
    // TODO: Replace placeholder. Expected: scanned Mostra 3M
    // participation certificate, PNG format. See ASSET_MANIFEST.md.
    file: {
      src: '/assets/certificates/mostra3m.png',
      alt: 'Mostra 3M certificate of participation',
      isPlaceholder: true,
    },
  },
  {
    id: 'cert-bragantec',
    title: 'BRAGANTEC — Certificate of Participation',
    issuer: 'BRAGANTEC',
    date: '2023',
    category: 'science',
    // TODO: Replace placeholder. Expected: scanned BRAGANTEC
    // participation certificate, PNG format. See ASSET_MANIFEST.md.
    file: {
      src: '/assets/certificates/bragantec.png',
      alt: 'BRAGANTEC certificate of participation',
      isPlaceholder: true,
    },
  },
  {
    id: 'cert-bentotec',
    title: 'Bentotec — 6th Place, Industry Category',
    issuer: 'Bentotec',
    date: '2023',
    category: 'science',
    // TODO: Replace placeholder. Expected: scanned Bentotec 6th-place
    // certificate, PNG format. See ASSET_MANIFEST.md.
    file: {
      src: '/assets/certificates/bentotec.png',
      alt: 'Bentotec certificate — 6th place, Industry category',
      isPlaceholder: true,
    },
  },
] as const satisfies Certificate[];
