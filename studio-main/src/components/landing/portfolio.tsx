import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { TechTag } from '@/components/shared/tech-tag';

const projects = [
  {
    title: 'Sales Data Analysis Dashboard',
    description:
      'An interactive dashboard to visualize sales trends, identify top-performing products, and track KPIs in real-time for a retail startup.',
    tech: ['Python', 'Pandas', 'Power BI'],
    imageAlt:
      'Screenshot of a retail sales dashboard with revenue trends, top products, and KPI cards.',
    image: PlaceHolderImages.find(i => i.id === 'portfolio-dashboard'),
  },
  {
    title: 'Customer Churn Prediction Model',
    description:
      'A machine learning model that predicts which customers are likely to churn, enabling proactive retention strategies for a SaaS company.',
    tech: ['Scikit-learn', 'TensorFlow', 'Flask'],
    imageAlt:
      'Model evaluation chart showing customer churn risk segments for a SaaS platform.',
    image: PlaceHolderImages.find(i => i.id === 'portfolio-churn'),
  },
  {
    title: 'AI Data Analyst (Chat with CSV)',
    description:
      'An AI-powered tool that allows users to upload CSV files and ask questions in natural language to get instant data analysis and visualizations.',
    tech: ['LLMs', 'LangChain', 'Next.js'],
    imageAlt:
      'Chat-based analytics interface where users ask questions about uploaded CSV data.',
    image: PlaceHolderImages.find(i => i.id === 'portfolio-ai-analyst'),
  },
];

export default function Portfolio() {
  return (
    <section id="work" className="bg-secondary/50 py-20 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Our Work in Action
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Explore some of our real-world solutions and their impact.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map(project => (
            <Card
              key={project.title}
              className="overflow-hidden transition-all duration-300 hover:shadow-xl"
            >
              {project.image && (
                <div className="aspect-video overflow-hidden">
                  <Image
                    src={project.image.imageUrl}
                    alt={project.imageAlt}
                    width={600}
                    height={400}
                    className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                    data-ai-hint={project.image.imageHint}
                  />
                </div>
              )}
              <CardHeader>
                <CardTitle>{project.title}</CardTitle>
                <CardDescription className="mt-2 text-base">
                  {project.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm font-semibold text-muted-foreground">
                  Technologies Used:
                </p>
              </CardContent>
              <CardFooter className="flex flex-wrap gap-2">
                {project.tech.map(t => (
                  <TechTag key={t} label={t} />
                ))}
              </CardFooter>
            </Card>
          ))}
        </div>
         <div className="mt-12 text-center">
          <Button asChild>
            <Link href="/portfolio">View Full Portfolio</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
