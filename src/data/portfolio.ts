import type { Project } from '../types';

export const profile = {
  name: 'Tushar Chand Gupta',
  email: 'tusharchandgupta15@gmail.com',
  github: 'https://github.com/tusharchandgupta',
  linkedin: 'https://www.linkedin.com/in/tusharchandgupta',
  resume: '/TusharChandGupta_Resume.pdf',
  city: 'Gorakhpur, India',
};

export const portfolio: Project[] = [
  {
    id: 'tcg-pcb',
    slug: 'custom-embedded-pcb-design',
    title: 'Custom Embedded PCB Design',
    category: 'PCB Design',
    description: 'I used KiCad to turn circuit schematics into routed PCB layouts for embedded applications.',
    image: '/assets/images/controller.webp',
    technologies: ['KiCad', 'Schematic capture', 'PCB layout'],
    specs: [
      { label: 'Boards designed', value: '3+' },
      { label: 'Design tool', value: 'KiCad' },
    ],
    features: [
      'I captured the circuit for each embedded application as a schematic in KiCad.',
      'I laid out the components and routed the connections on each board.',
    ],
    status: 'published',
  },
  {
    id: 'tcg-energy',
    slug: 'ai-smart-energy-management',
    title: 'Smart Energy Management & Fault Detection',
    category: 'Embedded & IoT',
    description: 'During my internship with Hitachi Energy India and NIT Warangal, I built an ESP32 system to monitor energy use across three phases.',
    image: '/assets/images/energy.webp',
    technologies: ['ESP32', 'ZMPT101B', 'ACS712', 'INA219', 'PZEM-004T'],
    specs: [
      { label: 'Controller', value: 'ESP32' },
      { label: 'Application', value: 'Three-phase monitoring' },
    ],
    features: [
      'I integrated ZMPT101B, ACS712, INA219 and PZEM-004T sensors with the ESP32.',
      'The system collects live measurements for load balancing and fault detection.',
    ],
    status: 'published',
  },
  {
    id: 'tcg-ev',
    slug: 'unified-smart-ev-charging',
    title: 'Unified Smart EV Charging System',
    category: 'Power Electronics',
    description: 'I linked RFID authentication to power control so an authorized card can start a charging session.',
    image: '/assets/images/charging.webp',
    technologies: ['RFID', 'EV charging', 'Power control'],
    specs: [
      { label: 'Authentication', value: 'RFID' },
      { label: 'Control', value: 'Charging session' },
    ],
    features: [
      'The controller checks an RFID credential before allowing a charging session.',
      'I automated power switching so the charger supplies power only during an active session.',
    ],
    status: 'published',
  },
  {
    id: 'tcg-balancer',
    slug: 'three-phase-load-balancer',
    title: 'Smart Energy Monitoring & Phase Balancing',
    category: 'Power Electronics',
    description: 'I combined AC measurements with relay control to redistribute loads automatically across three phases.',
    image: '/assets/images/balancing.webp',
    technologies: ['AC monitoring', 'Relays', 'Load balancing'],
    specs: [
      { label: 'Inputs', value: 'AC voltage and current' },
      { label: 'Switching', value: 'Relays' },
    ],
    features: [
      'The monitoring circuit measures voltage, current and energy consumption.',
      'The control logic uses those measurements to switch loads between phases.',
    ],
    status: 'published',
  },
  {
    id: 'tcg-crash',
    slug: 'accident-detection',
    title: 'Accident Detection System',
    category: 'Embedded & IoT',
    description: 'I built an automotive alert module that uses vibration and rotation to detect a possible crash.',
    image: '/assets/images/motion.webp',
    technologies: ['Gyroscope', 'Vibration sensor', 'Embedded sensing'],
    specs: [
      { label: 'Motion sensing', value: 'Gyroscope' },
      { label: 'Impact sensing', value: 'Vibration sensor' },
    ],
    features: [
      'I combined vibration readings from impacts with gyroscope data about changes in orientation.',
      'The module generates an alert when it detects a possible accident.',
    ],
    status: 'published',
  },
  {
    id: 'tcg-lock',
    slug: 'otp-door-lock',
    title: 'OTP-Based Door Lock',
    category: 'Embedded & IoT',
    description: 'I built a keypad lock that checks a one-time password before activating a solenoid.',
    image: '/assets/images/lock.webp',
    technologies: ['Matrix keypad', 'OTP', 'Solenoid', 'Relay'],
    specs: [
      { label: 'Input', value: 'Matrix keypad' },
      { label: 'Output', value: 'Solenoid lock' },
    ],
    features: [
      'The controller compares the code entered on the keypad with a dynamically generated one-time password.',
      'A valid code triggers a relay that operates the solenoid lock.',
    ],
    status: 'published',
  },
];
