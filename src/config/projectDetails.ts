import type { ProjectDetailContent, ProjectSlug } from '../types/portfolio';

/**
 * Editable 11-section engineering documentation for each major project.
 * Strictly zero fabricated specifications, component part numbers, or performance metrics.
 * Replace placeholder entries with verified project documentation as it becomes ready.
 */
export const PROJECT_DETAILS: Record<ProjectSlug, ProjectDetailContent> = {
  mukti: {
    objectives: [
      'Placeholder: Define the primary hydrogen vehicle development objective and target operating scope.',
      'Placeholder: Specify onboard embedded monitoring, sensing, and control objectives.',
      'Placeholder: Document electronics integration, power distribution, and PCB design goals.',
      'Placeholder: Establish bench and vehicle-level validation criteria before field testing.',
    ],
    hardwareArchitecture: {
      summary:
        'Modular vehicle electronics layout separating power distribution, sensor acquisition, embedded processing, and safety/monitoring interfaces. Replace with verified subsystem topology.',
      blocks: [
        {
          index: '01',
          title: 'Power Distribution & Protection',
          detail: 'TBD — document supply source, voltage regulation stages, isolation, and circuit protection hardware.',
        },
        {
          index: '02',
          title: 'Sensor & Signal Conditioning Stage',
          detail: 'TBD — document onboard hydrogen vehicle sensors, analog front-ends, and digital inputs.',
        },
        {
          index: '03',
          title: 'Main Embedded Controller Board',
          detail: 'TBD — document PCB stackup, controller mounting, connectors, and harness interfaces.',
        },
      ],
    },
    electronicsComponents: [
      {
        subsystem: 'Controller',
        component: 'TBD — Specify actual MCU / board',
        role: 'Primary embedded processing & control',
        notes: 'Placeholder — add exact part number and datasheet reference',
      },
      {
        subsystem: 'Sensing',
        component: 'TBD — Specify vehicle sensors',
        role: 'Monitoring physical / powertrain signals',
        notes: 'Placeholder — confirm sensor type and interface',
      },
      {
        subsystem: 'Power Regulation',
        component: 'TBD — Specify regulators / protection',
        role: 'Stable supply rails for onboard electronics',
        notes: 'Placeholder — confirm verified input/output range',
      },
      {
        subsystem: 'PCB & Interconnects',
        component: 'TBD — Specify connectors & harness',
        role: 'Board-to-vehicle electrical integration',
        notes: 'Placeholder — add connector series and pinout doc',
      },
    ],
    embeddedSoftware: {
      summary:
        'Layered firmware structure organized for maintainable sensor acquisition, vehicle monitoring logic, fault handling, and diagnostic logging. Update with actual firmware details.',
      layers: [
        {
          index: '01',
          layer: 'Hardware Abstraction Layer',
          modules: 'GPIO, ADC, timers, bus drivers',
          responsibility: 'Placeholder — document peripheral driver setup for the selected controller.',
        },
        {
          index: '02',
          layer: 'Sensor & Conditioning Drivers',
          modules: 'Sampling, filtering, calibration hooks',
          responsibility: 'Placeholder — document verified sensor reading and fault-check routines.',
        },
        {
          index: '03',
          layer: 'Monitoring & Control Logic',
          modules: 'State handling, interlocks, alerts',
          responsibility: 'Placeholder — document core onboard logic and safe-state transitions.',
        },
        {
          index: '04',
          layer: 'Diagnostics & Logging',
          modules: 'Serial output, status reporting',
          responsibility: 'Placeholder — document bench debugging and test data export formats.',
        },
      ],
    },
    communicationInterfaces: [
      {
        protocol: 'UART',
        connectedNodes: 'Controller ↔ Debug / Logging Host',
        direction: 'Bidirectional',
        purpose: 'Placeholder — bench diagnostics, serial telemetry, and firmware debugging.',
      },
      {
        protocol: 'SPI / I2C',
        connectedNodes: 'Controller ↔ Onboard Sensors / Modules',
        direction: 'Master / Slave',
        purpose: 'Placeholder — list actual sensor peripherals mapped to each serial bus.',
      },
      {
        protocol: 'Vehicle Bus (TBD)',
        connectedNodes: 'Controller ↔ Vehicle Subsystems',
        direction: 'TBD',
        purpose: 'Placeholder — specify CAN or other inter-subsystem link if used.',
      },
    ],
    systemDiagram: {
      caption:
        'Editable block topology for MUKTI – Hydrogen Vehicle Development. Click any block to inspect its placeholder scope.',
      nodes: [
        { id: 'pwr', title: 'Power Supply', subtitle: 'Regulation & Protection', group: 'power', x: 30, y: 150, w: 150, h: 72, detail: 'Placeholder: Specify primary supply source, regulation rails, fusing, and reverse-polarity protection.' },
        { id: 'sens', title: 'Vehicle Sensors', subtitle: 'Signal Conditioning', group: 'input', x: 230, y: 40, w: 165, h: 72, detail: 'Placeholder: List onboard monitoring sensors and analog/digital conditioning stages.' },
        { id: 'mcu', title: 'Embedded MCU', subtitle: 'Control & Firmware', group: 'core', x: 230, y: 150, w: 165, h: 72, detail: 'Placeholder: Specify exact microcontroller platform and firmware runtime responsibilities.' },
        { id: 'diag', title: 'Debug / Comms', subtitle: 'UART · Bus Interface', group: 'comms', x: 230, y: 260, w: 165, h: 72, detail: 'Placeholder: Specify diagnostic link, telemetry transceiver, or vehicle bus interface.' },
        { id: 'act', title: 'Outputs / UI', subtitle: 'Indicators & Control', group: 'output', x: 455, y: 95, w: 165, h: 72, detail: 'Placeholder: Document controlled outputs, interlock relays, or status display hardware.' },
        { id: 'log', title: 'Validation / Log', subtitle: 'Bench Verification', group: 'validation', x: 455, y: 215, w: 165, h: 72, detail: 'Placeholder: Document data capture destination, test rig, or monitoring interface.' },
      ],
      edges: [
        { from: 'pwr', to: 'mcu', label: 'PWR' },
        { from: 'sens', to: 'mcu', label: 'ADC / I2C' },
        { from: 'mcu', to: 'diag', label: 'UART' },
        { from: 'mcu', to: 'act', label: 'CTRL' },
        { from: 'mcu', to: 'log', label: 'DATA' },
      ],
    },
    developmentChallenges: [
      {
        index: '01',
        challenge: 'Placeholder: Add a real hardware, electrical, or integration challenge faced during MUKTI.',
        mitigation: 'Placeholder: Document the engineering approach, design revision, or bench test used to resolve it.',
      },
      {
        index: '02',
        challenge: 'Placeholder: Add sensor noise, packaging, harness routing, or debugging challenges encountered.',
        mitigation: 'Placeholder: Record the verified layout change, filtering update, or validation step taken.',
      },
    ],
    verifiedOutcomes: {
      statusLabel: 'Pending Verified Data',
      note:
        'No measured performance figures, range numbers, or efficiency claims are listed here. Add verified test results and approved documentation only after validation.',
      slots: [
        { index: '01', label: 'Hardware Bring-Up Status', value: 'TBD — verify actual milestone' },
        { index: '02', label: 'Validation Test Outcome', value: 'TBD — link verified test report' },
        { index: '03', label: 'Key Measured Results', value: 'TBD — enter verified measurements only' },
      ],
    },
  },

  pragati: {
    objectives: [
      'Placeholder: Define the primary rocket test system instrumentation and validation objectives.',
      'Placeholder: Specify sensor acquisition, signal conditioning, and data recording goals.',
      'Placeholder: Document safe hardware integration and repeatable pre-test verification objectives.',
      'Placeholder: Outline DVP or environmental readiness targets prior to ground testing.',
    ],
    hardwareArchitecture: {
      summary:
        'Ground test instrumentation architecture isolating field sensors, signal conditioning, data acquisition electronics, and operator monitoring endpoints. Replace with verified test-stand design.',
      blocks: [
        {
          index: '01',
          title: 'Field Sensor Interface',
          detail: 'TBD — document load cells, pressure/temperature sensors, and shielded harness routing.',
        },
        {
          index: '02',
          title: 'DAQ & Signal Conditioning Unit',
          detail: 'TBD — document amplification, filtering, ADC architecture, and enclosure layout.',
        },
        {
          index: '03',
          title: 'Operator Interface & Logging',
          detail: 'TBD — document local storage, wired/wireless link, and host logging setup.',
        },
      ],
    },
    electronicsComponents: [
      {
        subsystem: 'DAQ Controller',
        component: 'TBD — Specify actual controller / DAQ IC',
        role: 'Data acquisition & sequencing',
        notes: 'Placeholder — add exact part number and datasheet',
      },
      {
        subsystem: 'Analog Front-End',
        component: 'TBD — Specify amplifier / ADC modules',
        role: 'Low-noise sensor signal conditioning',
        notes: 'Placeholder — add verified gain/range configuration',
      },
      {
        subsystem: 'Sensors',
        component: 'TBD — Specify test-stand transducers',
        role: 'Ground test parameter measurement',
        notes: 'Placeholder — add calibration reference info',
      },
      {
        subsystem: 'Enclosure & Protection',
        component: 'TBD — Specify shielding / connectors',
        role: 'Test-environment durability & reliability',
        notes: 'Placeholder — add actual connector & mounting spec',
      },
    ],
    embeddedSoftware: {
      summary:
        'Embedded acquisition firmware designed around deterministic sampling hooks, sensor calibration placeholders, buffered data storage, and serial diagnostic output.',
      layers: [
        {
          index: '01',
          layer: 'Hardware Drivers & Timing',
          modules: 'ADC, SPI, timers, interrupts',
          responsibility: 'Placeholder — document peripheral timing and acquisition initialization.',
        },
        {
          index: '02',
          layer: 'Sensor Calibration Layer',
          modules: 'Offset/scale structures, sanity checks',
          responsibility: 'Placeholder — document verified calibration procedures without inventing values.',
        },
        {
          index: '03',
          layer: 'Data Buffering & Storage',
          modules: 'Ring buffer, local write / packet framing',
          responsibility: 'Placeholder — document logging format and error recovery logic.',
        },
        {
          index: '04',
          layer: 'Test Control & Diagnostics',
          modules: 'Pre-test check state, status reporting',
          responsibility: 'Placeholder — document operator command handling and safe interlocks.',
        },
      ],
    },
    communicationInterfaces: [
      {
        protocol: 'SPI / I2C',
        connectedNodes: 'DAQ Controller ↔ External ADCs / Sensors',
        direction: 'Master / Slave',
        purpose: 'Placeholder — map exact sensor/ADC channels connected to each bus.',
      },
      {
        protocol: 'UART / Serial',
        connectedNodes: 'DAQ Unit ↔ Ground Station / Logger',
        direction: 'Bidirectional',
        purpose: 'Placeholder — specify wired or wireless link carrying live status or logs.',
      },
      {
        protocol: 'Storage Interface (TBD)',
        connectedNodes: 'Controller ↔ Local Memory / SD',
        direction: 'Read / Write',
        purpose: 'Placeholder — confirm onboard non-volatile logging interface if used.',
      },
    ],
    systemDiagram: {
      caption:
        'Editable block topology for PRAGATI – Rocket Test System. Click any block to inspect its placeholder scope.',
      nodes: [
        { id: 'pwr', title: 'Test Power', subtitle: 'Regulated Supply', group: 'power', x: 30, y: 150, w: 150, h: 72, detail: 'Placeholder: Specify ground-test power source, filtering, and isolation circuitry.' },
        { id: 'sens', title: 'Test Sensors', subtitle: 'Transducers & Harness', group: 'input', x: 230, y: 40, w: 165, h: 72, detail: 'Placeholder: Specify actual thrust, pressure, temperature, or auxiliary sensors.' },
        { id: 'afe', title: 'Signal Cond.', subtitle: 'Filter & ADC Stage', group: 'core', x: 230, y: 150, w: 165, h: 72, detail: 'Placeholder: Specify analog front-end amplification, anti-alias filtering, and ADC stage.' },
        { id: 'daq', title: 'DAQ Controller', subtitle: 'Embedded Firmware', group: 'core', x: 455, y: 150, w: 165, h: 72, detail: 'Placeholder: Specify microcontroller/DAQ core managing sampling and logging tasks.' },
        { id: 'store', title: 'Local Storage', subtitle: 'Raw Test Logs', group: 'validation', x: 455, y: 40, w: 165, h: 72, detail: 'Placeholder: Document onboard log storage medium and file format.' },
        { id: 'host', title: 'Ground Monitor', subtitle: 'Comms & Checklists', group: 'comms', x: 455, y: 260, w: 165, h: 72, detail: 'Placeholder: Document ground monitoring interface and pre-test verification tools.' },
      ],
      edges: [
        { from: 'pwr', to: 'afe', label: 'PWR' },
        { from: 'pwr', to: 'daq', label: 'PWR' },
        { from: 'sens', to: 'afe', label: 'ANALOG' },
        { from: 'afe', to: 'daq', label: 'SPI / ADC' },
        { from: 'daq', to: 'store', label: 'LOG' },
        { from: 'daq', to: 'host', label: 'UART' },
      ],
    },
    developmentChallenges: [
      {
        index: '01',
        challenge: 'Placeholder: Add real signal-noise, grounding, calibration, or harness challenges encountered on PRAGATI.',
        mitigation: 'Placeholder: Document the hardware modification, shielding, or test procedure used to address it.',
      },
      {
        index: '02',
        challenge: 'Placeholder: Add data logging reliability or environmental test-stand challenges.',
        mitigation: 'Placeholder: Record the verified firmware or mechanical-electrical update.',
      },
    ],
    verifiedOutcomes: {
      statusLabel: 'Pending Verified Data',
      note:
        'No thrust curves, sample rates, burn durations, or sensor accuracy claims are fabricated here. Add verified ground-test data only after official validation.',
      slots: [
        { index: '01', label: 'Instrumentation Bring-Up', value: 'TBD — verify actual milestone' },
        { index: '02', label: 'Sensor Validation Summary', value: 'TBD — attach verified calibration doc' },
        { index: '03', label: 'Ground Test Record', value: 'TBD — add verified test outcome only' },
      ],
    },
  },

  shivtej: {
    objectives: [
      'Placeholder: Define the motion control and rocket engineering objectives for SHIVTEJ.',
      'Placeholder: Specify feedback sensing, actuation interface, and embedded firmware targets.',
      'Placeholder: Document controller PCB design and mechanical-electrical integration goals.',
      'Placeholder: Outline bench bring-up and closed-loop verification criteria.',
    ],
    hardwareArchitecture: {
      summary:
        'Embedded motion control architecture linking feedback sensors, controller electronics, actuator drivers, and power regulation inside a rocket engineering assembly.',
      blocks: [
        {
          index: '01',
          title: 'Controller & PCB Stage',
          detail: 'TBD — document microcontroller selection, driver layout, and board mounting geometry.',
        },
        {
          index: '02',
          title: 'Feedback Sensor Suite',
          detail: 'TBD — document orientation, position, or encoder sensing modules and mounting.',
        },
        {
          index: '03',
          title: 'Actuation & Power Stage',
          detail: 'TBD — document motor/servo driver hardware, high-current routing, and decoupling.',
        },
      ],
    },
    electronicsComponents: [
      {
        subsystem: 'Main Controller',
        component: 'TBD — Specify actual MCU / platform',
        role: 'Control loop & embedded execution',
        notes: 'Placeholder — add exact IC / module reference',
      },
      {
        subsystem: 'Feedback Sensors',
        component: 'TBD — Specify IMU / encoder / sensor',
        role: 'Motion & attitude state feedback',
        notes: 'Placeholder — confirm actual sensor interface',
      },
      {
        subsystem: 'Actuator Drivers',
        component: 'TBD — Specify driver / servo stage',
        role: 'Commanded motion actuation output',
        notes: 'Placeholder — add verified drive rating notes',
      },
      {
        subsystem: 'Power Electronics',
        component: 'TBD — Specify regulators / battery bus',
        role: 'Isolated logic and actuation supply rails',
        notes: 'Placeholder — document verified supply architecture',
      },
    ],
    embeddedSoftware: {
      summary:
        'Structured embedded C/C++ firmware separating low-level drivers, sensor fusion/feedback reading, motion control routines, and bench telemetry diagnostics.',
      layers: [
        {
          index: '01',
          layer: 'Peripheral & PWM Drivers',
          modules: 'Timers, PWM, SPI, I2C, UART',
          responsibility: 'Placeholder — document hardware timer and actuator signal generation.',
        },
        {
          index: '02',
          layer: 'Feedback Acquisition',
          modules: 'Sensor polling, filtering, limit checks',
          responsibility: 'Placeholder — document actual state-feedback reading sequence.',
        },
        {
          index: '03',
          layer: 'Motion Control Module',
          modules: 'Control law, saturation limits, modes',
          responsibility: 'Placeholder — document actual control algorithm and safety bounds.',
        },
        {
          index: '04',
          layer: 'Debug & Bench Logging',
          modules: 'Command parser, serial output',
          responsibility: 'Placeholder — document test-bench diagnostics and step-response logging.',
        },
      ],
    },
    communicationInterfaces: [
      {
        protocol: 'SPI / I2C',
        connectedNodes: 'Controller ↔ Motion / Orientation Sensors',
        direction: 'Master / Slave',
        purpose: 'Placeholder — list actual sensor devices connected to each bus.',
      },
      {
        protocol: 'PWM / Control Signals',
        connectedNodes: 'Controller ↔ Actuation / Driver Stage',
        direction: 'Output',
        purpose: 'Placeholder — document actuator drive interface details.',
      },
      {
        protocol: 'UART',
        connectedNodes: 'Controller ↔ Debug Host / Telemetry',
        direction: 'Bidirectional',
        purpose: 'Placeholder — document bench tuning, monitoring, and log output.',
      },
    ],
    systemDiagram: {
      caption:
        'Editable block topology for SHIVTEJ – Motion Control and Rocket Engineering. Click any block to inspect its placeholder scope.',
      nodes: [
        { id: 'pwr', title: 'Dual Power Bus', subtitle: 'Logic & Actuation', group: 'power', x: 30, y: 150, w: 150, h: 72, detail: 'Placeholder: Specify separation between logic supply and actuator power rails.' },
        { id: 'imu', title: 'Feedback Sensors', subtitle: 'Motion / Position', group: 'input', x: 230, y: 40, w: 165, h: 72, detail: 'Placeholder: Specify exact orientation, angle, or encoder sensors used.' },
        { id: 'ctrl', title: 'Control MCU', subtitle: 'Embedded C / C++', group: 'core', x: 230, y: 150, w: 165, h: 72, detail: 'Placeholder: Specify controller executing feedback reading and motion control logic.' },
        { id: 'uart', title: 'Debug Interface', subtitle: 'UART / Telemetry', group: 'comms', x: 230, y: 260, w: 165, h: 72, detail: 'Placeholder: Document wired or wireless debugging link for test verification.' },
        { id: 'drv', title: 'Actuator Driver', subtitle: 'Servo / Motor Stage', group: 'output', x: 455, y: 150, w: 165, h: 72, detail: 'Placeholder: Document actuator hardware and mechanical coupling setup.' },
        { id: 'rig', title: 'Rocket Assembly', subtitle: 'Integration & Test', group: 'validation', x: 455, y: 40, w: 165, h: 72, detail: 'Placeholder: Document mechanical-electrical mounting and bench validation rig.' },
      ],
      edges: [
        { from: 'pwr', to: 'ctrl', label: 'LOGIC' },
        { from: 'pwr', to: 'drv', label: 'ACT PWR' },
        { from: 'imu', to: 'ctrl', label: 'SPI / I2C' },
        { from: 'ctrl', to: 'drv', label: 'PWM' },
        { from: 'ctrl', to: 'uart', label: 'UART' },
        { from: 'drv', to: 'rig', label: 'MECH' },
      ],
    },
    developmentChallenges: [
      {
        index: '01',
        challenge: 'Placeholder: Add real motion control tuning, mechanical backlash, or timing challenges encountered on SHIVTEJ.',
        mitigation: 'Placeholder: Document the verified firmware update, hardware revision, or calibration step.',
      },
      {
        index: '02',
        challenge: 'Placeholder: Add power transient, PCB noise, or integration challenges.',
        mitigation: 'Placeholder: Record the decoupling, grounding, or layout improvement applied.',
      },
    ],
    verifiedOutcomes: {
      statusLabel: 'Pending Verified Data',
      note:
        'No response times, deflection angles, thrust values, or flight claims are fabricated here. Enter verified test outcomes once officially documented.',
      slots: [
        { index: '01', label: 'Controller Bring-Up Status', value: 'TBD — verify actual milestone' },
        { index: '02', label: 'Actuation Test Result', value: 'TBD — link verified bench log' },
        { index: '03', label: 'Integration Outcome', value: 'TBD — enter verified summary only' },
      ],
    },
  },

  'shoonya-avkasha': {
    objectives: [
      'Placeholder: Define the primary aerospace engineering prototype objective and mission concept.',
      'Placeholder: Specify compact avionics, sensing, and embedded electronics goals.',
      'Placeholder: Document power, enclosure, and PCB integration targets for the prototype.',
      'Placeholder: Establish ground verification and environmental readiness checks.',
    ],
    hardwareArchitecture: {
      summary:
        'Compact aerospace prototype electronics architecture uniting onboard sensing, embedded processing, power conditioning, and telemetry communication interfaces.',
      blocks: [
        {
          index: '01',
          title: 'Avionics Core Board',
          detail: 'TBD — document board form factor, mounting holes, microcontroller, and connectors.',
        },
        {
          index: '02',
          title: 'Environmental & Attitude Sensing',
          detail: 'TBD — document onboard sensor suite and physical placement within the prototype.',
        },
        {
          index: '03',
          title: 'Power & Telemetry Interface',
          detail: 'TBD — document battery management/regulation, antenna routing, and ground link hardware.',
        },
      ],
    },
    electronicsComponents: [
      {
        subsystem: 'Avionics MCU',
        component: 'TBD — Specify actual microcontroller',
        role: 'Onboard sensing, control, & telemetry',
        notes: 'Placeholder — add exact IC / module part number',
      },
      {
        subsystem: 'Sensor Suite',
        component: 'TBD — Specify actual onboard sensors',
        role: 'Prototype environmental / motion sensing',
        notes: 'Placeholder — confirm sensor list & interfaces',
      },
      {
        subsystem: 'Communication Module',
        component: 'TBD — Specify RF / serial link module',
        role: 'Prototype telemetry & ground check link',
        notes: 'Placeholder — confirm actual frequency/protocol',
      },
      {
        subsystem: 'Power Subsystem',
        component: 'TBD — Specify cell / regulator hardware',
        role: 'Compact regulated power distribution',
        notes: 'Placeholder — document verified power budget',
      },
    ],
    embeddedSoftware: {
      summary:
        'Modular aerospace prototype firmware covering board initialization, sensor acquisition, structured packet formatting, local logging, and health monitoring hooks.',
      layers: [
        {
          index: '01',
          layer: 'Boot & Hardware Init',
          modules: 'Clock, bus init, self-check hooks',
          responsibility: 'Placeholder — document startup sequence and peripheral verification.',
        },
        {
          index: '02',
          layer: 'Sensor Suite Drivers',
          modules: 'I2C / SPI sampling, raw reading checks',
          responsibility: 'Placeholder — document verified driver structure for selected sensors.',
        },
        {
          index: '03',
          layer: 'Telemetry Packetizer',
          modules: 'Framing, checksums, scheduling',
          responsibility: 'Placeholder — document packet structure once finalized.',
        },
        {
          index: '04',
          layer: 'Ground Test Diagnostics',
          modules: 'Serial console, log readout',
          responsibility: 'Placeholder — document bench checkout and environmental test logging.',
        },
      ],
    },
    communicationInterfaces: [
      {
        protocol: 'I2C / SPI',
        connectedNodes: 'Avionics MCU ↔ Onboard Sensor Suite',
        direction: 'Master / Slave',
        purpose: 'Placeholder — specify exact sensor bus assignments.',
      },
      {
        protocol: 'UART',
        connectedNodes: 'Avionics MCU ↔ Debug / RF Module',
        direction: 'Bidirectional',
        purpose: 'Placeholder — specify serial link mapping and baud details once verified.',
      },
      {
        protocol: 'Telemetry Link (TBD)',
        connectedNodes: 'Prototype ↔ Ground Station',
        direction: 'TBD',
        purpose: 'Placeholder — specify actual RF/wireless protocol if integrated.',
      },
    ],
    systemDiagram: {
      caption:
        'Editable block topology for SHOONYA AVKASHA – Aerospace Engineering Prototype. Click any block to inspect its placeholder scope.',
      nodes: [
        { id: 'pwr', title: 'Compact Power', subtitle: 'Regulation & Protection', group: 'power', x: 30, y: 150, w: 150, h: 72, detail: 'Placeholder: Specify battery/power source and regulation stage.' },
        { id: 'sens', title: 'Sensor Suite', subtitle: 'Environment & Attitude', group: 'input', x: 230, y: 40, w: 165, h: 72, detail: 'Placeholder: List onboard aerospace prototype sensors and interface buses.' },
        { id: 'av', title: 'Avionics Core', subtitle: 'Embedded Processing', group: 'core', x: 230, y: 150, w: 165, h: 72, detail: 'Placeholder: Specify onboard controller board and core firmware responsibilities.' },
        { id: 'log', title: 'Onboard Logging', subtitle: 'Data Retention', group: 'validation', x: 230, y: 260, w: 165, h: 72, detail: 'Placeholder: Document local data storage or diagnostic dump procedure.' },
        { id: 'rf', title: 'Telemetry Link', subtitle: 'Comms Interface', group: 'comms', x: 455, y: 95, w: 165, h: 72, detail: 'Placeholder: Document RF/wireless transceiver and antenna integration.' },
        { id: 'gnd', title: 'Ground Station', subtitle: 'Checkout & Monitoring', group: 'output', x: 455, y: 215, w: 165, h: 72, detail: 'Placeholder: Document ground monitoring interface and checkout tools.' },
      ],
      edges: [
        { from: 'pwr', to: 'av', label: 'PWR' },
        { from: 'sens', to: 'av', label: 'SPI / I2C' },
        { from: 'av', to: 'log', label: 'STORE' },
        { from: 'av', to: 'rf', label: 'UART' },
        { from: 'rf', to: 'gnd', label: 'LINK' },
      ],
    },
    developmentChallenges: [
      {
        index: '01',
        challenge: 'Placeholder: Add real packaging, mass/space, power, or electronics challenges encountered on SHOONYA AVKASHA.',
        mitigation: 'Placeholder: Document the design iteration, PCB revision, or test verification applied.',
      },
      {
        index: '02',
        challenge: 'Placeholder: Add telemetry reliability, sensor integration, or environmental testing challenges.',
        mitigation: 'Placeholder: Record the verified engineering resolution.',
      },
    ],
    verifiedOutcomes: {
      statusLabel: 'Pending Verified Data',
      note:
        'No altitude, mass, endurance, or mission performance figures are fabricated here. Add verified prototype outcomes only after formal testing.',
      slots: [
        { index: '01', label: 'Prototype Assembly Status', value: 'TBD — verify actual milestone' },
        { index: '02', label: 'Ground Checkout Outcome', value: 'TBD — link verified checklist' },
        { index: '03', label: 'Verified Test Findings', value: 'TBD — enter verified data only' },
      ],
    },
  },
};
