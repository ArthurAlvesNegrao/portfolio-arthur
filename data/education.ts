import type { Education } from '@/types/content';

/**
 * Subjects and academic projects listed here are limited to coursework
 * that's actually confirmed — no invented subject lists to pad out a
 * program's curriculum. Extend as more coursework is confirmed.
 */
export const education = [
  {
    id: 'edu-ifsp',
    slug: 'ifsp',
    institution: 'IFSP — Instituto Federal de São Paulo, Campus Campinas',
    course: 'Electrical Engineering',
    // Expected graduation: December 2028.
    period: { start: '2024', end: '2028-12' },
    status: 'in-progress',
    subjects: [
      'Analog Electronics',
      'Control Systems',
      'Digital Electronics (VHDL / FPGA)',
      'Digital Signal Processing',
      'Power Electronics',
      'Electromagnetism',
      'Instrumentation & Control',
      'Mechatronics',
    ],
    academicProjects: [
      {
        id: 'ap-cmos-opamp',
        title: 'Two-Stage CMOS Operational Amplifier',
        description:
          'Designed a two-stage CMOS op-amp with Miller compensation following the Allen & Holberg 13-step methodology, with an automated calculator to support the design process.',
        technologies: ['LTspice', 'Excel'],
      },
      {
        id: 'ap-servomotor-control',
        title: 'Servomotor Angular Position Control',
        description:
          'Designed a lead-lag compensator for closed-loop angular position control of a servomotor, with simulation and a structured technical report.',
        technologies: ['MATLAB'],
      },
      {
        id: 'ap-three-phase-motors',
        title: 'Three-Phase Motors in Mechatronics',
        description:
          'Technical report covering Delta/Star configurations, VFD control, and IEC efficiency classes for three-phase induction motors.',
        technologies: [],
      },
    ],
    certificateIds: [],
    // TODO: Replace placeholder. Expected: official IFSP logo, SVG format.
    // See ASSET_MANIFEST.md.
    logo: {
      src: '/assets/logos/ifsp.svg',
      alt: 'IFSP logo',
      isPlaceholder: true,
    },
    gallery: [],
  },
  {
    id: 'edu-senai',
    slug: 'senai',
    institution: 'SENAI',
    course: 'Electrical Panels & Industrial Automation (PLC)',
    period: { start: '2024', end: '2024' },
    status: 'completed',
    subjects: ['Electrical Panels', 'PLC Programming', 'Industrial Automation'],
    academicProjects: [],
    certificateIds: ['cert-senai-plc'],
    // TODO: Replace placeholder. Expected: official SENAI logo, SVG
    // format. See ASSET_MANIFEST.md.
    logo: {
      src: '/assets/logos/senai.svg',
      alt: 'SENAI logo',
      isPlaceholder: true,
    },
    gallery: [],
  },
  {
    id: 'edu-etec',
    slug: 'etec-bento-quirino',
    institution: 'ETEC Bento Quirino',
    course: 'Electronics Technician',
    // TODO: confirm the start year (end confirmed: December 2023).
    period: { start: '2022', end: '2023-12' },
    status: 'completed',
    subjects: ['Analog & Digital Electronics', 'Microcontrollers', 'Circuit Design'],
    academicProjects: [
      {
        id: 'ap-etec-irrigation',
        title: 'Intelligent Irrigation for Clay Soils',
        description:
          'Technical course project: an ESP32 soil-moisture monitoring system presented at three science and technology fairs.',
        technologies: ['ESP32', 'Tago.io', 'PCB Design'],
      },
    ],
    certificateIds: ['cert-mostra3m', 'cert-bragantec', 'cert-bentotec'],
    // TODO: Replace placeholder. Expected: official ETEC Bento Quirino
    // logo, SVG format. See ASSET_MANIFEST.md.
    logo: {
      src: '/assets/logos/etec-bento-quirino.svg',
      alt: 'ETEC Bento Quirino logo',
      isPlaceholder: true,
    },
    gallery: [],
  },
] as const satisfies Education[];
