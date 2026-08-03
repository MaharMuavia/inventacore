import { PlaceHolderImages } from '@/lib/placeholder-images';

export interface ProjectItem {
  slug: string;
  title: string;
  category: string;
  type: string;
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

export const allProjects: ProjectItem[] = [
  {
    slug: 'sales-analytics-platform',
    title: 'Executive Sales Analytics Platform',
    category: 'Data Analytics',
    type: 'Commercial Project',
    problem:
      'A retail business needed centralized visibility across multi-regional sales performance, product profitability, and customer cohort trends.',
    solution:
      'Cleaned raw transactional data, modeled dimensional SQL schemas, built real-time interactive dashboards, and automated weekly executive summaries.',
    tools: ['Python', 'Pandas', 'Power BI', 'PostgreSQL', 'FastAPI'],
    outcome: 'Delivered unified 360° visibility over revenue drivers, improving marketing spend efficiency across sales regions.',
    serviceLink: '/services/data-analytics',
    image: PlaceHolderImages.find(i => i.id === 'portfolio-dashboard'),
  },
  {
    slug: 'customer-churn-prediction',
    title: 'Customer Churn Prediction Engine',
    category: 'Machine Learning',
    type: 'Commercial Project',
    problem: 'An enterprise service provider needed to proactively identify customers showing high probability of cancellation.',
    solution:
      'Engineered behavioral features, benchmarked XGBoost and Random Forest models, and integrated automated risk scoring into the team CRM.',
    tools: ['Python', 'Scikit-learn', 'XGBoost', 'PostgreSQL', 'Docker'],
    outcome: 'Identified at-risk accounts with high classification accuracy, allowing customer success teams to initiate targeted retention campaigns.',
    serviceLink: '/services/machine-learning-development',
    image: PlaceHolderImages.find(i => i.id === 'portfolio-churn'),
  },
  {
    slug: 'ai-data-analyst-agent',
    title: 'Conversational AI Data Analyst Agent',
    category: 'AI Agent Development',
    type: 'Engineering Prototype',
    problem:
      'Non-technical business stakeholders required instant data insights without submitting manual SQL request tickets.',
    solution:
      'Architected an LLM agent with custom code-execution tools to inspect CSV datasets, execute Pandas transformations, and generate charts from natural language questions.',
    tools: ['OpenAI API', 'LangChain', 'Python', 'FastAPI', 'React'],
    outcome: 'Accelerated analytical turnarounds from hours to seconds for internal operators.',
    serviceLink: '/services/ai-agent-development',
    image: PlaceHolderImages.find(i => i.id === 'portfolio-ai-analyst'),
  },
  {
    slug: 'industrial-anomaly-detection',
    title: 'Real-Time Industrial Anomaly Detection',
    category: 'Machine Learning',
    type: 'Proof of Concept',
    problem: 'Identify operational outliers and equipment anomalies from high-frequency sensor streams in a manufacturing setting.',
    solution: 'Engineered an unsupervised Isolation Forest anomaly detection pipeline running on streaming telemetry data with automated alert thresholds.',
    tools: ['Scikit-learn', 'Kafka', 'Python', 'Grafana', 'Docker'],
    outcome: 'Demonstrated automated detection of equipment degradation patterns prior to physical failure.',
    serviceLink: '/services/machine-learning-development',
    image: PlaceHolderImages.find(i => i.id === 'portfolio-anomaly'),
  },
  {
    slug: 'b2b-customer-portal',
    title: 'Cloud-Native B2B Customer Portal',
    category: 'Custom Software',
    type: 'Commercial Project',
    problem:
      'A regional business required an online portal for client order placement, document access, and automated invoice tracking.',
    solution:
      'Developed a responsive Next.js application with secure authentication, cloud document uploads, and Stripe payment gateway integration.',
    tools: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    outcome: 'Streamlined client intake and reduced manual order processing overhead.',
    serviceLink: '/services/custom-software-development',
    image: PlaceHolderImages.find(i => i.id === 'portfolio-smb-website'),
  },
  {
    slug: 'warehouse-inventory-system',
    title: 'Automated Warehouse Inventory System',
    category: 'Custom Software',
    type: 'Commercial Project',
    problem: 'A distribution operator faced manual inventory discrepancies, stockout risks, and inefficient supplier reordering.',
    solution: 'Engineered a cloud management dashboard with real-time stock tracking, automatic reorder threshold alerts, and supplier management.',
    tools: ['Next.js', 'React', 'Supabase', 'Node.js', 'Recharts'],
    outcome: 'Eliminated manual tracking errors and established real-time inventory auditability.',
    serviceLink: '/services/custom-software-development',
    image: PlaceHolderImages.find(i => i.id === 'portfolio-inventory'),
  },
];
