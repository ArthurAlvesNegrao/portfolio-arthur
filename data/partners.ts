import type { Partner } from '@/types/content';

// Partner `url`s are only set where the official address is certain;
// TODO: add the official sites for ETEC Bento Quirino, Instituto 3M,
// BRAGANTEC and Bentotec.
// TODO: Replace all placeholders below with official partner logos, SVG
// format, transparent background. Each entry's `src` names the specific
// file expected. See ASSET_MANIFEST.md.
export const partners = [
  {
    id: 'partner-pirelli',
    name: 'Pirelli',
    url: 'https://www.pirelli.com',
    logo: { src: '/assets/partners/pirelli.svg', alt: 'Pirelli logo', isPlaceholder: true },
  },
  {
    id: 'partner-ifsp',
    name: 'IFSP',
    url: 'https://www.ifsp.edu.br',
    logo: { src: '/assets/partners/ifsp.svg', alt: 'IFSP logo', isPlaceholder: true },
  },
  {
    id: 'partner-senai',
    name: 'SENAI',
    url: 'https://www.sp.senai.br',
    logo: { src: '/assets/partners/senai.svg', alt: 'SENAI logo', isPlaceholder: true },
  },
  {
    id: 'partner-etec',
    name: 'ETEC Bento Quirino',
    logo: {
      src: '/assets/partners/etec-bento-quirino.svg',
      alt: 'ETEC Bento Quirino logo',
      isPlaceholder: true,
    },
  },
  {
    id: 'partner-instituto-3m',
    name: 'Instituto 3M',
    logo: {
      src: '/assets/partners/instituto-3m.svg',
      alt: 'Instituto 3M logo',
      isPlaceholder: true,
    },
  },
  {
    id: 'partner-bragantec',
    name: 'BRAGANTEC',
    logo: { src: '/assets/partners/bragantec.svg', alt: 'BRAGANTEC logo', isPlaceholder: true },
  },
  {
    id: 'partner-bentotec',
    name: 'Bentotec',
    logo: { src: '/assets/partners/bentotec.svg', alt: 'Bentotec logo', isPlaceholder: true },
  },
] as const satisfies Partner[];
