import type {
  Certificate,
  CertificationItem,
  ContactItem,
  EducationItem,
  InvolvementItem,
  Milestone,
  NavSection,
  Project,
  Technology,
  TimelineCategory,
} from '@/types';

const TWO_PI = Math.PI * 2;

function angleAt(index: number, total: number, offset = 0): number {
  return (index / total) * TWO_PI + offset;
}

export const PROFILE = {
  brandName: 'Anirudh Rishi',
  monogram: 'ANIRUDH',
  heroTopRole: 'FULL-STACK & AI BUILDER',
  professionalTitle:
    'Computer Science & Engineering Student | Full-Stack Developer | AI & Software Developer',
  heroWelcome: 'WELCOME TO MY WORLD',
  heroBadge: 'ANIRUDH RISHI',
  heroHeadline: 'BUILDING DIGITAL EXPERIENCES THAT SOLVE REAL PROBLEMS.',
  heroDescription:
    'Computer Science and Engineering undergraduate passionate about full-stack development, software engineering, AI-powered applications, and building practical solutions through technology.',
  roles: [
    'CSE UNDERGRADUATE',
    'FULL-STACK DEVELOPER',
    'AI & SOFTWARE DEVELOPER',
  ] as const,
  location: 'Haldia, West Bengal, India',
  statement: 'BUILDING DIGITAL EXPERIENCES THAT SOLVE REAL PROBLEMS.',
  philosophy: ['FULL-STACK', 'ALGORITHMS', 'OPTIMIZATION', 'REAL IMPACT'] as const,
  projectsSubtitles: ['OPTIMIZATION', 'MULTILINGUAL', 'GAMIFICATION', 'REST APIS'] as const,
  portraits: {
    cutout: '/me/aryan-cutout.png',
    silhouette: '/me/aryan-silhouette.png',
    floatingBack: '/me/aryan-floating-back.png',
    floatingSide: '/me/aryan-floating-side.png',
    dragonSnake: '/me/dragon-snake.png',
    anirudh: '/assets/anirudh-portrait.png',
  },
  seo: {
    title: 'Anirudh Rishi | Full-Stack Developer & CSE Student',
    description:
      'Official portfolio of Anirudh Rishi — Computer Science and Engineering undergraduate, full-stack developer, and software enthusiast.',
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://anirudhrishi.dev',
  },
} as const;

export const ABOUT_CONTENT = {
  heading: 'ABOUT ME — THE BUILDER BEHIND THE CODE',
  paragraphs: [
    'I am Anirudh Rishi, a Computer Science and Engineering undergraduate at Haldia Institute of Technology.',
    'I enjoy developing web applications, solving real-world problems through software, and exploring modern technologies across frontend development, backend engineering, databases, and artificial intelligence.',
    'My experience includes building database-driven applications, integrating REST APIs, developing multilingual platforms, and implementing optimization-based scheduling systems.',
    'I continuously work on improving my technical skills through projects, hackathons, certifications, and collaborative development.',
  ] as const,
};

/**
 * Spatial chamber Y offsets inside the continuous 3D exhibition world.
 */
export const CHAMBER_Y = {
  hero: 0,
  universe: -28,
  timeline: -56,
  projects: -84,
  manifesto: -112,
  contact: -140,
} as const;

export const NAV_SECTIONS: NavSection[] = [
  { id: 'about', number: '02', label: 'About' },
  { id: 'universe', number: '03', label: 'Tech' },
  { id: 'timeline', number: '04', label: 'Timeline' },
  { id: 'projects', number: '05', label: 'Projects' },
  { id: 'contact', number: '06', label: 'Contact' },
];

export const ALL_SECTION_IDS = [
  'hero',
  'universe',
  'timeline',
  'projects',
  'about',
  'contact',
] as const;

/**
 * Chronological epochs matching the Giant Golden Clock sweep.
 */
export const TIMELINE_ARC_MARKERS = [
  'ACTIVE',
  '2025–29',
  'MAY 26',
  '2026',
  '2025',
  '2023',
] as const;

export const TIMELINE_FILTERS: { id: TimelineCategory; label: string }[] = [
  { id: 'ALL', label: 'ALL' },
  { id: 'EDUCATION', label: 'EDUCATION' },
  { id: 'CERTIFICATIONS', label: 'CERTIFICATIONS' },
  { id: 'HACKATHONS', label: 'HACKATHONS' },
  { id: 'LEADERSHIP', label: 'LEADERSHIP' },
  { id: 'INVOLVEMENT', label: 'INVOLVEMENT' },
];

/**
 * Seven verified projects in Anirudh Rishi's portfolio.
 */
export const PROJECTS: Project[] = [
  {
    id: 'vetogrid',
    indexLabel: '01',
    title: 'VetoGrid — Intelligent Campus Scheduling Platform',
    category: 'Optimization & AI',
    tagline: 'Google OR-Tools CP-SAT campus scheduling & venue management',
    description:
      'An intelligent campus scheduling and venue management platform that automates timetable generation using Google OR-Tools CP-SAT optimization.',
    status: 'Live Deployment',
    isMaintained: true,
    stack: ['Next.js', 'TypeScript', 'Python', 'Google OR-Tools'],
    features: [
      'Automated timetable generation',
      'Exam scheduling',
      'Venue booking management',
      'Dynamic rescheduling',
      'Constraint-based optimization',
    ],
    liveUrl: 'https://routinehub-five.vercel.app/',
    githubUrl: 'https://github.com/AnirudhJha982',
    accentColor: '#38BDF8',
    previewKind: 'vetogrid',
  },
  {
    id: 'mandi-marg',
    indexLabel: '02',
    title: 'Mandi Marg — Farmer Assistance Platform',
    category: 'Full-Stack Web Application',
    tagline: 'Multilingual digital services platform supporting 23 languages',
    description:
      'A multilingual web platform designed to provide digital services and useful information for farmers.',
    status: 'Live Deployment',
    isMaintained: true,
    stack: ['Next.js', 'TypeScript', 'MongoDB', 'Mongoose'],
    features: [
      'Support for 23 languages',
      'User authentication',
      'Database operations',
      'Multilingual user experience',
    ],
    liveUrl: 'https://mandi-marg.vercel.app/en',
    githubUrl: 'https://github.com/AnirudhJha982/Mandi-Marg',
    accentColor: '#7DD3FC',
    previewKind: 'mandi-marg',
  },
  {
    id: 'journix',
    indexLabel: '03',
    title: 'JOURNIX — Gamified Productivity Application',
    category: 'Full-Stack Web Application',
    tagline: 'XP progression and reward-driven task management platform',
    description:
      'A task management application designed to make productivity engaging through gamification and progress tracking.',
    status: 'Live Deployment',
    isMaintained: true,
    stack: ['Next.js', 'React', 'TypeScript', 'Prisma', 'SQLite'],
    features: [
      'Task management',
      'User authentication',
      'XP-based progression',
      'Reward systems',
      'Database integration',
    ],
    liveUrl: 'https://journix-iota.vercel.app/',
    githubUrl: 'https://github.com/AnirudhJha982/To-Do',
    accentColor: '#BAE6FD',
    previewKind: 'journix',
  },
  {
    id: 'railway-information-system',
    indexLabel: '04',
    title: 'Railway Information System',
    category: 'REST API & Backend',
    tagline: 'REST API-powered PNR status, train tracking & PDF tickets',
    description:
      'A web-based railway information platform integrating railway APIs to provide PNR status and train-related information.',
    status: 'Live Deployment',
    isMaintained: true,
    stack: ['Python', 'Flask', 'HTML', 'CSS', 'JavaScript'],
    features: [
      'PNR status retrieval',
      'Train information',
      'Ticket information viewing',
      'PDF download functionality',
      'REST API integration',
    ],
    liveUrl: 'https://railway-information-system-g5xl.onrender.com/',
    githubUrl: 'https://github.com/AnirudhJha982/Railway-Information-System',
    accentColor: '#3ECF8E',
    previewKind: 'railway-info',
  },
  {
    id: 'ipl-ai-akinator',
    indexLabel: '05',
    title: 'IPL AI Akinator',
    category: 'AI-Powered Web Application',
    tagline: 'Dynamic questioning & AI-powered IPL cricketer predictor',
    description:
      'An AI-powered IPL guessing game that intelligently predicts IPL cricketers through dynamic questioning, player attribute filtering and AI-generated interactions.',
    status: 'Live Project',
    isMaintained: true,
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Gemini API'],
    features: [
      'Dynamic attribute-based questioning',
      'Real-time player filtering logic',
      'Gemini API interactive responses',
      'Responsive dark-theme game interface',
    ],
    liveUrl: 'https://ipl-ai-akinator-5ayt.vercel.app/',
    githubUrl: 'https://github.com/AnirudhJha982/ipl-ai-akinator',
    accentColor: '#38BDF8',
    previewKind: 'ipl-ai-akinator',
  },
  {
    id: 'calculator',
    indexLabel: '06',
    title: 'Calculator',
    category: 'Web Application',
    tagline: 'Responsive browser calculator with clean interactive controls',
    description:
      'A responsive web-based calculator built to perform mathematical calculations through a simple and user-friendly interface.',
    status: 'Live Project',
    isMaintained: true,
    stack: ['HTML', 'CSS', 'JavaScript'],
    features: [
      'Core arithmetic operations',
      'Responsive grid button layout',
      'Clean and user-friendly interface',
      'Hosted live on GitHub Pages',
    ],
    liveUrl: 'https://anirudhjha982.github.io/Calculator/',
    githubUrl: 'https://github.com/AnirudhJha982/Calculator',
    accentColor: '#7DD3FC',
    previewKind: 'calculator',
  },
  {
    id: 'access-route',
    indexLabel: '07',
    title: 'AccessRoute — Accessibility-Aware Navigation',
    category: 'AI & Accessibility',
    attribution: 'Collaborative Project',
    tagline: 'Collaborative accessibility-aware navigation & route comparison',
    description:
      'An accessibility-focused navigation platform designed to help users discover safer and more accessible routes based on mobility requirements and accessibility needs. (Collaborative / contributed team project.)',
    status: 'Collaborative Project',
    isMaintained: true,
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Express', 'Leaflet', 'Gemini API'],
    features: [
      'Mobility profile selection',
      'Accessibility-aware route comparison',
      'Interactive map & barrier reporting',
      'AI vision barrier inspection',
      'Turn-by-turn navigation guidance',
    ],
    liveUrl: 'https://access-route-mocha.vercel.app/',
    githubUrl: 'https://github.com/codingharsh13-web/AccessRoute-',
    accentColor: '#3ECF8E',
    previewKind: 'access-route',
  },
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    id: 'hit-btech-cse',
    institution: 'Haldia Institute of Technology',
    period: '2025 – 2029',
    degree: 'Bachelor of Technology in Computer Science and Engineering',
    locationOrScore: 'Haldia, West Bengal',
  },
  {
    id: 'holy-mission-xii',
    institution: 'Holy Mission High School, Samastipur',
    period: '2025',
    degree: 'Class XII',
    locationOrScore: '72%',
  },
  {
    id: 'holy-mission-x',
    institution: 'Holy Mission High School, Samastipur',
    period: '2023',
    degree: 'Class X',
    locationOrScore: '90.6%',
  },
];

export const CERTIFICATIONS_LIST: CertificationItem[] = [
  {
    id: 'udemy-soft-skills',
    title: 'The 11 Essential Career Soft Skills — Udemy',
    issuer: 'Udemy',
    meta: 'Duration: 40 Hours · May 2026',
    verificationUrl:
      'https://www.udemy.com/certificate/UC-b5b45601-d522-46eb-8160-063d5a3b1a91/',
  },
  {
    id: 'techzephyr-4',
    title: 'Web Hackathon — Techzephyr 4.0',
    issuer: 'Techzephyr 4.0',
    meta: 'Certificate of Merit',
    verificationUrl: 'https://www.techzephyr.org/verify/TZ4-WEB-3CA60F1F',
  },
  {
    id: 'adobe-university-hackathon',
    title: 'Adobe University Hackathon — Adobe',
    issuer: 'Adobe · Unstop',
    verificationUrl:
      'https://unstop.com/certificate-preview/ab623a26-0072-4acb-890d-7afbe57d88e5',
  },
  {
    id: 'tata-imagination-2026',
    title: 'Tata Imagination Challenge 2026 — Tata Group',
    issuer: 'Tata Group · Unstop',
    verificationUrl:
      'https://unstop.com/certificate-preview/175a3e7f-9f76-4a5d-8f61-affad387d4ee',
  },
  {
    id: 'gdg-java-jumpstart',
    title: 'Java Jumpstart — GDG On Campus',
    issuer: 'GDG On Campus',
  },
  {
    id: 'gdg-app-dev-2',
    title: 'App Development 2.0 — GDG On Campus',
    issuer: 'GDG On Campus',
  },
  {
    id: 'dsch-git-init-4',
    title: 'GIT-INIT 4.0 — Data Science Club HIT',
    issuer: 'Data Science Club, Haldia Institute of Technology (DSCH)',
    meta: 'Certificate of Participation · Event: GIT-INIT 4.0 · Recipient: Anirudh Jha',
    recipient: 'Anirudh Jha',
    event: 'GIT-INIT 4.0',
    achievement: 'Certificate of Participation',
    verificationUrl: 'https://datascienceclubhit.site/verify-certification/Kmjgl',
  },
];

export const INVOLVEMENT_LIST: InvolvementItem[] = [
  {
    id: 'csi-hit',
    organization: 'Computer Society of India (CSI), HIT',
    role: 'Web Developer — Web Development Team',
    location: 'Haldia, West Bengal',
    bullets: [
      'Contributed to developing and maintaining web-based projects and applications.',
      'Collaborated with team members to build responsive interfaces and improve user experience.',
    ],
  },
  {
    id: 'eklavya-ngo',
    organization: 'Eklavya — NGO',
    role: 'Volunteer',
    location: 'Haldia, West Bengal',
    bullets: [
      'Assisted in teaching and mentoring students from underprivileged communities.',
      'Supported educational and social development initiatives.',
    ],
  },
  {
    id: 'ecell-iit-bombay',
    organization: 'Entrepreneurship Cell, IIT Bombay',
    role: 'Campus Ambassador — E-Cell, IIT Bombay',
    categoryLabel: 'Leadership / Campus Ambassador',
    bullets: [
      'Represented and promoted E-Cell IIT Bombay initiatives through campus outreach, communication and student engagement activities.',
    ],
  },
];

/**
 * Interactive timeline milestones organized in mandatory category sequence:
 * EDUCATION -> CERTIFICATIONS -> HACKATHONS -> LEADERSHIP -> INVOLVEMENT,
 * with reverse chronological ordering inside each category.
 */
export const MILESTONES: Milestone[] = [
  // 1. EDUCATION
  {
    id: 'hit-btech-cse',
    title: 'Haldia Institute of Technology',
    subtitle: 'B.Tech — Computer Science and Engineering',
    category: 'EDUCATION',
    dateLabel: '2025–2029',
    arcIndex: 1,
    locationOrIssuer: 'Undergraduate Student · Haldia, West Bengal',
    summary:
      'Current Status: Undergraduate Student · Pursuing B.Tech — Computer Science and Engineering (2025–2029).',
    highlights: [
      'Institution: Haldia Institute of Technology',
      'Degree: B.Tech — Computer Science and Engineering',
      'Duration: 2025–2029',
      'Current Status: Undergraduate Student',
    ],
  },
  {
    id: 'holy-mission-xii',
    title: 'Holy Mission High School, Samastipur',
    subtitle: 'Class XII — 72%',
    category: 'EDUCATION',
    dateLabel: '2025',
    arcIndex: 4,
    locationOrIssuer: 'Samastipur',
    summary: 'Completed Senior Secondary (Class XII) education in 2025 with 72%.',
    highlights: ['Year: 2025', 'Result: Class XII — 72%'],
  },
  {
    id: 'holy-mission-x',
    title: 'Holy Mission High School, Samastipur',
    subtitle: 'Class X — 90.6%',
    category: 'EDUCATION',
    dateLabel: '2023',
    arcIndex: 5,
    locationOrIssuer: 'Samastipur',
    summary: 'Completed Secondary (Class X) education in 2023 with 90.6%.',
    highlights: ['Year: 2023', 'Result: Class X — 90.6%'],
  },

  // 2. CERTIFICATIONS (newest -> oldest -> undated)
  {
    id: 'udemy-soft-skills',
    title: 'The 11 Essential Career Soft Skills — Udemy',
    subtitle: 'Duration: 40 Hours · May 2026',
    category: 'CERTIFICATIONS',
    dateLabel: 'May 2026',
    arcIndex: 2,
    locationOrIssuer: 'Udemy',
    summary:
      'Completed the 40-hour Udemy certification program covering essential career and professional communication skills.',
    highlights: ['Duration: 40 Hours', 'Completed May 2026 · Verified Udemy credential'],
    verificationId: 'UC-b5b45601-d522-46eb-8160-063d5a3b1a91',
    certificateUrl:
      'https://www.udemy.com/certificate/UC-b5b45601-d522-46eb-8160-063d5a3b1a91/',
    certificateLabel: 'Verify Udemy Certificate',
  },
  {
    id: 'gdg-java-jumpstart',
    title: 'Java Jumpstart — GDG On Campus',
    subtitle: 'Developer Workshop',
    category: 'CERTIFICATIONS',
    dateLabel: '2026',
    arcIndex: 3,
    locationOrIssuer: 'GDG On Campus',
    summary: 'Completed Java Jumpstart technical sessions organized by GDG On Campus.',
    highlights: ['Java fundamentals & object-oriented programming', 'GDG On Campus'],
  },
  {
    id: 'gdg-app-dev-2',
    title: 'App Development 2.0 — GDG On Campus',
    subtitle: 'Developer Workshop',
    category: 'CERTIFICATIONS',
    dateLabel: '2026',
    arcIndex: 3,
    locationOrIssuer: 'GDG On Campus',
    summary:
      'Completed App Development 2.0 technical sessions organized by GDG On Campus.',
    highlights: ['Modern application development practices', 'GDG On Campus'],
  },
  {
    id: 'dsch-git-init-4',
    title: 'GIT-INIT 4.0 — Data Science Club HIT',
    subtitle: 'Certificate of Participation',
    category: 'CERTIFICATIONS',
    dateLabel: 'Undated',
    arcIndex: 3,
    locationOrIssuer: 'Data Science Club, Haldia Institute of Technology (DSCH)',
    summary:
      'Certificate of Participation issued to Anirudh Jha for participating in GIT-INIT 4.0 organized by Data Science Club, Haldia Institute of Technology (DSCH).',
    highlights: [
      'Achievement: Certificate of Participation',
      'Event: GIT-INIT 4.0',
      'Recipient: Anirudh Jha',
      'Organization: Data Science Club, Haldia Institute of Technology (DSCH)',
    ],
    verificationId: 'Kmjgl',
    certificateUrl: 'https://datascienceclubhit.site/verify-certification/Kmjgl',
    certificateLabel: 'Verify Certificate',
  },

  // 3. HACKATHONS (newest -> oldest)
  {
    id: 'sih-2026',
    title: 'Smart India Hackathon (SIH) 2026',
    subtitle: 'College-Level Qualified',
    category: 'HACKATHONS',
    dateLabel: '2026',
    arcIndex: 3,
    locationOrIssuer: 'Smart India Hackathon — Ministry of Education, Government of India',
    summary:
      'Qualified for the college-level round of Smart India Hackathon 2026 after presenting our project during the internal institutional selection process.',
    highlights: [
      'Achievement: College-Level Qualified',
      'Year: 2026',
      'Organization: Smart India Hackathon — Ministry of Education, Government of India',
      'Qualified for the college-level round after presenting our project during the internal institutional selection process.',
    ],
  },
  {
    id: 'techzephyr-4',
    title: 'Web Hackathon — Techzephyr 4.0',
    subtitle: 'Certificate of Merit',
    category: 'HACKATHONS',
    dateLabel: '2026',
    arcIndex: 3,
    locationOrIssuer: 'Techzephyr 4.0',
    summary: 'Awarded Certificate of Merit at the Techzephyr 4.0 Web Hackathon.',
    highlights: [
      'Achievement: Certificate of Merit',
      'Verified digital credential at techzephyr.org',
    ],
    verificationId: 'TZ4-WEB-3CA60F1F',
    certificateUrl: 'https://www.techzephyr.org/verify/TZ4-WEB-3CA60F1F',
    certificateLabel: 'Verify Certificate',
  },
  {
    id: 'adobe-university-hackathon',
    title: 'Adobe University Hackathon — Adobe',
    subtitle: 'Verified Hackathon Credential',
    category: 'HACKATHONS',
    dateLabel: '2026',
    arcIndex: 3,
    locationOrIssuer: 'Adobe · Unstop',
    summary:
      'Participated in the Adobe University Hackathon with verified Unstop credential.',
    highlights: ['Adobe University Hackathon', 'Verified certificate on Unstop'],
    certificateUrl:
      'https://unstop.com/certificate-preview/ab623a26-0072-4acb-890d-7afbe57d88e5',
    certificateLabel: 'Verify Unstop Certificate',
  },
  {
    id: 'tata-imagination-2026',
    title: 'Tata Imagination Challenge 2026 — Tata Group',
    subtitle: 'Verified Challenge Credential',
    category: 'HACKATHONS',
    dateLabel: '2026',
    arcIndex: 3,
    locationOrIssuer: 'Tata Group · Unstop',
    summary:
      'Participated in Tata Imagination Challenge 2026 hosted by Tata Group on Unstop.',
    highlights: ['Tata Group Innovation Challenge', 'Verified certificate on Unstop'],
    certificateUrl:
      'https://unstop.com/certificate-preview/175a3e7f-9f76-4a5d-8f61-affad387d4ee',
    certificateLabel: 'Verify Unstop Certificate',
  },

  // 4. LEADERSHIP (active/newest -> undated)
  {
    id: 'csi-hit',
    title: 'Computer Society of India (CSI), HIT',
    subtitle: 'Web Developer — Web Development Team',
    category: 'LEADERSHIP',
    dateLabel: 'Active',
    arcIndex: 0,
    locationOrIssuer: 'Haldia, West Bengal',
    summary:
      'Contributing as a Web Developer on the CSI HIT Web Development Team to build responsive web projects and interfaces.',
    highlights: [
      'Contributed to developing and maintaining web-based projects and applications.',
      'Collaborated with team members to build responsive interfaces and improve user experience.',
    ],
  },
  {
    id: 'ecell-iit-bombay',
    title: 'Campus Ambassador — E-Cell, IIT Bombay',
    subtitle: 'Leadership / Campus Ambassador',
    category: 'LEADERSHIP',
    dateLabel: 'Undated',
    arcIndex: 0,
    locationOrIssuer: 'Entrepreneurship Cell, IIT Bombay',
    summary:
      'Represented and promoted E-Cell IIT Bombay initiatives through campus outreach, communication and student engagement activities.',
    highlights: [
      'Organization: Entrepreneurship Cell, IIT Bombay',
      'Represented and promoted E-Cell IIT Bombay initiatives through campus outreach, communication and student engagement activities.',
    ],
  },

  // 5. INVOLVEMENT (active/newest -> oldest)
  {
    id: 'eklavya-ngo',
    title: 'Eklavya — NGO',
    subtitle: 'Volunteer',
    category: 'INVOLVEMENT',
    dateLabel: 'Active',
    arcIndex: 0,
    locationOrIssuer: 'Haldia, West Bengal',
    summary:
      'Volunteering with Eklavya NGO in Haldia to teach and mentor students from underprivileged communities.',
    highlights: [
      'Assisted in teaching and mentoring students from underprivileged communities.',
      'Supported educational and social development initiatives.',
    ],
  },
];

/**
 * Verified certificates derived from MILESTONES.
 */
export const CERTIFICATES: Certificate[] = MILESTONES.filter(
  (m): m is Milestone & { certificateUrl: string } => Boolean(m.certificateUrl)
).map((m) => ({
  id: m.id,
  label: m.certificateLabel ?? m.title,
  url: m.certificateUrl,
  verificationId: m.verificationId,
  issuer: m.locationOrIssuer,
}));

/**
 * Supported skills organized strictly across the 6 resume categories.
 */
export const TECHNOLOGIES: Technology[] = [
  // PROGRAMMING LANGUAGES (6)
  {
    id: 'c-lang',
    name: 'C',
    category: 'PROGRAMMING LANGUAGES',
    logoPath: 'badge:C',
    brandColor: '#7DD3FC',
    glowColor: '#38BDF8',
    description:
      'Foundational systems language used for memory-aware problem solving and core computer science algorithms.',
    technicalContext:
      'Practiced across B.Tech CSE coursework, data structures, and algorithmic problem solving.',
    verifiedProjects: ['Data Structures & Algorithms', 'B.Tech CSE Foundations'],
    orbitLayer: 0,
    orbitAngle: angleAt(0, 9, 0.1),
  },
  {
    id: 'python',
    name: 'Python',
    category: 'PROGRAMMING LANGUAGES',
    logoPath: '/logos/python.svg',
    brandColor: '#BAE6FD',
    glowColor: '#7DD3FC',
    description:
      'Versatile backend and optimization programming language used across Flask services and OR-Tools solvers.',
    technicalContext:
      'Powers constraint-based timetable optimization in VetoGrid and RESTful backend logic in Railway Information System.',
    verifiedProjects: ['VetoGrid', 'Railway Information System'],
    orbitLayer: 0,
    orbitAngle: angleAt(1, 9, 0.1),
  },
  {
    id: 'java',
    name: 'Java',
    category: 'PROGRAMMING LANGUAGES',
    logoPath: 'badge:JAVA',
    brandColor: '#38BDF8',
    glowColor: '#7DD3FC',
    description:
      'Object-oriented language applied in structured programming and data structures.',
    technicalContext:
      'Reinforced through Java Jumpstart — GDG On Campus and core OOP practice.',
    verifiedProjects: ['Java Jumpstart — GDG On Campus', 'Core OOP & DSA'],
    orbitLayer: 1,
    orbitAngle: angleAt(0, 10, 0.35),
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'PROGRAMMING LANGUAGES',
    logoPath: 'badge:JS',
    brandColor: '#FDE047',
    glowColor: '#38BDF8',
    description:
      'Core web programming language powering interactive client logic and asynchronous API requests.',
    technicalContext:
      'Used across frontend web development, Flask client scripts, and Node.js backend workflows.',
    verifiedProjects: ['Railway Information System', 'CSI HIT Web Team'],
    orbitLayer: 1,
    orbitAngle: angleAt(1, 10, 0.35),
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'PROGRAMMING LANGUAGES',
    logoPath: '/logos/typescript.svg',
    brandColor: '#3178C6',
    glowColor: '#38BDF8',
    description:
      'Statically typed superset of JavaScript ensuring reliable data models, API contracts, and UI components.',
    technicalContext:
      'Core language across Next.js App Router applications, Prisma schemas, and Mongoose workflows.',
    verifiedProjects: ['VetoGrid', 'Mandi Marg', 'JOURNIX'],
    orbitLayer: 0,
    orbitAngle: angleAt(2, 9, 0.1),
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'PROGRAMMING LANGUAGES',
    logoPath: 'badge:SQL',
    brandColor: '#7DD3FC',
    glowColor: '#38BDF8',
    description:
      'Structured Query Language for designing, querying, and managing relational databases.',
    technicalContext:
      'Applied across relational database workflows with MySQL, PostgreSQL, and SQLite.',
    verifiedProjects: ['JOURNIX', 'Database Management'],
    orbitLayer: 2,
    orbitAngle: angleAt(0, 9, 0.6),
  },

  // FRONTEND (4)
  {
    id: 'html',
    name: 'HTML',
    category: 'FRONTEND',
    logoPath: 'badge:HTML',
    brandColor: '#FB923C',
    glowColor: '#38BDF8',
    description:
      'Semantic web markup language forming accessible document structure across web platforms.',
    technicalContext:
      'Used in server-rendered Flask templates and modern responsive web interfaces.',
    verifiedProjects: ['Railway Information System', 'CSI HIT Web Team'],
    orbitLayer: 2,
    orbitAngle: angleAt(1, 9, 0.6),
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'FRONTEND',
    logoPath: 'badge:CSS',
    brandColor: '#38BDF8',
    glowColor: '#7DD3FC',
    description:
      'Stylesheet language driving responsive layouts, typography, and polished user interfaces.',
    technicalContext:
      'Applied across multi-device layouts in web apps and CSI team contributions.',
    verifiedProjects: ['Railway Information System', 'CSI HIT Web Team'],
    orbitLayer: 2,
    orbitAngle: angleAt(2, 9, 0.6),
  },
  {
    id: 'react',
    name: 'React.js',
    category: 'FRONTEND',
    logoPath: '/logos/react.svg',
    brandColor: '#38BDF8',
    glowColor: '#38BDF8',
    description:
      'Component-driven UI library for building interactive state-managed web applications.',
    technicalContext:
      'Powers interactive task flows, gamified UI state, and modern React components.',
    verifiedProjects: ['JOURNIX', 'VetoGrid', 'Mandi Marg'],
    orbitLayer: 0,
    orbitAngle: angleAt(3, 9, 0.1),
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    category: 'FRONTEND',
    logoPath: '/logos/nextjs.svg',
    brandColor: '#F8FAFC',
    glowColor: '#38BDF8',
    description:
      'Full-stack React framework supporting App Router, API routes, multilingual routing, and production Vercel delivery.',
    technicalContext:
      'Backbone of VetoGrid, Mandi Marg (23 languages), and JOURNIX.',
    verifiedProjects: ['VetoGrid', 'Mandi Marg', 'JOURNIX'],
    orbitLayer: 0,
    orbitAngle: angleAt(4, 9, 0.1),
  },

  // BACKEND (4)
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'BACKEND',
    logoPath: '/logos/nodejs.svg',
    brandColor: '#539E43',
    glowColor: '#38BDF8',
    description:
      'Server-side JavaScript runtime for API handlers, authentication workflows, and backend services.',
    technicalContext:
      'Runs full-stack JavaScript/TypeScript servers, API routes, and database integrations.',
    verifiedProjects: ['Mandi Marg', 'JOURNIX', 'VetoGrid'],
    orbitLayer: 0,
    orbitAngle: angleAt(5, 9, 0.1),
  },
  {
    id: 'expressjs',
    name: 'Express.js',
    category: 'BACKEND',
    logoPath: 'badge:EX',
    brandColor: '#F8FAFC',
    glowColor: '#7DD3FC',
    description:
      'Minimal Node.js web framework for structuring RESTful routes, middleware, and API endpoints.',
    technicalContext:
      'Used to build modular server endpoints and HTTP request pipelines.',
    verifiedProjects: ['Backend API Services', 'REST APIs'],
    orbitLayer: 1,
    orbitAngle: angleAt(2, 10, 0.35),
  },
  {
    id: 'flask',
    name: 'Flask',
    category: 'BACKEND',
    logoPath: 'badge:FLK',
    brandColor: '#BAE6FD',
    glowColor: '#38BDF8',
    description:
      'Lightweight Python web framework for server-rendered templates, REST API integration, and PDF generation.',
    technicalContext:
      'Powers the Railway Information System backend for PNR status, train queries, and ticket PDFs.',
    verifiedProjects: ['Railway Information System'],
    orbitLayer: 1,
    orbitAngle: angleAt(3, 10, 0.35),
  },
  {
    id: 'rest-apis',
    name: 'REST APIs',
    category: 'BACKEND',
    logoPath: 'badge:API',
    brandColor: '#38BDF8',
    glowColor: '#BAE6FD',
    description:
      'RESTful API design and third-party API integration for reliable client-server data exchange.',
    technicalContext:
      'Applied to retrieve real-time railway/PNR data and connect Next.js frontends with database backends.',
    verifiedProjects: ['Railway Information System', 'Mandi Marg', 'VetoGrid'],
    orbitLayer: 1,
    orbitAngle: angleAt(4, 10, 0.35),
  },

  // DATABASES (5)
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'DATABASES',
    logoPath: 'badge:MDB',
    brandColor: '#3ECF8E',
    glowColor: '#3ECF8E',
    description:
      'Document-oriented NoSQL database paired with Mongoose for flexible schemas and authenticated user data.',
    technicalContext:
      'Stores user records, authentication details, and regional farmer workflows in Mandi Marg.',
    verifiedProjects: ['Mandi Marg'],
    orbitLayer: 0,
    orbitAngle: angleAt(6, 9, 0.1),
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'DATABASES',
    logoPath: 'badge:MSQL',
    brandColor: '#7DD3FC',
    glowColor: '#38BDF8',
    description:
      'Relational database management system for structured schemas and SQL querying.',
    technicalContext:
      'Used for relational modeling, joins, and database management fundamentals.',
    verifiedProjects: ['Database Management', 'SQL Workflows'],
    orbitLayer: 2,
    orbitAngle: angleAt(3, 9, 0.6),
  },
  {
    id: 'sqlite',
    name: 'SQLite',
    category: 'DATABASES',
    logoPath: 'badge:SQLT',
    brandColor: '#BAE6FD',
    glowColor: '#38BDF8',
    description:
      'Lightweight embedded relational database ideal for fast local-first persistence and Prisma workflows.',
    technicalContext:
      'Persists tasks, user authentication, XP progression, and rewards in JOURNIX.',
    verifiedProjects: ['JOURNIX'],
    orbitLayer: 1,
    orbitAngle: angleAt(5, 10, 0.35),
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    category: 'DATABASES',
    logoPath: 'badge:PG',
    brandColor: '#7DD3FC',
    glowColor: '#38BDF8',
    description:
      'Production-grade open-source relational database supporting strict schemas and transactional integrity.',
    technicalContext:
      'Used alongside SQL and Prisma for scalable relational data architectures.',
    verifiedProjects: ['Database Management', 'Full-Stack Web Apps'],
    orbitLayer: 2,
    orbitAngle: angleAt(4, 9, 0.6),
  },
  {
    id: 'prisma',
    name: 'Prisma',
    category: 'DATABASES',
    logoPath: 'badge:PRM',
    brandColor: '#F8FAFC',
    glowColor: '#7DD3FC',
    description:
      'Type-safe ORM simplifying schema modeling, migrations, and database queries in TypeScript apps.',
    technicalContext:
      'Connects Next.js API routes cleanly with SQLite in JOURNIX.',
    verifiedProjects: ['JOURNIX'],
    orbitLayer: 1,
    orbitAngle: angleAt(6, 10, 0.35),
  },

  // TOOLS & PLATFORMS (5)
  {
    id: 'vscode',
    name: 'VS Code',
    category: 'TOOLS & PLATFORMS',
    logoPath: 'badge:VSC',
    brandColor: '#38BDF8',
    glowColor: '#38BDF8',
    description:
      'Primary code editor for TypeScript, Python, debugging, and full-stack web development.',
    technicalContext:
      'Core development environment across academic, hackathon, and personal builds.',
    verifiedProjects: ['VetoGrid', 'Mandi Marg', 'JOURNIX', 'Railway Information System'],
    orbitLayer: 2,
    orbitAngle: angleAt(5, 9, 0.6),
  },
  {
    id: 'antigravity-ide',
    name: 'Antigravity IDE',
    category: 'TOOLS & PLATFORMS',
    logoPath: '/logos/google-antigravity.svg',
    brandColor: '#38BDF8',
    glowColor: '#7DD3FC',
    description:
      'Agentic AI development environment used for building, testing, and refining software systems.',
    technicalContext:
      'Used in modern full-stack iteration and rapid prototyping workflows.',
    verifiedProjects: ['Full-Stack Development', 'AI-Assisted Workflows'],
    orbitLayer: 0,
    orbitAngle: angleAt(7, 9, 0.1),
  },
  {
    id: 'git',
    name: 'Git',
    category: 'TOOLS & PLATFORMS',
    logoPath: 'badge:GIT',
    brandColor: '#FB923C',
    glowColor: '#38BDF8',
    description:
      'Distributed version control system for branching, collaboration, and clean commit histories.',
    technicalContext:
      'Used daily across personal builds, hackathon teams, and CSI web projects.',
    verifiedProjects: ['All Repositories', 'CSI HIT Web Team'],
    orbitLayer: 1,
    orbitAngle: angleAt(7, 10, 0.35),
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'TOOLS & PLATFORMS',
    logoPath: '/logos/github.svg',
    brandColor: '#F8FAFC',
    glowColor: '#38BDF8',
    needsLightTreatment: true,
    description:
      'Code hosting and collaboration platform storing public repositories and team contributions.',
    technicalContext:
      'Hosts repositories including Mandi-Marg, To-Do (JOURNIX), and Railway-Information-System.',
    verifiedProjects: ['Mandi Marg', 'JOURNIX', 'Railway Information System', 'VetoGrid'],
    orbitLayer: 0,
    orbitAngle: angleAt(8, 9, 0.1),
  },
  {
    id: 'vercel',
    name: 'Vercel',
    category: 'TOOLS & PLATFORMS',
    logoPath: '/logos/vercel.svg',
    brandColor: '#F8FAFC',
    glowColor: '#38BDF8',
    description:
      'Cloud deployment platform hosting Next.js production builds with instant global edge delivery.',
    technicalContext:
      'Hosts live deployments of VetoGrid, Mandi Marg, and JOURNIX.',
    verifiedProjects: ['VetoGrid', 'Mandi Marg', 'JOURNIX'],
    orbitLayer: 1,
    orbitAngle: angleAt(8, 10, 0.35),
  },

  // CORE CONCEPTS (4)
  {
    id: 'dsa',
    name: 'Data Structures and Algorithms',
    category: 'CORE CONCEPTS',
    logoPath: 'badge:DSA',
    brandColor: '#7DD3FC',
    glowColor: '#38BDF8',
    description:
      'Algorithmic thinking and data structure design for efficient problem solving and optimization.',
    technicalContext:
      'Applied in constraint modeling, scheduling optimization, and coding challenges.',
    verifiedProjects: ['VetoGrid', 'Competitive & Hackathon Problem Solving'],
    orbitLayer: 1,
    orbitAngle: angleAt(9, 10, 0.35),
  },
  {
    id: 'problem-solving',
    name: 'Problem Solving',
    category: 'CORE CONCEPTS',
    logoPath: 'badge:PS',
    brandColor: '#38BDF8',
    glowColor: '#BAE6FD',
    description:
      'Breaking down real-world operational bottlenecks into structured, maintainable software systems.',
    technicalContext:
      'Demonstrated across campus scheduling optimization, farmer assistance, and railway tracking.',
    verifiedProjects: ['VetoGrid', 'Mandi Marg', 'Techzephyr 4.0'],
    orbitLayer: 2,
    orbitAngle: angleAt(6, 9, 0.6),
  },
  {
    id: 'dbms',
    name: 'Database Management',
    category: 'CORE CONCEPTS',
    logoPath: 'badge:DBMS',
    brandColor: '#3ECF8E',
    glowColor: '#38BDF8',
    description:
      'Schema design, normalization, indexing, and reliable CRUD workflows across SQL and NoSQL stores.',
    technicalContext:
      'Practiced with MongoDB/Mongoose, Prisma/SQLite, MySQL, and PostgreSQL.',
    verifiedProjects: ['Mandi Marg', 'JOURNIX'],
    orbitLayer: 2,
    orbitAngle: angleAt(7, 9, 0.6),
  },
  {
    id: 'api-integration',
    name: 'API Integration',
    category: 'CORE CONCEPTS',
    logoPath: 'badge:INT',
    brandColor: '#BAE6FD',
    glowColor: '#38BDF8',
    description:
      'Connecting external REST endpoints and backend microservices securely into responsive web apps.',
    technicalContext:
      'Implemented in Railway Information System for live PNR and train status retrieval.',
    verifiedProjects: ['Railway Information System', 'Mandi Marg'],
    orbitLayer: 2,
    orbitAngle: angleAt(8, 9, 0.6),
  },
];

export const CONTACT_INFO = {
  phoneRaw: '+917856060773',
  phoneDisplay: '+91 7856060773',
  telHref: 'tel:+917856060773',
  email: 'jhaanirudh982@gmail.com',
  mailtoHref: 'mailto:jhaanirudh982@gmail.com',
  githubUrl: 'https://github.com/AnirudhJha982',
  githubHandle: 'github.com/AnirudhJha982',
  linkedinUrl: 'https://www.linkedin.com/in/anirudh-rishi/',
  linkedinHandle: 'linkedin.com/in/anirudh-rishi',
  location: 'Haldia, West Bengal, India',
} as const;

export const CONTACT_ITEMS: ContactItem[] = [
  {
    id: 'github',
    label: 'GITHUB',
    value: 'AnirudhJha982',
    displayValue: CONTACT_INFO.githubHandle,
    href: CONTACT_INFO.githubUrl,
    external: true,
    logoPath: '/logos/github.svg',
    accentColor: '#38BDF8',
  },
  {
    id: 'linkedin',
    label: 'LINKEDIN',
    value: 'anirudh-rishi',
    displayValue: CONTACT_INFO.linkedinHandle,
    href: CONTACT_INFO.linkedinUrl,
    external: true,
    logoPath: '/logos/linkedin.svg',
    accentColor: '#7DD3FC',
  },
  {
    id: 'phone',
    label: 'PHONE',
    value: CONTACT_INFO.phoneRaw,
    displayValue: CONTACT_INFO.phoneDisplay,
    href: CONTACT_INFO.telHref,
    copyValue: CONTACT_INFO.phoneDisplay,
    accentColor: '#BAE6FD',
  },
  {
    id: 'email',
    label: 'EMAIL',
    value: CONTACT_INFO.email,
    displayValue: CONTACT_INFO.email,
    href: CONTACT_INFO.mailtoHref,
    copyValue: CONTACT_INFO.email,
    accentColor: '#38BDF8',
  },
];
