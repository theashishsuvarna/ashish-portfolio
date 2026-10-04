export interface Project {
  id: string;
  number: string;
  name: string;
  category: string;
  shortCategory: string;
  year: string;
  description: string;
  overview?: string;
  problem: string;
  solution: string;
  role: string;
  keyFeatures: string[];
  tech: string[];
  pillars: {
    title: string;
    description: string;
  }[];
  githubUrl?: string;
  liveUrl: string;
  previewType: 'revanta' | 'nexora' | 'aikya' | 'zerocap' | 'bunkgo' | 'alexaaude';
}

export interface SkillCategory {
  id: string;
  title: string;
  tagline: string;
  skills: string[];
}
