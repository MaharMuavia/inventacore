import { Metadata } from 'next';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { LeadForm } from '@/components/shared/lead-form';
import { SchemaMarkup } from '@/components/SchemaMarkup';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    absolute: 'Request a Custom AI Project Quote | InventaCore AI',
  },
  description:
    'Get a tailored quote for your AI, machine learning, or data analysis project. Fill out our form with your project details, and we will get back to you with a custom estimate.',
  alternates: {
    canonical: `${siteConfig.url}/custom-quote`,
  },
  openGraph: {
    title: 'Request a Custom AI Project Quote | InventaCore AI',
    description:
      'Get a tailored quote for your AI, machine learning, or data analysis project. Fill out our form with your project details, and we will get back to you with a custom estimate.',
    url: `${siteConfig.url}/custom-quote`,
    siteName: siteConfig.name,
    type: 'website',
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: 'Request a Custom Quote from InventaCore',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Request a Custom AI Project Quote | InventaCore AI',
    description:
      'Get a tailored quote for your AI, machine learning, or data analysis project. Fill out our form with your project details, and we will get back to you with a custom estimate.',
  },
};

export default function CustomQuotePage() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Custom Quote',
        item: `${siteConfig.url}/custom-quote`,
      },
    ],
  };

  return (
    <>
      <SchemaMarkup
        schemas={[
          { id: 'breadcrumb-schema-custom-quote', schema: breadcrumbSchema },
        ]}
      />
      <section className="w-full py-20 md:py-32 bg-secondary/30">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Request a Custom Quote
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg leading-8 text-muted-foreground md:text-xl">
            Tell us about your project, and we&apos;ll provide a custom quote
            tailored to your needs.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <Card className="max-w-2xl mx-auto p-4 md:p-8">
            <CardHeader>
              <CardTitle className="text-2xl md:text-3xl text-center">
                Project Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <LeadForm
                source="Custom Quote Form"
                formFields={[
                  'name',
                  'email',
                  'company',
                  'role',
                  'projectType',
                  'budget',
                  'message',
                ]}
                buttonText="Submit Technical Quote Request"
                successMessage="Thank you! Your quote request has been submitted. Our engineering lead will review your specifications and provide a preliminary scoping estimate."
              />
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  );
}
