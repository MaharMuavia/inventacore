import { Metadata } from 'next';
import Link from 'next/link';
import {
  HelpCircle,
  Sparkles,
  Wallet,
  Clock3,
  ShieldCheck,
  Cpu,
  MessageCircle,
} from 'lucide-react';
import { ReactNode } from 'react';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { EmailLinkButton } from '@/components/shared/email-link';
import { SchemaMarkup } from '@/components/SchemaMarkup';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    absolute: 'Frequently Asked Questions | InventaCore AI',
  },
  description:
    'Answers to common questions about AI engineering, custom LLM solutions, project timelines, engagement models, and working with InventaCore AI.',
  alternates: {
    canonical: `${siteConfig.url}/faq`,
  },
  openGraph: {
    title: 'Frequently Asked Questions | InventaCore AI',
    description:
      'Answers to common questions about AI engineering, custom LLM solutions, project timelines, engagement models, and working with InventaCore AI.',
    url: `${siteConfig.url}/faq`,
    siteName: siteConfig.name,
    type: 'website',
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: 'InventaCore AI FAQ',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Frequently Asked Questions | InventaCore AI',
    description:
      'Answers to common questions about AI engineering, custom LLM solutions, project timelines, engagement models, and working with InventaCore AI.',
  },
};

type FAQItem = { question: string; answer: string };

const faqSections: {
  title: string;
  description?: string;
  icon: ReactNode;
  items: FAQItem[];
}[] = [
  {
    title: 'General',
    description:
      'What InventaCore AI is, who we serve, and where we operate.',
    icon: <HelpCircle className="h-6 w-6 text-primary" />,
    items: [
      {
        question: 'What is InventaCore AI?',
        answer:
          'A registered AI and software engineering company that designs and builds custom AI agents, LLM applications, machine learning products, data platforms, and custom software for startups and organizations worldwide.',
      },
      {
        question: 'Where are you based?',
        answer:
          'We are headquartered in Islamabad, Pakistan and deliver software and AI solutions remotely to clients globally.',
      },
      {
        question: 'Who do you work with?',
        answer:
          'Startups, SMEs, enterprises, NGOs, research organizations, and international business clients requiring applied AI, data engineering, and custom software development.',
      },
    ],
  },
  {
    title: 'Services & Engagement',
    description: 'What we build and how we partner with organizations.',
    icon: <Sparkles className="h-6 w-6 text-primary" />,
    items: [
      {
        question: 'What core services do you provide?',
        answer:
          'AI Agent Development, Generative AI & LLM integration, Machine Learning models, Data Engineering, Data Analytics platforms, AI Automation, and Custom Software engineering. View all capabilities at /services.',
      },
      {
        question: 'Can you build custom AI agents and chatbots?',
        answer:
          'Yes. We architect LLM-powered agents and retrieval systems tailored to your domain data, internal tools, and business workflows using modern orchestration frameworks.',
      },
      {
        question: 'Which engagement models do you offer?',
        answer:
          'We provide five engagement options: AI Discovery & Strategy, Prototype/POC, MVP Development, Production AI Systems, and Dedicated Engineering Partnerships. Explore details at /pricing.',
      },
      {
        question: 'Which industries do you serve?',
        answer:
          'Retail, e-commerce, SaaS, manufacturing, healthcare analytics, financial technology, and operations domains needing applied data intelligence or automated workflows.',
      },
    ],
  },
  {
    title: 'Pricing & Scoping',
    description: 'How project costs and proposals are evaluated.',
    icon: <Wallet className="h-6 w-6 text-primary" />,
    items: [
      {
        question: 'How are project estimates calculated?',
        answer:
          'Estimates are based on technical requirements, dataset complexity, model evaluation needs, architectural security, and integration scope. See engagement models at /pricing.',
      },
      {
        question: 'What is the payment structure?',
        answer:
          'Projects are delivered under defined milestone contracts or monthly retainers as agreed in the project proposal.',
      },
      {
        question: 'Is initial technical consultation available?',
        answer:
          'Yes. We offer an initial consultation to discuss technical requirements, feasibility, data readiness, and high-level delivery options.',
      },
    ],
  },
  {
    title: 'Process & Communication',
    description: 'How we manage delivery and keep you updated.',
    icon: <Clock3 className="h-6 w-6 text-primary" />,
    items: [
      {
        question: 'What are the delivery stages?',
        answer:
          '1) Requirement discovery; 2) Technical & feasibility assessment; 3) Architecture design; 4) Prototype / POC; 5) Full-stack development; 6) Testing & evaluation; 7) Deployment; 8) Ongoing support.',
      },
      {
        question: 'How long do technical projects take?',
        answer:
          'Timelines depend on scope. Discovery or POC engagements typically take 2-4 weeks, while full product MVPs or production AI systems range from 4-12+ weeks based on complexity.',
      },
      {
        question: 'Will our team receive regular updates?',
        answer:
          'Yes. We provide sprint check-ins, milestone demos, and direct technical communication via Slack, Teams, or scheduled video calls.',
      },
    ],
  },
  {
    title: 'Technology & Security',
    description: 'Infrastructure, deployment, and data privacy.',
    icon: <Cpu className="h-6 w-6 text-primary" />,
    items: [
      {
        question: 'What technology stack do you use?',
        answer:
          'Python, TypeScript, Next.js, FastAPI, PostgreSQL, BigQuery, Docker, Scikit-learn, PyTorch, LangChain, OpenAI, Anthropic, Google Gemini, and major cloud infrastructure provider tools.',
      },
      {
        question: 'Can solutions be deployed in our cloud environment?',
        answer:
          'Yes. Solutions can be engineered for deployment within your managed cloud, dedicated private cloud, or customer-controlled infrastructure based on your security policies.',
      },
      {
        question: 'Are Mutual NDAs available?',
        answer:
          'Yes. Mutual NDAs are available prior to sharing sensitive technical, operational, or business information.',
      },
      {
        question: 'How is code and deliverable ownership handled?',
        answer:
          'Ownership of custom project deliverables is defined in the signed project agreement, while pre-existing or open-source libraries remain under their respective licenses.',
      },
    ],
  },
  {
    title: 'Getting Started',
    description: 'How to connect with our technical team.',
    icon: <MessageCircle className="h-6 w-6 text-primary" />,
    items: [
      {
        question: 'How do we begin a discussion?',
        answer:
          'Book a consultation at /free-consultation, send a project inquiry at /contact, or email us directly at contact@inventacore.org. Our team responds within 24 hours.',
      },
    ],
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqSections.flatMap(section =>
    section.items.map(item => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  ),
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
      name: 'FAQ',
      item: `${siteConfig.url}/faq`,
    },
  ],
};

export default function FAQPage() {
  return (
    <div className="w-full">
      <SchemaMarkup
        schemas={[
          {
            id: 'faq-schema',
            schema: faqSchema,
          },
          {
            id: 'breadcrumb-schema-faq',
            schema: breadcrumbSchema,
          },
        ]}
      />
      {/* Hero */}
      <section className="relative w-full overflow-hidden py-20 md:py-28">
        <div className="absolute inset-0 z-[-1]">
          <div className="absolute inset-0 bg-background" />
          <div
            className="absolute bottom-0 left-1/2 top-0 w-full max-w-[100vw] -translate-x-1/2 animate-pulse-gradient rounded-full"
            style={{
              background:
                'radial-gradient(circle at center, hsl(var(--primary) / 0.12), transparent 40%)',
            }}
          />
        </div>
        <div className="container relative z-10 mx-auto px-4 text-center">
          <Badge variant="outline" className="mb-4">
            FAQ
          </Badge>
          <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Frequently Asked Questions
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg leading-8 text-muted-foreground md:text-xl">
            Everything you need to know about our AI engineering services, delivery process, engagement models, technology stack, and security standards.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg">
              <Link href="/free-consultation">Book an AI Consultation</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/contact">Contact Our Team</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* FAQ Sections */}
      <section className="pb-20 md:pb-28">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {faqSections.map(section => (
              <Card
                key={section.title}
                className="h-full border-border/70 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
              >
                <CardHeader className="flex flex-row items-start gap-3">
                  <div className="mt-1 rounded-full bg-primary/10 p-2">
                    {section.icon}
                  </div>
                  <div>
                    <CardTitle className="text-xl">{section.title}</CardTitle>
                    {section.description && (
                      <CardDescription>{section.description}</CardDescription>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {section.items.map(item => (
                    <div key={item.question} className="rounded-lg bg-secondary/40 p-4">
                      <p className="font-semibold text-foreground">{item.question}</p>
                      <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-20">
        <div className="container mx-auto px-4">
          <Card className="max-w-4xl mx-auto border-primary/30 bg-primary/5">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">Have Specific Technical Questions?</CardTitle>
              <CardDescription>
                Speak directly with our technical team to evaluate your project requirements.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-3 sm:flex-row sm:justify-center sm:gap-4">
              <EmailLinkButton
                variant="default"
                size="lg"
                className="w-full sm:w-auto justify-center"
              >
                contact@inventacore.org
              </EmailLinkButton>
              <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
                <Link href="/free-consultation">Book an AI Consultation</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
