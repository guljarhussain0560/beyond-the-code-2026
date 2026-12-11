export interface TechItem {
  name: string;
  category: 'Language' | 'Backend' | 'AI / Agents' | 'Frontend' | 'Data & Infra';
}

export const AGENTIC_TECH_STACK: string[] = [
  'Python',
  'FastAPI',
  'LangGraph',
  'LLMs',
  'Java',
  'Spring Boot',
  'REST APIs',
  'PostgreSQL',
  'Redis',
];

export const YEAR_TECH_CONSTELLATION: TechItem[] = [
  { name: 'Python', category: 'Language' },
  { name: 'Java', category: 'Language' },
  { name: 'Spring Boot', category: 'Backend' },
  { name: 'FastAPI', category: 'Backend' },
  { name: 'React', category: 'Frontend' },
  { name: 'Next.js', category: 'Frontend' },
  { name: 'PostgreSQL', category: 'Data & Infra' },
  { name: 'Docker', category: 'Data & Infra' },
  { name: 'LangGraph', category: 'AI / Agents' },
  { name: 'Git', category: 'Data & Infra' },
  { name: 'GitHub', category: 'Data & Infra' },
  { name: 'Cloud Technologies', category: 'Data & Infra' },
];
