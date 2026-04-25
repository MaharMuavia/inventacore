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
    absolute: 'Custom AI & Machine Learning Development Services | InventaCore',
  },
  description:
    'InventaCore builds custom AI solutions, machine learning models, and LLM-powered tools for startups and businesses. Data science consulting with free consultation.',
  alternates: {
    canonical: siteConfig.url,
  },
  openGraph: {
    title: 'Custom AI & Machine Learning Development Services | InventaCore',
    description:
      'InventaCore builds custom AI solutions, machine learning models, and LLM-powered tools for startups and businesses. Data science consulting with free consultation.',
    url: siteConfig.url,
    siteName: siteConfig.name,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Custom AI & Machine Learning Development Services | InventaCore',
    description:
      'InventaCore builds custom AI solutions, machine learning models, and LLM-powered tools for startups and businesses. Data science consulting with free consultation.',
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
