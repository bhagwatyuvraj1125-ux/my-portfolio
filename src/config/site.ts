import type { SiteConfig } from '../types/portfolio';

/**
 * Central site configuration for Yuvraj Engineering Portfolio.
 * Contains owner-provided headline, identity, title, introduction, and
 * clearly marked placeholder slots where real links, resumes, project details,
 * and experience entries will be connected later.
 */
export const SITE_CONFIG: SiteConfig = {
  siteName: 'Yuvraj Engineering Portfolio',
  brandWordmark: 'Yuvraj Engineering',
  ownerName: 'Yuvraj Nandkumar Bhagwat',
  professionalTitle: 'Embedded Systems Engineer | PCB Designer | IoT Developer',
  heroHeading: 'Engineering Ideas Into Intelligent Systems.',
  heroIntroduction:
    'I develop embedded electronics, intelligent monitoring systems, IoT solutions and hardware engineering prototypes.',
  heroVisualPath: '/src/assets/images/hero_aerospace_pcb_1798381818527.jpg',
  heroVisualAlt:
    'Macro view of a matte navy multi-layer aerospace printed circuit board inside an anodized aluminum avionics enclosure with subtle blue and cyan edge lighting.',
  profileImagePath:
    '/assets/aistudio/WhatsApp_Image_2026-12-17_at_11.59.14_AM_c0b1db62.jpeg',
  resumeUrl: '#resume-placeholder',
  resumeIsPlaceholder: true,
  navItems: [
    { id: 'overview', label: 'Home', href: '#overview' },
    { id: 'about', label: 'About', href: '#about' },
    { id: 'skills', label: 'Skills', href: '#skills' },
    { id: 'projects', label: 'Projects', href: '#projects' },
    { id: 'experience', label: 'Experience', href: '#experience' },
  ],
  socialLinks: [
    {
      id: 'email',
      label: 'Email',
      href: '#email-placeholder',
      isPlaceholder: true,
      hint: 'Add your preferred public email address in the Contact section or src/config/site.ts',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: '#linkedin-placeholder',
      isPlaceholder: true,
      hint: 'Add your LinkedIn profile URL in the Contact section or src/config/site.ts',
    },
    {
      id: 'github',
      label: 'GitHub',
      href: '#github-placeholder',
      isPlaceholder: true,
      hint: 'Add your GitHub profile URL in the Contact section or src/config/site.ts',
    },
    {
      id: 'fiverr',
      label: 'Fiverr',
      href: '#fiverr-placeholder',
      isPlaceholder: true,
      hint: 'Add your Fiverr profile URL in the Contact section or src/config/site.ts',
    },
  ],
  footerSections: [
    {
      heading: 'Navigation',
      links: [
        { label: 'Home', href: '#overview' },
        { label: 'About', href: '#about' },
        { label: 'Skills', href: '#skills' },
        { label: 'Projects', href: '#projects' },
        { label: 'Experience', href: '#experience' },
        { label: 'Contact', href: '#contact' },
        { label: 'Design System', href: '#design-system' },
      ],
    },
    {
      heading: 'Disciplines',
      links: [
        { label: 'Embedded Systems', href: '#skills' },
        { label: 'PCB Design', href: '#skills' },
        { label: 'Electronics', href: '#skills' },
        { label: 'IoT Development', href: '#skills' },
        { label: 'Hardware Testing and Validation', href: '#skills' },
        { label: 'Aerospace Engineering Projects', href: '#skills' },
      ],
    },
  ],
  about: {
    heading:
      'Building reliable hardware and connected systems from circuit concept to bench validation.',
    paragraphs: [
      'I am Yuvraj Nandkumar Bhagwat, an engineer working across embedded systems, electronics, PCB design, IoT development, and hardware validation.',
      'My work focuses on turning engineering ideas into practical prototypes—combining microcontroller firmware, circuit and board design, sensor integration, and structured hardware testing to ensure dependable real-world operation.',
      'Alongside hardware engineering, I work with modern software tooling to support monitoring interfaces, documentation, and repeatable development workflows.',
    ],
    focusAreas: [
      {
        index: '01',
        label: 'Embedded Systems',
        detail: 'Firmware development, microcontroller interfacing, and serial bus communication.',
      },
      {
        index: '02',
        label: 'Electronics',
        detail: 'Circuit fundamentals, sensor integration, prototyping, and bench-level debugging.',
      },
      {
        index: '03',
        label: 'PCB Design',
        detail: 'Schematic capture, layout routing, and manufacturing-ready board preparation.',
      },
      {
        index: '04',
        label: 'IoT Development',
        detail: 'Connected sensing prototypes and intelligent monitoring system architectures.',
      },
      {
        index: '05',
        label: 'Hardware Validation',
        detail: 'DVP testing, environmental testing, sensor validation, and hardware integration.',
      },
    ],
  },
  skillCategories: [
    {
      id: 'embedded-systems',
      index: '01',
      title: 'Embedded Systems',
      description:
        'Microcontroller platforms, bare-metal and firmware programming, and standard peripheral communication interfaces.',
      iconName: 'Cpu',
      skills: ['ESP32', 'Arduino', 'Embedded C', 'UART', 'SPI', 'I2C'],
    },
    {
      id: 'electronics',
      index: '02',
      title: 'Electronics',
      description:
        'Printed circuit board design, circuit development, sensor interfacing, and hands-on hardware fault finding.',
      iconName: 'CircuitBoard',
      skills: [
        'PCB Design',
        'Circuit Design',
        'Sensor Integration',
        'Hardware Debugging',
      ],
    },
    {
      id: 'testing',
      index: '03',
      title: 'Testing',
      description:
        'Structured verification workflows covering design validation plans, environmental tests, sensor accuracy, and full system bring-up.',
      iconName: 'Gauge',
      skills: [
        'DVP Testing',
        'Environmental Testing',
        'Sensor Validation',
        'Hardware Integration',
      ],
    },
    {
      id: 'software',
      index: '04',
      title: 'Software',
      description:
        'Systems languages, web interfaces for monitoring and tooling, and version-controlled collaborative workflows.',
      iconName: 'Code2',
      skills: ['C', 'C++', 'React', 'Node.js', 'TypeScript', 'Git', 'GitHub'],
    },
  ],
  expertise: [
    {
      id: 'embedded-systems',
      index: '01',
      title: 'Embedded Systems',
      summary:
        'Microcontroller architectures, low-level firmware development, real-time interfacing, and embedded control prototypes.',
      focusAreas: ['Microcontrollers', 'C / C++ Firmware', 'UART · SPI · I2C'],
      iconName: 'Cpu',
    },
    {
      id: 'pcb-design',
      index: '02',
      title: 'PCB Design',
      summary:
        'Schematic capture, multi-layer board layout, routing constraints, footprint libraries, and fabrication output preparation.',
      focusAreas: ['Schematic Capture', 'Multi-Layer Layout', 'DFM & Gerbers'],
      iconName: 'CircuitBoard',
    },
    {
      id: 'electronics',
      index: '03',
      title: 'Electronics',
      summary:
        'Analog and digital circuit design, power regulation, sensor conditioning, and hardware prototyping fundamentals.',
      focusAreas: ['Analog & Digital', 'Power Regulation', 'Sensor Interfaces'],
      iconName: 'Zap',
    },
    {
      id: 'iot-development',
      index: '04',
      title: 'IoT Development',
      summary:
        'Connected sensing nodes, intelligent monitoring architectures, wireless communication, and edge telemetry integration.',
      focusAreas: ['Sensor Nodes', 'Wireless Links', 'Remote Monitoring'],
      iconName: 'Wifi',
    },
    {
      id: 'hardware-testing',
      index: '05',
      title: 'Hardware Testing and Validation',
      summary:
        'Board bring-up, structured bench verification, signal inspection, fault isolation, and repeatable validation procedures.',
      focusAreas: ['Bench Bring-Up', 'Signal Inspection', 'Validation Checks'],
      iconName: 'Gauge',
    },
    {
      id: 'aerospace-engineering',
      index: '06',
      title: 'Aerospace Engineering Projects',
      summary:
        'Avionics concepts, flight electronics integration, telemetry subsystems, and reliability-minded aerospace hardware.',
      focusAreas: ['Avionics Concepts', 'Telemetry Systems', 'System Integration'],
      iconName: 'Rocket',
    },
  ],
  /**
   * Four major engineering projects.
   * Each project uses its own dedicated placeholder image location (public/assets/projects/<slug>/cover.jpg).
   * Set hasRealCoverImage: true after placing the actual project photograph at that path.
   * No metrics, dates, results, or awards are invented here.
   */
  projects: [
    {
      id: 'project-mukti',
      slug: 'mukti',
      routePath: '#/projects/mukti',
      title: 'MUKTI',
      subtitle: 'Hydrogen Vehicle Development',
      discipline: 'electronics',
      disciplineLabel: 'Electronics & Embedded Systems',
      category: 'Hydrogen Vehicle Development',
      summary:
        'Hydrogen vehicle engineering initiative focusing on onboard embedded electronics, sensor integration, and hardware validation workflows.',
      technicalOverview: [
        'MUKTI centers on hydrogen vehicle development, bringing together embedded monitoring electronics, sensor interfaces, and structured hardware integration across the vehicle platform.',
        'Replace this overview with verified subsystem specifications, vehicle architecture details, and measured bench or track validation notes when finalized.',
      ],
      status: 'Planned',
      imageUrl: '/src/assets/images/project_mukti_hydrogen_illustration_1798385351689.jpg',
      coverPlaceholderPath: '/assets/projects/mukti/cover.jpg',
      hasRealCoverImage: true,
      imageAlt: 'Technical engineering illustration of MUKTI hydrogen fuel cell prototype vehicle cutaway',
      technologies: [
        'Embedded C',
        'ESP32 / Arduino',
        'PCB Design',
        'Sensor Integration',
        'UART / SPI / I2C',
        'Hardware Debugging',
      ],
      contributions: [
        'Placeholder: Document your embedded electronics and microcontroller architecture responsibilities for MUKTI.',
        'Placeholder: Add specific PCB schematic, layout, and sensor integration contributions.',
        'Placeholder: List hardware testing, DVP, or bench validation tasks you performed.',
      ],
      deliverables: [
        'Vehicle Electronics Block Diagram',
        'Schematic & PCB Documentation',
        'Sensor Validation Plan',
      ],
      architectureAreas: [
        {
          index: '01',
          title: 'Onboard Control & Sensing',
          detail: 'Placeholder for controller selection, sensor suite layout, and communication bus mapping.',
        },
        {
          index: '02',
          title: 'Power & Circuit Hardware',
          detail: 'Placeholder for supply regulation, protection circuitry, and harness/PCB integration details.',
        },
        {
          index: '03',
          title: 'Testing & Validation',
          detail: 'Placeholder for bench bring-up checks, environmental considerations, and integration test logs.',
        },
      ],
      gallerySlots: [
        {
          id: 'mukti-gallery-1',
          label: 'Vehicle Electronics Schematic',
          path: '/assets/projects/mukti/schematic.jpg',
          description: 'Reserved for actual system block diagram or schematic capture image.',
        },
        {
          id: 'mukti-gallery-2',
          label: 'Hardware Assembly',
          path: '/assets/projects/mukti/hardware-assembly.jpg',
          description: 'Reserved for actual PCB or onboard electronics hardware photo.',
        },
        {
          id: 'mukti-gallery-3',
          label: 'Integration & Testing',
          path: '/assets/projects/mukti/testing.jpg',
          description: 'Reserved for actual bench testing or vehicle integration photo.',
        },
      ],
      documentationNote:
        'Verified specifications, measured outputs, and actual photographs for MUKTI have not been added yet. Place project images in public/assets/projects/mukti/ and update src/config/site.ts.',
      isPlaceholder: true,
      href: '#/projects/mukti',
    },
    {
      id: 'project-pragati',
      slug: 'pragati',
      routePath: '#/projects/pragati',
      title: 'PRAGATI',
      subtitle: 'Rocket Test System',
      discipline: 'hardware-testing',
      disciplineLabel: 'Hardware Testing & Instrumentation',
      category: 'Rocket Test System',
      summary:
        'Rocket test system focused on instrumentation electronics, sensor validation, data acquisition architecture, and reliable ground-test hardware integration.',
      technicalOverview: [
        'PRAGATI covers the engineering of a rocket test system designed around structured instrumentation, sensor signal conditioning, and repeatable hardware validation.',
        'Replace this overview with verified test-stand parameters, data logging specifications, and actual instrumentation architecture details when ready.',
      ],
      status: 'Planned',
      imageUrl: '/src/assets/images/project_pragati_rocket_test_illustration_1798385354860.jpg',
      coverPlaceholderPath: '/assets/projects/pragati/cover.jpg',
      hasRealCoverImage: true,
      imageAlt: 'Technical engineering illustration of PRAGATI horizontal rocket motor test stand and DAQ rack',
      technologies: [
        'Embedded C',
        'Circuit Design',
        'Sensor Validation',
        'DVP Testing',
        'Environmental Testing',
        'Hardware Integration',
      ],
      contributions: [
        'Placeholder: Document your instrumentation circuit design and sensor interfacing role on PRAGATI.',
        'Placeholder: Add firmware or data acquisition implementation details.',
        'Placeholder: List ground-test hardware validation, calibration, and debugging work.',
      ],
      deliverables: [
        'Test Stand Instrumentation Diagram',
        'Validation & Test Checklist',
        'Data Acquisition Notes',
      ],
      architectureAreas: [
        {
          index: '01',
          title: 'Sensor & Signal Interface',
          detail: 'Placeholder for transducer types, conditioning circuitry, and interface mapping.',
        },
        {
          index: '02',
          title: 'Data Acquisition Unit',
          detail: 'Placeholder for microcontroller/DAQ architecture, sampling flow, and storage details.',
        },
        {
          index: '03',
          title: 'Test Verification & Safety',
          detail: 'Placeholder for pre-test checklists, fault isolation steps, and validation procedures.',
        },
      ],
      gallerySlots: [
        {
          id: 'pragati-gallery-1',
          label: 'Test Stand Setup',
          path: '/assets/projects/pragati/test-stand.jpg',
          description: 'Reserved for actual rocket test stand photograph.',
        },
        {
          id: 'pragati-gallery-2',
          label: 'DAQ & Electronics Board',
          path: '/assets/projects/pragati/daq-electronics.jpg',
          description: 'Reserved for actual instrumentation electronics or enclosure photo.',
        },
        {
          id: 'pragati-gallery-3',
          label: 'Validation & Calibration',
          path: '/assets/projects/pragati/validation.jpg',
          description: 'Reserved for actual sensor calibration or bench test capture.',
        },
      ],
      documentationNote:
        'Verified test results, instrumentation specifications, and actual photographs for PRAGATI have not been added yet. Place project images in public/assets/projects/pragati/ and update src/config/site.ts.',
      isPlaceholder: true,
      href: '#/projects/pragati',
    },
    {
      id: 'project-shivtej',
      slug: 'shivtej',
      routePath: '#/projects/shivtej',
      title: 'SHIVTEJ',
      subtitle: 'Motion Control and Rocket Engineering',
      discipline: 'embedded-systems',
      disciplineLabel: 'Motion Control & Embedded Systems',
      category: 'Motion Control and Rocket Engineering',
      summary:
        'Engineering project combining embedded motion control architecture, hardware interfacing, and rocket engineering electronics.',
      technicalOverview: [
        'SHIVTEJ brings together motion control hardware and rocket engineering subsystems—focusing on embedded firmware, actuator/sensor interfaces, and reliable board-level integration.',
        'Replace this overview with verified control architecture, actuator hardware specifications, and real test observations when finalized.',
      ],
      status: 'Planned',
      imageUrl: '/src/assets/images/project_shivtej_motion_control_illustration_1798385354901.jpg',
      coverPlaceholderPath: '/assets/projects/shivtej/cover.jpg',
      hasRealCoverImage: true,
      imageAlt:
        'Technical engineering illustration of SHIVTEJ rocket thrust-vector motion control gimbal and flight controller PCB',
      technologies: [
        'C / C++',
        'Embedded C',
        'PCB Design',
        'SPI / I2C / UART',
        'Hardware Debugging',
        'Hardware Integration',
      ],
      contributions: [
        'Placeholder: Document your motion control firmware and embedded system design contributions.',
        'Placeholder: Add PCB layout, driver circuitry, or sensor interface work performed on SHIVTEJ.',
        'Placeholder: List hardware bring-up, debugging, and subsystem validation activities.',
      ],
      deliverables: [
        'Control Architecture Diagram',
        'Actuation & Sensor Interface Notes',
        'Hardware Bring-Up Log',
      ],
      architectureAreas: [
        {
          index: '01',
          title: 'Motion Control Subsystem',
          detail: 'Placeholder for feedback sensors, control loop structure, and actuation interface design.',
        },
        {
          index: '02',
          title: 'Embedded Controller & Buses',
          detail: 'Placeholder for microcontroller platform, serial links, and real-time firmware tasks.',
        },
        {
          index: '03',
          title: 'Rocket Engineering Integration',
          detail: 'Placeholder for mechanical-electrical mounting, harness routing, and bench validation.',
        },
      ],
      gallerySlots: [
        {
          id: 'shivtej-gallery-1',
          label: 'Motion Control Assembly',
          path: '/assets/projects/shivtej/control-assembly.jpg',
          description: 'Reserved for actual actuation or motion control hardware photograph.',
        },
        {
          id: 'shivtej-gallery-2',
          label: 'Controller PCB Layout',
          path: '/assets/projects/shivtej/controller-pcb.jpg',
          description: 'Reserved for actual PCB render or manufactured board photo.',
        },
        {
          id: 'shivtej-gallery-3',
          label: 'System Integration View',
          path: '/assets/projects/shivtej/integration.jpg',
          description: 'Reserved for actual integrated prototype photograph.',
        },
      ],
      documentationNote:
        'Verified specifications, control performance notes, and actual photographs for SHIVTEJ have not been added yet. Place project images in public/assets/projects/shivtej/ and update src/config/site.ts.',
      isPlaceholder: true,
      href: '#/projects/shivtej',
    },
    {
      id: 'project-shoonya-avkasha',
      slug: 'shoonya-avkasha',
      routePath: '#/projects/shoonya-avkasha',
      title: 'SHOONYA AVKASHA',
      subtitle: 'Aerospace Engineering Prototype',
      discipline: 'aerospace-engineering',
      disciplineLabel: 'Aerospace Engineering',
      category: 'Aerospace Engineering Prototype',
      summary:
        'Aerospace engineering prototype integrating avionics electronics, embedded sensing concepts, and structured hardware testing.',
      technicalOverview: [
        'SHOONYA AVKASHA explores aerospace prototype development with emphasis on compact electronics integration, embedded telemetry concepts, and disciplined validation procedures.',
        'Replace this overview with verified airframe or payload parameters, avionics details, and actual engineering observations once ready.',
      ],
      status: 'Planned',
      imageUrl: '/src/assets/images/project_shoonya_avkasha_aerospace_illustration_1798385353423.jpg',
      coverPlaceholderPath: '/assets/projects/shoonya-avkasha/cover.jpg',
      hasRealCoverImage: true,
      imageAlt:
        'Technical engineering illustration of SHOONYA AVKASHA aerospace prototype spacecraft and avionics payload module',
      technologies: [
        'ESP32 / Embedded C',
        'PCB Design',
        'Circuit Design',
        'Sensor Integration',
        'Environmental Testing',
        'Git / GitHub',
      ],
      contributions: [
        'Placeholder: Document your avionics, electronics, or embedded development responsibilities.',
        'Placeholder: Add PCB design, sensor suite integration, or telemetry architecture details.',
        'Placeholder: List prototype validation, environmental testing, or documentation contributions.',
      ],
      deliverables: [
        'Prototype System Architecture',
        'Avionics & Power Documentation',
        'Validation Test Summary',
      ],
      architectureAreas: [
        {
          index: '01',
          title: 'Avionics & Telemetry Concept',
          detail: 'Placeholder for onboard sensing, telemetry link layout, and microcontroller architecture.',
        },
        {
          index: '02',
          title: 'Compact Hardware Packaging',
          detail: 'Placeholder for board form factor, connectorization, and enclosure integration.',
        },
        {
          index: '03',
          title: 'Prototype Verification',
          detail: 'Placeholder for bench verification, environmental readiness checks, and test logs.',
        },
      ],
      gallerySlots: [
        {
          id: 'shoonya-gallery-1',
          label: 'Prototype Overview Photo',
          path: '/assets/projects/shoonya-avkasha/prototype.jpg',
          description: 'Reserved for actual aerospace prototype photograph.',
        },
        {
          id: 'shoonya-gallery-2',
          label: 'Avionics Electronics Module',
          path: '/assets/projects/shoonya-avkasha/avionics.jpg',
          description: 'Reserved for actual avionics board or sensor module photograph.',
        },
        {
          id: 'shoonya-gallery-3',
          label: 'Ground Verification Setup',
          path: '/assets/projects/shoonya-avkasha/ground-test.jpg',
          description: 'Reserved for actual ground testing or validation photograph.',
        },
      ],
      documentationNote:
        'Verified specifications, test logs, and actual photographs for SHOONYA AVKASHA have not been added yet. Place project images in public/assets/projects/shoonya-avkasha/ and update src/config/site.ts.',
      isPlaceholder: true,
      href: '#/projects/shoonya-avkasha',
    },
  ],
  /**
   * Verified professional experience. No additional roles, technologies, or qualifications invented.
   */
  experience: [
    {
      id: 'exp-dnyanda',
      index: '01',
      role: 'Intern',
      organization: 'Dnyanda Sustainable Engineering Solutions Pvt. Ltd.',
      period: 'October 2026 – Present',
      responsibilities: [
        'Working on electronics hardware development, circuit design and PCB development.',
        'Developing embedded systems using ESP32 and microcontroller platforms.',
        'Integrating sensors, communication interfaces and real-time monitoring systems.',
        'Developing IoT-based monitoring and control solutions.',
        'Working on hardware testing, debugging, validation and system integration.',
        'Developing technical dashboards and hardware monitoring interfaces.',
        'Supporting engineering prototyping, documentation and product development.',
        'Contributing to engineering projects involving hydrogen systems, aerospace and motion control.',
      ],
      isPlaceholder: false,
    },
    {
      id: 'exp-spark-minda',
      index: '02',
      role: 'Diploma Engineer Trainee (DET)',
      organization: 'Spark Minda Technical Center',
      department: 'Design Validation Lab',
      period: 'December 2024 – August 2026',
      responsibilities: [
        'Worked in the Design Validation Lab supporting product testing and evaluation.',
        'Executed performance and durability tests for automotive components.',
        'Documented test procedures, results and technical findings.',
        'Gained hands-on experience with lab instrumentation and diagnostic tools.',
      ],
      isPlaceholder: false,
    },
    {
      id: 'exp-tata-motors',
      index: '03',
      role: 'Diploma Engineer Trainee',
      organization: 'Tata Motors Ltd',
      period: 'July 2024 – December 2024',
      responsibilities: [
        'Performed quality control inspections for electric vehicles.',
        'Supported research and development teams in prototype testing.',
        'Assisted in defect analysis and reporting for production improvements.',
        'Ensured compliance with quality standards in EV manufacturing.',
      ],
      isPlaceholder: false,
    },
  ],
  /**
   * Form integration placeholder endpoint (e.g., Formspree, Web3Forms, or custom /api/contact route).
   * Keep empty until connected to a real backend; the form will NOT display a success message
   * unless a real HTTP 2xx response is returned.
   */
  contactFormEndpoint: '',
  contactNote:
    'Configure your public Email, LinkedIn, GitHub, Fiverr, and form endpoint in the Contact section or src/config/site.ts.',
};

export interface ArchitectureItem {
  path: string;
  purpose: string;
  status: 'Ready' | 'Planned';
}

export const PROJECT_ARCHITECTURE: ArchitectureItem[] = [
  { path: 'src/config/site.ts', purpose: 'Owner identity, hero copy, social links, projects, skills, and experience', status: 'Ready' },
  { path: 'src/config/designTokens.ts', purpose: 'Color palette, typography scale, and spacing documentation', status: 'Ready' },
  { path: 'src/types/portfolio.ts', purpose: 'Shared TypeScript interfaces across layouts, sections, and modals', status: 'Ready' },
  { path: 'src/lib/motion.ts', purpose: 'Framer Motion easing curves, transitions, and reveal presets', status: 'Ready' },
  { path: 'src/components/ui/*', purpose: 'Button, Card, MediaFrame, Divider, SectionHeader, and CircuitPattern', status: 'Ready' },
  { path: 'src/components/layout/*', purpose: 'Container, Navbar, Footer, and PageLayout shell', status: 'Ready' },
  { path: 'src/components/sections/*', purpose: 'HeroSection, ProjectSection, ExpertiseSection, ExperienceSection, ContactBand', status: 'Ready' },
  { path: 'src/components/modals/*', purpose: 'ProjectPreviewModal, ResumeModal, and ContactModal dialogs', status: 'Ready' },
  { path: 'src/pages/*', purpose: 'Dedicated full Projects, Case Study, Resume, and Contact pages', status: 'Planned' },
];
