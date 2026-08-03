import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { LineChart, BarChart3, PieChart, Check, ShieldCheck, Activity } from 'lucide-react';
import { SchemaMarkup } from '@/components/SchemaMarkup';
import { siteConfig } from '@/lib/site';
import Breadcrumb from '@/components/Breadcrumb';
import { LeadForm } from '@/components/shared/lead-form';

export const metadata: Metadata = {
  title: {
    absolute: 'Data Analytics Services | Dashboards & BI Platforms | InventaCore AI',
  },
  description:
    'InventaCore AI develops interactive decision-support dashboards, business intelligence systems, executive KPI platforms, and custom analytics web applications.',
  alternates: {
    canonical: `${siteConfig.url}/services/data-analytics`,
  },
  openGraph: {
    title: 'Data Analytics Services | Dashboards & BI Platforms | InventaCore AI',
    description:
      'InventaCore AI develops interactive decision-support dashboards, business intelligence systems, executive KPI platforms, and custom analytics web applications.',
    url: `${siteConfig.url}/services/data-analytics`,
    siteName: siteConfig.name,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Data Analytics Services | Dashboards & BI Platforms | InventaCore AI',
    description:
      'InventaCore AI develops interactive decision-support dashboards, business intelligence systems, executive KPI platforms, and custom analytics web applications.',
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${siteConfig.url}/services` },
    { '@type': 'ListItem', position: 3, name: 'Data Analytics', item: `${siteConfig.url}/services/data-analytics` },
  ],
};

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Data Analytics Platforms Services',
  provider: { '@type': 'Organization', name: siteConfig.name, url: siteConfig.url },
  serviceType: 'Business Intelligence, Interactive Dashboards, Exploratory Data Analysis',
  url: `${siteConfig.url}/services/data-analytics`,
  description: 'Custom BI dashboards, real-time reporting applications, exploratory data analysis, KPI visualization, and decision-support systems.',
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Do you build standalone analytics tools or integrate with BI platforms like Power BI?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We build both custom full-stack analytics applications (using React/Next.js and Recharts/D3) and enterprise BI reporting dashboards within Power BI, Tableau, and Looker.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can analytics dashboards update in real time?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We engineer real-time event streaming integrations and WebSockets to push operational updates continuously to decision dashboards.',
      },
    },
  ],
};

export default function DataAnalyticsPage() {
  return (
    <>
      <SchemaMarkup
        schemas={[
          { id: 'breadcrumb-analytics', schema: breadcrumbSchema },
          { id: 'service-analytics', schema: serviceSchema },
          { id: 'faq-analytics', schema: faqSchema },
        ]}
      />

      <section className="w-full py-16 md:py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <Breadcrumb
            items={[
              { label: 'Home', href: '/' },
              { label: 'Services', href: '/services' },
              { label: 'Data Analytics Platforms' },
            ]}
          />
          <div className="mt-8 max-w-4xl">
            <Badge variant="outline" className="mb-4">
              BI Dashboards &amp; Decision Support
            </Badge>
            <h1 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
              Data Analytics Platforms &amp; BI Services
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground md:text-xl">
              Transform raw database records into interactive executive dashboards, real-time KPI monitoring platforms, and custom business intelligence applications.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button asChild size="lg">
                <Link href="#consultation">Discuss Analytics Requirements</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/portfolio">Explore Analytics Demos</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="font-headline text-2xl font-bold text-center sm:text-3xl">
            Data Analytics Capabilities
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            <Card>
              <CardHeader>
                <BarChart3 className="h-8 w-8 text-primary mb-2" />
                <CardTitle className="text-xl">Custom BI Dashboards</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground leading-relaxed">
                Tailored web dashboards providing multi-dimensional breakdown of sales, operational metrics, customer cohorts, and financial trends.
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Activity className="h-8 w-8 text-primary mb-2" />
                <CardTitle className="text-xl">Real-Time Performance Tracking</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground leading-relaxed">
                Live monitoring interfaces for inventory movement, logistics status, server performance, and active customer sessions.
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <PieChart className="h-8 w-8 text-primary mb-2" />
                <CardTitle className="text-xl">Exploratory Data Analysis (EDA)</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground leading-relaxed">
                Rigorous statistical inspection of historical datasets to uncover revenue drivers, bottleneck causes, and actionable growth opportunities.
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
              Analytics Stack
            </h2>
            <div className="mt-6 flex flex-wrap gap-2">
              {['Python', 'Pandas', 'Power BI', 'Recharts', 'React', 'Next.js', 'PostgreSQL', 'BigQuery', 'SQL', 'FastAPI', 'Tailwind CSS'].map((tech) => (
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
              <AccordionTrigger>Do you build standalone analytics tools or integrate with BI platforms like Power BI?</AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                We build both custom full-stack analytics applications (using React/Next.js and Recharts/D3) and enterprise BI reporting dashboards within Power BI, Tableau, and Looker.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>Can analytics dashboards update in real time?</AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                Yes. We engineer real-time event streaming integrations and WebSockets to push operational updates continuously to decision dashboards.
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
              <CardTitle className="font-headline text-2xl font-bold">Request Data Analytics Proposal</CardTitle>
              <p className="text-sm text-muted-foreground mt-2">
                Share your reporting and dashboard needs with our analytics team.
              </p>
            </CardHeader>
            <CardContent>
              <LeadForm
                source="Data Analytics Page"
                formFields={['name', 'email', 'company', 'role', 'projectType', 'budget', 'message']}
                buttonText="Submit Analytics Inquiry"
                successMessage="Thank you. We will review your request and get in touch."
              />
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  );
}
