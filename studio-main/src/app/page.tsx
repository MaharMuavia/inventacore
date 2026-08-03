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
    absolute: 'Custom AI Development Company | AI Agents & Machine Learning | InventaCore AI',
  },
  description:
    'InventaCore AI builds custom AI agents, LLM applications, machine learning systems, data platforms, and intelligent automation for startups and businesses worldwide.',
  alternates: {
    canonical: siteConfig.url,
  },
  openGraph: {
    title: 'Custom AI Development Company | AI Agents & Machine Learning | InventaCore AI',
    description:
      'InventaCore AI builds custom AI agents, LLM applications, machine learning systems, data platforms, and intelligent automation for startups and businesses worldwide.',
    url: siteConfig.url,
    siteName: siteConfig.name,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Custom AI Development Company | AI Agents & Machine Learning | InventaCore AI',
    description:
      'InventaCore AI builds custom AI agents, LLM applications, machine learning systems, data platforms, and intelligent automation for startups and businesses worldwide.',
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

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    url: siteConfig.url,
    logo: siteConfig.logo,
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.phone,
    address: {
      '@type': 'PostalAddress',
      addressLocality: siteConfig.location.city,
      addressCountry: siteConfig.location.country,
    },
    sameAs: [
      siteConfig.social.linkedin,
      siteConfig.social.github,
    ],
  };

  return (
    <>
      <SchemaMarkup
        schemas={[
          {
            id: 'website-schema',
            schema: websiteSchema,
          },
          {
            id: 'organization-schema',
            schema: organizationSchema,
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
