import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Cta() {
  return (
    <section className="py-20 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="relative isolate overflow-hidden bg-primary/10 px-6 py-24 text-center shadow-2xl sm:rounded-3xl sm:px-16">
          <h2 className="mx-auto max-w-2xl font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Let InventaCore Power Your Digital Growth
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
            Ready to unlock the power of your data and build a strong digital presence? Contact us today for a free,
            no-obligation consultation.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Button asChild size="lg">
              <Link href="/free-consultation">Get Free Consultation</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/contact">Contact Our Team</Link>
            </Button>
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
