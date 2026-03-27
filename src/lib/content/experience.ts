export interface Job {
  id: number;
  company: string;
  role: string;
  period: string;
  location: string;
  type: 'full-time' | 'part-time' | 'contract' | 'freelance' | 'internship' | 'research';
  description: string[];
  tech: string[];
  current: boolean;
}

export const experience: Job[] = [
  {
    id: 1,
    company: 'Rabbitt AI',
    role: 'AI Researcher',
    period: 'Jan 2026 – Mar 2026',
    location: 'Delhi',
    type: 'full-time',
    description: [
      'Built an enterprise HR tech platform for a luxury hospitality franchise, automating recruitment workflows, onboarding processes, and employee tracking through scalable role-based dashboards.',
      'Owned architecture and implementation of an internal HR SaaS platform managing recruitment pipelines, onboarding workflows, and employee performance tracking.',
      'Optimized backend systems and model-serving workflows, significantly reducing server load and improving inference efficiency.',
      'Contributed to LLM integration, automation tooling, and performance optimization for production-scale deployments.',
      'Worked closely with product and strategy teams to translate AI research into deployable business solutions.',
    ],
    tech: ['LLMs', 'Python', 'FastAPI', 'Node.js', 'REST APIs', 'Role-based Dashboards', 'Automation'],
    current: true,
  },
  {
    id: 2,
    company: 'Binary Keeda',
    role: 'Full Stack Intern',
    period: 'Aug 2025 – Dec 2025',
    location: 'Dehradun',
    type: 'internship',
    description: [
      'Contributed to backend development of an AI-powered coding assessment and evaluation platform.',
      'Designed and implemented services for automated question generation, candidate evaluation, and structured result storage.',
      'Developed rubric-based grading engine with JSON scoring, feedback generation, and integrity validation mechanism.',
      'Integrated AI-based monitoring features including OpenCV eye-tracking and embedding-based plagiarism detection.',
    ],
    tech: ['Python', 'FastAPI', 'OpenCV', 'Embeddings', 'JSON Schema', 'LLMs', 'Node.js'],
    current: false,
  },
  {
    id: 3,
    company: 'IBM',
    role: 'AI & ML Intern',
    period: 'Jun 2025 – Jul 2025',
    location: 'Noida',
    type: 'internship',
    description: [
      'Developed a cloud-native Smart Irrigation system leveraging AWS IoT Core, Lambda, DynamoDB, and SNS.',
      'Simulated real-time MQTT-based sensor data and implemented automated alerting workflows using AWS services.',
      'Built a Streamlit-based monitoring interface and integrated Amazon QuickSight for advanced analytics and real-time visual reporting.',
    ],
    tech: ['AWS IoT Core', 'Lambda', 'DynamoDB', 'SNS', 'Streamlit', 'QuickSight', 'MQTT', 'Python'],
    current: false,
  },
];
