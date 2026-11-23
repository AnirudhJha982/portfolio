export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: "Full-Stack" | "Optimization & AI" | "Mobile & Web" | "Systems & API";
  description: string;
  detailedDescription: string;
  technologies: string[];
  problemSolved: string;
  keyFeatures: string[];
  individualContribution: string[];
  challengesAndDecisions: {
    challenge: string;
    decision: string;
    impact: string;
  }[];
  githubUrl: string;
  liveUrl?: string;
  featured: boolean;
  achievementBadge?: string;
  stats?: {
    label: string;
    value: string;
  }[];
  metricsSummary?: string;
  tags: string[];
  previewGradient: string;
}

export const featuredProjects: Project[] = [
  {
    id: "campusos-ai",
    title: "CampusOS AI",
    subtitle: "Intelligent Campus Scheduling & Dynamic Venue Allocation Platform",
    category: "Optimization & AI",
    description:
      "An intelligent campus management and academic timetabling engine engineered for high-constraint institutional scheduling with zero hard violations.",
    detailedDescription:
      "CampusOS AI (developed as VetoGrid for the Chitkara & IIT Bhubaneswar Tournament Challenge) is an automated academic timetabling and venue allocation platform. It models complex multi-dimensional constraints—including professor availability, room capacities, course dependencies, lab requirements, and student cohort overlaps—using Google OR-Tools CP-SAT constraint programming solver to output mathematically optimal, clash-free schedules in seconds.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Python",
      "SQLAlchemy",
      "SQLite",
      "Google OR-Tools (CP-SAT)",
      "Docker",
      "Tailwind CSS",
    ],
    problemSolved:
      "Manual academic scheduling in universities requires hundreds of human hours, frequently introduces room clashes, violates faculty constraints, and fails under sudden disruptions. CampusOS AI automates this NP-hard problem through constraint programming, cutting generation time from weeks to seconds while guaranteeing zero hard violations.",
    keyFeatures: [
      "Automated Timetable Generation with Google OR-Tools CP-SAT solver",
      "Constraint-based multi-tier optimization (hard & soft penalty minimization)",
      "Dynamic faculty availability and classroom capacity allocation",
      "Conflict-free examination and practical lab scheduling",
      "Real-time venue booking and emergency relocation management",
      "Interactive administrative dashboard with heatmaps and filterable grids",
      "Multi-role access for Administrators, Faculty, Students, and Venue Managers",
      "Disruption management engine to handle teacher absences with minimal schedule ripple",
    ],
    individualContribution: [
      "Designed and implemented the interactive Next.js timetable visualization grid with drag-and-drop clash indicators.",
      "Integrated Python CP-SAT backend solver endpoints with Next.js frontend via typed REST API calls.",
      "Engineered responsive administrative dashboards with role-based view modes (Admin, Faculty, Student, Venue).",
      "Co-developed soft penalty evaluation metrics achieving optimal benchmark score (339 soft penalty, 0 hard violations) at IIT Bhubaneswar tournament.",
    ],
    challengesAndDecisions: [
      {
        challenge: "Scheduling with hundreds of overlapping faculty and classroom constraints is an NP-hard combinatorial problem that quickly leads to state space explosion.",
        decision: "Formulated the problem mathematically using Google OR-Tools CP-SAT (Constraint Programming - Satisfiability) with Boolean indicators for time-room-slot assignments instead of naive backtracking.",
        impact: "Reduced solve time to under 15 seconds for an entire department while ensuring mathematical guarantee of zero hard clashes.",
      },
      {
        challenge: "Displaying a multi-year, multi-section schedule in the browser caused DOM bloat and scroll stuttering on lower-end devices.",
        decision: "Implemented virtualized weekly grid matrices with client-side memoization and filtering by department, faculty, and room.",
        impact: "Smooth 60fps rendering even with hundreds of concurrent slots and immediate responsive view switching.",
      },
    ],
    githubUrl: "https://github.com/AnirudhJha982/IITBBS-Final",
    liveUrl: "https://routinetable.vercel.app",
    featured: true,
    achievementBadge: "Final Round at IIT Bhubaneswar",
    stats: [
      { label: "Hard Violations", value: "0 (Guaranteed)" },
      { label: "Soft Penalty", value: "339 (Optimal)" },
      { label: "Generation Time", value: "< 15s" },
      { label: "Tournament Roles", value: "4 Authenticated" },
    ],
    metricsSummary: "Validated at IIT Bhubaneswar with 0 Hard Violations and 339 Soft Penalty",
    tags: ["Next.js", "TypeScript", "OR-Tools", "Python", "Algorithms", "AI Engine"],
    previewGradient: "from-blue-600/30 via-indigo-600/20 to-purple-800/30",
  },
  {
    id: "mandi-marg",
    title: "Kisan Portal — Mandi Marg",
    subtitle: "Smart Digital Procurement & Farmer Logistics Platform",
    category: "Full-Stack",
    description:
      "A digital agricultural procurement platform connecting farmers with procurement centers, enabling slot booking, live token queue tracking, and 23-language accessibility.",
    detailedDescription:
      "Mandi Marg is designed to bridge the gap between agricultural producers and government / cooperative procurement centres. It streamlines agricultural supply chain logistics by replacing chaotic physical queues with deterministic slot booking, digital tokens, live queue tracking, payment transparency, and an IVR-compatible structure for non-smartphone users.",
    technologies: [
      "Next.js",
      "TypeScript",
      "MongoDB Atlas",
      "Mongoose",
      "Tailwind CSS",
      "Lucide React",
    ],
    problemSolved:
      "Indian farmers face long transit delays, exploitation by intermediaries, lack of price transparency, language barriers, and unpredictable waiting days at mandis. Mandi Marg provides scheduled time-slot procurement, transparent pricing, and complete vernacular language accessibility.",
    keyFeatures: [
      "Comprehensive Farmer Procurement Workflows (Registration, Crop Selection, Centre Search)",
      "Native Multilingual Interface supporting 23 locales (English and 22 official Indian languages)",
      "Digital Token Generation with QR codes and SMS fallback",
      "Real-time Mandi Queue Tracking and slot availability monitor",
      "Direct Procurement and Payment Status tracking dashboard",
      "Farmer Grievance Redressal and feedback mechanism",
      "IVR system compatibility architecture for feature-phone accessibility",
      "Centre management dashboard for Mandi operators to verify arriving consignments",
    ],
    individualContribution: [
      "Spearheaded the 23-language localization architecture, implementing dynamic dictionary loaders for all 22 official Indian languages.",
      "Engineered responsive farmer onboarding flows and crop booking step-by-step form wizards.",
      "Designed the MongoDB database schemas for farmers, procurement centres, time slots, and tokens.",
      "Helped present and qualify the solution through the college-level Smart India Hackathon round.",
    ],
    challengesAndDecisions: [
      {
        challenge: "Supporting 23 Indian languages without degrading client-side bundle size and performance.",
        decision: "Implemented modular locale chunking and dynamic JSON message loading so that only the selected language's translations are loaded on demand.",
        impact: "Zero bundle penalty for unused languages and instant language switching without page reloads.",
      },
      {
        challenge: "Handling concurrent token bookings for the same time slot at high-volume procurement centres.",
        decision: "Employed atomic MongoDB findOneAndUpdate operations with capacity counter checks to prevent overbooking.",
        impact: "Guaranteed strict slot capacity compliance with zero double-booked tokens during peak harvest simulations.",
      },
    ],
    githubUrl: "https://github.com/AnirudhJha982/Mandi-Marg",
    liveUrl: "https://mandi-marg.vercel.app",
    featured: true,
    achievementBadge: "SIH College Round Qualifier",
    stats: [
      { label: "Supported Locales", value: "23 Languages" },
      { label: "Booking Workflow", value: "3 Steps" },
      { label: "Database", value: "MongoDB Atlas" },
      { label: "Accessibility", value: "Web + IVR Concept" },
    ],
    metricsSummary: "Qualified Smart India Hackathon College Level with 23 Locales Supported",
    tags: ["Next.js", "TypeScript", "MongoDB", "i18n", "SIH Qualifier", "Social Impact"],
    previewGradient: "from-emerald-600/30 via-teal-600/20 to-cyan-800/30",
  },
  {
    id: "agrilens",
    title: "AGRILENS",
    subtitle: "AI-Powered Onion Quality Assessment & Grading System",
    category: "Full-Stack",
    description:
      "An agricultural technology solution focused on digitizing onion quality inspection, automated defect detection, and standardized grading workflows.",
    detailedDescription:
      "AGRILENS revolutionizes agricultural post-harvest quality assessment by digitizing onion grading workflows. Built with Next.js 16, React 19, TypeScript, and MongoDB, it provides a centralized platform for procurement inspection stations, quality graders, and centre managers to conduct standardised inspections, record defect ratios, and generate auditable batch grading certificates.",
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "MongoDB",
      "Mongoose",
      "Tailwind CSS v4",
      "Lucide React",
      "Grading Engine Test Harness",
    ],
    problemSolved:
      "Manual onion quality grading is subjective, slow, prone to human error, and causes financial disputes between farmers and buyers. AGRILENS replaces manual subjectivity with standardized grading algorithms, automated defect tracking, and instant digital inspection reports.",
    keyFeatures: [
      "Centralized Quality Inspection Dashboard with real-time station metrics",
      "Standardized New Inspection Workflow with batch size, moisture, and defect inputs",
      "Automated Quality Grade Calculation (Grade A, B, C, Reject) based on defined tolerance thresholds",
      "Comprehensive Historical Inspection Logs and searchable batch archives",
      "Printable Inspection Reports and grading certificates for mandi transactions",
      "Procurement Centre Management and inspector accountability audit trail",
      "User role management for Inspectors, Quality Supervisors, and Centre Admins",
      "Dedicated test suite (`tests/grading-engine.test.ts`) validating grading logic against edge cases",
    ],
    individualContribution: [
      "Built the full-stack inspection workflow and real-time dashboard using Next.js 16 App Router and Tailwind CSS.",
      "Developed the grading evaluation logic and wrote automated unit tests in TypeScript to verify classification accuracy.",
      "Architected the MongoDB Mongoose schemas for inspection batches, quality scores, and centre registries.",
      "Contributed to pitch preparation and technical demonstration, qualifying through the SIH college round.",
    ],
    challengesAndDecisions: [
      {
        challenge: "Ensuring consistent grading outputs across differing batch sample sizes and conflicting defect attributes.",
        decision: "Formulated a deterministic, weighted scoring algorithm with threshold gates for critical defects (e.g., rot, sprouting) and covered it with comprehensive automated test suites.",
        impact: "Achieved 100% test coverage for grading calculations with reproducible classifications across all trials.",
      },
      {
        challenge: "Managing image uploads and inspection logs in remote rural procurement hubs with intermittent connectivity.",
        decision: "Implemented optimistic UI updates and robust error boundaries so inspection data could be completed without losing state.",
        impact: "Resilient inspector experience with fast response times and zero recorded session data loss.",
      },
    ],
    githubUrl: "https://github.com/AnirudhJha982/Techatron",
    liveUrl: "https://techatron-ruddy.vercel.app/",
    featured: true,
    achievementBadge: "SIH College Round Qualifier",
    stats: [
      { label: "Grading Tiers", value: "4 Classifications" },
      { label: "Framework", value: "Next.js 16 / React 19" },
      { label: "Test Harness", value: "Automated Suite" },
      { label: "Impact", value: "Mandi Quality Standard" },
    ],
    metricsSummary: "Standardized Agri Quality Grading with Automated Test Suite",
    tags: ["Next.js 16", "React 19", "TypeScript", "MongoDB", "Quality Inspection", "SIH Qualifier"],
    previewGradient: "from-amber-600/30 via-orange-600/20 to-red-800/30",
  },
  {
    id: "sudoku-master",
    title: "Sudoku Master",
    subtitle: "Progressive Cross-Platform Sudoku Engine & 200-Level Campaign",
    category: "Mobile & Web",
    description:
      "A progressive Sudoku application featuring intelligent puzzle verification, unique solution solvers, deterministic daily challenges, and Android packaging via Capacitor.",
    detailedDescription:
      "Sudoku Master is a mobile-first, high-performance logic puzzle application crafted with React, TypeScript, Vite, and Capacitor. Designed to demonstrate strong foundational data structure skills and cross-platform architecture, it includes a recursive backtracking puzzle generator that guarantees solution uniqueness, 5 distinct difficulty levels, a 200-level progressive campaign, and full offline PWA capabilities.",
    technologies: [
      "React.js",
      "TypeScript",
      "Vite",
      "Progressive Web App (PWA)",
      "Capacitor",
      "HTML5 Canvas / CSS3",
      "Local Persistence",
    ],
    problemSolved:
      "Many casual puzzle games suffer from ambiguous multi-solution puzzles, intrusive ads, heavy battery drain, and lack of offline reliability. Sudoku Master provides a lightweight, mathematically verified, pure offline experience packaged for both web and Android.",
    keyFeatures: [
      "Five Balanced Difficulty Levels: Beginner, Easy, Medium, Hard, Expert",
      "Recursive Backtracking Algorithm with Puzzle Uniqueness Verification",
      "Deterministic Daily Challenge generated from calendar date seed",
      "200-Level Progressive Campaign with ascending complexity and star ratings",
      "Smart Hint Engine highlighting logically deducible candidate cells without revealing entire answers",
      "Progressive Web App (PWA) with service workers for 100% offline gameplay",
      "Capacitor Mobile Packaging ready for native Android APK distribution",
      "Full Game State Persistence with undo/redo stack, pencil notes, and timer",
    ],
    individualContribution: [
      "Engineered the core Sudoku solver and generator algorithms in TypeScript using recursive backtracking with bitmasks.",
      "Configured Capacitor bridge to build and package native Android APKs from the single web codebase.",
      "Designed the responsive tactile numeric keypad and cell highlighting system for desktop keyboard and mobile touch.",
      "Implemented PWA service worker caching and offline IndexedDB game state synchronization.",
    ],
    challengesAndDecisions: [
      {
        challenge: "Generating valid Sudoku boards with exactly one unique solution in real-time without freezing the UI thread.",
        decision: "Implemented an optimized backtracking solver that counts solutions up to 2, terminating early if multiple solutions exist, combined with web worker background generation.",
        impact: "Guaranteed single-solution boards generated in under 120ms with silky smooth 60fps UI responsiveness.",
      },
      {
        challenge: "Providing a seamless native feel across both mobile screens and desktop browsers.",
        decision: "Used Capacitor plugins for native haptics on mobile, coupled with full keyboard arrow and number hotkeys for desktop power users.",
        impact: "Unified cross-platform UX with zero separate codebases for Web, PWA, and Android.",
      },
    ],
    githubUrl: "https://github.com/AnirudhJha982",
    liveUrl: "https://anirudhjha982.github.io/Calculator/",
    featured: true,
    achievementBadge: "PWA + Capacitor Android",
    stats: [
      { label: "Campaign Levels", value: "200 Stages" },
      { label: "Difficulty Tiers", value: "5 Levels" },
      { label: "Packaging", value: "PWA + Capacitor" },
      { label: "Verification", value: "Unique Solution Proof" },
    ],
    metricsSummary: "Cross-Platform Logic Engine with 200 Campaign Levels and PWA Offline Support",
    tags: ["React", "TypeScript", "Vite", "Capacitor", "PWA", "Algorithms"],
    previewGradient: "from-violet-600/30 via-purple-600/20 to-fuchsia-800/30",
  },
  {
    id: "railway-information-system",
    title: "Railway Information System",
    subtitle: "Real-Time Train Assistant & Ticket Documentation Engine",
    category: "Systems & API",
    description:
      "A railway information web application that retrieves live train status, PNR verification, fare inquiries, and generates printable PDF ticket documentation.",
    detailedDescription:
      "Railway Information System is a full-featured travel assistant built with Python, Flask, and RESTful API integrations (IRCTC RapidAPI). It empowers passengers to inspect live PNR statuses, check train schedules between stations, review coach seating availability, compare class fares, and export clean formatted PDF documentation of their journey details.",
    technologies: [
      "Python",
      "Flask",
      "REST APIs (IRCTC RapidAPI)",
      "HTML5",
      "CSS3",
      "JavaScript",
      "PDF Generation Engine",
      "Render Cloud",
    ],
    problemSolved:
      "Government railway portals often suffer from server timeouts, cluttered interfaces, and difficult ticket export options. This assistant offers a streamlined, fast-loading, mobile-friendly interface focused strictly on essential passenger inquiries and instant PDF ticket generation.",
    keyFeatures: [
      "Real-Time PNR Status Verification with passenger seat allocation breakdown",
      "Live Train Schedule & Route Inspection with station arrival/departure timestamps",
      "Train Search Between Stations with multi-class fare comparison",
      "Live Seat Availability and waiting list status tracking",
      "Automated PDF Ticket Information Generator for offline travel proof and printing",
      "Responsive, clean UI styled for quick queries on mobile devices",
      "Server-side error handling for third-party API rate limits and network latency",
    ],
    individualContribution: [
      "Developed the backend Flask routing, API caching layer, and data sanitization pipelines.",
      "Integrated rapid transit endpoints through IRCTC RapidAPI, mapping raw JSON responses into clean client views.",
      "Built client-side print and PDF formatting templates with responsive CSS.",
      "Configured automated deployment and environment configuration on Render cloud.",
    ],
    challengesAndDecisions: [
      {
        challenge: "Third-party railway API response schemas were deeply nested, inconsistent, and occasionally timed out.",
        decision: "Built a defensive parsing layer in Python with structured fallback models and server-side in-memory caching for frequent route inquiries.",
        impact: "Eliminated client-side crashes and reduced outbound API consumption by 40% on repeated queries.",
      },
      {
        challenge: "Generating clean printable tickets across different browser print dialogs.",
        decision: "Designed dedicated CSS `@media print` stylesheets and a server-side PDF generation utility.",
        impact: "Crisp, standard one-page printable boarding summaries matching official formatting guidelines.",
      },
    ],
    githubUrl: "https://github.com/AnirudhJha982/Railway-Information-System",
    liveUrl: "https://railway-information-system-g5xl.onrender.com",
    featured: true,
    achievementBadge: "Live Production on Render",
    stats: [
      { label: "Backend", value: "Python Flask" },
      { label: "API Provider", value: "IRCTC RapidAPI" },
      { label: "Export", value: "PDF & Print Engine" },
      { label: "Hosting", value: "Render Cloud" },
    ],
    metricsSummary: "Real-Time PNR, Schedule & Ticket Export Engine with Python Flask",
    tags: ["Python", "Flask", "REST APIs", "PDF Generation", "Render", "Web App"],
    previewGradient: "from-cyan-600/30 via-blue-600/20 to-sky-800/30",
  },
  {
    id: "ipl-ai-akinator",
    title: "IPL AI Akinator",
    subtitle: "AI-Powered Cricket Guessing Engine with Dynamic Decision Trees",
    category: "Optimization & AI",
    description:
      "An intelligent interactive guessing game that deduces IPL cricketers through adaptive dynamic questions, dataset filtering, and Gemini AI integration.",
    detailedDescription:
      "IPL AI Akinator combines structured statistical sports datasets with Google's Gemini API to create an interactive 20-questions guessing game. The system dynamically evaluates player attributes (batting style, bowling hand, franchise history, national team, career milestones) to formulate optimal discriminating questions that narrow down candidates in the minimum number of turns.",
    technologies: [
      "React.js",
      "TypeScript",
      "Gemini API",
      "Tailwind CSS",
      "Vite",
      "Decision Tree Algorithms",
    ],
    problemSolved:
      "Traditional quiz games use static, hardcoded question paths that quickly feel repetitive. IPL AI Akinator uses dynamic decision evaluation and LLM prompting to create an unpredictable, intelligent conversational experience with deep cricket domain knowledge.",
    keyFeatures: [
      "Dynamic Question Generation adapting in real-time to user answers (Yes / No / Don't Know / Probably)",
      "Curated Dataset spanning modern and historical IPL cricketers with rich statistical tags",
      "Gemini API integration for witty, engaging conversational personality and persona banter",
      "Confidence meter dynamically recalculating candidate probabilities after each answer",
      "Reveal screen with full player stats card and match highlights",
      "Full mobile-responsive interactive layout with animated transitions",
    ],
    individualContribution: [
      "Engineered the dynamic filtering algorithm that calculates information entropy across player attributes.",
      "Integrated Gemini API for natural-language question formulation and dynamic victory/defeat dialogues.",
      "Designed the responsive UI with cricket-themed dark styling and smooth state transitions.",
    ],
    challengesAndDecisions: [
      {
        challenge: "Minimizing Gemini API latency while keeping questions relevant and non-repetitive.",
        decision: "Used local client-side dataset attribute reduction first, only calling the AI model for synthesized persona dialogue and tie-breaker questions.",
        impact: "Instant question transitions (<100ms) with zero latency hiccups during gameplay.",
      },
    ],
    githubUrl: "https://github.com/AnirudhJha982/ipl-ai-akinator",
    liveUrl: "https://ipl-ai-akinator-5ayt.vercel.app",
    featured: false,
    stats: [
      { label: "AI Integration", value: "Gemini API" },
      { label: "Stack", value: "React + TypeScript" },
      { label: "Algorithm", value: "Entropy Minimization" },
    ],
    tags: ["React", "TypeScript", "Gemini API", "Vite", "AI Game"],
    previewGradient: "from-yellow-600/30 via-amber-600/20 to-orange-800/30",
  },
  {
    id: "memora",
    title: "MEMORA",
    subtitle: "Digital Memory Layer & Contextual Navigation for Physical Spaces",
    category: "Full-Stack",
    description:
      "A living digital memory layer combining indoor navigation, contextual AI notes, and community knowledge to make physical spaces searchable and intelligent.",
    detailedDescription:
      "MEMORA is an interactive platform built with Next.js, TypeScript, and Framer Motion that digitizes physical venues (campuses, exhibitions, libraries). It overlays an interactive map with search, contextual notes, real-time updates, and community memory pins.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Framer Motion",
      "Tailwind CSS",
      "Lucide React",
      "Canvas Confetti",
    ],
    problemSolved:
      "Large academic and exhibition venues lack granular indoor navigation and contextual institutional memory, making orientation difficult for new visitors.",
    keyFeatures: [
      "Interactive spatial navigation map with point-of-interest markers",
      "Contextual memory pins with rich media and historical details",
      "Live announcements and venue status updates",
      "Searchable indoor directory with shortest path hints",
    ],
    individualContribution: [
      "Designed the interactive map interface and smooth spatial transition animations using Framer Motion.",
      "Architected the TypeScript state management for indoor markers and user location simulation.",
    ],
    challengesAndDecisions: [
      {
        challenge: "Rendering fluid indoor maps and interactive nodes without heavy external map SDK overhead.",
        decision: "Engineered a lightweight custom SVG spatial coordinate system with Framer Motion pan/zoom gestures.",
        impact: "Lightweight bundle (<50kB map engine) with crisp vector rendering on all screen sizes.",
      },
    ],
    githubUrl: "https://github.com/AnirudhJha982/MEMORA-Digital-Memory-for-Places",
    liveUrl: "https://memora-digital-memory-for-places.vercel.app",
    featured: false,
    stats: [
      { label: "Engine", value: "Next.js + SVG" },
      { label: "Animations", value: "Framer Motion" },
      { label: "Architecture", value: "Indoor Spatial Mapping" },
    ],
    tags: ["Next.js", "TypeScript", "Framer Motion", "Spatial UI"],
    previewGradient: "from-pink-600/30 via-rose-600/20 to-purple-800/30",
  },
];

