import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Workflow, Cpu, ShieldCheck, Check, Zap, Layers } from 'lucide-react';
import { SchemaMarkup } from '@/components/SchemaMarkup';
import { siteConfig } from '@/lib/site';
import Breadcrumb from '@/components/Breadcrumb';
import { LeadForm } from '@/components/shared/lead-form';

export const metadata: Metadata = {
  title: {
    absolute: 'AI Automation Services | Intelligent Business Automation | InventaCore AI',
  },
  description:
    'InventaCore AI automates repetitive business processes using custom AI models, intelligent workflow orchestration, API integrations, and controlled human approvals.',
  alternates: {
    canonical: `${siteConfig.url}/services/ai-automation`,
  },
  openGraph: {
    title: 'AI Automation Services | Intelligent Business Automation | InventaCore AI',
    description:
      'InventaCore AI automates repetitive business processes using custom AI models, intelligent workflow orchestration, API integrations, and controlled human approvals.',
    url: `${siteConfig.url}/services/ai-automation`,
    siteName: siteConfig.name,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Automation Services | Intelligent Business Automation | InventaCore AI',
    description:
      'InventaCore AI automates repetitive business processes using custom AI models, intelligent workflow orchestration, API integrations, and controlled human approvals.',
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${siteConfig.url}/services` },
    { '@type': 'ListItem', position: 3, name: 'AI Automation Services', item: `${siteConfig.url}/services/ai-automation` },
  ],
};

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'AI Automation Services',
  provider: { '@type': 'Organization', name: siteConfig.name, url: siteConfig.url },
  serviceType: 'Intelligent Process Automation, AI Workflow Integration, System Automation',
  url: `${siteConfig.url}/services/ai-automation`,
  description: 'Automate business operations with custom AI models, document processing, API workflow orchestration, and human-in-the-loop validation.',
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How does AI automation differ from traditional Robotic Process Automation (RPA)?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Traditional RPA relies on brittle UI scripting that breaks whenever interface layouts change. AI automation leverages machine learning and LLM reasoning to handle unstructured inputs (emails, unstructured PDFs, complex support messages) adaptively.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can human approvals be required before automated actions occur?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We design human-in-the-loop (HITL) control gates for high-stakes workflows (payments, contract execution, sensitive data changes) where AI prepares the payload and presents a one-click review interface.',
      },
    },
  ],
};

export default function AIAutomationPage() {
  return (
    <>
      <SchemaMarkup
        schemas={[
          { id: 'breadcrumb-automation', schema: breadcrumbSchema },
          { id: 'service-automation', schema: serviceSchema },
          { id: 'faq-automation', schema: faqSchema },
        ]}
      />

      <section className="w-full py-16 md:py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <Breadcrumb
            items={[
              { label: 'Home', href: '/' },
              { label: 'Services', href: '/services' },
              { label: 'AI Automation' },
            ]}
          />
          <div className="mt-8 max-w-4xl">
            <Badge variant="outline" className="mb-4">
              Process Automation &amp; Workflow Orchestration
            </Badge>
            <h1 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
              AI Automation Services
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground md:text-xl">
              Replace tedious manual data processing, document routing, customer intake, and cross-system syncs with intelligent AI workflows engineered for accuracy and safety.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button asChild size="lg">
                <Link href="#consultation">Book Automation Assessment</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/portfolio">Explore Automation Use Cases</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="font-headline text-2xl font-bold text-center sm:text-3xl">
            Intelligent Automation Solutions
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            <Card>
              <CardHeader>
                <Workflow className="h-8 w-8 text-primary mb-2" />
                <CardTitle className="text-xl">Document Processing Automation</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground leading-relaxed">
                Automatically extract structured data from unstructured invoices, receipts, legal contracts, and medical forms with high accuracy.
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Zap className="h-8 w-8 text-primary mb-2" />
                <CardTitle className="text-xl">System Integration &amp; Sync</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground leading-relaxed">
                Connect disparate platforms (CRMs, ERPs, billing systems, support queues) with intelligent API middleware and validation checks.
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <ShieldCheck className="h-8 w-8 text-primary mb-2" />
                <CardTitle className="text-xl">Controlled Human-in-the-Loop</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground leading-relaxed">
                Configure confidence thresholds where routine items process automatically while low-confidence edge cases get routed to team dashboards for approval.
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
              Automation Technology Stack
            </h2>
            <div className="mt-6 flex flex-wrap gap-2">
              {['Python', 'Node.js', 'FastAPI', 'Celery', 'Redis', 'PostgreSQL', 'LangChain', 'Docker', 'REST APIs', 'Webhooks', 'Airflow'].map((tech) => (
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
              <AccordionTrigger>How does AI automation differ from traditional Robotic Process Automation (RPA)?</AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                Traditional RPA relies on brittle UI scripting that breaks whenever interface layouts change. AI automation leverages machine learning and LLM reasoning to handle unstructured inputs (emails, unstructured PDFs, complex support messages) adaptively.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>Can human approvals be required before automated actions occur?</AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                Yes. We design human-in-the-loop (HITL) control gates for high-stakes workflows (payments, contract execution, sensitive data changes) where AI prepares the payload and presents a one-click review interface.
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
              <CardTitle className="font-headline text-2xl font-bold">Request Automation Assessment</CardTitle>
              <p className="text-sm text-muted-foreground mt-2">
                Share your target operational processes with our engineering team.
              </p>
            </CardHeader>
            <CardContent>
              <LeadForm
                source="AI Automation Page"
                formFields={['name', 'email', 'company', 'role', 'projectType', 'budget', 'message']}
                buttonText="Submit Automation Inquiry"
                successMessage="Thank you. We will review your process details and respond."
              />
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  );
}
