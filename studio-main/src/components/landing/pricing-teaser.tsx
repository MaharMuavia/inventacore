import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Check, ChevronRight } from 'lucide-react';
import Link from 'next/link';

const tiers = [
  {
    name: 'Discovery & AI Strategy',
    description: 'For business analysis, feasibility studies, and architecture planning.',
    features: [
      'Technical feasibility assessment',
      'Data readiness audit',
      'AI architecture roadmap',
      'Fixed-scope consulting report',
    ],
  },
  {
    name: 'MVP & Prototype Development',
    description: 'For startups & product teams validating AI capabilities.',
    features: [
      'Functional prototype / proof of concept',
      'Core LLM / ML integration',
      'API & web dashboard framework',
      'User feedback & iteration',
    ],
  },
  {
    name: 'Production AI System',
    description: 'For organizations deploying secure, scalable AI into operations.',
    features: [
      'Full-stack AI application & agent tools',
      'Scalable cloud pipeline & database',
      'Role-based access & security compliance',
      'SLA-backed deployment & support',
    ],
  },
];

export default function PricingTeaser() {
  return (
    <section id="pricing" className="py-20 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Flexible Commercial Engagement Models
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Structured engagements tailored to your project stage, technical complexity, and timeline.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {tiers.map(tier => (
            <Card
              key={tier.name}
              className={`flex flex-col ${
                tier.name === 'MVP & Prototype Development'
                  ? 'border-primary shadow-2xl shadow-primary/10'
                  : ''
              }`}
            >
              <CardHeader className="flex-grow">
                <CardTitle className="font-headline">{tier.name}</CardTitle>
                <CardDescription className="leading-relaxed mt-1">{tier.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-3 text-sm">
                  {tier.features.map(feature => (
                    <li key={feature} className="flex items-start">
                      <Check className="mr-2 h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button
                  asChild
                  className="w-full"
                  variant={
                    tier.name === 'MVP & Prototype Development' ? 'default' : 'outline'
                  }
                >
                  <Link href="/custom-quote">Request Estimate</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
         <div className="mt-12 text-center">
          <Button asChild variant="ghost" className="h-auto min-h-10 max-w-full whitespace-normal text-center">
            <Link href="/pricing">View Detailed Engagement Framework <ChevronRight className="ml-1 h-4 w-4" /></Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
