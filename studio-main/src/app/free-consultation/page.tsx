import { Metadata } from 'next';
import {
  Briefcase,
  Check,
  ChevronRight,
  Database,
  GraduationCap,
  Lightbulb,
  Rocket,
  Wrench,
  DollarSign,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LeadForm } from '@/components/shared/lead-form';
import { EmailLinkButton } from '@/components/shared/email-link';
import { Button } from '@/components/ui/button';
import { SchemaMarkup } from '@/components/SchemaMarkup';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    absolute: 'Free AI & Data Science Consultation | InventaCore AI',
  },
  description:
    'Book a free consultation with InventaCore AI to discuss your project. Get expert advice on AI, machine learning, and data engineering for your business, startup, or enterprise organization.',
  alternates: {
    canonical: `${siteConfig.url}/free-consultation`,
  },
  openGraph: {
    title: 'Free AI & Data Science Consultation | InventaCore AI',
    description:
      'Book a free consultation with InventaCore AI to discuss your project. Get expert advice on AI, machine learning, and data engineering for your business, startup, or enterprise organization.',
    url: `${siteConfig.url}/free-consultation`,
    siteName: siteConfig.name,
    type: 'website',
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: 'Free AI Consultation with InventaCore AI',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free AI & Data Science Consultation | InventaCore AI',
    description:
      'Book a free consultation with InventaCore AI to discuss your project. Get expert advice on AI, machine learning, and data engineering for your business, startup, or enterprise organization.',
  },
};

const benefits = [
  {
    icon: <Lightbulb className="w-6 h-6 text-primary" />,
    text: 'Project feasibility analysis',
  },
  {
    icon: <ChevronRight className="w-6 h-6 text-primary" />,
    text: 'AI / ML approach recommendation',
  },
  {
    icon: <Database className="w-6 h-6 text-primary" />,
    text: 'Dataset review (if available)',
  },
  {
    icon: <Wrench className="w-6 h-6 text-primary" />,
    text: 'Tool & technology guidance',
  },
  {
    icon: <DollarSign className="w-6 h-6 text-primary" />,
    text: 'Time & cost estimate',
  },
];

const whoIsThisFor = [
  {
    icon: <Rocket className="w-8 h-8 text-primary" />,
    title: 'Startups & Founders',
    description: 'Scoping AI MVPs, agent architectures & feasibility',
  },
  {
    icon: <Briefcase className="w-8 h-8 text-primary" />,
    title: 'SME & Enterprise Leaders',
    description: 'Automating operational workflows & analytics',
  },
  {
    icon: <Database className="w-8 h-8 text-primary" />,
    title: 'Research & Product Teams',
    description: 'Fine-tuning models & data pipeline engineering',
  },
];

export default function FreeConsultationPage() {
  const consultationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Free AI Consultation & Technical Assessment',
    provider: {
      '@type': 'Organization',
      name: siteConfig.name,
      url: siteConfig.url,
    },
    description:
      'Free 30-minute technical consultation with InventaCore AI engineers for startups, business owners, and product teams. Includes project feasibility, architecture options, and budget scoping.',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      name: 'Free Technical Consultation',
    },
    areaServed: ['PK', 'International'],
    serviceType: 'AI Engineering & Technical Feasibility Assessment',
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
        name: 'Free Consultation',
        item: `${siteConfig.url}/free-consultation`,
      },
    ],
  };

  return (
    <>
      <SchemaMarkup
        schemas={[
          {
            id: 'free-consultation-schema',
            schema: consultationSchema,
          },
          {
            id: 'breadcrumb-schema-free-consultation',
            schema: breadcrumbSchema,
          },
        ]}
      />
      {/* Hero Section */}
      <section className="w-full py-20 md:py-32 bg-secondary/30">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Get a Free AI & Data Science Consultation
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg leading-8 text-muted-foreground md:text-xl">
            Not sure how to use data or AI for your project or business? Talk to
            InventaCore experts and get clarity — completely free.
          </p>
        </div>
      </section>

      {/* What You'll Get */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-headline text-3xl font-bold">
                What You&apos;ll Get
              </h2>
              <ul className="mt-6 space-y-4">
                {benefits.map(item => (
                  <li key={item.text} className="flex items-center gap-4">
                    {item.icon}
                    <span className="text-lg">{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {whoIsThisFor.map(item => (
                <Card key={item.title}>
                  <CardHeader className="flex flex-row items-center gap-4">
                    {item.icon}
                    <CardTitle>{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <Card className="max-w-2xl mx-auto p-4 md:p-8">
            <CardHeader>
              <CardTitle className="text-2xl md:text-3xl text-center">
                Book My Free Consultation
              </CardTitle>
            </CardHeader>
            <CardContent>
               <LeadForm
                  source="Free Consultation Form"
                  formFields={[
                    'name',
                    'email',
                    'company',
                    'role',
                    'projectType',
                    'budget',
                    'contactMethod',
                    'message',
                  ]}
                  buttonText="Schedule AI Consultation"
                  successMessage="Thank you! Your consultation request has been submitted. An AI engineer will reach out to confirm your session."
                />
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Trust & Alt CTA Section */}
      <section className="py-16 text-center">
        <div className="container mx-auto px-4">
          <p className="font-semibold">
            🛡️ We respect your privacy. No spam. No sales pressure. Just honest
            guidance.
          </p>
          <div className="mt-8">
            <h3 className="text-lg font-semibold">Prefer instant contact?</h3>
            <div className="mt-4 flex justify-center gap-4">
              <Button asChild>
                <a
                  href="https://wa.me/923266890766"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="mr-2" /> Chat on WhatsApp
                </a>
              </Button>
              <EmailLinkButton variant="outline" icon={<Mail className="mr-2" />}>
                Email Us
              </EmailLinkButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
