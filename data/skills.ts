import type { SkillCategory } from '@/types/content';

/**
 * `level` is included only for the "Engineering Dashboard" category,
 * mirroring the spec's Resume skill-bar example. These percentages are
 * reasonable self-assessment estimates, not measured figures — they
 * should be reviewed and adjusted by Arthur directly rather than treated
 * as fixed. Every other category renders as plain badges (no invented
 * precision) since the spec shows them as simple lists, not bars.
 */
export const skillCategories = [
  {
    id: 'engineering-dashboard',
    name: 'Engineering Skills',
    skills: [
      { id: 'skill-automation', name: 'Automation', level: 70 },
      { id: 'skill-plc', name: 'PLC', level: 65 },
      { id: 'skill-electronics', name: 'Electronics', level: 75 },
      { id: 'skill-embedded-systems', name: 'Embedded Systems', level: 70 },
      { id: 'skill-pcb-design', name: 'PCB Design', level: 60 },
      { id: 'skill-programming', name: 'Programming', level: 70 },
      { id: 'skill-industrial-quality', name: 'Industrial Quality', level: 65 },
      { id: 'skill-data-analysis', name: 'Data Analysis', level: 65 },
    ],
  },
  {
    id: 'programming-languages',
    name: 'Programming Languages',
    skills: [
      { id: 'lang-c', name: 'C' },
      { id: 'lang-cpp', name: 'C++' },
      { id: 'lang-arduino', name: 'Arduino' },
      { id: 'lang-python', name: 'Python' },
      { id: 'lang-matlab', name: 'MATLAB' },
      { id: 'lang-javascript', name: 'JavaScript' },
      { id: 'lang-typescript', name: 'TypeScript' },
    ],
  },
  {
    id: 'engineering-software',
    name: 'Engineering Software',
    skills: [
      { id: 'sw-ltspice', name: 'LTspice' },
      { id: 'sw-matlab', name: 'MATLAB' },
      { id: 'sw-simulink', name: 'Simulink' },
      { id: 'sw-kicad', name: 'KiCad' },
      { id: 'sw-eagle', name: 'Eagle' },
      { id: 'sw-autocad', name: 'AutoCAD' },
      { id: 'sw-powerbi', name: 'Power BI' },
      { id: 'sw-excel', name: 'Excel' },
      { id: 'sw-tago', name: 'Tago.io' },
      { id: 'sw-arduino-ide', name: 'Arduino IDE' },
      { id: 'sw-vscode', name: 'Visual Studio Code' },
    ],
  },
  {
    id: 'soft-skills',
    name: 'Soft Skills',
    skills: [
      { id: 'soft-problem-solving', name: 'Problem Solving' },
      { id: 'soft-communication', name: 'Communication' },
      { id: 'soft-leadership', name: 'Leadership' },
      { id: 'soft-teamwork', name: 'Teamwork' },
      { id: 'soft-adaptability', name: 'Adaptability' },
      { id: 'soft-analytical-thinking', name: 'Analytical Thinking' },
      { id: 'soft-continuous-learning', name: 'Continuous Learning' },
      { id: 'soft-organization', name: 'Organization' },
    ],
  },
] as const satisfies SkillCategory[];
