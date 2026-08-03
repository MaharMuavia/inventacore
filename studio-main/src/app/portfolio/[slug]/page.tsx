import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, ArrowLeft, ExternalLink } from 'lucide-react';
import { SchemaMarkup } from '@/components/SchemaMarkup';
import { siteConfig } from '@/lib/site';
import Breadcrumb from '@/components/Breadcrumb';
import { LeadForm } from '@/components/shared/lead-form';
import { allProjects, getResultHeading } from '@/lib/portfolio-data';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return allProjects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = allProjects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: 'Case Study Not Found | InventaCore AI',
    };
  }

  return {
    title: {
      absolute: `${project.title} Case Study | InventaCore AI`,
    },
    description: project.problem,
    alternates: {
      canonical: `${siteConfig.url}/portfolio/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} Case Study | InventaCore AI`,
      description: project.problem,
      url: `${siteConfig.url}/portfolio/${project.slug}`,
      siteName: siteConfig.name,
      type: 'article',
    },
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = allProjects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
      { '@type': 'ListItem', position: 2, name: 'Portfolio', item: `${siteConfig.url}/portfolio` },
      { '@type': 'ListItem', position: 3, name: project.title, item: `${siteConfig.url}/portfolio/${project.slug}` },
    ],
  };

  const caseStudySchema = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    description: project.problem,
    creator: { '@type': 'Organization', name: siteConfig.name, url: siteConfig.url },
    keywords: project.tools.join(', '),
  };

  return (
    <>
      <SchemaMarkup
        schemas={[
          { id: `breadcrumb-${project.slug}`, schema: breadcrumbSchema },
          { id: `casestudy-${project.slug}`, schema: caseStudySchema },
        ]}
      />

      <section className="w-full py-16 md:py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <Breadcrumb
            items={[
              { label: 'Home', href: '/' },
              { label: 'Portfolio', href: '/portfolio' },
              { label: project.title },
            ]}
          />
          <div className="mt-8 max-w-4xl">
            <div className="flex flex-wrap gap-2 mb-4">
              <Badge variant="secondary" className="font-semibold">{project.truthfulCategory}</Badge>
              <Badge variant="outline" className="border-primary/40 text-primary">{project.status}</Badge>
              <Badge variant="outline">{project.category}</Badge>
            </div>
            <h1 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground md:text-xl">
              {project.problem}
            </p>
            <div className="mt-4 p-3 rounded-md bg-secondary/50 border border-border text-xs text-muted-foreground">
              {project.truthfulCategory === 'Internal Prototype' || project.truthfulCategory === 'Internal Product' ? (
                <span>Note: This is an internal InventaCore AI product or prototype.</span>
              ) : project.truthfulCategory === 'Research Prototype' || project.truthfulCategory === 'Demonstration Project' ? (
                <span>Note: This project was developed as a technical demonstration or research pilot and is not presented as a client deployment.</span>
              ) : (
                <span>Note: This engagement is presented as an anonymized case study to preserve client confidentiality.</span>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-10">
              {project.image && (
                <div className="rounded-xl overflow-hidden border shadow-lg aspect-video relative">
                  <Image
                    src={project.image.imageUrl}
                    alt={project.title}
                    fill
                    className="object-cover"
                  />
                </div>
              )}

              <div>
                <h2 className="font-headline text-2xl font-bold">The Challenge</h2>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  {project.problem}
                </p>
              </div>

              <div>
                <h2 className="font-headline text-2xl font-bold">The Engineering Solution</h2>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  {project.solution}
                </p>
              </div>

              <div>
                <h2 className="font-headline text-2xl font-bold">{getResultHeading(project.truthfulCategory)}</h2>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  {project.outcome}
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Technologies &amp; Tools</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {project.tools.map((tool) => (
                      <Badge key={tool} variant="secondary">
                        {tool}
                      </Badge>
                    ))}
                  </div>
                  {project.serviceLink && (
                    <div className="mt-6 pt-4 border-t">
                      <Link href={project.serviceLink} className="text-sm font-semibold text-primary flex items-center gap-1 hover:underline">
                        Explore Related Service Capabilities <ExternalLink className="h-4 w-4" />
                      </Link>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card className="bg-secondary/30">
                <CardHeader>
                  <CardTitle className="text-xl">Discuss a Similar System</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-muted-foreground mb-4">
                    Have an upcoming project with similar technical requirements? Talk with our solution architects.
                  </p>
                  <Button asChild className="w-full">
                    <Link href="/free-consultation">Book AI Consultation</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Lead Form */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4 max-w-3xl">
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="font-headline text-2xl font-bold">Request Technical Proposal</CardTitle>
            </CardHeader>
            <CardContent>
              <LeadForm
                source={`Case Study Page - ${project.title}`}
                formFields={['name', 'email', 'company', 'role', 'projectType', 'budget', 'message']}
                buttonText="Submit Project Inquiry"
                successMessage="Thank you. We will get in touch shortly."
              />
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  );
}
