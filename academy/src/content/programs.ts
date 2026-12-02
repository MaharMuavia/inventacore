export const learningPaths = [
  {
    title: 'Vibe Coding & AI-Assisted Engineering',
    description: 'Use coding agents to build software, review their changes, and verify what you ship.',
    outcome: 'Build, test, and deploy a full-stack SaaS application.',
  },
  {
    title: 'Agentic AI Engineering',
    description: 'Design agents that use approved tools with evaluation, recovery, and human oversight.',
    outcome: 'Build a multi-step agent that works with authorized external tools.',
  },
  {
    title: 'AI Business Automation',
    description: 'Connect business systems with APIs, webhooks, and dependable automation workflows.',
    outcome: 'Build an end-to-end workflow that handles retries and partial failures.',
  },
] as const;

export const learningMethod = [
  { title: 'Learn', description: 'Understand the problem and choose the tools.' },
  { title: 'Build', description: 'Create a working solution from requirements.' },
  { title: 'Test', description: 'Measure behavior and fix failures.' },
  { title: 'Deploy', description: 'Run it in a real or controlled environment.' },
  { title: 'Demonstrate', description: 'Explain the result and the decisions behind it.' },
  { title: 'Improve', description: 'Use feedback to make the next version better.' },
  { title: 'Grow', description: 'Apply what you learned to the next project.' },
] as const;

type Membership = {
  name: 'Free' | 'Plus' | 'Pro';
  purpose: string;
  monthlyPkr: number;
  features: readonly string[];
};

export const memberships: readonly Membership[] = [
  {
    name: 'Free',
    purpose: 'Explore AI',
    monthlyPkr: 0,
    features: ['Selected introductory lessons and beginner projects', 'A basic learning roadmap', 'Selected challenges and AI Radar updates'],
  },
  {
    name: 'Plus',
    purpose: 'Become an AI Builder',
    monthlyPkr: 3500,
    features: ['Everything in Free', 'Standard learning library and project templates', 'Weekly group workshops and group mentorship', 'Project feedback and verified completion certificates'],
  },
  {
    name: 'Pro',
    purpose: 'Accelerate Your Career',
    monthlyPkr: 8500,
    features: ['Everything in Plus', 'Two private 30-minute mentorship sessions per billing month', 'One detailed career or portfolio review per billing month', 'Mock interviews and a personalized career roadmap'],
  },
];

export const elite = {
  name: 'Forward Deployed Engineer',
  headline: 'Become the Engineer Who Turns Complex Business Problems Into Powerful AI Solutions.',
  tagline: 'Engineer Solutions. Deploy Intelligence. Deliver Impact.',
  durationWeeks: 16,
  pricing: 'Price on Request',
  curriculum: [
    {
      weeks: '1–2',
      title: 'Engineering Foundations and AI-Assisted Development',
      topics: 'Python, TypeScript, HTTP APIs, SQL, databases, Git, Linux, Docker, coding agents, code review, debugging, testing, and deployment.',
      outcome: 'Build, test, and deploy a full-stack application.',
    },
    {
      weeks: '3–4',
      title: 'Applied AI and LLM Engineering',
      topics: 'Model selection, prompt and context engineering, structured outputs, embeddings, vector databases, hybrid retrieval, document processing, evaluation, latency, and cost.',
      outcome: 'Build a knowledge assistant and measure retrieval and answer quality.',
    },
    {
      weeks: '5–6',
      title: 'Agentic AI and Multi-Agent Engineering',
      topics: 'Tool calling, agent state, planning, multi-agent orchestration, Model Context Protocol, human approval, error recovery, evaluation, and observability.',
      outcome: 'Build a multi-agent application that interacts with authorized external systems.',
    },
    {
      weeks: '7–8',
      title: 'Enterprise Integration and Intelligent Automation',
      topics: 'Enterprise APIs, OAuth, CRM and ERP systems, webhooks, n8n, background jobs, event-driven workflows, retries, idempotency, and partial failures.',
      outcome: 'Connect multiple business systems in an AI-powered workflow.',
    },
    {
      weeks: '9–10',
      title: 'Forward Deployed Engineering and Customer Discovery',
      topics: 'Stakeholder interviews, workflow mapping, technical proposals, prototyping, customer demonstrations, scope management, impact estimation, and handover.',
      outcome: 'Run a simulated or authorized discovery engagement and write a technical proposal.',
    },
    {
      weeks: '11–12',
      title: 'Enterprise AI Safety, Security and Reliability',
      topics: 'Authentication, authorization, prompt-injection defense, secrets and data protection, secure tool execution, evaluation, audit logs, and incident response.',
      outcome: 'Assess the security and reliability of an AI solution and apply mitigations.',
    },
    {
      weeks: '13–14',
      title: 'Cloud Deployment and Production Operations',
      topics: 'Cloud and container architecture, CI/CD, production databases, OpenTelemetry, tracing, monitoring, performance, deployment strategies, and operating costs.',
      outcome: 'Deploy and document an AI solution in a controlled production-like environment.',
    },
    {
      weeks: '15–16',
      title: 'Enterprise Capstone and Professional Preparation',
      topics: 'Discovery, requirements, success metrics, architecture, implementation, security, evaluation, deployment, presentation, and operational handover.',
      outcome: 'Deliver an enterprise-oriented project and a portfolio case study.',
    },
  ],
} as const;
