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
import Script from 'next/script';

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

export const metadata: Metadata = {
  title: 'Frequently Asked Questions | InventaCore',
  description:
    "Answers to common questions about InventaCore's AI development, data science services, pricing, process, and policies.",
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
      'What InventaCore is, who we serve, and where we operate.',
    icon: <HelpCircle className="h-6 w-6 text-primary" />,
    items: [
      {
        question: 'What is InventaCore?',
        answer:
          'A custom AI development and data science company helping students, startups, and businesses turn raw data into intelligent, actionable solutions.',
      },
      {
        question: 'Where are you based?',
        answer:
          'We are headquartered in Islamabad, Pakistan and operate remotely, serving clients worldwide.',
      },
      {
        question: 'Who do you work with?',
        answer:
          'Students (final year & MS projects), startups building AI products, SMBs needing insights or automation, and enterprises needing scalable AI systems.',
      },
    ],
  },
  {
    title: 'Services & Solutions',
    description: 'What we build and how we can help.',
    icon: <Sparkles className="h-6 w-6 text-primary" />,
    items: [
      {
        question: 'What services do you offer?',
        answer:
          'Five core areas: Data Analysis & EDA, Machine Learning models, AI/LLM-based tools (chatbots, agents, integrations), Website Development, and Inventory & Sales Systems.',
      },
      {
        question: 'Can you build a custom AI chatbot?',
        answer:
          'Yes. We build LLM-powered chatbots tailored to your data, workflows, and customer interactions using OpenAI, LangChain, and related tooling.',
      },
      {
        question: 'Do you only take enterprise projects?',
        answer:
          'No. We work across all sizes—from student projects to full enterprise deployments. Our Starter plan is designed for individuals and students.',
      },
      {
        question: 'Can you help with my university project?',
        answer:
          'Absolutely. We support final year and MS projects with data analysis, model development, and AI tool building.',
      },
      {
        question: 'Which industries do you serve?',
        answer:
          'Retail, e-commerce, SaaS, manufacturing, healthcare data, finance, education, and any domain that needs data insights or automation.',
      },
    ],
  },
  {
    title: 'Pricing & Payments',
    description: 'How we price and bill projects.',
    icon: <Wallet className="h-6 w-6 text-primary" />,
    items: [
      {
        question: 'How much does a project cost?',
        answer:
          'Pricing is custom to scope, complexity, and timeline. We offer three tiers: Starter (students/individuals), Professional (startups/researchers), and Enterprise (businesses).',
      },
      {
        question: 'What is the payment structure?',
        answer:
          '50% advance at project start and 50% on completion and delivery.',
      },
      {
        question: 'Are there hidden charges?',
        answer:
          'No. All costs and milestones are shared upfront in your proposal.',
      },
      {
        question: 'Is the consultation free?',
        answer:
          'Yes. We analyze feasibility, recommend the right AI/ML approach, review your dataset if available, and share time and cost estimates at no charge.',
      },
    ],
  },
  {
    title: 'Project Process',
    description: 'How we work together and keep you updated.',
    icon: <Clock3 className="h-6 w-6 text-primary" />,
    items: [
      {
        question: 'What are the project steps?',
        answer:
          '1) You share project details; 2) Free consultation; 3) Technical feasibility; 4) Clear timeline and pricing proposal; 5) Project execution with regular updates.',
      },
      {
        question: 'How long do projects take?',
        answer:
          'Data analysis/report: 3-7 days. ML model: 1-3 weeks. Full AI/LLM tool or website: 2-6 weeks. Exact timelines are provided in your proposal.',
      },
      {
        question: 'Will I receive updates during the project?',
        answer:
          'Yes. You get regular progress updates, milestone check-ins, and direct access via WhatsApp or email.',
      },
      {
        question: 'Do you share code and documentation?',
        answer:
          'Yes. You receive clean, documented code, models, and deployment files with full ownership.',
      },
    ],
  },
  {
    title: 'Technology & Expertise',
    description: 'Tools, deployment, and responsible AI.',
    icon: <Cpu className="h-6 w-6 text-primary" />,
    items: [
      {
        question: 'What technologies do you use?',
        answer:
          'Python, Pandas, NumPy, Scikit-learn, TensorFlow, PyTorch, FastAPI, Docker, OpenAI API, LangChain, Power BI, Streamlit, AWS, Firebase, and more—selected per project.',
      },
      {
        question: 'Can you deploy the solutions you build?',
        answer:
          'Yes. We deliver deployment-ready solutions and can handle cloud deployment (AWS, Firebase, etc.), especially for Professional and Enterprise plans.',
      },
      {
        question: 'Are your models explainable?',
        answer:
          'Yes. We prioritize ethical, responsible AI with explainable models so decisions are transparent for business-critical use cases.',
      },
    ],
  },
  {
    title: 'Trust & Confidentiality',
    description: 'How we protect your data and share proof of work.',
    icon: <ShieldCheck className="h-6 w-6 text-primary" />,
    items: [
      {
        question: 'Is my data kept confidential?',
        answer:
          'Absolutely. We can sign an NDA before discussions. Your data and project details are never shared with third parties.',
      },
      {
        question: 'Can I see previous work?',
        answer:
          'Yes. See inventacore.org/portfolio for case studies like Sales Analytics, Churn Prediction, AI Data Analyst Tool, and more.',
      },
    ],
  },
  {
    title: 'Getting Started',
    description: 'Quick ways to reach us.',
    icon: <MessageCircle className="h-6 w-6 text-primary" />,
    items: [
      {
        question: 'How do I begin?',
        answer:
          'Book a free consultation at inventacore.org/free-consultation, chat on WhatsApp at +92 326 689 0766, or email contact@inventacore.org. We reply within 24 hours.',
      },
    ],
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What is InventaCore?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A custom AI development and data science company helping students, startups, and businesses turn raw data into intelligent, actionable solutions.',
      },
    },
    {
      '@type': 'Question',
      name: 'Where are you based?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We are headquartered in Islamabad, Pakistan and operate remotely, serving clients worldwide.',
      },
    },
    {
      '@type': 'Question',
      name: 'What services do you offer?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Five core areas: Data Analysis & EDA, Machine Learning models, AI/LLM-based tools, Website Development, and Inventory & Sales Systems.',
      },
    },
    {
      '@type': 'Question',
      name: 'How much does a project cost?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Pricing is custom to scope and complexity. We offer Starter, Professional, and Enterprise plans with a free consultation before any commitment.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the payment structure?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: '50% advance at project start and 50% on completion and delivery.',
      },
    },
    {
      '@type': 'Question',
      name: 'How long do projects take?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Data analysis: 3-7 days. ML model: 1-3 weeks. Full AI/LLM tool or website: 2-6 weeks.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is my data kept confidential?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We can sign an NDA before discussions. Your data and project details are never shared with third parties.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is the consultation free?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We analyze feasibility, recommend the right AI/ML approach, and share time and cost estimates at no charge.',
      },
    },
  ],
};

export default function FAQPage() {
  return (
    <div className="w-full">
      <Script
        id="faq-schema"
        type="application/ld+json"
        strategy="afterInteractive"
      >
        {JSON.stringify(faqSchema)}
      </Script>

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
            Answers to Your InventaCore Questions
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg leading-8 text-muted-foreground md:text-xl">
            Everything you need to know about our AI, data science, and engineering services—process, pricing, tech stack, and how to get started.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild>
              <Link href="/free-consultation">Book a Free Consultation</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/contact">Talk to Us</Link>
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
                      <p className="mt-2 text-sm text-muted-foreground">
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
              <CardTitle className="text-2xl">Still have questions?</CardTitle>
              <CardDescription>
                We reply within 24 hours. Choose the channel that suits you.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-3 sm:flex-row sm:justify-center sm:gap-4">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <Link href="https://wa.me/923266890766" target="_blank" rel="noopener noreferrer">
                  WhatsApp +92 326 689 0766
                </Link>
              </Button>
              <EmailLinkButton
                variant="outline"
                size="lg"
                className="w-full sm:w-auto justify-center"
              >
                contact@inventacore.org
              </EmailLinkButton>
              <Button asChild size="lg" variant="ghost" className="w-full sm:w-auto">
                <Link href="/free-consultation">Book a free consultation</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
