import { Metadata } from 'next';
import React from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { LeadForm } from '@/components/shared/lead-form';
import { EmailLinkButton } from '@/components/shared/email-link';
import { Mail, MessageCircle, MapPin } from 'lucide-react';
import Link from 'next/link';
import { SchemaMarkup } from '@/components/SchemaMarkup';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    absolute: 'Contact AI & Data Science Experts | InventaCore AI',
  },
  description:
    'Get in touch with InventaCore for your data science and AI development needs. Reach out via email, WhatsApp, or our contact form for a prompt response.',
  alternates: {
    canonical: `${siteConfig.url}/contact`,
  },
  openGraph: {
    title: 'Contact AI & Data Science Experts | InventaCore AI',
    description:
      'Get in touch with InventaCore for your data science and AI development needs. Reach out via email, WhatsApp, or our contact form for a prompt response.',
    url: `${siteConfig.url}/contact`,
    siteName: siteConfig.name,
    type: 'website',
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: 'Contact InventaCore AI',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact AI & Data Science Experts | InventaCore AI',
    description:
      'Get in touch with InventaCore for your data science and AI development needs. Reach out via email, WhatsApp, or our contact form for a prompt response.',
    images: [siteConfig.ogImage],
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Contact',
      item: `${siteConfig.url}/contact`,
    },
  ],
};

const contactPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  name: 'Contact InventaCore',
  url: `${siteConfig.url}/contact`,
  mainEntity: {
    '@type': 'Organization',
    name: siteConfig.name,
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.phone,
    address: {
      '@type': 'PostalAddress',
      addressLocality: siteConfig.location.city,
      addressCountry: siteConfig.location.country,
    },
  },
};

export default function ContactPage() {
  return (
    <>
      <SchemaMarkup
        schemas={[
          { id: 'breadcrumb-schema-contact', schema: breadcrumbSchema },
          { id: 'contact-page-schema', schema: contactPageSchema },
        ]}
      />
      <section className="w-full py-20 md:py-32">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Contact InventaCore AI
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg leading-8 text-muted-foreground md:text-xl">
            Discuss your AI engineering project, schedule a technical consultation, or request a scoping proposal.
          </p>
        </div>
      </section>

      <section className="pb-20 md:pb-32">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {/* Contact Options */}
            <div className="space-y-6">
              <Card className="group transition-all duration-300 ease-in-out hover:bg-secondary/30 hover:border-primary/30">
                <div className="block p-6 h-full">
                  <div className="flex items-start gap-4">
                    <div className="rounded-full bg-primary/10 p-3 group-hover:bg-primary/20 transition-colors">
                      <Mail className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">Email Consultation</h3>
                      <p className="text-muted-foreground text-sm">
                        Direct inquiry with our technical leadership.
                      </p>
                    </div>
                  </div>
                  <div className="mt-4">
                    <EmailLinkButton
                      variant="link"
                      className="font-semibold text-accent group-hover:underline p-0"
                      icon={<Mail className="mr-2 h-4 w-4" />}
                    >
                      contact@inventacore.org
                    </EmailLinkButton>
                  </div>
                </div>
              </Card>

              <Card className="group transition-all duration-300 ease-in-out hover:bg-secondary/30 hover:border-primary/30">
                <Link
                  href={siteConfig.contact.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-6 h-full"
                >
                  <div className="flex items-start gap-4">
                    <div className="rounded-full bg-primary/10 p-3 group-hover:bg-primary/20 transition-colors">
                      <MessageCircle className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">WhatsApp Direct</h3>
                      <p className="text-muted-foreground text-sm">
                        Fast direct line for project scoping.
                      </p>
                    </div>
                  </div>
                  <div className="mt-4">
                    <div className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground ring-offset-background transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50">
                      Chat on WhatsApp
                    </div>
                  </div>
                </Link>
              </Card>

              <Card className="group transition-all duration-300 ease-in-out hover:bg-secondary/30 hover:border-primary/30">
                <div className="block p-6 h-full">
                  <div className="flex items-start gap-4">
                    <div className="rounded-full bg-primary/10 p-3 group-hover:bg-primary/20 transition-colors">
                      <MapPin className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">Location &amp; Delivery</h3>
                      <p className="text-muted-foreground text-sm">
                        INVENTACORE AI (PRIVATE) LIMITED — Islamabad, Pakistan.
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 text-xs text-muted-foreground">
                    Remote-first software delivery worldwide; in-person briefings in Islamabad upon schedule.
                  </div>
                </div>
              </Card>
            </div>

            {/* Contact Form */}
            <Card className="p-6">
              <CardHeader>
                <CardTitle>Send a Project Inquiry</CardTitle>
              </CardHeader>
              <CardContent>
                <LeadForm
                  source="Contact Page Form"
                  formFields={['name', 'email', 'company', 'role', 'projectType', 'budget', 'contactMethod', 'message']}
                  buttonText="Submit Project Inquiry"
                  successMessage="Thank you! Your project inquiry has been received. Our team will contact you within 24 hours."
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="pb-20 md:pb-32">
        <div className="container mx-auto px-4 text-center">
          <Card className="max-w-2xl mx-auto p-6 bg-secondary/50">
            <h3 className="text-xl font-semibold">Availability</h3>
            <p className="mt-2 text-muted-foreground">
              🕒 Available: Monday – Saturday
            </p>
            <p className="text-muted-foreground">
              ⏱ Response Time: Within 24 hours
            </p>
            <p className="mt-4 text-sm text-muted-foreground">
              🌍 Serving clients globally — remote-first AI company.
            </p>
          </Card>
        </div>
      </section>
    </>
  );
}
