export interface EducationItem {
  id: string;
  institution: string;
  program: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
  details?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  iconName: 'code' | 'globe' | 'network' | 'database' | 'wrench';
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'software' | 'hardware';
  domain?: string;
  role?: string;
  status?: string;
  technologies: string[];
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer?: string;
  note: string;
}

export const PROFILE = {
  name: 'D. Sanjay',
  shortName: 'Sanjay',
  college: 'V.S.B. Engineering College',
  department: 'Electronics and Communication Engineering',
  year: '2nd Year',
  semester: '3rd Semester',
  location: 'Karur, Tamil Nadu, India',
  careerGoal: 'Java Developer',
  dreamCompany: 'Zoho',
  tagline: 'Passionate About Building Software Solutions.',
  intro:
    "Hi, I'm Sanjay, an Electronics and Communication Engineering student passionate about software development, Java programming, and building practical software solutions.",
  typingRoles: ['Java Developer', 'Software Developer', 'Frontend Developer'],
  email: 'yaaitsanjay@gmail.com',
  githubUrl: 'https://github.com/sanjay19122007',
  linkedinUrl: 'https://www.linkedin.com/in/sanjay-91ab8636b',
  profileImage: '/src/assets/images/sanjay_profile.jpg',
  resumeUrl: '/assets/D_Sanjay_Resume.docx',
};

export const ABOUT_PARAGRAPHS = [
  'I am a second-year Electronics and Communication Engineering student at V.S.B. Engineering College.',
  'I am passionate about programming, Java development, problem-solving, and software engineering.',
  'I am continuously improving my technical knowledge through programming practice and practical projects.',
  'My goal is to become a professional Java Developer and contribute to building useful software solutions.',
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    id: 'vsbec',
    institution: 'V.S.B. Engineering College',
    program: 'B.E. Electronics and Communication Engineering',
    period: '2025 – Present',
    scoreLabel: 'CGPA',
    scoreValue: '7.14 / 10',
    details: '2nd Year · 3rd Semester · Karur, Tamil Nadu',
  },
  {
    id: 'class-12',
    institution: 'Rajendran Matric Hr. Sec. School',
    program: 'Class XII (Higher Secondary)',
    period: 'Class XII',
    scoreLabel: 'Percentage',
    scoreValue: '74%',
  },
  {
    id: 'class-10',
    institution: 'Sri Aanoor Vidhyalaya Matric Hr. Sec. School',
    program: 'Class X (Secondary School)',
    period: 'Class X',
    scoreLabel: 'Percentage',
    scoreValue: '88%',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    iconName: 'code',
    items: ['Java', 'C', 'Python'],
  },
  {
    id: 'web',
    title: 'Web Technologies',
    iconName: 'globe',
    items: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 'dsa',
    title: 'Data Structures & Algorithms',
    iconName: 'network',
    items: [
      'Arrays',
      'Strings',
      'Searching',
      'Sorting',
      'Linked Lists',
      'Stacks',
      'Queues',
      'Trees',
      'Graphs',
      'Recursion',
    ],
  },
  {
    id: 'database',
    title: 'Database',
    iconName: 'database',
    items: ['SQL', 'MongoDB'],
  },
  {
    id: 'tools',
    title: 'Development Tools',
    iconName: 'wrench',
    items: ['Visual Studio Code', 'Git', 'GitHub', 'Arduino IDE'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'drone-simulation',
    title: 'AI-Enabled Drone & Counter-Drone Threat Simulation Trainer',
    category: 'software',
    domain: 'Defence (MoD)',
    role: 'Frontend Developer',
    status: 'Currently In Progress',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    description:
      'Working on frontend development for an AI-enabled drone and counter-drone threat simulation training platform.',
    highlights: [
      'Domain: Defence (MoD)',
      'Role: Frontend Developer',
      'Built interactive training interface modules with HTML, CSS, and JavaScript',
      'Status: Currently In Progress',
    ],
    image: '/src/assets/images/project_drone_simulation_1796723721240.jpg',
    imageAlt: 'Airspace monitoring and counter-drone threat simulation interface visualization',
  },
  {
    id: 'employee-payroll',
    title: 'Employee Payroll Management System',
    category: 'software',
    domain: 'Software Application',
    role: 'Developer',
    technologies: ['Payroll Logic', 'Data Management'],
    description:
      'Developed a basic application to manage employee payroll-related information and calculations.',
    highlights: [
      'Structured employee payroll record handling',
      'Automated salary and deduction calculation workflows',
      'Focused on clarity, accuracy, and maintainable program structure',
    ],
    image: '/src/assets/images/project_payroll_system_1796723722136.jpg',
    imageAlt: 'Employee payroll management application interface preview',
  },
  {
    id: 'soil-irrigation',
    title: 'Soil Moisture Monitoring and Automatic Irrigation System',
    category: 'hardware',
    domain: 'Embedded Systems & IoT',
    role: 'Embedded Developer',
    technologies: ['ESP32', 'Soil Moisture Sensor', 'OLED & Relay Control'],
    description:
      'Built an ESP32-based system to monitor soil moisture and support automatic irrigation. Integrated a soil moisture sensor with a microcontroller and explored OLED/relay-based control.',
    highlights: [
      'Interfaced soil moisture sensor readings with an ESP32 microcontroller',
      'Designed automatic irrigation trigger logic to support efficient watering',
      'Explored OLED display output and relay-based pump actuation control',
    ],
    image: '/src/assets/images/project_iot_irrigation_1796723722520.jpg',
    imageAlt: 'ESP32 microcontroller connected to a soil moisture sensor and OLED display',
  },
];

export const INTERNSHIP = {
  company: 'Codomax Digital Solutions',
  domain: 'Full Stack Web Development',
  role: 'Full Stack Web Development Intern',
  summary:
    'Gained practical exposure to full stack web development workflows, responsive user interfaces, and collaborative software engineering practices.',
};

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cert-java',
    title: 'Java Programming',
    note: 'Core Java programming concepts and problem-solving fundamentals',
  },
  {
    id: 'cert-python',
    title: 'Python Programming',
    note: 'Python syntax, control structures, and algorithmic problem solving',
  },
  {
    id: 'cert-infosys',
    title: 'Infosys Springboard',
    issuer: 'Infosys Springboard',
    note: 'Certificate Coursework Completed',
  },
];

export const SOFT_SKILLS = [
  'Problem Solving',
  'Quick Learner',
  'Team Collaboration',
  'Communication',
  'Time Management',
];

export const LANGUAGES = [
  { name: 'Tamil', level: 'Native' },
  { name: 'English', level: 'Working Proficiency' },
];

export const PERSONAL_INTERESTS = [
  'Fitness and Gym',
  'Travelling',
  'Reading Books',
  'Exploring New Technologies',
];
