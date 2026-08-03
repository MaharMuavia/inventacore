import {
  FileText,
  Cpu,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const steps = [
  {
    icon: <FileText className="h-8 w-8" />,
    name: 'Discovery & Feasibility',
    description: 'Analyze requirements, evaluate data readiness, and design solution architecture.',
  },
  {
    icon: <Cpu className="h-8 w-8" />,
    name: 'Data & AI Development',
    description: 'Build pipelines, train models, develop agents, and create application logic.',
  },
  {
    icon: <Layers className="h-8 w-8" />,
    name: 'Integration & Testing',
    description: 'Rigorous integration, validation, security checks, and user acceptance testing.',
  },
  {
    icon: <ShieldCheck className="h-8 w-8" />,
    name: 'Production Deployment',
    description: 'Deploy to cloud infrastructure with real-time monitoring and ongoing optimization.',
  },
];

export default function HowItWorks() {
  return (
    <section id="process" className="bg-secondary/50 py-20 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <Badge variant="outline">Our Delivery Process</Badge>
          <h2 className="mt-4 font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Structured Engineering Approach
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            From initial strategy to secure deployment, we deliver robust AI systems with transparent milestones.
          </p>
        </div>

        <div className="relative mt-16">
          <div
            className="absolute left-1/2 top-1/2 hidden h-1 w-full -translate-x-1/2 -translate-y-1/2 lg:block"
            aria-hidden="true"
          >
            <div className="h-full w-full bg-border" />
          </div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-4">
            {steps.map((step, index) => (
              <div
                key={step.name}
                className="relative flex flex-col items-center text-center"
              >
                <div className="relative flex h-20 w-20 items-center justify-center rounded-full border-2 border-primary bg-background shadow-lg">
                  <span className="text-primary">{step.icon}</span>
                  <div className="absolute -top-3 flex h-8 w-8 items-center justify-center rounded-full border-2 border-border bg-secondary text-lg font-bold text-primary">
                    {index + 1}
                  </div>
                </div>
                <h3 className="mt-6 text-lg font-semibold text-foreground">
                  {step.name}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
