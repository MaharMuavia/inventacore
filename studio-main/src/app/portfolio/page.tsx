import { Metadata } from 'next';
import PortfolioClientPage from '@/components/portfolio/portfolio-client';
import { SchemaMarkup } from '@/components/SchemaMarkup';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    absolute: 'AI & Data Science Portfolio | InventaCore',
  },
  description:
    'Real-world AI & ML case studies: sales analytics, churn prediction, LLM tools, and more. See how InventaCore solves business problems with data science.',
  alternates: {
    canonical: `${siteConfig.url}/portfolio`,
  },
  openGraph: {
    title: 'AI & Data Science Portfolio | InventaCore',
    description:
      'Real-world AI & ML case studies: sales analytics, churn prediction, LLM tools, and more. See how InventaCore solves business problems with data science.',
    url: `${siteConfig.url}/portfolio`,
    siteName: siteConfig.name,
    type: 'website',
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: 'InventaCore Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI & Data Science Portfolio | InventaCore',
    description:
      'Real-world AI & ML case studies: sales analytics, churn prediction, LLM tools, and more. See how InventaCore solves business problems with data science.',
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
