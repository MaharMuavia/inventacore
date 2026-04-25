'use client';

import { useState } from 'react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { TechTag } from '@/components/shared/tech-tag';

const allProjects = [
  {
    title: 'Sales Performance Analytics',
    category: 'Data Analysis & EDA',
    problem:
      'A business needed insight into sales performance, customer behavior, and regional trends.',
    solution:
      'Cleaned raw data, performed advanced EDA, created interactive dashboards, and delivered strategic insights.',
    tools: ['Python', 'Pandas', 'Power BI', 'Matplotlib'],
    outcome: 'Delivered a 360° view of revenue drivers, enabling 20% more efficient marketing spend allocation across regions.',
    serviceLink: '/services/data-analysis',
    image: PlaceHolderImages.find(i => i.id === 'portfolio-dashboard'),
  },
  {
    title: 'Customer Churn Prediction',
    category: 'Machine Learning',
    problem: 'Predict customers likely to leave a service.',
    solution:
      'Feature engineering, multiple model comparison, optimized classification model, and evaluation using ROC-AUC & recall.',
    tools: ['Logistic Regression', 'Random Forest', 'XGBoost', 'Scikit-learn'],
    outcome: 'Achieved 92% recall on at-risk customers, enabling proactive retention that reduced monthly churn by 18%.',
    serviceLink: '/services/machine-learning',
    image: PlaceHolderImages.find(i => i.id === 'portfolio-churn'),
  },
  {
    title: 'AI Data Analyst Tool',
    category: 'AI / LLM Tools',
    problem:
      'Non-technical users wanted to analyze datasets using natural language.',
    solution:
      'Built an AI assistant to analyze CSV files, auto-generate insights & charts, and allow natural language querying.',
    tools: ['OpenAI API', 'LangChain', 'FAISS', 'Streamlit'],
    outcome: 'Reduced analysis time from hours to minutes for non-technical teams, handling 500+ queries/month.',
    serviceLink: '/services/ai-llm-tools',
    image: PlaceHolderImages.find(i => i.id === 'portfolio-ai-analyst'),
  },
  {
    title: 'Anomaly Detection System',
    category: 'Machine Learning',
    problem: 'Identify unusual patterns or outliers in time-series data for a manufacturing plant.',
    solution: 'Implemented an isolation forest model to detect anomalies in sensor readings in real-time, reducing equipment failure.',
    tools: ['Scikit-learn', 'Kafka', 'Grafana'],
    outcome: 'Reduced unplanned equipment downtime by 15% and saved $50K+ annually in maintenance costs.',
    serviceLink: '/services/machine-learning',
    image: PlaceHolderImages.find(i => i.id === 'portfolio-anomaly'),
  },
    {
    title: 'Small Business Website',
    category: 'Website Development',
    problem:
      'A local retail shop needed an online presence to showcase products and attract local customers.',
    solution:
      'Developed a modern, responsive website with a product gallery, contact form, and Google Maps integration. Optimized for local SEO.',
    tools: ['Next.js', 'React', 'Tailwind CSS', 'Firebase'],
    outcome: 'Increased local foot traffic by 40% and online inquiries by 3x within the first quarter.',
    serviceLink: '/services/website-development',
    image: PlaceHolderImages.find(i => i.id === 'portfolio-smb-website'),
  },
  {
    title: 'E-commerce Website',
    category: 'Website Development',
    problem:
      'A startup wanted to sell handmade goods online with secure payment processing.',
    solution:
      'Built a full-featured e-commerce platform with product management, shopping cart, and Stripe integration.',
    tools: ['Next.js', 'Firebase', 'Stripe API', 'Tailwind CSS'],
    outcome: 'Processed 100+ transactions in month one with a 4.8★ customer satisfaction rating.',
    serviceLink: '/services/website-development',
    image: PlaceHolderImages.find(i => i.id === 'portfolio-ecommerce'),
  },
  {
    title: 'Inventory Management Dashboard',
    category: 'Management Systems',
    problem: 'A warehouse was struggling with manual stock tracking, leading to errors and overstocking.',
    solution: 'Designed a cloud-based system with real-time inventory tracking, stock alerts, and supplier management.',
    tools: ['React', 'Supabase', 'Node.js', 'Recharts'],
    outcome: 'Eliminated 95% of stock discrepancies and cut inventory holding costs by 22%.',
    serviceLink: '/services/inventory-sales-system',
    image: PlaceHolderImages.find(i => i.id === 'portfolio-inventory'),
  },
  {
    title: 'Sales Analytics System',
    category: 'Data Analysis & EDA', // This can fit here
    problem: 'A business wanted a centralized system to monitor sales performance and generate automated reports.',
    solution: 'Developed a custom dashboard to track KPIs, visualize sales trends, and generate weekly performance reports.',
    tools: ['Python', 'FastAPI', 'React', 'PostgreSQL'],
    outcome: 'Provided real-time visibility into KPIs, contributing to a 15% lift in quarterly revenue.',
    serviceLink: '/services/data-analysis',
    image: PlaceHolderImages.find(i => i.id === 'portfolio-sales-analytics-system'),
  },
];

const categories = [
  'All',
  'Data Analysis & EDA',
  'Machine Learning',
  'AI / LLM Tools',
  'Website Development',
  'Management Systems',
];

export default function PortfolioClientPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects =
    activeCategory === 'All'
      ? allProjects
      : allProjects.filter(p => p.category === activeCategory);

  return (
    <>
      {/* Hero Section */}
      <section className="w-full py-20 md:py-32">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Our Work & Case Studies
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg leading-8 text-muted-foreground md:text-xl">
            A collection of data science, machine learning, and AI-powered
            solutions built to solve real-world problems.
          </p>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="pb-20 md:pb-32">
        <div className="container mx-auto px-4">
          <div className="flex justify-center flex-wrap gap-2 mb-12">
            {categories.map(category => (
              <Button
                key={category}
                variant={activeCategory === category ? 'default' : 'outline'}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map(project => (
              <Card
                key={project.title}
                className="overflow-hidden flex flex-col transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              >
                {project.image && (
                  <div className="aspect-video overflow-hidden">
                    <Image
                      src={project.image.imageUrl}
                      alt={`${project.title}: ${project.image.description}`}
                      width={600}
                      height={400}
                      className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                      data-ai-hint={project.image.imageHint}
                    />
                  </div>
                )}
                <CardHeader>
                  <Badge variant="secondary" className="w-fit">{project.category}</Badge>
                  <CardTitle className="mt-2">{project.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow space-y-4">
                  <div>
                    <h4 className="font-semibold">Problem</h4>
                    <p className="text-muted-foreground text-sm">{project.problem}</p>
                  </div>
                   <div>
                    <h4 className="font-semibold">Solution</h4>
                    <p className="text-muted-foreground text-sm">{project.solution}</p>
                  </div>
                   <div>
                    <h4 className="font-semibold">Outcome</h4>
                    <p className="text-muted-foreground text-sm">{project.outcome}</p>
                  </div>
                </CardContent>
                <CardFooter className="flex flex-col gap-3 items-start">
                    <div className="flex flex-wrap gap-2">
                    {(project.tools)?.map(t => (
                      <TechTag key={t} label={t} variant="outline" />
                    ))}
                    </div>
                    {project.serviceLink && (
                      <Link href={project.serviceLink} className="text-sm font-medium text-primary hover:underline">
                        Learn about this service →
                      </Link>
                    )}
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      {/* Additional Capabilities */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4 text-center">
            <h3 className="text-2xl font-bold">Additional Capabilities</h3>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
                Besides showcased projects, InventaCore has expertise in forecasting systems, anomaly detection, recommendation engines, and research-based AI solutions.
            </p>
        </div>
      </section>

      {/* Client Readiness Section */}
        <section className="py-16">
            <div className="container mx-auto px-4 text-center">
                <Card className="max-w-2xl mx-auto p-6">
                    <h3 className="text-xl font-semibold">Each project includes:</h3>
                     <div className="mt-4 flex justify-center flex-wrap gap-4 text-muted-foreground">
                        <span>Clean code</span>
                        <span>•</span>
                        <span>Proper documentation</span>
                         <span>•</span>
                        <span>Scalable architecture</span>
                         <span>•</span>
                        <span>Deployment support</span>
                    </div>
                </Card>
            </div>
        </section>

      {/* CTA Section */}
      <section className="pb-20 md:pb-32">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-headline text-3xl font-bold">
            Have a similar problem to solve?
          </h2>
          <div className="mt-8 flex justify-center gap-4">
            <Button asChild size="lg">
              <Link href="/free-consultation">Get Free Consultation</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
