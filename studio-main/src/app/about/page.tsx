import { Metadata } from 'next';
import {
  BrainCircuit,
  BotMessageSquare,
  DatabaseZap,
  Briefcase,
  Cpu,
  FastForward,
  MessageSquare,
  Scaling,
  Wrench,
  Check,
  UploadCloud,
  Sigma,
  Zap,
  MapPin,
  Lock,
  Bot,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { LogoIcon } from '@/components/icons/logo-icon';
import { SchemaMarkup } from '@/components/SchemaMarkup';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    absolute: 'About InventaCore AI | B2B AI & Data Science Company',
  },
  description:
    'InventaCore AI is a Pakistan-based AI and software development company helping startups and organizations design, build, and deploy production-ready AI products.',
  alternates: {
    canonical: `${siteConfig.url}/about`,
  },
  openGraph: {
    title: 'About InventaCore AI | B2B AI & Data Science Company',
    description:
      'InventaCore AI is a Pakistan-based AI and software development company helping startups and organizations design, build, and deploy production-ready AI products.',
    url: `${siteConfig.url}/about`,
    siteName: siteConfig.name,
    type: 'website',
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: 'About InventaCore AI',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About InventaCore AI | B2B AI & Data Science Company',
    description:
      'InventaCore AI is a Pakistan-based AI and software development company helping startups and organizations design, build, and deploy production-ready AI products.',
  },
};

const differentiators = [
  {
    icon: <Lock className="h-8 w-8" />,
    title: 'Security & Privacy First',
  },
  {
    icon: <Briefcase className="h-8 w-8" />,
    title: 'Production Engineering',
  },
  {
    icon: <Cpu className="h-8 w-8" />,
    title: 'Measurable Business ROI',
  },
  {
    icon: <Check className="h-8 w-8" />,
    title: '100% IP & Code Ownership',
  },
  {
    icon: <FastForward className="h-8 w-8" />,
    title: 'Agile Milestone Delivery',
  },
  {
    icon: <Scaling className="h-8 w-8" />,
    title: 'Responsible & Safe AI',
  },
];

const expertise = [
  {
    icon: <Bot className="h-10 w-10 text-primary" />,
    title: 'AI Agent Development',
    details: [
      'Tool execution & function calling',
      'Multi-agent orchestrations',
      'Human-in-the-loop controls',
      'Enterprise state persistence',
    ],
  },
  {
    icon: <BrainCircuit className="h-10 w-10 text-primary" />,
    title: 'Generative AI & LLMs',
    details: [
      'Retrieval-Augmented Generation (RAG)',
      'Enterprise knowledge assistants',
      'Model fine-tuning & evaluation',
      'Private vector database setup',
    ],
  },
  {
    icon: <DatabaseZap className="h-10 w-10 text-primary" />,
    title: 'Machine Learning & Pipelines',
    details: [
      'Predictive analytics & forecasting',
      'Automated ETL/ELT data pipelines',
      'Anomaly detection engines',
      'Production MLOps monitoring',
    ],
  },
];

const techStack = [
  'Python',
  'TypeScript',
  'Next.js',
  'React',
  'PostgreSQL',
  'Google BigQuery',
  'FastAPI',
  'Docker',
  'OpenAI',
  'Anthropic',
  'Google Gemini',
  'LangChain',
  'LangGraph',
  'dbt',
  'Airflow',
  'AWS',
];

const processSteps = [
  { icon: <UploadCloud className="h-8 w-8" />, name: '1. Discovery & Architecture' },
  { icon: <LogoIcon className="h-8 w-8" />, name: '2. Data & Model Engineering' },
  { icon: <Sigma className="h-8 w-8" />, name: '3. Full-Stack Development' },
  { icon: <Zap className="h-8 w-8" />, name: '4. Testing & Validation' },
  { icon: <Wrench className="h-8 w-8" />, name: '5. Deployment & Monitoring' },
];

const teamHighlights = [
  {
    name: 'Muhammad Muavia',
    role: 'Founder & Lead AI Engineer',
    focus:
      'Directs AI architecture, LLM systems engineering, and client technical strategy.',
  },
  {
    name: 'Imran Shah Kazmi',
    role: 'Senior Data Scientist',
    focus:
      'Architects predictive algorithms and mathematical modeling pipelines.',
  },
  {
    name: 'Tayyaba Shehezad',
    role: 'Machine Learning Engineer',
    focus:
      'Builds and optimizes ML model pipelines and evaluation benchmarks.',
  },
  {
    name: 'Hasnain Ali',
    role: 'AI Systems Engineer',
    focus:
      'Integrates AI services into scalable cloud infrastructure and APIs.',
  },
];

const aboutSchema = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  name: 'About InventaCore AI',
  url: 'https://inventacore.org/about',
  description:
    'InventaCore AI (INVENTACORE AI PRIVATE LIMITED) is a professional AI software development company based in Islamabad, Pakistan, serving startups, businesses, enterprise teams, and research organizations globally.',
  mainEntity: {
    '@type': 'Organization',
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    foundingLocation: 'Islamabad, Pakistan',
    areaServed: 'Worldwide',
    mission:
      'To build secure, reliable, and scalable AI products that solve high-value operational and technical challenges for organizations worldwide.',
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
    { '@type': 'ListItem', position: 2, name: 'About', item: `${siteConfig.url}/about` },
  ],
};

export default function AboutPage() {
  return (
    <>
      <SchemaMarkup
        schemas={[
          { id: 'about-schema', schema: aboutSchema },
          { id: 'breadcrumb-schema-about', schema: breadcrumbSchema },
        ]}
      />
      {/* Hero Section */}
      <section className="relative w-full overflow-hidden py-20 md:py-32">
        <div className="absolute inset-0 z-[-1]">
          <div className="absolute inset-0 bg-background" />
          <div
            className="absolute bottom-0 left-1/2 top-0 w-full max-w-[100vw] -translate-x-1/2 animate-pulse-gradient rounded-full"
            style={{
              background:
                'radial-gradient(circle at center, hsl(var(--primary) / 0.1), transparent 40%)',
            }}
          />
        </div>
        <div className="container relative z-10 mx-auto px-4 text-center">
          <Badge variant="outline" className="mb-4">
            {siteConfig.legalName}
          </Badge>
          <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Engineering Production-Ready AI &amp; Software Systems
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg leading-8 text-muted-foreground md:text-xl">
            InventaCore AI is a registered technology company based in Islamabad, Pakistan. We help startups, growth-stage companies, and enterprise organizations design, build, and deploy production-ready AI software.
          </p>
          <div className="mt-6 flex items-center justify-center gap-3 text-sm font-medium text-primary">
            <MapPin className="h-4 w-4" />
            <span>Headquartered in Islamabad, Pakistan • Remote global delivery</span>
          </div>
        </div>
      </section>

      {/* Company Mission & Identity */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h2 className="font-headline text-3xl font-bold">Company Overview</h2>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            Operating under {siteConfig.legalName}, InventaCore AI is an engineering-first AI development firm. We partner with founders, product leaders, operations directors, and enterprise engineering teams across North America, Europe, the Middle East, and Asia-Pacific to solve real technical challenges through applied artificial intelligence.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline text-2xl">Company Mission</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground leading-relaxed">
                To build secure, robust, and maintainable AI products that turn complex business problems into measurable operational value, while maintaining complete security, privacy, and transparent delivery.
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="font-headline text-2xl">Engineering Values</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground leading-relaxed">
                We prioritize production reliability, data privacy, source code ownership, clean architecture, and rigorous evaluation over flashy, unmaintainable AI demonstrations.
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Security & Confidentiality */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <Card className="max-w-3xl mx-auto bg-secondary/30">
            <CardHeader className="flex flex-row items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Lock className="h-5 w-5" />
              </div>
              <div>
                <CardTitle>Security &amp; Confidentiality Guarantee</CardTitle>
                <CardDescription>Enterprise protection for your proprietary data</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="text-muted-foreground leading-relaxed text-sm">
              <p>
                We execute formal Mutual Non-Disclosure Agreements (NDAs) prior to technical discussions. Solutions can be engineered to comply with your organization’s security, data retention, and cloud compliance policies. Clients retain 100% IP ownership of all source code, trained models, and database assets.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-headline text-3xl font-bold">
            Engineering Principles
          </h2>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {differentiators.map(item => (
              <div key={item.title} className="flex flex-col items-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                  {item.icon}
                </div>
                <h3 className="mt-4 text-sm font-semibold">{item.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Core Services */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="font-headline text-3xl font-bold">Core B2B Solutions</h2>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {expertise.map(service => (
              <Card key={service.title} className="text-center">
                <CardHeader>
                  <div className="mx-auto mb-4 w-fit rounded-full bg-primary/10 p-4">
                    {service.icon}
                  </div>
                  <CardTitle>{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {service.details.map(detail => (
                      <li key={detail} className="flex items-center justify-center">
                        <Check className="mr-2 h-4 w-4 text-primary" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-headline text-3xl font-bold">
            Technology Stack
          </h2>
          <div className="mt-8 flex flex-wrap justify-center gap-2 max-w-3xl mx-auto">
            {techStack.map(tech => (
              <Badge key={tech} variant="secondary" className="px-4 py-2 text-sm">
                {tech}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery Approach */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="font-headline text-3xl font-bold">
              Engineering Delivery Lifecycle
            </h2>
          </div>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8">
            {processSteps.map(step => (
              <div key={step.name} className="flex flex-col items-center text-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-primary bg-background shadow-lg text-primary">
                  {step.icon}
                </div>
                <h3 className="mt-4 font-semibold text-sm">{step.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Snapshot */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-headline text-3xl font-bold">Engineering Leadership</h2>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
            Our technical team combines data science background with full-stack engineering expertise.
          </p>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {teamHighlights.map(member => (
              <Card
                key={member.name}
                className="h-full text-left transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
              >
                <CardHeader>
                  <CardTitle className="text-xl">{member.name}</CardTitle>
                  <CardDescription className="font-semibold text-primary">
                    {member.role}
                  </CardDescription>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  {member.focus}
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-8">
            <Button asChild variant="outline">
              <Link href="/team">View Team Credentials</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Secondary Workforce Development Note */}
      <section className="py-12 bg-secondary/20 border-t border-b border-border/40">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <Badge variant="outline" className="mb-2">Workforce &amp; Community</Badge>
          <h3 className="font-headline text-xl font-bold">Talent &amp; Workforce Initiative</h3>
          <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
            In addition to commercial AI engineering, InventaCore AI supports regional technical talent through structured internships, technical mentorship, and supervised practical experience.
          </p>
          <div className="mt-4">
            <Link href="/students" className="text-xs text-primary hover:underline font-semibold">
              Explore Internship &amp; Student Resources →
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-headline text-3xl font-bold">
            Discuss Your AI Infrastructure &amp; Product Requirements
          </h2>
          <div className="mt-8 flex justify-center gap-4">
            <Button asChild size="lg">
              <Link href="/free-consultation">Book an AI Consultation</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/portfolio">Explore Case Studies</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
