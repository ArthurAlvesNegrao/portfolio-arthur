import type { ToolCategory } from '@/types/content';

/** Engineering Toolbox (spec Chapter 5). Tools Arthur has hands-on use of. */
export const toolCategories = [
  {
    id: 'tb-embedded',
    name: 'Embedded Systems',
    description: 'Microcontrollers and the toolchains used to program them.',
    tools: ['ESP32 / ESP32-S3', 'ESP8266', 'Arduino', 'Arduino IDE', 'Wokwi'],
  },
  {
    id: 'tb-pcb',
    name: 'PCB & CAD',
    description: 'From schematic to a board milled at the IFSP prototyping lab.',
    tools: ['KiCad', 'Eagle', 'AutoCAD'],
  },
  {
    id: 'tb-simulation',
    name: 'Simulation & Analysis',
    description: 'Circuit, control and signal analysis.',
    tools: ['LTspice', 'MATLAB', 'Simulink', 'Python'],
  },
  {
    id: 'tb-automation',
    name: 'Industrial Automation',
    description: 'Electrical panels and programmable logic.',
    tools: ['PLC programming', 'Electrical panels', 'Quartus (VHDL / FPGA)'],
  },
  {
    id: 'tb-lab',
    name: 'Lab Instruments',
    description: 'Bench equipment for measurement and debugging.',
    tools: ['Oscilloscope', 'Multimeter', 'Function generator', 'Bench power supply'],
  },
  {
    id: 'tb-data',
    name: 'Data & Industrial Software',
    description: 'Turning production data into reports and dashboards.',
    tools: ['Excel + VBA', 'Python (pandas)', 'Power BI', 'HTML dashboards', 'Tago.io'],
  },
  {
    id: 'tb-dev',
    name: 'Development',
    description: 'Everyday software tools.',
    tools: ['Visual Studio Code', 'Git', 'GitHub', 'TypeScript'],
  },
] as const satisfies ToolCategory[];
