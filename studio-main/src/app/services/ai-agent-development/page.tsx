import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Bot, ShieldCheck, Check, ArrowRight, Terminal, Cpu, Workflow, Database, Lock } from 'lucide-react';
import { SchemaMarkup } from '@/components/SchemaMarkup';
import { siteConfig } from '@/lib/site';
import Breadcrumb from '@/components/Breadcrumb';
import { LeadForm } from '@/components/shared/lead-form';

export const metadata: Metadata = {
  title: {
    absolute: 'AI Agent Development Company | Enterprise Autonomous Agents | InventaCore AI',
  },
  description:
    'InventaCore AI builds autonomous AI agents that reason, execute complex workflows, access approved enterprise datasets, use APIs, and operate with human oversight.',
  alternates: {
    canonical: `${siteConfig.url}/services/ai-agent-development`,
  },
  openGraph: {
    title: 'AI Agent Development Company | Enterprise Autonomous Agents | InventaCore AI',
    description:
      'InventaCore AI builds autonomous AI agents that reason, execute complex workflows, access approved enterprise datasets, use APIs, and operate with human oversight.',
    url: `${siteConfig.url}/services/ai-agent-development`,
    siteName: siteConfig.name,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Agent Development Company | Enterprise Autonomous Agents | InventaCore AI',
    description:
      'InventaCore AI builds autonomous AI agents that reason, execute complex workflows, access approved enterprise datasets, use APIs, and operate with human oversight.',
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${siteConfig.url}/services` },
    { '@type': 'ListItem', position: 3, name: 'AI Agent Development', item: `${siteConfig.url}/services/ai-agent-development` },
  ],
};

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'AI Agent Development Services',
  provider: { '@type': 'Organization', name: siteConfig.name, url: siteConfig.url },
  serviceType: 'AI Agent Engineering, Autonomous Workflows, Tool-Using AI',
  url: `${siteConfig.url}/services/ai-agent-development`,
  description: 'Custom AI agent design, multi-agent orchestrations, function calling, memory persistence, and secure enterprise integration.',
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What is an AI agent compared to a standard chatbot?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A standard chatbot responds to prompt inputs with text generation. An AI agent is equipped with reasoning capability, persistent state, tool access (APIs, web browsers, code execution environments), and multi-step action execution to perform real-world operational tasks autonomously under human guidance.',
      },
    },
    {
      '@type': 'Question',
      name: 'How do you ensure AI agents execute actions safely?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We enforce strict role-based access control (RBAC), API rate-limiting, human-in-the-loop (HITL) authorization gates for critical write operations, sandboxed execution environments, and real-time audit logging.',
      },
    },
  ],
};

export default function AIAgentDevelopmentPage() {
  return (
    <>
      <SchemaMarkup
        schemas={[
          { id: 'breadcrumb-ai-agents', schema: breadcrumbSchema },
          { id: 'service-ai-agents', schema: serviceSchema },
          { id: 'faq-ai-agents', schema: faqSchema },
        ]}
      />

      {/* Hero Section */}
      <section className="w-full py-16 md:py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <Breadcrumb
            items={[
              { label: 'Home', href: '/' },
              { label: 'Services', href: '/services' },
              { label: 'AI Agent Development' },
            ]}
          />
          <div className="mt-8 max-w-4xl">
            <Badge variant="outline" className="mb-4">
              Autonomous Systems &amp; Tool Orchestration
            </Badge>
            <h1 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
              AI Agent Development Services
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground md:text-xl">
              Design and deploy autonomous, tool-using AI agents that execute complex multi-step workflows, query approved business databases, interact with third-party APIs, and operate with safety guardrails.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button asChild size="lg">
                <Link href="#consultation">Book an AI Agent Consultation</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/portfolio">View Agent Case Studies</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Key Business Value / Problems Solved */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h2 className="font-headline text-2xl font-bold sm:text-3xl">
              Operational Challenges Solved by AI Agents
            </h2>
            <p className="mt-3 text-muted-foreground">
              Traditional software requires explicit step-by-step logic for every scenario, while basic chatbots lack execution capabilities. AI agents bridge this gap by combining LLM reasoning with actual system execution.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            <Card>
              <CardHeader>
                <Workflow className="h-8 w-8 text-primary mb-2" />
                <CardTitle className="text-xl">Manual Workflow Bottlenecks</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground leading-relaxed">
                Automate complex, multi-system administrative tasks that require document inspection, database lookups, decision validation, and multi-department handoffs.
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Database className="h-8 w-8 text-primary mb-2" />
                <CardTitle className="text-xl">Siloed Knowledge &amp; Data</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground leading-relaxed">
                Empower teams with autonomous agents capable of aggregating real-time data from CRMs, ERPs, SQL databases, and internal APIs into structured answers and actions.
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <ShieldCheck className="h-8 w-8 text-primary mb-2" />
                <CardTitle className="text-xl">Controlled Operations</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground leading-relaxed">
                Implement human-in-the-loop approvals for sensitive write operations (refunds, code deployments, contract updates) while automating routine read/prep workflows.
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Capabilities & Deliverables */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <h2 className="font-headline text-2xl font-bold text-center sm:text-3xl">
            Agent Engineering Capabilities
          </h2>
          <p className="mt-3 text-center text-muted-foreground max-w-2xl mx-auto">
            We build agents tailored to your technical stack using modern frameworks and production-grade agentic architectures.
          </p>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border bg-card p-6">
              <Bot className="h-6 w-6 text-primary mb-3" />
              <h3 className="font-semibold text-foreground">Multi-Agent Orchestration</h3>
              <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                Manager-worker and hierarchical agent patterns where specialized agents collaborate on complex goals.
              </p>
            </div>
            <div className="rounded-xl border bg-card p-6">
              <Terminal className="h-6 w-6 text-primary mb-3" />
              <h3 className="font-semibold text-foreground">Custom Tooling &amp; Function Calling</h3>
              <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                Strict JSON-schema function definitions enabling agents to execute REST APIs, database queries, and script runners.
              </p>
            </div>
            <div className="rounded-xl border bg-card p-6">
              <Lock className="h-6 w-6 text-primary mb-3" />
              <h3 className="font-semibold text-foreground">Memory &amp; State Persistence</h3>
              <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                Short-term working memory and long-term vector/relational state storage for multi-turn sessions.
              </p>
            </div>
            <div className="rounded-xl border bg-card p-6">
              <Cpu className="h-6 w-6 text-primary mb-3" />
              <h3 className="font-semibold text-foreground">Evaluation &amp; Tracing</h3>
              <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                Complete execution trace logging, token utilization tracking, and automated agent evaluation pipelines.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Suitable Industries & Use Cases */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 items-center">
            <div>
              <h2 className="font-headline text-2xl font-bold sm:text-3xl">
                Real-World Enterprise Agent Use Cases
              </h2>
              <ul className="mt-6 space-y-4 text-sm text-muted-foreground">
                <li className="flex items-start">
                  <Check className="mr-3 h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-foreground block">Customer Support &amp; Incident Triage Agent</strong>
                    Autonomously diagnoses user reports, verifies user permissions, queries backend logs, and resolves tier-1 tickets.
                  </div>
                </li>
                <li className="flex items-start">
                  <Check className="mr-3 h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-foreground block">Financial &amp; Compliance Audit Agent</strong>
                    Extracts structured line items from invoices, reconciles them with bank statements, and flags discrepancies.
                  </div>
                </li>
                <li className="flex items-start">
                  <Check className="mr-3 h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-foreground block">Data Research &amp; Synthesis Agent</strong>
                    Gathers technical intelligence from multiple web and API sources, validates facts, and generates structured executive briefs.
                  </div>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-primary/20 bg-card p-8 shadow-xl">
              <h3 className="font-headline text-xl font-bold">Tech Stack &amp; Frameworks</h3>
              <div className="mt-6 flex flex-wrap gap-2">
                {['Python', 'TypeScript', 'LangChain', 'LangGraph', 'Genkit', 'LlamaIndex', 'FastAPI', 'PostgreSQL', 'Redis', 'Docker', 'OpenAI', 'Anthropic', 'Google Gemini'].map((tech) => (
                  <Badge key={tech} variant="secondary">
                    {tech}
                  </Badge>
                ))}
              </div>
              <p className="mt-6 text-xs text-muted-foreground">
                We select open-source or proprietary models based on latency requirements, privacy constraints, and hosting preferences.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="font-headline text-2xl font-bold text-center sm:text-3xl mb-8">
            Frequently Asked Questions
          </h2>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>What is an AI agent compared to a standard chatbot?</AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                A standard chatbot responds to prompt inputs with text generation. An AI agent is equipped with reasoning capability, persistent state, tool access (APIs, web browsers, code execution environments), and multi-step action execution to perform real-world operational tasks autonomously under human guidance.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>How do you ensure AI agents execute actions safely?</AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                We enforce strict role-based access control (RBAC), API rate-limiting, human-in-the-loop (HITL) authorization gates for critical write operations, sandboxed execution environments, and real-time audit logging.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>Can agents be integrated into existing internal software?</AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                Yes. We design agents as microservices exposing REST or gRPC endpoints, allowing them to easily embed into web portals, Slack/Teams workflows, mobile applications, or backend message queues.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="consultation" className="py-20">
        <div className="container mx-auto px-4 max-w-3xl">
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="font-headline text-2xl font-bold">Request an AI Agent Consultation</CardTitle>
              <p className="text-sm text-muted-foreground mt-2">
                Discuss your workflow automation goals with our senior AI engineers.
              </p>
            </CardHeader>
            <CardContent>
              <LeadForm
                source="AI Agent Development Page"
                formFields={['name', 'email', 'company', 'role', 'projectType', 'budget', 'message']}
                buttonText="Submit AI Agent Request"
                successMessage="Your request has been received. Our team will contact you within 24 hours."
              />
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  );
}
