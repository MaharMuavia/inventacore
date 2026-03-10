import Script from 'next/script';
import Cta from '@/components/landing/cta';
import Hero from '@/components/landing/hero';
import HowItWorks from '@/components/landing/how-it-works';
import Portfolio from '@/components/landing/portfolio';
import PricingTeaser from '@/components/landing/pricing-teaser';
import Services from '@/components/landing/services';
import WhyChooseUs from '@/components/landing/why-choose-us';

const homeSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      name: 'InventaCore',
      url: 'https://inventacore.org',
      logo: 'https://inventacore.org/logo.png',
      description:
        'Custom AI Development and Data Science company helping students, startups, and businesses transform raw data into intelligent solutions.',
      foundingLocation: 'Islamabad, Pakistan',
      areaServed: 'Worldwide',
      email: 'contact@inventacore.org',
      telephone: '+923266890766',
      sameAs: [
        'https://linkedin.com/company/inventacore',
        'https://github.com/inventacore',
      ],
      serviceType: [
        'AI Development',
        'Data Science',
        'Machine Learning',
        'Website Development',
      ],
    },
    {
      '@type': 'WebSite',
      name: 'InventaCore',
      url: 'https://inventacore.org',
    },
  ],
};

export default function Home() {
  return (
    <>
      <Script
        id="home-org-schema"
        type="application/ld+json"
        strategy="afterInteractive"
      >
        {JSON.stringify(homeSchema)}
      </Script>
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
