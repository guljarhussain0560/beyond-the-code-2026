export type ChapterAccent =
  | 'violet'
  | 'cyan'
  | 'emerald'
  | 'amber'
  | 'indigo'
  | 'sky'
  | 'rose';

export interface ChapterMeta {
  id: string;
  number: string;
  shortLabel: string;
  dateRange: string;
  title: string;
  headline: string;
  accent: ChapterAccent;
  accentHex: string;
}

export const CHAPTERS: ChapterMeta[] = [
  {
    id: 'hero',
    number: '00',
    shortLabel: 'Intro',
    dateRange: '2026',
    title: 'Opening',
    headline: 'Beyond the Code',
    accent: 'violet',
    accentHex: '#8B5CF6',
  },
  {
    id: 'chapter-01',
    number: '01',
    shortLabel: 'Research',
    dateRange: 'Jan – Feb 2026',
    title: 'The Researcher',
    headline: 'Turning Data into Discovery.',
    accent: 'cyan',
    accentHex: '#22D3EE',
  },
  {
    id: 'chapter-02',
    number: '02',
    shortLabel: 'Systems',
    dateRange: 'Feb – May 2026',
    title: 'Building Beyond Boundaries',
    headline: 'From Ideas to Intelligent Systems.',
    accent: 'violet',
    accentHex: '#8B5CF6',
  },
  {
    id: 'chapter-03',
    number: '03',
    shortLabel: 'Assessments',
    dateRange: 'Mar – Apr 2026',
    title: 'The First Big Test',
    headline: 'Stepping Into the Real World.',
    accent: 'emerald',
    accentHex: '#34D399',
  },
  {
    id: 'chapter-04',
    number: '04',
    shortLabel: 'University',
    dateRange: 'May 2026',
    title: 'Four Years, One Journey',
    headline: 'The End of a Chapter. The Beginning of Another.',
    accent: 'amber',
    accentHex: '#FBBF24',
  },
  {
    id: 'chapter-05',
    number: '05',
    shortLabel: 'Agentic AI',
    dateRange: 'May – Jul 2026',
    title: 'Entering the Agentic AI Era',
    headline: 'Beyond Traditional Software.',
    accent: 'indigo',
    accentHex: '#818CF8',
  },
  {
    id: 'chapter-06',
    number: '06',
    shortLabel: 'Global AI',
    dateRange: 'Aug – Sep 2026',
    title: 'Skills Without Borders',
    headline: 'Learning Beyond Geographical Boundaries.',
    accent: 'sky',
    accentHex: '#38BDF8',
  },
  {
    id: 'chapter-07',
    number: '07',
    shortLabel: 'Comeback',
    dateRange: 'Nov – Dec 2026',
    title: 'The Comeback',
    headline: 'Progress Is Not Always a Straight Line.',
    accent: 'emerald',
    accentHex: '#34D399',
  },
  {
    id: 'year-at-a-glance',
    number: '08',
    shortLabel: 'Glance',
    dateRange: '2026 Summary',
    title: 'Year at a Glance',
    headline: 'A Year in Perspective.',
    accent: 'violet',
    accentHex: '#C4B5FD',
  },
  {
    id: 'closing',
    number: '09',
    shortLabel: '2027',
    dateRange: '2026 → 2027',
    title: 'The Foundation',
    headline: '2026 Was Not the Finish Line.',
    accent: 'cyan',
    accentHex: '#22D3EE',
  },
];

export interface ResearchLocation {
  id: string;
  name: string;
  region: string;
  r2: number;
  coordinatesLabel: string;
}

export const RESEARCH_DATA = {
  projectTitle: 'Stacked Deep Neural Ensemble — SDNE',
  subtitle: 'Rainfall forecasting research across Northeast India',
  story:
    'I continued my machine learning research on rainfall forecasting across Northeast India, exploring how data, experimentation and predictive models can address real-world environmental challenges.',
  disclaimer:
    'Reported best daily R² values from internal research experiments; not independently verified or claimed as published.',
  r2Explanation:
    'R² (coefficient of determination) is a statistical measure of how much variation in observed rainfall data a model explains, where values closer to 1.0 indicate stronger explanatory fit on the evaluated dataset.',
  locations: [
    {
      id: 'silchar',
      name: 'Silchar',
      region: 'Barak Valley, Assam',
      r2: 0.9836,
      coordinatesLabel: '24.83°N, 92.78°E',
    },
    {
      id: 'imphal',
      name: 'Imphal',
      region: 'Manipur Valley',
      r2: 0.9728,
      coordinatesLabel: '24.82°N, 93.94°E',
    },
    {
      id: 'lengpui',
      name: 'Lengpui',
      region: 'Mizoram Hills',
      r2: 0.9868,
      coordinatesLabel: '23.84°N, 92.62°E',
    },
    {
      id: 'shillong',
      name: 'Shillong',
      region: 'Khasi Hills, Meghalaya',
      r2: 0.9740,
      coordinatesLabel: '25.58°N, 91.89°E',
    },
  ] as ResearchLocation[],
  lessons: [
    'Machine learning experimentation',
    'Data preprocessing',
    'Feature engineering',
    'Model evaluation',
    'Scientific research',
    'Analytical thinking',
  ],
  transition:
    'Research taught me how to ask better questions. Engineering taught me how to turn answers into something useful.',
};

export interface EngineeringProject {
  id: string;
  name: string;
  context: string;
  description: string;
  capabilities?: string[];
  technologies: string[];
}

export const ENGINEERING_PROJECTS: EngineeringProject[] = [
  {
    id: 'ai-music-analyser',
    name: 'AI Music Analyser',
    context: 'Carried forward from earlier internship experience',
    description:
      'An AI-powered music analysis application developed during my earlier internship and carried forward as part of my engineering experience.',
    capabilities: [
      'Audio processing',
      'Music source separation',
      'Speech-to-text transcription',
      'Backend API development',
      'Cloud deployment',
    ],
    technologies: ['Python', 'FastAPI', 'librosa', 'Spleeter', 'Whisper', 'Cloud Storage'],
  },
  {
    id: 'ai-courtroom',
    name: 'AI Courtroom',
    context: 'Broader engineering journey',
    description: 'An experimental AI-powered virtual courtroom application.',
    technologies: ['Java', 'Spring Boot', 'WebSocket', 'PostgreSQL', 'JWT', 'LLM Integration'],
  },
  {
    id: 'music-vibes',
    name: 'Music Vibes',
    context: 'Broader engineering journey',
    description:
      'An application that connects image-based information with music discovery.',
    technologies: ['Java', 'Spring Boot', 'React', 'PostgreSQL'],
  },
];

export interface CapabilityNode {
  id: string;
  label: string;
  summary: string;
  exampleTech: string;
}

export const CAPABILITY_NODES: CapabilityNode[] = [
  {
    id: 'backend',
    label: 'Backend development',
    summary:
      'Designing structured REST APIs, authentication flows, and service layers that keep applications reliable under real requests.',
    exampleTech: 'FastAPI · Spring Boot',
  },
  {
    id: 'ai',
    label: 'Artificial intelligence',
    summary:
      'Integrating language models and transcription pipelines into purposeful workflows rather than isolated scripts.',
    exampleTech: 'Whisper · LLM Integration',
  },
  {
    id: 'audio',
    label: 'Audio processing',
    summary:
      'Extracting spectral features and separating vocal and instrumental stems for downstream analysis.',
    exampleTech: 'librosa · Spleeter',
  },
  {
    id: 'realtime',
    label: 'Real-time communication',
    summary:
      'Streaming interactive state and live multi-participant updates across connected clients.',
    exampleTech: 'WebSocket',
  },
  {
    id: 'databases',
    label: 'Databases',
    summary:
      'Modeling relational schemas and persisting structured application records with transactional consistency.',
    exampleTech: 'PostgreSQL',
  },
  {
    id: 'cloud',
    label: 'Cloud deployment',
    summary:
      'Packaging services and managing object storage so systems run reliably outside local development.',
    exampleTech: 'Cloud Storage · API Hosting',
  },
];

export const HIRING_MILESTONES = [
  {
    step: '01',
    title: 'TCS CodeVita Round 1 cleared',
    timing: 'Entry Milestone',
    detail: 'Cleared algorithmic coding challenges in Round 1.',
  },
  {
    step: '02',
    title: 'TCS NQT assessment',
    timing: 'March 2026',
    detail: 'Completed the National Qualifier Test technical and aptitude evaluation.',
  },
  {
    step: '03',
    title: 'TCS Digital interview stage',
    timing: 'April 2026',
    detail: 'Reached the technical and HR interview stage for the Digital track.',
  },
  {
    step: '04',
    title: 'Continued preparation and learning',
    timing: 'Ongoing',
    detail: 'Carried interview feedback forward into deeper CS and engineering practice.',
  },
];

export const ACADEMIC_TIMELINE = [
  {
    year: '2022',
    milestone: 'Beginning the journey.',
  },
  {
    year: '2023',
    milestone: 'Building programming foundations.',
  },
  {
    year: '2024',
    milestone: 'Exploring software development.',
  },
  {
    year: '2025',
    milestone: 'Applying knowledge through projects and research.',
  },
  {
    year: '2026',
    milestone: 'Completing scheduled coursework and preparing for the next chapter.',
  },
];

export const BEYOND_CLASSROOM = [
  'Programming',
  'Software engineering',
  'Machine learning',
  'Research',
  'Problem solving',
  'Independent learning',
];

export const GLOBAL_EXPERIENCE_AREAS = [
  {
    title: 'AI agent evaluation',
    description:
      'Testing how autonomous reasoning workflows behave across multi-step prompts and tool interactions.',
  },
  {
    title: 'Technical benchmark development',
    description:
      'Crafting clear, verifiable engineering tasks that measure genuine code reasoning rather than surface fluency.',
  },
  {
    title: 'Failure analysis',
    description:
      'Tracing edge cases, logical gaps, and silent assumptions where model outputs break down.',
  },
  {
    title: 'Structured technical feedback',
    description:
      'Documenting reproducible observations to help improve model reliability and reasoning quality.',
  },
];

export const COMEBACK_STATEMENTS = [
  'Setbacks are temporary.',
  'Learning is continuous.',
  'Persistence changes everything.',
];

export const GOALS_2027 = [
  'Begin a professional software engineering career.',
  'Strengthen backend engineering expertise.',
  'Build practical generative AI applications.',
  'Develop deeper expertise in AI agents and RAG.',
  'Continue learning and contributing to meaningful projects.',
];
