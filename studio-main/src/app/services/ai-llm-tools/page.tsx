import React from 'react';
import { Metadata } from 'next';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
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
  BotMessageSquare,
  Sparkles,
  Database,
  FileText,
  Workflow,
  ShieldCheck,
  Rocket,
  Cloud
} from 'lucide-react';
import Link from 'next/link';
import { SchemaMarkup } from '@/components/SchemaMarkup';
import { siteConfig } from '@/lib/site';
import { Breadcrumb } from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: {
    absolute: 'LLM Chatbot & AI Agent Development for Business | InventaCore',
  },
  description:
    'Build intelligent chatbots, Auto-EDA tools, and AI agents using LangChain and LLMs. Custom AI tools for your specific business workflows.',
  alternates: {
    canonical: `${siteConfig.url}/services/ai-llm-tools`,
  },
  openGraph: {
    title: 'LLM Chatbot & AI Agent Development for Business | InventaCore',
    description:
      'Build intelligent chatbots, Auto-EDA tools, and AI agents using LangChain and LLMs. Custom AI tools for your specific business workflows.',
    url: `${siteConfig.url}/services/ai-llm-tools`,
    siteName: siteConfig.name,
    type: 'website',
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: 'InventaCore AI LLM Tools',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LLM Chatbot & AI Agent Development for Business | InventaCore',
    description:
      'Build intelligent chatbots, Auto-EDA tools, and AI agents using LangChain and LLMs. Custom AI tools for your specific business workflows.',
  },
};

const toolsWeBuild = [
    { icon: <BotMessageSquare />, name: 'AI Chatbots & Virtual Assistants' },
    { icon: <Workflow />, name: 'Custom AI Agents for Automation' },
    { icon: <Database />, name: 'RAG (Retrieval-Augmented Generation) Systems' },
    { icon: <FileText />, name: 'Content Generation & Summarization Tools' },
    { icon: <Sparkles />, name: 'LLM-Powered Data Analysis Tools' },
];

const technologies = [
    'OpenAI / GPT-4',
    'Google Gemini',
    'LangChain & LlamaIndex',
    'Vector Databases (Pinecone, Chroma)',
    'FastAPI',
    'Next.js',
];

const benefits = [
    { title: 'Enhance Customer Engagement', description: 'Provide instant, 24/7 support and personalized interactions with AI chatbots.' },
    { title: 'Automate Repetitive Workflows', description: 'Save time and reduce errors by automating tasks like data entry, analysis, and reporting.' },
    { title: 'Unlock New Capabilities', description: 'Leverage generative AI for creative content, complex problem-solving, and more.' },
    { title: 'Instant, Intelligent Responses', description: 'Build systems that can understand and process information from your own documents.' },
];

const faqs = [
    {
      question: 'What is a Large Language Model (LLM)?',
      answer:
        'An LLM is a type of artificial intelligence trained on vast amounts of text data, allowing it to understand, generate, and manipulate human language. Models like OpenAI\'s GPT-4 and Google\'s Gemini are leading examples.',
    },
    {
      question: 'What is RAG (Retrieval-Augmented Generation)?',
      answer:
        'RAG is a technique that allows an LLM to access and use information from your own private documents or databases. This enables the AI to answer specific questions about your business data, creating powerful, context-aware chatbots and tools.',
    },
    {
      question: 'How do you handle data privacy and security with LLMs?',
      answer:
        'We prioritize data security. For sensitive data, we use secure APIs and can implement solutions that do not require sending your data to third-party model providers. For RAG systems, your documents are stored securely in a vector database, and only relevant snippets are sent to the LLM at query time.',
    },
  ];

const trustBadges = [
  { icon: <ShieldCheck />, text: 'Secure' },
  { icon: <Rocket />, text: 'Scalable' },
  { icon: <Cloud />, text: 'Reliable' },
];

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'LLM Chatbot & AI Agent Development',
  provider: {
    '@type': 'Organization',
    name: siteConfig.name,
    url: siteConfig.url,
  },
  serviceType: 'AI Chatbot, LLM Agent, Automation',
  areaServed: ['PK', 'International'],
  url: `${siteConfig.url}/services/ai-llm-tools`,
  description:
    'Build intelligent chatbots, Auto-EDA tools, and AI agents using LangChain and LLMs. Custom AI tools for your specific business workflows.',
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: siteConfig.url,
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Services',
      item: `${siteConfig.url}/services`,
    },
    {
      '@type': 'ListItem',
      position: 3,
      name: 'AI LLM Tools',
      item: `${siteConfig.url}/services/ai-llm-tools`,
    },
  ],
};

export default function AiLlmToolsPage() {
  return (
    <>
      <SchemaMarkup
        schemas={[
          { id: 'service-schema-ai-llm-tools', schema: serviceSchema },
          { id: 'breadcrumb-schema-ai-llm-tools', schema: breadcrumbSchema },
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
              { label: 'AI Tools', href: '/services/ai-llm-tools' },
            ]}
          />
          <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Leverage Next-Gen AI with Custom LLM-Based Tools
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg leading-8 text-muted-foreground md:text-xl">
            We build sophisticated AI agents, intelligent chatbots, and custom integrations using the power of Large Language Models (LLMs).
          </p>
          <div className="mt-8 flex justify-center">
            <Button asChild size="lg">
              <Link href="/custom-quote">Build Your AI Tool</Link>
            </Button>
          </div>
          <div className="mt-12 flex justify-center gap-8">
            {trustBadges.map(badge => (
              <div key={badge.text} className="flex items-center gap-2 text-muted-foreground">
                {React.cloneElement(badge.icon, { className: 'h-5 w-5 text-primary' })}
                <span>{badge.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="font-headline text-3xl font-bold">What We Build</h2>
             <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                From conversational agents to powerful automation tools, we bring your AI ideas to life.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
             {toolsWeBuild.map(item => (
              <div key={item.name} className="flex flex-col items-center text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                  {item.icon}
                </div>
                <h3 className="mt-4 text-sm font-semibold">{item.name}</h3>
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
                        Business Benefits of LLM Integration
                    </h2>
                     <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {benefits.map((point) => (
                            <Card key={point.title} className="p-6 bg-card/50">
                                <CardTitle className="text-xl">{point.title}</CardTitle>
                                <CardContent className="pt-4 px-0">
                                    <p className="text-muted-foreground">{point.description}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
                 <div>
                    <Card>
                        <CardHeader>
                        <CardTitle>Technologies We Master</CardTitle>
                        </CardHeader>
                        <CardContent className="flex flex-wrap gap-2">
                        {technologies.map(tool => (
                            <div
                            key={tool}
                            className="rounded-md bg-secondary px-3 py-1 text-sm font-medium"
                            >
                            {tool}
                            </div>
                        ))}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
      </section>

      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center">
            <h2 className="font-headline text-3xl font-bold">
              Frequently Asked Questions
            </h2>
          </div>
          <Accordion type="single" collapsible className="w-full mt-8">
            {faqs.map(faq => (
              <AccordionItem key={faq.question} value={faq.question}>
                <AccordionTrigger className="text-lg text-left">{faq.question}</AccordionTrigger>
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
            Bring Advanced AI Capabilities to Your Business
          </h2>
          <div className="mt-8 flex justify-center gap-4">
            <Button asChild size="lg">
              <Link href="/free-consultation">Get Free Consultation</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/contact">Contact Our Team</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
