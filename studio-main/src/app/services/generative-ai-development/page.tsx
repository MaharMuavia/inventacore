import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { BrainCircuit, Database, Shield, Cpu, Check, Lock, Layers } from 'lucide-react';
import { SchemaMarkup } from '@/components/SchemaMarkup';
import { siteConfig } from '@/lib/site';
import Breadcrumb from '@/components/Breadcrumb';
import { LeadForm } from '@/components/shared/lead-form';

export const metadata: Metadata = {
  title: {
    absolute: 'Generative AI & LLM Development Services | InventaCore AI',
  },
  description:
    'InventaCore AI builds secure LLM applications, enterprise Retrieval-Augmented Generation (RAG) systems, domain-specific AI assistants, and fine-tuned model pipelines.',
  alternates: {
    canonical: `${siteConfig.url}/services/generative-ai-development`,
  },
  openGraph: {
    title: 'Generative AI & LLM Development Services | InventaCore AI',
    description:
      'InventaCore AI builds secure LLM applications, enterprise Retrieval-Augmented Generation (RAG) systems, domain-specific AI assistants, and fine-tuned model pipelines.',
    url: `${siteConfig.url}/services/generative-ai-development`,
    siteName: siteConfig.name,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Generative AI & LLM Development Services | InventaCore AI',
    description:
      'InventaCore AI builds secure LLM applications, enterprise Retrieval-Augmented Generation (RAG) systems, domain-specific AI assistants, and fine-tuned model pipelines.',
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${siteConfig.url}/services` },
    { '@type': 'ListItem', position: 3, name: 'Generative AI & LLMs', item: `${siteConfig.url}/services/generative-ai-development` },
  ],
};

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Generative AI & LLM Development Services',
  provider: { '@type': 'Organization', name: siteConfig.name, url: siteConfig.url },
  serviceType: 'Generative AI Engineering, RAG Systems, Custom LLM Applications',
  url: `${siteConfig.url}/services/generative-ai-development`,
  description: 'Enterprise Generative AI development, RAG architecture, vector database integration, fine-tuning, and private LLM deployments.',
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'When should a business choose RAG over Fine-Tuning?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'RAG (Retrieval-Augmented Generation) is ideal for enterprise applications requiring real-time updates, strict source attribution, and zero data leakage without high retraining costs. Fine-tuning is preferred when altering model style, domain jargon, specialized syntax, or reducing latency for small localized models.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is private corporate data safe when using Generative AI?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We architect private RAG pipelines using enterprise cloud endpoints (AWS Bedrock, Azure OpenAI, GCP Vertex AI) or deploy open-weight models (Llama, Mistral) on dedicated private infrastructure with zero external data retention.',
      },
    },
  ],
};

export default function GenerativeAIDevelopmentPage() {
  return (
    <>
      <SchemaMarkup
        schemas={[
          { id: 'breadcrumb-genai', schema: breadcrumbSchema },
          { id: 'service-genai', schema: serviceSchema },
          { id: 'faq-genai', schema: faqSchema },
        ]}
      />

      <section className="w-full py-16 md:py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <Breadcrumb
            items={[
              { label: 'Home', href: '/' },
              { label: 'Services', href: '/services' },
              { label: 'Generative AI & LLM Applications' },
            ]}
          />
          <div className="mt-8 max-w-4xl">
            <Badge variant="outline" className="mb-4">
              Enterprise LLMs &amp; RAG Architecture
            </Badge>
            <h1 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
              Generative AI &amp; LLM Application Services
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground md:text-xl">
              Build secure LLM-powered tools, enterprise retrieval-augmented generation (RAG) architectures, internal domain knowledge bases, and custom generative applications.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button asChild size="lg">
                <Link href="#consultation">Request Generative AI Proposal</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/portfolio">Explore Case Studies</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services & Deliverables */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="font-headline text-2xl font-bold sm:text-3xl text-center">
            Generative AI Deliverables
          </h2>
          <p className="mt-3 text-center text-muted-foreground max-w-2xl mx-auto">
            From proof of concept to secure multi-tenant production setups, we deliver robust LLM applications.
          </p>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            <Card>
              <CardHeader>
                <Database className="h-8 w-8 text-primary mb-2" />
                <CardTitle className="text-xl">Enterprise RAG Systems</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground leading-relaxed">
                Connect LLMs to internal PDFs, Notion, Confluence, SharePoint, and SQL databases with hybrid semantic search and strict document access filters.
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <BrainCircuit className="h-8 w-8 text-primary mb-2" />
                <CardTitle className="text-xl">Fine-Tuning &amp; Model Adaptation</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground leading-relaxed">
                Fine-tune open-weight models (Llama 3, Qwen, Mistral) on proprietary domain datasets for specialized task accuracy and cost reduction.
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Lock className="h-8 w-8 text-primary mb-2" />
                <CardTitle className="text-xl">Private LLM Infrastructure</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground leading-relaxed">
                Depending on project requirements, solutions can be designed for managed cloud, private-cloud, or customer-controlled infrastructure, configured to prevent model training on your private business data.
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Security & Reliability */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h2 className="font-headline text-2xl font-bold sm:text-3xl">
              Security, Verification &amp; Guardrails
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Generative AI systems require defensive engineering against hallucinations, prompt injection attacks, and data leakage. Our applications include active guardrails at every layer.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="p-6 rounded-xl border bg-card">
              <Shield className="h-6 w-6 text-primary mb-2" />
              <h3 className="font-semibold text-foreground">Prompt Injection Protection</h3>
              <p className="mt-2 text-xs text-muted-foreground">Input sanitization and adversarial detection to prevent prompt override attempts.</p>
            </div>
            <div className="p-6 rounded-xl border bg-card">
              <Layers className="h-6 w-6 text-primary mb-2" />
              <h3 className="font-semibold text-foreground">Citation &amp; Source Attribution</h3>
              <p className="mt-2 text-xs text-muted-foreground">Direct link generation to underlying source documents for factual verification.</p>
            </div>
            <div className="p-6 rounded-xl border bg-card">
              <Cpu className="h-6 w-6 text-primary mb-2" />
              <h3 className="font-semibold text-foreground">Cost &amp; Token Optimization</h3>
              <p className="mt-2 text-xs text-muted-foreground">Semantic caching, model routing, and prompt compression to control API usage costs.</p>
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
              <AccordionTrigger>When should a business choose RAG over Fine-Tuning?</AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                RAG (Retrieval-Augmented Generation) is ideal for enterprise applications requiring real-time updates, strict source attribution, and zero data leakage without high retraining costs. Fine-tuning is preferred when altering model style, domain jargon, specialized syntax, or reducing latency for small localized models.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>Is private corporate data safe when using Generative AI?</AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                Yes. We architect private RAG pipelines using enterprise cloud endpoints (AWS Bedrock, Azure OpenAI, GCP Vertex AI) or deploy open-weight models (Llama, Mistral) on dedicated private infrastructure with zero external data retention.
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
              <CardTitle className="font-headline text-2xl font-bold">Request Generative AI Consultation</CardTitle>
              <p className="text-sm text-muted-foreground mt-2">
                Share your generative AI requirements with our solution architects.
              </p>
            </CardHeader>
            <CardContent>
              <LeadForm
                source="Generative AI Page"
                formFields={['name', 'email', 'company', 'role', 'projectType', 'budget', 'message']}
                buttonText="Submit Generative AI Inquiry"
                successMessage="Your consultation request has been received."
              />
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  );
}
