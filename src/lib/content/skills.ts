export interface Skill {
  name: string;
  level: 'expert' | 'advanced' | 'intermediate' | 'learning';
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: 'AI / ML & Generative AI',
    skills: [
      { name: 'LLM APIs & AI Agents',      level: 'expert' },
      { name: 'RAG Pipelines',             level: 'expert' },
      { name: 'Prompt Engineering',        level: 'expert' },
      { name: 'Embeddings & Vector DBs',   level: 'advanced' },
      { name: 'PyTorch',                   level: 'advanced' },
      { name: 'Computer Vision (OpenCV)',  level: 'advanced' },
      { name: 'Multimodal AI',             level: 'advanced' },
      { name: 'TensorFlow / Keras',        level: 'intermediate' },
      { name: 'LLM Evaluation',            level: 'advanced' },
    ],
  },
  {
    category: 'Cloud & DevOps',
    skills: [
      { name: 'Amazon Web Services (AWS)', level: 'expert' },
      { name: 'Docker & Kubernetes',       level: 'advanced' },
      { name: 'Terraform (IaC)',           level: 'advanced' },
      { name: 'CI/CD & GitHub Actions',   level: 'advanced' },
      { name: 'Linux',                    level: 'advanced' },
      { name: 'Ansible & Jenkins',        level: 'intermediate' },
      { name: 'Microsoft Azure',          level: 'intermediate' },
      { name: 'Amazon CloudWatch',        level: 'advanced' },
    ],
  },
  {
    category: 'Backend & APIs',
    skills: [
      { name: 'Python',        level: 'expert' },
      { name: 'FastAPI',       level: 'advanced' },
      { name: 'Node.js',       level: 'advanced' },
      { name: 'Next.js',       level: 'advanced' },
      { name: 'REST APIs',     level: 'expert' },
      { name: 'Automation Scripting', level: 'expert' },
    ],
  },
  {
    category: 'Data & Tools',
    skills: [
      { name: 'NumPy / pandas', level: 'advanced' },
      { name: 'Git',            level: 'expert' },
    ],
  },
];
