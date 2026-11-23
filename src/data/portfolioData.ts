export interface PersonalInfo {
  name: string;
  role: string;
  title: string;
  location: string;
  phone: string;
  email: string;
  linkedin: string;
  github: string;
  bio: string;
  heroHeadline: {
    line1: string;
    line2: string;
  };
  heroSubheadline: string;
  careerObjective: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  duration: string;
  location: string;
  details: string[];
  status?: string;
}

export interface ExperienceItem {
  organization: string;
  role: string;
  period: string;
  type: "Technical Society" | "Volunteer Initiative" | "Hackathon Team";
  description: string;
  highlights: string[];
  skills: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  category: "Hackathon" | "Competition" | "Certification" | "Technical";
  organization: string;
  year: string;
  description: string;
  badgeText: string;
  verified: boolean;
  link?: string;
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: {
    name: string;
    level?: string;
    icon?: string;
  }[];
}

export interface JourneyMilestone {
  stage: number;
  title: string;
  subtitle: string;
  period: string;
  description: string;
  keyLearnings: string[];
  icon: string;
}

export const personalInfo: PersonalInfo = {
  name: "Anirudh Rishi",
  role: "Full-Stack Web Developer & SDE Intern Candidate",
  title: "Computer Science Undergraduate | Full-Stack Developer",
  location: "Haldia, West Bengal, India",
  phone: "7856060773",
  email: "jhaanirudh982@gmail.com",
  linkedin: "https://linkedin.com/in/anirudh-rishi",
  github: "https://github.com/AnirudhJha982",
  bio: "Computer Science student at Haldia Institute of Technology focused on architecting scalable full-stack web applications, constraint-based optimization systems, and practical digital solutions.",
  heroHeadline: {
    line1: "Building Digital Experiences.",
    line2: "Solving Real-World Problems.",
  },
  heroSubheadline:
    "I'm Anirudh Rishi, a Computer Science undergraduate and developer passionate about building scalable web applications, intelligent software solutions and meaningful digital products.",
  careerObjective:
    "Seeking Software Development Intern / Web Development Intern opportunities where I can apply my full-stack engineering skills, algorithmic problem-solving, and team collaboration experience to build high-impact production software.",
};

export const aboutContent = {
  narrative: [
    "I'm a Computer Science undergraduate at Haldia Institute of Technology with practical experience developing responsive web applications, API-driven platforms and software solutions.",
    "My development experience includes React, Next.js, TypeScript, Python and MongoDB. I enjoy solving practical engineering problems, exploring system design and transforming ideas into functional products.",
    "I've collaborated on hackathon projects, contributed to technical initiatives and worked on projects involving intelligent scheduling, agricultural technology and web application development.",
  ],
  highlights: [
    {
      id: "full-stack",
      title: "Full-Stack Development",
      description:
        "Building end-to-end applications with modern frontend frameworks (Next.js, React, TypeScript) and robust backends (Python, Flask, Next.js APIs, MongoDB, SQLite).",
      icon: "Code2",
      badge: "Core Engineering",
    },
    {
      id: "problem-solving",
      title: "Problem Solving",
      description:
        "Tackling complex algorithmic challenges, constraint satisfaction problems with Google OR-Tools CP-SAT, and structured data structures in C and Python.",
      icon: "Cpu",
      badge: "Algorithms & Optimization",
    },
    {
      id: "collaboration",
      title: "Hackathon & Team Collaboration",
      description:
        "Thriving in high-intensity hackathons (Smart India Hackathon, IIT Bhubaneswar Finals), delivering production-grade architectures within tight deadlines alongside multidisciplinary teams.",
      icon: "Users2",
      badge: "Proven Team Player",
    },
  ],
};

export const technicalSkills: SkillCategory[] = [
  {
    title: "Programming Languages",
    description: "Foundational and modern languages for systems and web",
    skills: [
      { name: "C", icon: "c" },
      { name: "Python", icon: "python" },
      { name: "JavaScript", icon: "javascript" },
      { name: "TypeScript", icon: "typescript" },
    ],
  },
  {
    title: "Frontend Development",
    description: "Component-driven, responsive and accessible user interfaces",
    skills: [
      { name: "React.js", icon: "react" },
      { name: "Next.js", icon: "nextjs" },
      { name: "HTML5", icon: "html5" },
      { name: "CSS3", icon: "css3" },
      { name: "Vite", icon: "vite" },
    ],
  },
  {
    title: "Backend Development",
    description: "API design, business logic and service architectures",
    skills: [
      { name: "Flask", icon: "flask" },
      { name: "Next.js API Routes", icon: "nextjs" },
      { name: "REST API Integration", icon: "api" },
    ],
  },
  {
    title: "Databases & ORMs",
    description: "Document and relational data modeling and querying",
    skills: [
      { name: "MongoDB", icon: "mongodb" },
      { name: "MongoDB Atlas", icon: "mongodb" },
      { name: "Mongoose", icon: "mongoose" },
      { name: "SQLAlchemy", icon: "python" },
      { name: "SQLite", icon: "sqlite" },
    ],
  },
  {
    title: "Tools & Technologies",
    description: "Developer tooling, solvers, deployment and mobile wrappers",
    skills: [
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "Vercel", icon: "vercel" },
      { name: "Capacitor", icon: "capacitor" },
      { name: "Google OR-Tools (CP-SAT)", icon: "google" },
    ],
  },
  {
    title: "Core Computer Science",
    description: "Engineering fundamentals for long-term technical excellence",
    skills: [
      { name: "Data Structures", icon: "binary" },
      { name: "Object-Oriented Programming", icon: "boxes" },
      { name: "DBMS", icon: "database" },
      { name: "Problem Solving", icon: "puzzle" },
    ],
  },
];

export const experienceTimeline: ExperienceItem[] = [
  {
    organization: "Computer Society of India — HIT Student Chapter",
    role: "Web Developer",
    period: "2025 – Present",
    type: "Technical Society",
    description:
      "Contributing to web development initiatives, technical events, and portal maintenance for the student chapter community.",
    highlights: [
      "Collaborate with the technical team to build and maintain web interfaces for student events and workshops.",
      "Promote modern web development standards and open-source practices across the student chapter.",
      "Assist in technical workshops introducing web technologies and version control to junior peers.",
    ],
    skills: ["React.js", "TypeScript", "Tailwind CSS", "Git", "Team Collaboration"],
  },
  {
    organization: "Hackathon Development & Team Collaborations",
    role: "Frontend Developer / Core Contributor",
    period: "2025 – Present",
    type: "Hackathon Team",
    description:
      "Core developer and contributor across high-pressure institutional and national hackathons, shipping full-stack prototypes.",
    highlights: [
      "Engineered the frontend and routine visualization for CampusOS AI / VetoGrid at the IIT Bhubaneswar final round challenge.",
      "Architected the 23-language multilingual interface for Kisan Portal (Mandi Marg), qualifying at the college SIH stage.",
      "Implemented automated quality classification dashboards and inspection workflows for AGRILENS at SIH college round.",
    ],
    skills: ["Next.js", "TypeScript", "Google OR-Tools", "MongoDB", "Mongoose", "UI/UX Design"],
  },
  {
    organization: "Eklavya Initiative",
    role: "Volunteer",
    period: "2025",
    type: "Volunteer Initiative",
    description:
      "Supported educational empowerment initiatives for underprivileged students from rural communities.",
    highlights: [
      "Conducted foundational computer literacy and STEM awareness sessions for rural schoolchildren.",
      "Mentored students in foundational math and logical reasoning through interactive activities.",
      "Contributed to community outreach planning and resource distribution drives.",
    ],
    skills: ["Community Mentorship", "Communication", "Leadership", "Social Impact"],
  },
];

export const achievements: AchievementItem[] = [
  {
    id: "sih-agrilens",
    title: "Smart India Hackathon (SIH) — College Round Qualifier",
    category: "Hackathon",
    organization: "Ministry of Education / AICTE & HIT",
    year: "2025",
    description:
      "Qualified the rigorous college-level selection round of Smart India Hackathon with project AGRILENS, an AI-powered onion quality grading and inspection platform.",
    badgeText: "SIH College Qualifier",
    verified: true,
  },
  {
    id: "sih-mandi-marg",
    title: "Smart India Hackathon (SIH) — College Round Qualifier",
    category: "Hackathon",
    organization: "Ministry of Education / AICTE & HIT",
    year: "2025",
    description:
      "Qualified the college-level selection round of Smart India Hackathon with Kisan Portal (Mandi Marg), architecting a digital procurement hub supporting 23 Indian languages.",
    badgeText: "SIH College Qualifier",
    verified: true,
  },
  {
    id: "iit-bbs-final",
    title: "IIT Bhubaneswar Final Round Development — CampusOS AI",
    category: "Competition",
    organization: "Chitkara & IIT Bhubaneswar Tournament Challenge",
    year: "2025",
    description:
      "Engineered the production timetable generation platform for the tournament challenge, reaching zero hard constraint violations with optimal soft penalty benchmarks.",
    badgeText: "Final Round Finalist",
    verified: true,
    link: "https://routinetable.vercel.app",
  },
  {
    id: "gcp-labs",
    title: "Google Cloud Computing & Engineering Badges",
    category: "Certification",
    organization: "Google Cloud Skills Boost",
    year: "2025",
    description:
      "Completed hands-on labs and skill tracks in cloud fundamentals, compute infrastructure, and modern deployment architectures.",
    badgeText: "Verified Skill Badge",
    verified: true,
  },
];

export const educationList: EducationItem[] = [
  {
    institution: "Haldia Institute of Technology",
    degree: "B.Tech in Computer Science & Engineering",
    duration: "2025 – 2029",
    location: "Haldia, West Bengal, India",
    status: "Currently Pursuing (Second Year)",
    details: [
      "Rigorous undergraduate curriculum in Computer Science & Engineering.",
      "Core coursework: Data Structures, Algorithms, Object-Oriented Programming, DBMS, Computer Networks, Operating Systems.",
      "Active participant in collegiate hackathons, developer events, and CSI student chapter projects.",
    ],
  },
  {
    institution: "Holy Mission High School",
    degree: "Senior Secondary (10+2) & Secondary Education",
    duration: "Completed",
    location: "Bihar, India",
    status: "Graduated",
    details: [
      "Completed Senior Secondary education with focus on Physics, Chemistry, and Mathematics (PCM).",
      "Built early analytical foundation, algorithmic interest, and academic discipline.",
    ],
  },
];

export const engineeringJourney: JourneyMilestone[] = [
  {
    stage: 1,
    title: "Core Programming Foundations",
    subtitle: "C, Python & Algorithmic Thinking",
    period: "Phase 1",
    description:
      "Mastered syntax and memory concepts through C and Python. Solved algorithmic problems focusing on arrays, pointers, recursion, and core computer science logic.",
    keyLearnings: ["Memory Management in C", "Control Structures", "Algorithmic Complexity", "Object-Oriented Concepts"],
    icon: "Terminal",
  },
  {
    stage: 2,
    title: "Web Fundamentals & Client-Side Craft",
    subtitle: "Modern HTML5, CSS3 & JavaScript",
    period: "Phase 2",
    description:
      "Transitioned from console programs to visual applications. Built responsive layouts, mastered the DOM, CSS Grid, Flexbox, and modern asynchronous JavaScript.",
    keyLearnings: ["Responsive UI Design", "Async / Await & Promises", "DOM Manipulation", "Modern ES6+"],
    icon: "Layout",
  },
  {
    stage: 3,
    title: "Component Architecture & Frameworks",
    subtitle: "React.js, Next.js & TypeScript",
    period: "Phase 3",
    description:
      "Embraced React's declarative paradigm and Next.js App Router. Enforced type safety across large codebases with TypeScript and styled with Tailwind CSS.",
    keyLearnings: ["Server & Client Components", "State Management & Hooks", "TypeScript Interfaces & Generics", "Component Reusability"],
    icon: "Code2",
  },
  {
    stage: 4,
    title: "Backend Architectures & Database Systems",
    subtitle: "Flask, Next.js APIs, MongoDB & SQLite",
    period: "Phase 4",
    description:
      "Engineered RESTful APIs, connected persistent data stores with MongoDB Atlas / Mongoose and SQLite / SQLAlchemy, and implemented secure validation.",
    keyLearnings: ["REST API Conventions", "Schema Design & Indexing", "Document vs Relational Databases", "Authentication & Middleware"],
    icon: "Database",
  },
  {
    stage: 5,
    title: "Hackathons & Real-World Engineering",
    subtitle: "Smart India Hackathon & IIT Bhubaneswar",
    period: "Phase 5",
    description:
      "Tested engineering capabilities in intense competitions. Built Kisan Portal (Mandi Marg) supporting 23 locales and AGRILENS for agricultural grading.",
    keyLearnings: ["Rapid Prototyping", "Cross-Functional Collaboration", "Constraint-Based Problem Solving", "SIH Qualification"],
    icon: "Trophy",
  },
  {
    stage: 6,
    title: "Constraint Optimization & Advanced Algorithms",
    subtitle: "CampusOS AI & Google OR-Tools CP-SAT",
    period: "Phase 6",
    description:
      "Tackled NP-hard timetabling constraints using Google OR-Tools CP-SAT solver, achieving zero hard violations and dynamic conflict resolution.",
    keyLearnings: ["Constraint Programming", "CP-SAT Solvers", "Mathematical Formulation", "Conflict Resolution Engines"],
    icon: "Cpu",
  },
  {
    stage: 7,
    title: "Production Deployment & Cloud Mindset",
    subtitle: "Vercel, Render, Docker & Git CI/CD",
    period: "Phase 7 (Current)",
    description:
      "Focusing on production readiness, Lighthouse performance optimization, clean documentation, and automated deployments for enterprise-grade software.",
    keyLearnings: ["Vercel Edge Optimization", "Docker Containerization", "Automated Workflows", "SDE Intern Readiness"],
    icon: "Rocket",
  },
];

