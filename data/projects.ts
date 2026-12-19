import type { Project } from '@/types/content';

/**
 * Real projects only — every claim below comes from Arthur's own account
 * of the work. Team projects state Arthur's part explicitly in `role`.
 * Source code and reports live on GitHub, not on this site; link them
 * from `downloads` or the GitHub section as repositories are published.
 *
 * TODO: the `problem` / `lessonsLearned` wording on the three 2026
 * projects is a draft assembled from confirmed facts — Arthur should
 * review it and rewrite it in his own voice before launch.
 */
export const projects = [
  {
    id: 'intelligent-irrigation',
    slug: 'intelligent-irrigation',
    title: 'Intelligent Irrigation for Clay Soils',
    summary:
      'An ESP32-based irrigation monitoring system built to address uneven water retention in clay-heavy soils.',
    context: 'ETEC Bento Quirino — Electronics technical course',
    year: '2022–2023',
    role: 'Hardware, firmware and dashboard development; presented the project at science fairs',
    status: 'completed',
    featured: true,
    isPlaceholder: false,
    problem:
      'Clay-heavy soils retain water unevenly, making fixed irrigation schedules inefficient and prone to over- or under-watering.',
    objectives: [
      'Base irrigation decisions on real soil-moisture readings instead of a fixed schedule',
      'Provide remote monitoring through a live dashboard',
      'Reduce water waste compared to timer-based irrigation',
    ],
    architecture:
      'An ESP32 microcontroller reads soil-moisture sensors and publishes readings over Wi-Fi to a Tago.io dashboard. A custom PCB handles sensor signal conditioning and relay control for the irrigation valve.',
    hardware: ['ESP32', 'Soil moisture sensors', 'Custom PCB', 'Relay module'],
    software: ['Arduino IDE', 'Tago.io'],
    technologies: ['ESP32', 'IoT', 'PCB Design', 'Tago.io', 'Embedded C'],
    lessonsLearned:
      'First hands-on experience taking a project from schematic to a working PCB, and presenting technical work to judges outside an academic setting.',
    futureImprovements: [
      'Automatic valve control driven by moisture threshold rules',
      'Sensor coverage across multiple soil zones',
    ],
    certificateIds: ['cert-mostra3m', 'cert-bragantec', 'cert-bentotec'],
    scientificEventIds: ['sci-mostra3m', 'sci-bragantec', 'sci-bentotec'],
    // TODO: Replace placeholder. Expected: project banner as used at
    // science fairs, ~1920x1080 (16:9), JPG/WebP. See ASSET_MANIFEST.md.
    banner: {
      src: '/assets/projects/intelligent-irrigation/banner.jpg',
      alt: 'Intelligent Irrigation project banner',
      isPlaceholder: true,
    },
    // TODO: Replace placeholders below with real project photos/diagrams.
    // Each filename names the specific asset expected (prototype photo,
    // ESP32 board, sensor, schematic, PCB layout, logic flowchart,
    // Tago.io dashboard screens, presentation photo). See
    // ASSET_MANIFEST.md for per-file format/size guidance.
    gallery: [
      {
        src: '/assets/projects/intelligent-irrigation/prototype.jpg',
        alt: 'Irrigation system prototype',
        isPlaceholder: true,
      },
      {
        src: '/assets/projects/intelligent-irrigation/esp32.jpg',
        alt: 'ESP32 board used in the project',
        isPlaceholder: true,
      },
      {
        src: '/assets/projects/intelligent-irrigation/sensor.jpg',
        alt: 'Soil moisture sensor',
        isPlaceholder: true,
      },
      {
        src: '/assets/projects/intelligent-irrigation/schematic.png',
        alt: 'Circuit schematic',
        isPlaceholder: true,
      },
      {
        src: '/assets/projects/intelligent-irrigation/pcb.png',
        alt: 'Custom PCB layout',
        isPlaceholder: true,
      },
      {
        src: '/assets/projects/intelligent-irrigation/flowchart.png',
        alt: 'System logic flowchart',
        isPlaceholder: true,
      },
      {
        src: '/assets/projects/intelligent-irrigation/dashboard-01.png',
        alt: 'Tago.io dashboard, overview screen',
        isPlaceholder: true,
      },
      {
        src: '/assets/projects/intelligent-irrigation/dashboard-02.png',
        alt: 'Tago.io dashboard, sensor detail screen',
        isPlaceholder: true,
      },
      {
        src: '/assets/projects/intelligent-irrigation/presentation.jpg',
        alt: 'Presenting the project at a science fair',
        isPlaceholder: true,
      },
    ],
    // TODO: Replace placeholders below with the real banner PDF,
    // presentation slides, and written project report. See
    // ASSET_MANIFEST.md.
    downloads: [
      {
        id: 'irrigation-banner-pdf',
        label: 'Project Banner (PDF)',
        file: {
          src: '/assets/downloads/irrigation-banner.pdf',
          alt: 'Intelligent Irrigation banner PDF',
          isPlaceholder: true,
        },
      },
      {
        id: 'irrigation-presentation',
        label: 'Presentation',
        file: {
          src: '/assets/downloads/irrigation-presentation.pdf',
          alt: 'Intelligent Irrigation presentation slides',
          isPlaceholder: true,
        },
      },
      {
        id: 'irrigation-report',
        label: 'Project Report',
        file: {
          src: '/assets/downloads/irrigation-report.pdf',
          alt: 'Intelligent Irrigation project report',
          isPlaceholder: true,
        },
      },
    ],
  },
  {
    id: 'smart-greenhouse',
    slug: 'smart-greenhouse',
    title: 'Smart Greenhouse',
    summary:
      'An instrumented, closed-environment greenhouse that measures temperature and humidity and drives ventilation, misting and lighting from an ESP32.',
    context: 'IFSP Campinas — Instrumentation & Control',
    year: '2026',
    role: 'Structure, instrumentation, control PCB, PT100 calibration and test campaign (closed-loop control by a teammate)',
    status: 'completed',
    featured: false,
    isPlaceholder: false,
    problem:
      'Herbs and small crops need stable temperature and relative humidity, which an open environment cannot hold. The challenge was to build an enclosure whose climate could be measured reliably and then controlled.',
    objectives: [
      'Build a solid, insulated wooden enclosure sized around a 70 × 46 cm planting tote',
      'Measure air temperature and relative humidity with calibrated sensors',
      'Irrigate and raise humidity economically through misting nozzles',
      'Characterize how fan, pump and lights affect temperature and humidity',
    ],
    architecture:
      'An ESP32-S3 reads an SHT30 (temperature and relative humidity) and a PT100 through a MAX31865 converter. It drives a ventilation fan (inlet at mid-height on one wall, exhaust higher on the opposite wall), an RS-385 pump feeding misting nozzles, and grow lights. A single-sided, through-hole control PCB was designed in KiCad and milled on the IFSP lab prototyping machine.',
    hardware: [
      'ESP32-S3 DevKit',
      'SHT30 sensor',
      'PT100 + MAX31865',
      'RS-385 pump + misting nozzles',
      'Ventilation fan',
      'Grow lights',
      'Custom single-sided PCB',
    ],
    software: ['KiCad', 'Arduino framework'],
    technologies: ['ESP32', 'Instrumentation', 'Sensor calibration', 'PCB Design', 'KiCad'],
    lessonsLearned:
      'Testing each actuator (fan, pump, lights) separately against temperature and humidity produced the data the control stage depends on, and calibrating the PT100 was a prerequisite for trusting any of it.',
    futureImprovements: [
      'Closed-loop humidity control tuned from the recorded test data',
      'Data logging to a dashboard for long-term growth tracking',
    ],
    certificateIds: [],
    scientificEventIds: ['sci-ifsp-mostra'],
    // TODO: Replace placeholder. Expected: photo of the finished
    // greenhouse (exhibited at the IFSP Mostra de Projetos), ~1920x1080
    // (16:9), JPG/WebP. See ASSET_MANIFEST.md.
    banner: {
      src: '/assets/projects/smart-greenhouse/banner.jpg',
      alt: 'Smart Greenhouse built at IFSP Campinas',
      isPlaceholder: true,
    },
    // TODO: Replace placeholders below. Expected: control PCB photo/render,
    // and a chart from the fan/pump/lights test campaign. See
    // ASSET_MANIFEST.md.
    gallery: [
      {
        src: '/assets/projects/smart-greenhouse/pcb.jpg',
        alt: 'Greenhouse control PCB milled at the IFSP lab',
        isPlaceholder: true,
      },
      {
        src: '/assets/projects/smart-greenhouse/tests.png',
        alt: 'Temperature and humidity response during actuator tests',
        isPlaceholder: true,
      },
    ],
    downloads: [],
  },
  {
    id: 'sinais-modules',
    slug: 'sinais-interactive-modules',
    title: 'SINAIS — Interactive Modules',
    summary:
      'Four interactive, ESP32-based modules built for a university extension project. I designed the Color Game module and the control boards for two others.',
    context: 'IFSP Campinas — University extension project',
    year: '2026',
    role: 'Built the Color Game module; designed the KiCad boards for the Sand Piano and Force Sensor modules',
    status: 'in-progress',
    featured: false,
    isPlaceholder: false,
    problem:
      'Each module had to be robust enough for hands-on public use, run from a single 12 V supply, and use boards that could be milled in-house on the IFSP prototyping machine.',
    objectives: [
      'Color Game: drive 12 V LEDs and 60 mm arcade buttons from an ESP32 through transistor stages',
      'Sand Piano: PWM audio from the ESP32 amplified by a TPA3116 module',
      'Force Sensor: load cell through an HX711 with a 16×2 I²C LCD and a tare button',
      'Single 12 V input per module, regulated to 5 V with an L7805 for the logic',
    ],
    architecture:
      'Every module uses an ESP32 DevKit V1 on a custom KiCad PCB. A 12 V input feeds the high-current loads directly while an L7805 supplies the microcontroller; external connections (power jack, displays) go through screw terminals so the board can sit away from the enclosure walls.',
    hardware: [
      'ESP32 DevKit V1',
      'L7805 regulator',
      'Transistor drivers',
      'TPA3116 amplifier',
      'HX711 + load cell',
      '16×2 I²C LCD',
    ],
    software: ['KiCad', 'Arduino framework'],
    technologies: ['ESP32', 'PCB Design', 'KiCad', 'Power design', 'Embedded C'],
    lessonsLearned:
      'The Color Game’s first prototype was built quickly for an early presentation and did not work. The definitive board is being designed from what that attempt revealed, instead of from assumptions.',
    futureImprovements: [
      'Definitive Color Game board revision after the prototype tests',
      'Shared enclosure and connector standard across all four modules',
    ],
    certificateIds: [],
    scientificEventIds: [],
    // TODO: Replace placeholder. Expected: photo of the modules (or the
    // Color Game panel), ~1920x1080 (16:9), JPG/WebP. See ASSET_MANIFEST.md.
    banner: {
      src: '/assets/projects/sinais-interactive-modules/banner.jpg',
      alt: 'SINAIS interactive modules',
      isPlaceholder: true,
    },
    // TODO: Replace placeholder. Expected: one of the milled PCBs or a
    // KiCad 3D render, JPG/PNG. See ASSET_MANIFEST.md.
    gallery: [
      {
        src: '/assets/projects/sinais-interactive-modules/pcb.jpg',
        alt: 'Module PCB designed in KiCad',
        isPlaceholder: true,
      },
    ],
    downloads: [],
  },
  {
    id: 'sani-panel',
    slug: 'sani-sensory-games-panel',
    title: 'SANI — Sensory Games Panel',
    summary:
      'A panel of simple, independent games designed to support children with autism (ASD), combining microcontroller-based and non-electronic activities.',
    context: 'University extension project',
    year: '2026',
    role: 'Assembly and electronics of the panel games',
    status: 'in-progress',
    featured: false,
    isPlaceholder: false,
    problem:
      'Build a set of simple activities for children with autism in which every game works on its own, so a problem in one never takes the whole panel down.',
    objectives: [
      'Memory game driven by an ESP32',
      'Guided breathing activity ("Breathe and Feel") on an ESP8266',
      'Color-reaction game with an RGB LED strip on an Arduino Uno',
      'Non-electronic activities (number building, magic slate) alongside the electronic ones',
    ],
    architecture:
      'Each game is an independent unit with its own microcontroller and power supply, mounted on a shared panel. Keeping the games electrically separate keeps faults isolated and lets each activity be maintained on its own.',
    hardware: ['ESP32', 'ESP8266', 'Arduino Uno', 'RGB LED strip (5050)', '16×2 I²C LCD'],
    software: ['Arduino framework', 'Wokwi (prototyping)'],
    technologies: ['ESP32', 'ESP8266', 'Arduino', 'Assistive technology'],
    lessonsLearned:
      'Keeping each game electrically independent made the panel easier to build, test and repair one piece at a time.',
    futureImprovements: ['Validate each game with educators and refine based on their feedback'],
    certificateIds: [],
    scientificEventIds: [],
    // TODO: Replace placeholder. Expected: photo of the assembled panel,
    // ~1920x1080 (16:9), JPG/WebP. See ASSET_MANIFEST.md.
    banner: {
      src: '/assets/projects/sani-sensory-games-panel/banner.jpg',
      alt: 'SANI sensory games panel',
      isPlaceholder: true,
    },
    gallery: [],
    downloads: [],
  },
] as const satisfies Project[];
