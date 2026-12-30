export type Project = {
  title: string;
  tech: string;
  desc: string;
  status?: string;
  link?: string;
};

export const CV_URL = './Onodjaefe Wanogho Isaac CV.pdf';

export const rollingWords = ['production lines', 'ESP32 hardware', 'Flutter apps', 'Python tools', 'photo and video'];

export const navLinks = [
  ['#experience', 'Experience'],
  ['#projects', 'Projects'],
  ['#flex-media', 'Flex Media'],
  ['#skills', 'Skills'],
  ['#education', 'Education'],
  ['#contact', 'Contact'],
];

export const experience = [
  {
    role: 'SIWES Engineering Intern',
    org: 'J4 Automation',
    place: 'Coca-Cola bottling plant, Port Harcourt',
    points: [
      'Worked on the installation team alongside KHS engineers on KHS-manufactured bottling line equipment.',
      'Carried out servo motor control cable routing, panel terminations and safety accessory wiring.',
    ],
  },
  {
    role: 'Industrial and Automation Engineer',
    points: ['Worked on the palletizer and depalletizer on Line 7.'],
  },
  {
    role: 'Founder',
    org: 'Flex Media',
    place: '2023 – Present',
    points: ['Run a photography and videography brand covering events, portraits and client reels.'],
  },
];

export const projectGroups: { title: string; projects: Project[] }[] = [
  {
    title: 'Hardware',
    projects: [
      {
        title: 'RFID Access Gate',
        tech: 'ESP32, RC522, 12V maglock',
        status: 'Group project, in progress',
        desc: 'An ID-card scanner that controls a real door through a magnetic lock.',
      },
      {
        title: 'IoT Energy Meter',
        tech: 'ESP32, ACS712, ZMPT101B, I2C LCD',
        status: 'In progress',
        desc: 'A meter that measures both current and voltage instead of assuming a fixed supply voltage.',
      },
    ],
  },
  {
    title: 'Software',
    projects: [
      {
        title: 'SafeDoseNG',
        tech: 'Flutter, Riverpod, Hive',
        status: 'In development',
        desc: 'A Nigerian health and drug safety app with a drug interaction checker, NAFDAC drug verification, first aid guides and a QR-shareable health passport.',
      },
      {
        title: 'Claude–Blender Add-on',
        tech: 'Python, Anthropic API',
        desc: 'An add-on that connects Claude to Blender.',
      },
      {
        title: 'Voxel Builder',
        tech: 'Python, MediaPipe, OpenGL, PyGame',
        desc: 'A voxel building application.',
      },
    ],
  },
  {
    title: 'Web and mobile',
    projects: [
      {
        title: 'Food Runs',
        tech: 'Flutter, Firebase, Tailwind',
        desc: 'A food delivery app with a dark theme, real-time ordering and a Firebase backend.',
      },
      {
        title: 'Task Manager App',
        tech: 'Flutter, Firebase',
        desc: 'A cross-platform app for managing daily tasks and productivity.',
      },
      {
        title: 'Cake Website',
        tech: 'HTML, Tailwind, JavaScript',
        desc: 'A cake shop website with online ordering, a gallery and custom cake requests.',
        link: 'https://efewajo.github.io/Diajj-Cakes/index.html',
      },
      {
        title: 'Portfolio Website',
        tech: 'React, TypeScript, Vite',
        desc: 'This website.',
      },
    ],
  },
];

export const skillGroups: [string, string[]][] = [
  ['Automation and electrical', ['Servo motor control cabling', 'Panel terminations', 'Safety accessory wiring', 'Industrial equipment installation', 'Palletizer and depalletizer systems']],
  ['Embedded and electronics', ['ESP32', 'Current and voltage sensing', 'RFID', 'Relay control', 'I2C displays', 'Proteus']],
  ['Programming', ['Python', 'Dart (Flutter)', 'C++', 'ExtendScript/JSX']],
  ['Software and ML', ['Riverpod', 'Hive', 'scikit-learn', 'NumPy', 'MediaPipe', 'OpenGL']],
  ['Design and media', ['Blender', 'AutoCAD', 'DaVinci Resolve', 'Premiere Pro', 'After Effects']],
  ['Web and mobile', ['React', 'Flutter', 'Node.js', 'TypeScript', 'Android', 'HTML5', 'CSS3', 'MongoDB', 'Firebase', 'Tailwind CSS', 'Databases']],
];

export const coursework = [
  'Electric Circuit Theory',
  'Electromechanical Devices',
  'Design of Mechatronics & Robotics',
  'Introduction to AI',
  'Engineering Mathematics',
  'Engineering Statistics',
  'Strength of Materials',
  'Thermodynamics',
];
