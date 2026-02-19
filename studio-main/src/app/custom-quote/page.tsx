import { Metadata } from 'next';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { LeadForm } from '@/components/shared/lead-form';

export const metadata: Metadata = {
  title: 'Request a Custom Quote',
  description:
    'Get a tailored quote for your AI, machine learning, or data analysis project. Fill out our form with your project details, and we will get back to you with a custom estimate.',
};

export default function CustomQuotePage() {
  return (
    <>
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
                  'projectType',
                  'budget',
                  'message',
                ]}
                buttonText="Submit Quote Request"
                successMessage="Your quote request has been submitted!"
              />
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  );
}
