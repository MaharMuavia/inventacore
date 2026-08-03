import type { Metadata } from 'next';
import ServicesSection from '@/components/landing/services';
import { SchemaMarkup } from '@/components/SchemaMarkup';
import { siteConfig } from '@/lib/site';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: {
    absolute:
      'AI Development Services | Custom AI, ML & Data Engineering | InventaCore AI',
  },
  description:
    'Custom AI agent development, generative AI & LLM applications, machine learning, data engineering, analytics platforms, and AI automation for business.',
  alternates: {
    canonical: `${siteConfig.url}/services`,
  },
  openGraph: {
    title: 'AI Development Services | Custom AI, ML & Data Engineering | InventaCore AI',
    description:
      'Custom AI agent development, generative AI & LLM applications, machine learning, data engineering, analytics platforms, and AI automation for business.',
    url: `${siteConfig.url}/services`,
    siteName: siteConfig.name,
    type: 'website',
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: 'InventaCore AI Services Hub',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Development Services | Custom AI, ML & Data Engineering | InventaCore AI',
    description:
      'Custom AI agent development, generative AI & LLM applications, machine learning, data engineering, analytics platforms, and AI automation for business.',
    images: [siteConfig.ogImage],
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: siteConfig.url,
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Services',
      item: `${siteConfig.url}/services`,
    },
  ],
};

const servicesSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Custom AI Development & Engineering Services',
  provider: {
    '@type': 'Organization',
    name: siteConfig.name,
    url: siteConfig.url,
  },
  serviceType: 'AI Development, Machine Learning, Data Engineering, Software Automation',
  areaServed: ['PK', 'International'],
  url: `${siteConfig.url}/services`,
  description:
    'Production-ready AI agents, LLMs, machine learning, and data engineering services for startups and enterprise organizations.',
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'InventaCore AI B2B Services Catalog',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'AI Agent Development',
          url: `${siteConfig.url}/services/ai-agent-development`,
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Generative AI & LLM Applications',
          url: `${siteConfig.url}/services/generative-ai-development`,
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Machine Learning Development',
          url: `${siteConfig.url}/services/machine-learning-development`,
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Data Engineering Services',
          url: `${siteConfig.url}/services/data-engineering`,
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Data Analytics Platforms',
          url: `${siteConfig.url}/services/data-analytics`,
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'AI Automation Services',
          url: `${siteConfig.url}/services/ai-automation`,
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Custom Software Development',
          url: `${siteConfig.url}/services/custom-software-development`,
        },
      },
    ],
  },
};

export default function ServicesPage() {
  return (
    <>
      <SchemaMarkup
        schemas={[
          { id: 'breadcrumb-schema-services', schema: breadcrumbSchema },
          { id: 'services-hub-schema', schema: servicesSchema },
        ]}
      />
      <section className="w-full py-16 md:py-24 bg-secondary/30">
        <div className="container mx-auto px-4 text-center">
          <div className="flex justify-center mb-4">
            <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Services' }]} />
          </div>
          <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Custom AI &amp; Software Engineering Services
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg leading-8 text-muted-foreground md:text-xl">
            From technical feasibility and architecture to production deployment and monitoring, InventaCore AI builds secure, scalable technology solutions for modern organizations.
          </p>
        </div>
      </section>
      <ServicesSection />
    </>
  );
}
