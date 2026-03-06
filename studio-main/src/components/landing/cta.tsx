import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LeadForm } from '@/components/shared/lead-form';
import { Mail, MessageCircle } from 'lucide-react';
import Link from 'next/link';

export default function Cta() {
  return (
    <section id="contact" className="py-20 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="relative isolate overflow-hidden rounded-3xl border border-primary/20 bg-primary/10 px-6 py-12 shadow-2xl sm:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12">
            <div>
              <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Let InventaCore Power Your Digital Growth
              </h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
                Share your goals and constraints. We will respond with a practical
                direction, suggested scope, and next steps within 24 hours.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild variant="outline">
                  <Link
                    href="https://wa.me/923266890766"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="mr-2 h-4 w-4" />
                    Chat on WhatsApp
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <Link
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=inventacoreai@gmail.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Mail className="mr-2 h-4 w-4" />
                    Email Us
                  </Link>
                </Button>
              </div>

              <p className="mt-6 text-sm text-muted-foreground">
                No spam, no pressure. Just focused guidance for your project.
              </p>
            </div>

            <Card className="bg-background/95">
              <CardHeader>
                <CardTitle>Start Your Project</CardTitle>
              </CardHeader>
              <CardContent>
                <LeadForm
                  source="Homepage Contact Section"
                  formFields={['name', 'email', 'projectType', 'message']}
                  buttonText="Send Project Details"
                  successMessage="Thanks. We have received your details and will reach out soon."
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
