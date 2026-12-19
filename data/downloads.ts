import type { Download } from '@/types/content';

export const downloads = [
  {
    id: 'resume-pdf',
    label: 'Resume (PDF)',
    // TODO: Replace placeholder. Expected: latest version of
    // Arthur's resume, PDF format. See ASSET_MANIFEST.md.
    file: {
      src: '/assets/downloads/resume.pdf',
      alt: 'Arthur Alves Negrão — Resume PDF',
      isPlaceholder: true,
    },
  },
  {
    id: 'scientific-banner',
    label: 'Scientific Banner',
    // TODO: Replace placeholder. Expected: the printed scientific
    // banner used at Bragantec/Bentotec/Mostra 3M, PDF format.
    // See ASSET_MANIFEST.md.
    file: {
      src: '/assets/downloads/scientific-banner.pdf',
      alt: 'Scientific banner PDF',
      isPlaceholder: true,
    },
  },
  {
    id: 'project-presentation',
    label: 'Project Presentation',
    // TODO: Replace placeholder. Expected: the intelligent irrigation
    // project presentation slides, PDF format. See ASSET_MANIFEST.md.
    file: {
      src: '/assets/downloads/project-presentation.pdf',
      alt: 'Project presentation PDF',
      isPlaceholder: true,
    },
  },
  {
    id: 'certificates-bundle',
    label: 'Certificates',
    // TODO: Replace placeholder. Expected: a zip bundle of all
    // certificate scans (see data/certificates.ts for the full list).
    // See ASSET_MANIFEST.md.
    file: {
      src: '/assets/downloads/certificates.zip',
      alt: 'Certificates bundle',
      isPlaceholder: true,
    },
  },
  {
    id: 'portfolio-pdf',
    label: 'Portfolio PDF (Coming Soon)',
    // TODO: Not yet available (label already reflects "Coming Soon").
    // Expected once produced: a consolidated portfolio PDF export.
    // See ASSET_MANIFEST.md.
    file: {
      src: '/assets/downloads/portfolio.pdf',
      alt: 'Full portfolio PDF',
      isPlaceholder: true,
    },
  },
] as const satisfies Download[];
