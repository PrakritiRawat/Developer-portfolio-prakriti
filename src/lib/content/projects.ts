export interface Project {
  id: number;
  name: string;
  description: string;
  tech: string[];
  github?: string;
  live?: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: 1,
    name: 'AI News Intelligence Engine',
    description: 'LLM-based content automation platform aggregating multi-source news data, running NLP pipelines for semantic analysis & summarization, and generating LinkedIn posts + long-form articles via a Journalist AI Agent.',
    tech: ['Python', 'LLM APIs', 'RAG', 'NLP', 'AI Agents', 'Prompt Engineering'],
    github: 'https://github.com/PrakritiRawat',
    featured: true,
  },
  {
    id: 2,
    name: 'RecruitDesk',
    description: 'LLM-based interactive interview system with automated resume/JD parsing, competency-based question generation, rubric-driven JSON grading, and structured evaluation storage with full auditability.',
    tech: ['Python', 'LLM APIs', 'FastAPI', 'JSON Schema', 'AI Agents', 'LLM Orchestration'],
    github: 'https://github.com/PrakritiRawat',
    featured: true,
  },
  {
    id: 3,
    name: 'Cloud Cost Optimizer',
    description: 'AI-powered FinOps platform integrating with AWS accounts via STS AssumeRole to analyze real-time infrastructure metrics, recommend compute purchasing models, and surface cost anomalies via a natural-language AI assistant.',
    tech: ['AWS', 'Terraform', 'CloudWatch', 'SNS', 'Node.js', 'IaC', 'FinOps'],
    github: 'https://github.com/PrakritiRawat',
    featured: true,
  },
  {
    id: 4,
    name: 'DINOv3 Brain Tumor Analysis',
    description: 'Domain-adaptive Vision Transformer (DINOv3 + LoRA) for joint brain tumor classification and segmentation. Achieved 98% test accuracy, Dice=0.87, IoU=0.78. Validated on BRISC-2025 and BraTS benchmarks. Under IEEE review.',
    tech: ['PyTorch', 'DINOv3', 'LoRA', 'Vision Transformers', 'Computer Vision', 'Medical AI'],
    github: 'https://github.com/PrakritiRawat',
    featured: true,
  },
  {
    id: 5,
    name: 'Smart Irrigation System',
    description: 'Cloud-native IoT platform built at IBM using AWS IoT Core with real-time MQTT sensor simulation, automated SNS alerting, Streamlit monitoring dashboard, and Amazon QuickSight analytics.',
    tech: ['AWS IoT Core', 'Lambda', 'DynamoDB', 'SNS', 'Streamlit', 'QuickSight', 'MQTT'],
    github: 'https://github.com/PrakritiRawat',
    featured: false,
  },
];
