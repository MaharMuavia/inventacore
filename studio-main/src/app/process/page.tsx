import type { Metadata } from 'next';

import HowItWorks from '@/components/landing/how-it-works';
import { SchemaMarkup } from '@/components/SchemaMarkup';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    absolute: 'Our AI Development Process | InventaCore AI',
  },
  description:
    'Learn the InventaCore AI delivery process from discovery and data preparation to model development, deployment, and ongoing optimization.',
  alternates: {
    canonical: `${siteConfig.url}/process`,
  },
  openGraph: {
    title: 'Our AI Development Process | InventaCore AI',
    description:
      'Learn the InventaCore AI delivery process from discovery and data preparation to model development, deployment, and ongoing optimization.',
    url: `${siteConfig.url}/process`,
    siteName: siteConfig.name,
    type: 'website',
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: 'InventaCore AI Development Process',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Our AI Development Process | InventaCore AI',
    description:
      'Learn the InventaCore AI delivery process from discovery and data preparation to model development, deployment, and ongoing optimization.',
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
      name: 'Process',
      item: `${siteConfig.url}/process`,
    },
  ],
};

export default function ProcessPage() {
  return (
    <>
      <SchemaMarkup
        schemas={[
          { id: 'breadcrumb-schema-process', schema: breadcrumbSchema },
        ]}
      />
      <section className="w-full py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            A Proven Process for AI Delivery
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg leading-8 text-muted-foreground md:text-xl">
            We follow a structured workflow to convert your data and business
            goals into measurable AI outcomes.
          </p>
        </div>
      </section>
      <HowItWorks />
    </>
  );
}
