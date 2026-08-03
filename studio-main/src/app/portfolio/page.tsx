import { Metadata } from 'next';
import PortfolioClientPage from '@/components/portfolio/portfolio-client';
import { SchemaMarkup } from '@/components/SchemaMarkup';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    absolute: 'AI Projects and Case Studies | InventaCore AI',
  },
  description:
    'Explore AI engineering projects and case studies: sales analytics, churn prediction, LLM agents, anomaly detection, and custom software systems built by InventaCore AI.',
  alternates: {
    canonical: `${siteConfig.url}/portfolio`,
  },
  openGraph: {
    title: 'AI Projects and Case Studies | InventaCore AI',
    description:
      'Explore AI engineering projects and case studies: sales analytics, churn prediction, LLM agents, anomaly detection, and custom software systems built by InventaCore AI.',
    url: `${siteConfig.url}/portfolio`,
    siteName: siteConfig.name,
    type: 'website',
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: 'InventaCore AI Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Projects and Case Studies | InventaCore AI',
    description:
      'Explore AI engineering projects and case studies: sales analytics, churn prediction, LLM agents, anomaly detection, and custom software systems built by InventaCore AI.',
  },
};

export default function PortfolioPage() {
  const portfolioSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'InventaCore AI Portfolio',
    description:
      'AI, Data Science, and Machine Learning engineering projects by InventaCore AI',
    itemListElement: [
      {
        '@type': 'CreativeWork',
        name: 'Executive Sales Analytics Platform',
        description:
          'Interactive dashboard to visualize sales trends, identify top-performing products, and track KPIs.',
        creator: { '@type': 'Organization', name: siteConfig.name },
      },
      {
        '@type': 'CreativeWork',
        name: 'Customer Churn Prediction Engine',
        description:
          'Machine learning model that identifies customer churn risk patterns to support retention planning.',
        creator: { '@type': 'Organization', name: siteConfig.name },
      },
      {
        '@type': 'CreativeWork',
        name: 'Conversational AI Data Analyst Agent',
        description:
          'AI agent tool allowing users to upload datasets and ask natural language questions for automated analysis.',
        creator: { '@type': 'Organization', name: siteConfig.name },
      },
      {
        '@type': 'CreativeWork',
        name: 'Real-Time Industrial Anomaly Detection',
        description:
          'Unsupervised machine learning model detecting anomalies in telemetry streams to support equipment maintenance.',
        creator: { '@type': 'Organization', name: siteConfig.name },
      },
    ],
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Portfolio',
        item: `${siteConfig.url}/portfolio`,
      },
    ],
  };

  return (
    <>
      <SchemaMarkup
        schemas={[
          { id: 'portfolio-schema', schema: portfolioSchema },
          { id: 'breadcrumb-schema-portfolio', schema: breadcrumbSchema },
        ]}
      />
      <PortfolioClientPage />
    </>
  );
}
