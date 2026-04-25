import type { Metadata } from 'next';

import ServicesSection from '@/components/landing/services';
import { SchemaMarkup } from '@/components/SchemaMarkup';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    absolute:
      'Custom AI & Machine Learning Development Services | InventaCore AI',
  },
  description:
    'AI development, ML models, LLM chatbots, data analysis, and website development. Explore InventaCore services with a free consultation.',
  alternates: {
    canonical: `${siteConfig.url}/services`,
  },
  openGraph: {
    title: 'Custom AI & Machine Learning Development Services | InventaCore AI',
    description:
      'AI development, ML models, LLM chatbots, data analysis, and website development. Explore InventaCore services with a free consultation.',
    url: `${siteConfig.url}/services`,
    siteName: siteConfig.name,
    type: 'website',
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: 'InventaCore AI Services',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Custom AI & Machine Learning Development Services | InventaCore AI',
    description:
      'AI development, ML models, LLM chatbots, data analysis, and website development. Explore InventaCore services with a free consultation.',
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
  name: 'Custom AI & Machine Learning Development Services',
  provider: {
    '@type': 'Organization',
    name: siteConfig.name,
    url: siteConfig.url,
  },
  serviceType: 'AI Development, Data Science, Machine Learning',
  areaServed: 'Worldwide',
  url: `${siteConfig.url}/services`,
  description:
    'Production-ready AI, machine learning, and data engineering services to help your business automate, optimize, and scale.',
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'AI & Data Science Services',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Data Analysis & EDA',
          url: `${siteConfig.url}/services/data-analysis`,
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Machine Learning Model Development',
          url: `${siteConfig.url}/services/machine-learning`,
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'AI & LLM-Based Tools',
          url: `${siteConfig.url}/services/ai-llm-tools`,
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Website Development',
          url: `${siteConfig.url}/services/website-development`,
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Inventory & Sales Management Systems',
          url: `${siteConfig.url}/services/inventory-sales-system`,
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
          <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Custom AI & Machine Learning Development Services
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg leading-8 text-muted-foreground md:text-xl">
            Production-ready AI, machine learning, and data engineering services
            to help your business automate, optimize, and scale.
          </p>
        </div>
      </section>
      <ServicesSection />
    </>
  );
}
