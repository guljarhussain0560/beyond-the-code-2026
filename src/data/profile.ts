export interface ProfileInfo {
  name: string;
  year: string;
  title: string;
  location: string;
  university: string;
  degree: string;
  interests: string[];
  mainTagline: string;
  secondaryTagline: string;
  closingMessage: string;
  githubUrl: string;
  emotionalArc: string[];
}

export const PROFILE: ProfileInfo = {
  name: 'Guljar Hussain',
  year: '2026',
  title: 'Beyond the Code — My 2026 Wrapped',
  location: 'Assam, India',
  university: 'Assam University, Silchar',
  degree: 'B.Tech Computer Science and Engineering',
  interests: [
    'Software Engineering',
    'Backend Development',
    'Machine Learning',
    'Generative AI',
    'Agentic AI',
  ],
  mainTagline: 'A year of ambition, resilience and transformation.',
  secondaryTagline: 'From curiosity to capability.',
  closingMessage: "The year ends. The journey doesn't.",
  githubUrl: 'https://github.com/guljarhussain0560',
  emotionalArc: [
    'Curiosity',
    'Experimentation',
    'Opportunity',
    'Transformation',
    'Resilience',
    'Ambition',
  ],
};
