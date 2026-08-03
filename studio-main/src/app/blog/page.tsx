import type { Metadata } from 'next';
import Link from 'next/link';

import { Breadcrumb } from '@/components/Breadcrumb';
import { blogPosts } from '@/content/blog-posts';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    absolute: 'AI & Data Science Engineering Insights | InventaCore AI',
  },
  description:
    'Practical guides on AI agent architecture, LLM deployment, machine learning models, and enterprise data engineering written by InventaCore AI specialists.',
  alternates: {
    canonical: `${siteConfig.url}/blog`,
  },
  openGraph: {
    title: 'AI & Data Science Engineering Insights | InventaCore AI',
    description:
      'Practical guides on AI agent architecture, LLM deployment, machine learning models, and enterprise data engineering written by InventaCore AI specialists.',
    url: `${siteConfig.url}/blog`,
    siteName: siteConfig.name,
    type: 'website',
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: 'InventaCore AI Blog',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI & Data Science Engineering Insights | InventaCore AI',
    description:
      'Practical guides on AI agent architecture, LLM deployment, machine learning models, and enterprise data engineering written by InventaCore AI specialists.',
  },
};

export default function BlogIndexPage() {
  return (
    <div className="w-full">
      <section className="w-full py-16 md:py-24 bg-secondary/30">
        <div className="container mx-auto px-4 text-center">
          <Breadcrumb
            className="mb-6 flex justify-center"
            items={[
              { label: 'Home', href: '/' },
              { label: 'Blog & Insights', href: '/blog' },
            ]}
          />
          <Badge variant="outline" className="mb-4">Engineering Insights</Badge>
          <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            InventaCore AI Engineering Blog
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg leading-8 text-muted-foreground md:text-xl">
            Practical insights on AI agents, LLM applications, machine learning systems, and enterprise data architecture.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {blogPosts.map(post => (
              <Card
                key={post.slug}
                className="h-full border-border/70 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
              >
                <CardHeader className="space-y-3">
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Badge variant="secondary">{post.category}</Badge>
                    <span>{post.publishDate}</span>
                    <span aria-hidden="true">•</span>
                    <span>{post.readingTime}</span>
                  </div>
                  <CardTitle className="text-2xl font-bold">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </CardTitle>
                  <p className="text-muted-foreground text-sm leading-relaxed">{post.description}</p>
                </CardHeader>
                <CardContent>
                  <Button asChild variant="outline">
                    <Link href={`/blog/${post.slug}`}>Read Article →</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Blog → Services Internal Linking */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-headline text-2xl font-bold text-foreground sm:text-3xl">
            Ready to Build Production AI Infrastructure?
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
            Our insights cover technical strategy — our engineering team builds custom solutions for your organization.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button asChild size="lg">
              <Link href="/services">Explore Core Services</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/free-consultation">Book an AI Consultation</Link>
            </Button>
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-3 text-sm text-muted-foreground">
            <Link href="/services/ai-agent-development" className="hover:text-primary transition-colors">AI Agents</Link>
            <span>•</span>
            <Link href="/services/generative-ai-development" className="hover:text-primary transition-colors">Generative AI &amp; RAG</Link>
            <span>•</span>
            <Link href="/services/machine-learning-development" className="hover:text-primary transition-colors">Machine Learning</Link>
            <span>•</span>
            <Link href="/services/data-engineering" className="hover:text-primary transition-colors">Data Engineering</Link>
            <span>•</span>
            <Link href="/services/data-analytics" className="hover:text-primary transition-colors">Data Analytics</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
