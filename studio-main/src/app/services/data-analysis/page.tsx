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
  Database,
  BarChart,
  FileText,
  Filter,
  TrendingUp,
  ShieldCheck,
  Rocket,
  Cloud,
  Layers,
  FlaskConical,
  LineChart
} from 'lucide-react';
import Link from 'next/link';
import { SchemaMarkup } from '@/components/SchemaMarkup';
import { siteConfig } from '@/lib/site';
import { Breadcrumb } from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: {
    absolute: 'Data Analysis & EDA Services for Startups | InventaCore',
  },
  description:
    'Professional data cleaning, exploratory analysis, and dashboards that turn raw business data into actionable insights. Free consultation included.',
  alternates: {
    canonical: `${siteConfig.url}/services/data-analysis`,
  },
  openGraph: {
    title: 'Data Analysis & EDA Services for Startups | InventaCore',
    description:
      'Professional data cleaning, exploratory analysis, and dashboards that turn raw business data into actionable insights. Free consultation included.',
    url: `${siteConfig.url}/services/data-analysis`,
    siteName: siteConfig.name,
    type: 'website',
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: 'InventaCore Data Analysis Services',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Data Analysis & EDA Services for Startups | InventaCore',
    description:
      'Professional data cleaning, exploratory analysis, and dashboards that turn raw business data into actionable insights. Free consultation included.',
  },
};

const coreServices = [
    { icon: <Filter />, name: 'Data Cleaning & Preprocessing' },
    { icon: <Layers />, name: 'Exploratory Data Analysis (EDA)' },
    { icon: <BarChart />, name: 'Interactive Dashboards & Reports' },
    { icon: <LineChart />, name: 'Statistical Analysis' },
    { icon: <TrendingUp />, name: 'Trend & Pattern Identification' },
    { icon: <FileText />, name: 'Insight-Driven Reporting' },
];

const tools = [
    'Python',
    'Pandas',
    'NumPy',
    'Power BI',
    'Tableau',
    'Matplotlib',
    'Seaborn',
];

const benefits = [
    { title: 'Informed Decisions', description: 'Make strategic, data-backed decisions with confidence.' },
    { title: 'Uncover Hidden Patterns', description: 'Identify opportunities and threats you didn’t know existed.' },
    { title: 'Improve Data Quality', description: 'Ensure your data is clean, accurate, and reliable for analysis.' },
    { title: 'Clear Communication', description: 'Visualize and communicate complex findings in an easy-to-understand format.' },
];

const faqs = [
    {
      question: 'What kind of data can you analyze?',
      answer:
        'We can analyze a wide variety of data types, including structured data (like CSVs, Excel files, databases) and unstructured data (like text). Our expertise covers sales data, customer data, operational logs, survey results, and more.',
    },
    {
      question: 'What is the typical deliverable for a data analysis project?',
      answer:
        'Deliverables vary based on the project but typically include a comprehensive report detailing our findings, interactive dashboards (e.g., in Power BI or Tableau), and the cleaned dataset. We focus on providing actionable insights you can immediately use.',
    },
     {
      question: 'How long does an analysis project usually take?',
      answer:
        'The timeline depends on the complexity and quality of your data, as well as the depth of analysis required. A basic EDA project can take a week, while more in-depth analyses might take several weeks. We provide a clear timeline after our initial consultation.',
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
  name: 'Data Analysis & EDA Services',
  provider: {
    '@type': 'Organization',
    name: siteConfig.name,
    url: siteConfig.url,
  },
  serviceType: 'Data Analysis, EDA, Dashboards',
  areaServed: ['PK', 'International'],
  url: `${siteConfig.url}/services/data-analysis`,
  description:
    'Professional data cleaning, exploratory analysis, and dashboards that turn raw business data into actionable insights.',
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
      name: 'Data Analysis',
      item: `${siteConfig.url}/services/data-analysis`,
    },
  ],
};

export default function DataAnalysisPage() {
  return (
    <>
      <SchemaMarkup
        schemas={[
          { id: 'service-schema-data-analysis', schema: serviceSchema },
          { id: 'breadcrumb-schema-data-analysis', schema: breadcrumbSchema },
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
              { label: 'Data Analysis', href: '/services/data-analysis' },
            ]}
          />
          <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Unlock Insights with Expert Data Analysis & EDA
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg leading-8 text-muted-foreground md:text-xl">
            We transform raw data into clear, actionable insights through comprehensive Exploratory Data Analysis (EDA), visualization, and reporting.
          </p>
          <div className="mt-8 flex justify-center">
            <Button asChild size="lg">
              <Link href="/free-consultation">Get a Free Analysis Consultation</Link>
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
            <h2 className="font-headline text-3xl font-bold">Our Data Analysis Services</h2>
          </div>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
             {coreServices.map(item => (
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
                        Key Benefits of Data Analysis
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
                        <CardTitle>Tools & Technologies We Use</CardTitle>
                        </CardHeader>
                        <CardContent className="flex flex-wrap gap-2">
                        {tools.map(tool => (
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
            Ready to Discover the Story Your Data is Telling?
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
