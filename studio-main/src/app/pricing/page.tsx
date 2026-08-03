import { Metadata } from 'next';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Check, ShieldCheck, ChevronRight, Lock } from 'lucide-react';
import Link from 'next/link';
import { SchemaMarkup } from '@/components/SchemaMarkup';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    absolute: 'AI Development Engagement Models | InventaCore AI',
  },
  description:
    'Flexible engagement models for AI and software engineering projects: Discovery & Strategy, Prototype/POC, MVP Development, Production AI Systems, and Dedicated Partnerships.',
  alternates: {
    canonical: `${siteConfig.url}/pricing`,
  },
  openGraph: {
    title: 'AI Development Engagement Models | InventaCore AI',
    description:
      'Flexible engagement models for AI and software engineering projects: Discovery & Strategy, Prototype/POC, MVP Development, Production AI Systems, and Dedicated Partnerships.',
    url: `${siteConfig.url}/pricing`,
    siteName: siteConfig.name,
    type: 'website',
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: 'InventaCore AI Engagement Models',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Development Engagement Models | InventaCore AI',
    description:
      'Flexible engagement models for AI and software engineering projects: Discovery & Strategy, Prototype/POC, MVP Development, Production AI Systems, and Dedicated Partnerships.',
  },
};

const engagementModels = [
  {
    name: 'AI Discovery & Strategy',
    pricingLabel: 'Fixed-Scope Engagement',
    suitableFor: [
      'AI opportunity assessment',
      'Business-process analysis',
      'Data readiness audit',
      'Technical feasibility',
      'Architecture planning',
      'Implementation roadmap',
      'Risk analysis',
    ],
    deliverables: [
      'Discovery workshops',
      'Requirements document',
      'Feasibility assessment',
      'High-level architecture',
      'Delivery roadmap',
      'Cost and timeline estimate',
    ],
    popular: false,
    ctaText: 'Book a Discovery Session',
    ctaLink: '/free-consultation',
  },
  {
    name: 'Prototype or Proof of Concept',
    pricingLabel: 'Custom Estimate',
    suitableFor: [
      'Validating an AI use case',
      'Testing models',
      'Testing available data',
      'Evaluating integrations',
      'Demonstrating technical feasibility',
    ],
    deliverables: [
      'Limited-scope prototype',
      'Evaluation results',
      'Technical findings',
      'Known limitations',
      'Recommendation for production',
    ],
    popular: true,
    ctaText: 'Discuss a Proof of Concept',
    ctaLink: '/custom-quote',
  },
  {
    name: 'MVP Development',
    pricingLabel: 'Custom Scope',
    suitableFor: [
      'AI products',
      'Internal tools',
      'LLM applications',
      'AI agents',
      'Analytics platforms',
      'Workflow automation',
      'Startup products',
    ],
    deliverables: [
      'Product scope',
      'Architecture',
      'Application development',
      'Integrations',
      'Testing',
      'Deployment',
      'Technical documentation',
    ],
    popular: false,
    ctaText: 'Plan an MVP',
    ctaLink: '/custom-quote',
  },
  {
    name: 'Production AI System',
    pricingLabel: 'Custom Estimate',
    suitableFor: [
      'Secure deployment',
      'Business-critical integrations',
      'Access control',
      'Monitoring & observability',
      'Reliability & failover',
      'Model evaluation',
      'Operational workflows',
      'Scaling',
    ],
    deliverables: [
      'Production architecture',
      'Secure implementation',
      'Testing & benchmarking',
      'Deployment configuration',
      'Monitoring setup',
      'Documentation',
      'Support plan',
    ],
    popular: false,
    ctaText: 'Request a Technical Estimate',
    ctaLink: '/custom-quote',
  },
  {
    name: 'Dedicated Engineering Partnership',
    pricingLabel: 'Monthly Engineering Partnership',
    suitableFor: [
      'Ongoing product development',
      'Maintenance & updates',
      'Continuous iteration',
      'AI feature expansion',
      'Data-platform expansion',
      'Model monitoring',
      'New integrations',
    ],
    deliverables: [
      'Agreed monthly capacity',
      'Defined backlog priorities',
      'Delivery reporting',
      'Ongoing engineering support',
      'Product and architecture continuity',
    ],
    popular: false,
    ctaText: 'Discuss a Long-Term Partnership',
    ctaLink: '/contact',
  },
];

const processSteps = [
  'Submit your technical requirements or project idea',
  'Technical assessment with InventaCore AI engineers',
  'Architecture, feasibility, and risk analysis',
  'Clear scope of work & milestone-based estimate',
  'Sprint execution with continuous technical updates',
];

const legalPoints = [
  'Mutual NDAs available before technical discussions',
  'Deliverable ownership defined in signed agreements',
  'Secure cloud deployment in your cloud environment',
  'Defined post-launch support & maintenance options',
  'Comprehensive documentation & codebase handover',
  'Direct technical communication throughout delivery',
];

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Pricing',
      item: `${siteConfig.url}/pricing`,
    },
  ],
};

export default function PricingPage() {
  const pricingSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'InventaCore AI Engagement Models',
    description:
      'Flexible engagement options for AI and software engineering projects',
    itemListElement: engagementModels.map((model, index) => ({
      '@type': 'Offer',
      position: index + 1,
      name: model.name,
      description: `B2B Engagement Model: ${model.name}. Suitable for ${model.suitableFor.slice(0, 3).join(', ')}.`,
      seller: { '@type': 'Organization', name: siteConfig.name },
    })),
  };

  return (
    <>
      <SchemaMarkup
        schemas={[
          { id: 'pricing-schema', schema: pricingSchema },
          { id: 'breadcrumb-schema-pricing', schema: breadcrumbSchema },
        ]}
      />

      {/* Hero Section */}
      <section className="w-full py-20 md:py-32 bg-secondary/30">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Flexible Engagement Models for AI and Software Projects
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg leading-8 text-muted-foreground md:text-xl">
            Every AI project has different requirements, risks, data constraints, and integration needs. We provide clear engagement options after understanding the business problem and technical scope.
          </p>
        </div>
      </section>

      {/* Engagement Models */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {engagementModels.map(model => (
              <Card
                key={model.name}
                className={`flex flex-col transform-gpu transition-all duration-300 ease-in-out hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20 ${
                  model.popular
                    ? 'border-2 border-primary shadow-2xl shadow-primary/10'
                    : ''
                }`}
              >
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle className="font-headline text-xl font-bold">
                      {model.name}
                    </CardTitle>
                    {model.popular && (
                      <div className="bg-primary text-primary-foreground text-xs font-bold uppercase tracking-wider rounded-full px-3 py-1">
                        Recommended
                      </div>
                    )}
                  </div>
                  <div className="mt-3 mb-1">
                    <span className="text-sm font-bold text-primary uppercase tracking-wider">{model.pricingLabel}</span>
                  </div>
                </CardHeader>
                <CardContent className="flex-grow space-y-6">
                  <div>
                    <h4 className="font-semibold text-xs uppercase tracking-wider text-muted-foreground mb-3">Suitable For:</h4>
                    <ul className="space-y-1.5 text-sm">
                      {model.suitableFor.map(item => (
                        <li key={item} className="flex items-start">
                          <ChevronRight className="mr-2 h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-xs uppercase tracking-wider text-muted-foreground mb-3">Key Deliverables:</h4>
                    <ul className="space-y-1.5 text-sm">
                      {model.deliverables.map(feature => (
                        <li key={feature} className="flex items-start">
                          <Check className="mr-2 h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button asChild className="w-full" size="lg" variant={model.popular ? 'default' : 'outline'}>
                    <Link href={model.ctaLink}>
                      {model.ctaText}
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Scoped Engagement Models */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-headline text-3xl font-bold">
            Tailored Technical Proposals
          </h2>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
            Custom technical proposals ensure that estimates match data complexity, architectural security, model evaluation requirements, and delivery milestones.
          </p>
        </div>
      </section>

      {/* What Happens Next */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="font-headline text-3xl font-bold">
              Engineering Delivery Lifecycle
            </h2>
          </div>
          <div className="mt-12 max-w-2xl mx-auto">
            <ol className="space-y-4">
              {processSteps.map((step, index) => (
                <li key={step} className="flex items-center">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold mr-4">
                    {index + 1}
                  </span>
                  <span className="text-lg">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Trust & Legal Standards */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl font-bold">
              Contractual &amp; Technical Standards
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {legalPoints.map((point) => (
              <div key={point} className="flex items-start gap-3 p-4 rounded-lg bg-card border">
                <ShieldCheck className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <p className="text-sm font-medium text-muted-foreground leading-snug">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-headline text-3xl font-bold">
            Need Guidance Selecting the Right Engagement Model?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Speak with our engineering team to evaluate feasibility, data readiness, and delivery timelines.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button asChild size="lg">
              <Link href="/free-consultation">Book an AI Consultation</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
