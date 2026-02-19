import { Metadata } from 'next';
import PortfolioClientPage from '@/components/portfolio/portfolio-client';

export const metadata: Metadata = {
  title: 'Portfolio | InventaCore',
  description:
    'Explore our portfolio of data science, machine learning, and AI projects. See case studies on sales analytics, churn prediction, AI tools, and more.',
};

export default function PortfolioPage() {
  return <PortfolioClientPage />;
}
