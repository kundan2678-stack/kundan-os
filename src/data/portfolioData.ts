// ============================================================================
// KUNDAN OS — CENTRALIZED PORTFOLIO DATA LAYER
// Update your personal details, project slots, notes, experience, achievements,
// timeline, and links in one place.
// ============================================================================

export type AppId =
  | 'finder'
  | 'ai'
  | 'notes'
  | 'projects'
  | 'experience'
  | 'skills'
  | 'achievements'
  | 'education'
  | 'resume'
  | 'terminal'
  | 'mail'
  | 'settings';

export type ProjectCategory =
  | 'AI / ML'
  | 'Full-Stack'
  | 'Developer Tools'
  | 'SaaS'
  | 'Automation'
  | 'Experiments';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  slotNumber: number;
  title: string;
  tagline: string;
  category: ProjectCategory;
  status: 'Template Slot' | 'Live' | 'Active' | 'In Development';
  year: string;
  /** Set to false once you paste your real project details into this slot */
  isPlaceholder: boolean;
  featured: boolean;
  overview: string;
  problem: string;
  architecture: string[];
  keyFeatures: string[];
  techStack: string[];
  metrics: ProjectMetric[];
  liveUrl: string;
  githubUrl: string;
  accentColor: string;
}

export interface SkillItem {
  name: string;
  level: 'Core' | 'Proficient' | 'Working';
  note: string;
}

export interface SkillCategory {
  id: 'ai' | 'frontend' | 'backend' | 'tools';
  title: string;
  subtitle: string;
  accent: string;
  skills: SkillItem[];
}

export interface TimelineEntry {
  id: string;
  type: 'Education' | 'Certification' | 'Milestone' | 'Experience' | 'Achievement';
  title: string;
  organization: string;
  period: string;
  location: string;
  isPlaceholder: boolean;
  summary: string;
  highlights: string[];
  credentialUrl?: string;
  tags?: string[];
}

export interface NoteItem {
  id: string;
  folder: 'Personal Profile' | 'Engineering Philosophy' | 'Currently' | 'Beyond Code';
  title: string;
  preview: string;
  updatedAt: string;
  pinned?: boolean;
  tldr: string;
  quote?: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface ProfileData {
  name: string;
  shortName: string;
  osName: string;
  osVersion: string;
  role: string;
  headline: string;
  degree: string;
  university: string;
  batch: string;
  location: string;
  availabilityBadge: string;
  availabilityTagline: string;
  bio: string[];
  focusAreas: string[];
  email: string;
  github: string;
  githubHandle: string;
  linkedin: string;
  portfolioUrl: string;
  resumePdfUrl: string;
  quickStats: { label: string; value: string }[];
}

export const PROFILE: ProfileData = {
  name: 'Kundan Suthar',
  shortName: 'Kundan',
  osName: 'KUNDAN OS',
  osVersion: 'Sequoia Edition • v2.6',
  role: 'AI Engineer & Full-Stack Developer',
  headline: 'Building intelligent AI systems and refined full-stack products.',
  degree: 'B.Tech CSE – AI & Data Science',
  university: 'Poornima University, Jaipur',
  batch: '2025 – 2029',
  location: 'Jaipur, India',
  availabilityBadge: 'Available for new opportunities',
  availabilityTagline: "Let's build something amazing together.",
  bio: [
    'Computer Science & Engineering (AI & Data Science) undergraduate at Poornima University focused on applied machine learning, LLM workflows, and high-craft full-stack web engineering.',
    'I enjoy turning complex problem statements into fast, resilient systems—from backend APIs and data pipelines to polished interactive interfaces.',
  ],
  focusAreas: [
    'Applied AI & LLM Systems',
    'Full-Stack TypeScript & React',
    'Scalable Backend APIs',
    'Data Science & Analytics',
  ],
  email: 'kundansuthar2678@gmail.com',
  github: 'https://github.com/kundan2678-stack',
  githubHandle: '@kundan2678-stack',
  // [INSERT LINKEDIN URL HERE] e.g. 'https://www.linkedin.com/in/kundan-suthar'
  linkedin: '',
  portfolioUrl:
    typeof window !== 'undefined'
      ? window.location.origin
      : 'https://kundan-os.vercel.app',
  // [INSERT CUSTOM RESUME PDF URL HERE] Leave empty to generate & download a live PDF from this data
  resumePdfUrl: '',
  quickStats: [
    { label: 'Program', value: 'B.Tech AI & DS' },
    { label: 'Institution', value: 'Poornima Univ.' },
    { label: 'Primary Stack', value: 'TS • React • Python' },
    { label: 'Location', value: 'Jaipur (IST)' },
  ],
};

// ============================================================================
// PROJECTS — 4 STRUCTURED PLACEHOLDER SLOTS
// Replace each slot with your real projects and flip `isPlaceholder: false`.
// ============================================================================
export const PROJECTS: ProjectItem[] = [
  {
    // [INSERT PROJECT DETAILS HERE]
    id: 'project-slot-01',
    slotNumber: 1,
    title: 'Project Slot 01 — AI / ML Flagship',
    tagline:
      '[INSERT PROJECT DETAILS HERE] One-line summary of your AI/ML product & user impact.',
    category: 'AI / ML',
    status: 'Template Slot',
    year: '2026',
    isPlaceholder: true,
    featured: true,
    overview:
      '[INSERT PROJECT DETAILS HERE] Describe what this AI/ML application does, who uses it, and the core workflow from input to intelligent output.',
    problem:
      '[INSERT PROJECT DETAILS HERE] State the specific bottleneck, manual effort, or technical challenge this project solves.',
    architecture: [
      '[INSERT PROJECT DETAILS HERE] Frontend / interactive client layer',
      '[INSERT PROJECT DETAILS HERE] AI inference / model orchestration pipeline',
      '[INSERT PROJECT DETAILS HERE] Storage, vector index, or database persistence',
    ],
    keyFeatures: [
      '[INSERT PROJECT DETAILS HERE] Core AI capability #1',
      '[INSERT PROJECT DETAILS HERE] Core workflow automation #2',
      '[INSERT PROJECT DETAILS HERE] Export, telemetry, or evaluation #3',
    ],
    techStack: ['Python', 'TypeScript', 'React', 'FastAPI'],
    metrics: [
      { label: 'Slot Status', value: 'Ready for Data' },
      { label: 'Category', value: 'AI / ML' },
      { label: 'File', value: 'portfolioData.ts' },
    ],
    // [INSERT PROJECT DETAILS HERE] Add your live deployment & repository URLs
    liveUrl: '',
    githubUrl: '',
    accentColor: '#E11D48',
  },
  {
    // [INSERT PROJECT DETAILS HERE]
    id: 'project-slot-02',
    slotNumber: 2,
    title: 'Project Slot 02 — Full-Stack System',
    tagline:
      '[INSERT PROJECT DETAILS HERE] One-line summary of your end-to-end full-stack platform.',
    category: 'Full-Stack',
    status: 'Template Slot',
    year: '2026',
    isPlaceholder: true,
    featured: true,
    overview:
      '[INSERT PROJECT DETAILS HERE] Summarize the user roles, real-time or transactional workflows, and API architecture of your full-stack build.',
    problem:
      '[INSERT PROJECT DETAILS HERE] Explain the operational or user-experience problem addressed by this platform.',
    architecture: [
      '[INSERT PROJECT DETAILS HERE] Client UI & role-based routing layer',
      '[INSERT PROJECT DETAILS HERE] Backend API, authentication & RBAC middleware',
      '[INSERT PROJECT DETAILS HERE] Database schema, indexing & deployment setup',
    ],
    keyFeatures: [
      '[INSERT PROJECT DETAILS HERE] Role-based access & core user journey',
      '[INSERT PROJECT DETAILS HERE] Real-time state or live updates',
      '[INSERT PROJECT DETAILS HERE] Analytics, reporting, or admin controls',
    ],
    techStack: ['React', 'Node.js', 'Express', 'MongoDB'],
    metrics: [
      { label: 'Slot Status', value: 'Ready for Data' },
      { label: 'Category', value: 'Full-Stack' },
      { label: 'File', value: 'portfolioData.ts' },
    ],
    // [INSERT PROJECT DETAILS HERE] Add your live deployment & repository URLs
    liveUrl: '',
    githubUrl: '',
    accentColor: '#30D158',
  },
  {
    // [INSERT PROJECT DETAILS HERE]
    id: 'project-slot-03',
    slotNumber: 3,
    title: 'Project Slot 03 — AI / Data Pipeline',
    tagline:
      '[INSERT PROJECT DETAILS HERE] One-line summary of your ML model, RAG, or analytics engine.',
    category: 'AI / ML',
    status: 'Template Slot',
    year: '2026',
    isPlaceholder: true,
    featured: true,
    overview:
      '[INSERT PROJECT DETAILS HERE] Describe the dataset, predictive or generative pipeline, and how results are surfaced cleanly to users.',
    problem:
      '[INSERT PROJECT DETAILS HERE] Explain why standard rules or static dashboards fall short for this problem.',
    architecture: [
      '[INSERT PROJECT DETAILS HERE] Data ingestion & preprocessing stage',
      '[INSERT PROJECT DETAILS HERE] Model evaluation / anomaly or classification logic',
      '[INSERT PROJECT DETAILS HERE] Interactive visualization dashboard',
    ],
    keyFeatures: [
      '[INSERT PROJECT DETAILS HERE] Detection / scoring capability',
      '[INSERT PROJECT DETAILS HERE] Explainability or confidence breakdown',
      '[INSERT PROJECT DETAILS HERE] Fast batch or streaming execution',
    ],
    techStack: ['Python', 'PyTorch', 'Scikit-Learn', 'Tailwind CSS'],
    metrics: [
      { label: 'Slot Status', value: 'Ready for Data' },
      { label: 'Category', value: 'AI / ML' },
      { label: 'File', value: 'portfolioData.ts' },
    ],
    // [INSERT PROJECT DETAILS HERE] Add your live deployment & repository URLs
    liveUrl: '',
    githubUrl: '',
    accentColor: '#0A84FF',
  },
  {
    // [INSERT PROJECT DETAILS HERE]
    id: 'project-slot-04',
    slotNumber: 4,
    title: 'Project Slot 04 — Full-Stack Web App',
    tagline:
      '[INSERT PROJECT DETAILS HERE] One-line summary of your fourth featured software build.',
    category: 'Full-Stack',
    status: 'Template Slot',
    year: '2026',
    isPlaceholder: true,
    featured: false,
    overview:
      '[INSERT PROJECT DETAILS HERE] Describe the product vision, technical stack choices, and key engineering takeaways.',
    problem:
      '[INSERT PROJECT DETAILS HERE] Describe the user pain point and design constraints.',
    architecture: [
      '[INSERT PROJECT DETAILS HERE] Component & state architecture',
      '[INSERT PROJECT DETAILS HERE] Service / API integration layer',
      '[INSERT PROJECT DETAILS HERE] Testing, CI, and production hosting',
    ],
    keyFeatures: [
      '[INSERT PROJECT DETAILS HERE] Primary interactive capability',
      '[INSERT PROJECT DETAILS HERE] Performance or reliability highlight',
      '[INSERT PROJECT DETAILS HERE] Accessibility & responsive UX',
    ],
    techStack: ['TypeScript', 'Next.js', 'PostgreSQL', 'Docker'],
    metrics: [
      { label: 'Slot Status', value: 'Ready for Data' },
      { label: 'Category', value: 'Full-Stack' },
      { label: 'File', value: 'portfolioData.ts' },
    ],
    // [INSERT PROJECT DETAILS HERE] Add your live deployment & repository URLs
    liveUrl: '',
    githubUrl: '',
    accentColor: '#FF9F0A',
  },
];

// ============================================================================
// SKILLS & TECH STACK
// ============================================================================
export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'ai',
    title: 'AI & Data Science',
    subtitle: 'Applied ML, model pipelines, and intelligent workflows',
    accent: '#E11D48',
    skills: [
      {
        name: 'Python',
        level: 'Core',
        note: 'Data engineering, ML pipelines & backend services',
      },
      {
        name: 'PyTorch',
        level: 'Proficient',
        note: 'Neural architectures & model experimentation',
      },
      {
        name: 'Scikit-Learn',
        level: 'Core',
        note: 'Classification, anomaly detection & evaluation',
      },
      {
        name: 'Pandas & NumPy',
        level: 'Core',
        note: 'Vectorized preprocessing & feature engineering',
      },
      {
        name: 'LLM Workflows',
        level: 'Proficient',
        note: 'Structured outputs, RAG & prompt pipelines',
      },
      {
        name: 'FastAPI',
        level: 'Proficient',
        note: 'Typed async inference endpoints',
      },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Fluid UI systems, animation physics, and accessible design',
    accent: '#0A84FF',
    skills: [
      {
        name: 'React',
        level: 'Core',
        note: 'Concurrent UI architecture & custom hooks',
      },
      {
        name: 'TypeScript',
        level: 'Core',
        note: 'Strict domain modeling & end-to-end type safety',
      },
      {
        name: 'Next.js',
        level: 'Proficient',
        note: 'App Router, SSR & full-stack web apps',
      },
      {
        name: 'Tailwind CSS',
        level: 'Core',
        note: 'Design tokens, glassmorphism & responsive grids',
      },
      {
        name: 'Framer Motion',
        level: 'Proficient',
        note: 'Spring physics & shared layout transitions',
      },
      {
        name: 'Zustand',
        level: 'Proficient',
        note: 'Lightweight reactive store architecture',
      },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'APIs, auth security, and reliable persistence layers',
    accent: '#30D158',
    skills: [
      {
        name: 'Node.js',
        level: 'Core',
        note: 'Event-driven server services & tooling',
      },
      {
        name: 'Express',
        level: 'Core',
        note: 'REST APIs, rate limiting & middleware architecture',
      },
      {
        name: 'MongoDB',
        level: 'Core',
        note: 'Mongoose schemas, transactions & indexing',
      },
      {
        name: 'PostgreSQL',
        level: 'Proficient',
        note: 'Relational modeling & analytical queries',
      },
      {
        name: 'JWT & RBAC',
        level: 'Core',
        note: 'Stateless auth, bcrypt & role enforcement',
      },
      {
        name: 'REST APIs',
        level: 'Core',
        note: 'Contract validation & structured error handling',
      },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Cloud',
    subtitle: 'Version control, containers, and cloud deployment',
    accent: '#FF9F0A',
    skills: [
      {
        name: 'Git & GitHub',
        level: 'Core',
        note: 'Branching workflows, PRs & code review',
      },
      {
        name: 'Docker',
        level: 'Working',
        note: 'Containerized local dev & reproducible builds',
      },
      {
        name: 'Vercel',
        level: 'Core',
        note: 'Edge previews & zero-config frontend shipping',
      },
      {
        name: 'Google Cloud',
        level: 'Working',
        note: 'Cloud fundamentals & AI workspace tooling',
      },
      {
        name: 'Vite',
        level: 'Core',
        note: 'Fast HMR bundling & asset optimization',
      },
      {
        name: 'Linux / CLI',
        level: 'Proficient',
        note: 'Shell scripting & remote server debugging',
      },
    ],
  },
];

// ============================================================================
// EDUCATION, EXPERIENCE, ACHIEVEMENTS & TIMELINE
// ============================================================================
export const TIMELINE_ITEMS: TimelineEntry[] = [
  {
    id: 'edu-poornima',
    type: 'Education',
    title: 'B.Tech in Computer Science & Engineering (AI & Data Science)',
    organization: 'Poornima University',
    period: '2025 – 2029',
    location: 'Jaipur, Rajasthan',
    isPlaceholder: false,
    summary:
      'Undergraduate engineering track focused on Machine Learning, Data Structures & Algorithms, Statistical Modeling, and Full-Stack Software Systems.',
    highlights: [
      'Core focus: Artificial Intelligence, Data Science & Web Engineering',
      'Building end-to-end AI & full-stack software alongside coursework',
    ],
  },
  {
    // [INSERT EXPERIENCE DETAILS HERE]
    id: 'exp-slot-01',
    type: 'Experience',
    title: 'Experience Slot 01 — Internship / Engineering Role',
    organization: '[INSERT COMPANY OR LAB NAME HERE]',
    period: '[INSERT DATES HERE]',
    location: '[INSERT LOCATION / REMOTE]',
    isPlaceholder: true,
    summary:
      '[INSERT EXPERIENCE DETAILS HERE] Add your software engineering, AI research, or freelance internship role in src/data/portfolioData.ts.',
    highlights: [
      '[INSERT IMPACT BULLET #1 HERE]',
      '[INSERT ARCHITECTURE OR TECH BULLET #2 HERE]',
    ],
    tags: ['React', 'TypeScript', 'Python'],
  },
  {
    // [INSERT ACHIEVEMENT DETAILS HERE]
    id: 'ach-slot-01',
    type: 'Achievement',
    title: 'Achievement Slot 01 — Hackathon / Recognition',
    organization: '[INSERT EVENT OR ORGANIZATION HERE]',
    period: '2026',
    location: '[INSERT LOCATION HERE]',
    isPlaceholder: true,
    summary:
      '[INSERT ACHIEVEMENT DETAILS HERE] Add hackathon wins, finalist placements, open-source recognition, or competitive milestones.',
    highlights: [
      '[INSERT AWARD OR PLACEMENT HERE]',
      '[INSERT PROJECT OR TEAM HIGHLIGHT HERE]',
    ],
    credentialUrl: '',
  },
  {
    // [INSERT CERTIFICATION DETAILS HERE]
    id: 'cert-slot-01',
    type: 'Certification',
    title: 'Certification Slot 01 — Cloud / AI Credential',
    organization: '[INSERT ISSUER HERE]',
    period: '2026',
    location: 'Online / Verified',
    isPlaceholder: true,
    summary:
      '[INSERT CERTIFICATION DETAILS HERE] Add your verified cloud, AI, or engineering credential details in src/data/portfolioData.ts.',
    highlights: [
      '[INSERT KEY TOPIC OR SCORE HERE]',
      '[INSERT CREDENTIAL ID OR LINK HERE]',
    ],
    credentialUrl: '',
  },
];

// ============================================================================
// NOTES APP CONTENT
// ============================================================================
export const NOTES_ITEMS: NoteItem[] = [
  {
    id: 'who-am-i',
    folder: 'Personal Profile',
    title: 'Who am I?',
    preview: 'A builder, a student, and someone turning ideas into products.',
    updatedAt: 'Jan 1, 2027',
    pinned: true,
    tldr: 'B.Tech CSE (AI & Data Science) builder at Poornima University crafting applied AI workflows and fast full-stack products.',
    quote:
      'I enjoy the entire journey of building — from a simple idea to a usable product that people can actually try and benefit from.',
    paragraphs: [
      "I'm Kundan Suthar, a Computer Science & Engineering (AI & Data Science) undergraduate at Poornima University, Jaipur (2025–2029). I spend my time designing, engineering, and shipping software that bridges intelligent AI pipelines with clean human-centered interfaces.",
      'From strict TypeScript frontends and spring-animated workspaces to backend APIs and data science experiments, I care deeply about speed, clarity, and real-world utility.',
    ],
    bullets: [
      'Degree: B.Tech CSE – AI & Data Science (Poornima University)',
      'Core Craft: Applied AI, LLM systems, React, TypeScript & Node.js',
      'Status: Open to AI / Full-Stack internships and ambitious builds',
    ],
  },
  {
    id: 'engineering-philosophy',
    folder: 'Engineering Philosophy',
    title: 'My approach to building products',
    preview: 'Ideas → Architecture → Build → Polish → Ship.',
    updatedAt: 'Jan 1, 2027',
    pinned: true,
    tldr: 'Start from a real bottleneck, keep the architecture modular, eliminate dead ends, and polish the micro-interactions.',
    quote:
      'Great engineering disappears into speed: zero friction, honest states, and interfaces that respond like native hardware.',
    paragraphs: [
      'I believe software should respect the user’s time. Whether someone is navigating a multi-role dashboard or exploring an interactive portfolio OS, every button should have purpose and every state transition should feel intentional.',
      'I organize projects around clean domain boundaries—centralized types, explicit validation, and responsive layouts that adapt naturally from wide desktop monitors down to mobile screens.',
    ],
    bullets: [
      'Centralize configuration so iteration takes seconds',
      'Design for edge cases, keyboard navigation, and mobile first-class',
      'Prefer measurable reliability over decorative complexity',
    ],
  },
  {
    id: 'currently-building',
    folder: 'Currently',
    title: 'What I am building & exploring',
    preview: 'Applied AI pipelines, full-stack SaaS, and interactive web UI.',
    updatedAt: 'Jan 1, 2027',
    tldr: 'Deepening foundations in machine learning, LLM tool orchestration, and production full-stack TypeScript systems.',
    paragraphs: [
      '[INSERT CURRENT FOCUS DETAILS HERE] Customize this note in src/data/portfolioData.ts with what you are building, reading, or experimenting with this month.',
    ],
    bullets: [
      'Exploring structured LLM outputs & retrieval pipelines',
      'Sharpening full-stack architecture, auth & real-time state',
      'Populating live case studies in src/data/portfolioData.ts',
    ],
  },
  {
    id: 'beyond-code',
    folder: 'Beyond Code',
    title: 'Outside the terminal',
    preview: 'Curiosity, hackathons, design craft, and continuous learning.',
    updatedAt: 'Jan 1, 2027',
    tldr: 'Passionate about product design, developer ergonomics, hackathons, and collaborating with ambitious builders.',
    paragraphs: [
      '[INSERT PERSONAL INTERESTS HERE] Add your favorite hackathons, communities, hobbies, or creative interests outside coding in src/data/portfolioData.ts.',
    ],
  },
];
