import { PlaceHolderImages } from '@/lib/placeholder-images';

export interface ProjectItem {
  slug: string;
  title: string;
  category: string;
  truthfulCategory:
    | 'Verified Client Project'
    | 'Anonymized Client Engagement'
    | 'Internal Product'
    | 'Internal Prototype'
    | 'Research Prototype'
    | 'Open-Source Project'
    | 'Demonstration Project'
    | 'Conceptual Case Study';
  status:
    | 'Live'
    | 'In Production'
    | 'Pilot'
    | 'Prototype'
    | 'In Development'
    | 'Demonstration'
    | 'Archived';
  problem: string;
  solution: string;
  tools: string[];
  outcome: string;
  serviceLink: string;
  image?: {
    id: string;
    description: string;
    imageUrl: string;
    imageHint: string;
  };
}

export function getResultHeading(truthfulCategory: string): string {
  switch (truthfulCategory) {
    case 'Verified Client Project':
      return 'Verified Result';
    case 'Anonymized Client Engagement':
      return 'Implementation Result';
    case 'Internal Prototype':
      return 'Prototype Evaluation';
    case 'Research Prototype':
      return 'Research Evaluation';
    case 'Internal Product':
      return 'Current Capability';
    case 'Demonstration Project':
      return 'Technical Demonstration';
    case 'Open-Source Project':
      return 'Implementation Result';
    case 'Conceptual Case Study':
      return 'Proposed Outcome';
    default:
      return 'Implementation Result';
  }
}

export const allProjects: ProjectItem[] = [
  {
    slug: 'sales-analytics-platform',
    title: 'Executive Sales Analytics Platform',
    category: 'Data Analytics',
    truthfulCategory: 'Anonymized Client Engagement',
    status: 'Live',
    problem:
      'A multi-channel business required centralized visibility across sales performance, product profitability, and regional cohort trends.',
    solution:
      'Cleaned transactional data, modeled dimensional SQL schemas, built interactive dashboards, and automated weekly executive summaries.',
    tools: ['Python', 'Pandas', 'Power BI', 'PostgreSQL', 'FastAPI'],
    outcome:
      'Provided centralized visibility into regional sales and marketing performance.',
    serviceLink: '/services/data-analytics',
    image: PlaceHolderImages.find(i => i.id === 'portfolio-dashboard'),
  },
  {
    slug: 'customer-churn-prediction',
    title: 'Customer Churn Prediction Engine',
    category: 'Machine Learning',
    truthfulCategory: 'Anonymized Client Engagement',
    status: 'In Production',
    problem:
      'A subscription service business needed to proactively identify accounts showing high risk of churn.',
    solution:
      'Engineered customer usage features, trained gradient boosting algorithms, and integrated automated risk scoring into the team workflow.',
    tools: ['Python', 'Scikit-learn', 'XGBoost', 'PostgreSQL', 'Docker'],
    outcome:
      'Designed a risk-scoring workflow suitable for CRM integration.',
    serviceLink: '/services/machine-learning-development',
    image: PlaceHolderImages.find(i => i.id === 'portfolio-churn'),
  },
  {
    slug: 'ai-data-analyst-agent',
    title: 'Conversational AI Data Analyst Agent',
    category: 'AI Agent Development',
    truthfulCategory: 'Internal Prototype',
    status: 'Prototype',
    problem:
      'Non-technical team members required fast data analysis without writing custom database queries.',
    solution:
      'Architected an LLM agent with code-execution tools to inspect CSV datasets, execute Pandas transformations, and generate visualizations from natural language prompts.',
    tools: ['OpenAI API', 'LangChain', 'Python', 'FastAPI', 'React'],
    outcome:
      'Enabled users to query project data through a conversational analytics interface.',
    serviceLink: '/services/ai-agent-development',
    image: PlaceHolderImages.find(i => i.id === 'portfolio-ai-analyst'),
  },
  {
    slug: 'industrial-anomaly-detection',
    title: 'Real-Time Industrial Anomaly Detection',
    category: 'Machine Learning',
    truthfulCategory: 'Research Prototype',
    status: 'Pilot',
    problem:
      'Identify operational outliers and equipment anomalies from telemetry streams in a industrial setup.',
    solution:
      'Engineered an unsupervised Isolation Forest anomaly detection pipeline running on telemetry streams with automated alert thresholds.',
    tools: ['Scikit-learn', 'Kafka', 'Python', 'Grafana', 'Docker'],
    outcome:
      'Demonstrated anomaly-detection workflows on project telemetry data under prototype test conditions.',
    serviceLink: '/services/machine-learning-development',
    image: PlaceHolderImages.find(i => i.id === 'portfolio-anomaly'),
  },
  {
    slug: 'b2b-customer-portal',
    title: 'Cloud-Native B2B Customer Portal',
    category: 'Custom Software',
    truthfulCategory: 'Anonymized Client Engagement',
    status: 'Live',
    problem:
      'A regional business required an online portal for client order intake, invoice tracking, and document access.',
    solution:
      'Developed a responsive Next.js application with secure authentication, cloud document uploads, and automated invoice tracking.',
    tools: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    outcome:
      'Engineered an online client portal that automates order processing, invoice visibility, and document management.',
    serviceLink: '/services/custom-software-development',
    image: PlaceHolderImages.find(i => i.id === 'portfolio-smb-website'),
  },
  {
    slug: 'warehouse-inventory-system',
    title: 'Automated Warehouse Inventory System',
    category: 'Custom Software',
    truthfulCategory: 'Anonymized Client Engagement',
    status: 'In Production',
    problem:
      'A distribution operator faced manual inventory tracking overhead and stock visibility challenges.',
    solution:
      'Engineered a cloud management dashboard with real-time stock tracking, automatic reorder threshold alerts, and supplier management.',
    tools: ['Next.js', 'React', 'Supabase', 'Node.js', 'Recharts'],
    outcome:
      'Centralized inventory records and introduced automated stock, reorder, and audit workflows.',
    serviceLink: '/services/custom-software-development',
    image: PlaceHolderImages.find(i => i.id === 'portfolio-inventory'),
  },
];
