import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LeadForm } from '@/components/shared/lead-form';
import { Mail, MessageCircle } from 'lucide-react';
import { EmailLinkButton } from '@/components/shared/email-link';
import { siteConfig } from '@/lib/site';

export default function Cta() {
  return (
    <section id="contact" className="py-20 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="relative isolate overflow-hidden rounded-3xl border border-primary/20 bg-primary/10 px-6 py-12 shadow-2xl sm:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12">
            <div>
              <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Ready to Build Custom AI Systems for Your Business?
              </h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
                Schedule a technical consultation with our engineering team to discuss your architecture, data requirements, and deployment strategy.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild variant="outline">
                  <a
                    href={siteConfig.contact.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="mr-2 h-4 w-4" />
                    WhatsApp Us
                  </a>
                </Button>
                <EmailLinkButton
                  variant="outline"
                  icon={<Mail className="mr-2 h-4 w-4" />}
                >
                  contact@inventacore.org
                </EmailLinkButton>
              </div>

              <p className="mt-6 text-sm text-muted-foreground">
                Mutual NDAs are available when confidential technical, commercial, or data-related information needs to be shared. Ownership of custom deliverables is defined in the signed agreement.
              </p>
            </div>

            <Card className="bg-background/95">
              <CardHeader>
                <CardTitle>Book an AI Consultation</CardTitle>
              </CardHeader>
              <CardContent>
                <LeadForm
                  source="Homepage CTA Section"
                  formFields={['name', 'email', 'company', 'role', 'projectType', 'message']}
                  buttonText="Request Consultation"
                  successMessage="Thank you. Your consultation request has been submitted. Our engineering lead will contact you shortly."
                />
              </CardContent>
            </Card>
          </div>

          <div
            className="absolute -top-24 left-1/2 -z-10 h-[50rem] w-[50rem] -translate-x-1/2 [mask-image:radial-gradient(closest-side,white,transparent)]"
            aria-hidden="true"
          >
            <svg
              className="absolute inset-0 h-full w-full stroke-primary/20"
              aria-hidden="true"
            >
              <defs>
                <pattern
                  id="cta-pattern"
                  width={80}
                  height={80}
                  x="50%"
                  y={-1}
                  patternUnits="userSpaceOnUse"
                >
                  <path d="M.5 200V.5H200" fill="none" />
                </pattern>
              </defs>
              <rect
                width="100%"
                height="100%"
                strokeWidth={0}
                fill="url(#cta-pattern)"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
