import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Code2, Server, LayoutTemplate, Check, ShieldCheck, Layers } from 'lucide-react';
import { SchemaMarkup } from '@/components/SchemaMarkup';
import { siteConfig } from '@/lib/site';
import Breadcrumb from '@/components/Breadcrumb';
import { LeadForm } from '@/components/shared/lead-form';

export const metadata: Metadata = {
  title: {
    absolute: 'Custom Software & AI Application Development | InventaCore AI',
  },
  description:
    'InventaCore AI builds cloud-native web applications, custom enterprise platforms, API microservices, and AI-enabled software solutions for startups and business organizations.',
  alternates: {
    canonical: `${siteConfig.url}/services/custom-software-development`,
  },
  openGraph: {
    title: 'Custom Software & AI Application Development | InventaCore AI',
    description:
      'InventaCore AI builds cloud-native web applications, custom enterprise platforms, API microservices, and AI-enabled software solutions for startups and business organizations.',
    url: `${siteConfig.url}/services/custom-software-development`,
    siteName: siteConfig.name,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Custom Software & AI Application Development | InventaCore AI',
    description:
      'InventaCore AI builds cloud-native web applications, custom enterprise platforms, API microservices, and AI-enabled software solutions for startups and business organizations.',
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${siteConfig.url}/services` },
    { '@type': 'ListItem', position: 3, name: 'Custom Software Development', item: `${siteConfig.url}/services/custom-software-development` },
  ],
};

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Custom Software Development Services',
  provider: { '@type': 'Organization', name: siteConfig.name, url: siteConfig.url },
  serviceType: 'Full-Stack Web Engineering, AI Software Integration, Custom SaaS Development',
  url: `${siteConfig.url}/services/custom-software-development`,
  description: 'Full-stack Next.js and Node.js web applications, API integrations, cloud-native backend development, and customized business software platforms.',
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Who owns the source code and software IP?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'You retain 100% intellectual property and full ownership of all custom software code, repositories, database schemas, and configuration assets upon completion.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you build both frontend user interfaces and backend APIs?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We provide full-stack engineering covering modern Next.js/React user interfaces, REST/gRPC backend microservices, database architecture, authentication, and cloud infrastructure deployment.',
      },
    },
  ],
};

export default function CustomSoftwareDevelopmentPage() {
  return (
    <>
      <SchemaMarkup
        schemas={[
          { id: 'breadcrumb-custom-sw', schema: breadcrumbSchema },
          { id: 'service-custom-sw', schema: serviceSchema },
          { id: 'faq-custom-sw', schema: faqSchema },
        ]}
      />

      <section className="w-full py-16 md:py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <Breadcrumb
            items={[
              { label: 'Home', href: '/' },
              { label: 'Services', href: '/services' },
              { label: 'Custom Software Development' },
            ]}
          />
          <div className="mt-8 max-w-4xl">
            <Badge variant="outline" className="mb-4">
              Full-Stack Engineering &amp; AI Integration
            </Badge>
            <h1 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
              Custom Software Development Services
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground md:text-xl">
              Engineer production-grade web applications, SaaS products, internal tools, and microservices powered by modern full-stack frameworks and intelligent AI capabilities.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button asChild size="lg">
                <Link href="#consultation">Discuss Software Project</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/portfolio">Explore Software Work</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="font-headline text-2xl font-bold text-center sm:text-3xl">
            Software Engineering Capabilities
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            <Card>
              <CardHeader>
                <LayoutTemplate className="h-8 w-8 text-primary mb-2" />
                <CardTitle className="text-xl">Full-Stack Web Applications</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground leading-relaxed">
                Responsive, highly accessible Next.js and React applications optimized for performance, search engines, and enterprise security standards.
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Server className="h-8 w-8 text-primary mb-2" />
                <CardTitle className="text-xl">Cloud Backends &amp; APIs</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground leading-relaxed">
                Scalable Node.js, Python, and PostgreSQL backends with robust authentication, role-based permissions, and third-party integrations (Stripe, Supabase, Twilio).
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Code2 className="h-8 w-8 text-primary mb-2" />
                <CardTitle className="text-xl">Custom ERP &amp; Management Tools</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground leading-relaxed">
                Internal business management software, inventory tracking systems, order processing portals, and workflow management systems.
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h2 className="font-headline text-2xl font-bold sm:text-3xl">
              Software Engineering Tech Stack
            </h2>
            <div className="mt-6 flex flex-wrap gap-2">
              {['TypeScript', 'React', 'Next.js', 'Node.js', 'Python', 'Tailwind CSS', 'PostgreSQL', 'Supabase', 'Docker', 'Vercel', 'AWS', 'REST APIs', 'GraphQL'].map((tech) => (
                <Badge key={tech} variant="secondary">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="font-headline text-2xl font-bold text-center sm:text-3xl mb-8">
            Frequently Asked Questions
          </h2>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>Who owns the source code and software IP?</AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                You retain 100% intellectual property and full ownership of all custom software code, repositories, database schemas, and configuration assets upon completion.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>Do you build both frontend user interfaces and backend APIs?</AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                Yes. We provide full-stack engineering covering modern Next.js/React user interfaces, REST/gRPC backend microservices, database architecture, authentication, and cloud infrastructure deployment.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* Lead Form */}
      <section id="consultation" className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4 max-w-3xl">
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="font-headline text-2xl font-bold">Request Custom Software Proposal</CardTitle>
              <p className="text-sm text-muted-foreground mt-2">
                Outline your software specs to receive a technical scoping estimate.
              </p>
            </CardHeader>
            <CardContent>
              <LeadForm
                source="Custom Software Page"
                formFields={['name', 'email', 'company', 'role', 'projectType', 'budget', 'message']}
                buttonText="Submit Software Project Request"
                successMessage="Thank you. Our engineering team will get back to you within 24 hours."
              />
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  );
}
