import profilePhotoImg from '../assets/images/profile-photo.png';
import dharamCutoutImg from '../assets/images/dharam-cutout.png';
import heroAmbientImg from '../assets/images/glass_hero_ambient_1798284180051.jpg';
import voiceAssistantImg from '../assets/images/proj_voice_assistant_1798287556852.jpg';
import resumeAnalyzerImg from '../assets/images/proj_resume_analyzer_1798284180954.jpg';
import smartParkingImg from '../assets/images/proj_smart_parking_1798284178037.jpg';
import snakeGameImg from '../assets/images/proj_snake_game_1798287757643.jpg';

export type FilterKey = 'all' | 'ai' | 'python' | 'web' | 'interactive';

export interface ArchitectureStep {
  label: string;
  detail: string;
  layer: string;
}

export interface ProjectItem {
  id: number;
  title: string;
  category: string;
  year: string;
  summary: string;
  architectureSummary: string;
  architectureSteps: ArchitectureStep[];
  highlights: string[];
  tags: string[];
  filterKeys: Exclude<FilterKey, 'all'>[];
  image: string;
  liveUrl: string;
  githubUrl: string;
  hasLiveDemo?: boolean;
}

export interface SkillGroup {
  id: string;
  index: string;
  title: string;
  description: string;
  items: string[];
}

export interface CredentialItem {
  id: string;
  title: string;
  kind: string;
  organization: string;
  period: string;
  description: string;
  url: string;
  urlLabel: string;
}

export interface ImpactMetric {
  value: string;
  label: string;
  description: string;
}

export const ASSETS = {
  profilePhoto: profilePhotoImg,
  dharamCutout: dharamCutoutImg,
  heroAmbient: heroAmbientImg,
  voiceAssistant: voiceAssistantImg,
  resumeAnalyzer: resumeAnalyzerImg,
  smartParking: smartParkingImg,
  snakeGame: snakeGameImg,
} as const;

export const PROFILE = {
  wordmark: 'DJVR.',
  fullName: 'Dharam Jai Vardhan Reddy',
  shortName: 'Dharam Reddy',
  roleLine: 'Computer Science Engineering Student · Full-Stack Developer',
  availability: 'Open for Internships & Developer Roles · Class of 2028',
  lead: 'Computer Science Engineering Student (Class of 2028) focused on AI Systems, Full-Stack Development, Data Analytics, and Cyber Security. I build real-time voice assistants, NLP web apps, interactive dashboards, and game engines with clean architecture.',
  focusAreas: [
    'AI Agents & Real-Time Audio Systems',
    'Full-Stack Web (Python/Flask, React)',
    'Interactive UI, Games & Data Analytics',
  ],
  email: 'sakuke123893@gmail.com',
  phoneDisplay: '+91 8328523265',
  phoneHref: 'tel:8328523265',
  whatsappHref:
    'https://wa.me/918328523265?text=Hi%20Dharam,%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect%20regarding%20an%20opportunity.',
  linkedinUrl: 'https://www.linkedin.com/in/dharam-jai-vardhan-reddy-6944a4328/',
  linkedinCertsUrl: 'https://www.linkedin.com/in/dharam-jai-vardhan-reddy-6944a4328/details/certifications/',
  githubUrl: 'https://github.com/sakuke123893-ai',
  githubHandle: 'sakuke123893-ai',
  linkedinHandle: 'dharam-jai-vardhan-reddy',
};

export const HERO_METRICS = [
  { value: '4+', label: 'Featured Projects', detail: 'AI, Web & Games' },
  { value: '2x', label: 'Industry Certifications', detail: 'Infosys & LinkedIn' },
  { value: '2028', label: 'B.Tech Computer Science', detail: 'Expected Graduation' },
  { value: '100%', label: 'Parameterized SQL', detail: 'Security-First Code' },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    index: '01',
    title: 'Languages',
    description: 'Core programming languages for systems logic, data analysis, and web interfaces.',
    items: ['Python', 'C', 'Java', 'SQL', 'JavaScript (ES6+)'],
  },
  {
    id: 'databases',
    index: '02',
    title: 'Databases',
    description: 'Relational modeling, safe parameterized queries, and performance optimization.',
    items: ['MySQL', 'MongoDB', 'SQLite3', 'Database Normalization', 'Query Tuning'],
  },
  {
    id: 'web',
    index: '03',
    title: 'Frameworks & Web',
    description: 'Responsive component architectures paired with clean backend API contracts.',
    items: ['React', 'Flask', 'Tailwind CSS', 'HTML5 & CSS3', 'RESTful APIs'],
  },
  {
    id: 'specialized',
    index: '04',
    title: 'Specialized',
    description: 'Applied engineering across real-time AI, NLP dashboards, games, and security.',
    items: [
      'AI Agents & Live Audio',
      'Pygame & Procedural Art',
      'Data Analysis & BI',
      'Cyber Security',
      'AWS & Cloud APIs',
    ],
  },
];

export const PROJECT_FILTERS: { id: FilterKey; label: string }[] = [
  { id: 'all', label: 'All Projects (4)' },
  { id: 'ai', label: 'AI & NLP' },
  { id: 'python', label: 'Python' },
  { id: 'web', label: 'Web & Glass UI' },
  { id: 'interactive', label: 'Interactive' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 1,
    title: 'Personal Voice AI Assistant',
    category: 'Real-Time Voice AI & Desktop',
    year: 'Flagship Repo',
    summary:
      'Cross-platform desktop voice AI assistant that hears, sees, speaks, and drives applications, files, and browsers—powered by native audio streaming, a software-rendered holographic avatar, and a resilient 9-model fallback ladder.',
    architectureSummary:
      'Wake Word / Push-to-Talk (Ctrl+Space) with self-echo guard → Native audio stream to live model router with 9-model latency-ordered fallback & cooldowns → Auto-discovered skill & plugin executor with undo history and confirmation gates → Software-rendered lip-synced avatar (~50 shapes/sec) and local searchable memory panel.',
    architectureSteps: [
      {
        layer: 'Audio Input',
        label: 'Wake Word & Echo Guard',
        detail: 'Local wake-word trigger, global Ctrl+Space push-to-talk, and self-echo suppression.',
      },
      {
        layer: 'Model Router',
        label: '9-Model Fallback Ladder',
        detail: 'Latency-ordered routing with timeouts and automatic cooldowns on failed calls.',
      },
      {
        layer: 'Tool Runtime',
        label: 'Skills, Undo & Safety',
        detail: 'Auto-discovered plugin tools with file undo stack and explicit user confirmation gates.',
      },
      {
        layer: 'HUD Avatar',
        label: 'Real-Time Lip-Sync',
        detail: 'Software-rendered facial geometry driving ~50 formant-aligned mouth shapes per second.',
      },
    ],
    highlights: [
      'Built a unified 9-model fallback ladder with timeouts and cooldowns so failed aliases never stall a session.',
      'Software-rendered holographic avatar with real lip-sync, natural blinking, gaze saccades, and expressive state cues.',
      'Unlimited recallable local memory with one-click inspection, deletion, and session continuity across reconnects.',
      'Safety-first confirmation UI for irreversible actions like shutdown, restart, and network toggles.',
    ],
    tags: ['Python', 'Live Audio AI', 'Lip-Sync HUD', 'Plugin System', 'Local Memory'],
    filterKeys: ['ai', 'python'],
    image: ASSETS.voiceAssistant,
    liveUrl: 'https://github.com/sakuke123893-ai/personal_assistance',
    githubUrl: 'https://github.com/sakuke123893-ai/personal_assistance',
    hasLiveDemo: false,
  },
  {
    id: 2,
    title: 'AI Resume Intelligence Dashboard',
    category: 'NLP Scoring & ATS Web App',
    year: 'Live Web App',
    summary:
      'Full-stack ATS resume analyzer powered by Python Flask 3.1 and Groq LLaMA 3.3 70B—featuring drag-and-drop PDF uploads, animated 0–100% match score rings, skill gap breakdowns, and downloadable ReportLab PDF reports.',
    architectureSummary:
      'Drag-and-drop PDF upload to Flask 3.1 REST API → Text extraction paired with target job description → Groq LLaMA 3.3 70B evaluates semantic ATS alignment and missing skills → Animated SVG ring dashboard renders live feedback plus downloadable ReportLab PDF report.',
    architectureSteps: [
      {
        layer: 'Upload UI',
        label: 'Drag & Drop PDF',
        detail: 'Dark glassmorphism SPA accepts candidate PDFs and role descriptions smoothly.',
      },
      {
        layer: 'API Layer',
        label: 'Flask 3.1 REST',
        detail: 'Parses uploaded PDF text and orchestrates structured prompt evaluation.',
      },
      {
        layer: 'AI Engine',
        label: 'Groq LLaMA 3.3 70B',
        detail: 'Scores 0–100% ATS match and separates matched from missing engineering skills.',
      },
      {
        layer: 'Reporting',
        label: 'SVG Ring & PDF Export',
        detail: 'Live animated score ring with typewriter advice and ReportLab PDF download.',
      },
    ],
    highlights: [
      '0–100% ATS match scoring with a live animated SVG circular ring and typewriter improvement feedback.',
      'Clear skill gap breakdown contrasting matched competencies against missing job requirements.',
      'Generates styled, downloadable PDF evaluation reports on the backend using ReportLab.',
      'Built as a clean Flask 3.1 API + responsive dark glassmorphism frontend.',
    ],
    tags: ['Python', 'Flask 3.1', 'Groq LLaMA 3.3', 'ReportLab', 'ATS Scoring'],
    filterKeys: ['ai', 'python', 'web'],
    image: ASSETS.resumeAnalyzer,
    liveUrl: 'https://resume-spark-909.lovable.app',
    githubUrl: 'https://github.com/sakuke123893-ai/AWS_Resume_Analyzer',
    hasLiveDemo: true,
  },
  {
    id: 3,
    title: 'ParkSmart — Smart Parking System',
    category: 'Interactive Glass Dashboard',
    year: 'Web Simulation',
    summary:
      'Responsive glassmorphic smart parking simulation and reservation dashboard featuring interactive live slot grids, booking workflows, persistent client-side state tables, custom procedural vector QR validation tickets, and simulated wallet payouts.',
    architectureSummary:
      'Interactive slot grid map captures booking selections → Persistent client-side state engine backed by localStorage syncs tables across reloads → Deterministic procedural algorithm renders custom vector QR validation tickets → Simulated wallet ledger records entry/exit transactions.',
    architectureSteps: [
      {
        layer: 'UI Grid',
        label: 'Live Slot Selection',
        detail: 'Responsive glassmorphic parking bay map with real-time availability indicators.',
      },
      {
        layer: 'State Engine',
        label: 'localStorage Persistence',
        detail: 'Maintains synchronized booking tables and reservation records across refreshes.',
      },
      {
        layer: 'Ticketing',
        label: 'Vector QR Generator',
        detail: 'Deterministic algorithm draws crisp digital QR tickets directly inside receipts.',
      },
      {
        layer: 'Checkout',
        label: 'Wallet Payout Flow',
        detail: 'Tracks simulated reservations, entry/exit validations, and fee history.',
      },
    ],
    highlights: [
      'Built with pure modular HTML5, CSS3, and vanilla JavaScript with zero heavy framework overhead.',
      'Persistent client-side state machine keeps booking tables and history intact across browser reloads.',
      'On-the-fly procedural vector QR code rendering inside digital transaction tickets.',
      'Responsive glassmorphic slot selector crafted for smooth booking workflows.',
    ],
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Vector QR', 'localStorage'],
    filterKeys: ['web', 'interactive'],
    image: ASSETS.smartParking,
    liveUrl: 'https://github.com/sakuke123893-ai/smart-parking-system-',
    githubUrl: 'https://github.com/sakuke123893-ai/smart-parking-system-',
    hasLiveDemo: false,
  },
  {
    id: 4,
    title: 'Animal Feast — Custom Snake Game',
    category: 'Interactive Game & Procedural Art',
    year: 'Python / Pygame',
    summary:
      'A playful twist on classic Snake built with Python and Pygame where players choose from 6 custom animal avatars—Rabbit, Tiger, Panda, Monkey, Penguin, and Snake—each paired with its own favorite food and procedurally drawn pixel graphics.',
    architectureSummary:
      'Animal Selection Menu with live preview & keyboard/mouse picker → Game loop manages movement buffer with rapid keypress protection → Procedural Pygame renderer draws custom animal heads (ears, beaks, stripes, tongues) and food icons → HUD tracks score, game-over recap, and instant avatar switching.',
    architectureSteps: [
      {
        layer: 'Menu',
        label: '6-Animal Selector',
        detail: 'Live visual previews selectable via arrows, number keys 1–6, or mouse click.',
      },
      {
        layer: 'Input Buffer',
        label: 'Smooth Control Loop',
        detail: 'Rapid keypress protection prevents accidental self-reversal collisions.',
      },
      {
        layer: 'Graphics',
        label: 'Procedural Pixel Art',
        detail: 'Custom-drawn ears, beaks, stripes, tongues, and paired favorite food sprites.',
      },
      {
        layer: 'HUD & State',
        label: 'Live Score & Switcher',
        detail: 'Top score bar with instant in-game avatar switching (C/M) and quick restart (R).',
      },
    ],
    highlights: [
      '6 unique animal-and-food pairings: Rabbit/Carrots, Tiger/Meat, Panda/Bamboo, Monkey/Bananas, Penguin/Fish, Snake/Apples.',
      'Custom procedural Pygame rendering for distinctive animal heads and detailed food icons without static sprite packs.',
      'Rapid keypress buffering eliminates unfair reversal bugs during fast directional changes.',
      'Full keyboard & mouse menu support with instant in-game animal switching and recap screen.',
    ],
    tags: ['Python', 'Pygame', 'Procedural Art', 'Game Loop', 'Interactive HUD'],
    filterKeys: ['python', 'interactive'],
    image: ASSETS.snakeGame,
    liveUrl: 'https://github.com/sakuke123893-ai/Snake-Game-with-coustom-animal',
    githubUrl: 'https://github.com/sakuke123893-ai/Snake-Game-with-coustom-animal',
    hasLiveDemo: false,
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    id: 'infosys',
    title: 'Data Analytics Certification',
    kind: 'Verified Credential',
    organization: 'Infosys Springboard',
    period: 'Industry Specialization',
    description:
      'Practical specialization covering exploratory data analysis, business intelligence models, SQL querying, and Python metrics visualization.',
    url: 'https://www.linkedin.com/in/dharam-jai-vardhan-reddy-6944a4328/details/certifications/',
    urlLabel: 'View Credential on LinkedIn',
  },
  {
    id: 'linkedin',
    title: 'Full-Stack Development & Python',
    kind: 'Verified Credential',
    organization: 'LinkedIn Learning',
    period: 'Technical Coursework',
    description:
      'Comprehensive coursework covering full-stack web applications, React component state management, REST API architecture using Python, and backend design.',
    url: 'https://www.linkedin.com/in/dharam-jai-vardhan-reddy-6944a4328/details/certifications/',
    urlLabel: 'View Credential on LinkedIn',
  },
  {
    id: 'btech',
    title: 'B.Tech in Computer Science Engineering',
    kind: 'Class of 2028',
    organization: 'Undergraduate Engineering Degree · Expected Graduation 2028',
    period: '2024 – 2028',
    description:
      'Specialized coursework in Distributed Systems, Relational Database Management Systems, Cyber Security, Data Structures & Algorithms, and Software Engineering.',
    url: 'https://www.linkedin.com/in/dharam-jai-vardhan-reddy-6944a4328/',
    urlLabel: 'View Academic Profile on LinkedIn',
  },
];

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    value: '9 Models',
    label: 'Resilient AI Router',
    description:
      'Built a latency-ordered fallback ladder with cooldowns inside the voice assistant so failed aliases never stall a session.',
  },
  {
    value: '4 Systems',
    label: 'Open Source on GitHub',
    description:
      'Shipped diverse builds spanning live voice AI, NLP resume scoring, smart parking dashboards, and Pygame development.',
  },
  {
    value: '0 Alerts',
    label: 'Security First',
    description:
      'Designed SQL architectures with strict parameterized queries and explicit confirmation guardrails for sensitive actions.',
  },
];

export const REFERENCE_QUOTE = {
  text: 'Dharam combines strong foundational computer science knowledge with a passion for building practical, resilient systems. He consistently approaches engineering problems with a mature, data-driven perspective.',
  author: 'Academic Reference',
};

export const MARQUEE_ITEMS = [
  'Real-Time Voice AI',
  'ATS Resume Intelligence',
  'Smart Parking UI',
  'Pygame Development',
  'Data Analytics & SQL',
  'Cyber Security',
];

export const RESUME_SUMMARY = {
  headline:
    'Forward-thinking Computer Science Engineering student (Class of 2028) with practical expertise in AI Systems, Full-Stack Web Development, Data Analytics, and Cyber Security. Proven track record shipping open-source projects spanning real-time voice assistants, NLP ATS scoring dashboards, glassmorphic simulations, and procedural Pygame titles.',
  educationCoursework:
    'Data Structures & Algorithms, Database Management Systems (SQL), Operating Systems, Computer Networks, Cyber Security & Cryptography, Object-Oriented Programming (Java/Python).',
  projects: [
    {
      title: 'Personal Voice AI Assistant',
      stack: 'Python, Live Audio AI, Plugin System',
      bullets: [
        'Built cross-platform voice assistant with wake word, push-to-talk, self-echo guard, and a 9-model latency-ordered fallback ladder.',
        'Engineered software-rendered lip-synced avatar (~50 shapes/sec), unlimited local recallable memory, and undo/confirmation safety gates.',
      ],
    },
    {
      title: 'AI Resume Intelligence Dashboard',
      stack: 'Python, Flask 3.1, Groq LLaMA 3.3 70B',
      bullets: [
        'Engineered drag-and-drop PDF ATS analyzer delivering 0–100% match scores, animated score ring, and skill gap breakdowns.',
        'Generated downloadable formatted evaluation reports via ReportLab.',
      ],
    },
    {
      title: 'ParkSmart — Smart Parking System',
      stack: 'HTML5, CSS3, JavaScript, localStorage',
      bullets: [
        'Built responsive glassmorphic slot selection grid with persistent client-side reservation tables.',
        'Implemented deterministic procedural vector QR validation ticket generation and simulated wallet payouts.',
      ],
    },
    {
      title: 'Animal Feast — Custom Snake Game',
      stack: 'Python, Pygame, Procedural Art',
      bullets: [
        'Designed custom Snake game with 6 selectable animal avatars paired with favorite foods and procedural pixel rendering.',
        'Implemented rapid keypress buffering, live HUD score tracking, and instant in-game avatar switching.',
      ],
    },
  ],
  certifications: [
    'Infosys Springboard: Data Analytics Certification (EDA, BI models, SQL querying)',
    'LinkedIn Learning: Full-Stack Development & Python (REST APIs, React, State Management)',
  ],
};
