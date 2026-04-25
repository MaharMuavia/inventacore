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
    absolute: 'AI & Data Science Blog for Business Owners | InventaCore',
  },
  description:
    'Plain-English guides on AI, machine learning, and data analysis. Written for founders, students, and business leaders.',
  alternates: {
    canonical: `${siteConfig.url}/blog`,
  },
  openGraph: {
    title: 'AI & Data Science Blog for Business Owners | InventaCore',
    description:
      'Plain-English guides on AI, machine learning, and data analysis. Written for founders, students, and business leaders.',
    url: `${siteConfig.url}/blog`,
    siteName: siteConfig.name,
    type: 'website',
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: 'InventaCore Blog',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI & Data Science Blog for Business Owners | InventaCore',
    description:
      'Plain-English guides on AI, machine learning, and data analysis. Written for founders, students, and business leaders.',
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
              { label: 'Blog', href: '/blog' },
            ]}
          />
          <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            InventaCore Blog
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg leading-8 text-muted-foreground md:text-xl">
            Plain-English guides on AI, data science, and machine learning for founders, students, and business leaders.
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
                  <CardTitle className="text-2xl">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </CardTitle>
                  <p className="text-muted-foreground">{post.description}</p>
                </CardHeader>
                <CardContent>
                  <Button asChild variant="outline">
                    <Link href={`/blog/${post.slug}`}>Read article</Link>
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
            Ready to Apply AI to Your Business?
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
            Our blog covers the strategy — our team builds the solutions. Explore our services or start with a free consultation.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button asChild size="lg">
              <Link href="/services">Explore Our Services</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/free-consultation">Get Free Consultation</Link>
            </Button>
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-3 text-sm text-muted-foreground">
            <Link href="/services/machine-learning" className="hover:text-primary transition-colors">ML Models</Link>
            <span>•</span>
            <Link href="/services/ai-llm-tools" className="hover:text-primary transition-colors">LLM & AI Agents</Link>
            <span>•</span>
            <Link href="/services/data-analysis" className="hover:text-primary transition-colors">Data Analysis</Link>
            <span>•</span>
            <Link href="/services/website-development" className="hover:text-primary transition-colors">Website Development</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
