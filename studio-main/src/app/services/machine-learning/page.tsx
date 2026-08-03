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
  BrainCircuit,
  Sigma,
  UploadCloud,
  Zap,
  ShieldCheck,
  Rocket,
  Cloud,
  Crosshair,
  Users,
  Lightbulb,
  Workflow,
} from 'lucide-react';
import Link from 'next/link';
import { SchemaMarkup } from '@/components/SchemaMarkup';
import { siteConfig } from '@/lib/site';
import { Breadcrumb } from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: {
    absolute: 'Custom Machine Learning Model Development | InventaCore',
  },
  description:
    'We build, train, and deploy custom ML models - churn prediction, forecasting, classification. Tailored for startups and growing businesses.',
  alternates: {
    canonical: `${siteConfig.url}/services/machine-learning`,
  },
  openGraph: {
    title: 'Custom Machine Learning Model Development | InventaCore',
    description:
      'We build, train, and deploy custom ML models - churn prediction, forecasting, classification. Tailored for startups and growing businesses.',
    url: `${siteConfig.url}/services/machine-learning`,
    siteName: siteConfig.name,
    type: 'website',
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: 'InventaCore Machine Learning Services',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Custom Machine Learning Model Development | InventaCore',
    description:
      'We build, train, and deploy custom ML models - churn prediction, forecasting, classification. Tailored for startups and growing businesses.',
    images: [siteConfig.ogImage],
  },
};

const modelTypes = [
  { icon: <Crosshair />, name: 'Predictive Modeling & Forecasting' },
  { icon: <Users />, name: 'Classification & Categorization' },
  { icon: <Zap />, name: 'Clustering & Segmentation' },
  { icon: <Lightbulb />, name: 'Recommendation Engines' },
  { icon: <Workflow />, name: 'Natural Language Processing (NLP)' },
];

const processSteps = [
  { icon: <UploadCloud />, name: 'Problem & Data Understanding' },
  { icon: <Zap />, name: 'Data Preparation & Feature Engineering' },
  { icon: <Sigma />, name: 'Model Selection & Training' },
  { icon: <Crosshair />, name: 'Evaluation & Hyperparameter Tuning' },
  { icon: <Rocket />, name: 'Deployment & Integration' },
];

const benefits = [
  {
    title: 'Automate Complex Tasks',
    description:
      'Offload repetitive and complex decision-making to intelligent systems.',
  },
  {
    title: 'Gain Predictive Power',
    description:
      'Forecast trends, predict outcomes, and anticipate customer behavior.',
  },
  {
    title: 'Enhance User Experience',
    description:
      'Deliver personalized recommendations and smarter features.',
  },
  {
    title: 'Drive Efficiency & Growth',
    description:
      'Optimize processes, reduce costs, and uncover new revenue streams.',
  },
];

const faqs = [
  {
    question:
      'What is the difference between AI, Machine Learning, and Deep Learning?',
    answer:
      "AI (Artificial Intelligence) is the broad concept of creating intelligent machines. Machine Learning (ML) is a subset of AI that focuses on training algorithms on data to make predictions. Deep Learning is a further subset of ML that uses complex neural networks to solve even more advanced problems.",
  },
  {
    question: 'How do you ensure the accuracy and fairness of a model?',
    answer:
      'We use rigorous evaluation metrics (like accuracy, precision, recall, F1-score, ROC-AUC) on a hold-out test dataset. We also analyze the model for biases and ensure it performs fairly across different segments of your data.',
  },
  {
    question:
      'Can you deploy the machine learning model into our existing application?',
    answer:
      'Yes. We specialize in end-to-end solutions. After building a model, we can deploy it as a secure API that your existing applications can easily connect to. We handle the infrastructure and integration process.',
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
  name: 'Machine Learning Model Development',
  provider: {
    '@type': 'Organization',
    name: siteConfig.name,
    url: siteConfig.url,
  },
  serviceType: 'Machine Learning Development',
  areaServed: ['PK', 'International'],
  url: `${siteConfig.url}/services/machine-learning`,
  description:
    'Custom machine learning model development for prediction, classification, and automation use cases.',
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
      name: 'Machine Learning',
      item: `${siteConfig.url}/services/machine-learning`,
    },
  ],
};

export default function MachineLearningPage() {
  return (
    <>
      <SchemaMarkup
        schemas={[
          { id: 'service-schema-machine-learning', schema: serviceSchema },
          {
            id: 'breadcrumb-schema-machine-learning',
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
              { label: 'ML Models', href: '/services/machine-learning' },
            ]}
          />
          <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Build Intelligent Systems with Custom Machine Learning Models
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg leading-8 text-muted-foreground md:text-xl">
            From predictive analytics to complex classification, we develop,
            train, and deploy high-performance machine learning models tailored
            to your business needs.
          </p>
          <div className="mt-8 flex justify-center">
            <Button asChild size="lg">
              <Link href="/custom-quote">Discuss Your ML Project</Link>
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
              Types of Models We Build
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
              We select the right algorithm for your specific problem, ensuring
              optimal performance and accuracy.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {modelTypes.map(item => (
              <div
                key={item.name}
                className="flex flex-col items-center text-center"
              >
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
          <div className="text-center">
            <h2 className="font-headline text-3xl font-bold">
              Our End-to-End ML Development Process
            </h2>
          </div>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8">
            {processSteps.map(step => (
              <div
                key={step.name}
                className="flex flex-col items-center text-center"
              >
                <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-primary bg-background shadow-lg text-primary">
                  {step.icon}
                </div>
                <h3 className="mt-4 font-semibold">{step.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="font-headline text-3xl font-bold">
              Unlock Key Business Benefits
            </h2>
          </div>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {benefits.map(point => (
              <Card key={point.title} className="p-6">
                <CardTitle className="text-xl">{point.title}</CardTitle>
                <CardContent className="pt-4">
                  <p className="text-muted-foreground">{point.description}</p>
                </CardContent>
              </Card>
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

      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-headline text-3xl font-bold">
            Let&apos;s Build the Future with Predictive Intelligence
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
