import {
  Bot,
  BrainCircuit,
  Cpu,
  Database,
  LineChart,
  Workflow,
} from 'lucide-react';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '../ui/button';

const services = [
  {
    icon: Bot,
    title: 'AI Agent Development',
    description:
      'Design and deploy AI agents that reason, use tools, access approved business data, automate workflows, and operate with human oversight.',
    link: '/services/ai-agent-development',
  },
  {
    icon: BrainCircuit,
    title: 'Generative AI and LLM Applications',
    description:
      'Build secure LLM-powered applications, retrieval-augmented generation systems, knowledge assistants, and domain-specific AI tools.',
    link: '/services/generative-ai-development',
  },
  {
    icon: Cpu,
    title: 'Machine Learning Development',
    description:
      'Develop forecasting, classification, recommendation, anomaly detection, and predictive systems designed for real operational use.',
    link: '/services/machine-learning-development',
  },
  {
    icon: Database,
    title: 'Data Engineering',
    description:
      'Create reliable data pipelines, warehouses, integrations, and processing systems that prepare business data for analytics and AI.',
    link: '/services/data-engineering',
  },
  {
    icon: LineChart,
    title: 'Data Analytics Platforms',
    description:
      'Build decision-support dashboards, business intelligence systems, KPI platforms, and custom analytics applications.',
    link: '/services/data-analytics',
  },
  {
    icon: Workflow,
    title: 'AI Automation',
    description:
      'Automate repetitive business processes using AI, workflow orchestration, system integrations, and controlled human approval.',
    link: '/services/ai-automation',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Core AI &amp; Software Engineering Services
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Production-ready technology solutions tailored for startups, growth-stage businesses, enterprise teams, and research organizations.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map(service => {
            const Icon = service.icon;

            return (
              <Card
                key={service.title}
                className="group flex flex-col transform-gpu bg-card/50 transition-all duration-300 ease-in-out hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20"
              >
                <CardHeader className="flex flex-col items-center text-center">
                  <div className="mb-4 rounded-full bg-primary/10 p-4 transition-all duration-300 ease-in-out group-hover:scale-110 group-hover:bg-primary/20">
                    <Icon className="h-10 w-10 text-primary" />
                  </div>
                  <CardTitle className="font-headline text-xl font-semibold">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-grow text-center">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                </CardContent>
                <CardFooter>
                  <Button asChild className="w-full" variant="outline">
                    <Link href={service.link}>Explore Service</Link>
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
