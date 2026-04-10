import { Metadata } from 'next';
import Script from 'next/script';
import PortfolioClientPage from '@/components/portfolio/portfolio-client';

export const metadata: Metadata = {
  title: {
    absolute: 'AI & Data Science Portfolio | InventaCore',
  },
  description:
    'Explore our portfolio of data science, machine learning, and AI projects. See case studies on sales analytics, churn prediction, AI tools, and more.',
  alternates: {
    canonical: 'https://inventacore.org/portfolio',
  },
  openGraph: {
    title: 'AI & Data Science Portfolio | InventaCore',
    description:
      'Explore our portfolio of data science, machine learning, and AI projects. See case studies on sales analytics, churn prediction, AI tools, and more.',
    url: 'https://inventacore.org/portfolio',
    siteName: 'InventaCore',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI & Data Science Portfolio | InventaCore',
    description:
      'Explore our portfolio of data science, machine learning, and AI projects. See case studies on sales analytics, churn prediction, AI tools, and more.',
  },
};

export default function PortfolioPage() {
  const portfolioSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'InventaCore Portfolio',
    description:
      'Real-world AI, Data Science, and Machine Learning projects by InventaCore',
    itemListElement: [
      {
        '@type': 'CreativeWork',
        name: 'Sales Performance Analytics',
        description:
          'Interactive dashboard to visualize sales trends, identify top-performing products, and track KPIs for a retail startup.',
        creator: { '@type': 'Organization', name: 'InventaCore' },
      },
      {
        '@type': 'CreativeWork',
        name: 'Customer Churn Prediction Model',
        description:
          'Machine learning model that predicts which customers are likely to churn, enabling proactive retention strategies.',
        creator: { '@type': 'Organization', name: 'InventaCore' },
      },
      {
        '@type': 'CreativeWork',
        name: 'AI Data Analyst Tool',
        description:
          'AI-powered tool allowing users to upload CSV files and ask questions in natural language for instant data analysis.',
        creator: { '@type': 'Organization', name: 'InventaCore' },
      },
      {
        '@type': 'CreativeWork',
        name: 'Anomaly Detection System',
        description:
          'Isolation forest model detecting anomalies in sensor readings in real-time, reducing equipment downtime by 15%.',
        creator: { '@type': 'Organization', name: 'InventaCore' },
      },
    ],
  };

  return (
    <>
      <Script
        id="portfolio-schema"
        type="application/ld+json"
        strategy="afterInteractive"
      >
        {JSON.stringify(portfolioSchema)}
      </Script>
      <PortfolioClientPage />
    </>
  );
}
