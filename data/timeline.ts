import type { TimelineNode } from '@/types/content';

/**
 * The Engineering Journey, oldest first. "Future Vision" (spec Chapter 9)
 * is the terminal node rather than a separate section (blueprint §1.1).
 */
export const timeline = [
  {
    id: 'tl-etec',
    year: '2022',
    title: 'Electronics Technician — ETEC Bento Quirino',
    description:
      'Technical course in electronics, and the start of the ESP32 irrigation project for clay-heavy soils.',
    ref: { type: 'education', id: 'edu-etec' },
  },
  {
    id: 'tl-science-fairs',
    year: '2023',
    title: 'Science & Technology Fairs',
    description:
      'Presented the Intelligent Irrigation project at Bragantec, Bentotec (6th place, Industry category) and the 11th 3M Science & Technology Fair.',
    ref: { type: 'project', id: 'intelligent-irrigation' },
  },
  {
    id: 'tl-senai',
    year: '2024',
    title: 'SENAI — Industrial Automation',
    description: 'Training in electrical panels, PLC programming and industrial automation.',
    ref: { type: 'education', id: 'edu-senai' },
  },
  {
    id: 'tl-ifsp',
    year: '2024',
    title: 'IFSP — Electrical Engineering',
    description: 'Started the Electrical Engineering degree at IFSP Campinas.',
    ref: { type: 'education', id: 'edu-ifsp' },
  },
  {
    id: 'tl-pirelli',
    year: '2025',
    title: 'Pirelli — Quality & Uniformity Internship',
    description:
      'Joined Pirelli Campinas in August, working on tire uniformity analysis and quality automation.',
    ref: { type: 'experience', id: 'exp-pirelli' },
  },
  {
    id: 'tl-greenhouse',
    year: '2026',
    title: 'Smart Greenhouse & Extension Projects',
    description:
      'Built an instrumented greenhouse exhibited at the IFSP Mostra de Projetos, and boards for the SINAIS and SANI extension projects.',
    ref: { type: 'project', id: 'smart-greenhouse' },
  },
  {
    id: 'tl-future',
    year: 'Next',
    title: 'Looking Ahead',
    description:
      'Graduate in Electrical Engineering, deepen industrial automation and embedded systems, and contribute to Industry 4.0 — with research and postgraduate studies on the horizon.',
    ref: { type: 'milestone' },
  },
] as const satisfies TimelineNode[];
