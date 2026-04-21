import { Button } from '@/components/ui/button';
import { Phone } from 'lucide-react';
import Link from 'next/link';
import { siteConfig } from '@/lib/site';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative w-full overflow-hidden py-16 sm:py-20 md:py-32"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 z-[-1]">
        <div className="absolute inset-0 bg-background" />
        <div
          className="absolute bottom-0 left-1/2 top-0 w-full max-w-[100vw] -translate-x-1/2 rounded-full motion-safe:animate-pulse-gradient"
          style={{
            background:
              'radial-gradient(circle at center, hsl(var(--primary) / 0.1), transparent 40%)',
          }}
        />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 text-center">
        <div className="mx-auto max-w-4xl">
          <h1 className="font-headline text-balance text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
            Data Science & Custom AI Solutions for Businesses
          </h1>
          <p className="mt-6 text-balance text-base leading-relaxed text-muted-foreground sm:text-lg md:text-xl">
            {siteConfig.name} helps students, startups, and businesses analyze
            data, build machine learning models, and develop AI-powered tools.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center sm:gap-6">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <Link href="/free-consultation">Get Free Consultation</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="w-full sm:w-auto"
            >
              <Link href="/contact">
                <Phone className="mr-2 h-5 w-5" />
                Contact Us
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
