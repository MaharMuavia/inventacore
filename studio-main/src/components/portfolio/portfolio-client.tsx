'use client';

import { useState } from 'react';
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
import { allProjects, ProjectItem, getResultHeading } from '@/lib/portfolio-data';

const categories = [
  'All',
  'AI Agent Development',
  'Generative AI & LLMs',
  'Machine Learning',
  'Data Engineering',
  'Data Analytics',
  'Custom Software',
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
          <Badge variant="outline" className="mb-4">Case Studies &amp; Engineering Work</Badge>
          <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Our Work &amp; Case Studies
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg leading-8 text-muted-foreground md:text-xl">
            Explore selected client engagements, internal products, technical prototypes, data platforms, machine learning systems, and custom software projects.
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
                key={project.slug}
                className="overflow-hidden flex flex-col transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              >
                {project.image && (
                  <div className="aspect-video overflow-hidden relative">
                    <Image
                      src={project.image.imageUrl}
                      alt={`${project.title}: ${project.image.description}`}
                      width={600}
                      height={400}
                      className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                      data-ai-hint={project.image.imageHint}
                    />
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      <Badge variant="secondary" className="shadow-md bg-background/90 text-xs font-semibold">
                        {project.truthfulCategory}
                      </Badge>
                      <Badge variant="outline" className="shadow-md bg-background/90 text-xs border-primary/40 text-primary">
                        {project.status}
                      </Badge>
                    </div>
                  </div>
                )}
                <CardHeader>
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <Badge variant="outline" className="text-xs">{project.category}</Badge>
                  </div>
                  <CardTitle className="text-xl font-bold">{project.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow space-y-4">
                  <div>
                    <h4 className="font-semibold text-xs uppercase tracking-wider text-muted-foreground">Problem</h4>
                    <p className="text-muted-foreground text-sm mt-1">{project.problem}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-xs uppercase tracking-wider text-muted-foreground">Solution</h4>
                    <p className="text-muted-foreground text-sm mt-1">{project.solution}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-xs uppercase tracking-wider text-muted-foreground">{getResultHeading(project.truthfulCategory)}</h4>
                    <p className="text-muted-foreground text-sm mt-1">{project.outcome}</p>
                  </div>
                </CardContent>
                <CardFooter className="flex flex-col gap-4 items-start pt-2 border-t">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tools.map(t => (
                      <TechTag key={t} label={t} variant="outline" />
                    ))}
                  </div>
                  <div className="flex justify-between items-center w-full mt-2">
                    <Link href={`/portfolio/${project.slug}`} className="text-xs font-semibold text-primary hover:underline">
                      View Case Study →
                    </Link>
                    {project.serviceLink && (
                      <Link href={project.serviceLink} className="text-xs text-muted-foreground hover:text-foreground">
                        Related Service
                      </Link>
                    )}
                  </div>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Engineering Standards Section */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4 text-center">
          <Card className="max-w-3xl mx-auto p-6 bg-card border">
            <h3 className="text-xl font-bold font-headline">Our Engineering Standards</h3>
            <div className="mt-4 flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
              <span>✓ Clean, Documented Codebase</span>
              <span>✓ Scalable Architecture</span>
              <span>✓ Security &amp; Data Confidentiality</span>
              <span>✓ Deployment &amp; Handover Support</span>
            </div>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-headline text-3xl font-bold">
            Discuss Your Technical Project with Our Team
          </h2>
          <div className="mt-8 flex justify-center gap-4">
            <Button asChild size="lg">
              <Link href="/free-consultation">Book an AI Consultation</Link>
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
