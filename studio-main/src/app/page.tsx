import type { Metadata } from 'next';
import Cta from '@/components/landing/cta';
import Hero from '@/components/landing/hero';
import HowItWorks from '@/components/landing/how-it-works';
import Portfolio from '@/components/landing/portfolio';
import PricingTeaser from '@/components/landing/pricing-teaser';
import Services from '@/components/landing/services';
import WhyChooseUs from '@/components/landing/why-choose-us';
import { SchemaMarkup } from '@/components/SchemaMarkup';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    absolute: `Custom AI Development & Data Science Solutions | ${siteConfig.name}`,
  },
  description:
    'InventaCore builds custom machine learning models, LLM chatbots, and data analysis dashboards for startups and businesses. Get a free consultation.',
  alternates: {
    canonical: siteConfig.url,
  },
  openGraph: {
    title: `Custom AI Development & Data Science Solutions | ${siteConfig.name}`,
    description:
      'InventaCore builds custom machine learning models, LLM chatbots, and data analysis dashboards for startups and businesses. Get a free consultation.',
    url: siteConfig.url,
    siteName: siteConfig.name,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `Custom AI Development & Data Science Solutions | ${siteConfig.name}`,
    description:
      'InventaCore builds custom machine learning models, LLM chatbots, and data analysis dashboards for startups and businesses. Get a free consultation.',
  },
};

export default function Home() {
  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.name,
    alternateName: siteConfig.alternateName,
    url: siteConfig.url,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${siteConfig.url}/blog?query={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };

  return (
    <>
      <SchemaMarkup
        schemas={[
          {
            id: 'website-schema',
            schema: websiteSchema,
          },
        ]}
      />
      <Hero />
      <Services />
      <HowItWorks />
      <Portfolio />
      <WhyChooseUs />
      <PricingTeaser />
      <Cta />
    </>
  );
}
