import {
  ShieldCheck,
  Code2,
  Activity,
  Layers,
  CheckCircle2,
  Lock,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { siteConfig } from '@/lib/site';

const features = [
  {
    icon: <Lock className="h-8 w-8" />,
    title: 'Security & Data Privacy',
    description:
      'Solutions can include role-based access controls, data isolation, auditability, and security controls based on the agreed project requirements and deployment environment.',
  },
  {
    icon: <Code2 className="h-8 w-8" />,
    title: 'Clear Deliverable Ownership',
    description:
      'Ownership and licensing of custom deliverables are defined in the signed agreement, while third-party and pre-existing components remain subject to their respective terms.',
  },
  {
    icon: <Activity className="h-8 w-8" />,
    title: 'Production Monitoring',
    description:
      'Monitoring, latency evaluation, and model-performance tracking options are available where required by the project.',
  },
  {
    icon: <Layers className="h-8 w-8" />,
    title: 'Scalable Architecture',
    description:
      'Architectures can be designed for scalable cloud deployment based on expected usage, reliability needs, integrations, and operational constraints.',
  },
  {
    icon: <CheckCircle2 className="h-8 w-8" />,
    title: 'Transparent Delivery',
    description:
      'Milestone-based progress, clear technical documentation, and weekly engineering syncs.',
  },
  {
    icon: <ShieldCheck className="h-8 w-8" />,
    title: 'Human Oversight',
    description:
      'AI systems engineered with human-in-the-loop validation, safety guardrails, and audit trails.',
  },
];

export default function WhyChooseUs() {
  return (
    <section id="about" className="py-20 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <Badge variant="secondary">Engineering Excellence</Badge>
          <h2 className="mt-4 font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Why Technology Leaders Partner With {siteConfig.name}
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            We focus on production quality, maintainability, and measurable business value over superficial AI demos.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(feature => (
            <div
              key={feature.title}
              className="flex items-start space-x-4 rounded-lg p-4 transition-colors hover:bg-secondary/50"
            >
              <div className="mt-1 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                {feature.icon}
              </div>
              <div>
                <h3 className="text-lg font-semibold">{feature.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
            <Button asChild>
                <Link href="/about">Read About Our Engineering Practice</Link>
            </Button>
        </div>
      </div>
    </section>
  );
}
