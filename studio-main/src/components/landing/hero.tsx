import { Button } from '@/components/ui/button';
import { Bot, BrainCircuit, Cpu, Database, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { siteConfig } from '@/lib/site';

const servicePillars = [
  {
    icon: Bot,
    title: 'AI Agent Development',
    description: 'Autonomous agents with tool access, workflow automation, and human oversight.',
    href: '/services/ai-agent-development',
  },
  {
    icon: BrainCircuit,
    title: 'Generative AI & LLMs',
    description: 'Enterprise RAG pipelines, fine-tuned models, and custom knowledge assistants.',
    href: '/services/generative-ai-development',
  },
  {
    icon: Cpu,
    title: 'Machine Learning',
    description: 'Predictive modeling, anomaly detection, forecasting, and classification systems.',
    href: '/services/machine-learning-development',
  },
  {
    icon: Database,
    title: 'Data Engineering',
    description: 'Scalable data pipelines, cloud warehouses, and AI-ready infrastructure.',
    href: '/services/data-engineering',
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
          <div className="mb-4 inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 font-mono text-xs uppercase tracking-wide text-primary backdrop-blur-sm">
            B2B AI Software &amp; Engineering Firm
          </div>
          <h1 className="font-headline text-balance text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
            Custom AI Development for Startups and Businesses
          </h1>
          <p className="mt-6 text-balance text-base leading-relaxed text-muted-foreground sm:text-lg md:text-xl max-w-3xl mx-auto">
            {siteConfig.name} designs and builds custom AI agents, LLM applications, machine learning platforms, data systems, and intelligent business automation for startups and organizations.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center sm:gap-6">
            <Button asChild size="lg" className="w-full font-mono uppercase tracking-wide sm:w-auto">
              <Link href="/free-consultation">Book an AI Consultation</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="w-full font-mono uppercase tracking-wide sm:w-auto"
            >
              <Link href="/services">
                Explore Our Services
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          <p className="mt-8 text-xs text-muted-foreground max-w-2xl mx-auto">
            From discovery and architecture to deployment and monitoring, we help organizations turn complex business problems into secure, scalable AI products.
          </p>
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
                <h3 className="text-sm font-semibold text-foreground">{pillar.title}</h3>
                <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{pillar.description}</p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
