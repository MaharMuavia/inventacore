import React from 'react';
import { Metadata } from 'next';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Check,
  LayoutTemplate,
  ShoppingBag,
  Palette,
  Rocket,
  ShieldCheck,
  Cloud,
  Layers,
  FileCode,
  Store,
  ChefHat,
  HeartPulse,
  Briefcase,
  Users,
} from 'lucide-react';
import Link from 'next/link';
import { SchemaMarkup } from '@/components/SchemaMarkup';
import { siteConfig } from '@/lib/site';
import { Breadcrumb } from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: {
    absolute: 'Business Website Development for Startups | InventaCore',
  },
  description:
    'Modern, fast, and conversion-focused websites for small businesses. Built with Next.js for maximum SEO performance and speed.',
  alternates: {
    canonical: `${siteConfig.url}/services/website-development`,
  },
  openGraph: {
    title: 'Business Website Development for Startups | InventaCore',
    description:
      'Modern, fast, and conversion-focused websites for small businesses. Built with Next.js for maximum SEO performance and speed.',
    url: `${siteConfig.url}/services/website-development`,
    siteName: siteConfig.name,
    type: 'website',
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: 'InventaCore Website Development Services',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Business Website Development for Startups | InventaCore',
    description:
      'Modern, fast, and conversion-focused websites for small businesses. Built with Next.js for maximum SEO performance and speed.',
    images: [siteConfig.ogImage],
  },
};

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Website Development Services',
  provider: {
    '@type': 'Organization',
    name: siteConfig.name,
    url: siteConfig.url,
  },
  serviceType: 'Business Website Development',
  areaServed: ['PK', 'International'],
  url: `${siteConfig.url}/services/website-development`,
  description:
    'Modern, fast, and conversion-focused business websites built with SEO and performance best practices.',
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Services',
      item: `${siteConfig.url}/services`,
    },
    {
      '@type': 'ListItem',
      position: 3,
      name: 'Website Development',
      item: `${siteConfig.url}/services/website-development`,
    },
  ],
};

const servicesOffered = [
  { icon: <Layers />, name: 'Business Websites' },
  { icon: <FileCode />, name: 'Landing Pages' },
  { icon: <ShoppingBag />, name: 'E-commerce Websites' },
  { icon: <Palette />, name: 'Portfolio Websites' },
  { icon: <LayoutTemplate />, name: 'Custom Dashboard Portals' },
];

const featuresIncluded = [
  'Responsive design for all devices',
  'SEO optimization for better visibility',
  'Fast loading performance',
  'Contact forms & WhatsApp integration',
  'Payment integration (optional)',
  'Domain & deployment support',
];

const techStack = [
  'Next.js',
  'React',
  'Firebase',
  'Tailwind CSS',
  'Vercel/AWS Hosting',
];

const idealFor = [
  { icon: <Store />, name: 'Retail Shops' },
  { icon: <Rocket />, name: 'Startups' },
  { icon: <ChefHat />, name: 'Restaurants' },
  { icon: <HeartPulse />, name: 'Clinics' },
  { icon: <Briefcase />, name: 'Service Providers' },
  { icon: <Users />, name: 'Freelancers' },
];

const faqs = [
  {
    question: 'Do you build websites with custom domains?',
    answer:
      'Yes, we assist you in acquiring a custom domain and connect it to your website. We also provide guidance on domain best practices for your brand.',
  },
  {
    question: 'How is pricing calculated?',
    answer:
      'Pricing is custom-based on project scope, complexity, and specific features required. We provide a detailed, transparent quote after our initial free consultation.',
  },
  {
    question: 'Do you provide maintenance and support after launch?',
    answer:
      'Yes, we offer optional maintenance packages to ensure your website remains updated, secure, and performs optimally. This includes software updates, security checks, and content updates.',
  },
];

const trustBadges = [
  { icon: <ShieldCheck />, text: 'Secure' },
  { icon: <Rocket />, text: 'Scalable' },
  { icon: <Cloud />, text: 'Reliable' },
];

export default function WebsiteDevelopmentPage() {
  return (
    <>
      <SchemaMarkup
        schemas={[
          { id: 'service-schema-website-development', schema: serviceSchema },
          {
            id: 'breadcrumb-schema-website-development',
            schema: breadcrumbSchema,
          },
        ]}
      />
      <section className="relative w-full overflow-hidden py-20 md:py-32">
        <div className="absolute inset-0 z-[-1]">
          <div className="absolute inset-0 bg-background" />
          <div
            className="absolute bottom-0 left-1/2 top-0 w-full max-w-[100vw] -translate-x-1/2 animate-pulse-gradient rounded-full"
            style={{
              background:
                'radial-gradient(circle at center, hsl(var(--primary) / 0.1), transparent 40%)',
            }}
          />
        </div>
        <div className="container relative z-10 mx-auto px-4 text-center">
          <Breadcrumb
            className="mb-6 flex justify-center"
            items={[
              { label: 'Home', href: '/' },
              { label: 'Services', href: '/services' },
              {
                label: 'Website Dev',
                href: '/services/website-development',
              },
            ]}
          />
          <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Professional Website Development for Small Businesses
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg leading-8 text-muted-foreground md:text-xl">
            We design and develop modern, responsive, and conversion-driven
            websites that help small businesses grow online.
          </p>
          <div className="mt-8 flex justify-center">
            <Button asChild size="lg">
              <Link href="/custom-quote">Get a Custom Website Quote</Link>
            </Button>
          </div>
          <div className="mt-12 flex justify-center gap-8">
            {trustBadges.map(badge => (
              <div
                key={badge.text}
                className="flex items-center gap-2 text-muted-foreground"
              >
                {React.cloneElement(badge.icon, {
                  className: 'h-5 w-5 text-primary',
                })}
                <span>{badge.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="font-headline text-3xl font-bold">
              Types of Websites We Build
            </h2>
          </div>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {servicesOffered.map(service => (
              <div
                key={service.name}
                className="flex flex-col items-center text-center"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                  {service.icon}
                </div>
                <h3 className="mt-4 text-sm font-semibold">{service.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-headline text-3xl font-bold">
                Features Included in Every Project
              </h2>
              <ul className="mt-6 space-y-4">
                {featuresIncluded.map(feature => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                    <span className="text-lg">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <Card>
                <CardHeader>
                  <CardTitle>Our Technology Stack</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                  {techStack.map(tech => (
                    <div
                      key={tech}
                      className="rounded-md bg-secondary px-3 py-1 text-sm font-medium"
                    >
                      {tech}
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-headline text-3xl font-bold">Ideal For</h2>
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8">
            {idealFor.map(item => (
              <div key={item.name} className="flex flex-col items-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-background text-primary border-2 border-primary/20">
                  {item.icon}
                </div>
                <h3 className="mt-4 font-semibold">{item.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center">
            <h2 className="font-headline text-3xl font-bold">
              Frequently Asked Questions
            </h2>
          </div>
          <Accordion type="single" collapsible className="w-full mt-8">
            {faqs.map(faq => (
              <AccordionItem key={faq.question} value={faq.question}>
                <AccordionTrigger className="text-lg text-left">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-headline text-3xl font-bold">
            Let&apos;s Build Your Online Presence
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
