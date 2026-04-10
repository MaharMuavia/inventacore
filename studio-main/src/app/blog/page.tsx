import type { Metadata } from 'next';
import Link from 'next/link';

import { Breadcrumb } from '@/components/Breadcrumb';
import { blogPosts } from '@/content/blog-posts';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: {
    absolute: 'AI & Data Science Blog for Business Owners | InventaCore',
  },
  description:
    'Plain-English guides on AI, machine learning, and data analysis. Written for founders, students, and business leaders.',
  alternates: {
    canonical: 'https://inventacore.org/blog',
  },
  openGraph: {
    title: 'AI & Data Science Blog for Business Owners | InventaCore',
    description:
      'Plain-English guides on AI, machine learning, and data analysis. Written for founders, students, and business leaders.',
    url: 'https://inventacore.org/blog',
    siteName: 'InventaCore',
    type: 'website',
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
    </div>
  );
}
