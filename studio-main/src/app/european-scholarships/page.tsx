import { Metadata } from 'next';
import Link from 'next/link';
import { AlertTriangle, ExternalLink, GraduationCap } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const metadata: Metadata = {
  title: {
    absolute: 'European Scholarships Tracker for Students | InventaCore',
  },
  description:
    'A curated European universities and scholarships tracker for students. Verify every deadline, funding rule, and eligibility requirement on the official source before applying.',
  alternates: {
    canonical: 'https://inventacore.org/european-scholarships',
  },
  openGraph: {
    title: 'European Scholarships Tracker for Students | InventaCore',
    description:
      'A curated European universities and scholarships tracker for students. Verify every deadline, funding rule, and eligibility requirement on the official source before applying.',
    url: 'https://inventacore.org/european-scholarships',
    siteName: 'InventaCore',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'European Scholarships Tracker for Students | InventaCore',
    description:
      'A curated European universities and scholarships tracker for students. Verify every deadline, funding rule, and eligibility requirement on the official source before applying.',
  },
};

export default function EuropeanScholarshipsPage() {
  return (
    <>
      <section className="relative w-full overflow-hidden py-16 sm:py-20 md:py-28">
        <div className="absolute inset-0 z-[-1]">
          <div className="absolute inset-0 bg-background" />
          <div
            className="absolute bottom-0 left-1/2 top-0 w-full max-w-[100vw] -translate-x-1/2 rounded-full"
            style={{
              background:
                'radial-gradient(circle at center, hsl(var(--primary) / 0.1), transparent 42%)',
            }}
          />
        </div>

        <div className="container relative z-10 mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <Badge variant="secondary" className="px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em]">
              Student Resource
            </Badge>
            <h1 className="mt-4 font-headline text-3xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
              European Scholarships Tracker
            </h1>
            <p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-muted-foreground sm:text-lg md:text-xl">
              Browse scholarship and university opportunities across Europe, then
              verify every deadline, funding rule, and eligibility note on the
              official source before you apply.
            </p>
            <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <Link href="#tracker">View Tracker</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
                <Link href="/free-consultation">Get Student Guidance</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-16 md:pb-20">
        <div className="container mx-auto px-4">
          <Card className="mx-auto max-w-4xl border-amber-500/20 bg-amber-500/10 shadow-lg shadow-amber-500/5">
            <CardHeader className="flex flex-row items-start gap-4 space-y-0 pb-0">
              <div className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-amber-500/15 text-amber-300">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div>
                <CardTitle className="text-xl sm:text-2xl">
                  Important Disclaimer
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-7 text-muted-foreground sm:text-base">
                Scholarship availability, deadlines, funding details, and
                eligibility criteria can change without notice. Please verify
                every opportunity on the official university or scholarship
                website before applying. This tracker is provided for
                informational purposes only, and InventaCore is not
                responsible for application outcomes, acceptance decisions, or
                deadline-related changes.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section id="tracker" className="pb-20">
        <div className="container mx-auto px-4">
          <div className="overflow-hidden rounded-2xl border border-primary/20 bg-card shadow-2xl shadow-primary/10">
            <div className="flex flex-col gap-4 border-b border-border/70 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  InventaCore Student Resource
                </p>
                <h2 className="mt-1 font-headline text-2xl font-bold">
                  Live scholarship tracker preview
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
                  Use the filters inside the tracker to narrow by deadline,
                  country, eligibility, and funding type.
                </p>
              </div>
              <Button asChild variant="outline" className="w-full sm:w-auto">
                <a
                  href="/eu_scholarships_tracker.html"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open full tracker
                  <ExternalLink className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>

            <iframe
              src="/eu_scholarships_tracker.html"
              title="European Scholarships Tracker"
              className="h-[85vh] w-full border-0 bg-background"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="container mx-auto px-4 text-center">
          <div className="mx-auto max-w-3xl rounded-2xl border bg-secondary/30 p-6 shadow-sm">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
              <GraduationCap className="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-headline text-2xl font-bold">
              Need help choosing the right opportunity?
            </h3>
            <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">
              We can help you shortlist programs, review documents, and prepare
              a stronger application strategy before you send anything.
            </p>
            <div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <Link href="/free-consultation">Talk to InventaCore</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
