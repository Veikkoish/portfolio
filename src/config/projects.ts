import type { Category } from './colors';

export interface OverviewSection {
  description: string;
  image?: string;
  imagePosition?: 'left' | 'right';
}

export interface GalleryImage {
  src: string;
  caption?: string;
  alt?: string;
}

export interface Project {
  title: string;
  description: string; // Short description for card
  image?: string;
  images?: string[]; // Card carousel (up to ~5 key photos)
  gallery?: GalleryImage[]; // Project page gallery with captions
  assembly?: GalleryImage[]; // Assembly-process carousel with captions
  category: Category[];
  skills: { name: string; category: Exclude<Category, 'all'> }[];
  projectType: 'Academic Group Project' | 'Personal Project' | 'Team Lead & Contributor' | 'Solo Contribution';
  year: number | string;
  inProgress?: boolean;
  video?: string;
  slug: string;
  overview?: OverviewSection[]; // Detailed overview sections for project page
}

function createSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

const BASE_URL = import.meta.env.BASE_URL;

// Helper function to handle public paths in both dev and production
export function publicPath(path: string): string {
  // In production, remove /public/ prefix since files are copied to root
  // In dev, keep /public/ prefix
  const isDev = import.meta.env.DEV;
  if (isDev) {
    return `${BASE_URL}/public/${path}`;
  }
  return `${BASE_URL}/${path}`;
}

export const projects: Project[] = [
  {
    title: 'Gen 2 Low Voltage System',
    slug: createSlug('Gen 2 Low Voltage System'),
    description: 'Architected and led the development of a new low-voltage electrical system for NYU Formula SAE: 5 custom PCBs, 17 sensors, 3 CAN buses, and LTE/GPS/LoRa telemetry.',
    image: publicPath('Gen 2/cover.webp'),
    images: [publicPath('Gen 2/cover.webp')],
    category: ['hardware', 'software'],
    projectType: 'Team Lead & Contributor',
    year: 2026,
    inProgress: true,
    skills: [
      { name: 'System Architecture', category: 'hardware' },
      { name: 'PCB Design', category: 'hardware' },
      { name: 'STM32', category: 'hardware' },
      { name: 'CAN', category: 'hardware' },
      { name: 'KiCad', category: 'hardware' },
      { name: 'Power Distribution', category: 'hardware' },
      { name: 'Analog Sensors', category: 'hardware' },
      { name: 'LTE', category: 'hardware' },
      { name: 'GPS', category: 'hardware' },
      { name: 'LoRa', category: 'hardware' },
      { name: 'Sensor Integration', category: 'hardware' },
      { name: 'Harness Design', category: 'hardware' },
      { name: 'Embedded C', category: 'software' },
      { name: 'STM32 HAL', category: 'software' },
      { name: 'CAN Bootloader', category: 'software' },
      { name: 'Firmware Architecture', category: 'software' },
      { name: 'RTOS', category: 'software' },
      { name: 'SD Logging', category: 'software' },
    ],
    overview: [
      {
        description: 'As Electrical Systems Director for NYU Formula SAE, I architected and led the development of the Gen 2 low-voltage system from scratch: five custom PCBs (vehicle ECU, telemetry/comms, dash, steering wheel, and Hydra core module), 17 sensors, three CAN buses, and LTE/GPS/LoRa telemetry. I also migrated the team from Altium to KiCad and GitHub with a shared component library and design guidelines.',
      },
    ],
  },
  {
    title: 'Comms PCB',
    slug: createSlug('Comms PCB'),
    description: 'Telemetry and communications board for NYU Formula SAE: LTE, GPS, and LoRa on an STM Core module for live CAN streaming and logging.',
    category: ['pcbs', 'hardware'],
    projectType: 'Solo Contribution',
    year: 2026,
    inProgress: true,
    skills: [
      { name: 'PCB Design', category: 'pcbs' },
      { name: 'LTE', category: 'pcbs' },
      { name: 'GPS', category: 'pcbs' },
      { name: 'LoRa', category: 'pcbs' },
      { name: 'RF Design', category: 'pcbs' },
      { name: 'STM Core Mezzanine', category: 'pcbs' },
      { name: 'KiCad', category: 'pcbs' },
    ],
    overview: [
      {
        description: 'Comms is the Gen 2 telemetry board: Quectel LTE, u-blox multi-constellation GPS, and LoRa, hosted on the shared STM Core mezzanine. It timestamps CAN frames and streams vehicle data off-car for the live telemetry stack. Photos and RF layout details coming soon.',
      },
    ],
  },
  {
    title: 'Pre-Charge PCB',
    slug: createSlug('Pre-Charge PCB'),
    description: 'High-voltage pre-charge and discharge board for the NYU Formula SAE accumulator, protecting the AIRs during HV energization.',
    category: ['pcbs', 'hardware'],
    projectType: 'Team Lead & Contributor',
    year: 2026,
    skills: [
      { name: 'PCB Design', category: 'pcbs' },
      { name: 'High Voltage', category: 'pcbs' },
      { name: 'Power Electronics', category: 'pcbs' },
      { name: 'KiCad', category: 'pcbs' },
      { name: 'FSAE EV Rules', category: 'pcbs' },
      { name: 'Schematic Review', category: 'pcbs' },
    ],
    overview: [
      {
        description: 'Co-designed and reviewed the high-voltage pre-charge and discharge PCB for NYU Formula SAE. The board protects the accumulator isolation relays (AIRs) by pre-charging the intermediate circuit before closing the main contactors, and includes related HV status indicator circuitry required by the FSAE EV rules. Photos and deeper board details coming soon.',
      },
    ],
  },
  {
    title: 'Proteus PCB',
    slug: createSlug('Proteus PCB'),
    description: 'Vehicle ECU for NYU Formula SAE Gen 2 LV: STM32G474-based central controller coordinating sensors, actuators, and CAN traffic across the car.',
    category: ['pcbs', 'hardware'],
    projectType: 'Team Lead & Contributor',
    year: 2026,
    skills: [
      { name: 'PCB Design', category: 'pcbs' },
      { name: 'STM32G474', category: 'pcbs' },
      { name: 'CAN / FDCAN', category: 'pcbs' },
      { name: 'KiCad', category: 'pcbs' },
      { name: 'Power Design', category: 'pcbs' },
      { name: 'Sensor Integration', category: 'pcbs' },
      { name: 'JLCPCB', category: 'pcbs' },
    ],
    overview: [
      {
        description: 'Proteus is the Gen 2 vehicle ECU for NYU Formula SAE — the main low-voltage controller on the car. Built around an STM32G474, it sits at the center of the sensor and actuator network and talks across the vehicle CAN buses. Photos and board walkthrough coming soon.',
      },
    ],
  },
  {
    title: 'STM Core PCB',
    slug: createSlug('STM Core PCB'),
    description: 'Reusable STM32G474 mezzanine core module used across NYU Formula SAE Gen 2 boards (Hydra / carrier pattern).',
    category: ['pcbs', 'hardware'],
    projectType: 'Solo Contribution',
    year: 2026,
    skills: [
      { name: 'PCB Design', category: 'pcbs' },
      { name: 'STM32G474', category: 'pcbs' },
      { name: 'Mezzanine Design', category: 'pcbs' },
      { name: 'KiCad', category: 'pcbs' },
      { name: 'DFM', category: 'pcbs' },
      { name: 'JLCPCB', category: 'pcbs' },
    ],
    overview: [
      {
        description: 'STM Core is a shared compute mezzanine for the Gen 2 LV architecture — an STM32G474 module that plugs into carrier boards (Comms, Dash, and related Hydra hosts) so MCU bring-up, bootloader, and pinout stay consistent across the car. Photos and pinout docs coming soon.',
      },
    ],
  },
  {
    title: 'Dev Test PCB',
    slug: createSlug('Dev Test PCB'),
    description: 'Bring-up and validation board for NYU Formula SAE Gen 2: fixture for testing STM Core modules and shared LV interfaces before vehicle integration.',
    image: publicPath('Dev Test/test-prints.webp'),
    images: [
      publicPath('Dev Test/test-prints.webp'),
      publicPath('Dev Test/dial-closeup.webp'),
      publicPath('Dev Test/can-firmware-test.webp'),
      publicPath('Dev Test/dash-ui-demo.webp'),
    ],
    gallery: [
      {
        src: publicPath('Dev Test/dial-closeup.webp'),
        alt: 'MJF dial faceplate on Dev Test PCB',
        caption: 'Close-up of the MJF-printed dial faceplate on Dev Test — recessed numerals with LED backlight through the selected position.',
      },
      {
        src: publicPath('Dev Test/test-prints.webp'),
        alt: 'Dev Test PCB with MJF and resin test prints',
        caption: 'Dial assembly test prints: MJF housings alongside a clear resin light-pipe insert, shown with the populated Dev Test board.',
      },
      {
        src: publicPath('Dev Test/can-firmware-test.webp'),
        alt: 'Two Dev Test boards connected for CAN testing',
        caption: 'Two Dev Test boards linked over CAN for firmware bring-up and communication testing.',
      },
      {
        src: publicPath('Dev Test/dash-ui-demo.webp'),
        alt: 'Dashboard display running early demo UI on Dev Test',
        caption: 'Dashboard display connected to Dev Test with early demo dash UI firmware running.',
      },
    ],
    category: ['pcbs', 'hardware', 'mechanical'],
    projectType: 'Solo Contribution',
    year: 2026,
    skills: [
      { name: 'PCB Design', category: 'pcbs' },
      { name: 'Test Fixture', category: 'pcbs' },
      { name: 'STM Core Mezzanine', category: 'pcbs' },
      { name: 'KiCad', category: 'pcbs' },
      { name: 'Bring-up', category: 'pcbs' },
      { name: 'CAN', category: 'hardware' },
      { name: 'Firmware', category: 'software' },
      { name: 'CAD', category: 'mechanical' },
      { name: 'MJF Printing', category: 'mechanical' },
      { name: 'Resin Printing', category: 'mechanical' },
    ],
    overview: [
      {
        description: 'Dev Test is the Gen 2 lab/bring-up board for exercising STM Core modules and shared LV interfaces on the bench before they go into vehicle carriers. Built to make firmware and hardware validation easy and repeatable — from CAN link testing between boards to driving an early dash UI demo, plus mechanical dial/light-pipe prototyping in MJF and resin.',
      },
    ],
  },
  {
    title: 'Dash PCB',
    slug: createSlug('Dash PCB'),
    description: 'Driver display and controls board for NYU Formula SAE Gen 2: 7-inch dash UI, status indicators, and STM Core mezzanine.',
    category: ['pcbs', 'hardware'],
    projectType: 'Team Lead & Contributor',
    year: 2026,
    skills: [
      { name: 'PCB Design', category: 'pcbs' },
      { name: 'Display Integration', category: 'pcbs' },
      { name: 'STM Core Mezzanine', category: 'pcbs' },
      { name: 'CAN Bus', category: 'pcbs' },
      { name: 'KiCad', category: 'pcbs' },
    ],
    overview: [
      {
        description: 'Dash is the Gen 2 cockpit interface board — Newhaven 7\" display, driver buttons including RTD, AMS/IMD status LEDs, and an STM Core mezzanine for the MCU. It sits on the vehicle CAN network with steering and powertrain. Photos coming soon.',
      },
    ],
  },
  {
    title: 'Steering Wheel PCB',
    slug: createSlug('Steering Wheel PCB'),
    description: 'Steering-wheel controls and electronics for NYU Formula SAE Gen 2, integrated into the custom wheel assembly.',
    category: ['pcbs', 'hardware'],
    projectType: 'Team Lead & Contributor',
    year: 2026,
    skills: [
      { name: 'PCB Design', category: 'pcbs' },
      { name: 'Human Interface', category: 'pcbs' },
      { name: 'CAN Bus', category: 'pcbs' },
      { name: 'KiCad', category: 'pcbs' },
      { name: 'Mechanical Integration', category: 'mechanical' },
    ],
    overview: [
      {
        description: 'Steering Wheel PCB carries the driver controls and electronics packaged into the Gen 2 wheel assembly, talking to Dash over the dedicated steering CAN. Photos and packaging details coming soon.',
      },
    ],
  },
  {
    title: 'Powertrain Control Unit',
    slug: createSlug('Powertrain Control Unit'),
    description: '2025 Formula SAE powertrain control unit — vehicle interface to the Cascadia inverter and related powertrain CAN.',
    image: publicPath('PCU/cover.webp'),
    images: [publicPath('PCU/cover.webp')],
    assembly: [
      {
        src: publicPath('PCU/assembly-01.webp'),
        alt: 'PCU Gen 1 after SMD reflow, before through-hole parts',
        caption: 'SMD population complete; Teensy headers and main connector still open.',
      },
      {
        src: publicPath('PCU/assembly-02.webp'),
        alt: 'PCU Gen 1 with Teensy socket installed',
        caption: 'Teensy socket installed ahead of MCU seating.',
      },
      {
        src: publicPath('PCU/assembly-03.webp'),
        alt: 'PCU Gen 1 with Teensy 4.1 mounted',
        caption: 'Teensy 4.1 mounted; main automotive connector not yet fitted.',
      },
      {
        src: publicPath('PCU/assembly-04.webp'),
        alt: 'PCU Gen 1 with Teensy and config jumpers installed',
        caption: 'Jumpers fitted; J8 still empty before final connector install.',
      },
      {
        src: publicPath('PCU/cover.webp'),
        alt: 'PCU Gen 1 with TE Ampseal automotive connector installed',
        caption: 'TE Ampseal automotive connector added — board ready for vehicle harness.',
      },
    ],
    gallery: [
      {
        src: publicPath('PCU/altium-all-layers.webp'),
        alt: 'PCU Gen 1 Altium layout with all layers visible',
        caption: 'Altium layout — all layers shown.',
      },
      {
        src: publicPath('PCU/altium-top-signal.webp'),
        alt: 'PCU Gen 1 top signal layer with ground pour',
        caption: 'Top layer (SIGNAL) with ground pour.',
      },
      {
        src: publicPath('PCU/altium-inner1-gnd.webp'),
        alt: 'PCU Gen 1 inner layer 1 ground plane',
        caption: 'Inner 1st (GND).',
      },
      {
        src: publicPath('PCU/altium-inner2-pwr.webp'),
        alt: 'PCU Gen 1 inner layer 2 power plane',
        caption: 'Inner 2nd (PWR).',
      },
      {
        src: publicPath('PCU/altium-bottom-signal.webp'),
        alt: 'PCU Gen 1 bottom signal layer with ground pour',
        caption: 'Bottom layer (SIGNAL) with ground pour.',
      },
    ],
    category: ['pcbs', 'hardware'],
    projectType: 'Academic Group Project',
    year: 2025,
    skills: [
      { name: 'PCB Design', category: 'pcbs' },
      { name: 'Powertrain Controls', category: 'pcbs' },
      { name: 'Analog Signal Filtering', category: 'pcbs' },
      { name: 'CAN Bus', category: 'pcbs' },
      { name: 'Inverter Interface', category: 'pcbs' },
      { name: 'Altium Designer', category: 'pcbs' },
    ],
    overview: [
      {
        description: 'Powertrain Control Unit (PCU) from the 2025 Formula SAE season — the board bridging vehicle LV controls to the Cascadia inverter and powertrain CAN. Built around a Teensy 4.1 with accel/brake input conditioning and a TE automotive connector for the vehicle harness. Successor architecture folds into Gen 2.',
        image: publicPath('PCU/cover.webp'),
        imagePosition: 'left',
      },
    ],
  },
  {
    title: 'Omniframe PCBs',
    slug: createSlug('Omniframe PCBs'),
    description: 'Five generations of Omniframe electronics: main logic board and daughterboard evolved from soldered modules to a production-oriented dual-board stack.',
    images: [
      publicPath('Omniframe/v4_board.webp'),
      publicPath('Omniframe/final_board_layout.webp'),
      publicPath('Omniframe/v4_allhw.webp'),
      publicPath('Omniframe/v2_hardware.webp'),
    ],
    category: ['pcbs', 'hardware'],
    projectType: 'Personal Project',
    year: '2023 - 2025',
    skills: [
      { name: 'PCB Design', category: 'pcbs' },
      { name: 'ESP32-S3', category: 'pcbs' },
      { name: 'Power Architecture', category: 'pcbs' },
      { name: 'E-Ink Driver', category: 'pcbs' },
      { name: 'Altium Designer', category: 'pcbs' },
      { name: 'KiCad', category: 'pcbs' },
      { name: 'DFM', category: 'pcbs' },
    ],
    overview: [
      {
        description: 'Omniframe’s electronics went through five generations — from early soldered modules on a resin fixture, through a second-gen custom PCB that dropped the display driver IC for direct low-level ESP driving, to V3/V4’s unified main logic board plus a button/USB-C daughterboard on a ribbon cable, refined for DFM and assembly. This page focuses on the boards themselves across those generations. More photos and per-revision notes coming soon.',
        image: publicPath('Omniframe/v4_board.webp'),
        imagePosition: 'left',
      },
    ],
  },
  {
    title: 'Daylight PCBs',
    slug: createSlug('Daylight PCBs'),
    description: 'Custom AR headset electronics: main logic board (STM32, display driver, IMU), PSU, connector board, and touchpad interface.',
    images: [
      publicPath('Daylight/Screen Shot 2023-01-30 at 10.27.12 PM.webp'),
      publicPath('Daylight/Screen Shot 2023-01-30 at 10.28.07 PM.webp'),
      publicPath('Daylight/Screen Shot 2023-01-30 at 10.42.24 PM.webp'),
      publicPath('Daylight/main_sch.webp'),
    ],
    category: ['pcbs', 'hardware'],
    projectType: 'Personal Project',
    year: 2023,
    skills: [
      { name: 'PCB Design', category: 'pcbs' },
      { name: 'STM32', category: 'pcbs' },
      { name: 'Display Driver IC', category: 'pcbs' },
      { name: 'Power Supply Design', category: 'pcbs' },
      { name: 'Capacitive Touch', category: 'pcbs' },
      { name: 'KiCad', category: 'pcbs' },
      { name: 'IMU', category: 'pcbs' },
    ],
    overview: [
      {
        description: 'Daylight’s electronics suite: a main logic board with STM32, LT7911D display driver, and 9-axis IMU; a multi-rail PSU; a USB-C / DisplayPort connector board; and a temple touchpad board — plus an earlier display bring-up board. This page focuses on those PCBs. More layout photos and notes coming soon.',
        image: publicPath('Daylight/main_sch.webp'),
        imagePosition: 'left',
      },
    ],
  },
  {
    title: 'Telemetry Dashboard',
    slug: createSlug('Telemetry Dashboard'),
    description: 'Live Formula SAE telemetry stack: LTE firmware streaming CAN over MQTT/TLS into an AWS backend and a real-time dashboard.',
    category: ['software', 'hardware'],
    projectType: 'Personal Project',
    year: 2026,
    inProgress: true,
    skills: [
      { name: 'AWS', category: 'software' },
      { name: 'MQTT / TLS', category: 'software' },
      { name: 'WebSockets', category: 'software' },
      { name: 'TimescaleDB', category: 'software' },
      { name: 'Three.js', category: 'software' },
      { name: 'LTE Firmware', category: 'hardware' },
      { name: 'CAN Bus', category: 'hardware' },
      { name: 'Embedded C', category: 'software' },
    ],
    overview: [
      {
        description: 'Architecture for a live Formula SAE telemetry system. The Comms PCB timestamps CAN frames and streams raw CAN, board logs, and sensor data over LTE (MQTT/TLS) to an AWS backend that decodes against a versioned DBC database, stores time-series data, and pushes live updates over WebSockets. The frontend is planned as a Three.js 3D car model with charts, fault views, and a GPS track map. Architecture is designed; the build is in progress.',
      },
    ],
  },
  {
    title: 'Omniframe',
    slug: createSlug('Omniframe'),
    description: 'Open-source e-ink IoT art frame with a novel solar charging system for up to infinite battery life. ',
    image: publicPath('Omniframe/overview.webp'),
    images: [
      publicPath('Omniframe/overview.webp'),
      publicPath('Omniframe/v4_assembly.webp'),
      publicPath('Omniframe/v4_corner.webp'),
      publicPath('Omniframe/frame.webp'),
    ],
    video: publicPath('Omniframe/omniframe.webm'),
    category: ['hardware', 'software', 'mechanical'],
    projectType: 'Personal Project',
    skills: [
      { name: 'Embedded Systems', category: 'hardware' },
      { name: 'PCB Design', category: 'hardware' },
      { name: 'ESP32-S3', category: 'hardware' },
      { name: 'E-Ink', category: 'hardware' },
      { name: 'Solar Cell Design', category: 'hardware' },
      { name: 'Power Delivery Design', category: 'hardware' },
      { name: 'IoT', category: 'hardware' },
      { name: 'Altium Designer', category: 'hardware' },
      { name: 'KiCad', category: 'hardware' },
      { name: 'Fusion 360', category: 'mechanical' },
      { name: 'Blender', category: 'mechanical' },
      { name: 'DFM', category: 'mechanical' },
      { name: 'DFA', category: 'mechanical' },
      { name: 'Injection Molding', category: 'mechanical' },
      { name: 'Resin Printing', category: 'mechanical' },
      { name: 'CNC', category: 'mechanical' },
      { name: 'Embedded C', category: 'software' },
      { name: 'ESP Wifi & BLE', category: 'software' },
      { name: 'Display Driver Development', category: 'software' },
      { name: 'Waveform Development', category: 'software' },
      { name: 'Image Processing', category: 'software' },
      { name: 'Pillow', category: 'software' },
      { name: 'AWS', category: 'software' },
      { name: 'Full Stack Development', category: 'software' }
    ],
    year: '2023 - 2025',
    overview: [
      {
        description: 'I started building this e-ink frame back when there were almost no such products in the market and no open-source designs available. E-ink uses very little power so I wanted to challenge myself by developing a solar charging system into the frame in a way that is invisible to the user. The power architecture is the most advanced one in the whole field, and it makes this one of the few energy-independent consumer electronics devices in the world. ',
        image: publicPath('Omniframe/overview.webp'),
        imagePosition: 'left',
      },
    ],
  },
  {
    title: 'RoboChess',
    slug: createSlug('RoboChess'),
    description: 'Voice-controlled chess board with robotic piece movement. A magnet moving inside the board make the pieces slide on the surface. \n\n Winner of RAD engineering showcase at NYU.',
    image: publicPath('RoboChess/RoboChess Render.webp'),
    images: [
      publicPath('RoboChess/RoboChess Render.webp'),
      publicPath('RoboChess/showcase.webp'),
      publicPath('RoboChess/front.webp'),
      publicPath('RoboChess/assembly.webp'),
      publicPath('RoboChess/Sensor_array.webp'),
    ],
    category: ['hardware', 'software', 'mechanical'],
    projectType: 'Academic Group Project',
    skills: [
      { name: 'Embedded Systems', category: 'hardware' },
      { name: 'Arduino Mega 2560', category: 'hardware' },
      { name: 'Sensor Matrix', category: 'hardware' },
      { name: 'Motor Controller', category: 'hardware' },
      { name: 'Stepper Motor', category: 'hardware' },
      { name: 'Bluetooth LE', category: 'software' },
      { name: 'Motion Control', category: 'software' },
      { name: 'C++', category: 'software' },
      { name: 'Gantry Design', category: 'mechanical' },
      { name: 'Robotics', category: 'mechanical' },
      { name: 'Timing Belts', category: 'mechanical' },
      { name: 'Blender', category: 'mechanical' },
      { name: 'Laser Cutting', category: 'mechanical' },
      { name: '3D Printing', category: 'mechanical' },
    ],
    year: 2022,
    overview: [
      {
        description: 'Built as a group project for a course at NYU. I was responsible for the hardware and mechanical design as well as assembly and the software integration.',
        image: publicPath('RoboChess/overview.webp'),
        imagePosition: 'left',
      },
    ],
  },
  {
    title: 'Memory Player',
    slug: createSlug('Memory Player'),
    description: 'Anniversary gift for my girlfriend: a tiny e-ink device that each day displays a new memory from the past year.',
    image: publicPath('Memory Player/cover.webp'),
    images: [
      publicPath('Memory Player/cover.webp'),
      publicPath('Memory Player/inhand.webp'),
      publicPath('Memory Player/final_angle.webp'),
      publicPath('Memory Player/size_comparison.webp'),
      publicPath('Memory Player/parts.webp'),
    ],
    category: ['hardware', 'software', 'mechanical'],
    projectType: 'Personal Project',
    skills: [
      { name: 'Embedded Systems', category: 'hardware' },
      { name: 'RP2040', category: 'hardware' },
      { name: 'E-Ink', category: 'hardware' },
      { name: 'CircuitPython', category: 'software' },
      { name: 'Image Processing', category: 'software' },
      { name: 'Pillow', category: 'software' },
      { name: 'Font Processing', category: 'software' },
      { name: 'Blender', category: 'mechanical' },
      { name: 'Fusion 360', category: 'mechanical' },
      { name: 'CNC', category: 'mechanical' },
      { name: 'Resin Printing', category: 'mechanical' },
    ],
    year: 2025,
    overview: [
      {
        description: 'I wanted to give my girlfriend a unique and lasting anniversary gift. I made this small device that displays mostly memories, but also inside jokes, quotes, song recommendations, etc. It updates automatically every day to match the day of the year.',
        image: publicPath('Memory Player/inhand.webp'),
        imagePosition: 'left',
      },
    ],
  },
  {
    title: 'Vitrail',
    slug: createSlug('Vitrail'),
    description: 'My first audio engineering project: a battery-powered 60W bluetooth speaker with a walnut enclosure and magnetically attached front grill with an abstract design.',
    image: publicPath('Vitrail/cover.webp'),
    images: [
      publicPath('Vitrail/cover.webp'),
      publicPath('Vitrail/1.webp'),
      publicPath('Vitrail/2.webp'),
      publicPath('Vitrail/3.webp'),
      publicPath('Vitrail/5.webp'),
    ],
    category: ['hardware', 'mechanical'],
    projectType: 'Personal Project',
    skills: [
      { name: 'System Integration', category: 'hardware' },
      { name: 'Power Management', category: 'hardware' },
      { name: 'USB PD', category: 'hardware' },
      { name: 'Audio System Design', category: 'hardware' },
      { name: 'Class-D Amplifier', category: 'hardware' },
      { name: 'Acoustics Engineering', category: 'mechanical' },
      { name: 'Industrial Design', category: 'mechanical' },
      { name: 'Blender', category: 'mechanical' },
      { name: 'Fusion 360', category: 'mechanical' },
      { name: 'CNC', category: 'mechanical' },
      { name: 'DFM', category: 'mechanical' },
    ],
    year: 2025,
  },
  // {
  //   title: 'Lampiron',
  //   slug: createSlug('Lampiron'),
  //   description: 'Arguably the most over-engineered table lamp ever. It dims by changing the number of windows that are lit up.',
  //   image: publicPath('Lampiron/placeholder.webp'),
  //   category: ['hardware', 'mechanical', 'software'],
  //   projectType: 'Personal Project',
  //   skills: [
  //     { name: 'Embedded Systems', category: 'hardware' },
  //     { name: 'PCB Design', category: 'hardware' },
  //     { name: 'ESP32-S2', category: 'hardware' },
  //     { name: 'SK6812', category: 'hardware' },
  //     { name: 'USB PD', category: 'hardware' },
  //     { name: 'Hall-Effect Sensor', category: 'hardware' },
  //     { name: 'Multi-PCB System', category: 'hardware' },
  //     { name: 'Blender', category: 'mechanical' },
  //     { name: 'Resin Printing', category: 'mechanical' },
  //     { name: 'DFM', category: 'mechanical' },
  //     { name: 'DFA', category: 'mechanical' },
  //     { name: 'Surface Finishing', category: 'mechanical' },
  //     { name: 'LED Control', category: 'software' },
  //     { name: 'Lighting Animation', category: 'software' },
  //   ],
  //   year: 2025,
  //   inProgress: true,
  //   overview: [
  //     {
  //       description: 'I love the Flatiron Building and wanted to create a lamp in its shape. The shell is resin-printed and surface-finished to look realistic. To enhance the realism, each window features a diffuser and a small LED. A microcontroller drives over 500 LEDs individually to create a dimming effect where the number of windows lit up changes.',
  //       image: publicPath('Lampiron/overview.webp'),
  //       imagePosition: 'left',
  //     },
  //   ],
  // },
  {
    title: 'Hey Mac',
    slug: createSlug('Hey Mac'),
    description: "Miniature iMac G4 personal assistant and desk clock powered by an old iPhone Xs and Claude API.",
    image: publicPath('Hey Mac/cad1.webp'),
    images: [
      publicPath('Hey Mac/cad1.webp'),
      publicPath('Hey Mac/cad2.webp'),
      publicPath('Hey Mac/cad3.webp'),
      publicPath('Hey Mac/cad4.webp'),
    ],
    video: publicPath('Hey Mac/cover.webm'),
    category: ['software', 'hardware'],
    projectType: 'Personal Project',
    skills: [
      { name: 'IOS App Development', category: 'software' },
      { name: 'Swift', category: 'software' },
      { name: 'Python', category: 'software' },
      { name: 'LLM Agents', category: 'software' },
      { name: 'API Integration', category: 'software' },
      { name: 'Speech-to-Text', category: 'software' },
      { name: 'Text-to-Speech', category: 'software' },
      { name: 'SVG Animations', category: 'software' },
      { name: 'Wireless Charging', category: 'hardware' },
      { name: 'Solidworks', category: 'mechanical' },
      { name: 'Blender', category: 'mechanical' },
      { name: 'Resin Printing', category: 'mechanical' },
      { name: 'Articulated Mount Design', category: 'mechanical' },
    ],
    year: 2025,
    inProgress: true,
    overview: [
      {
        description: "I had an old iPhone sitting in my drawer and wanted to give it new life. I'm making it into a fun AI character that lives inside a miniature iMac G4 enclosure.",
      },
    ],
  },
  {
    title: 'Verify',
    slug: createSlug('Verify'),
    description: "Chrome extension for fact-checking news articles.",
    image: publicPath('Verify/cover.webp'),
    images: [
      publicPath('Verify/cover.webp'),
      publicPath('Verify/overview.webp'),
      publicPath('Verify/claims.webp'),
      publicPath('Verify/details.webp'),
      publicPath('Verify/popup.webp'),
    ],
    category: ['software'],
    projectType: 'Academic Group Project',
    skills: [
      { name: 'JavaScript', category: 'software' },
      { name: 'React', category: 'software' },
      { name: 'Node.js', category: 'software' },
      { name: 'Chrome Extensions', category: 'software' },
      { name: 'Express', category: 'software' },
      { name: 'Google Gemini API', category: 'software' },
      { name: 'Google Fact Check API', category: 'software' },
      { name: 'Server-Sent Events (SSE)', category: 'software' },
      { name: 'Tailwind CSS', category: 'software' },
      { name: 'Chrome Scripting API', category: 'software' },
      { name: 'REST APIs', category: 'software' },
    ],
    year: 2025,
    inProgress: false,
    overview: [
      {
        description: 'Verify is a Chrome extension that helps users fact-check news articles in real-time. The extension uses Google\'s Gemini API to extract key claims from articles, then leverages built-in web search tools to find authoritative sources that verify or dispute those claims. By grounding fact-checking in external sources rather than relying on the LLM\'s internal reasoning, the system avoids hallucinations and provides more reliable verification results.',
        image: publicPath('Verify/overview.webp'),
        imagePosition: 'left',
      },
    ],
  },
  // {
  //   title: 'Sunwhisper',
  //   slug: createSlug('Sunwhisper'),
  //   description: 'A simulation platform for discovering non-silicon solar chemistries through multi-stage analysis of molecular databases. The system evaluates synthesizability and other metrics, runs particle simulations to predict performance, and tunes against experimental data.',
  //   image: publicPath('Sunwhisper/cover.webp'),
  //   category: ['software'],
  //   projectType: 'Personal Project',
  //   skills: [
  //     { name: 'Python', category: 'software' },
  //     { name: 'NumPy', category: 'software' },
  //     { name: 'LLM Agents', category: 'software' },
  //     { name: 'Vector Database', category: 'software' },
  //     { name: 'Data Pipeline', category: 'software' },
  //     { name: 'AWS S3', category: 'software' },
  //     { name: 'AWS EC2', category: 'software' },
  //     { name: 'AWS Lambda', category: 'software' },
  //     { name: 'AWS Bedrock', category: 'software' },
  //     { name: 'PubChem API', category: 'software' },
  //     { name: 'Quantum Chemistry', category: 'software' },
  //     { name: 'Molecular Simulation', category: 'software' },
  //     { name: 'Data Visualization', category: 'software' },
  //     { name: 'PostgreSQL', category: 'software' },
  //   ],
  //   year: 2025,
  //   inProgress: true,
  // },
  {
    title: 'Daylight',
    slug: createSlug('Daylight'),
    description: 'An experimental AR headset project exploring transparent waveguide optics for extended screen real estate.',
    image: publicPath('Daylight/Daylight Render.webp'),
    images: [
      publicPath('Daylight/Daylight Render.webp'),
      publicPath('Daylight/Layers Render.webp'),
      publicPath('Daylight/Render 1.webp'),
      publicPath('Daylight/Render 2.webp'),
      publicPath('Daylight/waveguide_dev2.webp'),
    ],
    category: ['hardware', 'mechanical'],
    projectType: 'Personal Project',
    skills: [
      { name: 'Embedded Systems', category: 'hardware' },
      { name: 'PCB Design', category: 'hardware' },
      { name: 'Micro OLED Displays', category: 'hardware' },
      { name: 'KiCad', category: 'hardware' },
      { name: 'STM32', category: 'hardware' },
      { name: 'Display Driver IC', category: 'hardware' },
      { name: 'IMU', category: 'hardware' },
      { name: 'Capacitive Touch', category: 'hardware' },
      { name: 'Optics Design', category: 'mechanical' },
      { name: 'Waveguide Development', category: 'mechanical' },
      { name: 'Blender', category: 'mechanical' },
      { name: 'Onshape', category: 'mechanical' },
    ],
    year: 2023,
    overview: [
      {
        description: 'An experimental AR headset project exploring transparent waveguide optics for extended screen real estate. The system features custom-designed PCBs including a main logic board with STM32 microcontroller, display driver IC, and 9-axis IMU for head tracking, along with a power supply unit, connector board, and touchpad interface. While the electronics and mechanical design progressed well, the waveguide optics proved too complex to develop independently, highlighting the challenges of optical system design.',
        image: publicPath('Daylight/Daylight Render.webp'),
        imagePosition: 'left',
      },
    ],
  },
  {
    title: 'Go-Kart V2',
    slug: createSlug('Go-Kart V2'),
    description: 'Improved version of a simpler kart I made in 2016. Built on a new chassis, and had a custom suspension system and improved steering.',
    image: publicPath('Go-Kart V2/Go kart V2 nobg.webp'),
    images: [
      publicPath('Go-Kart V2/Go kart V2 nobg.webp'),
      publicPath('Go-Kart V2/20190707_134948.webp'),
      publicPath('Go-Kart V2/20190707_134935.webp'),
      publicPath('Go-Kart V2/20190707_135023.webp'),
      publicPath('Go-Kart V2/20190707_135041.webp'),
    ],
    category: ['mechanical'],
    projectType: 'Personal Project',
    skills: [
      { name: 'Mechanical Design', category: 'mechanical' },
      { name: 'Metalwork', category: 'mechanical' },
      { name: 'Vehicle Dynamics', category: 'mechanical' },
      { name: 'CAD', category: 'mechanical' },
    ],
    year: 2018,
    overview: [
      {
        description: 'Building on the experience from my first go-kart, I designed and fabricated a second iteration with significant improvements. This version featured suspension, improved steering geometry, and a more robust frame design. \n\n There are few options in Finland for affordable go-kart parts, so most of the parts were custom-made or sourced from used mopeds and ATVs.',
        image: publicPath('Go-Kart V2/20190707_134948.webp'),
        imagePosition: 'left',
      },
    ],
  },
];

