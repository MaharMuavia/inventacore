import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { Breadcrumb } from '@/components/Breadcrumb';
import { blogPosts } from '@/content/blog-posts';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return blogPosts.map(post => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find(p => p.slug === slug);
  if (!post) return {};
  return {
    title: {
      absolute: `${post.title} | InventaCore AI`,
    },
    description: post.description,
    alternates: {
      canonical: `https://inventacore.org/blog/${slug}`,
    },
    openGraph: {
      title: `${post.title} | InventaCore AI`,
      description: post.description,
      url: `https://inventacore.org/blog/${slug}`,
      siteName: 'InventaCore AI',
      type: 'article',
      images: ['/og-image.png'],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${post.title} | InventaCore AI`,
      description: post.description,
      images: ['/og-image.png'],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find(p => p.slug === slug);
  if (!post) {
    return notFound();
  }

  return (
    <div className="w-full">
      <section className="w-full py-16 md:py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <Breadcrumb
            className="mb-6"
            items={[
              { label: 'Home', href: '/' },
              { label: 'Blog', href: '/blog' },
              { label: post.title, href: `/blog/${post.slug}` },
            ]}
          />
          <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
            <Badge variant="secondary">{post.category}</Badge>
            <span>{post.publishDate}</span>
            <span aria-hidden="true">•</span>
            <span>{post.readingTime}</span>
            <span aria-hidden="true">•</span>
            <span>By {post.author}</span>
          </div>
          <h1 className="mt-4 font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            {post.title}
          </h1>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <article className="prose prose-neutral max-w-4xl dark:prose-invert">
            {post.content.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </article>
        </div>
      </section>

      <section className="pb-20">
        <div className="container mx-auto px-4">
          <Card className="max-w-4xl mx-auto border-primary/30 bg-primary/5 p-6 text-center">
            <h3 className="text-2xl font-semibold">Ready to build with InventaCore?</h3>
            <p className="mt-2 text-muted-foreground">
              Book a free consultation to discuss your AI or data project with Muhammad Muavia and the team.
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              <Button asChild size="lg">
                <Link href="/free-consultation">Book Free Consultation</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
