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
  Users,
  Cloud,
  Warehouse,
  Truck,
  BrainCircuit,
  Bell,
  ShieldCheck,
  Rocket,
  Store,
  FlaskConical
} from 'lucide-react';
import Link from 'next/link';
import { SchemaMarkup } from '@/components/SchemaMarkup';
import { siteConfig } from '@/lib/site';
import { Breadcrumb } from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: {
    absolute: 'Custom Inventory & Sales Management Systems | InventaCore',
  },
  description:
    'AI-powered inventory tracking and sales management systems with real-time dashboards. Built for retail and e-commerce businesses.',
  alternates: {
    canonical: `${siteConfig.url}/services/inventory-sales-system`,
  },
  openGraph: {
    title: 'Custom Inventory & Sales Management Systems | InventaCore',
    description:
      'AI-powered inventory tracking and sales management systems with real-time dashboards. Built for retail and e-commerce businesses.',
    url: `${siteConfig.url}/services/inventory-sales-system`,
    siteName: siteConfig.name,
    type: 'website',
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: 'InventaCore Inventory & Sales Systems',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Custom Inventory & Sales Management Systems | InventaCore',
    description:
      'AI-powered inventory tracking and sales management systems with real-time dashboards. Built for retail and e-commerce businesses.',
  },
};

const capabilities = [
    { icon: <Warehouse />, name: 'Inventory Tracking' },
    { icon: <BarChart />, name: 'Sales Monitoring Dashboards' },
    { icon: <FileText />, name: 'Invoice Generation' },
    { icon: <Truck />, name: 'Supplier Management' },
    { icon: <Users />, name: 'Multi-User Access' },
    { icon: <Cloud />, name: 'Cloud-Based & Secure' },
];

const advancedFeatures = [
    { icon: <BrainCircuit />, name: 'AI-Powered Sales Prediction', description: 'Forecast future sales trends to optimize stock levels.' },
    { icon: <Bell />, name: 'Automated Low-Stock Alerts', description: 'Receive real-time notifications for items running low.' },
    { icon: <BarChart />, name: 'Advanced Data Visualization', description: 'Interactive charts to explore your sales and inventory data.' },
];

const industries = [
  { icon: <Store />, name: 'Retail Stores' },
  { icon: <Warehouse />, name: 'Wholesale & Warehouses' },
  { icon: <FlaskConical />, name: 'Pharmacies' },
  { icon: <Rocket />, name: 'Small to Medium Enterprises' },
];

const benefits = [
    { title: 'Reduce Stock Losses', description: 'Minimize waste and loss with accurate, real-time tracking.' },
    { title: 'Better Sales Tracking', description: 'Gain clear visibility into sales performance and customer trends.' },
    { title: 'Smarter Decisions', description: 'Use data-driven insights to make informed business choices.' },
    { title: 'Operational Transparency', description: 'Get a complete overview of your operations from a single dashboard.' },
];

const faqs = [
    {
      question: 'Can I manage the inventory system myself?',
      answer:
        'Absolutely. We design our systems with a user-friendly interface that allows you and your team to easily manage inventory, track sales, and generate reports without technical expertise.',
    },
    {
      question: 'Is the system cloud-based?',
      answer:
        'Yes, our solutions are cloud-based, meaning you can access your data securely from any device with an internet connection. This also ensures your data is backed up and protected.',
    },
     {
      question: 'How is pricing calculated?',
      answer:
        'Pricing is based on the complexity of your requirements, the number of users, and any advanced features like AI integration. We provide a custom quote after a detailed consultation.',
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
  name: 'Inventory & Sales Management Systems',
  provider: {
    '@type': 'Organization',
    name: siteConfig.name,
    url: siteConfig.url,
  },
  serviceType: 'Inventory Management and Sales Automation',
  areaServed: ['PK', 'International'],
  url: `${siteConfig.url}/services/inventory-sales-system`,
  description:
    'AI-powered inventory tracking and sales management systems with real-time dashboards for retail and e-commerce businesses.',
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
      name: 'Inventory Systems',
      item: `${siteConfig.url}/services/inventory-sales-system`,
    },
  ],
};

export default function InventorySalesPage() {
  return (
    <>
      <SchemaMarkup
        schemas={[
          { id: 'service-schema-inventory-sales', schema: serviceSchema },
          { id: 'breadcrumb-schema-inventory-sales', schema: breadcrumbSchema },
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
              {
                label: 'Inventory Systems',
                href: '/services/inventory-sales-system',
              },
            ]}
          />
          <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Smart Inventory & Sales Management Solutions
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg leading-8 text-muted-foreground md:text-xl">
            We build customized systems to help businesses manage stock, track sales, and optimize operations efficiently.
          </p>
          <div className="mt-8 flex justify-center">
            <Button asChild size="lg">
              <Link href="/free-consultation">Request System Consultation</Link>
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
            <h2 className="font-headline text-3xl font-bold">Core Capabilities</h2>
          </div>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
             {capabilities.map(item => (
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
          <div className="text-center">
            <h2 className="font-headline text-3xl font-bold">Advanced Features</h2>
             <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                Optional AI-powered features to give your business a competitive edge.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
             {advancedFeatures.map(feature => (
              <Card key={feature.name}>
                <CardHeader className="flex flex-row items-center gap-4">
                  <div className="flex-shrink-0">{React.cloneElement(feature.icon, { className: 'h-8 w-8 text-primary' })}</div>
                  <CardTitle>{feature.name}</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4 text-center">
            <h2 className="font-headline text-3xl font-bold">Industries We Serve</h2>
            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8">
            {industries.map(item => (
              <div key={item.name} className="flex flex-col items-center">
                 <div className="flex h-20 w-20 items-center justify-center rounded-full bg-background text-primary border-2 border-primary/20">
                  {item.icon}
                </div>
                <h3 className="mt-4 font-semibold">{item.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

       <section className="py-16">
        <div className="container mx-auto px-4">
             <div className="text-center">
                <h2 className="font-headline text-3xl font-bold">
                    Key Benefits for Your Business
                </h2>
            </div>
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
                {benefits.map((point) => (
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
            Transform Your Business Operations with Smart Technology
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
