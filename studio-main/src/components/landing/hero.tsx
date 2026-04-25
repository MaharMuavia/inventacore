import { Button } from '@/components/ui/button';
import { Phone, BrainCircuit, DatabaseZap, BotMessageSquare, LineChart } from 'lucide-react';
import Link from 'next/link';
import { siteConfig } from '@/lib/site';

const servicePillars = [
  {
    icon: BrainCircuit,
    title: 'AI Development Services',
    description: 'End-to-end custom AI solutions from prototype to production deployment.',
    href: '/services/ai-llm-tools',
  },
  {
    icon: DatabaseZap,
    title: 'ML Solutions',
    description: 'Predictive models, classification, and intelligent automation for your business.',
    href: '/services/machine-learning',
  },
  {
    icon: BotMessageSquare,
    title: 'LLM Development',
    description: 'Custom chatbots, RAG systems, and AI agents powered by large language models.',
    href: '/services/ai-llm-tools',
  },
  {
    icon: LineChart,
    title: 'Data Science Consulting',
    description: 'Expert analysis, dashboards, and data-driven strategy for smarter decisions.',
    href: '/services/data-analysis',
  },
];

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
            Custom AI &amp; Machine Learning Development Services
          </h1>
          <p className="mt-6 text-balance text-base leading-relaxed text-muted-foreground sm:text-lg md:text-xl">
            {siteConfig.name} builds production-ready AI solutions, machine learning models, LLM-powered tools, and data-driven systems for startups and businesses worldwide.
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

        {/* Keyword-Rich Service Pillars */}
        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {servicePillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <Link
                key={pillar.title}
                href={pillar.href}
                className="group rounded-xl border border-border/50 bg-card/30 p-5 text-left backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/10"
              >
                <div className="mb-3 inline-flex rounded-lg bg-primary/10 p-2.5 transition-colors group-hover:bg-primary/20">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <h2 className="text-sm font-semibold text-foreground">{pillar.title}</h2>
                <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{pillar.description}</p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
