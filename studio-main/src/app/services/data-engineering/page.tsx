import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Database, Layers, Workflow, Check, ShieldCheck, Server } from 'lucide-react';
import { SchemaMarkup } from '@/components/SchemaMarkup';
import { siteConfig } from '@/lib/site';
import Breadcrumb from '@/components/Breadcrumb';
import { LeadForm } from '@/components/shared/lead-form';

export const metadata: Metadata = {
  title: {
    absolute: 'Data Engineering Services | Pipelines & Cloud Warehousing | InventaCore AI',
  },
  description:
    'InventaCore AI builds high-performance data pipelines, ETL/ELT workflows, cloud data warehouses, and AI-ready data infrastructure for growing organizations.',
  alternates: {
    canonical: `${siteConfig.url}/services/data-engineering`,
  },
  openGraph: {
    title: 'Data Engineering Services | Pipelines & Cloud Warehousing | InventaCore AI',
    description:
      'InventaCore AI builds high-performance data pipelines, ETL/ELT workflows, cloud data warehouses, and AI-ready data infrastructure for growing organizations.',
    url: `${siteConfig.url}/services/data-engineering`,
    siteName: siteConfig.name,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Data Engineering Services | Pipelines & Cloud Warehousing | InventaCore AI',
    description:
      'InventaCore AI builds high-performance data pipelines, ETL/ELT workflows, cloud data warehouses, and AI-ready data infrastructure for growing organizations.',
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${siteConfig.url}/services` },
    { '@type': 'ListItem', position: 3, name: 'Data Engineering', item: `${siteConfig.url}/services/data-engineering` },
  ],
};

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Data Engineering Services',
  provider: { '@type': 'Organization', name: siteConfig.name, url: siteConfig.url },
  serviceType: 'Data Pipelines, Data Warehousing, ETL/ELT Engineering',
  url: `${siteConfig.url}/services/data-engineering`,
  description: 'Scalable data pipeline creation, cloud data warehouse modeling, real-time streaming, and AI-ready data infrastructure.',
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Why is robust data engineering essential before implementing AI?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'AI models rely strictly on data quality, freshness, and consistency. Poorly structured data pipelines result in inaccurate predictions, high latency, and security risks. Data engineering establishes automated cleaning, schema enforcement, and reliable ingestion pipelines required for AI stability.',
      },
    },
    {
      '@type': 'Question',
      name: 'Which cloud databases and warehouses do you support?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We work extensively across Snowflake, Google BigQuery, Amazon Redshift, PostgreSQL, Supabase, Apache Kafka, and Databricks.',
      },
    },
  ],
};

export default function DataEngineeringPage() {
  return (
    <>
      <SchemaMarkup
        schemas={[
          { id: 'breadcrumb-data-eng', schema: breadcrumbSchema },
          { id: 'service-data-eng', schema: serviceSchema },
          { id: 'faq-data-eng', schema: faqSchema },
        ]}
      />

      <section className="w-full py-16 md:py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <Breadcrumb
            items={[
              { label: 'Home', href: '/' },
              { label: 'Services', href: '/services' },
              { label: 'Data Engineering' },
            ]}
          />
          <div className="mt-8 max-w-4xl">
            <Badge variant="outline" className="mb-4">
              ETL/ELT Pipelines &amp; Cloud Warehouses
            </Badge>
            <h1 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
              Data Engineering Services
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground md:text-xl">
              Construct reliable data pipelines, automated ETL/ELT workflows, cloud data warehouses, and scalable data infrastructure designed to power operational analytics and production AI.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button asChild size="lg">
                <Link href="#consultation">Discuss Data Pipeline Project</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/portfolio">Explore Data Architecture</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="font-headline text-2xl font-bold text-center sm:text-3xl">
            Data Infrastructure Solutions
          </h2>
          <p className="mt-3 text-center text-muted-foreground max-w-2xl mx-auto">
            Clean, architect, and orchestrate data flows across disparate corporate systems.
          </p>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            <Card>
              <CardHeader>
                <Workflow className="h-8 w-8 text-primary mb-2" />
                <CardTitle className="text-xl">Automated ETL &amp; ELT Pipelines</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground leading-relaxed">
                Build batch and real-time streaming pipelines using Airflow, dbt, and Spark to ingest, transform, and validate enterprise data automatically.
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Database className="h-8 w-8 text-primary mb-2" />
                <CardTitle className="text-xl">Cloud Data Warehousing</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground leading-relaxed">
                Design scalable dimensional schemas (star/snowflake) in BigQuery, Snowflake, or PostgreSQL optimized for rapid analytical queries.
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Server className="h-8 w-8 text-primary mb-2" />
                <CardTitle className="text-xl">AI-Ready Data Preparation</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground leading-relaxed">
                Feature store engineering, automated data quality checks, deduplication, and vector database embeddings for LLM context retrieval.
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
              Supported Data Technologies
            </h2>
            <div className="mt-6 flex flex-wrap gap-2">
              {['Python', 'SQL', 'PostgreSQL', 'Google BigQuery', 'Snowflake', 'dbt', 'Apache Airflow', 'Kafka', 'Apache Spark', 'Supabase', 'Docker', 'GCP', 'AWS'].map((tech) => (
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
              <AccordionTrigger>Why is robust data engineering essential before implementing AI?</AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                AI models rely strictly on data quality, freshness, and consistency. Poorly structured data pipelines result in inaccurate predictions, high latency, and security risks. Data engineering establishes automated cleaning, schema enforcement, and reliable ingestion pipelines required for AI stability.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>Which cloud databases and warehouses do you support?</AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                We work extensively across Snowflake, Google BigQuery, Amazon Redshift, PostgreSQL, Supabase, Apache Kafka, and Databricks.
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
              <CardTitle className="font-headline text-2xl font-bold">Request Data Engineering Consultation</CardTitle>
              <p className="text-sm text-muted-foreground mt-2">
                Speak with our data architects to design your pipeline infrastructure.
              </p>
            </CardHeader>
            <CardContent>
              <LeadForm
                source="Data Engineering Page"
                formFields={['name', 'email', 'company', 'role', 'projectType', 'budget', 'message']}
                buttonText="Request Pipeline Architecture Proposal"
                successMessage="Thank you. Our data engineering lead will respond shortly."
              />
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  );
}
