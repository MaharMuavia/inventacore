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
import { Check, ShieldCheck, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { SchemaMarkup } from '@/components/SchemaMarkup';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    absolute: 'AI Development Pricing & Plans — From $2,000 | InventaCore',
  },
  description:
    'Transparent AI development pricing: AI MVP from $2K, custom ML models from $5K, enterprise AI from $25K. Free consultation included with every project.',
  alternates: {
    canonical: `${siteConfig.url}/pricing`,
  },
  openGraph: {
    title: 'AI Development Pricing & Plans — From $2,000 | InventaCore',
    description:
      'Transparent AI development pricing: AI MVP from $2K, custom ML models from $5K, enterprise AI from $25K. Free consultation included with every project.',
    url: `${siteConfig.url}/pricing`,
    siteName: siteConfig.name,
    type: 'website',
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: 'InventaCore Pricing',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Development Pricing & Plans — From $2,000 | InventaCore',
    description:
      'Transparent AI development pricing: AI MVP from $2K, custom ML models from $5K, enterprise AI from $25K. Free consultation included with every project.',
  },
};

const tiers = [
  {
    name: 'AI MVP / Starter',
    priceRange: '$2,000 – $10,000',
    for: 'For students, individuals & early-stage startups',
    includes: [
      'Data analysis & exploratory insights (EDA)',
      'Report generation & visualization',
      'Basic static or portfolio website',
      'Simple ML model (e.g. churn, classification)',
      'Email support & documentation',
    ],
    idealFor: ['Academic projects', 'Proof of concept', 'MVP validation'],
    popular: false,
  },
  {
    name: 'Custom ML / Professional',
    priceRange: '$5,000 – $25,000',
    for: 'For startups & researchers building production AI',
    includes: [
      'Everything in Starter',
      'Custom machine learning model development',
      'Business website + interactive dashboard',
      'API development & deployment',
      'Priority support & weekly updates',
    ],
    idealFor: ['Predictive systems', 'SaaS AI features', 'Business automation'],
    popular: true,
  },
  {
    name: 'Enterprise AI',
    priceRange: '$25,000+',
    for: 'For businesses needing scalable, production-grade AI',
    includes: [
      'Everything in Professional',
      'Custom LLM / AI agent development',
      'AI-powered automation & inventory systems',
      'Full-stack integration & cloud deployment',
      'Dedicated project manager & consultation',
    ],
    idealFor: [
      'Production AI pipelines',
      'Enterprise analytics platforms',
      'Custom multi-system integrations',
    ],
    popular: false,
  },
];

const processSteps = [
  'Submit your project details',
  'Free consultation with InventaCore',
  'Technical feasibility analysis',
  'Clear timeline & pricing proposal',
  'Project execution begins',
];

const transparencyPoints = [
    'No hidden charges — ever',
    'Milestone-based payments',
    '50% advance / 50% on delivery',
    'NDA available before discussions',
    'Full code & model ownership',
    'Post-delivery support included',
    '24-hour response guarantee',
    'Free initial consultation',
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
    name: 'InventaCore Pricing Plans',
    itemListElement: [
      {
        '@type': 'Offer',
        name: 'Starter Plan',
        description:
          'For students and individuals starting with data. Includes basic data analysis, EDA, report generation, and email support.',
        eligibleCustomerType: 'Students and Individuals',
        seller: { '@type': 'Organization', name: 'InventaCore' },
      },
      {
        '@type': 'Offer',
        name: 'Professional Plan',
        description:
          'For startups and researchers. Includes ML model development, dashboards, business website, and priority support.',
        eligibleCustomerType: 'Startups and Researchers',
        seller: { '@type': 'Organization', name: 'InventaCore' },
      },
      {
        '@type': 'Offer',
        name: 'Enterprise Plan',
        description:
          'For businesses needing scalable AI systems. Includes custom AI/LLM tools, API development, and dedicated consultation.',
        eligibleCustomerType: 'Enterprises and Large Businesses',
        seller: { '@type': 'Organization', name: 'InventaCore' },
      },
    ],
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
            Transparent AI Development Pricing
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg leading-8 text-muted-foreground md:text-xl">
            Clear, upfront pricing for every AI and data science project.
            Final cost is customized to your scope — these ranges give you a realistic starting point.
          </p>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {tiers.map(tier => (
              <Card
                key={tier.name}
                className={`flex flex-col transform-gpu transition-all duration-300 ease-in-out hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20 ${
                  tier.popular
                    ? 'border-2 border-primary shadow-2xl shadow-primary/10'
                    : ''
                }`}
              >
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle className="font-headline text-2xl">
                      {tier.name}
                    </CardTitle>
                    {tier.popular && (
                      <div className="bg-primary text-primary-foreground text-xs font-bold uppercase tracking-wider rounded-full px-3 py-1">
                        Most Popular
                      </div>
                    )}
                  </div>
                  <div className="mt-3 mb-1">
                    <span className="text-3xl font-bold text-primary">{tier.priceRange}</span>
                  </div>
                  <CardDescription>{tier.for}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow space-y-6">
                  <div>
                    <h4 className="font-semibold mb-2">Includes:</h4>
                    <ul className="space-y-2">
                      {tier.includes.map(feature => (
                        <li key={feature} className="flex items-start">
                          <Check className="mr-2 h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Ideal For:</h4>
                    <ul className="space-y-2">
                      {tier.idealFor.map(item => (
                        <li key={item} className="flex items-start">
                          <ChevronRight className="mr-2 h-5 w-5 text-muted-foreground flex-shrink-0 mt-0.5" />
                           <span className="text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button asChild className="w-full" size="lg">
                    <Link href="/custom-quote">
                      Request a Custom Quote
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Custom Pricing */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-headline text-3xl font-bold">
            Why Custom Pricing?
          </h2>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
            Every data and AI project is unique. Custom pricing ensures a fair,
            transparent, and value-driven engagement based on factors like
            dataset size, model complexity, and your specific timeline.
          </p>
        </div>
      </section>

      {/* What Happens Next */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="font-headline text-3xl font-bold">
              What Happens After You Request a Quote?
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

       {/* Trust & Transparency */}
        <section className="py-16 bg-secondary/30">
            <div className="container mx-auto px-4">
                 <div className="text-center">
                    <h2 className="font-headline text-3xl font-bold">
                        Trust & Transparency
                    </h2>
                </div>
                <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
                    {transparencyPoints.map((point) => (
                        <div key={point} className="flex flex-col items-center">
                            <ShieldCheck className="w-10 h-10 text-primary mb-2" />
                            <p className="font-semibold">{point}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-headline text-3xl font-bold">
            Not sure which plan fits your needs?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Let us understand your problem and recommend the best solution —
            free of cost.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button asChild size="lg">
              <Link href="/free-consultation">Get Free Consultation</Link>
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
