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
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { TechTag } from '@/components/shared/tech-tag';

const projects = [
  {
    title: 'Executive Sales Analytics Platform',
    category: 'Anonymized Client Engagement',
    status: 'Live',
    description:
      'An interactive dashboard to visualize multi-regional sales metrics, product performance, and customer cohort trends.',
    tech: ['Python', 'Pandas', 'Power BI'],
    imageAlt:
      'Screenshot of an executive sales dashboard with revenue trends and performance metrics.',
    image: PlaceHolderImages.find(i => i.id === 'portfolio-dashboard'),
  },
  {
    title: 'Customer Churn Prediction Engine',
    category: 'Anonymized Client Engagement',
    status: 'In Production',
    description:
      'A machine learning workflow identifying customer churn risk patterns to support targeted retention planning.',
    tech: ['Scikit-learn', 'XGBoost', 'PostgreSQL'],
    imageAlt:
      'Model evaluation interface displaying churn risk scores and risk categories.',
    image: PlaceHolderImages.find(i => i.id === 'portfolio-churn'),
  },
  {
    title: 'Conversational AI Data Analyst Agent',
    category: 'Internal Prototype',
    status: 'Prototype',
    description:
      'An AI agent tool allowing users to upload datasets and ask natural language questions for instant data analysis and chart generation.',
    tech: ['LLMs', 'LangChain', 'FastAPI'],
    imageAlt:
      'Chat-based data analytics agent interface executing data queries.',
    image: PlaceHolderImages.find(i => i.id === 'portfolio-ai-analyst'),
  },
];

export default function Portfolio() {
  return (
    <section id="work" className="bg-secondary/50 py-20 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Selected AI and Software Projects
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Explore selected AI products, prototypes, and engineering projects.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map(project => (
            <Card
              key={project.title}
              className="overflow-hidden transition-all duration-300 hover:shadow-xl flex flex-col"
            >
              {project.image && (
                <div className="aspect-video overflow-hidden relative">
                  <Image
                    src={project.image.imageUrl}
                    alt={project.imageAlt}
                    width={600}
                    height={400}
                    className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                    data-ai-hint={project.image.imageHint}
                  />
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    <Badge variant="secondary" className="shadow-md bg-background/90 text-xs font-semibold">
                      {project.category}
                    </Badge>
                    <Badge variant="outline" className="shadow-md bg-background/90 text-xs border-primary/40 text-primary">
                      {project.status}
                    </Badge>
                  </div>
                </div>
              )}
              <CardHeader>
                <CardTitle className="text-xl font-bold">{project.title}</CardTitle>
                <CardDescription className="mt-2 text-sm leading-relaxed">
                  {project.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                  Technologies Used:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map(t => (
                    <TechTag key={t} label={t} />
                  ))}
                </div>
              </CardContent>
              <CardFooter>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/portfolio">View Case Studies</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button asChild size="lg">
            <Link href="/portfolio">View All Case Studies &amp; Projects</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
